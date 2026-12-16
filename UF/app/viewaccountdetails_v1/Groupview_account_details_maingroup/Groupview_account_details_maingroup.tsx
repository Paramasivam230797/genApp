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
import Groupaccount_batch_identification_group  from "../Groupaccount_batch_identification_group/Groupaccount_batch_identification_group";
import Groupvalidation_group  from "../Groupvalidation_group/Groupvalidation_group";
import Grouptimeline_compliance_dates_group  from "../Grouptimeline_compliance_dates_group/Grouptimeline_compliance_dates_group";
import Groupfinancial_ledger_balances_group  from "../Groupfinancial_ledger_balances_group/Groupfinancial_ledger_balances_group";
import Grouplegal_jurisdiction_venue_group  from "../Grouplegal_jurisdiction_venue_group/Grouplegal_jurisdiction_venue_group";
import Groupcomments_group  from "../Groupcomments_group/Groupcomments_group";
import Groupdynamicactions  from "../Groupdynamicactions/Groupdynamicactions";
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
import Dividerdivider_top  from "./Dividerdivider_top";
import Dividerdivider  from "./Dividerdivider";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupview_account_details_maingroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "divider_top",
      "divider"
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
      "divider_top",
      "divider"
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
      "divider_top",
      "divider"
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
  const {divider_topdab38, setdivider_topdab38}= useContext(TotalContext) as TotalContextProps;
  const {divider_topdab38Props, setdivider_topdab38Props}= useContext(TotalContext) as TotalContextProps;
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
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps;
  const {divider394d5, setdivider394d5}= useContext(TotalContext) as TotalContextProps;
  const {divider394d5Props, setdivider394d5Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupViewAccountDetailsMaingroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "3c2b6b7163d5400180ca2e4b654ee853");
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
    setview_account_details_maingroupee853Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("divider_top")){
        setdivider_topdab38((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider_topdab38?.isDisabled==null)
      {
        setdivider_topdab38((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_batch_identification_group")){
        setaccount_batch_identification_groupab61d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_batch_identification_groupab61d?.isDisabled==null)
      {
        setaccount_batch_identification_groupab61d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("validation_group")){
        setvalidation_group43a27((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(validation_group43a27?.isDisabled==null)
      {
        setvalidation_group43a27((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("timeline_compliance_dates_group")){
        settimeline_compliance_dates_group8109b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(timeline_compliance_dates_group8109b?.isDisabled==null)
      {
        settimeline_compliance_dates_group8109b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("financial_ledger_balances_group")){
        setfinancial_ledger_balances_group3ab6e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(financial_ledger_balances_group3ab6e?.isDisabled==null)
      {
        setfinancial_ledger_balances_group3ab6e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("legal_jurisdiction_venue_group")){
        setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(legal_jurisdiction_venue_group9cf8a?.isDisabled==null)
      {
        setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("comments_group")){
        setcomments_group105ef((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(comments_group105ef?.isDisabled==null)
      {
        setcomments_group105ef((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdivider394d5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider394d5?.isDisabled==null)
      {
        setdivider394d5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dynamicactions")){
        setdynamicactionsf109a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dynamicactionsf109a?.isDisabled==null)
      {
        setdynamicactionsf109a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
        codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
        codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
        codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
        codeStates['divider_top'] = divider_topdab38,
        codeStates['setdivider_top'] = setdivider_topdab38,
        codeStates['divider_topdab38'] = divider_topdab38Props,
        codeStates['setdivider_topdab38'] = setdivider_topdab38Props,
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
        codeStates['comments_group'] = comments_group105ef,
        codeStates['setcomments_group'] = setcomments_group105ef,
        codeStates['comments_group105ef'] = comments_group105efProps,
        codeStates['setcomments_group105ef'] = setcomments_group105efProps,
        codeStates['divider'] = divider394d5,
        codeStates['setdivider'] = setdivider394d5,
        codeStates['divider394d5'] = divider394d5Props,
        codeStates['setdivider394d5'] = setdivider394d5Props,
        codeStates['dynamicactions'] = dynamicactionsf109a,
        codeStates['setdynamicactions'] = setdynamicactionsf109a,
        codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
        codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(view_account_details_maingroupee853Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setview_account_details_maingroupee853Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setdivider_topdab38((pre:any)=>({...pre,isDisabled:null}));
      // setaccount_batch_identification_groupab61d((pre:any)=>({...pre,isDisabled:null}));
      // setvalidation_group43a27((pre:any)=>({...pre,isDisabled:null}));
      // settimeline_compliance_dates_group8109b((pre:any)=>({...pre,isDisabled:null}));
      // setfinancial_ledger_balances_group3ab6e((pre:any)=>({...pre,isDisabled:null}));
      // setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,isDisabled:null}));
      // setcomments_group105ef((pre:any)=>({...pre,isDisabled:null}));
      // setdivider394d5((pre:any)=>({...pre,isDisabled:null}));
      // setdynamicactionsf109a((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = view_account_details_maingroupee853Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = view_account_details_maingroupee853Props?.isDisabled === true;
      setdivider_topdab38((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_batch_identification_groupab61d((pre:any)=>({...pre,isDisabled:disabled}));
      setvalidation_group43a27((pre:any)=>({...pre,isDisabled:disabled}));
      settimeline_compliance_dates_group8109b((pre:any)=>({...pre,isDisabled:disabled}));
      setfinancial_ledger_balances_group3ab6e((pre:any)=>({...pre,isDisabled:disabled}));
      setlegal_jurisdiction_venue_group9cf8a((pre:any)=>({...pre,isDisabled:disabled}));
      setcomments_group105ef((pre:any)=>({...pre,isDisabled:disabled}));
      setdivider394d5((pre:any)=>({...pre,isDisabled:disabled}));
      setdynamicactionsf109a((pre:any)=>({...pre,isDisabled:disabled}));
},[view_account_details_maingroupee853Props?.isDisabled, view_account_details_maingroupee853Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "3c2b6b7163d5400180ca2e4b654ee853");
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
        codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
        codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
        codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
        codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
        codeStates['divider_top'] = divider_topdab38,
        codeStates['setdivider_top'] = setdivider_topdab38,
        codeStates['divider_topdab38'] = divider_topdab38Props,
        codeStates['setdivider_topdab38'] = setdivider_topdab38Props,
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
        codeStates['comments_group'] = comments_group105ef,
        codeStates['setcomments_group'] = setcomments_group105ef,
        codeStates['comments_group105ef'] = comments_group105efProps,
        codeStates['setcomments_group105ef'] = setcomments_group105efProps,
        codeStates['divider'] = divider394d5,
        codeStates['setdivider'] = setdivider394d5,
        codeStates['divider394d5'] = divider394d5Props,
        codeStates['setdivider394d5'] = setdivider394d5Props,
        codeStates['dynamicactions'] = dynamicactionsf109a,
        codeStates['setdynamicactions'] = setdynamicactionsf109a,
        codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
        codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const view_account_details_maingroupee853Ref = useRef<any>(null);
  const handleClearSearch = () => {
    view_account_details_maingroupee853Ref.current?.setSearchParams();
    view_account_details_maingroupee853Ref.current?.handleSearch({});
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
        !Array.isArray(view_account_details_maingroupee853) &&
        Object.keys(view_account_details_maingroupee853)?.length > 0
      ) {
        setview_account_details_maingroupee853({})
        setview_account_details_maingroupee853Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [view_account_details_maingroupee853Props?.refresh])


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
        gridRow: '1 / 170',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '4px',
        backgroundColor:'#f7f9fa',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-1 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setviewaccountdetails_v1((pre:any)=>({...pre,_selectedGroup_:"view_account_details_maingroup"}))
        }}
    >
        {allowedComponent.includes("account_batch_identification_group")  &&<Groupaccount_batch_identification_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("validation_group")  &&<Groupvalidation_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("timeline_compliance_dates_group")  &&<Grouptimeline_compliance_dates_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("financial_ledger_balances_group")  &&<Groupfinancial_ledger_balances_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("legal_jurisdiction_venue_group")  &&<Grouplegal_jurisdiction_venue_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("comments_group")  &&<Groupcomments_group  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedComponent.includes("dynamicactions")  &&<Groupdynamicactions  
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          tableData={tableData}
          setTableData={setTableData}
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
        {allowedControls.includes("divider_top") ?<Dividerdivider_top   /* dab38 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* 394d5 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupview_account_details_maingroup
