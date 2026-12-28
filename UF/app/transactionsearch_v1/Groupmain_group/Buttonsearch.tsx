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
 

const Buttonsearch = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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
  const {vgph_source_main4eeb1, setvgph_source_main4eeb1}= useContext(TotalContext) as TotalContextProps;
  const {vgph_source_main4eeb1Props, setvgph_source_main4eeb1Props}= useContext(TotalContext) as TotalContextProps;
  const {dfd_transactionproductstatuscount_v1Props, setdfd_transactionproductstatuscount_v1Props}= useContext(TotalContext) as TotalContextProps;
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
        codeStates['vgph_source_main'] = vgph_source_main4eeb1,
        codeStates['setvgph_source_main'] = setvgph_source_main4eeb1,
        codeStates['vgph_source_main4eeb1'] = vgph_source_main4eeb1Props,
        codeStates['setvgph_source_main4eeb1'] = setvgph_source_main4eeb1Props,
        codeStates['dfd_transactionproductstatuscount_v1'] = dfd_transactionproductstatuscount_v1Props,
        codeStates['setdfd_transactionproductstatuscount_v1'] = setdfd_transactionproductstatuscount_v1Props,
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
        "adfbd0e12f5943d7d3e8ed0a64226ced"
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
      if (id === "search26ced") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "adfbd0e12f5943d7d3e8ed0a64226ced") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "search26ced");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!search26ced?.trigger) return;
      if(search26ced?.trigger){
      setsearch26ced((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[search26ced?.trigger])

  useEffect(()=>{
    if(search26ced?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[search26ced?.refresh])
  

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
//setSearchFilters
async function handleSearch0() {
  let mainData: any =  nullFilter(structuredClone(main_group2004eRef.current));
  let temp: any = {}
  main_group2004eProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [ 
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"90cc5b6f40344f6fbd9a4d6a6a21a8de",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "90cc5b6f40344f6fbd9a4d6a6a21a8de",
        "object": {
          "properties.sm_uuid": "2451349df7ec49126e4bbcfef0b99c55",
          "properties.trs_status": "2b01646ea3f229680a094c7af09b4c12"
        }
      }
    ]
  }
];
  
  if(main_group2004eProps?.needToSpread?.length){
    filterProps = spreadedValues;
  }else{
    filterProps = originalFiltervalues;
  }
  let filterData = await getFilterProps(filterProps, mainData);
  filterData = filterData.map((item: any) => {
    const { DFDkey, ...rest } = item
      return rest
  })

  filterData=nullFilter(filterData)
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationData.pageSize || 10,
    page:paginationData.page || 1
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  let neglet0:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet0)
  setvgph_source_main4eeb1Props((prev: any) => {
    const existingFilters = prev.filterProps ?? [];
  let mergedData: any;


  mergedData = [...existingFilters];
  filterData.forEach((newFilter: any) => {
    const existingIndex = mergedData.findIndex(
      (f: any) => f.nodeId === newFilter.nodeId
    );
    if (existingIndex >= 0) {
      const existingFilter = mergedData[existingIndex];

      const cleanedExisting = Object.keys(existingFilter).reduce(
        (acc: any, key: string) => {
          if (
            key === 'nodeId' ||
            !key.startsWith('properties.')
          ) {
            acc[key] = existingFilter[key];
          }
          return acc;
        },
        {}
      );

      mergedData[existingIndex] = {
        ...cleanedExisting,
        ...newFilter
      };
    } else {
      mergedData.push(newFilter);
    }
  });


  return {
    ...prev,
    filterProps: mergedData,
    filterControllers: {
      ...prev.filterControllers,
      search26ced: true
    }
  };
  });
  }
  ///////////////
  const handleClick=async(showModal: boolean = true)=>{
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setmain_group2004e((prev: any) => ({ ...prev, search: true }));
      await  handleSearch0();
        //onClick

    // clearHandler riseListen
    // for group
    Object.keys(main_group2004e).map((keys:any)=>{         
      main_group2004e[keys]="";
    })
    setmain_group2004e({...main_group2004e});
    setValidate({});
    setValidateRefetch({
      value:false,
      init:0
    });
    // closeHandler 
    eventBus.emit('closeModal', 'transactionsearch');
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setmain_group2004e((prev: any) => ({ ...prev, search: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setmain_group2004e((prev: any) => ({ ...prev, search: false }));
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

  if (search26ced?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `19 / 22`,gridRow: `56 / 66`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-gradient-to-r !from-[#651512] !to-[#B8322B] !text-white !rounded-md"
          onClick={handleClick}
          view='action'
          disabled= {search26ced?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
          icon="MdSearch"
          iconDisplay='Start with Icon'
        >
          {keyset("Search")}
        </Button>}
      </div>
    
  )
}

export default Buttonsearch

