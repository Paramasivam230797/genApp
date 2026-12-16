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
import Textaccount_batch_identification_text  from "./Textaccount_batch_identification_text";
import Buttonbatch_id_btn  from "./Buttonbatch_id_btn";
import TextInputbatch_id  from "./TextInputbatch_id";
import TextInputaccount_no  from "./TextInputaccount_no";
import TextInputbatch_name  from "./TextInputbatch_name";
import TextInputcust_ssn  from "./TextInputcust_ssn";
import TextInputseller_name  from "./TextInputseller_name";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupaccount_batch_identification_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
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
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_dashboardlist_v1Props, setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_validation_v1Props, setdfd_validation_v1Props} = useContext(TotalContext) as TotalContextProps;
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
  "Advocate": {
    "allowedControls": [
      "account_batch_identification_text",
      "batch_id_btn",
      "batch_id",
      "account_no",
      "batch_name",
      "cust_ssn",
      "seller_name"
    ],
    "allowedGroups": [
      "canvas",
      "view_account_details_maingroup",
      "account_batch_identification_group",
      "validation_group",
      "dynamic_group",
      "timeline_compliance_dates_group",
      "financial_ledger_balances_group",
      "legal_jurisdiction_venue_group",
      "comments_group",
      "dynamicactions"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "account_batch_identification_text",
      "batch_id_btn",
      "batch_id",
      "account_no",
      "batch_name",
      "cust_ssn",
      "seller_name"
    ],
    "allowedGroups": [
      "canvas",
      "view_account_details_maingroup",
      "account_batch_identification_group",
      "validation_group",
      "dynamic_group",
      "timeline_compliance_dates_group",
      "financial_ledger_balances_group",
      "legal_jurisdiction_venue_group",
      "comments_group",
      "dynamicactions"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "account_batch_identification_text",
      "batch_id_btn",
      "batch_id",
      "account_no",
      "batch_name",
      "cust_ssn",
      "seller_name"
    ],
    "allowedGroups": [
      "canvas",
      "view_account_details_maingroup",
      "account_batch_identification_group",
      "validation_group",
      "dynamic_group",
      "timeline_compliance_dates_group",
      "financial_ledger_balances_group",
      "legal_jurisdiction_venue_group",
      "comments_group",
      "dynamicactions"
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
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_text562c1, setaccount_batch_identification_text562c1}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_text562c1Props, setaccount_batch_identification_text562c1Props}= useContext(TotalContext) as TotalContextProps;
  const {batch_id_btnb4d70, setbatch_id_btnb4d70}= useContext(TotalContext) as TotalContextProps;
  const {batch_id_btnb4d70Props, setbatch_id_btnb4d70Props}= useContext(TotalContext) as TotalContextProps;
  const {batch_idf1f0a, setbatch_idf1f0a}= useContext(TotalContext) as TotalContextProps;
  const {batch_idf1f0aProps, setbatch_idf1f0aProps}= useContext(TotalContext) as TotalContextProps;
  const {account_no272dc, setaccount_no272dc}= useContext(TotalContext) as TotalContextProps;
  const {account_no272dcProps, setaccount_no272dcProps}= useContext(TotalContext) as TotalContextProps;
  const {batch_name5dc61, setbatch_name5dc61}= useContext(TotalContext) as TotalContextProps;
  const {batch_name5dc61Props, setbatch_name5dc61Props}= useContext(TotalContext) as TotalContextProps;
  const {cust_ssn73570, setcust_ssn73570}= useContext(TotalContext) as TotalContextProps;
  const {cust_ssn73570Props, setcust_ssn73570Props}= useContext(TotalContext) as TotalContextProps;
  const {seller_named7055, setseller_named7055}= useContext(TotalContext) as TotalContextProps;
  const {seller_named7055Props, setseller_named7055Props}= useContext(TotalContext) as TotalContextProps;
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
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {viewaccountdetails_v1, setviewaccountdetails_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1',
    [user],
    'GroupAccountBatchIdentificationGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "d395d5fead2742879d60406f5b8ab61d");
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
    setaccount_batch_identification_groupab61dProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("account_batch_identification_text")){
        setaccount_batch_identification_text562c1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_batch_identification_text562c1?.isDisabled==null)
      {
        setaccount_batch_identification_text562c1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("batch_id_btn")){
        setbatch_id_btnb4d70((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(batch_id_btnb4d70?.isDisabled==null)
      {
        setbatch_id_btnb4d70((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("batch_id")){
        setbatch_idf1f0a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(batch_idf1f0a?.isDisabled==null)
      {
        setbatch_idf1f0a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_no")){
        setaccount_no272dc((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_no272dc?.isDisabled==null)
      {
        setaccount_no272dc((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("batch_name")){
        setbatch_name5dc61((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(batch_name5dc61?.isDisabled==null)
      {
        setbatch_name5dc61((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cust_ssn")){
        setcust_ssn73570((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cust_ssn73570?.isDisabled==null)
      {
        setcust_ssn73570((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("seller_name")){
        setseller_named7055((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(seller_named7055?.isDisabled==null)
      {
        setseller_named7055((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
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
        codeStates['account_batch_identification_text562c1'] = account_batch_identification_text562c1Props,
        codeStates['setaccount_batch_identification_text562c1'] = setaccount_batch_identification_text562c1Props,
        codeStates['batch_id_btn'] = batch_id_btnb4d70,
        codeStates['setbatch_id_btn'] = setbatch_id_btnb4d70,
        codeStates['batch_id_btnb4d70'] = batch_id_btnb4d70Props,
        codeStates['setbatch_id_btnb4d70'] = setbatch_id_btnb4d70Props,
        codeStates['batch_id'] = batch_idf1f0a,
        codeStates['setbatch_id'] = setbatch_idf1f0a,
        codeStates['batch_idf1f0a'] = batch_idf1f0aProps,
        codeStates['setbatch_idf1f0a'] = setbatch_idf1f0aProps,
        codeStates['account_no'] = account_no272dc,
        codeStates['setaccount_no'] = setaccount_no272dc,
        codeStates['account_no272dc'] = account_no272dcProps,
        codeStates['setaccount_no272dc'] = setaccount_no272dcProps,
        codeStates['batch_name'] = batch_name5dc61,
        codeStates['setbatch_name'] = setbatch_name5dc61,
        codeStates['batch_name5dc61'] = batch_name5dc61Props,
        codeStates['setbatch_name5dc61'] = setbatch_name5dc61Props,
        codeStates['cust_ssn'] = cust_ssn73570,
        codeStates['setcust_ssn'] = setcust_ssn73570,
        codeStates['cust_ssn73570'] = cust_ssn73570Props,
        codeStates['setcust_ssn73570'] = setcust_ssn73570Props,
        codeStates['seller_name'] = seller_named7055,
        codeStates['setseller_name'] = setseller_named7055,
        codeStates['seller_named7055'] = seller_named7055Props,
        codeStates['setseller_named7055'] = setseller_named7055Props,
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

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(account_batch_identification_groupab61dProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setaccount_batch_identification_groupab61dProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setaccount_batch_identification_text562c1((pre:any)=>({...pre,isDisabled:null}));
      // setbatch_id_btnb4d70((pre:any)=>({...pre,isDisabled:null}));
      // setbatch_idf1f0a((pre:any)=>({...pre,isDisabled:null}));
      // setaccount_no272dc((pre:any)=>({...pre,isDisabled:null}));
      // setbatch_name5dc61((pre:any)=>({...pre,isDisabled:null}));
      // setcust_ssn73570((pre:any)=>({...pre,isDisabled:null}));
      // setseller_named7055((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = account_batch_identification_groupab61dProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = account_batch_identification_groupab61dProps?.isDisabled === true;
      setaccount_batch_identification_text562c1((pre:any)=>({...pre,isDisabled:disabled}));
      setbatch_id_btnb4d70((pre:any)=>({...pre,isDisabled:disabled}));
      setbatch_idf1f0a((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_no272dc((pre:any)=>({...pre,isDisabled:disabled}));
      setbatch_name5dc61((pre:any)=>({...pre,isDisabled:disabled}));
      setcust_ssn73570((pre:any)=>({...pre,isDisabled:disabled}));
      setseller_named7055((pre:any)=>({...pre,isDisabled:disabled}));
},[account_batch_identification_groupab61dProps?.isDisabled, account_batch_identification_groupab61dProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "d395d5fead2742879d60406f5b8ab61d");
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

  function handleConfirmOnLoad(){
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
        codeStates['account_batch_identification_text562c1'] = account_batch_identification_text562c1Props,
        codeStates['setaccount_batch_identification_text562c1'] = setaccount_batch_identification_text562c1Props,
        codeStates['batch_id_btn'] = batch_id_btnb4d70,
        codeStates['setbatch_id_btn'] = setbatch_id_btnb4d70,
        codeStates['batch_id_btnb4d70'] = batch_id_btnb4d70Props,
        codeStates['setbatch_id_btnb4d70'] = setbatch_id_btnb4d70Props,
        codeStates['batch_id'] = batch_idf1f0a,
        codeStates['setbatch_id'] = setbatch_idf1f0a,
        codeStates['batch_idf1f0a'] = batch_idf1f0aProps,
        codeStates['setbatch_idf1f0a'] = setbatch_idf1f0aProps,
        codeStates['account_no'] = account_no272dc,
        codeStates['setaccount_no'] = setaccount_no272dc,
        codeStates['account_no272dc'] = account_no272dcProps,
        codeStates['setaccount_no272dc'] = setaccount_no272dcProps,
        codeStates['batch_name'] = batch_name5dc61,
        codeStates['setbatch_name'] = setbatch_name5dc61,
        codeStates['batch_name5dc61'] = batch_name5dc61Props,
        codeStates['setbatch_name5dc61'] = setbatch_name5dc61Props,
        codeStates['cust_ssn'] = cust_ssn73570,
        codeStates['setcust_ssn'] = setcust_ssn73570,
        codeStates['cust_ssn73570'] = cust_ssn73570Props,
        codeStates['setcust_ssn73570'] = setcust_ssn73570Props,
        codeStates['seller_name'] = seller_named7055,
        codeStates['setseller_name'] = setseller_named7055,
        codeStates['seller_named7055'] = seller_named7055Props,
        codeStates['setseller_named7055'] = setseller_named7055Props,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const account_batch_identification_groupab61dRef = useRef<any>(null);
  const handleClearSearch = () => {
    account_batch_identification_groupab61dRef.current?.setSearchParams();
    account_batch_identification_groupab61dRef.current?.handleSearch({});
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
        !Array.isArray(account_batch_identification_groupab61d) &&
        Object.keys(account_batch_identification_groupab61d)?.length > 0
      ) {
        setaccount_batch_identification_groupab61d({})
        setaccount_batch_identification_groupab61dProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [account_batch_identification_groupab61dProps?.refresh])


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
        gridColumn: '1 / 15',
        gridRow: '5 / 46',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '5px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-3 !border !border-gray-200 !rounded-lg ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setviewaccountdetails_v1((pre:any)=>({...pre,_selectedGroup_:"account_batch_identification_group"}))
        }}
    >
          {allowedControls.includes("account_batch_identification_text") ?<Textaccount_batch_identification_text   /* 562c1 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "batch_id_btn" in ButtonGoRuleData)?ButtonGoRuleData["batch_id_btn"]:true) && 
          allowedControls.includes("batch_id_btn")  ?            <Buttonbatch_id_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("batch_id") ?<TextInputbatch_id   /* f1f0a */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("account_no") ?<TextInputaccount_no   /* 272dc */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("batch_name") ?<TextInputbatch_name   /* 5dc61 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("cust_ssn") ?<TextInputcust_ssn   /* 73570 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("seller_name") ?<TextInputseller_name   /* d7055 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupaccount_batch_identification_group
