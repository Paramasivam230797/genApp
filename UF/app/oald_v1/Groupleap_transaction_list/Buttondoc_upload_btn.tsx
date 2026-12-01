'use client'




import React, { useState,useEffect,useContext, useRef } from 'react';
import axios from 'axios';
import i18n from '@/app/components/i18n';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import { nullFilter } from '@/app/utils/nullDataFilter';
import {commonSepareteDataFromTheObject, eventFunction, filterByKeys } from '@/app/utils/eventFunction';
import { useRouter } from 'next/navigation';
import { eventBus } from '@/app/eventBus';
import {Modal} from '@/components/Modal';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable  from '@/app/utils/evaluateDecisionTable';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGridPositionFromOrder } from '@/app/utils/getGridPositionFromOrder';
import { Scan } from '@/app/utils/scanService';
import ExportOptionsModal from '../../utils/ExportOptionsModal';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { getPublicEnv } from "@/app/components/public-env";
import PageDocuploadpage2 from '@/app/docupload_v1/docupload_v1page';
import { XMLParser } from 'fast-xml-parser'

    

function objectToQueryString(obj: any) {
  return Object.keys(obj)
    .map(key => {
      // Determine the modifier based on the type of the value
      const value = obj[key];
      let modifiedKey = key;

      if (typeof value === 'string') {
        modifiedKey += '-contains';  // Append '-contains' if value is a string
      } else if (typeof value === 'number') {
        modifiedKey += '-equals';    // Append '-equals' if value is a number
      }

      // Return the key-value pair with the modified key
      return `${encodeURIComponent(modifiedKey)}=${encodeURIComponent(value)}`;
    })
    .join('&');
}
 

