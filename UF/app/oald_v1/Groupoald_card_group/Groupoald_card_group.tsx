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
import Textoald_text  from "./Textoald_text";
import Textaccount_total_count  from "./Textaccount_total_count";
import Textaccount_content  from "./Textaccount_content";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupoald_card_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "oald_text",
      "account_total_count",
      "account_content"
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
      "oald_text",
      "account_total_count",
      "account_content"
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
      "oald_text",
      "account_total_count",
      "account_content"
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
  const {oald_textaadd5, setoald_textaadd5}= useContext(TotalContext) as TotalContextProps;
  const {oald_textaadd5Props, setoald_textaadd5Props}= useContext(TotalContext) as TotalContextProps;
  const {account_total_count4c2b7, setaccount_total_count4c2b7}= useContext(TotalContext) as TotalContextProps;
  const {account_total_count4c2b7Props, setaccount_total_count4c2b7Props}= useContext(TotalContext) as TotalContextProps;
  const {account_content23f93, setaccount_content23f93}= useContext(TotalContext) as TotalContextProps;
  const {account_content23f93Props, setaccount_content23f93Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupOaldCardGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "346ecb2c3eaf496e976d18ddf35bf18c");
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
    setoald_card_groupbf18cProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("oald_text")){
        setoald_textaadd5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(oald_textaadd5?.isDisabled==null)
      {
        setoald_textaadd5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_total_count")){
        setaccount_total_count4c2b7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_total_count4c2b7?.isDisabled==null)
      {
        setaccount_total_count4c2b7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_content")){
        setaccount_content23f93((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_content23f93?.isDisabled==null)
      {
        setaccount_content23f93((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['oald_text'] = oald_textaadd5,
        codeStates['setoald_text'] = setoald_textaadd5,
        codeStates['oald_textaadd5'] = oald_textaadd5Props,
        codeStates['setoald_textaadd5'] = setoald_textaadd5Props,
        codeStates['account_total_count'] = account_total_count4c2b7,
        codeStates['setaccount_total_count'] = setaccount_total_count4c2b7,
        codeStates['account_total_count4c2b7'] = account_total_count4c2b7Props,
        codeStates['setaccount_total_count4c2b7'] = setaccount_total_count4c2b7Props,
        codeStates['account_content'] = account_content23f93,
        codeStates['setaccount_content'] = setaccount_content23f93,
        codeStates['account_content23f93'] = account_content23f93Props,
        codeStates['setaccount_content23f93'] = setaccount_content23f93Props,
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

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(oald_card_groupbf18cProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setoald_card_groupbf18cProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setoald_textaadd5((pre:any)=>({...pre,isDisabled:null}));
      // setaccount_total_count4c2b7((pre:any)=>({...pre,isDisabled:null}));
      // setaccount_content23f93((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = oald_card_groupbf18cProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = oald_card_groupbf18cProps?.isDisabled === true;
      setoald_textaadd5((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_total_count4c2b7((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_content23f93((pre:any)=>({...pre,isDisabled:disabled}));
},[oald_card_groupbf18cProps?.isDisabled, oald_card_groupbf18cProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "346ecb2c3eaf496e976d18ddf35bf18c");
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
        codeStates['oald_text'] = oald_textaadd5,
        codeStates['setoald_text'] = setoald_textaadd5,
        codeStates['oald_textaadd5'] = oald_textaadd5Props,
        codeStates['setoald_textaadd5'] = setoald_textaadd5Props,
        codeStates['account_total_count'] = account_total_count4c2b7,
        codeStates['setaccount_total_count'] = setaccount_total_count4c2b7,
        codeStates['account_total_count4c2b7'] = account_total_count4c2b7Props,
        codeStates['setaccount_total_count4c2b7'] = setaccount_total_count4c2b7Props,
        codeStates['account_content'] = account_content23f93,
        codeStates['setaccount_content'] = setaccount_content23f93,
        codeStates['account_content23f93'] = account_content23f93Props,
        codeStates['setaccount_content23f93'] = setaccount_content23f93Props,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const oald_card_groupbf18cRef = useRef<any>(null);
  const handleClearSearch = () => {
    oald_card_groupbf18cRef.current?.setSearchParams();
    oald_card_groupbf18cRef.current?.handleSearch({});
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
        !Array.isArray(oald_card_groupbf18c) &&
        Object.keys(oald_card_groupbf18c)?.length > 0
      ) {
        setoald_card_groupbf18c({})
        setoald_card_groupbf18cProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [oald_card_groupbf18cProps?.refresh])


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
        gridColumn: '1 / 12',
        gridRow: '1 / 19',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md !bg-transparent !border-0 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setdashboard_v1((pre:any)=>({...pre,_selectedGroup_:"oald_card_group"}))
        }}
    >
          {allowedControls.includes("oald_text") ?<Textoald_text   /* aadd5 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("account_total_count") ?<Textaccount_total_count   /* 4c2b7 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("account_content") ?<Textaccount_content   /* 23f93 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupoald_card_group
