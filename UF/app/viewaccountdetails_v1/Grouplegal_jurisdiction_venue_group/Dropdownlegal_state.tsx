

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import i18n from '@/app/components/i18n';
import { AxiosService } from "@/app/components/axiosService";
import { useInfoMsg } from '@/app/components/infoMsgHandler';
import { useRouter } from 'next/navigation';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useGlobal } from '@/context/GlobalContext'
import { getDropdownDetailsNew } from '@/app/utils/getMapperDetails';
import { codeExecution } from '@/app/utils/codeExecution';
import { eventBus } from '@/app/eventBus';
import { Dropdown } from '@/components/Dropdown';
import { Text } from '@/components/Text';
import {Modal} from '@/components/Modal';
import { Icon } from '@/components/Icon';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getMapperDetailsDto,uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import * as v from 'valibot';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import evaluateDecisionTable from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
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
let dfData:any;
let dfdFlag:boolean = false;
let getMapperDetailsBindValues:Record<string, any> ={} ;
const Dropdownlegal_state = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const { validate, setValidate } = useContext(
    TotalContext
  ) as TotalContextProps
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const keyset:Function=i18n.keyset("language");
  const [initialCount,setInitialCount]=useState<number>(0)
  let getMapperDetails:string[];
  let getMapperDetailsValues:string[];
  const toast:Function=useInfoMsg();
  const routes: AppRouterInstance = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const prevRefreshRef = useRef<any>(false);
  const loadingMoreRef = useRef<boolean>(false);    
  const isUserSelectionRef = useRef<boolean>(false);
  const [isDropdownDataReady, setIsDropdownDataReady] = useState<boolean>(false);
  let customecode:string="";
  const [allCode,setAllCode]=useState<string>("");
  const [ruleCode,setRuleCode]=useState<string>("");  
  const [dropdownValue, setdropdownValue] = useState<string | string[]>("");
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  let items:any = [];
  //showComponentAsPopup || showArtifactAsModal
 /////////////
   //another screen
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps;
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
  const {legal_jurisdiction_venue_textb57ee, setlegal_jurisdiction_venue_textb57ee}= useContext(TotalContext) as TotalContextProps;
  const {legal_state15786, setlegal_state15786}= useContext(TotalContext) as TotalContextProps;
  const {court_code02ae6, setcourt_code02ae6}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  let getMapperDetailsBody: getMapperDetailsDto;
  const [legal_stateOptions, setlegal_stateOptions] = useState<string[]>([]);
  let category : string
  let bindtranValue:any;
  let code:any;
  let getSourceFilterColumn:string = "";
  let copySourceFilterColumn:string = "";
  category = "";

  const getDropdownData = async(value?:any, page: number = 1, skipAutoSet: boolean = false)=>{
    let mapperValue: string =  `name`
    let mapperText: string =  `code`
    bindtranValue = value;
    let searchFilterData: Record<string, any> ={};
    let dstKey:string = "";
    const orchestrationData :any = getControlOrchestrationData(
      controlData,
      "c8cfd32ff3974f30b02a7b435c39cf8a",
      "0ad4b3b322d848be9ac79532b9c15786"
    );
    if(orchestrationData?.data?.code)
    {
      setAllCode(orchestrationData?.data?.code)
    }
    if(dfd_statecodecombo_v1Props.dstKey){
      dstKey = dfd_statecodecombo_v1Props.dstKey
    }else{
      dstKey=orchestrationData?.data?.dfdKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
    }
    if (!value && "hasLogicCenter" in dfd_statecodecombo_v1Props && !dfd_statecodecombo_v1Props.hasLogicCenter && !dfdFlag) {
    const api_paginationData:any = await AxiosService.post(
      '/UF/pagination',
      {
        key:dstKey,
        page:page,
        count:PAGE_SIZE,
        searchFilter:searchFilterData
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    )
    if (api_paginationData?.data?.records.length === 0) {
      dfdFlag = true
    }
    if (Array.isArray(dfData)) {
      dfData = [...dfData, ...api_paginationData?.data?.records];
    } else {
      dfData = api_paginationData?.data?.records;
    }
    }else if(!value && !dfdFlag){
    const api_paginationData:any = await AxiosService.post(
      '/UF/pagination',
      {
        key:dstKey,
        page:page,
        count:PAGE_SIZE,
        searchFilter:searchFilterData
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    )
    if (api_paginationData?.data?.records.length === 0) {
      dfdFlag = true
    }
    if (Array.isArray(dfData)) {
      dfData = [...dfData, ...api_paginationData?.data?.records];
    } else {
      dfData = api_paginationData?.data?.records;
    }
  }

  try{
    getMapperDetails = await getDropdownDetailsNew(dfData,mapperValue,mapperText, bindtranValue, code, getSourceFilterColumn,copySourceFilterColumn)
    getMapperDetailsValues = await getDropdownDetailsNew(dfData,mapperText,mapperValue, bindtranValue, code, getSourceFilterColumn,copySourceFilterColumn)
    if(!bindtranValue){
      getMapperDetails.map((item: any) => {
        getMapperDetailsBindValues[item] = getMapperDetailsValues[getMapperDetails.indexOf(item)];
      })
    }
    if(!value){
      let temp:any[] = getMapperDetails.filter((item:any, index:any) => getMapperDetails.indexOf(item) === index)
      temp = temp.filter((ele:any)=>ele);
      setlegal_stateOptions(temp);
      if (dfData.length < PAGE_SIZE) setHasMore(false);
    }
    } catch (error) {
      console.error("Error fetching mapper details for dropdown:", error);
    }
  }

  const loadMore = async () => {
    if (!hasMore || loadingMoreRef.current) return;
    loadingMoreRef.current = true;
    setIsLoadingMore(true);
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    await getDropdownData(undefined, nextPage);
    setIsLoadingMore(false);
    loadingMoreRef.current = false;
  }


  useEffect(() => {
    const fetchGetDropdownData = async () => {
    setCurrentPage(currentPage);
    setHasMore(true);
    setIsDropdownDataReady(false);
    await getDropdownData(undefined, currentPage).then(() => {
      setIsDropdownDataReady(true);
    });
    };
  fetchGetDropdownData();
  },[legal_state15786?.refresh])  

  const handlechange = async(value: any) => {
    isUserSelectionRef.current = true;
    if(value.length>0){
      await getDropdownData(value)
      setlegal_jurisdiction_venue_group9cf8a((prev: any) => ({ ...prev,legal_state15786: value }))
      setIsRequredData(false)
    }else{
      let temp:any = legal_jurisdiction_venue_group9cf8a;
      delete temp.state_code;
      delete temp.STATE_CODE;
      delete temp.legal_state15786;
      setlegal_jurisdiction_venue_group9cf8a(temp);
      getDropdownData(undefined, 1, true);
      setIsRequredData(true);
    }
     setError('')
    setValidate((pre:any)=>({...pre,viewAccountDetails_v1:{...pre?.viewAccountDetails_v1,state_code:undefined}}));
    await handleClick(value);
  };

    const fetchDropdownData = async()=>{
    let tempValue:any=""
    if(legal_jurisdiction_venue_group9cf8a.state_code){
      if(Array.isArray(dfd_statecodecombo_v1Props)){
        if(dfd_statecodecombo_v1Props?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)){
          setdropdownValue([dfd_statecodecombo_v1Props?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)?.name])
          tempValue=dfd_statecodecombo_v1Props?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)?.name
        }else{
          setdropdownValue([legal_jurisdiction_venue_group9cf8a.state_code])
          tempValue=legal_jurisdiction_venue_group9cf8a.state_code
        }
      }else{
        let dstKey:string = dfd_statecodecombo_v1Props.dstKey;
        const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        {
          key:dstKey,
          page:currentPage,
          count:PAGE_SIZE,
          searchFilter:{code:legal_jurisdiction_venue_group9cf8a.state_code}
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      )
      if (api_paginationData?.data?.error == true) {
        toast(api_paginationData?.data?.errorDetails?.message, 'danger')
        return
      }
      if(api_paginationData?.data?.records?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)){
        setdropdownValue([api_paginationData?.data?.records?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)?.name ])
        tempValue=api_paginationData?.data?.records?.find((item: any) => item.code === legal_jurisdiction_venue_group9cf8a.state_code)?.name
      }else{
        setdropdownValue([legal_jurisdiction_venue_group9cf8a.state_code])
        tempValue=legal_jurisdiction_venue_group9cf8a.state_code
      }   
      }
    }
    if(legal_state15786?.trigger == true)
    {
      await handlechange(tempValue)
      setlegal_state15786((pre:any)=>({...pre,trigger:false}))
      isUserSelectionRef.current = false;
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      if (!isDropdownDataReady) return;
      if (isUserSelectionRef.current) {
        isUserSelectionRef.current = false;
        return;
      }
      await fetchDropdownData();
    };
    fetchData();
  },[legal_jurisdiction_venue_group9cf8a.state_code, isDropdownDataReady])

  useEffect(() => {
    if(Array.isArray(dfd_statecodecombo_v1Props) && dfd_statecodecombo_v1Props?.length == 1){
    // setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,state_code:dfd_statecodecombo_v1Props[0]?.state_code}))
    }
  },[dfd_statecodecombo_v1Props])

  const selected=useRef({})
  const handleClick=async(value?:any)=>{
    if (value.length > 0) {
      let temp:any=[];
      if(Array.isArray(value)){
        for( let val of value){
          if(Array.isArray(val)){
            temp.push(val)
          }else{
            temp.push(val)
          }        
        }
      }
      setlegal_jurisdiction_venue_group9cf8a((prev: any) => ({ ...prev, state_code: getMapperDetailsBindValues[value],STATE_CODE: getMapperDetails}))
         setIsRequredData(false)
    } else {
       setlegal_jurisdiction_venue_group9cf8a((prev: any) => ({ ...prev, state_code: '', legal_state15786: '' }))
        setIsRequredData(true)
    }
    setError('')
    setValidate((pre:any)=>({...pre,viewAccountDetails_v1:{...pre?.viewAccountDetails_v1,state_code:undefined}}));
   
    //dynamic 
    let selectedObj=dfData?.find((items:any)=>(items?.code==getMapperDetailsBindValues[value] && items?.name==value)) || {}
    selected.current={
      ...selectedObj||{},
      name:value,
      code:getMapperDetailsBindValues[value]
    }
    customecode = allCode
    if (customecode != '') {
      let codeStates: any = {}      
        codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
        codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
        codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
        codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
        codeStates['account_batch_identification_group'] = account_batch_identification_groupab61d,
        codeStates['setaccount_batch_identification_group'] = setaccount_batch_identification_groupab61d,
        codeStates['account_batch_identification_groupab61d'] = account_batch_identification_groupab61dProps,
        codeStates['setaccount_batch_identification_groupab61d'] = setaccount_batch_identification_groupab61dProps,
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
        codeStates['legal_jurisdiction_venue_text'] = legal_jurisdiction_venue_textb57ee,
        codeStates['setlegal_jurisdiction_venue_text'] = setlegal_jurisdiction_venue_textb57ee,
        codeStates['legal_state'] = legal_state15786,
        codeStates['setlegal_state'] = setlegal_state15786,
        codeStates['court_code'] = court_code02ae6,
        codeStates['setcourt_code'] = setcourt_code02ae6,
        codeStates['comments_group'] = comments_group105ef,
        codeStates['setcomments_group'] = setcomments_group105ef,
        codeStates['comments_group105ef'] = comments_group105efProps,
        codeStates['setcomments_group105ef'] = setcomments_group105efProps,
        codeStates['dynamicactions'] = dynamicactionsf109a,
        codeStates['setdynamicactions'] = setdynamicactionsf109a,
        codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
        codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,
      codeStates['selected']  = selected
    codeExecution(customecode,codeStates)
    }
    
    try{
    setIsProcessing(true);
    if(value.length==0){
      return
    }
    let te_eventEmitter : any =  {};
    let copyFormhandlerData :any = {}
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
    }finally{
      setIsProcessing(false);
    }
  }
   
  const { validateRefetch, setValidateRefetch } = useContext(
    TotalContext
  ) as TotalContextProps
  //validation
  let schemaArray = [] ;
  const handleBlur = async () => {
    //validation
  }
  const legal_jurisdiction_venue_group9cf8aRef = useRef<any>(legal_jurisdiction_venue_group9cf8a);
  useEffect(() => { legal_jurisdiction_venue_group9cf8aRef.current = legal_jurisdiction_venue_group9cf8a; }, [legal_jurisdiction_venue_group9cf8a]);
    useEffect(()=>{
        handleBlur()
       const handler = (id:any) => {
          if (id === "0ad4b3b322d848be9ac79532b9c15786") {
        handleClick(legal_jurisdiction_venue_group9cf8aRef?.current?.legal_state15786?legal_jurisdiction_venue_group9cf8aRef?.current?.legal_state15786:"");
          }
        };
        eventBus.on("triggerElement|onClick", handler);
        eventBus.emit("DropdownReady", "0ad4b3b322d848be9ac79532b9c15786");
        return () => {
          eventBus.off("triggerElement|onClick", handler);
        };
    },[validateRefetch.value])

  useEffect(() => {
    if(initialCount!=0)
     setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,state_code:""}))
    else
      setInitialCount(1)
  },[legal_state15786?.refresh])
  

  if (legal_state15786?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{
        gridColumn: `1 / 13`,
        gridRow: `9 / 21`,
        gap:``, 
        height: `100%`,
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column'}} >
      <Dropdown   
        className=""    
        disabled= {legal_state15786?.isDisabled ? true : false}
        contentAlign={"center"}
        headerPosition='top'
        headerText={
          <>
            Legal State
            {isRequredData && <span style={{ color: 'red' }}> *</span>}
          </>
        }
        static={true}
        staticProps={legal_stateOptions}
        onLoadMore={loadMore}
        isLoadingMore={isLoadingMore}
        placeholder={keyset("")} 
        filterable={true} 
        hasClear={true} 
        onChange={handlechange} 
        value={legal_jurisdiction_venue_group9cf8a?.legal_state15786 ? [legal_jurisdiction_venue_group9cf8a?.legal_state15786] : (legal_jurisdiction_venue_group9cf8a?.state_code ? dropdownValue : [])}
        validationState={validate?.viewAccountDetails_v1?.state_code ? "invalid" : undefined}
        />
    </div>
  );
};

export default Dropdownlegal_state;
