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
import Texttext  from "./Texttext";
import Textapp_pdf_text  from "./Textapp_pdf_text";
import Textapplication_no  from "./Textapplication_no";
import Textsms_email_text  from "./Textsms_email_text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouphand_back_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Auditor": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Branch Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CASA Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CIF Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Credit Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "FD Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "KYC Officer": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Relationship Manager": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Trade Operation": {
    "allowedControls": [
      "text",
      "app_pdf_text",
      "application_no",
      "sms_email_text"
    ],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "hand_back_group"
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
  const {overall_groupb4628, setoverall_groupb4628}= useContext(TotalContext) as TotalContextProps;
  const {overall_groupb4628Props, setoverall_groupb4628Props}= useContext(TotalContext) as TotalContextProps;
  const {hand_back_group2fa28, sethand_back_group2fa28}= useContext(TotalContext) as TotalContextProps;
  const {hand_back_group2fa28Props, sethand_back_group2fa28Props}= useContext(TotalContext) as TotalContextProps;
  const {text30518, settext30518}= useContext(TotalContext) as TotalContextProps;
  const {text30518Props, settext30518Props}= useContext(TotalContext) as TotalContextProps;
  const {app_pdf_text682da, setapp_pdf_text682da}= useContext(TotalContext) as TotalContextProps;
  const {app_pdf_text682daProps, setapp_pdf_text682daProps}= useContext(TotalContext) as TotalContextProps;
  const {application_nocea3d, setapplication_nocea3d}= useContext(TotalContext) as TotalContextProps;
  const {application_nocea3dProps, setapplication_nocea3dProps}= useContext(TotalContext) as TotalContextProps;
  const {sms_email_textb0195, setsms_email_textb0195}= useContext(TotalContext) as TotalContextProps;
  const {sms_email_textb0195Props, setsms_email_textb0195Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {bghandbackscreen_v1, setbghandbackscreen_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgHandBackScreen:AFVK:v1',
    [user],
    'GroupHandBackGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "772f4825c4f84f0b8276df9a2cd2fa28");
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
    sethand_back_group2fa28Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("text")){
        settext30518((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(text30518?.isDisabled==null)
      {
        settext30518((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("app_pdf_text")){
        setapp_pdf_text682da((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(app_pdf_text682da?.isDisabled==null)
      {
        setapp_pdf_text682da((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("application_no")){
        setapplication_nocea3d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(application_nocea3d?.isDisabled==null)
      {
        setapplication_nocea3d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("sms_email_text")){
        setsms_email_textb0195((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(sms_email_textb0195?.isDisabled==null)
      {
        setsms_email_textb0195((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['overall_group'] = overall_groupb4628,
        codeStates['setoverall_group'] = setoverall_groupb4628,
        codeStates['overall_groupb4628'] = overall_groupb4628Props,
        codeStates['setoverall_groupb4628'] = setoverall_groupb4628Props,
        codeStates['hand_back_group'] = hand_back_group2fa28,
        codeStates['sethand_back_group'] = sethand_back_group2fa28,
        codeStates['hand_back_group2fa28'] = hand_back_group2fa28Props,
        codeStates['sethand_back_group2fa28'] = sethand_back_group2fa28Props,
        codeStates['text'] = text30518,
        codeStates['settext'] = settext30518,
        codeStates['text30518'] = text30518Props,
        codeStates['settext30518'] = settext30518Props,
        codeStates['app_pdf_text'] = app_pdf_text682da,
        codeStates['setapp_pdf_text'] = setapp_pdf_text682da,
        codeStates['app_pdf_text682da'] = app_pdf_text682daProps,
        codeStates['setapp_pdf_text682da'] = setapp_pdf_text682daProps,
        codeStates['application_no'] = application_nocea3d,
        codeStates['setapplication_no'] = setapplication_nocea3d,
        codeStates['application_nocea3d'] = application_nocea3dProps,
        codeStates['setapplication_nocea3d'] = setapplication_nocea3dProps,
        codeStates['sms_email_text'] = sms_email_textb0195,
        codeStates['setsms_email_text'] = setsms_email_textb0195,
        codeStates['sms_email_textb0195'] = sms_email_textb0195Props,
        codeStates['setsms_email_textb0195'] = setsms_email_textb0195Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(hand_back_group2fa28Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    sethand_back_group2fa28Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settext30518((pre:any)=>({...pre,isDisabled:null}));
      // setapp_pdf_text682da((pre:any)=>({...pre,isDisabled:null}));
      // setapplication_nocea3d((pre:any)=>({...pre,isDisabled:null}));
      // setsms_email_textb0195((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = hand_back_group2fa28Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = hand_back_group2fa28Props?.isDisabled === true;
      settext30518((pre:any)=>({...pre,isDisabled:disabled}));
      setapp_pdf_text682da((pre:any)=>({...pre,isDisabled:disabled}));
      setapplication_nocea3d((pre:any)=>({...pre,isDisabled:disabled}));
      setsms_email_textb0195((pre:any)=>({...pre,isDisabled:disabled}));
},[hand_back_group2fa28Props?.isDisabled, hand_back_group2fa28Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "772f4825c4f84f0b8276df9a2cd2fa28");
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
        codeStates['overall_group'] = overall_groupb4628,
        codeStates['setoverall_group'] = setoverall_groupb4628,
        codeStates['overall_groupb4628'] = overall_groupb4628Props,
        codeStates['setoverall_groupb4628'] = setoverall_groupb4628Props,
        codeStates['hand_back_group'] = hand_back_group2fa28,
        codeStates['sethand_back_group'] = sethand_back_group2fa28,
        codeStates['hand_back_group2fa28'] = hand_back_group2fa28Props,
        codeStates['sethand_back_group2fa28'] = sethand_back_group2fa28Props,
        codeStates['text'] = text30518,
        codeStates['settext'] = settext30518,
        codeStates['text30518'] = text30518Props,
        codeStates['settext30518'] = settext30518Props,
        codeStates['app_pdf_text'] = app_pdf_text682da,
        codeStates['setapp_pdf_text'] = setapp_pdf_text682da,
        codeStates['app_pdf_text682da'] = app_pdf_text682daProps,
        codeStates['setapp_pdf_text682da'] = setapp_pdf_text682daProps,
        codeStates['application_no'] = application_nocea3d,
        codeStates['setapplication_no'] = setapplication_nocea3d,
        codeStates['application_nocea3d'] = application_nocea3dProps,
        codeStates['setapplication_nocea3d'] = setapplication_nocea3dProps,
        codeStates['sms_email_text'] = sms_email_textb0195,
        codeStates['setsms_email_text'] = setsms_email_textb0195,
        codeStates['sms_email_textb0195'] = sms_email_textb0195Props,
        codeStates['setsms_email_textb0195'] = setsms_email_textb0195Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const hand_back_group2fa28Ref = useRef<any>(null);
  const handleClearSearch = () => {
    hand_back_group2fa28Ref.current?.setSearchParams();
    hand_back_group2fa28Ref.current?.handleSearch({});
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
        !Array.isArray(hand_back_group2fa28) &&
        Object.keys(hand_back_group2fa28)?.length > 0
      ) {
        sethand_back_group2fa28({})
        sethand_back_group2fa28Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [hand_back_group2fa28Props?.refresh])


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
        gridColumn: '9 / 18',
        gridRow: '33 / 106',
      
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
      className={`flex flex-col overflow-auto rounded-md !rounded-xl !border-2 !border-[#4B5563] ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setbghandbackscreen_v1((pre:any)=>({...pre,_selectedGroup_:"hand_back_group"}))
        }}
    >
          {allowedControls.includes("text") ?<Texttext   /* 30518 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("app_pdf_text") ?<Textapp_pdf_text   /* 682da */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("application_no") ?<Textapplication_no   /* cea3d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("sms_email_text") ?<Textsms_email_text   /* b0195 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Grouphand_back_group
