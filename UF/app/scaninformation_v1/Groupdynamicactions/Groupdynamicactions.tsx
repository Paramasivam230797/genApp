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
import Buttonok  from "./Buttonok";
import Buttoncancel  from "./Buttoncancel";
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
  const {dfd_currencycombo_v1Props, setdfd_currencycombo_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "ok",
      "cancel"
    ],
    "allowedGroups": [
      "canvas",
      "retrieval_req_admi006_maingroup",
      "dynamicactions"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "ok",
      "cancel"
    ],
    "allowedGroups": [
      "canvas",
      "retrieval_req_admi006_maingroup",
      "retrievalrequestsubgroup",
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
  const {retrieval_req_admi006_maingroupb3001, setretrieval_req_admi006_maingroupb3001}= useContext(TotalContext) as TotalContextProps;
  const {retrieval_req_admi006_maingroupb3001Props, setretrieval_req_admi006_maingroupb3001Props}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48, setretrievalrequestsubgroup93f48}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48Props, setretrievalrequestsubgroup93f48Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91b, setdynamicactions3e91b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91bProps, setdynamicactions3e91bProps}= useContext(TotalContext) as TotalContextProps;
  const {ok23cf0, setok23cf0}= useContext(TotalContext) as TotalContextProps;
  const {ok23cf0Props, setok23cf0Props}= useContext(TotalContext) as TotalContextProps;
  const {cancel42401, setcancel42401}= useContext(TotalContext) as TotalContextProps;
  const {cancel42401Props, setcancel42401Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {scaninformation_v1, setscaninformation_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:scanInformation:AFVK:v1',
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "6df4cf5437cf4ef0bbb9d57fa8e3e91b");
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
    setdynamicactions3e91bProps((pre:any)=>({...pre,isHaveRule:true}))
      actionRuleHandle(orchestrationData?.data?.rule.nodes,{...decodedTokenObj,session:decodedTokenObj,
});
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("ok")){
        setok23cf0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(ok23cf0?.isDisabled==null)
      {
        setok23cf0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cancel")){
        setcancel42401((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cancel42401?.isDisabled==null)
      {
        setcancel42401((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['retrieval_req_admi006_maingroup'] = retrieval_req_admi006_maingroupb3001,
        codeStates['setretrieval_req_admi006_maingroup'] = setretrieval_req_admi006_maingroupb3001,
        codeStates['retrieval_req_admi006_maingroupb3001'] = retrieval_req_admi006_maingroupb3001Props,
        codeStates['setretrieval_req_admi006_maingroupb3001'] = setretrieval_req_admi006_maingroupb3001Props,
        codeStates['retrievalrequestsubgroup'] = retrievalrequestsubgroup93f48,
        codeStates['setretrievalrequestsubgroup'] = setretrievalrequestsubgroup93f48,
        codeStates['retrievalrequestsubgroup93f48'] = retrievalrequestsubgroup93f48Props,
        codeStates['setretrievalrequestsubgroup93f48'] = setretrievalrequestsubgroup93f48Props,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,
        codeStates['ok'] = ok23cf0,
        codeStates['setok'] = setok23cf0,
        codeStates['ok23cf0'] = ok23cf0Props,
        codeStates['setok23cf0'] = setok23cf0Props,
        codeStates['cancel'] = cancel42401,
        codeStates['setcancel'] = setcancel42401,
        codeStates['cancel42401'] = cancel42401Props,
        codeStates['setcancel42401'] = setcancel42401Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(dynamicactions3e91bProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdynamicactions3e91bProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setok23cf0((pre:any)=>({...pre,isDisabled:null}));
      // setcancel42401((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = dynamicactions3e91bProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = dynamicactions3e91bProps?.isDisabled === true;
      setok23cf0((pre:any)=>({...pre,isDisabled:disabled}));
      setcancel42401((pre:any)=>({...pre,isDisabled:disabled}));
},[dynamicactions3e91bProps?.isDisabled, dynamicactions3e91bProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "6df4cf5437cf4ef0bbb9d57fa8e3e91b");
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
        codeStates['retrieval_req_admi006_maingroup'] = retrieval_req_admi006_maingroupb3001,
        codeStates['setretrieval_req_admi006_maingroup'] = setretrieval_req_admi006_maingroupb3001,
        codeStates['retrieval_req_admi006_maingroupb3001'] = retrieval_req_admi006_maingroupb3001Props,
        codeStates['setretrieval_req_admi006_maingroupb3001'] = setretrieval_req_admi006_maingroupb3001Props,
        codeStates['retrievalrequestsubgroup'] = retrievalrequestsubgroup93f48,
        codeStates['setretrievalrequestsubgroup'] = setretrievalrequestsubgroup93f48,
        codeStates['retrievalrequestsubgroup93f48'] = retrievalrequestsubgroup93f48Props,
        codeStates['setretrievalrequestsubgroup93f48'] = setretrievalrequestsubgroup93f48Props,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,
        codeStates['ok'] = ok23cf0,
        codeStates['setok'] = setok23cf0,
        codeStates['ok23cf0'] = ok23cf0Props,
        codeStates['setok23cf0'] = setok23cf0Props,
        codeStates['cancel'] = cancel42401,
        codeStates['setcancel'] = setcancel42401,
        codeStates['cancel42401'] = cancel42401Props,
        codeStates['setcancel42401'] = setcancel42401Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const dynamicactions3e91bRef = useRef<any>(null);
  const handleClearSearch = () => {
    dynamicactions3e91bRef.current?.setSearchParams();
    dynamicactions3e91bRef.current?.handleSearch({});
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
        setdynamicactions3e91bProps((pre:any)=>({...pre,dynamicActionRule:buttonOrder||{}}))
      }else{
        setButtonGoRuleData({})
        setdynamicactions3e91bProps((pre:any)=>({...pre,dynamicActionRule:{}}))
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
        !Array.isArray(dynamicactions3e91b) &&
        Object.keys(dynamicactions3e91b)?.length > 0
      ) {
        setdynamicactions3e91b({})
        setdynamicactions3e91bProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [dynamicactions3e91bProps?.refresh])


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
        gridColumn: '11 / 25',
        gridRow: '48 / 61',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '6px',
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
          setscaninformation_v1((pre:any)=>({...pre,_selectedGroup_:"dynamicactions"}))
        }}
    >
        {        ((ruleData?.length>0 && "ok" in ButtonGoRuleData)?ButtonGoRuleData["ok"]:true) && 
          allowedControls.includes("ok")  ?            <Buttonok tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "cancel" in ButtonGoRuleData)?ButtonGoRuleData["cancel"]:true) && 
          allowedControls.includes("cancel")  ?            <Buttoncancel tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupdynamicactions
