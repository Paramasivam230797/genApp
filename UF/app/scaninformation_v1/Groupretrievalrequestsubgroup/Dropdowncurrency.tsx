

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
const Dropdowncurrency = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {dfd_currencycombo_v1Props, setdfd_currencycombo_v1Props} = useContext(TotalContext) as TotalContextProps; 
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
  const {retrieval_req_admi006_maingroupb3001, setretrieval_req_admi006_maingroupb3001}= useContext(TotalContext) as TotalContextProps;
  const {retrieval_req_admi006_maingroupb3001Props, setretrieval_req_admi006_maingroupb3001Props}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48, setretrievalrequestsubgroup93f48}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48Props, setretrievalrequestsubgroup93f48Props}= useContext(TotalContext) as TotalContextProps;
  const {currencyd650f, setcurrencyd650f}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_vale28be5, setcontrol_amount_vale28be5}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91b, setdynamicactions3e91b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91bProps, setdynamicactions3e91bProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  let getMapperDetailsBody: getMapperDetailsDto;
  const [currencyOptions, setcurrencyOptions] = useState<string[]>([]);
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
      "93c575730e1c2c846a91292360c93f48",
      "b1ef84e66ab24cacbe8b58626cfd650f"
    );
    if(orchestrationData?.data?.code)
    {
      setAllCode(orchestrationData?.data?.code)
    }
    if(dfd_currencycombo_v1Props.dstKey){
      dstKey = dfd_currencycombo_v1Props.dstKey
    }else{
      dstKey=orchestrationData?.data?.dfdKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
    }
    if (!value && "hasLogicCenter" in dfd_currencycombo_v1Props && !dfd_currencycombo_v1Props.hasLogicCenter && !dfdFlag) {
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
      setcurrencyOptions(temp);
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
  },[currencyd650f?.refresh])  

  const handlechange = async(value: any) => {
    isUserSelectionRef.current = true;
    if(value.length>0){
      await getDropdownData(value)
      setretrievalrequestsubgroup93f48((prev: any) => ({ ...prev,currencyd650f: value }))
      setIsRequredData(false)
    }else{
      let temp:any = retrievalrequestsubgroup93f48;
      delete temp.currency;
      delete temp.CURRENCY;
      delete temp.currencyd650f;
      setretrievalrequestsubgroup93f48(temp);
      getDropdownData(undefined, 1, true);
      setIsRequredData(true);
    }
     setError('')
    setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,currency:undefined}}));
    await handleClick(value);
  };

    const fetchDropdownData = async()=>{
    let tempValue:any=""
    if(retrievalrequestsubgroup93f48.currency){
      if(Array.isArray(dfd_currencycombo_v1Props)){
        if(dfd_currencycombo_v1Props?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)){
          setdropdownValue([dfd_currencycombo_v1Props?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)?.currency_desc])
          tempValue=dfd_currencycombo_v1Props?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)?.currency_desc
        }else{
          setdropdownValue([retrievalrequestsubgroup93f48.currency])
          tempValue=retrievalrequestsubgroup93f48.currency
        }
      }else{
        let dstKey:string = dfd_currencycombo_v1Props.dstKey;
        const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        {
          key:dstKey,
          page:currentPage,
          count:PAGE_SIZE,
          searchFilter:{currency_code:retrievalrequestsubgroup93f48.currency}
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
      if(api_paginationData?.data?.records?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)){
        setdropdownValue([api_paginationData?.data?.records?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)?.currency_desc ])
        tempValue=api_paginationData?.data?.records?.find((item: any) => item.currency_code === retrievalrequestsubgroup93f48.currency)?.currency_desc
      }else{
        setdropdownValue([retrievalrequestsubgroup93f48.currency])
        tempValue=retrievalrequestsubgroup93f48.currency
      }   
      }
    }
    if(currencyd650f?.trigger == true)
    {
      await handlechange(tempValue)
      setcurrencyd650f((pre:any)=>({...pre,trigger:false}))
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
  },[retrievalrequestsubgroup93f48.currency, isDropdownDataReady])

  useEffect(() => {
    if(Array.isArray(dfd_currencycombo_v1Props) && dfd_currencycombo_v1Props?.length == 1){
    // setretrievalrequestsubgroup93f48((pre:any)=>({...pre,currency:dfd_currencycombo_v1Props[0]?.currency}))
    }
  },[dfd_currencycombo_v1Props])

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
      setretrievalrequestsubgroup93f48((prev: any) => ({ ...prev, currency: getMapperDetailsBindValues[value],CURRENCY: getMapperDetails}))
         setIsRequredData(false)
    } else {
       setretrievalrequestsubgroup93f48((prev: any) => ({ ...prev, currency: '', currencyd650f: '' }))
        setIsRequredData(true)
    }
    setError('')
    setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,currency:undefined}}));
   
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
        codeStates['retrieval_req_admi006_maingroup'] = retrieval_req_admi006_maingroupb3001,
        codeStates['setretrieval_req_admi006_maingroup'] = setretrieval_req_admi006_maingroupb3001,
        codeStates['retrieval_req_admi006_maingroupb3001'] = retrieval_req_admi006_maingroupb3001Props,
        codeStates['setretrieval_req_admi006_maingroupb3001'] = setretrieval_req_admi006_maingroupb3001Props,
        codeStates['retrievalrequestsubgroup'] = retrievalrequestsubgroup93f48,
        codeStates['setretrievalrequestsubgroup'] = setretrievalrequestsubgroup93f48,
        codeStates['retrievalrequestsubgroup93f48'] = retrievalrequestsubgroup93f48Props,
        codeStates['setretrievalrequestsubgroup93f48'] = setretrievalrequestsubgroup93f48Props,
        codeStates['currency'] = currencyd650f,
        codeStates['setcurrency'] = setcurrencyd650f,
        codeStates['control_amount_vale'] = control_amount_vale28be5,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_vale28be5,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,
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
  const retrievalrequestsubgroup93f48Ref = useRef<any>(retrievalrequestsubgroup93f48);
  useEffect(() => { retrievalrequestsubgroup93f48Ref.current = retrievalrequestsubgroup93f48; }, [retrievalrequestsubgroup93f48]);
    useEffect(()=>{
        handleBlur()
       const handler = (id:any) => {
          if (id === "b1ef84e66ab24cacbe8b58626cfd650f") {
        handleClick(retrievalrequestsubgroup93f48Ref?.current?.currencyd650f?retrievalrequestsubgroup93f48Ref?.current?.currencyd650f:"");
          }
        };
        eventBus.on("triggerElement|onClick", handler);
        eventBus.emit("DropdownReady", "b1ef84e66ab24cacbe8b58626cfd650f");
        return () => {
          eventBus.off("triggerElement|onClick", handler);
        };
    },[validateRefetch.value])

  useEffect(() => {
    if(initialCount!=0)
     setretrievalrequestsubgroup93f48((pre:any)=>({...pre,currency:""}))
    else
      setInitialCount(1)
  },[currencyd650f?.refresh])
  

  if (currencyd650f?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{
        gridColumn: `1 / 25`,
        gridRow: `3 / 17`,
        gap:``, 
        height: `100%`,
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column'}} >
      <Dropdown   
        className=""    
        disabled= {currencyd650f?.isDisabled ? true : false}
        contentAlign={"center"}
        headerPosition='top'
        headerText={
          <>
            Currency
            {isRequredData && <span style={{ color: 'red' }}> *</span>}
          </>
        }
        static={true}
        staticProps={currencyOptions}
        onLoadMore={loadMore}
        isLoadingMore={isLoadingMore}
        placeholder={keyset("")} 
        filterable={true} 
        hasClear={true} 
        onChange={handlechange} 
        value={retrievalrequestsubgroup93f48?.currencyd650f ? [retrievalrequestsubgroup93f48?.currencyd650f] : (retrievalrequestsubgroup93f48?.currency ? dropdownValue : [])}
        validationState={validate?.scanInformation_v1?.currency ? "invalid" : undefined}
        />
    </div>
  );
};

export default Dropdowncurrency;
