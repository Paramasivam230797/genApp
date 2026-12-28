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
import Dropdowncurrency  from "./Dropdowncurrency";
import TextInputcontrol_amount_vale  from "./TextInputcontrol_amount_vale";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupretrievalrequestsubgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "currency",
      "control_amount_vale"
    ],
    "allowedGroups": [
      "canvas",
      "retrieval_req_admi006_maingroup",
      "dynamicactions"
    ],
    "blockedControls": [],
    "readOnlyControls": [
      "control_amount_vale"
    ]
  },
  "Operational Officer": {
    "allowedControls": [
      "currency",
      "control_amount_vale"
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
  const {currencyd650f, setcurrencyd650f}= useContext(TotalContext) as TotalContextProps;
  const {currencyd650fProps, setcurrencyd650fProps}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_vale28be5, setcontrol_amount_vale28be5}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_vale28be5Props, setcontrol_amount_vale28be5Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91b, setdynamicactions3e91b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91bProps, setdynamicactions3e91bProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupRetrievalrequestsubgroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "93c575730e1c2c846a91292360c93f48");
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
    setretrievalrequestsubgroup93f48Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("currency")){
        setcurrencyd650f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(currencyd650f?.isDisabled==null)
      {
        setcurrencyd650f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("control_amount_vale")){
        setcontrol_amount_vale28be5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(control_amount_vale28be5?.isDisabled==null)
      {
        setcontrol_amount_vale28be5((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['currency'] = currencyd650f,
        codeStates['setcurrency'] = setcurrencyd650f,
        codeStates['currencyd650f'] = currencyd650fProps,
        codeStates['setcurrencyd650f'] = setcurrencyd650fProps,
        codeStates['control_amount_vale'] = control_amount_vale28be5,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_vale28be5,
        codeStates['control_amount_vale28be5'] = control_amount_vale28be5Props,
        codeStates['setcontrol_amount_vale28be5'] = setcontrol_amount_vale28be5Props,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(retrievalrequestsubgroup93f48Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setretrievalrequestsubgroup93f48Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcurrencyd650f((pre:any)=>({...pre,isDisabled:null}));
      // setcontrol_amount_vale28be5((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = retrievalrequestsubgroup93f48Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = retrievalrequestsubgroup93f48Props?.isDisabled === true;
      setcurrencyd650f((pre:any)=>({...pre,isDisabled:disabled}));
      setcontrol_amount_vale28be5((pre:any)=>({...pre,isDisabled:disabled}));
},[retrievalrequestsubgroup93f48Props?.isDisabled, retrievalrequestsubgroup93f48Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "93c575730e1c2c846a91292360c93f48");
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
        codeStates['currency'] = currencyd650f,
        codeStates['setcurrency'] = setcurrencyd650f,
        codeStates['currencyd650f'] = currencyd650fProps,
        codeStates['setcurrencyd650f'] = setcurrencyd650fProps,
        codeStates['control_amount_vale'] = control_amount_vale28be5,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_vale28be5,
        codeStates['control_amount_vale28be5'] = control_amount_vale28be5Props,
        codeStates['setcontrol_amount_vale28be5'] = setcontrol_amount_vale28be5Props,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const retrievalrequestsubgroup93f48Ref = useRef<any>(null);
  const handleClearSearch = () => {
    retrievalrequestsubgroup93f48Ref.current?.setSearchParams();
    retrievalrequestsubgroup93f48Ref.current?.handleSearch({});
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
        !Array.isArray(retrievalrequestsubgroup93f48) &&
        Object.keys(retrievalrequestsubgroup93f48)?.length > 0
      ) {
        setretrievalrequestsubgroup93f48({})
        setretrievalrequestsubgroup93f48Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [retrievalrequestsubgroup93f48Props?.refresh])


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
        gridRow: '3 / 48',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'#f4f5fa',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-3 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setscaninformation_v1((pre:any)=>({...pre,_selectedGroup_:"retrievalrequestsubgroup"}))
        }}
    >
        {allowedControls.includes("currency") ?<Dropdowncurrency   /* d650f */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("control_amount_vale") ?<TextInputcontrol_amount_vale   /* 28be5 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupretrievalrequestsubgroup
