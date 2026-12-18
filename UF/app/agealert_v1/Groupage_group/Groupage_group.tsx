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
import Groupcondition_text_group  from "../Groupcondition_text_group/Groupcondition_text_group";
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
import Textnew_text  from "./Textnew_text";
import Textage_condition_text  from "./Textage_condition_text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupage_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
      "new_text",
      "age_condition_text"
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
  const {new_text20b05, setnew_text20b05}= useContext(TotalContext) as TotalContextProps;
  const {new_text20b05Props, setnew_text20b05Props}= useContext(TotalContext) as TotalContextProps;
  const {age_condition_text4ba0d, setage_condition_text4ba0d}= useContext(TotalContext) as TotalContextProps;
  const {age_condition_text4ba0dProps, setage_condition_text4ba0dProps}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388, setcondition_text_groupe8388}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388Props, setcondition_text_groupe8388Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupAgeGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "631b63364fd947f78f376d4569d3d30d");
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
    setage_group3d30dProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("new_text")){
        setnew_text20b05((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(new_text20b05?.isDisabled==null)
      {
        setnew_text20b05((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("age_condition_text")){
        setage_condition_text4ba0d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(age_condition_text4ba0d?.isDisabled==null)
      {
        setage_condition_text4ba0d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("condition_text_group")){
        setcondition_text_groupe8388((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(condition_text_groupe8388?.isDisabled==null)
      {
        setcondition_text_groupe8388((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['new_text'] = new_text20b05,
        codeStates['setnew_text'] = setnew_text20b05,
        codeStates['new_text20b05'] = new_text20b05Props,
        codeStates['setnew_text20b05'] = setnew_text20b05Props,
        codeStates['age_condition_text'] = age_condition_text4ba0d,
        codeStates['setage_condition_text'] = setage_condition_text4ba0d,
        codeStates['age_condition_text4ba0d'] = age_condition_text4ba0dProps,
        codeStates['setage_condition_text4ba0d'] = setage_condition_text4ba0dProps,
        codeStates['condition_text_group'] = condition_text_groupe8388,
        codeStates['setcondition_text_group'] = setcondition_text_groupe8388,
        codeStates['condition_text_groupe8388'] = condition_text_groupe8388Props,
        codeStates['setcondition_text_groupe8388'] = setcondition_text_groupe8388Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(age_group3d30dProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setage_group3d30dProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setnew_text20b05((pre:any)=>({...pre,isDisabled:null}));
      // setage_condition_text4ba0d((pre:any)=>({...pre,isDisabled:null}));
      // setcondition_text_groupe8388((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = age_group3d30dProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = age_group3d30dProps?.isDisabled === true;
      setnew_text20b05((pre:any)=>({...pre,isDisabled:disabled}));
      setage_condition_text4ba0d((pre:any)=>({...pre,isDisabled:disabled}));
      setcondition_text_groupe8388((pre:any)=>({...pre,isDisabled:disabled}));
},[age_group3d30dProps?.isDisabled, age_group3d30dProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "631b63364fd947f78f376d4569d3d30d");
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
        codeStates['new_text'] = new_text20b05,
        codeStates['setnew_text'] = setnew_text20b05,
        codeStates['new_text20b05'] = new_text20b05Props,
        codeStates['setnew_text20b05'] = setnew_text20b05Props,
        codeStates['age_condition_text'] = age_condition_text4ba0d,
        codeStates['setage_condition_text'] = setage_condition_text4ba0d,
        codeStates['age_condition_text4ba0d'] = age_condition_text4ba0dProps,
        codeStates['setage_condition_text4ba0d'] = setage_condition_text4ba0dProps,
        codeStates['condition_text_group'] = condition_text_groupe8388,
        codeStates['setcondition_text_group'] = setcondition_text_groupe8388,
        codeStates['condition_text_groupe8388'] = condition_text_groupe8388Props,
        codeStates['setcondition_text_groupe8388'] = setcondition_text_groupe8388Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const age_group3d30dRef = useRef<any>(null);
  const handleClearSearch = () => {
    age_group3d30dRef.current?.setSearchParams();
    age_group3d30dRef.current?.handleSearch({});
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
        !Array.isArray(age_group3d30d) &&
        Object.keys(age_group3d30d)?.length > 0
      ) {
        setage_group3d30d({})
        setage_group3d30dProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [age_group3d30dProps?.refresh])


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
        gridRow: '1 / 30',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '4px',
        backgroundColor:'',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md !p-3 !rounded-xl !border-2 !border-dashed !border-[#8a63d2] ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setagealert_v1((pre:any)=>({...pre,_selectedGroup_:"age_group"}))
        }}
    >
        {allowedComponent.includes("condition_text_group")  &&<Groupcondition_text_group  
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
          {allowedControls.includes("new_text") ?<Textnew_text   /* 20b05 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("age_condition_text") ?<Textage_condition_text   /* 4ba0d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupage_group
