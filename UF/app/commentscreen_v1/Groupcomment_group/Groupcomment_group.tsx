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
import Groupdynamicactions  from "../Groupdynamicactions/Groupdynamicactions";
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
import TextAreatextarea  from "./TextAreatextarea";
import CustomWidgetcustomwidget  from "./CustomWidgetcustomwidget";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupcomment_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  "Operational Manager": {
    "allowedControls": [
      "textarea",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "comment_group",
      "dynamicactions"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "textarea",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "comment_group",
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
  const {comment_groupdc9af, setcomment_groupdc9af}= useContext(TotalContext) as TotalContextProps;
  const {comment_groupdc9afProps, setcomment_groupdc9afProps}= useContext(TotalContext) as TotalContextProps;
  const {textarea8373f, settextarea8373f}= useContext(TotalContext) as TotalContextProps;
  const {textarea8373fProps, settextarea8373fProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7b, setdynamicactionsaac7b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7bProps, setdynamicactionsaac7bProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8d825, setcustomwidget8d825}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8d825Props, setcustomwidget8d825Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {commentscreen_v1, setcommentscreen_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:commentScreen:AFVK:v1',
    [user],
    'GroupCommentGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "a7b082d506b84ec1a16207b143fdc9af");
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
    setcomment_groupdc9afProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("textarea")){
        settextarea8373f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(textarea8373f?.isDisabled==null)
      {
        settextarea8373f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dynamicactions")){
        setdynamicactionsaac7b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dynamicactionsaac7b?.isDisabled==null)
      {
        setdynamicactionsaac7b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customwidget")){
        setcustomwidget8d825((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customwidget8d825?.isDisabled==null)
      {
        setcustomwidget8d825((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['comment_group'] = comment_groupdc9af,
        codeStates['setcomment_group'] = setcomment_groupdc9af,
        codeStates['comment_groupdc9af'] = comment_groupdc9afProps,
        codeStates['setcomment_groupdc9af'] = setcomment_groupdc9afProps,
        codeStates['textarea'] = textarea8373f,
        codeStates['settextarea'] = settextarea8373f,
        codeStates['textarea8373f'] = textarea8373fProps,
        codeStates['settextarea8373f'] = settextarea8373fProps,
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
        codeStates['customwidget'] = customwidget8d825,
        codeStates['setcustomwidget'] = setcustomwidget8d825,
        codeStates['customwidget8d825'] = customwidget8d825Props,
        codeStates['setcustomwidget8d825'] = setcustomwidget8d825Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(comment_groupdc9afProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcomment_groupdc9afProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settextarea8373f((pre:any)=>({...pre,isDisabled:null}));
      // setdynamicactionsaac7b((pre:any)=>({...pre,isDisabled:null}));
      // setcustomwidget8d825((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = comment_groupdc9afProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = comment_groupdc9afProps?.isDisabled === true;
      settextarea8373f((pre:any)=>({...pre,isDisabled:disabled}));
      setdynamicactionsaac7b((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomwidget8d825((pre:any)=>({...pre,isDisabled:disabled}));
},[comment_groupdc9afProps?.isDisabled, comment_groupdc9afProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "a7b082d506b84ec1a16207b143fdc9af");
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

  function handleConfirmOnLoad(){
  }

    const handleOnload=()=>{
      // copyFormData for group
      setdynamicactionsaac7b((prev:any) => ({ ...prev, ...comment_groupdc9af }));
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
        codeStates['comment_group'] = comment_groupdc9af,
        codeStates['setcomment_group'] = setcomment_groupdc9af,
        codeStates['comment_groupdc9af'] = comment_groupdc9afProps,
        codeStates['setcomment_groupdc9af'] = setcomment_groupdc9afProps,
        codeStates['textarea'] = textarea8373f,
        codeStates['settextarea'] = settextarea8373f,
        codeStates['textarea8373f'] = textarea8373fProps,
        codeStates['settextarea8373f'] = settextarea8373fProps,
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
        codeStates['customwidget'] = customwidget8d825,
        codeStates['setcustomwidget'] = setcustomwidget8d825,
        codeStates['customwidget8d825'] = customwidget8d825Props,
        codeStates['setcustomwidget8d825'] = setcustomwidget8d825Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const comment_groupdc9afRef = useRef<any>(null);
  const handleClearSearch = () => {
    comment_groupdc9afRef.current?.setSearchParams();
    comment_groupdc9afRef.current?.handleSearch({});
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
        !Array.isArray(comment_groupdc9af) &&
        Object.keys(comment_groupdc9af)?.length > 0
      ) {
        setcomment_groupdc9af({})
        setcomment_groupdc9afProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [comment_groupdc9afProps?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])

  useEffect(() => {      
    handleOnload()
    handleOnChange()
  }, [comment_groupdc9af])

  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 25',
        gridRow: '8 / 71',
      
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
          setcommentscreen_v1((pre:any)=>({...pre,_selectedGroup_:"comment_group"}))
        }}
    >
        {allowedComponent.includes("dynamicactions")  &&<Groupdynamicactions  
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
        {allowedControls.includes("textarea") ?<TextAreatextarea   /* 8373f */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("customwidget") ?<CustomWidgetcustomwidget /* 8d825 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupcomment_group
