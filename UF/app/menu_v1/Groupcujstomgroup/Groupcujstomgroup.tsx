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
import CustomWidgetcustomwidget  from "./CustomWidgetcustomwidget";
import Buttoncustombutton  from "./Buttoncustombutton";
import RadioButtoncustomradiobutton  from "./RadioButtoncustomradiobutton";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupcujstomgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_hierarchytable_dfd_v1Props, setdfd_hierarchytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "customwidget",
      "custombutton",
      "customradiobutton"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "mytable",
      "cujstomgroup",
      "hierarchytable"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "TGW2": {
    "allowedControls": [
      "customwidget",
      "custombutton",
      "customradiobutton"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "mytable",
      "cujstomgroup",
      "hierarchytable"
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
  const {groupb437a, setgroupb437a}= useContext(TotalContext) as TotalContextProps;
  const {groupb437aProps, setgroupb437aProps}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905, setmytable51905}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905Props, setmytable51905Props}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73, setcujstomgroup76a73}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73Props, setcujstomgroup76a73Props}= useContext(TotalContext) as TotalContextProps;
  const {customwidget42e8e, setcustomwidget42e8e}= useContext(TotalContext) as TotalContextProps;
  const {customwidget42e8eProps, setcustomwidget42e8eProps}= useContext(TotalContext) as TotalContextProps;
  const {custombuttonebe16, setcustombuttonebe16}= useContext(TotalContext) as TotalContextProps;
  const {custombuttonebe16Props, setcustombuttonebe16Props}= useContext(TotalContext) as TotalContextProps;
  const {customradiobutton97209, setcustomradiobutton97209}= useContext(TotalContext) as TotalContextProps;
  const {customradiobutton97209Props, setcustomradiobutton97209Props}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67e, sethierarchytable3b67e}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67eProps, sethierarchytable3b67eProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {advancesearch_v1, setadvancesearch_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:advanceSearch:AFVK:v1',
    [user],
    'GroupCujstomgroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c42a24d93d3f416599262eee0f976a73");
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
    setcujstomgroup76a73Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("customwidget")){
        setcustomwidget42e8e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customwidget42e8e?.isDisabled==null)
      {
        setcustomwidget42e8e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("custombutton")){
        setcustombuttonebe16((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(custombuttonebe16?.isDisabled==null)
      {
        setcustombuttonebe16((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customradiobutton")){
        setcustomradiobutton97209((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customradiobutton97209?.isDisabled==null)
      {
        setcustomradiobutton97209((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = groupb437a,
        codeStates['setgroup'] = setgroupb437a,
        codeStates['groupb437a'] = groupb437aProps,
        codeStates['setgroupb437a'] = setgroupb437aProps,
        codeStates['mytable'] = mytable51905,
        codeStates['setmytable'] = setmytable51905,
        codeStates['mytable51905'] = mytable51905Props,
        codeStates['setmytable51905'] = setmytable51905Props,
        codeStates['cujstomgroup'] = cujstomgroup76a73,
        codeStates['setcujstomgroup'] = setcujstomgroup76a73,
        codeStates['cujstomgroup76a73'] = cujstomgroup76a73Props,
        codeStates['setcujstomgroup76a73'] = setcujstomgroup76a73Props,
        codeStates['customwidget'] = customwidget42e8e,
        codeStates['setcustomwidget'] = setcustomwidget42e8e,
        codeStates['customwidget42e8e'] = customwidget42e8eProps,
        codeStates['setcustomwidget42e8e'] = setcustomwidget42e8eProps,
        codeStates['custombutton'] = custombuttonebe16,
        codeStates['setcustombutton'] = setcustombuttonebe16,
        codeStates['custombuttonebe16'] = custombuttonebe16Props,
        codeStates['setcustombuttonebe16'] = setcustombuttonebe16Props,
        codeStates['customradiobutton'] = customradiobutton97209,
        codeStates['setcustomradiobutton'] = setcustomradiobutton97209,
        codeStates['customradiobutton97209'] = customradiobutton97209Props,
        codeStates['setcustomradiobutton97209'] = setcustomradiobutton97209Props,
        codeStates['hierarchytable'] = hierarchytable3b67e,
        codeStates['sethierarchytable'] = sethierarchytable3b67e,
        codeStates['hierarchytable3b67e'] = hierarchytable3b67eProps,
        codeStates['sethierarchytable3b67e'] = sethierarchytable3b67eProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(cujstomgroup76a73Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcujstomgroup76a73Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcustomwidget42e8e((pre:any)=>({...pre,isDisabled:null}));
      // setcustombuttonebe16((pre:any)=>({...pre,isDisabled:null}));
      // setcustomradiobutton97209((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = cujstomgroup76a73Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = cujstomgroup76a73Props?.isDisabled === true;
      setcustomwidget42e8e((pre:any)=>({...pre,isDisabled:disabled}));
      setcustombuttonebe16((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomradiobutton97209((pre:any)=>({...pre,isDisabled:disabled}));
},[cujstomgroup76a73Props?.isDisabled, cujstomgroup76a73Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c42a24d93d3f416599262eee0f976a73");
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
        codeStates['group'] = groupb437a,
        codeStates['setgroup'] = setgroupb437a,
        codeStates['groupb437a'] = groupb437aProps,
        codeStates['setgroupb437a'] = setgroupb437aProps,
        codeStates['mytable'] = mytable51905,
        codeStates['setmytable'] = setmytable51905,
        codeStates['mytable51905'] = mytable51905Props,
        codeStates['setmytable51905'] = setmytable51905Props,
        codeStates['cujstomgroup'] = cujstomgroup76a73,
        codeStates['setcujstomgroup'] = setcujstomgroup76a73,
        codeStates['cujstomgroup76a73'] = cujstomgroup76a73Props,
        codeStates['setcujstomgroup76a73'] = setcujstomgroup76a73Props,
        codeStates['customwidget'] = customwidget42e8e,
        codeStates['setcustomwidget'] = setcustomwidget42e8e,
        codeStates['customwidget42e8e'] = customwidget42e8eProps,
        codeStates['setcustomwidget42e8e'] = setcustomwidget42e8eProps,
        codeStates['custombutton'] = custombuttonebe16,
        codeStates['setcustombutton'] = setcustombuttonebe16,
        codeStates['custombuttonebe16'] = custombuttonebe16Props,
        codeStates['setcustombuttonebe16'] = setcustombuttonebe16Props,
        codeStates['customradiobutton'] = customradiobutton97209,
        codeStates['setcustomradiobutton'] = setcustomradiobutton97209,
        codeStates['customradiobutton97209'] = customradiobutton97209Props,
        codeStates['setcustomradiobutton97209'] = setcustomradiobutton97209Props,
        codeStates['hierarchytable'] = hierarchytable3b67e,
        codeStates['sethierarchytable'] = sethierarchytable3b67e,
        codeStates['hierarchytable3b67e'] = hierarchytable3b67eProps,
        codeStates['sethierarchytable3b67e'] = sethierarchytable3b67eProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const cujstomgroup76a73Ref = useRef<any>(null);
  const handleClearSearch = () => {
    cujstomgroup76a73Ref.current?.setSearchParams();
    cujstomgroup76a73Ref.current?.handleSearch({});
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
        !Array.isArray(cujstomgroup76a73) &&
        Object.keys(cujstomgroup76a73)?.length > 0
      ) {
        setcujstomgroup76a73({})
        setcujstomgroup76a73Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [cujstomgroup76a73Props?.refresh])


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
        gridRow: '232 / 361',
      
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
          setadvancesearch_v1((pre:any)=>({...pre,_selectedGroup_:"cujstomgroup"}))
        }}
    >
        {allowedControls.includes("customwidget") ?<CustomWidgetcustomwidget /* 42e8e */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "custombutton" in ButtonGoRuleData)?ButtonGoRuleData["custombutton"]:true) && 
          allowedControls.includes("custombutton")  ?            <Buttoncustombutton tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("customradiobutton")?<RadioButtoncustomradiobutton  /* 97209 */ lockedData={lockedData} setLockedData={setLockedData}  checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}  />: <div></div>}
    </div>
 )
}

export default Groupcujstomgroup
