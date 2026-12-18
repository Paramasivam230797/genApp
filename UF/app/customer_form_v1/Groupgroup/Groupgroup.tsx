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
import Textnew_bg_text  from "./Textnew_bg_text";
import Buttoncreate_bt  from "./Buttoncreate_bt";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Auditor": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Branch Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CASA Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CIF Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Credit Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "FD Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "KYC Officer": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Relationship Manager": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Trade Operation": {
    "allowedControls": [
      "new_bg_text",
      "create_bt"
    ],
    "allowedGroups": [
      "canvas",
      "create_new_group",
      "group"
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
  const {create_new_group211a5, setcreate_new_group211a5}= useContext(TotalContext) as TotalContextProps;
  const {create_new_group211a5Props, setcreate_new_group211a5Props}= useContext(TotalContext) as TotalContextProps;
  const {group05eb6, setgroup05eb6}= useContext(TotalContext) as TotalContextProps;
  const {group05eb6Props, setgroup05eb6Props}= useContext(TotalContext) as TotalContextProps;
  const {new_bg_text46264, setnew_bg_text46264}= useContext(TotalContext) as TotalContextProps;
  const {new_bg_text46264Props, setnew_bg_text46264Props}= useContext(TotalContext) as TotalContextProps;
  const {create_btc9282, setcreate_btc9282}= useContext(TotalContext) as TotalContextProps;
  const {create_btc9282Props, setcreate_btc9282Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {bgcreatecusapp_v1, setbgcreatecusapp_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCreateCusApp:AFVK:v1',
    [user],
    'GroupGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "edcafe0ad08d434e8a81e04ee9e05eb6");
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
    setgroup05eb6Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("new_bg_text")){
        setnew_bg_text46264((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(new_bg_text46264?.isDisabled==null)
      {
        setnew_bg_text46264((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("create_bt")){
        setcreate_btc9282((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(create_btc9282?.isDisabled==null)
      {
        setcreate_btc9282((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['create_new_group'] = create_new_group211a5,
        codeStates['setcreate_new_group'] = setcreate_new_group211a5,
        codeStates['create_new_group211a5'] = create_new_group211a5Props,
        codeStates['setcreate_new_group211a5'] = setcreate_new_group211a5Props,
        codeStates['group'] = group05eb6,
        codeStates['setgroup'] = setgroup05eb6,
        codeStates['group05eb6'] = group05eb6Props,
        codeStates['setgroup05eb6'] = setgroup05eb6Props,
        codeStates['new_bg_text'] = new_bg_text46264,
        codeStates['setnew_bg_text'] = setnew_bg_text46264,
        codeStates['new_bg_text46264'] = new_bg_text46264Props,
        codeStates['setnew_bg_text46264'] = setnew_bg_text46264Props,
        codeStates['create_bt'] = create_btc9282,
        codeStates['setcreate_bt'] = setcreate_btc9282,
        codeStates['create_btc9282'] = create_btc9282Props,
        codeStates['setcreate_btc9282'] = setcreate_btc9282Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(group05eb6Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroup05eb6Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setnew_bg_text46264((pre:any)=>({...pre,isDisabled:null}));
      // setcreate_btc9282((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = group05eb6Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = group05eb6Props?.isDisabled === true;
      setnew_bg_text46264((pre:any)=>({...pre,isDisabled:disabled}));
      setcreate_btc9282((pre:any)=>({...pre,isDisabled:disabled}));
},[group05eb6Props?.isDisabled, group05eb6Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "edcafe0ad08d434e8a81e04ee9e05eb6");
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
        codeStates['create_new_group'] = create_new_group211a5,
        codeStates['setcreate_new_group'] = setcreate_new_group211a5,
        codeStates['create_new_group211a5'] = create_new_group211a5Props,
        codeStates['setcreate_new_group211a5'] = setcreate_new_group211a5Props,
        codeStates['group'] = group05eb6,
        codeStates['setgroup'] = setgroup05eb6,
        codeStates['group05eb6'] = group05eb6Props,
        codeStates['setgroup05eb6'] = setgroup05eb6Props,
        codeStates['new_bg_text'] = new_bg_text46264,
        codeStates['setnew_bg_text'] = setnew_bg_text46264,
        codeStates['new_bg_text46264'] = new_bg_text46264Props,
        codeStates['setnew_bg_text46264'] = setnew_bg_text46264Props,
        codeStates['create_bt'] = create_btc9282,
        codeStates['setcreate_bt'] = setcreate_btc9282,
        codeStates['create_btc9282'] = create_btc9282Props,
        codeStates['setcreate_btc9282'] = setcreate_btc9282Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const group05eb6Ref = useRef<any>(null);
  const handleClearSearch = () => {
    group05eb6Ref.current?.setSearchParams();
    group05eb6Ref.current?.handleSearch({});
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
        !Array.isArray(group05eb6) &&
        Object.keys(group05eb6)?.length > 0
      ) {
        setgroup05eb6({})
        setgroup05eb6Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [group05eb6Props?.refresh])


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
        gridColumn: '9 / 17',
        gridRow: '41 / 96',
      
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
      className={`flex flex-col overflow-auto rounded-md !font-bold  !rounded-xl !border-2 !border-[#4B5563] ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setbgcreatecusapp_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
        }}
    >
          {allowedControls.includes("new_bg_text") ?<Textnew_bg_text   /* 46264 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "create_bt" in ButtonGoRuleData)?ButtonGoRuleData["create_bt"]:true) && 
          allowedControls.includes("create_bt")  ?            <Buttoncreate_bt tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupgroup
