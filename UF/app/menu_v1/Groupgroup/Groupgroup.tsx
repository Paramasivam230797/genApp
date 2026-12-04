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
import Grouptable  from "../Grouptable/Grouptable";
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
import ProcessingTimeLinenewtimeline  from "./ProcessingTimeLinenewtimeline";
import TextInputname  from "./TextInputname";
import Buttonsave  from "./Buttonsave";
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
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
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
  "Template 2": {
    "allowedControls": [
      "newtimeline",
      "name",
      "save"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "table",
      "secondgroup"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "TGW2": {
    "allowedControls": [
      "newtimeline",
      "name",
      "save"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "table",
      "secondgroup"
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
  const {group793ca, setgroup793ca}= useContext(TotalContext) as TotalContextProps;
  console.log("group793ca ==> ", group793ca);
  const {group793caProps, setgroup793caProps}= useContext(TotalContext) as TotalContextProps;
  const {newtimeline6db17, setnewtimeline6db17}= useContext(TotalContext) as TotalContextProps;
  const {newtimeline6db17Props, setnewtimeline6db17Props}= useContext(TotalContext) as TotalContextProps;
  const {nameedd7d, setnameedd7d}= useContext(TotalContext) as TotalContextProps;
  const {nameedd7dProps, setnameedd7dProps}= useContext(TotalContext) as TotalContextProps;
  const {saved0ff5, setsaved0ff5}= useContext(TotalContext) as TotalContextProps;
  const {saved0ff5Props, setsaved0ff5Props}= useContext(TotalContext) as TotalContextProps;
  const {table5c0fd, settable5c0fd}= useContext(TotalContext) as TotalContextProps;
  const {table5c0fdProps, settable5c0fdProps}= useContext(TotalContext) as TotalContextProps;
  const {secondgroupf9177, setsecondgroupf9177}= useContext(TotalContext) as TotalContextProps;
  const {secondgroupf9177Props, setsecondgroupf9177Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {processingtimeline_v1, setprocessingtimeline_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:processingTimeLine:AFVK:v1',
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "fc40ffe4762649bca6f9a6a4047793ca");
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
    setgroup793caProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("newtimeline")){
        setnewtimeline6db17((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(newtimeline6db17?.isDisabled==null)
      {
        setnewtimeline6db17((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("name")){
        setnameedd7d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(nameedd7d?.isDisabled==null)
      {
        setnameedd7d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("save")){
        setsaved0ff5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(saved0ff5?.isDisabled==null)
      {
        setsaved0ff5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("table")){
        settable5c0fdProps((pre:any)=>({...pre,...table5c0fd,isDisabled:true}));

    }else
    {
      if(table5c0fd?.isDisabled==null)
      {
        settable5c0fdProps((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = group793ca,
        codeStates['setgroup'] = setgroup793ca,
        codeStates['group793ca'] = group793caProps,
        codeStates['setgroup793ca'] = setgroup793caProps,
        codeStates['newtimeline'] = newtimeline6db17,
        codeStates['setnewtimeline'] = setnewtimeline6db17,
        codeStates['newtimeline6db17'] = newtimeline6db17Props,
        codeStates['setnewtimeline6db17'] = setnewtimeline6db17Props,
        codeStates['name'] = nameedd7d,
        codeStates['setname'] = setnameedd7d,
        codeStates['nameedd7d'] = nameedd7dProps,
        codeStates['setnameedd7d'] = setnameedd7dProps,
        codeStates['save'] = saved0ff5,
        codeStates['setsave'] = setsaved0ff5,
        codeStates['saved0ff5'] = saved0ff5Props,
        codeStates['setsaved0ff5'] = setsaved0ff5Props,
        codeStates['table'] = table5c0fd,
        codeStates['settable'] = settable5c0fd,
        codeStates['table5c0fd'] = table5c0fdProps,
        codeStates['settable5c0fd'] = settable5c0fdProps,
        codeStates['secondgroup'] = secondgroupf9177,
        codeStates['setsecondgroup'] = setsecondgroupf9177,
        codeStates['secondgroupf9177'] = secondgroupf9177Props,
        codeStates['setsecondgroupf9177'] = setsecondgroupf9177Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(group793caProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroup793caProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setnewtimeline6db17((pre:any)=>({...pre,isDisabled:null}));
       setnameedd7d((pre:any)=>({...pre,isDisabled:null}));
       setsaved0ff5((pre:any)=>({...pre,isDisabled:null}));
        settable5c0fdProps((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = group793caProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = group793caProps?.isDisabled === true;
      setnewtimeline6db17((pre:any)=>({...pre,isDisabled:disabled}));
      setnameedd7d((pre:any)=>({...pre,isDisabled:disabled}));
      setsaved0ff5((pre:any)=>({...pre,isDisabled:disabled}));
      settable5c0fdProps((pre:any)=>({...pre,isDisabled:disabled}));
},[group793caProps?.isDisabled, group793caProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "fc40ffe4762649bca6f9a6a4047793ca");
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
        codeStates['group'] = group793ca,
        codeStates['setgroup'] = setgroup793ca,
        codeStates['group793ca'] = group793caProps,
        codeStates['setgroup793ca'] = setgroup793caProps,
        codeStates['newtimeline'] = newtimeline6db17,
        codeStates['setnewtimeline'] = setnewtimeline6db17,
        codeStates['newtimeline6db17'] = newtimeline6db17Props,
        codeStates['setnewtimeline6db17'] = setnewtimeline6db17Props,
        codeStates['name'] = nameedd7d,
        codeStates['setname'] = setnameedd7d,
        codeStates['nameedd7d'] = nameedd7dProps,
        codeStates['setnameedd7d'] = setnameedd7dProps,
        codeStates['save'] = saved0ff5,
        codeStates['setsave'] = setsaved0ff5,
        codeStates['saved0ff5'] = saved0ff5Props,
        codeStates['setsaved0ff5'] = setsaved0ff5Props,
        codeStates['table'] = table5c0fd,
        codeStates['settable'] = settable5c0fd,
        codeStates['table5c0fd'] = table5c0fdProps,
        codeStates['settable5c0fd'] = settable5c0fdProps,
        codeStates['secondgroup'] = secondgroupf9177,
        codeStates['setsecondgroup'] = setsecondgroupf9177,
        codeStates['secondgroupf9177'] = secondgroupf9177Props,
        codeStates['setsecondgroupf9177'] = setsecondgroupf9177Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const group793caRef = useRef<any>(null);
  const handleClearSearch = () => {
    group793caRef.current?.setSearchParams();
    group793caRef.current?.handleSearch({});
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
        !Array.isArray(group793ca) &&
        Object.keys(group793ca)?.length > 0
      ) {
        setgroup793ca({})
        setgroup793caProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [group793caProps?.refresh])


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
        gridRow: '1 / 373',
      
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
      className={`flex flex-col overflow-auto rounded-md  ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setprocessingtimeline_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
        }}
    >
        {allowedComponent.includes("table")  &&<Grouptable  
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
        {allowedControls.includes("newtimeline") ?<ProcessingTimeLinenewtimeline   /* 6db17 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("name") ?<TextInputname   /* edd7d */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "save" in ButtonGoRuleData)?ButtonGoRuleData["save"]:true) && 
          allowedControls.includes("save")  ?            <Buttonsave tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupgroup
