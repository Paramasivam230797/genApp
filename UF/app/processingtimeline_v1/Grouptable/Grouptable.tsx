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
import Tabletable  from './Tabletable';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouptable = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  let groupIndex:any = 0;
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
      "name",
      "code",
      "date"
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
      "name",
      "code",
      "date"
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
  const {group793caProps, setgroup793caProps}= useContext(TotalContext) as TotalContextProps;
  const {table5c0fd, settable5c0fd}= useContext(TotalContext) as TotalContextProps;
  const {table5c0fdProps, settable5c0fdProps}= useContext(TotalContext) as TotalContextProps;
  const {name4a3e9, setname4a3e9}= useContext(TotalContext) as TotalContextProps;
  const {name4a3e9Props, setname4a3e9Props}= useContext(TotalContext) as TotalContextProps;
  const {code2e798, setcode2e798}= useContext(TotalContext) as TotalContextProps;
  const {code2e798Props, setcode2e798Props}= useContext(TotalContext) as TotalContextProps;
  const {dateb3b1f, setdateb3b1f}= useContext(TotalContext) as TotalContextProps;
  const {dateb3b1fProps, setdateb3b1fProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupTable',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "937fdcf25e324536ab99bd0d7225c0fd");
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
    settable5c0fdProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("name")){
        setname4a3e9((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(name4a3e9?.isDisabled==null)
      {
        setname4a3e9((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("code")){
        setcode2e798((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(code2e798?.isDisabled==null)
      {
        setcode2e798((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("date")){
        setdateb3b1f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dateb3b1f?.isDisabled==null)
      {
        setdateb3b1f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(table5c0fdProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    settable5c0fdProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setname4a3e9((pre:any)=>({...pre,isDisabled:null}));
      // setcode2e798((pre:any)=>({...pre,isDisabled:null}));
      // setdateb3b1f((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = table5c0fdProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = table5c0fdProps?.isDisabled === true;
      setname4a3e9((pre:any)=>({...pre,isDisabled:disabled}));
      setcode2e798((pre:any)=>({...pre,isDisabled:disabled}));
      setdateb3b1f((pre:any)=>({...pre,isDisabled:disabled}));
},[table5c0fdProps?.isDisabled, table5c0fdProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "937fdcf25e324536ab99bd0d7225c0fd");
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
        codeStates['table'] = table5c0fd,
        codeStates['settable'] = settable5c0fd,
        codeStates['table5c0fd'] = table5c0fdProps,
        codeStates['settable5c0fd'] = settable5c0fdProps,
        codeStates['name'] = name4a3e9,
        codeStates['setname'] = setname4a3e9,
        codeStates['name4a3e9'] = name4a3e9Props,
        codeStates['setname4a3e9'] = setname4a3e9Props,
        codeStates['code'] = code2e798,
        codeStates['setcode'] = setcode2e798,
        codeStates['code2e798'] = code2e798Props,
        codeStates['setcode2e798'] = setcode2e798Props,
        codeStates['date'] = dateb3b1f,
        codeStates['setdate'] = setdateb3b1f,
        codeStates['dateb3b1f'] = dateb3b1fProps,
        codeStates['setdateb3b1f'] = setdateb3b1fProps,
        codeStates['secondgroup'] = secondgroupf9177,
        codeStates['setsecondgroup'] = setsecondgroupf9177,
        codeStates['secondgroupf9177'] = secondgroupf9177Props,
        codeStates['setsecondgroupf9177'] = setsecondgroupf9177Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const table5c0fdRef = useRef<any>(null);
  const handleClearSearch = () => {
    table5c0fdRef.current?.setSearchParams();
    table5c0fdRef.current?.handleSearch({});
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
        !Array.isArray(table5c0fd) &&
        Object.keys(table5c0fd)?.length > 0
      ) {
        settable5c0fd({})
        settable5c0fdProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [table5c0fdProps?.refresh])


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
        gridColumn: '2 / 23',
        gridRow: '240 / 340',
      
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
          setprocessingtimeline_v1((pre:any)=>({...pre,_selectedGroup_:"table"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tabletable headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={table5c0fdRef} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Grouptable
