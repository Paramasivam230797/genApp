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
import Buttoncomment_cancel  from "./Buttoncomment_cancel";
import Buttonsend_to_maker_save  from "./Buttonsend_to_maker_save";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupdynamicactions = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "comment_cancel",
      "send_to_maker_save"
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
      "comment_cancel",
      "send_to_maker_save"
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
  const {dynamicactionsaac7b, setdynamicactionsaac7b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7bProps, setdynamicactionsaac7bProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_cancel47b4b, setcomment_cancel47b4b}= useContext(TotalContext) as TotalContextProps;
  const {comment_cancel47b4bProps, setcomment_cancel47b4bProps}= useContext(TotalContext) as TotalContextProps;
  const {send_to_maker_save0372f, setsend_to_maker_save0372f}= useContext(TotalContext) as TotalContextProps;
  const {send_to_maker_save0372fProps, setsend_to_maker_save0372fProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupDynamicactions',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "807d0d45582442769445a203541aac7b");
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
    setdynamicactionsaac7bProps((pre:any)=>({...pre,isHaveRule:true}))
      actionRuleHandle(orchestrationData?.data?.rule.nodes,{...decodedTokenObj,session:decodedTokenObj,
});
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("comment_cancel")){
        setcomment_cancel47b4b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(comment_cancel47b4b?.isDisabled==null)
      {
        setcomment_cancel47b4b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("send_to_maker_save")){
        setsend_to_maker_save0372f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(send_to_maker_save0372f?.isDisabled==null)
      {
        setsend_to_maker_save0372f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['comment_group'] = comment_groupdc9af,
        codeStates['setcomment_group'] = setcomment_groupdc9af,
        codeStates['comment_groupdc9af'] = comment_groupdc9afProps,
        codeStates['setcomment_groupdc9af'] = setcomment_groupdc9afProps,
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
        codeStates['comment_cancel'] = comment_cancel47b4b,
        codeStates['setcomment_cancel'] = setcomment_cancel47b4b,
        codeStates['comment_cancel47b4b'] = comment_cancel47b4bProps,
        codeStates['setcomment_cancel47b4b'] = setcomment_cancel47b4bProps,
        codeStates['send_to_maker_save'] = send_to_maker_save0372f,
        codeStates['setsend_to_maker_save'] = setsend_to_maker_save0372f,
        codeStates['send_to_maker_save0372f'] = send_to_maker_save0372fProps,
        codeStates['setsend_to_maker_save0372f'] = setsend_to_maker_save0372fProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(dynamicactionsaac7bProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdynamicactionsaac7bProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcomment_cancel47b4b((pre:any)=>({...pre,isDisabled:null}));
      // setsend_to_maker_save0372f((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = dynamicactionsaac7bProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = dynamicactionsaac7bProps?.isDisabled === true;
      setcomment_cancel47b4b((pre:any)=>({...pre,isDisabled:disabled}));
      setsend_to_maker_save0372f((pre:any)=>({...pre,isDisabled:disabled}));
},[dynamicactionsaac7bProps?.isDisabled, dynamicactionsaac7bProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "807d0d45582442769445a203541aac7b");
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
        codeStates['comment_group'] = comment_groupdc9af,
        codeStates['setcomment_group'] = setcomment_groupdc9af,
        codeStates['comment_groupdc9af'] = comment_groupdc9afProps,
        codeStates['setcomment_groupdc9af'] = setcomment_groupdc9afProps,
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
        codeStates['comment_cancel'] = comment_cancel47b4b,
        codeStates['setcomment_cancel'] = setcomment_cancel47b4b,
        codeStates['comment_cancel47b4b'] = comment_cancel47b4bProps,
        codeStates['setcomment_cancel47b4b'] = setcomment_cancel47b4bProps,
        codeStates['send_to_maker_save'] = send_to_maker_save0372f,
        codeStates['setsend_to_maker_save'] = setsend_to_maker_save0372f,
        codeStates['send_to_maker_save0372f'] = send_to_maker_save0372fProps,
        codeStates['setsend_to_maker_save0372f'] = setsend_to_maker_save0372fProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const dynamicactionsaac7bRef = useRef<any>(null);
  const handleClearSearch = () => {
    dynamicactionsaac7bRef.current?.setSearchParams();
    dynamicactionsaac7bRef.current?.handleSearch({});
  };

      async function actionRuleHandle(ruleData:any,data:any){
    if(ruleData?.length > 0){
      let result = await evaluateDecisionForDynamicActions(ruleData,data)
      let buttonOrder:any={}
      if(Array.isArray(result)&&result?.length)
      {
        result?.map((item: any) => {
          if ('order' in item) {
            buttonOrder = { ...buttonOrder, [item?.show]: item?.order }
          } else {
            buttonOrder = {
              ...buttonOrder,
              [item?.show]: { start: item?.start, end: item?.end || 4 }
            }
          }
        })
      }
      if(Object.keys(buttonOrder)?.length)
      {
        setButtonGoRuleData(buttonOrder)
        setdynamicactionsaac7bProps((pre:any)=>({...pre,dynamicActionRule:buttonOrder||{}}))
      }else{
        setButtonGoRuleData({})
        setdynamicactionsaac7bProps((pre:any)=>({...pre,dynamicActionRule:{}}))
      }


    }
  }
  useEffect(() => {
    securityCheckPromiseRef.current = securityCheck()
  }, [token])

  useEffect(() => {
       actionRuleHandle(ruleData,{...decodedTokenObj,session:decodedTokenObj,});
    if (!handleOnloadCalledRef.current) {
      handleOnloadCalledRef.current = true;
      (async () => {
        await securityCheckPromiseRef.current
        handleOnload()
      })()
    }
    if (prevRefreshRef.current) {
      if (
        !Array.isArray(dynamicactionsaac7b) &&
        Object.keys(dynamicactionsaac7b)?.length > 0
      ) {
        setdynamicactionsaac7b({})
        setdynamicactionsaac7bProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [dynamicactionsaac7bProps?.refresh])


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
        gridColumn: '6 / 25',
        gridRow: '44 / 55',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '12px',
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
          setcommentscreen_v1((pre:any)=>({...pre,_selectedGroup_:"dynamicactions"}))
        }}
    >
        {        ((ruleData?.length>0 && "comment_cancel" in ButtonGoRuleData)?ButtonGoRuleData["comment_cancel"]:true) && 
          allowedControls.includes("comment_cancel")  ?            <Buttoncomment_cancel tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "send_to_maker_save" in ButtonGoRuleData)?ButtonGoRuleData["send_to_maker_save"]:true) && 
          allowedControls.includes("send_to_maker_save")  ?            <Buttonsend_to_maker_save tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupdynamicactions
