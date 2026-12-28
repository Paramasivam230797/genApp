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
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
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
import { Rangerscan, Scan } from '@/app/utils/scanService';
import ExportOptionsModal from '../../utils/ExportOptionsModal';
import { exportJsonToExcel } from '@/app/utils/jsonToExcel';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { v4 as uuidv4 } from 'uuid';
import { clampTransactionIndex, getTransactionAt, getTransactionNames, removeTransaction } from '@/app/utils/scanQueue';
import { getPublicEnv } from "@/app/components/public-env";
import getErrorMessage from '@/app/utils/errorMessage';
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
 

const Buttonconfirm_button = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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

  let code:string = "";
  const prevRefreshRef = useRef(false);
  const [ruleData,setRulseData]=useState<any>([])
  const allState:any= useContext(TotalContext) as TotalContextProps;
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const savedData=useRef<Record<string, any>>({})
  const validateRef = useRef<any>(null);
  const keyset:any=i18n.keyset("language");
  const confirmMsgFlag: boolean = false; 
  const toast : Function=useInfoMsg();
  let dfKey: string | any;
  const [showFlag, setShowFlag] = React.useState<boolean>(true);
  const [styleSate, setStyleSate] = useState<any>({})
  const lockMode:any = lockedData.lockMode;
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
    const [hiddenModalForTrigger, setHiddenModalForTrigger] = React.useState<boolean>(false);  
  ////showComponentAsPopup || showArtifactAsModal
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
    
 /////////////
   //another screen

  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps;
  const {benificiary_text9d96a, setbenificiary_text9d96a}= useContext(TotalContext) as TotalContextProps;
  const {crnamesearch3e52f, setcrnamesearch3e52f}= useContext(TotalContext) as TotalContextProps;
  const {searchc8758, setsearchc8758}= useContext(TotalContext) as TotalContextProps;
  const {ben_divider33ac0, setben_divider33ac0}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_dividerc881f, setconfirm_dividerc881f}= useContext(TotalContext) as TotalContextProps;
  const {cancel_button690e6, setcancel_button690e6}= useContext(TotalContext) as TotalContextProps;
  const {confirm_button32510, setconfirm_button32510}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const beneficiary_list_group01b7bRef = useRef(beneficiary_list_group01b7b);
  useEffect(() => {
   beneficiary_list_group01b7bRef.current = beneficiary_list_group01b7b;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [beneficiary_list_group01b7b]);
  
  //group props in ref to access latest props value
  const beneficiary_list_group01b7bPropsRef = useRef(beneficiary_list_group01b7bProps);
  useEffect(() => {
    beneficiary_list_group01b7bPropsRef.current = beneficiary_list_group01b7bProps;
  }, [beneficiary_list_group01b7bProps]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['beneficiary_list_group'] = beneficiary_list_group01b7b,
        codeStates['setbeneficiary_list_group'] = setbeneficiary_list_group01b7b,
        codeStates['beneficiary_list_group01b7b'] = beneficiary_list_group01b7bProps,
        codeStates['setbeneficiary_list_group01b7b'] = setbeneficiary_list_group01b7bProps,
        codeStates['benificiary_text'] = benificiary_text9d96a,
        codeStates['setbenificiary_text'] = setbenificiary_text9d96a,
        codeStates['crnamesearch'] = crnamesearch3e52f,
        codeStates['setcrnamesearch'] = setcrnamesearch3e52f,
        codeStates['search'] = searchc8758,
        codeStates['setsearch'] = setsearchc8758,
        codeStates['ben_divider'] = ben_divider33ac0,
        codeStates['setben_divider'] = setben_divider33ac0,
        codeStates['ben_list_group'] = ben_list_groupeba87,
        codeStates['setben_list_group'] = setben_list_groupeba87,
        codeStates['ben_list_groupeba87'] = ben_list_groupeba87Props,
        codeStates['setben_list_groupeba87'] = setben_list_groupeba87Props,
        codeStates['benc_group'] = benc_group01484,
        codeStates['setbenc_group'] = setbenc_group01484,
        codeStates['benc_group01484'] = benc_group01484Props,
        codeStates['setbenc_group01484'] = setbenc_group01484Props,
        codeStates['confirm_divider'] = confirm_dividerc881f,
        codeStates['setconfirm_divider'] = setconfirm_dividerc881f,
        codeStates['cancel_button'] = cancel_button690e6,
        codeStates['setcancel_button'] = setcancel_button690e6,
        codeStates['confirm_button'] = confirm_button32510,
        codeStates['setconfirm_button'] = setconfirm_button32510,
        codeStates['cheque_info_grp'] = cheque_info_grp7d02f,
        codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f,
        codeStates['cheque_info_grp7d02f'] = cheque_info_grp7d02fProps,
        codeStates['setcheque_info_grp7d02f'] = setcheque_info_grp7d02fProps,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {corporateaccountnumberdetailpop_v1, setcorporateaccountnumberdetailpop_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...beneficiary_list_group01b7bRef.current,...data};
      let parentRowSpan = 96;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "facdf3f84ad79077ee4c1b576fc01b7b",
        "d655d171a41388a55379730bb8032510"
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

    /////////
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = async (id:any) => {
      if (id === "confirm_button32510") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "d655d171a41388a55379730bb8032510") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "confirm_button32510");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!confirm_button32510?.trigger) return;
      if(confirm_button32510?.trigger){
      setconfirm_button32510((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[confirm_button32510?.trigger])

  useEffect(()=>{
    if(confirm_button32510?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[confirm_button32510?.refresh])
  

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

  useEffect(() => {
    return () => {
      // Leaving the screen → wipe validation results and the Save counter
      setValidate((pre: any) => ({ ...pre, corporateAccountNumberDetailPop_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
  const handleClick=async(showModal: boolean = true)=>{
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setbeneficiary_list_group01b7b((prev: any) => ({ ...prev, confirm_button: true }));
        //onClick

    // closeHandler 
    eventBus.emit('closeModal', 'corporateaccountnumberdetailpop');
    //bindTran
    // For group or table
    setcheque_info_grp7d02f({...cheque_info_grp7d02f,...beneficiary_list_group01b7b||{}})
    setcheque_info_grp7d02fProps({...cheque_info_grp7d02fProps,presetValues:beneficiary_list_group01b7b||{}})  
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setbeneficiary_list_group01b7b((prev: any) => ({ ...prev, confirm_button: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setbeneficiary_list_group01b7b((prev: any) => ({ ...prev, confirm_button: false }));
    }
  }
   const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
   let itsHaveSaveSessionData:any= false
    async function handleConfirmOnClick(){
      try{
        //confirmMsg
      }catch(err){
        toast(getErrorMessage(err), 'danger');
      }
    } 


    async function handleConfirmOnCancel(){
      try{
        //confirmMsg
      }catch(err){
        toast(getErrorMessage(err), 'danger');
      }
    }

  if (confirm_button32510?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `21 / 25`,gridRow: `82 / 92`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-gradient-to-r !from-[#651512] !to-[#B8322B] !text-white !rounded-md"
          onClick={handleClick}
          view='action'
          disabled= {confirm_button32510?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
          icon="MdVerified"
          iconDisplay='Start with Icon'
        >
          {keyset("Confirm")}
        </Button>}
      </div>
    
  )
}

export default Buttonconfirm_button

