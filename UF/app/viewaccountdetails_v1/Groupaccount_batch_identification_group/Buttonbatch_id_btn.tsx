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
 

const Buttonbatch_id_btn = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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

  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_text562c1, setaccount_batch_identification_text562c1}= useContext(TotalContext) as TotalContextProps;
  const {batch_id_btnb4d70, setbatch_id_btnb4d70}= useContext(TotalContext) as TotalContextProps;
  const {batch_idf1f0a, setbatch_idf1f0a}= useContext(TotalContext) as TotalContextProps;
  const {account_no272dc, setaccount_no272dc}= useContext(TotalContext) as TotalContextProps;
  const {batch_name5dc61, setbatch_name5dc61}= useContext(TotalContext) as TotalContextProps;
  const {cust_ssn73570, setcust_ssn73570}= useContext(TotalContext) as TotalContextProps;
  const {seller_named7055, setseller_named7055}= useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27, setvalidation_group43a27}= useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27Props, setvalidation_group43a27Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps;
  const {dfd_validation_v1Props, setdfd_validation_v1Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const account_batch_identification_groupab61dRef = useRef(account_batch_identification_groupab61d);
  useEffect(() => {
    account_batch_identification_groupab61dRef.current = account_batch_identification_groupab61d;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [account_batch_identification_groupab61d]);
  
  //group props in ref to access latest props value
  const account_batch_identification_groupab61dPropsRef = useRef(account_batch_identification_groupab61dProps);
  useEffect(() => {
    account_batch_identification_groupab61dPropsRef.current = account_batch_identification_groupab61dProps;
  }, [account_batch_identification_groupab61dProps]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
        codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
        codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
        codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
        codeStates['account_batch_identification_group'] = account_batch_identification_groupab61d,
        codeStates['setaccount_batch_identification_group'] = setaccount_batch_identification_groupab61d,
        codeStates['account_batch_identification_groupab61d'] = account_batch_identification_groupab61dProps,
        codeStates['setaccount_batch_identification_groupab61d'] = setaccount_batch_identification_groupab61dProps,
        codeStates['account_batch_identification_text'] = account_batch_identification_text562c1,
        codeStates['setaccount_batch_identification_text'] = setaccount_batch_identification_text562c1,
        codeStates['batch_id_btn'] = batch_id_btnb4d70,
        codeStates['setbatch_id_btn'] = setbatch_id_btnb4d70,
        codeStates['batch_id'] = batch_idf1f0a,
        codeStates['setbatch_id'] = setbatch_idf1f0a,
        codeStates['account_no'] = account_no272dc,
        codeStates['setaccount_no'] = setaccount_no272dc,
        codeStates['batch_name'] = batch_name5dc61,
        codeStates['setbatch_name'] = setbatch_name5dc61,
        codeStates['cust_ssn'] = cust_ssn73570,
        codeStates['setcust_ssn'] = setcust_ssn73570,
        codeStates['seller_name'] = seller_named7055,
        codeStates['setseller_name'] = setseller_named7055,
        codeStates['validation_group'] = validation_group43a27,
        codeStates['setvalidation_group'] = setvalidation_group43a27,
        codeStates['validation_group43a27'] = validation_group43a27Props,
        codeStates['setvalidation_group43a27'] = setvalidation_group43a27Props,
        codeStates['dynamic_group'] = dynamic_groupc1319,
        codeStates['setdynamic_group'] = setdynamic_groupc1319,
        codeStates['dynamic_groupc1319'] = dynamic_groupc1319Props,
        codeStates['setdynamic_groupc1319'] = setdynamic_groupc1319Props,
        codeStates['timeline_compliance_dates_group'] = timeline_compliance_dates_group8109b,
        codeStates['settimeline_compliance_dates_group'] = settimeline_compliance_dates_group8109b,
        codeStates['timeline_compliance_dates_group8109b'] = timeline_compliance_dates_group8109bProps,
        codeStates['settimeline_compliance_dates_group8109b'] = settimeline_compliance_dates_group8109bProps,
        codeStates['financial_ledger_balances_group'] = financial_ledger_balances_group3ab6e,
        codeStates['setfinancial_ledger_balances_group'] = setfinancial_ledger_balances_group3ab6e,
        codeStates['financial_ledger_balances_group3ab6e'] = financial_ledger_balances_group3ab6eProps,
        codeStates['setfinancial_ledger_balances_group3ab6e'] = setfinancial_ledger_balances_group3ab6eProps,
        codeStates['legal_jurisdiction_venue_group'] = legal_jurisdiction_venue_group9cf8a,
        codeStates['setlegal_jurisdiction_venue_group'] = setlegal_jurisdiction_venue_group9cf8a,
        codeStates['legal_jurisdiction_venue_group9cf8a'] = legal_jurisdiction_venue_group9cf8aProps,
        codeStates['setlegal_jurisdiction_venue_group9cf8a'] = setlegal_jurisdiction_venue_group9cf8aProps,
        codeStates['comments_group'] = comments_group105ef,
        codeStates['setcomments_group'] = setcomments_group105ef,
        codeStates['comments_group105ef'] = comments_group105efProps,
        codeStates['setcomments_group105ef'] = setcomments_group105efProps,
        codeStates['dynamicactions'] = dynamicactionsf109a,
        codeStates['setdynamicactions'] = setdynamicactionsf109a,
        codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
        codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,
        codeStates['dfd_validation_v1'] = dfd_validation_v1Props,
        codeStates['setdfd_validation_v1'] = setdfd_validation_v1Props,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {viewaccountdetails_v1, setviewaccountdetails_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...account_batch_identification_groupab61dRef.current,...data};
      let parentRowSpan = 41;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "d395d5fead2742879d60406f5b8ab61d",
        "ebc4715afb604490ae513de9b99b4d70"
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
      if (id === "batch_id_btnb4d70") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "ebc4715afb604490ae513de9b99b4d70") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "batch_id_btnb4d70");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!batch_id_btnb4d70?.trigger) return;
      if(batch_id_btnb4d70?.trigger){
      setbatch_id_btnb4d70((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(500)
        await handleClick()
      })();
    }
  },[batch_id_btnb4d70?.trigger])

  useEffect(()=>{
    if(batch_id_btnb4d70?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[batch_id_btnb4d70?.refresh])
  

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
      setValidate((pre: any) => ({ ...pre, viewAccountDetails_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
//setSearchFilters
async function handleSearch0() {
  let mainData: any =  nullFilter(structuredClone(account_batch_identification_groupab61dRef.current));
  let temp: any = {}
  account_batch_identification_groupab61dProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [ 
      {
        "key": "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"8ef59d6b7e15459f9c5b036ca4de2802",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "8ef59d6b7e15459f9c5b036ca4de2802",
        "object": {
          "properties.batch_id": "cc4bea24c4f54b2d814131e1055f1f0a",
          "properties.account_no": "d33ebcbc777b415387e1654565f272dc"
        }
      }
    ]
  }
];
  
  if(account_batch_identification_groupab61dProps?.needToSpread?.length){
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
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){


    const { filterData: _, key, ...restBody } = te_refreshBody
    let paginationBody =  {};
    paginationBody={...restBody,
      key: key
        ?.replace(':AFC:', ':AFCP:')
        .replace(':AF:', ':AFP:')
        .replace(':DF-DFD:', ':DF-DST:'),
      filterData :te_refreshBody?.filterData
    }

    const pagination = await AxiosService.post(
      '/UF/pagination',
      paginationBody,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    )
    setdfd_validation_v1Props(
      pagination?.data?.records
    );
  }
  let neglet0:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet0)
  setdynamic_groupc1319Props((prev: any) => {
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
      batch_id_btnb4d70: true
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
        setaccount_batch_identification_groupab61d((prev: any) => ({ ...prev, batch_id_btn: true }));
      await  handleSearch0();
        //onClick

      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setaccount_batch_identification_groupab61d((prev: any) => ({ ...prev, batch_id_btn: false }));
      if(typeof err == 'string')
        toast(err, 'danger');
      else if(err instanceof Error)
        toast(err.message, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setaccount_batch_identification_groupab61d((prev: any) => ({ ...prev, batch_id_btn: false }));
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

  if (batch_id_btnb4d70?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `20 / 22`,gridRow: `1 / 2`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className=""
          onClick={handleClick}
          view='action'
          disabled= {batch_id_btnb4d70?.isDisabled ? true : false}
          pin='circle-circle'
          contentAlign={"center"}
        >
          {keyset("")}
        </Button>}
      </div>
    
  )
}

export default Buttonbatch_id_btn

