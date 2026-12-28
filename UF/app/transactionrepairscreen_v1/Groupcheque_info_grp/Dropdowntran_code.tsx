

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
const Dropdowntran_code = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {dfd_trancodecombo_v1Props, setdfd_trancodecombo_v1Props} = useContext(TotalContext) as TotalContextProps; 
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
  const {group56f6c, setgroup56f6c}= useContext(TotalContext) as TotalContextProps;
  const {group56f6cProps, setgroup56f6cProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7, settransaction_tab_group281e7}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7Props, settransaction_tab_group281e7Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab, setdynamic_button_group08eab}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eabProps, setdynamic_button_group08eabProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32be, setcheque_infoa32be}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32beProps, setcheque_infoa32beProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197eProps, setcheque_info_grp6197eProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_accountcfde3, setcr_accountcfde3}= useContext(TotalContext) as TotalContextProps;
  const {cr_name5b716, setcr_name5b716}= useContext(TotalContext) as TotalContextProps;
  const {amount611e0, setamount611e0}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details625b1, setacc_no_details625b1}= useContext(TotalContext) as TotalContextProps;
  const {checknob551c, setchecknob551c}= useContext(TotalContext) as TotalContextProps;
  const {routingnoe9033, setroutingnoe9033}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit35901, setcheckdigit35901}= useContext(TotalContext) as TotalContextProps;
  const {tran_code01360, settran_code01360}= useContext(TotalContext) as TotalContextProps;
  const {dr_account955c6, setdr_account955c6}= useContext(TotalContext) as TotalContextProps;
  const {dr_name3871c, setdr_name3871c}= useContext(TotalContext) as TotalContextProps;
  const {checkboxa7be4, setcheckboxa7be4}= useContext(TotalContext) as TotalContextProps;
  const {signature_screen8ed0c, setsignature_screen8ed0c}= useContext(TotalContext) as TotalContextProps;
  const {uuidd922b, setuuidd922b}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764, setcheck_scan_groupfd764}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764Props, setcheck_scan_groupfd764Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049, setcheque_info_group81049}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049Props, setcheque_info_group81049Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8bProps, setcheque_info_tab_group0db8bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3, settran_ist1bee3}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3Props, settran_ist1bee3Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382, settran_table31382}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382Props, settran_table31382Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406, setcomment_list0c406}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406Props, setcomment_list0c406Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dab, setcomment_table44dab}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dabProps, setcomment_table44dabProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586, setvalidation_list36586}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586Props, setvalidation_list36586Props}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518, setvalidation_tablea1518}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518Props, setvalidation_tablea1518Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60, settran_infoc1a60}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60Props, settran_infoc1a60Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842f, settran_info_group1842f}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842fProps, settran_info_group1842fProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5, settran_info_table1bad5}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5Props, settran_info_table1bad5Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34a, setcomment_info3a34a}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34aProps, setcomment_info3a34aProps}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20, setcmt_info_group83d20}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20Props, setcmt_info_group83d20Props}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1f, setcmt_info_table23e1f}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1fProps, setcmt_info_table23e1fProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2, setrejected_info005b2}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2Props, setrejected_info005b2Props}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772, setreject_info89772}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772Props, setreject_info89772Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06, setrejected_info_list54c06}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06Props, setrejected_info_list54c06Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  let getMapperDetailsBody: getMapperDetailsDto;
  const [tran_codeOptions, settran_codeOptions] = useState<string[]>([]);
  let category : string
  let bindtranValue:any;
  let code:any;
  let getSourceFilterColumn:string = "";
  let copySourceFilterColumn:string = "";
  category = "";

  const getDropdownData = async(value?:any, page: number = 1, skipAutoSet: boolean = false)=>{
    let mapperValue: string =  `description`
    let mapperText: string =  `description`
    bindtranValue = value;
    let searchFilterData: Record<string, any> ={};
    let dstKey:string = "";
    const orchestrationData :any = getControlOrchestrationData(
      controlData,
      "716fb03211d746ad50dace9fd5f6197e",
      "f781e18f1c845f8613a5ae92be401360"
    );
    if(orchestrationData?.data?.code)
    {
      setAllCode(orchestrationData?.data?.code)
    }
    if(dfd_trancodecombo_v1Props.dstKey){
      dstKey = dfd_trancodecombo_v1Props.dstKey
    }else{
      dstKey=orchestrationData?.data?.dfdKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
    }
    if (!value && "hasLogicCenter" in dfd_trancodecombo_v1Props && !dfd_trancodecombo_v1Props.hasLogicCenter && !dfdFlag) {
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
      settran_codeOptions(temp);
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
  },[tran_code01360?.refresh])  

  const handlechange = async(value: any) => {
    isUserSelectionRef.current = true;
    if(value.length>0){
      await getDropdownData(value)
      setcheque_info_grp6197e((prev: any) => ({ ...prev,tran_code01360: value }))
      setIsRequredData(false)
    }else{
      let temp:any = cheque_info_grp6197e;
      delete temp.tran_code;
      delete temp.TRAN_CODE;
      delete temp.tran_code01360;
      setcheque_info_grp6197e(temp);
      getDropdownData(undefined, 1, true);
      setIsRequredData(true);
    }
     setError('')
    setValidate((pre:any)=>({...pre,transactionRepairScreen_v1:{...pre?.transactionRepairScreen_v1,tran_code:undefined}}));
    await handleClick(value);
  };

    const fetchDropdownData = async()=>{
    let tempValue:any=""
    if(cheque_info_grp6197e.tran_code){
      if(Array.isArray(dfd_trancodecombo_v1Props)){
        if(dfd_trancodecombo_v1Props?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)){
          setdropdownValue([dfd_trancodecombo_v1Props?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)?.description])
          tempValue=dfd_trancodecombo_v1Props?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)?.description
        }else{
          setdropdownValue([cheque_info_grp6197e.tran_code])
          tempValue=cheque_info_grp6197e.tran_code
        }
      }else{
        let dstKey:string = dfd_trancodecombo_v1Props.dstKey;
        const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        {
          key:dstKey,
          page:currentPage,
          count:PAGE_SIZE,
          searchFilter:{description:cheque_info_grp6197e.tran_code}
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
      if(api_paginationData?.data?.records?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)){
        setdropdownValue([api_paginationData?.data?.records?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)?.description ])
        tempValue=api_paginationData?.data?.records?.find((item: any) => item.description === cheque_info_grp6197e.tran_code)?.description
      }else{
        setdropdownValue([cheque_info_grp6197e.tran_code])
        tempValue=cheque_info_grp6197e.tran_code
      }   
      }
    }
    if(tran_code01360?.trigger == true)
    {
      await handlechange(tempValue)
      settran_code01360((pre:any)=>({...pre,trigger:false}))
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
  },[cheque_info_grp6197e.tran_code, isDropdownDataReady])

  useEffect(() => {
    if(Array.isArray(dfd_trancodecombo_v1Props) && dfd_trancodecombo_v1Props?.length == 1){
    // setcheque_info_grp6197e((pre:any)=>({...pre,tran_code:dfd_trancodecombo_v1Props[0]?.tran_code}))
    }
  },[dfd_trancodecombo_v1Props])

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
      setcheque_info_grp6197e((prev: any) => ({ ...prev, tran_code: getMapperDetailsBindValues[value],TRAN_CODE: getMapperDetails}))
         setIsRequredData(false)
    } else {
       setcheque_info_grp6197e((prev: any) => ({ ...prev, tran_code: '', tran_code01360: '' }))
        setIsRequredData(true)
    }
    setError('')
    setValidate((pre:any)=>({...pre,transactionRepairScreen_v1:{...pre?.transactionRepairScreen_v1,tran_code:undefined}}));
   
    //dynamic 
    let selectedObj=dfData?.find((items:any)=>(items?.description==getMapperDetailsBindValues[value] && items?.description==value)) || {}
    selected.current={
      ...selectedObj||{},
      description:getMapperDetailsBindValues[value]
    }
    customecode = allCode
    if (customecode != '') {
      let codeStates: any = {}      
        codeStates['group'] = group56f6c,
        codeStates['setgroup'] = setgroup56f6c,
        codeStates['group56f6c'] = group56f6cProps,
        codeStates['setgroup56f6c'] = setgroup56f6cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group281e7,
        codeStates['settransaction_tab_group'] = settransaction_tab_group281e7,
        codeStates['transaction_tab_group281e7'] = transaction_tab_group281e7Props,
        codeStates['settransaction_tab_group281e7'] = settransaction_tab_group281e7Props,
        codeStates['dynamic_button_group'] = dynamic_button_group08eab,
        codeStates['setdynamic_button_group'] = setdynamic_button_group08eab,
        codeStates['dynamic_button_group08eab'] = dynamic_button_group08eabProps,
        codeStates['setdynamic_button_group08eab'] = setdynamic_button_group08eabProps,
        codeStates['cheque_info'] = cheque_infoa32be,
        codeStates['setcheque_info'] = setcheque_infoa32be,
        codeStates['cheque_infoa32be'] = cheque_infoa32beProps,
        codeStates['setcheque_infoa32be'] = setcheque_infoa32beProps,
        codeStates['cheque_info_grp'] = cheque_info_grp6197e,
        codeStates['setcheque_info_grp'] = setcheque_info_grp6197e,
        codeStates['cheque_info_grp6197e'] = cheque_info_grp6197eProps,
        codeStates['setcheque_info_grp6197e'] = setcheque_info_grp6197eProps,
        codeStates['cr_account'] = cr_accountcfde3,
        codeStates['setcr_account'] = setcr_accountcfde3,
        codeStates['cr_name'] = cr_name5b716,
        codeStates['setcr_name'] = setcr_name5b716,
        codeStates['amount'] = amount611e0,
        codeStates['setamount'] = setamount611e0,
        codeStates['acc_no_details'] = acc_no_details625b1,
        codeStates['setacc_no_details'] = setacc_no_details625b1,
        codeStates['checkno'] = checknob551c,
        codeStates['setcheckno'] = setchecknob551c,
        codeStates['routingno'] = routingnoe9033,
        codeStates['setroutingno'] = setroutingnoe9033,
        codeStates['checkdigit'] = checkdigit35901,
        codeStates['setcheckdigit'] = setcheckdigit35901,
        codeStates['tran_code'] = tran_code01360,
        codeStates['settran_code'] = settran_code01360,
        codeStates['dr_account'] = dr_account955c6,
        codeStates['setdr_account'] = setdr_account955c6,
        codeStates['dr_name'] = dr_name3871c,
        codeStates['setdr_name'] = setdr_name3871c,
        codeStates['checkbox'] = checkboxa7be4,
        codeStates['setcheckbox'] = setcheckboxa7be4,
        codeStates['signature_screen'] = signature_screen8ed0c,
        codeStates['setsignature_screen'] = setsignature_screen8ed0c,
        codeStates['uuid'] = uuidd922b,
        codeStates['setuuid'] = setuuidd922b,
        codeStates['check_scan_group'] = check_scan_groupfd764,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764,
        codeStates['check_scan_groupfd764'] = check_scan_groupfd764Props,
        codeStates['setcheck_scan_groupfd764'] = setcheck_scan_groupfd764Props,
        codeStates['cheque_info_group'] = cheque_info_group81049,
        codeStates['setcheque_info_group'] = setcheque_info_group81049,
        codeStates['cheque_info_group81049'] = cheque_info_group81049Props,
        codeStates['setcheque_info_group81049'] = setcheque_info_group81049Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_group0db8b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_group0db8b,
        codeStates['cheque_info_tab_group0db8b'] = cheque_info_tab_group0db8bProps,
        codeStates['setcheque_info_tab_group0db8b'] = setcheque_info_tab_group0db8bProps,
        codeStates['tran_ist'] = tran_ist1bee3,
        codeStates['settran_ist'] = settran_ist1bee3,
        codeStates['tran_ist1bee3'] = tran_ist1bee3Props,
        codeStates['settran_ist1bee3'] = settran_ist1bee3Props,
        codeStates['tran_table'] = tran_table31382,
        codeStates['settran_table'] = settran_table31382,
        codeStates['tran_table31382'] = tran_table31382Props,
        codeStates['settran_table31382'] = settran_table31382Props,
        codeStates['comment_list'] = comment_list0c406,
        codeStates['setcomment_list'] = setcomment_list0c406,
        codeStates['comment_list0c406'] = comment_list0c406Props,
        codeStates['setcomment_list0c406'] = setcomment_list0c406Props,
        codeStates['comment_table'] = comment_table44dab,
        codeStates['setcomment_table'] = setcomment_table44dab,
        codeStates['comment_table44dab'] = comment_table44dabProps,
        codeStates['setcomment_table44dab'] = setcomment_table44dabProps,
        codeStates['validation_list'] = validation_list36586,
        codeStates['setvalidation_list'] = setvalidation_list36586,
        codeStates['validation_list36586'] = validation_list36586Props,
        codeStates['setvalidation_list36586'] = setvalidation_list36586Props,
        codeStates['validation_table'] = validation_tablea1518,
        codeStates['setvalidation_table'] = setvalidation_tablea1518,
        codeStates['validation_tablea1518'] = validation_tablea1518Props,
        codeStates['setvalidation_tablea1518'] = setvalidation_tablea1518Props,
        codeStates['tran_info'] = tran_infoc1a60,
        codeStates['settran_info'] = settran_infoc1a60,
        codeStates['tran_infoc1a60'] = tran_infoc1a60Props,
        codeStates['settran_infoc1a60'] = settran_infoc1a60Props,
        codeStates['tran_info_group'] = tran_info_group1842f,
        codeStates['settran_info_group'] = settran_info_group1842f,
        codeStates['tran_info_group1842f'] = tran_info_group1842fProps,
        codeStates['settran_info_group1842f'] = settran_info_group1842fProps,
        codeStates['tran_info_table'] = tran_info_table1bad5,
        codeStates['settran_info_table'] = settran_info_table1bad5,
        codeStates['tran_info_table1bad5'] = tran_info_table1bad5Props,
        codeStates['settran_info_table1bad5'] = settran_info_table1bad5Props,
        codeStates['comment_info'] = comment_info3a34a,
        codeStates['setcomment_info'] = setcomment_info3a34a,
        codeStates['comment_info3a34a'] = comment_info3a34aProps,
        codeStates['setcomment_info3a34a'] = setcomment_info3a34aProps,
        codeStates['cmt_info_group'] = cmt_info_group83d20,
        codeStates['setcmt_info_group'] = setcmt_info_group83d20,
        codeStates['cmt_info_group83d20'] = cmt_info_group83d20Props,
        codeStates['setcmt_info_group83d20'] = setcmt_info_group83d20Props,
        codeStates['cmt_info_table'] = cmt_info_table23e1f,
        codeStates['setcmt_info_table'] = setcmt_info_table23e1f,
        codeStates['cmt_info_table23e1f'] = cmt_info_table23e1fProps,
        codeStates['setcmt_info_table23e1f'] = setcmt_info_table23e1fProps,
        codeStates['rejected_info'] = rejected_info005b2,
        codeStates['setrejected_info'] = setrejected_info005b2,
        codeStates['rejected_info005b2'] = rejected_info005b2Props,
        codeStates['setrejected_info005b2'] = setrejected_info005b2Props,
        codeStates['reject_info'] = reject_info89772,
        codeStates['setreject_info'] = setreject_info89772,
        codeStates['reject_info89772'] = reject_info89772Props,
        codeStates['setreject_info89772'] = setreject_info89772Props,
        codeStates['rejected_info_list'] = rejected_info_list54c06,
        codeStates['setrejected_info_list'] = setrejected_info_list54c06,
        codeStates['rejected_info_list54c06'] = rejected_info_list54c06Props,
        codeStates['setrejected_info_list54c06'] = setrejected_info_list54c06Props,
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
  const cheque_info_grp6197eRef = useRef<any>(cheque_info_grp6197e);
  useEffect(() => { cheque_info_grp6197eRef.current = cheque_info_grp6197e; }, [cheque_info_grp6197e]);
    useEffect(()=>{
        handleBlur()
       const handler = (id:any) => {
          if (id === "f781e18f1c845f8613a5ae92be401360") {
        handleClick(cheque_info_grp6197eRef?.current?.tran_code01360?cheque_info_grp6197eRef?.current?.tran_code01360:"");
          }
        };
        eventBus.on("triggerElement|onClick", handler);
        eventBus.emit("DropdownReady", "f781e18f1c845f8613a5ae92be401360");
        return () => {
          eventBus.off("triggerElement|onClick", handler);
        };
    },[validateRefetch.value])

  useEffect(() => {
    if(initialCount!=0)
     setcheque_info_grp6197e((pre:any)=>({...pre,tran_code:""}))
    else
      setInitialCount(1)
  },[tran_code01360?.refresh])
  

  if (tran_code01360?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{
        gridColumn: `1 / 7`,
        gridRow: `39 / 54`,
        gap:``, 
        height: `100%`,
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column'}} >
      <Dropdown   
        className=""    
        disabled= {tran_code01360?.isDisabled ? true : false}
        contentAlign={"center"}
        headerPosition='top'
        headerText={
          <>
            Tran Code
            {isRequredData && <span style={{ color: 'red' }}> *</span>}
          </>
        }
        static={true}
        staticProps={tran_codeOptions}
        onLoadMore={loadMore}
        isLoadingMore={isLoadingMore}
        placeholder={keyset("")} 
        filterable={true} 
        hasClear={true} 
        onChange={handlechange} 
        value={cheque_info_grp6197e?.tran_code01360 ? [cheque_info_grp6197e?.tran_code01360] : (cheque_info_grp6197e?.tran_code ? dropdownValue : [])}
        validationState={validate?.transactionRepairScreen_v1?.tran_code ? "invalid" : undefined}
        />
    </div>
  );
};

export default Dropdowntran_code;
