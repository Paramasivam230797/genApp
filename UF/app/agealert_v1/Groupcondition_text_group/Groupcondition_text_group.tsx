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
import Textage_limit_text  from "./Textage_limit_text";
import Textdob_condition_text  from "./Textdob_condition_text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupcondition_text_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  "Administrator": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Auditor": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Branch Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CASA Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CIF Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Credit Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "FD Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "KYC Officer": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Relationship Manager": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Trade Operation": {
    "allowedControls": [
      "age_limit_text",
      "dob_condition_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_age_alert_group",
      "age_group",
      "condition_text_group"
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
  const {overall_age_alert_groupf8d22, setoverall_age_alert_groupf8d22}= useContext(TotalContext) as TotalContextProps;
  const {overall_age_alert_groupf8d22Props, setoverall_age_alert_groupf8d22Props}= useContext(TotalContext) as TotalContextProps;
  const {age_group3d30d, setage_group3d30d}= useContext(TotalContext) as TotalContextProps;
  const {age_group3d30dProps, setage_group3d30dProps}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388, setcondition_text_groupe8388}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388Props, setcondition_text_groupe8388Props}= useContext(TotalContext) as TotalContextProps;
  const {age_limit_texte13dd, setage_limit_texte13dd}= useContext(TotalContext) as TotalContextProps;
  const {age_limit_texte13ddProps, setage_limit_texte13ddProps}= useContext(TotalContext) as TotalContextProps;
  const {dob_condition_textf5c3d, setdob_condition_textf5c3d}= useContext(TotalContext) as TotalContextProps;
  const {dob_condition_textf5c3dProps, setdob_condition_textf5c3dProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {agealert_v1, setagealert_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:ageAlert:AFVK:v1',
    [user],
    'GroupConditionTextGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "381309a47915403d9e0f4b8c083e8388");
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
    setcondition_text_groupe8388Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("age_limit_text")){
        setage_limit_texte13dd((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(age_limit_texte13dd?.isDisabled==null)
      {
        setage_limit_texte13dd((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dob_condition_text")){
        setdob_condition_textf5c3d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dob_condition_textf5c3d?.isDisabled==null)
      {
        setdob_condition_textf5c3d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['overall_age_alert_group'] = overall_age_alert_groupf8d22,
        codeStates['setoverall_age_alert_group'] = setoverall_age_alert_groupf8d22,
        codeStates['overall_age_alert_groupf8d22'] = overall_age_alert_groupf8d22Props,
        codeStates['setoverall_age_alert_groupf8d22'] = setoverall_age_alert_groupf8d22Props,
        codeStates['age_group'] = age_group3d30d,
        codeStates['setage_group'] = setage_group3d30d,
        codeStates['age_group3d30d'] = age_group3d30dProps,
        codeStates['setage_group3d30d'] = setage_group3d30dProps,
        codeStates['condition_text_group'] = condition_text_groupe8388,
        codeStates['setcondition_text_group'] = setcondition_text_groupe8388,
        codeStates['condition_text_groupe8388'] = condition_text_groupe8388Props,
        codeStates['setcondition_text_groupe8388'] = setcondition_text_groupe8388Props,
        codeStates['age_limit_text'] = age_limit_texte13dd,
        codeStates['setage_limit_text'] = setage_limit_texte13dd,
        codeStates['age_limit_texte13dd'] = age_limit_texte13ddProps,
        codeStates['setage_limit_texte13dd'] = setage_limit_texte13ddProps,
        codeStates['dob_condition_text'] = dob_condition_textf5c3d,
        codeStates['setdob_condition_text'] = setdob_condition_textf5c3d,
        codeStates['dob_condition_textf5c3d'] = dob_condition_textf5c3dProps,
        codeStates['setdob_condition_textf5c3d'] = setdob_condition_textf5c3dProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(condition_text_groupe8388Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcondition_text_groupe8388Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setage_limit_texte13dd((pre:any)=>({...pre,isDisabled:null}));
      // setdob_condition_textf5c3d((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = condition_text_groupe8388Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = condition_text_groupe8388Props?.isDisabled === true;
      setage_limit_texte13dd((pre:any)=>({...pre,isDisabled:disabled}));
      setdob_condition_textf5c3d((pre:any)=>({...pre,isDisabled:disabled}));
},[condition_text_groupe8388Props?.isDisabled, condition_text_groupe8388Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "381309a47915403d9e0f4b8c083e8388");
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
        codeStates['overall_age_alert_group'] = overall_age_alert_groupf8d22,
        codeStates['setoverall_age_alert_group'] = setoverall_age_alert_groupf8d22,
        codeStates['overall_age_alert_groupf8d22'] = overall_age_alert_groupf8d22Props,
        codeStates['setoverall_age_alert_groupf8d22'] = setoverall_age_alert_groupf8d22Props,
        codeStates['age_group'] = age_group3d30d,
        codeStates['setage_group'] = setage_group3d30d,
        codeStates['age_group3d30d'] = age_group3d30dProps,
        codeStates['setage_group3d30d'] = setage_group3d30dProps,
        codeStates['condition_text_group'] = condition_text_groupe8388,
        codeStates['setcondition_text_group'] = setcondition_text_groupe8388,
        codeStates['condition_text_groupe8388'] = condition_text_groupe8388Props,
        codeStates['setcondition_text_groupe8388'] = setcondition_text_groupe8388Props,
        codeStates['age_limit_text'] = age_limit_texte13dd,
        codeStates['setage_limit_text'] = setage_limit_texte13dd,
        codeStates['age_limit_texte13dd'] = age_limit_texte13ddProps,
        codeStates['setage_limit_texte13dd'] = setage_limit_texte13ddProps,
        codeStates['dob_condition_text'] = dob_condition_textf5c3d,
        codeStates['setdob_condition_text'] = setdob_condition_textf5c3d,
        codeStates['dob_condition_textf5c3d'] = dob_condition_textf5c3dProps,
        codeStates['setdob_condition_textf5c3d'] = setdob_condition_textf5c3dProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const condition_text_groupe8388Ref = useRef<any>(null);
  const handleClearSearch = () => {
    condition_text_groupe8388Ref.current?.setSearchParams();
    condition_text_groupe8388Ref.current?.handleSearch({});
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
        !Array.isArray(condition_text_groupe8388) &&
        Object.keys(condition_text_groupe8388)?.length > 0
      ) {
        setcondition_text_groupe8388({})
        setcondition_text_groupe8388Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [condition_text_groupe8388Props?.refresh])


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
        gridRow: '7 / 23',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-2 !bg-red-100 !rounded-xl !border !border-red-400 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setagealert_v1((pre:any)=>({...pre,_selectedGroup_:"condition_text_group"}))
        }}
    >
          {allowedControls.includes("age_limit_text") ?<Textage_limit_text   /* e13dd */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("dob_condition_text") ?<Textdob_condition_text   /* f5c3d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupcondition_text_group
