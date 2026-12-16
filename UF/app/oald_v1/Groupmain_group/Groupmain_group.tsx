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
import Groupleap_transaction_list  from "../Groupleap_transaction_list/Groupleap_transaction_list";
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
import ComboBoxstate_combo  from "./ComboBoxstate_combo";
import ComboBoxcountry_combo  from "./ComboBoxcountry_combo";
import ComboBoxvenues_combo  from "./ComboBoxvenues_combo";
import ComboBoxbalance_combo  from "./ComboBoxbalance_combo";
import ComboBoxfiles_combo  from "./ComboBoxfiles_combo";
import TextInputaccount_no_search  from "./TextInputaccount_no_search";
import Buttonsearch_btn  from "./Buttonsearch_btn";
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
      "state_combo",
      "country_combo",
      "venues_combo",
      "balance_combo",
      "files_combo",
      "account_no_search",
      "search_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "state_combo",
      "country_combo",
      "venues_combo",
      "balance_combo",
      "files_combo",
      "account_no_search",
      "search_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "state_combo",
      "country_combo",
      "venues_combo",
      "balance_combo",
      "files_combo",
      "account_no_search",
      "search_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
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
  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {state_combo84583, setstate_combo84583}= useContext(TotalContext) as TotalContextProps;
  const {state_combo84583Props, setstate_combo84583Props}= useContext(TotalContext) as TotalContextProps;
  const {country_comboc9ba3, setcountry_comboc9ba3}= useContext(TotalContext) as TotalContextProps;
  const {country_comboc9ba3Props, setcountry_comboc9ba3Props}= useContext(TotalContext) as TotalContextProps;
  const {venues_combo7938b, setvenues_combo7938b}= useContext(TotalContext) as TotalContextProps;
  const {venues_combo7938bProps, setvenues_combo7938bProps}= useContext(TotalContext) as TotalContextProps;
  const {balance_combo92d15, setbalance_combo92d15}= useContext(TotalContext) as TotalContextProps;
  const {balance_combo92d15Props, setbalance_combo92d15Props}= useContext(TotalContext) as TotalContextProps;
  const {files_combo88b71, setfiles_combo88b71}= useContext(TotalContext) as TotalContextProps;
  const {files_combo88b71Props, setfiles_combo88b71Props}= useContext(TotalContext) as TotalContextProps;
  const {account_no_search212ea, setaccount_no_search212ea}= useContext(TotalContext) as TotalContextProps;
  const {account_no_search212eaProps, setaccount_no_search212eaProps}= useContext(TotalContext) as TotalContextProps;
  const {search_btnd8f9a, setsearch_btnd8f9a}= useContext(TotalContext) as TotalContextProps;
  const {search_btnd8f9aProps, setsearch_btnd8f9aProps}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cc65acc885ce46ff9845392e51da2429");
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
    setmain_groupa2429Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("state_combo")){
        setstate_combo84583((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(state_combo84583?.isDisabled==null)
      {
        setstate_combo84583((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("country_combo")){
        setcountry_comboc9ba3((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(country_comboc9ba3?.isDisabled==null)
      {
        setcountry_comboc9ba3((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("venues_combo")){
        setvenues_combo7938b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(venues_combo7938b?.isDisabled==null)
      {
        setvenues_combo7938b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("balance_combo")){
        setbalance_combo92d15((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(balance_combo92d15?.isDisabled==null)
      {
        setbalance_combo92d15((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("files_combo")){
        setfiles_combo88b71((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(files_combo88b71?.isDisabled==null)
      {
        setfiles_combo88b71((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_no_search")){
        setaccount_no_search212ea((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_no_search212ea?.isDisabled==null)
      {
        setaccount_no_search212ea((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("search_btn")){
        setsearch_btnd8f9a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(search_btnd8f9a?.isDisabled==null)
      {
        setsearch_btnd8f9a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("leap_transaction_list")){
        setleap_transaction_list678d4Props((pre:any)=>({...pre,...leap_transaction_list678d4,isDisabled:true}));

    }else
    {
      if(leap_transaction_list678d4?.isDisabled==null)
      {
        setleap_transaction_list678d4Props((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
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
        codeStates['state_combo'] = state_combo84583,
        codeStates['setstate_combo'] = setstate_combo84583,
        codeStates['state_combo84583'] = state_combo84583Props,
        codeStates['setstate_combo84583'] = setstate_combo84583Props,
        codeStates['country_combo'] = country_comboc9ba3,
        codeStates['setcountry_combo'] = setcountry_comboc9ba3,
        codeStates['country_comboc9ba3'] = country_comboc9ba3Props,
        codeStates['setcountry_comboc9ba3'] = setcountry_comboc9ba3Props,
        codeStates['venues_combo'] = venues_combo7938b,
        codeStates['setvenues_combo'] = setvenues_combo7938b,
        codeStates['venues_combo7938b'] = venues_combo7938bProps,
        codeStates['setvenues_combo7938b'] = setvenues_combo7938bProps,
        codeStates['balance_combo'] = balance_combo92d15,
        codeStates['setbalance_combo'] = setbalance_combo92d15,
        codeStates['balance_combo92d15'] = balance_combo92d15Props,
        codeStates['setbalance_combo92d15'] = setbalance_combo92d15Props,
        codeStates['files_combo'] = files_combo88b71,
        codeStates['setfiles_combo'] = setfiles_combo88b71,
        codeStates['files_combo88b71'] = files_combo88b71Props,
        codeStates['setfiles_combo88b71'] = setfiles_combo88b71Props,
        codeStates['account_no_search'] = account_no_search212ea,
        codeStates['setaccount_no_search'] = setaccount_no_search212ea,
        codeStates['account_no_search212ea'] = account_no_search212eaProps,
        codeStates['setaccount_no_search212ea'] = setaccount_no_search212eaProps,
        codeStates['search_btn'] = search_btnd8f9a,
        codeStates['setsearch_btn'] = setsearch_btnd8f9a,
        codeStates['search_btnd8f9a'] = search_btnd8f9aProps,
        codeStates['setsearch_btnd8f9a'] = setsearch_btnd8f9aProps,
        codeStates['leap_transaction_list'] = leap_transaction_list678d4,
        codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
        codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
        codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(main_groupa2429Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setmain_groupa2429Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setstate_combo84583((pre:any)=>({...pre,isDisabled:null}));
      // setcountry_comboc9ba3((pre:any)=>({...pre,isDisabled:null}));
      // setvenues_combo7938b((pre:any)=>({...pre,isDisabled:null}));
      // setbalance_combo92d15((pre:any)=>({...pre,isDisabled:null}));
      // setfiles_combo88b71((pre:any)=>({...pre,isDisabled:null}));
      // setaccount_no_search212ea((pre:any)=>({...pre,isDisabled:null}));
      // setsearch_btnd8f9a((pre:any)=>({...pre,isDisabled:null}));
       // setleap_transaction_list678d4Props((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = main_groupa2429Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = main_groupa2429Props?.isDisabled === true;
      setstate_combo84583((pre:any)=>({...pre,isDisabled:disabled}));
      setcountry_comboc9ba3((pre:any)=>({...pre,isDisabled:disabled}));
      setvenues_combo7938b((pre:any)=>({...pre,isDisabled:disabled}));
      setbalance_combo92d15((pre:any)=>({...pre,isDisabled:disabled}));
      setfiles_combo88b71((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_no_search212ea((pre:any)=>({...pre,isDisabled:disabled}));
      setsearch_btnd8f9a((pre:any)=>({...pre,isDisabled:disabled}));
      setleap_transaction_list678d4Props((pre:any)=>({...pre,isDisabled:disabled}));
},[main_groupa2429Props?.isDisabled, main_groupa2429Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cc65acc885ce46ff9845392e51da2429");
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
        codeStates['state_combo'] = state_combo84583,
        codeStates['setstate_combo'] = setstate_combo84583,
        codeStates['state_combo84583'] = state_combo84583Props,
        codeStates['setstate_combo84583'] = setstate_combo84583Props,
        codeStates['country_combo'] = country_comboc9ba3,
        codeStates['setcountry_combo'] = setcountry_comboc9ba3,
        codeStates['country_comboc9ba3'] = country_comboc9ba3Props,
        codeStates['setcountry_comboc9ba3'] = setcountry_comboc9ba3Props,
        codeStates['venues_combo'] = venues_combo7938b,
        codeStates['setvenues_combo'] = setvenues_combo7938b,
        codeStates['venues_combo7938b'] = venues_combo7938bProps,
        codeStates['setvenues_combo7938b'] = setvenues_combo7938bProps,
        codeStates['balance_combo'] = balance_combo92d15,
        codeStates['setbalance_combo'] = setbalance_combo92d15,
        codeStates['balance_combo92d15'] = balance_combo92d15Props,
        codeStates['setbalance_combo92d15'] = setbalance_combo92d15Props,
        codeStates['files_combo'] = files_combo88b71,
        codeStates['setfiles_combo'] = setfiles_combo88b71,
        codeStates['files_combo88b71'] = files_combo88b71Props,
        codeStates['setfiles_combo88b71'] = setfiles_combo88b71Props,
        codeStates['account_no_search'] = account_no_search212ea,
        codeStates['setaccount_no_search'] = setaccount_no_search212ea,
        codeStates['account_no_search212ea'] = account_no_search212eaProps,
        codeStates['setaccount_no_search212ea'] = setaccount_no_search212eaProps,
        codeStates['search_btn'] = search_btnd8f9a,
        codeStates['setsearch_btn'] = setsearch_btnd8f9a,
        codeStates['search_btnd8f9a'] = search_btnd8f9aProps,
        codeStates['setsearch_btnd8f9a'] = setsearch_btnd8f9aProps,
        codeStates['leap_transaction_list'] = leap_transaction_list678d4,
        codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
        codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
        codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const main_groupa2429Ref = useRef<any>(null);
  const handleClearSearch = () => {
    main_groupa2429Ref.current?.setSearchParams();
    main_groupa2429Ref.current?.handleSearch({});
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
        !Array.isArray(main_groupa2429) &&
        Object.keys(main_groupa2429)?.length > 0
      ) {
        setmain_groupa2429({})
        setmain_groupa2429Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [main_groupa2429Props?.refresh])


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
        gridRow: '34 / 197',
      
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
      className={`flex flex-col overflow-auto rounded-md p-2 !border !border-gray-200 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setdashboard_v1((pre:any)=>({...pre,_selectedGroup_:"main_group"}))
        }}
    >
        {allowedComponent.includes("leap_transaction_list")  &&<Groupleap_transaction_list  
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
        {allowedControls.includes("state_combo") ?<ComboBoxstate_combo /* 84583 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("country_combo") ?<ComboBoxcountry_combo /* c9ba3 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("venues_combo") ?<ComboBoxvenues_combo /* 7938b */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("balance_combo") ?<ComboBoxbalance_combo /* 92d15 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("files_combo") ?<ComboBoxfiles_combo /* 88b71 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("account_no_search") ?<TextInputaccount_no_search   /* 212ea */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "search_btn" in ButtonGoRuleData)?ButtonGoRuleData["search_btn"]:true) && 
          allowedControls.includes("search_btn")  ?            <Buttonsearch_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupmain_group
