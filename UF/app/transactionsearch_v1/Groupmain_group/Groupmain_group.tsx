'use client'
import React,{ useEffect, useState,useContext, useRef } from 'react';
import { getGroupOrchestrationData, getControlOrchestrationData, fetchBatchData } from '@/app/utils/Orchestration';
import { AxiosService } from '@/app/components/axiosService';
import { api_paginationDto, uf_authorizationCheckDto } from '@/app/interfaces/interfaces';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { useRouter } from 'next/navigation';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleGroupArrayCopyFormData } from '@/app/utils/commonfunctions'; 
import { CommonHeaderAndTooltip } from '@/components/CommonHeaderAndTooltip';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import clsx from "clsx";
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable,{ evaluateDecisionForDynamicActions,eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import uoMapperData from '@/context/dfdmapperContolnames.json';
import Dividertop_divider  from "./Dividertop_divider";
import DatePickertrs_created_date  from "./DatePickertrs_created_date";
import TextInputdebtor_account_no  from "./TextInputdebtor_account_no";
import TextInputdebtor_name  from "./TextInputdebtor_name";
import TextInputcreditor_account_no  from "./TextInputcreditor_account_no";
import Dropdownpayment_currency  from "./Dropdownpayment_currency";
import TextInputpayment_amount  from "./TextInputpayment_amount";
import TextInputuuid  from "./TextInputuuid";
import TextInputstatus  from "./TextInputstatus";
import Dividerbottom_divider  from "./Dividerbottom_divider";
import Buttonsearch  from "./Buttonsearch";
import Buttonclear  from "./Buttonclear";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupmain_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  let groupIndex:any = 0;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const copyFormData=useHandleGroupArrayCopyFormData()
  const [groupData, setGroupData] = useState<any>(groupDataProp);
  const [controlData, setControlData] = useState<any>(controlDataProp);
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  let code:any = ``;
  let idx = "";
  let item = "";
  const { isDark, isHighContrast, bgStyle, textStyle } = useTheme();
  const {dfd_combocurrencysearch_v1Props, setdfd_combocurrencysearch_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_transaction_v1Props, setdfd_transaction_v1Props} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagComp: boolean = encryptionFlagPageData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagPageData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagPageData?.method;
  let encryptionFlagCompData :any ={
    "flag":encryptionFlagComp,
    "dpd":encryptionDpd,
    "method":encryptionMethod
  };
  const [showFlag, setShowFlag] = React.useState<string>("");
  const securityData:any={
  "Operational Manager": {
    "allowedControls": [
      "top_divider",
      "trs_created_date",
      "debtor_account_no",
      "debtor_name",
      "creditor_account_no",
      "payment_currency",
      "payment_amount",
      "uuid",
      "status",
      "bottom_divider",
      "search",
      "clear"
    ],
    "allowedGroups": [
      "canvas",
      "main_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "top_divider",
      "trs_created_date",
      "debtor_account_no",
      "debtor_name",
      "creditor_account_no",
      "payment_currency",
      "payment_amount",
      "uuid",
      "status",
      "bottom_divider",
      "search",
      "clear"
    ],
    "allowedGroups": [
      "canvas",
      "main_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  }
};
  const prevRefreshRef = useRef(false);
  const handleOnloadCalledRef = useRef(false);
  const securityCheckPromiseRef = useRef<Promise<any> | null>(null);
  const [allowedComponent,setAllowedComponent]=useState<any>("");
  const [allowedControls,setAllowedControls]=useState<any>("");
  const toast=useInfoMsg();
  const confirmMsgFlag: boolean = false;
  const [allCode,setAllCode]=useState<any>("");
  const routes = useRouter();
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState(false);
  const [ButtonGoRuleData,setButtonGoRuleData]=useState<any>({});
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
 /////////////
   //another screen
  const {main_group2004e, setmain_group2004e}= useContext(TotalContext) as TotalContextProps;
  const {main_group2004eProps, setmain_group2004eProps}= useContext(TotalContext) as TotalContextProps;
  const {top_dividercf423, settop_dividercf423}= useContext(TotalContext) as TotalContextProps;
  const {top_dividercf423Props, settop_dividercf423Props}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_date787a1, settrs_created_date787a1}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_date787a1Props, settrs_created_date787a1Props}= useContext(TotalContext) as TotalContextProps;
  const {debtor_account_no4d280, setdebtor_account_no4d280}= useContext(TotalContext) as TotalContextProps;
  const {debtor_account_no4d280Props, setdebtor_account_no4d280Props}= useContext(TotalContext) as TotalContextProps;
  const {debtor_name2a095, setdebtor_name2a095}= useContext(TotalContext) as TotalContextProps;
  const {debtor_name2a095Props, setdebtor_name2a095Props}= useContext(TotalContext) as TotalContextProps;
  const {creditor_account_no2a769, setcreditor_account_no2a769}= useContext(TotalContext) as TotalContextProps;
  const {creditor_account_no2a769Props, setcreditor_account_no2a769Props}= useContext(TotalContext) as TotalContextProps;
  const {payment_currency76f22, setpayment_currency76f22}= useContext(TotalContext) as TotalContextProps;
  const {payment_currency76f22Props, setpayment_currency76f22Props}= useContext(TotalContext) as TotalContextProps;
  const {payment_amount71057, setpayment_amount71057}= useContext(TotalContext) as TotalContextProps;
  const {payment_amount71057Props, setpayment_amount71057Props}= useContext(TotalContext) as TotalContextProps;
  const {uuid99c55, setuuid99c55}= useContext(TotalContext) as TotalContextProps;
  const {uuid99c55Props, setuuid99c55Props}= useContext(TotalContext) as TotalContextProps;
  const {statusb4c12, setstatusb4c12}= useContext(TotalContext) as TotalContextProps;
  const {statusb4c12Props, setstatusb4c12Props}= useContext(TotalContext) as TotalContextProps;
  const {bottom_dividerd100e, setbottom_dividerd100e}= useContext(TotalContext) as TotalContextProps;
  const {bottom_dividerd100eProps, setbottom_dividerd100eProps}= useContext(TotalContext) as TotalContextProps;
  const {search26ced, setsearch26ced}= useContext(TotalContext) as TotalContextProps;
  const {search26cedProps, setsearch26cedProps}= useContext(TotalContext) as TotalContextProps;
  const {clearf5757, setclearf5757}= useContext(TotalContext) as TotalContextProps;
  const {clearf5757Props, setclearf5757Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {transactionsearch_v1, settransactionsearch_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionSearch:AFVK:v1',
    [user],
    'GroupMainGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cd917ff32f5c0bdc30f003004782004e");
  code = orchestrationData?.data?.code;
  setAllCode(code)
  const security:any[] = orchestrationData?.data?.security;
  const allowedGroups:any[] = orchestrationData?.data?.allowedGroups;
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  setAllowedControls(security) 
  setAllowedComponent(allowedGroups) 
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    setRuleData(orchestrationData?.data?.rule?.nodes)
    setmain_group2004eProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("top_divider")){
        settop_dividercf423((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(top_dividercf423?.isDisabled==null)
      {
        settop_dividercf423((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_created_date")){
        settrs_created_date787a1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_created_date787a1?.isDisabled==null)
      {
        settrs_created_date787a1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("debtor_account_no")){
        setdebtor_account_no4d280((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(debtor_account_no4d280?.isDisabled==null)
      {
        setdebtor_account_no4d280((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("debtor_name")){
        setdebtor_name2a095((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(debtor_name2a095?.isDisabled==null)
      {
        setdebtor_name2a095((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("creditor_account_no")){
        setcreditor_account_no2a769((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(creditor_account_no2a769?.isDisabled==null)
      {
        setcreditor_account_no2a769((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("payment_currency")){
        setpayment_currency76f22((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(payment_currency76f22?.isDisabled==null)
      {
        setpayment_currency76f22((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("payment_amount")){
        setpayment_amount71057((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(payment_amount71057?.isDisabled==null)
      {
        setpayment_amount71057((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("uuid")){
        setuuid99c55((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(uuid99c55?.isDisabled==null)
      {
        setuuid99c55((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("status")){
        setstatusb4c12((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(statusb4c12?.isDisabled==null)
      {
        setstatusb4c12((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("bottom_divider")){
        setbottom_dividerd100e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(bottom_dividerd100e?.isDisabled==null)
      {
        setbottom_dividerd100e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("search")){
        setsearch26ced((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(search26ced?.isDisabled==null)
      {
        setsearch26ced((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("clear")){
        setclearf5757((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(clearf5757?.isDisabled==null)
      {
        setclearf5757((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['main_group'] = main_group2004e,
        codeStates['setmain_group'] = setmain_group2004e,
        codeStates['main_group2004e'] = main_group2004eProps,
        codeStates['setmain_group2004e'] = setmain_group2004eProps,
        codeStates['top_divider'] = top_dividercf423,
        codeStates['settop_divider'] = settop_dividercf423,
        codeStates['top_dividercf423'] = top_dividercf423Props,
        codeStates['settop_dividercf423'] = settop_dividercf423Props,
        codeStates['trs_created_date'] = trs_created_date787a1,
        codeStates['settrs_created_date'] = settrs_created_date787a1,
        codeStates['trs_created_date787a1'] = trs_created_date787a1Props,
        codeStates['settrs_created_date787a1'] = settrs_created_date787a1Props,
        codeStates['debtor_account_no'] = debtor_account_no4d280,
        codeStates['setdebtor_account_no'] = setdebtor_account_no4d280,
        codeStates['debtor_account_no4d280'] = debtor_account_no4d280Props,
        codeStates['setdebtor_account_no4d280'] = setdebtor_account_no4d280Props,
        codeStates['debtor_name'] = debtor_name2a095,
        codeStates['setdebtor_name'] = setdebtor_name2a095,
        codeStates['debtor_name2a095'] = debtor_name2a095Props,
        codeStates['setdebtor_name2a095'] = setdebtor_name2a095Props,
        codeStates['creditor_account_no'] = creditor_account_no2a769,
        codeStates['setcreditor_account_no'] = setcreditor_account_no2a769,
        codeStates['creditor_account_no2a769'] = creditor_account_no2a769Props,
        codeStates['setcreditor_account_no2a769'] = setcreditor_account_no2a769Props,
        codeStates['payment_currency'] = payment_currency76f22,
        codeStates['setpayment_currency'] = setpayment_currency76f22,
        codeStates['payment_currency76f22'] = payment_currency76f22Props,
        codeStates['setpayment_currency76f22'] = setpayment_currency76f22Props,
        codeStates['payment_amount'] = payment_amount71057,
        codeStates['setpayment_amount'] = setpayment_amount71057,
        codeStates['payment_amount71057'] = payment_amount71057Props,
        codeStates['setpayment_amount71057'] = setpayment_amount71057Props,
        codeStates['uuid'] = uuid99c55,
        codeStates['setuuid'] = setuuid99c55,
        codeStates['uuid99c55'] = uuid99c55Props,
        codeStates['setuuid99c55'] = setuuid99c55Props,
        codeStates['status'] = statusb4c12,
        codeStates['setstatus'] = setstatusb4c12,
        codeStates['statusb4c12'] = statusb4c12Props,
        codeStates['setstatusb4c12'] = setstatusb4c12Props,
        codeStates['bottom_divider'] = bottom_dividerd100e,
        codeStates['setbottom_divider'] = setbottom_dividerd100e,
        codeStates['bottom_dividerd100e'] = bottom_dividerd100eProps,
        codeStates['setbottom_dividerd100e'] = setbottom_dividerd100eProps,
        codeStates['search'] = search26ced,
        codeStates['setsearch'] = setsearch26ced,
        codeStates['search26ced'] = search26cedProps,
        codeStates['setsearch26ced'] = setsearch26cedProps,
        codeStates['clear'] = clearf5757,
        codeStates['setclear'] = setclearf5757,
        codeStates['clearf5757'] = clearf5757Props,
        codeStates['setclearf5757'] = setclearf5757Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(main_group2004eProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setmain_group2004eProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settop_dividercf423((pre:any)=>({...pre,isDisabled:null}));
      // settrs_created_date787a1((pre:any)=>({...pre,isDisabled:null}));
      // setdebtor_account_no4d280((pre:any)=>({...pre,isDisabled:null}));
      // setdebtor_name2a095((pre:any)=>({...pre,isDisabled:null}));
      // setcreditor_account_no2a769((pre:any)=>({...pre,isDisabled:null}));
      // setpayment_currency76f22((pre:any)=>({...pre,isDisabled:null}));
      // setpayment_amount71057((pre:any)=>({...pre,isDisabled:null}));
      // setuuid99c55((pre:any)=>({...pre,isDisabled:null}));
      // setstatusb4c12((pre:any)=>({...pre,isDisabled:null}));
      // setbottom_dividerd100e((pre:any)=>({...pre,isDisabled:null}));
      // setsearch26ced((pre:any)=>({...pre,isDisabled:null}));
      // setclearf5757((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = main_group2004eProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = main_group2004eProps?.isDisabled === true;
      settop_dividercf423((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_created_date787a1((pre:any)=>({...pre,isDisabled:disabled}));
      setdebtor_account_no4d280((pre:any)=>({...pre,isDisabled:disabled}));
      setdebtor_name2a095((pre:any)=>({...pre,isDisabled:disabled}));
      setcreditor_account_no2a769((pre:any)=>({...pre,isDisabled:disabled}));
      setpayment_currency76f22((pre:any)=>({...pre,isDisabled:disabled}));
      setpayment_amount71057((pre:any)=>({...pre,isDisabled:disabled}));
      setuuid99c55((pre:any)=>({...pre,isDisabled:disabled}));
      setstatusb4c12((pre:any)=>({...pre,isDisabled:disabled}));
      setbottom_dividerd100e((pre:any)=>({...pre,isDisabled:disabled}));
      setsearch26ced((pre:any)=>({...pre,isDisabled:disabled}));
      setclearf5757((pre:any)=>({...pre,isDisabled:disabled}));
},[main_group2004eProps?.isDisabled, main_group2004eProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cd917ff32f5c0bdc30f003004782004e");
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
  }


    const handleOnload=()=>{
  }
  const handleOnChange=async ()=>{

  }

  const handleOnClick= async (selectedItem:any, selectedIndex?: number)=>{
    handleCustomCode()
    
  }
  const handleCustomCode=async () => {
    let customCode:any=""
    if (allCode != '') {
      let codeStates: any = {};
        codeStates['main_group'] = main_group2004e,
        codeStates['setmain_group'] = setmain_group2004e,
        codeStates['main_group2004e'] = main_group2004eProps,
        codeStates['setmain_group2004e'] = setmain_group2004eProps,
        codeStates['top_divider'] = top_dividercf423,
        codeStates['settop_divider'] = settop_dividercf423,
        codeStates['top_dividercf423'] = top_dividercf423Props,
        codeStates['settop_dividercf423'] = settop_dividercf423Props,
        codeStates['trs_created_date'] = trs_created_date787a1,
        codeStates['settrs_created_date'] = settrs_created_date787a1,
        codeStates['trs_created_date787a1'] = trs_created_date787a1Props,
        codeStates['settrs_created_date787a1'] = settrs_created_date787a1Props,
        codeStates['debtor_account_no'] = debtor_account_no4d280,
        codeStates['setdebtor_account_no'] = setdebtor_account_no4d280,
        codeStates['debtor_account_no4d280'] = debtor_account_no4d280Props,
        codeStates['setdebtor_account_no4d280'] = setdebtor_account_no4d280Props,
        codeStates['debtor_name'] = debtor_name2a095,
        codeStates['setdebtor_name'] = setdebtor_name2a095,
        codeStates['debtor_name2a095'] = debtor_name2a095Props,
        codeStates['setdebtor_name2a095'] = setdebtor_name2a095Props,
        codeStates['creditor_account_no'] = creditor_account_no2a769,
        codeStates['setcreditor_account_no'] = setcreditor_account_no2a769,
        codeStates['creditor_account_no2a769'] = creditor_account_no2a769Props,
        codeStates['setcreditor_account_no2a769'] = setcreditor_account_no2a769Props,
        codeStates['payment_currency'] = payment_currency76f22,
        codeStates['setpayment_currency'] = setpayment_currency76f22,
        codeStates['payment_currency76f22'] = payment_currency76f22Props,
        codeStates['setpayment_currency76f22'] = setpayment_currency76f22Props,
        codeStates['payment_amount'] = payment_amount71057,
        codeStates['setpayment_amount'] = setpayment_amount71057,
        codeStates['payment_amount71057'] = payment_amount71057Props,
        codeStates['setpayment_amount71057'] = setpayment_amount71057Props,
        codeStates['uuid'] = uuid99c55,
        codeStates['setuuid'] = setuuid99c55,
        codeStates['uuid99c55'] = uuid99c55Props,
        codeStates['setuuid99c55'] = setuuid99c55Props,
        codeStates['status'] = statusb4c12,
        codeStates['setstatus'] = setstatusb4c12,
        codeStates['statusb4c12'] = statusb4c12Props,
        codeStates['setstatusb4c12'] = setstatusb4c12Props,
        codeStates['bottom_divider'] = bottom_dividerd100e,
        codeStates['setbottom_divider'] = setbottom_dividerd100e,
        codeStates['bottom_dividerd100e'] = bottom_dividerd100eProps,
        codeStates['setbottom_dividerd100e'] = setbottom_dividerd100eProps,
        codeStates['search'] = search26ced,
        codeStates['setsearch'] = setsearch26ced,
        codeStates['search26ced'] = search26cedProps,
        codeStates['setsearch26ced'] = setsearch26cedProps,
        codeStates['clear'] = clearf5757,
        codeStates['setclear'] = setclearf5757,
        codeStates['clearf5757'] = clearf5757Props,
        codeStates['setclearf5757'] = setclearf5757Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const main_group2004eRef = useRef<any>(null);
  const handleClearSearch = () => {
    main_group2004eRef.current?.setSearchParams();
    main_group2004eRef.current?.handleSearch({});
  };

  useEffect(() => {
    securityCheckPromiseRef.current = securityCheck()
  }, [token])

  useEffect(() => {
    if (!handleOnloadCalledRef.current) {
      handleOnloadCalledRef.current = true;
      (async () => {
        await securityCheckPromiseRef.current
        handleOnload()
      })()
    }
    if (prevRefreshRef.current) {
      if (
        !Array.isArray(main_group2004e) &&
        Object.keys(main_group2004e)?.length > 0
      ) {
        setmain_group2004e({})
        setmain_group2004eProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [main_group2004eProps?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])


  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 25',
        gridRow: '1 / 68',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '10px',
        backgroundColor:'',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md  ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          settransactionsearch_v1((pre:any)=>({...pre,_selectedGroup_:"main_group"}))
        }}
    >
        {allowedControls.includes("top_divider") ?<Dividertop_divider   /* cf423 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("trs_created_date") ?<DatePickertrs_created_date   /* 787a1 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("debtor_account_no") ?<TextInputdebtor_account_no   /* 4d280 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("debtor_name") ?<TextInputdebtor_name   /* 2a095 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("creditor_account_no") ?<TextInputcreditor_account_no   /* 2a769 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("payment_currency") ?<Dropdownpayment_currency   /* 76f22 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("payment_amount") ?<TextInputpayment_amount   /* 71057 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("uuid") ?<TextInputuuid   /* 99c55 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("status") ?<TextInputstatus   /* b4c12 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("bottom_divider") ?<Dividerbottom_divider   /* d100e */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "search" in ButtonGoRuleData)?ButtonGoRuleData["search"]:true) && 
          allowedControls.includes("search")  ?            <Buttonsearch tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "clear" in ButtonGoRuleData)?ButtonGoRuleData["clear"]:true) && 
          allowedControls.includes("clear")  ?            <Buttonclear tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupmain_group
