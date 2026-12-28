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
import TextInputtextinput  from "./TextInputtextinput";
import TextInputtextinput1  from "./TextInputtextinput1";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupsecondgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "textinput",
      "textinput1"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "secondgroup"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "TGW2": {
    "allowedControls": [
      "textinput",
      "textinput1"
    ],
    "allowedGroups": [
      "canvas",
      "group",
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
  const {groupe1869, setgroupe1869}= useContext(TotalContext) as TotalContextProps;
  const {groupe1869Props, setgroupe1869Props}= useContext(TotalContext) as TotalContextProps;
  const {secondgroup694a4, setsecondgroup694a4}= useContext(TotalContext) as TotalContextProps;
  const {secondgroup694a4Props, setsecondgroup694a4Props}= useContext(TotalContext) as TotalContextProps;
  const {textinput94d8e, settextinput94d8e}= useContext(TotalContext) as TotalContextProps;
  const {textinput94d8eProps, settextinput94d8eProps}= useContext(TotalContext) as TotalContextProps;
  const {textinput1ed6fb, settextinput1ed6fb}= useContext(TotalContext) as TotalContextProps;
  const {textinput1ed6fbProps, settextinput1ed6fbProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {mobilenumberinput_v1, setmobilenumberinput_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:MobileNumberInput:AFVK:v1',
    [user],
    'GroupSecondgroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "781390c21f764473b75b93df667694a4");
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
    setsecondgroup694a4Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("textinput")){
        settextinput94d8e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(textinput94d8e?.isDisabled==null)
      {
        settextinput94d8e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("textinput1")){
        settextinput1ed6fb((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(textinput1ed6fb?.isDisabled==null)
      {
        settextinput1ed6fb((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = groupe1869,
        codeStates['setgroup'] = setgroupe1869,
        codeStates['groupe1869'] = groupe1869Props,
        codeStates['setgroupe1869'] = setgroupe1869Props,
        codeStates['secondgroup'] = secondgroup694a4,
        codeStates['setsecondgroup'] = setsecondgroup694a4,
        codeStates['secondgroup694a4'] = secondgroup694a4Props,
        codeStates['setsecondgroup694a4'] = setsecondgroup694a4Props,
        codeStates['textinput'] = textinput94d8e,
        codeStates['settextinput'] = settextinput94d8e,
        codeStates['textinput94d8e'] = textinput94d8eProps,
        codeStates['settextinput94d8e'] = settextinput94d8eProps,
        codeStates['textinput1'] = textinput1ed6fb,
        codeStates['settextinput1'] = settextinput1ed6fb,
        codeStates['textinput1ed6fb'] = textinput1ed6fbProps,
        codeStates['settextinput1ed6fb'] = settextinput1ed6fbProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(secondgroup694a4Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setsecondgroup694a4Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settextinput94d8e((pre:any)=>({...pre,isDisabled:null}));
      // settextinput1ed6fb((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = secondgroup694a4Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = secondgroup694a4Props?.isDisabled === true;
      settextinput94d8e((pre:any)=>({...pre,isDisabled:disabled}));
      settextinput1ed6fb((pre:any)=>({...pre,isDisabled:disabled}));
},[secondgroup694a4Props?.isDisabled, secondgroup694a4Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "781390c21f764473b75b93df667694a4");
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
        codeStates['group'] = groupe1869,
        codeStates['setgroup'] = setgroupe1869,
        codeStates['groupe1869'] = groupe1869Props,
        codeStates['setgroupe1869'] = setgroupe1869Props,
        codeStates['secondgroup'] = secondgroup694a4,
        codeStates['setsecondgroup'] = setsecondgroup694a4,
        codeStates['secondgroup694a4'] = secondgroup694a4Props,
        codeStates['setsecondgroup694a4'] = setsecondgroup694a4Props,
        codeStates['textinput'] = textinput94d8e,
        codeStates['settextinput'] = settextinput94d8e,
        codeStates['textinput94d8e'] = textinput94d8eProps,
        codeStates['settextinput94d8e'] = settextinput94d8eProps,
        codeStates['textinput1'] = textinput1ed6fb,
        codeStates['settextinput1'] = settextinput1ed6fb,
        codeStates['textinput1ed6fb'] = textinput1ed6fbProps,
        codeStates['settextinput1ed6fb'] = settextinput1ed6fbProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const secondgroup694a4Ref = useRef<any>(null);
  const handleClearSearch = () => {
    secondgroup694a4Ref.current?.setSearchParams();
    secondgroup694a4Ref.current?.handleSearch({});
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
        !Array.isArray(secondgroup694a4) &&
        Object.keys(secondgroup694a4)?.length > 0
      ) {
        setsecondgroup694a4({})
        setsecondgroup694a4Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [secondgroup694a4Props?.refresh])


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
        gridColumn: '2 / 24',
        gridRow: '206 / 322',
      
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
          setmobilenumberinput_v1((pre:any)=>({...pre,_selectedGroup_:"secondgroup"}))
        }}
    >
        {allowedControls.includes("textinput") ?<TextInputtextinput   /* 94d8e */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("textinput1") ?<TextInputtextinput1   /* ed6fb */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupsecondgroup
