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
import { unlockoperational_pending_tableRecord as unlocktable0a253Record } from '@/app/transaction_v1/Groupoperational_pending_table/Tableoperational_pending_table';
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
 

const Buttonclear = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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
  const buttonReadyRef = useRef<((id: string) => void) | null>(null);
  const triggerGuardRef = useRef(false);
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

  const {main_group2004e, setmain_group2004e}= useContext(TotalContext) as TotalContextProps;
  const {main_group2004eProps, setmain_group2004eProps}= useContext(TotalContext) as TotalContextProps;
  const {top_dividercf423, settop_dividercf423}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_date787a1, settrs_created_date787a1}= useContext(TotalContext) as TotalContextProps;
  const {debtor_account_no4d280, setdebtor_account_no4d280}= useContext(TotalContext) as TotalContextProps;
  const {debtor_name2a095, setdebtor_name2a095}= useContext(TotalContext) as TotalContextProps;
  const {creditor_account_no2a769, setcreditor_account_no2a769}= useContext(TotalContext) as TotalContextProps;
  const {payment_currency76f22, setpayment_currency76f22}= useContext(TotalContext) as TotalContextProps;
  const {payment_amount71057, setpayment_amount71057}= useContext(TotalContext) as TotalContextProps;
  const {uuid99c55, setuuid99c55}= useContext(TotalContext) as TotalContextProps;
  const {statusb4c12, setstatusb4c12}= useContext(TotalContext) as TotalContextProps;
  const {bottom_dividerd100e, setbottom_dividerd100e}= useContext(TotalContext) as TotalContextProps;
  const {search26ced, setsearch26ced}= useContext(TotalContext) as TotalContextProps;
  const {clearf5757, setclearf5757}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_table0a253, setoperational_pending_table0a253}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_table0a253Props, setoperational_pending_table0a253Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const main_group2004eRef = useRef(main_group2004e);
  useEffect(() => {
   main_group2004eRef.current = main_group2004e;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [main_group2004e]);
  
  //group props in ref to access latest props value
  const main_group2004ePropsRef = useRef(main_group2004eProps);
  useEffect(() => {
    main_group2004ePropsRef.current = main_group2004eProps;
  }, [main_group2004eProps]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['main_group'] = main_group2004e,
        codeStates['setmain_group'] = setmain_group2004e,
        codeStates['main_group2004e'] = main_group2004eProps,
        codeStates['setmain_group2004e'] = setmain_group2004eProps,
        codeStates['top_divider'] = top_dividercf423,
        codeStates['settop_divider'] = settop_dividercf423,
        codeStates['trs_created_date'] = trs_created_date787a1,
        codeStates['settrs_created_date'] = settrs_created_date787a1,
        codeStates['debtor_account_no'] = debtor_account_no4d280,
        codeStates['setdebtor_account_no'] = setdebtor_account_no4d280,
        codeStates['debtor_name'] = debtor_name2a095,
        codeStates['setdebtor_name'] = setdebtor_name2a095,
        codeStates['creditor_account_no'] = creditor_account_no2a769,
        codeStates['setcreditor_account_no'] = setcreditor_account_no2a769,
        codeStates['payment_currency'] = payment_currency76f22,
        codeStates['setpayment_currency'] = setpayment_currency76f22,
        codeStates['payment_amount'] = payment_amount71057,
        codeStates['setpayment_amount'] = setpayment_amount71057,
        codeStates['uuid'] = uuid99c55,
        codeStates['setuuid'] = setuuid99c55,
        codeStates['status'] = statusb4c12,
        codeStates['setstatus'] = setstatusb4c12,
        codeStates['bottom_divider'] = bottom_dividerd100e,
        codeStates['setbottom_divider'] = setbottom_dividerd100e,
        codeStates['search'] = search26ced,
        codeStates['setsearch'] = setsearch26ced,
        codeStates['clear'] = clearf5757,
        codeStates['setclear'] = setclearf5757,
        codeStates['operational_pending_table'] = operational_pending_table0a253,
        codeStates['setoperational_pending_table'] = setoperational_pending_table0a253,
        codeStates['operational_pending_table0a253'] = operational_pending_table0a253Props,
        codeStates['setoperational_pending_table0a253'] = setoperational_pending_table0a253Props,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {transactionsearch_v1, settransactionsearch_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...main_group2004eRef.current,...data};
      let parentRowSpan = 67;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "cd917ff32f5c0bdc30f003004782004e",
        "4fdc222cf1af6b12da9601026d0f5757"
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
      if (id === "clearf5757") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "4fdc222cf1af6b12da9601026d0f5757") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "clearf5757");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!clearf5757?.trigger) return;
      if(clearf5757?.trigger){
      setclearf5757((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[clearf5757?.trigger])

  useEffect(()=>{
    if(clearf5757?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[clearf5757?.refresh])
  
  useEffect(() => {
    return () => {
      if (buttonReadyRef.current) {
        eventBus.off("buttonReady", buttonReadyRef.current);
        buttonReadyRef.current = null;
      }
    };
  }, []);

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
      setValidate((pre: any) => ({ ...pre, transactionSearch_v1: {} }));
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
        setmain_group2004e((prev: any) => ({ ...prev, clear: true }));
        //onClick

    // clearHandler rise
    // for group
    Object.keys(main_group2004e).map((keys:any)=>{
      main_group2004e[keys]=""
    })
    setmain_group2004e({...main_group2004e});
    setValidate({});
    setValidateRefetch({
      value:false,
      init:0
    });
    // triggerButtonClick
    if (buttonReadyRef.current) {
      eventBus.off("buttonReady", buttonReadyRef.current);
      buttonReadyRef.current = null;
    }
    triggerGuardRef.current = false;
    const handler = (id: string) => {
      if (id === "search26ced" && !triggerGuardRef.current) {
        triggerGuardRef.current = true;
        eventBus.off("buttonReady", handler);
        buttonReadyRef.current = null;
        eventBus.emit("triggerButton", "search26ced");
      }
    };
    buttonReadyRef.current = handler;
    eventBus.on("buttonReady", handler);
    eventBus.emit("triggerButton", "search26ced");
    // refreshElement
    //riseListen
    // for group
    if (Array.isArray(operational_pending_table0a253Props?.selectedIds) && operational_pending_table0a253Props.selectedIds.length) {
      await Promise.all(
        operational_pending_table0a253Props.selectedIds.map((id: number) =>
          unlocktable0a253Record(id, token)
        )
      );
    }
    setoperational_pending_table0a253Props((pre:any)=>({
      ...pre,
      refresh:!pre?.refresh,
      skipUnlockOnRefresh:true,
      itsrefreshElementtriggered:true,
      selectedIds:[],
      presetValues: '',
      clearData: true,
      filterProps:[]
    }));
    setLockedData({}) //Clears lockedData and resets it in subsequent screens.
    lockedData={} //Clears lockedData; clicking the button again without a selection returns no value.
    setValidate({}); 
    setValidateRefetch({
      value:false,
      init:0
    });
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setmain_group2004e((prev: any) => ({ ...prev, clear: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setmain_group2004e((prev: any) => ({ ...prev, clear: false }));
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

  if (clearf5757?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `22 / 25`,gridRow: `56 / 66`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-gradient-to-r !from-[#651512] !to-[#B8322B] !text-white !rounded-md"
          onClick={handleClick}
          view='action'
          disabled= {clearf5757?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
        >
          {keyset("Clear")}
        </Button>}
      </div>
    
  )
}

export default Buttonclear