const Buttondoc_upload_btn = ({ mainData,lockedData,setLockedData,primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData,onSelectLock,rowIndex,currentSelectedIds,skipUnlockRef,tableName}: { mainData:any,lockedData:any,setLockedData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any,onSelectLock?:any,rowIndex?:number,currentSelectedIds?:string[],skipUnlockRef?:React.MutableRefObject<boolean>,tableName?:string}) => {
  const { token } = useGlobal();
  const {currentToken, setCurrentToken} = useContext(TotalContext) as TotalContextProps;
  const decodedTokenObj:any = decodeToken(token);
  const createdBy : string = decodedTokenObj.users;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const [exportModalOpen, setExportModalOpen] = React.useState<boolean>(false);
  const handleDfdRefresh = useHandleDfdRefresh();
  const [selectedData,setSelectedData]=useState<any[]>()
  useEffect(()=>{
    setSelectedData([lockedData?.data||{}])
  },[lockedData])

  let code:string = "";
  const prevRefreshRef = useRef(false);
  const [ruleData,setRulseData]=useState<any>([])
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const savedData=useRef<Record<string, any>>({});
  const keyset:any=i18n.keyset("language");
  const confirmMsgFlag: boolean = false; 
  const toast : Function=useInfoMsg();
  let dfKey: string | any;
  const [showFlag, setShowFlag] = React.useState<boolean>(true);
  const lockMode:any = lockedData?.lockMode;
  const [loading, setLoading] = useState<boolean>(false);
  const routes : AppRouterInstance = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  let actionLockData : any = {"lockMode":"","name":"","ttl":""}
  const [allCode,setAllCode]=useState<string>("");
  const [gridPosition, setGridPosition] = useState<any>({ gridColumn: '1 / 3', gridRow: '1 / 12' });
  ////showComponentAsPopup || showArtifactAsModal
  const [showProfileAsModalOpen2, setShowProfileAsModalOpen2] = React.useState<boolean>(false);
    // Modal mounts PageNewassetpage18 right away (so its te/eventEmitter calls
  // can start), but stays visually hidden until the page reports its
  // initial load is done -- avoids revealing a half-loaded modal.
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
 /////////////
   //another screen

  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
  const {accounte4329, setaccounte4329}= useContext(TotalContext) as TotalContextProps;
  const {state4f128, setstate4f128}= useContext(TotalContext) as TotalContextProps;
  const {country58ea0, setcountry58ea0}= useContext(TotalContext) as TotalContextProps;
  const {venue54507, setvenue54507}= useContext(TotalContext) as TotalContextProps;
  const {sellerb6a27, setsellerb6a27}= useContext(TotalContext) as TotalContextProps;
  const {placed04252, setplaced04252}= useContext(TotalContext) as TotalContextProps;
  const {task_duece6f9, settask_duece6f9}= useContext(TotalContext) as TotalContextProps;
  const {sol2a240, setsol2a240}= useContext(TotalContext) as TotalContextProps;
  const {balance7ece0, setbalance7ece0}= useContext(TotalContext) as TotalContextProps;
  const {notesffa9b, setnotesffa9b}= useContext(TotalContext) as TotalContextProps;
  const {validate_btn2daba, setvalidate_btn2daba}= useContext(TotalContext) as TotalContextProps;
  const {action_btn17b7e, setaction_btn17b7e}= useContext(TotalContext) as TotalContextProps;
  const {doc_upload_btn2095e, setdoc_upload_btn2095e}= useContext(TotalContext) as TotalContextProps;
  const {docupload_v1Props, setdocupload_v1Props}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group7f67b, setfile_upload_main_group7f67b}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group7f67bProps, setfile_upload_main_group7f67bProps}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const pendingAutoSearch = useRef(false);

  // keep update group state in ref to access latest state value
  const leap_transaction_list678d4Ref = useRef(leap_transaction_list678d4);
  useEffect(() => {
    leap_transaction_list678d4Ref.current = leap_transaction_list678d4;
    if(pendingAutoSearch.current){
      pendingAutoSearch.current = false;
      handleClick();
    }
  }, [leap_transaction_list678d4]);


  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
      codeStates['oald_group'] = oald_groupa89e9,
      codeStates['setoald_group'] = setoald_groupa89e9,
      codeStates['oald_groupa89e9'] = oald_groupa89e9Props,
      codeStates['setoald_groupa89e9'] = setoald_groupa89e9Props,
      codeStates['oald_card_group'] = oald_card_groupbf18c,
      codeStates['setoald_card_group'] = setoald_card_groupbf18c,
      codeStates['oald_card_groupbf18c'] = oald_card_groupbf18cProps,
      codeStates['setoald_card_groupbf18c'] = setoald_card_groupbf18cProps,
      codeStates['dynamicactions'] = dynamicactions942d2,
      codeStates['setdynamicactions'] = setdynamicactions942d2,
      codeStates['dynamicactions942d2'] = dynamicactions942d2Props,
      codeStates['setdynamicactions942d2'] = setdynamicactions942d2Props,
      codeStates['main_group'] = main_groupa2429,
      codeStates['setmain_group'] = setmain_groupa2429,
      codeStates['main_groupa2429'] = main_groupa2429Props,
      codeStates['setmain_groupa2429'] = setmain_groupa2429Props,
      codeStates['leap_transaction_list'] = leap_transaction_list678d4,
      codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
      codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
      codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,
      codeStates['account'] = accounte4329,
      codeStates['setaccount'] = setaccounte4329,
      codeStates['state'] = state4f128,
      codeStates['setstate'] = setstate4f128,
      codeStates['country'] = country58ea0,
      codeStates['setcountry'] = setcountry58ea0,
      codeStates['venue'] = venue54507,
      codeStates['setvenue'] = setvenue54507,
      codeStates['seller'] = sellerb6a27,
      codeStates['setseller'] = setsellerb6a27,
      codeStates['placed'] = placed04252,
      codeStates['setplaced'] = setplaced04252,
      codeStates['task_due'] = task_duece6f9,
      codeStates['settask_due'] = settask_duece6f9,
      codeStates['sol'] = sol2a240,
      codeStates['setsol'] = setsol2a240,
      codeStates['balance'] = balance7ece0,
      codeStates['setbalance'] = setbalance7ece0,
      codeStates['notes'] = notesffa9b,
      codeStates['setnotes'] = setnotesffa9b,
      codeStates['validate_btn'] = validate_btn2daba,
      codeStates['setvalidate_btn'] = setvalidate_btn2daba,
      codeStates['action_btn'] = action_btn17b7e,
      codeStates['setaction_btn'] = setaction_btn17b7e,
      codeStates['doc_upload_btn'] = doc_upload_btn2095e,
      codeStates['setdoc_upload_btn'] = setdoc_upload_btn2095e,
      codeStates['docupload_v1'] = docupload_v1Props,
      codeStates['setdocupload_v1'] = setdocupload_v1Props,
      codeStates['file_upload_main_group'] = file_upload_main_group7f67b,
      codeStates['setfile_upload_main_group'] = setfile_upload_main_group7f67b,
      codeStates['file_upload_main_group7f67b'] = file_upload_main_group7f67bProps,
      codeStates['setfile_upload_main_group7f67b'] = setfile_upload_main_group7f67bProps,
      codeStates['response']  = savedData.current;
      codeStates['mainData'] = mainData,
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const handleMapper=async (data?:any) => {
    try{     
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "decc493cb89b41f88b4535bfb40678d4",
        "7d74e9baed4649909bce3e2cf932095e"
      );
      if(orchestrationData?.data?.error == true){
        return
      }
      setAllCode(orchestrationData?.data?.code);
      setPaginationData((pre: any) => ({
      ...pre,
          page: +orchestrationData?.data?.action?.pagination?.page || 1,
          pageSize: +orchestrationData?.data?.action?.pagination?.count || 1000
    }))
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = (id:any) => {
      if (id === "doc_upload_btn2095e") {
        handleClick();
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.emit("buttonReady", "doc_upload_btn2095e");
    return () => {
      eventBus.off("triggerButton", handler);
    };
  },[currentToken,memoryVariables])


  useEffect(()=>{
    if (!doc_upload_btn2095e?.trigger) return;
      if(doc_upload_btn2095e?.trigger){
      setdoc_upload_btn2095e((prev:any) => ({...prev, trigger: false}));
      (async()=>{
        await handleMapper();
        await handleClick()
        pendingAutoSearch.current = true;
      })();
    }
  },[doc_upload_btn2095e?.trigger])

  useEffect(()=>{
    setShowProfileAsModalOpen2(false)
    if(doc_upload_btn2095e?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[doc_upload_btn2095e?.refresh])


  function SourceIdFilter(eventProperty:any,matchingSequence?:string){
    let ans : any[] = [];
    let id : string = "";
    if(eventProperty.name=='saveHandler' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    if(eventProperty.name=='eventEmitter' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    for(let i=0;i<eventProperty?.children?.length;i++)
    {
      let temp:any=SourceIdFilter(eventProperty?.children[i],matchingSequence)
      if(temp.length)
      {
        ans.push(eventProperty?.children[i].id)
        id=id+"|"+eventProperty?.children[i].id
        ans.push(...temp)
      }
    }
    return ans
  }

  const handleClick=async()=>{
    try{  
      if (onSelectLock && rowIndex !== undefined) {
        try {
          await onSelectLock([mainData[lockedData?.primaryColumn]]);
        } catch {
          return;
        }
      }

      setIsProcessing(true);
      await delay(1000);
        //onClick

    // showArtifactAsModal
    let filterProps2:any =  [];
    let filterData2 = await getFilterProps(filterProps2,mainData);
    setdocupload_v1Props([...filterData2 ]);
  setAssetDataReady(false);          
    setShowProfileAsModalOpen2(true);
    // copyFormData
    // For group
    setfile_upload_main_group7f67b((pre:any)=>({...pre,...mainData}));
    setfile_upload_main_group7f67bProps({...file_upload_main_group7f67bProps,presetValues:mainData});
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
      setLoading(false);
    }finally{
    }
  }
  const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
    async function handleConfirmOnClick(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    } 


    async function handleConfirmOnCancel(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    }

 if (doc_upload_btn2095e?.isHidden) {
    return <></>
  }

  return (
    <div 
     onMouseDown={(e:any) => 
      getRouteScreenDetails('CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1','dashboard','needstopPropagate')=='not in assembler'?e.stopPropagation():null
    }
    >
       
      <Modal 
        open={showProfileAsModalOpen2} 
        onClose={() => {
          setShowProfileAsModalOpen2(false);
          setValidate({})
          setValidateRefetch({ value: false, init: 0 })
        }}
        title="Attachment"
        variant="subheader-3"
        ready={assetDataReady}
        showOverlay = {true}
        position = {"center"}
        modalName = "docupload"
        className='w-[50%] h-[] bg-gray-50 overflow-auto'
      >
        <PageDocuploadpage2  onReady={handleAssetPageReady}/>
      </Modal>
        {showFlag && <Button 
          ref={buttonRef}
          className="!py-1 !bg-[#0d3a61]"
          onClick={handleClick}
          view='action'
          disabled= {doc_upload_btn2095e?.isDisabled ? true : false}
          pin='circle-circle'
          contentAlign={"center"}
        >
          {keyset("Attachment")}
        </Button>}
      </div>
    
  )
}

export default Buttondoc_upload_btn

