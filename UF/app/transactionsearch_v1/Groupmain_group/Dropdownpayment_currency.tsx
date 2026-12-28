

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
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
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
import getErrorMessage from '@/app/utils/errorMessage';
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
const Dropdownpayment_currency = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {dfd_combocurrencysearch_v1Props, setdfd_combocurrencysearch_v1Props} = useContext(TotalContext) as TotalContextProps; 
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
  //////////////
  let getMapperDetailsBody: getMapperDetailsDto;
  const [payment_currencyOptions, setpayment_currencyOptions] = useState<string[]>([]);
  let category : string
  let bindtranValue:any;
  let code:any;
  let getSourceFilterColumn:string = "";
  let copySourceFilterColumn:string = "";
  category = "";

  const getDropdownData = async(value?:any, page: number = 1, skipAutoSet: boolean = false)=>{
    let mapperValue: string =  `currency_desc`
    let mapperText: string =  `currency_code`
    bindtranValue = value;
    let searchFilterData: Record<string, any> ={};
    let dstKey:string = "";
    const orchestrationData :any = getControlOrchestrationData(
      controlData,
      "cd917ff32f5c0bdc30f003004782004e",
      "3b25fc456e73bca27e3b85f441476f22"
    );
    if(orchestrationData?.data?.code)
    {
      setAllCode(orchestrationData?.data?.code)
    }
    if(dfd_combocurrencysearch_v1Props.dstKey){
      dstKey = dfd_combocurrencysearch_v1Props.dstKey
    }else{
      dstKey=orchestrationData?.data?.dfdKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
    }
    if (!value && "hasLogicCenter" in dfd_combocurrencysearch_v1Props && !dfd_combocurrencysearch_v1Props.hasLogicCenter && !dfdFlag) {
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
      setpayment_currencyOptions(temp);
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
  },[payment_currency76f22?.refresh])  

  const handlechange = async(value: any) => {
    isUserSelectionRef.current = true;
    if(value.length>0){
      await getDropdownData(value)
      setmain_group2004e((prev: any) => ({ ...prev,payment_currency76f22: value }))
      setIsRequredData(false)
    }else{
      let temp:any = main_group2004e;
      delete temp.payment_currency;
      delete temp.PAYMENT_CURRENCY;
      delete temp.payment_currency76f22;
      setmain_group2004e(temp);
      getDropdownData(undefined, 1, true);
      setIsRequredData(true);
    }
     setError('')
    setValidate((pre:any)=>({...pre,transactionSearch_v1:{...pre?.transactionSearch_v1,payment_currency:undefined}}));
    await handleClick(value);
  };

    const fetchDropdownData = async()=>{
    let tempValue:any=""
    if(main_group2004e.payment_currency){
      if(Array.isArray(dfd_combocurrencysearch_v1Props)){
        if(dfd_combocurrencysearch_v1Props?.find((item: any) => item.currency_code === main_group2004e.payment_currency)){
          setdropdownValue([dfd_combocurrencysearch_v1Props?.find((item: any) => item.currency_code === main_group2004e.payment_currency)?.currency_desc])
          tempValue=dfd_combocurrencysearch_v1Props?.find((item: any) => item.currency_code === main_group2004e.payment_currency)?.currency_desc
        }else{
          setdropdownValue([main_group2004e.payment_currency])
          tempValue=main_group2004e.payment_currency
        }
      }else{
        let dstKey:string = dfd_combocurrencysearch_v1Props.dstKey;
        const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        {
          key:dstKey,
          page:currentPage,
          count:PAGE_SIZE,
          searchFilter:{currency_code:main_group2004e.payment_currency}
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
      if(api_paginationData?.data?.records?.find((item: any) => item.currency_code === main_group2004e.payment_currency)){
        setdropdownValue([api_paginationData?.data?.records?.find((item: any) => item.currency_code === main_group2004e.payment_currency)?.currency_desc ])
        tempValue=api_paginationData?.data?.records?.find((item: any) => item.currency_code === main_group2004e.payment_currency)?.currency_desc
      }else{
        setdropdownValue([main_group2004e.payment_currency])
        tempValue=main_group2004e.payment_currency
      }   
      }
    }
    if(payment_currency76f22?.trigger == true)
    {
      await handlechange(tempValue)
      setpayment_currency76f22((pre:any)=>({...pre,trigger:false}))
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
  },[main_group2004e.payment_currency, isDropdownDataReady])

  useEffect(() => {
    if(Array.isArray(dfd_combocurrencysearch_v1Props) && dfd_combocurrencysearch_v1Props?.length == 1){
    // setmain_group2004e((pre:any)=>({...pre,payment_currency:dfd_combocurrencysearch_v1Props[0]?.payment_currency}))
    }
  },[dfd_combocurrencysearch_v1Props])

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
      setmain_group2004e((prev: any) => ({ ...prev, payment_currency: getMapperDetailsBindValues[value],PAYMENT_CURRENCY: getMapperDetails}))
         setIsRequredData(false)
    } else {
       setmain_group2004e((prev: any) => ({ ...prev, payment_currency: '', payment_currency76f22: '' }))
        setIsRequredData(true)
    }
    setError('')
    setValidate((pre:any)=>({...pre,transactionSearch_v1:{...pre?.transactionSearch_v1,payment_currency:undefined}}));
   
    //dynamic 
    let selectedObj=dfData?.find((items:any)=>(items?.currency_code==getMapperDetailsBindValues[value] && items?.currency_desc==value)) || {}
    selected.current={
      ...selectedObj||{},
      currency_desc:value,
      currency_code:getMapperDetailsBindValues[value]
    }
    customecode = allCode
    if (customecode != '') {
      let codeStates: any = {}      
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
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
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
  const main_group2004eRef = useRef<any>(main_group2004e);
  useEffect(() => { main_group2004eRef.current = main_group2004e; }, [main_group2004e]);
    useEffect(()=>{
        handleBlur()
       const handler = (id:any) => {
          if (id === "3b25fc456e73bca27e3b85f441476f22") {
        handleClick(main_group2004eRef?.current?.payment_currency76f22?main_group2004eRef?.current?.payment_currency76f22:"");
          }
        };
        eventBus.on("triggerElement|onClick", handler);
        eventBus.emit("DropdownReady", "3b25fc456e73bca27e3b85f441476f22");
        return () => {
          eventBus.off("triggerElement|onClick", handler);
        };
    },[validateRefetch.value])

  useEffect(() => {
    if(initialCount!=0)
     setmain_group2004e((pre:any)=>({...pre,payment_currency:""}))
    else
      setInitialCount(1)
  },[payment_currency76f22?.refresh])
  

  if (payment_currency76f22?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{
        gridColumn: `9 / 17`,
        gridRow: `21 / 35`,
        gap:``, 
        height: `100%`,
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column'}} >
      <Dropdown   
        className="!rounded-lg"    
        disabled= {payment_currency76f22?.isDisabled ? true : false}
        contentAlign={"center"}
        headerPosition='top'
        headerText={
          <>
            Payment Currency
            {isRequredData && <span style={{ color: 'red' }}> *</span>}
          </>
        }
        static={true}
        staticProps={payment_currencyOptions}
        onLoadMore={loadMore}
        isLoadingMore={isLoadingMore}
        placeholder={keyset("")} 
        filterable={true} 
        hasClear={true} 
        onChange={handlechange} 
        value={main_group2004e?.payment_currency76f22 ? [main_group2004e?.payment_currency76f22] : (main_group2004e?.payment_currency ? dropdownValue : [])}
        validationState={validate?.transactionSearch_v1?.payment_currency ? "invalid" : undefined}
        />
    </div>
  );
};

export default Dropdownpayment_currency;
