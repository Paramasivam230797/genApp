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
import Tableleap_transaction_list  from './Tableleap_transaction_list';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupleap_transaction_list = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_dashboardlist_v1Props, setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_countycodecombo_v1Props, setdfd_countycodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_filescombo_v1Props, setdfd_filescombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_originalbalancecombo_v1Props, setdfd_originalbalancecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_venuenamecombo_v1Props, setdfd_venuenamecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_accounttotalcount_v1Props, setdfd_accounttotalcount_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes",
      "validate_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [
      "action_btn",
      "doc_upload_btn"
    ],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [
      "validate_btn",
      "action_btn",
      "doc_upload_btn"
    ],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [
      "validate_btn",
      "action_btn",
      "doc_upload_btn"
    ],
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
  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
  const {accounte4329, setaccounte4329}= useContext(TotalContext) as TotalContextProps;
  const {accounte4329Props, setaccounte4329Props}= useContext(TotalContext) as TotalContextProps;
  const {state4f128, setstate4f128}= useContext(TotalContext) as TotalContextProps;
  const {state4f128Props, setstate4f128Props}= useContext(TotalContext) as TotalContextProps;
  const {country58ea0, setcountry58ea0}= useContext(TotalContext) as TotalContextProps;
  const {country58ea0Props, setcountry58ea0Props}= useContext(TotalContext) as TotalContextProps;
  const {venue54507, setvenue54507}= useContext(TotalContext) as TotalContextProps;
  const {venue54507Props, setvenue54507Props}= useContext(TotalContext) as TotalContextProps;
  const {sellerb6a27, setsellerb6a27}= useContext(TotalContext) as TotalContextProps;
  const {sellerb6a27Props, setsellerb6a27Props}= useContext(TotalContext) as TotalContextProps;
  const {placed04252, setplaced04252}= useContext(TotalContext) as TotalContextProps;
  const {placed04252Props, setplaced04252Props}= useContext(TotalContext) as TotalContextProps;
  const {task_duece6f9, settask_duece6f9}= useContext(TotalContext) as TotalContextProps;
  const {task_duece6f9Props, settask_duece6f9Props}= useContext(TotalContext) as TotalContextProps;
  const {sol2a240, setsol2a240}= useContext(TotalContext) as TotalContextProps;
  const {sol2a240Props, setsol2a240Props}= useContext(TotalContext) as TotalContextProps;
  const {balance7ece0, setbalance7ece0}= useContext(TotalContext) as TotalContextProps;
  const {balance7ece0Props, setbalance7ece0Props}= useContext(TotalContext) as TotalContextProps;
  const {notesffa9b, setnotesffa9b}= useContext(TotalContext) as TotalContextProps;
  const {notesffa9bProps, setnotesffa9bProps}= useContext(TotalContext) as TotalContextProps;
  const {validate_btn2daba, setvalidate_btn2daba}= useContext(TotalContext) as TotalContextProps;
  const {validate_btn2dabaProps, setvalidate_btn2dabaProps}= useContext(TotalContext) as TotalContextProps;
  const {action_btn17b7e, setaction_btn17b7e}= useContext(TotalContext) as TotalContextProps;
  const {action_btn17b7eProps, setaction_btn17b7eProps}= useContext(TotalContext) as TotalContextProps;
  const {doc_upload_btn2095e, setdoc_upload_btn2095e}= useContext(TotalContext) as TotalContextProps;
  const {doc_upload_btn2095eProps, setdoc_upload_btn2095eProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {dashboard_v1, setdashboard_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1',
    [user],
    'GroupLeapTransactionList',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "decc493cb89b41f88b4535bfb40678d4");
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
    setleap_transaction_list678d4Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("account")){
        setaccounte4329((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(accounte4329?.isDisabled==null)
      {
        setaccounte4329((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("state")){
        setstate4f128((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(state4f128?.isDisabled==null)
      {
        setstate4f128((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("country")){
        setcountry58ea0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(country58ea0?.isDisabled==null)
      {
        setcountry58ea0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("venue")){
        setvenue54507((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(venue54507?.isDisabled==null)
      {
        setvenue54507((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("seller")){
        setsellerb6a27((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(sellerb6a27?.isDisabled==null)
      {
        setsellerb6a27((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("placed")){
        setplaced04252((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(placed04252?.isDisabled==null)
      {
        setplaced04252((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("task_due")){
        settask_duece6f9((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(task_duece6f9?.isDisabled==null)
      {
        settask_duece6f9((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("sol")){
        setsol2a240((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(sol2a240?.isDisabled==null)
      {
        setsol2a240((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("balance")){
        setbalance7ece0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(balance7ece0?.isDisabled==null)
      {
        setbalance7ece0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("notes")){
        setnotesffa9b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(notesffa9b?.isDisabled==null)
      {
        setnotesffa9b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("validate_btn")){
        setvalidate_btn2daba((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(validate_btn2daba?.isDisabled==null)
      {
        setvalidate_btn2daba((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("action_btn")){
        setaction_btn17b7e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(action_btn17b7e?.isDisabled==null)
      {
        setaction_btn17b7e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("doc_upload_btn")){
        setdoc_upload_btn2095e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(doc_upload_btn2095e?.isDisabled==null)
      {
        setdoc_upload_btn2095e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(leap_transaction_list678d4Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setleap_transaction_list678d4Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setaccounte4329((pre:any)=>({...pre,isDisabled:null}));
      // setstate4f128((pre:any)=>({...pre,isDisabled:null}));
      // setcountry58ea0((pre:any)=>({...pre,isDisabled:null}));
      // setvenue54507((pre:any)=>({...pre,isDisabled:null}));
      // setsellerb6a27((pre:any)=>({...pre,isDisabled:null}));
      // setplaced04252((pre:any)=>({...pre,isDisabled:null}));
      // settask_duece6f9((pre:any)=>({...pre,isDisabled:null}));
      // setsol2a240((pre:any)=>({...pre,isDisabled:null}));
      // setbalance7ece0((pre:any)=>({...pre,isDisabled:null}));
      // setnotesffa9b((pre:any)=>({...pre,isDisabled:null}));
      // setvalidate_btn2daba((pre:any)=>({...pre,isDisabled:null}));
      // setaction_btn17b7e((pre:any)=>({...pre,isDisabled:null}));
      // setdoc_upload_btn2095e((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = leap_transaction_list678d4Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = leap_transaction_list678d4Props?.isDisabled === true;
      setaccounte4329((pre:any)=>({...pre,isDisabled:disabled}));
      setstate4f128((pre:any)=>({...pre,isDisabled:disabled}));
      setcountry58ea0((pre:any)=>({...pre,isDisabled:disabled}));
      setvenue54507((pre:any)=>({...pre,isDisabled:disabled}));
      setsellerb6a27((pre:any)=>({...pre,isDisabled:disabled}));
      setplaced04252((pre:any)=>({...pre,isDisabled:disabled}));
      settask_duece6f9((pre:any)=>({...pre,isDisabled:disabled}));
      setsol2a240((pre:any)=>({...pre,isDisabled:disabled}));
      setbalance7ece0((pre:any)=>({...pre,isDisabled:disabled}));
      setnotesffa9b((pre:any)=>({...pre,isDisabled:disabled}));
      setvalidate_btn2daba((pre:any)=>({...pre,isDisabled:disabled}));
      setaction_btn17b7e((pre:any)=>({...pre,isDisabled:disabled}));
      setdoc_upload_btn2095e((pre:any)=>({...pre,isDisabled:disabled}));
},[leap_transaction_list678d4Props?.isDisabled, leap_transaction_list678d4Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "decc493cb89b41f88b4535bfb40678d4");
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
        codeStates['oald_group'] = oald_groupa89e9,
        codeStates['setoald_group'] = setoald_groupa89e9,
        codeStates['oald_groupa89e9'] = oald_groupa89e9Props,
        codeStates['setoald_groupa89e9'] = setoald_groupa89e9Props,
        codeStates['oald_card_group'] = oald_card_groupbf18c,
        codeStates['setoald_card_group'] = setoald_card_groupbf18c,
        codeStates['oald_card_groupbf18c'] = oald_card_groupbf18cProps,
        codeStates['setoald_card_groupbf18c'] = setoald_card_groupbf18cProps,
        codeStates['dynamicactions'] = dynamicactions942d2,
        codeStates['setdynamicactions'] = setdynamicactions942d2,
        codeStates['dynamicactions942d2'] = dynamicactions942d2Props,
        codeStates['setdynamicactions942d2'] = setdynamicactions942d2Props,
        codeStates['main_group'] = main_groupa2429,
        codeStates['setmain_group'] = setmain_groupa2429,
        codeStates['main_groupa2429'] = main_groupa2429Props,
        codeStates['setmain_groupa2429'] = setmain_groupa2429Props,
        codeStates['leap_transaction_list'] = leap_transaction_list678d4,
        codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
        codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
        codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,
        codeStates['account'] = accounte4329,
        codeStates['setaccount'] = setaccounte4329,
        codeStates['accounte4329'] = accounte4329Props,
        codeStates['setaccounte4329'] = setaccounte4329Props,
        codeStates['state'] = state4f128,
        codeStates['setstate'] = setstate4f128,
        codeStates['state4f128'] = state4f128Props,
        codeStates['setstate4f128'] = setstate4f128Props,
        codeStates['country'] = country58ea0,
        codeStates['setcountry'] = setcountry58ea0,
        codeStates['country58ea0'] = country58ea0Props,
        codeStates['setcountry58ea0'] = setcountry58ea0Props,
        codeStates['venue'] = venue54507,
        codeStates['setvenue'] = setvenue54507,
        codeStates['venue54507'] = venue54507Props,
        codeStates['setvenue54507'] = setvenue54507Props,
        codeStates['seller'] = sellerb6a27,
        codeStates['setseller'] = setsellerb6a27,
        codeStates['sellerb6a27'] = sellerb6a27Props,
        codeStates['setsellerb6a27'] = setsellerb6a27Props,
        codeStates['placed'] = placed04252,
        codeStates['setplaced'] = setplaced04252,
        codeStates['placed04252'] = placed04252Props,
        codeStates['setplaced04252'] = setplaced04252Props,
        codeStates['task_due'] = task_duece6f9,
        codeStates['settask_due'] = settask_duece6f9,
        codeStates['task_duece6f9'] = task_duece6f9Props,
        codeStates['settask_duece6f9'] = settask_duece6f9Props,
        codeStates['sol'] = sol2a240,
        codeStates['setsol'] = setsol2a240,
        codeStates['sol2a240'] = sol2a240Props,
        codeStates['setsol2a240'] = setsol2a240Props,
        codeStates['balance'] = balance7ece0,
        codeStates['setbalance'] = setbalance7ece0,
        codeStates['balance7ece0'] = balance7ece0Props,
        codeStates['setbalance7ece0'] = setbalance7ece0Props,
        codeStates['notes'] = notesffa9b,
        codeStates['setnotes'] = setnotesffa9b,
        codeStates['notesffa9b'] = notesffa9bProps,
        codeStates['setnotesffa9b'] = setnotesffa9bProps,
        codeStates['validate_btn'] = validate_btn2daba,
        codeStates['setvalidate_btn'] = setvalidate_btn2daba,
        codeStates['validate_btn2daba'] = validate_btn2dabaProps,
        codeStates['setvalidate_btn2daba'] = setvalidate_btn2dabaProps,
        codeStates['action_btn'] = action_btn17b7e,
        codeStates['setaction_btn'] = setaction_btn17b7e,
        codeStates['action_btn17b7e'] = action_btn17b7eProps,
        codeStates['setaction_btn17b7e'] = setaction_btn17b7eProps,
        codeStates['doc_upload_btn'] = doc_upload_btn2095e,
        codeStates['setdoc_upload_btn'] = setdoc_upload_btn2095e,
        codeStates['doc_upload_btn2095e'] = doc_upload_btn2095eProps,
        codeStates['setdoc_upload_btn2095e'] = setdoc_upload_btn2095eProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const leap_transaction_list678d4Ref = useRef<any>(null);
  const handleClearSearch = () => {
    leap_transaction_list678d4Ref.current?.setSearchParams();
    leap_transaction_list678d4Ref.current?.handleSearch({});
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
        !Array.isArray(leap_transaction_list678d4) &&
        Object.keys(leap_transaction_list678d4)?.length > 0
      ) {
        setleap_transaction_list678d4({})
        setleap_transaction_list678d4Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [leap_transaction_list678d4Props?.refresh])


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
        gridRow: '10 / 158',
      
        //rowGap: '0px',
        overflow: 'visible',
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
          setdashboard_v1((pre:any)=>({...pre,_selectedGroup_:"leap_transaction_list"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tableleap_transaction_list headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={leap_transaction_list678d4Ref} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Groupleap_transaction_list
