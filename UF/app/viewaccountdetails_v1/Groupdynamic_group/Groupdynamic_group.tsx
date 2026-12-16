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
import Iconicon  from "./Iconicon";
import Textaction_type_text  from "./Textaction_type_text";
import Textaction_type  from "./Textaction_type";
import Textaction_code_text  from "./Textaction_code_text";
import Textaction_code  from "./Textaction_code";
import Textcomments  from "./Textcomments";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupdynamic_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "icon",
      "action_type_text",
      "action_type",
      "action_code_text",
      "action_code",
      "comments"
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
      "icon",
      "action_type_text",
      "action_type",
      "action_code_text",
      "action_code",
      "comments"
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
      "icon",
      "action_type_text",
      "action_type",
      "action_code_text",
      "action_code",
      "comments"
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
  const {validation_group43a27, setvalidation_group43a27}= useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27Props, setvalidation_group43a27Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps;
  const {iconaec29, seticonaec29}= useContext(TotalContext) as TotalContextProps;
  const {iconaec29Props, seticonaec29Props}= useContext(TotalContext) as TotalContextProps;
  const {action_type_textfebbe, setaction_type_textfebbe}= useContext(TotalContext) as TotalContextProps;
  const {action_type_textfebbeProps, setaction_type_textfebbeProps}= useContext(TotalContext) as TotalContextProps;
  const {action_typeb8025, setaction_typeb8025}= useContext(TotalContext) as TotalContextProps;
  const {action_typeb8025Props, setaction_typeb8025Props}= useContext(TotalContext) as TotalContextProps;
  const {action_code_text541f8, setaction_code_text541f8}= useContext(TotalContext) as TotalContextProps;
  const {action_code_text541f8Props, setaction_code_text541f8Props}= useContext(TotalContext) as TotalContextProps;
  const {action_code19c80, setaction_code19c80}= useContext(TotalContext) as TotalContextProps;
  const {action_code19c80Props, setaction_code19c80Props}= useContext(TotalContext) as TotalContextProps;
  const {commentsce9ff, setcommentsce9ff}= useContext(TotalContext) as TotalContextProps;
  const {commentsce9ffProps, setcommentsce9ffProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupDynamicGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "4ad145c79ccc4a508bc42df4babc1319");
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
    setdynamic_groupc1319Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("icon")){
        seticonaec29((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(iconaec29?.isDisabled==null)
      {
        seticonaec29((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("action_type_text")){
        setaction_type_textfebbe((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(action_type_textfebbe?.isDisabled==null)
      {
        setaction_type_textfebbe((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("action_type")){
        setaction_typeb8025((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(action_typeb8025?.isDisabled==null)
      {
        setaction_typeb8025((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("action_code_text")){
        setaction_code_text541f8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(action_code_text541f8?.isDisabled==null)
      {
        setaction_code_text541f8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("action_code")){
        setaction_code19c80((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(action_code19c80?.isDisabled==null)
      {
        setaction_code19c80((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("comments")){
        setcommentsce9ff((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(commentsce9ff?.isDisabled==null)
      {
        setcommentsce9ff((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['validation_group'] = validation_group43a27,
        codeStates['setvalidation_group'] = setvalidation_group43a27,
        codeStates['validation_group43a27'] = validation_group43a27Props,
        codeStates['setvalidation_group43a27'] = setvalidation_group43a27Props,
        codeStates['dynamic_group'] = dynamic_groupc1319,
        codeStates['setdynamic_group'] = setdynamic_groupc1319,
        codeStates['dynamic_groupc1319'] = dynamic_groupc1319Props,
        codeStates['setdynamic_groupc1319'] = setdynamic_groupc1319Props,
        codeStates['icon'] = iconaec29,
        codeStates['seticon'] = seticonaec29,
        codeStates['iconaec29'] = iconaec29Props,
        codeStates['seticonaec29'] = seticonaec29Props,
        codeStates['action_type_text'] = action_type_textfebbe,
        codeStates['setaction_type_text'] = setaction_type_textfebbe,
        codeStates['action_type_textfebbe'] = action_type_textfebbeProps,
        codeStates['setaction_type_textfebbe'] = setaction_type_textfebbeProps,
        codeStates['action_type'] = action_typeb8025,
        codeStates['setaction_type'] = setaction_typeb8025,
        codeStates['action_typeb8025'] = action_typeb8025Props,
        codeStates['setaction_typeb8025'] = setaction_typeb8025Props,
        codeStates['action_code_text'] = action_code_text541f8,
        codeStates['setaction_code_text'] = setaction_code_text541f8,
        codeStates['action_code_text541f8'] = action_code_text541f8Props,
        codeStates['setaction_code_text541f8'] = setaction_code_text541f8Props,
        codeStates['action_code'] = action_code19c80,
        codeStates['setaction_code'] = setaction_code19c80,
        codeStates['action_code19c80'] = action_code19c80Props,
        codeStates['setaction_code19c80'] = setaction_code19c80Props,
        codeStates['comments'] = commentsce9ff,
        codeStates['setcomments'] = setcommentsce9ff,
        codeStates['commentsce9ff'] = commentsce9ffProps,
        codeStates['setcommentsce9ff'] = setcommentsce9ffProps,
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
    if(dfd_validation_v1Props?.hasLogicCenter==false  && dfd_validation_v1Props?.dstKey!="")
    {
      const api_paginationBody: api_paginationDto = {
        key: dfd_validation_v1Props?.dstKey,
        count:10,
        page: 1
      }
      const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        api_paginationBody,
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
      setdfd_validation_v1Props(api_paginationData?.data?.records || []);
    }
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(dynamic_groupc1319Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdynamic_groupc1319Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // seticonaec29((pre:any)=>({...pre,isDisabled:null}));
      // setaction_type_textfebbe((pre:any)=>({...pre,isDisabled:null}));
      // setaction_typeb8025((pre:any)=>({...pre,isDisabled:null}));
      // setaction_code_text541f8((pre:any)=>({...pre,isDisabled:null}));
      // setaction_code19c80((pre:any)=>({...pre,isDisabled:null}));
      // setcommentsce9ff((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = dynamic_groupc1319Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = dynamic_groupc1319Props?.isDisabled === true;
      seticonaec29((pre:any)=>({...pre,isDisabled:disabled}));
      setaction_type_textfebbe((pre:any)=>({...pre,isDisabled:disabled}));
      setaction_typeb8025((pre:any)=>({...pre,isDisabled:disabled}));
      setaction_code_text541f8((pre:any)=>({...pre,isDisabled:disabled}));
      setaction_code19c80((pre:any)=>({...pre,isDisabled:disabled}));
      setcommentsce9ff((pre:any)=>({...pre,isDisabled:disabled}));
},[dynamic_groupc1319Props?.isDisabled, dynamic_groupc1319Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "4ad145c79ccc4a508bc42df4babc1319");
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
      setSelectedIdx(selectedIndex);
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
        codeStates['validation_group'] = validation_group43a27,
        codeStates['setvalidation_group'] = setvalidation_group43a27,
        codeStates['validation_group43a27'] = validation_group43a27Props,
        codeStates['setvalidation_group43a27'] = setvalidation_group43a27Props,
        codeStates['dynamic_group'] = dynamic_groupc1319,
        codeStates['setdynamic_group'] = setdynamic_groupc1319,
        codeStates['dynamic_groupc1319'] = dynamic_groupc1319Props,
        codeStates['setdynamic_groupc1319'] = setdynamic_groupc1319Props,
        codeStates['icon'] = iconaec29,
        codeStates['seticon'] = seticonaec29,
        codeStates['iconaec29'] = iconaec29Props,
        codeStates['seticonaec29'] = seticonaec29Props,
        codeStates['action_type_text'] = action_type_textfebbe,
        codeStates['setaction_type_text'] = setaction_type_textfebbe,
        codeStates['action_type_textfebbe'] = action_type_textfebbeProps,
        codeStates['setaction_type_textfebbe'] = setaction_type_textfebbeProps,
        codeStates['action_type'] = action_typeb8025,
        codeStates['setaction_type'] = setaction_typeb8025,
        codeStates['action_typeb8025'] = action_typeb8025Props,
        codeStates['setaction_typeb8025'] = setaction_typeb8025Props,
        codeStates['action_code_text'] = action_code_text541f8,
        codeStates['setaction_code_text'] = setaction_code_text541f8,
        codeStates['action_code_text541f8'] = action_code_text541f8Props,
        codeStates['setaction_code_text541f8'] = setaction_code_text541f8Props,
        codeStates['action_code'] = action_code19c80,
        codeStates['setaction_code'] = setaction_code19c80,
        codeStates['action_code19c80'] = action_code19c80Props,
        codeStates['setaction_code19c80'] = setaction_code19c80Props,
        codeStates['comments'] = commentsce9ff,
        codeStates['setcomments'] = setcommentsce9ff,
        codeStates['commentsce9ff'] = commentsce9ffProps,
        codeStates['setcommentsce9ff'] = setcommentsce9ffProps,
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


  const dynamic_groupc1319Ref = useRef<any>(null);
  const handleClearSearch = () => {
    dynamic_groupc1319Ref.current?.setSearchParams();
    dynamic_groupc1319Ref.current?.handleSearch({});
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
        !Array.isArray(dynamic_groupc1319) &&
        Object.keys(dynamic_groupc1319)?.length > 0
      ) {
        setdynamic_groupc1319({})
        setdynamic_groupc1319Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [dynamic_groupc1319Props?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])


  const renderBUttons=()=>{
    return (
      <></>
    )
  }
return (
<>
  {Array.isArray(dfd_validation_v1Props) && dfd_validation_v1Props.map((item: any, idx: number) => {
  return (
    <div key={idx}
      style={{          
        gridRow: 'span 26', 
        gridColumn: 'span 24',  
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        marginTop: '10px',
        marginBottom: '10px',
        marginLeft: '10px',
        marginRight: '10px',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '2px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col rounded-md !overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:bg-[var(--hover-color)] p-2 !border !border-red-500 ${isDark ? 'text-white' : 'text-black'} ${selectedIdx === idx ? 'shadow-lg scale-[1.02] bg-[var(--hover-color)] outline outline-2 outline-blue-500' : ''}`}
      onClick={(e:any)=>{
        e.stopPropagation();
        handleOnClick(item, idx);
          setviewaccountdetails_v1((pre:any)=>({...pre,_selectedGroup_:"dynamic_group"+idx}))
      }}
    >
        {allowedControls.includes("icon")?<Iconicon /* aec29 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}  />: <div></div>}
          {allowedControls.includes("action_type_text") ?<Textaction_type_text   /* febbe */ isDynamic={true } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("action_type") ?<Textaction_type   /* b8025 */ isDynamic={true } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("action_code_text") ?<Textaction_code_text   /* 541f8 */ isDynamic={true } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("action_code") ?<Textaction_code   /* 19c80 */ isDynamic={true } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("comments") ?<Textcomments   /* ce9ff */ isDynamic={true } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
  )
  })}
  </>
 )
}

export default Groupdynamic_group
