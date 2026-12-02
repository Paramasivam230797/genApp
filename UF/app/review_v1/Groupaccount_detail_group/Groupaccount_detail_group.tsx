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
import Textaccount_text  from "./Textaccount_text";
import Textaccount_no  from "./Textaccount_no";
import Textcust_name  from "./Textcust_name";
import Dividerdivider  from "./Dividerdivider";
import Textstate_code  from "./Textstate_code";
import Textvenue_name  from "./Textvenue_name";
import CustomWidgetstatus_checks_customwidget  from "./CustomWidgetstatus_checks_customwidget";
import Textready_for_attorney_review_text  from "./Textready_for_attorney_review_text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupaccount_detail_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_attachment_v1Props, setdfd_attachment_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_activitychecklistitem_v1Props, setdfd_activitychecklistitem_v1Props} = useContext(TotalContext) as TotalContextProps;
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
  "Advocate": {
    "allowedControls": [
      "account_text",
      "account_no",
      "cust_name",
      "divider",
      "state_code",
      "venue_name",
      "status_checks_customwidget",
      "ready_for_attorney_review_text"
    ],
    "allowedGroups": [
      "canvas",
      "review_mani_group",
      "account_detail_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "account_text",
      "account_no",
      "cust_name",
      "divider",
      "state_code",
      "venue_name",
      "status_checks_customwidget",
      "ready_for_attorney_review_text"
    ],
    "allowedGroups": [
      "canvas",
      "review_mani_group",
      "account_detail_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "account_text",
      "account_no",
      "cust_name",
      "divider",
      "state_code",
      "venue_name",
      "status_checks_customwidget",
      "ready_for_attorney_review_text"
    ],
    "allowedGroups": [
      "canvas",
      "review_mani_group",
      "account_detail_group"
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
  const {review_mani_group5c4b1, setreview_mani_group5c4b1}= useContext(TotalContext) as TotalContextProps;
  const {review_mani_group5c4b1Props, setreview_mani_group5c4b1Props}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91d, setaccount_detail_group5d91d}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91dProps, setaccount_detail_group5d91dProps}= useContext(TotalContext) as TotalContextProps;
  const {account_text5b1a1, setaccount_text5b1a1}= useContext(TotalContext) as TotalContextProps;
  const {account_text5b1a1Props, setaccount_text5b1a1Props}= useContext(TotalContext) as TotalContextProps;
  const {account_nodf7f1, setaccount_nodf7f1}= useContext(TotalContext) as TotalContextProps;
  const {account_nodf7f1Props, setaccount_nodf7f1Props}= useContext(TotalContext) as TotalContextProps;
  const {cust_name6acd2, setcust_name6acd2}= useContext(TotalContext) as TotalContextProps;
  const {cust_name6acd2Props, setcust_name6acd2Props}= useContext(TotalContext) as TotalContextProps;
  const {divider42bd0, setdivider42bd0}= useContext(TotalContext) as TotalContextProps;
  const {divider42bd0Props, setdivider42bd0Props}= useContext(TotalContext) as TotalContextProps;
  const {state_code0774d, setstate_code0774d}= useContext(TotalContext) as TotalContextProps;
  const {state_code0774dProps, setstate_code0774dProps}= useContext(TotalContext) as TotalContextProps;
  const {venue_namea8b91, setvenue_namea8b91}= useContext(TotalContext) as TotalContextProps;
  const {venue_namea8b91Props, setvenue_namea8b91Props}= useContext(TotalContext) as TotalContextProps;
  const {status_checks_customwidget645d2, setstatus_checks_customwidget645d2}= useContext(TotalContext) as TotalContextProps;
  const {status_checks_customwidget645d2Props, setstatus_checks_customwidget645d2Props}= useContext(TotalContext) as TotalContextProps;
  const {ready_for_attorney_review_text9b85d, setready_for_attorney_review_text9b85d}= useContext(TotalContext) as TotalContextProps;
  const {ready_for_attorney_review_text9b85dProps, setready_for_attorney_review_text9b85dProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {review_v1, setreview_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:review:AFVK:v1',
    [user],
    'GroupAccountDetailGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "4274c630fdad4fe59f60fb9b03e5d91d");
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
    setaccount_detail_group5d91dProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("account_text")){
        setaccount_text5b1a1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_text5b1a1?.isDisabled==null)
      {
        setaccount_text5b1a1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("account_no")){
        setaccount_nodf7f1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_nodf7f1?.isDisabled==null)
      {
        setaccount_nodf7f1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cust_name")){
        setcust_name6acd2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cust_name6acd2?.isDisabled==null)
      {
        setcust_name6acd2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdivider42bd0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider42bd0?.isDisabled==null)
      {
        setdivider42bd0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("state_code")){
        setstate_code0774d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(state_code0774d?.isDisabled==null)
      {
        setstate_code0774d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("venue_name")){
        setvenue_namea8b91((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(venue_namea8b91?.isDisabled==null)
      {
        setvenue_namea8b91((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("status_checks_customwidget")){
        setstatus_checks_customwidget645d2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(status_checks_customwidget645d2?.isDisabled==null)
      {
        setstatus_checks_customwidget645d2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("ready_for_attorney_review_text")){
        setready_for_attorney_review_text9b85d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(ready_for_attorney_review_text9b85d?.isDisabled==null)
      {
        setready_for_attorney_review_text9b85d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['review_mani_group'] = review_mani_group5c4b1,
        codeStates['setreview_mani_group'] = setreview_mani_group5c4b1,
        codeStates['review_mani_group5c4b1'] = review_mani_group5c4b1Props,
        codeStates['setreview_mani_group5c4b1'] = setreview_mani_group5c4b1Props,
        codeStates['account_detail_group'] = account_detail_group5d91d,
        codeStates['setaccount_detail_group'] = setaccount_detail_group5d91d,
        codeStates['account_detail_group5d91d'] = account_detail_group5d91dProps,
        codeStates['setaccount_detail_group5d91d'] = setaccount_detail_group5d91dProps,
        codeStates['account_text'] = account_text5b1a1,
        codeStates['setaccount_text'] = setaccount_text5b1a1,
        codeStates['account_text5b1a1'] = account_text5b1a1Props,
        codeStates['setaccount_text5b1a1'] = setaccount_text5b1a1Props,
        codeStates['account_no'] = account_nodf7f1,
        codeStates['setaccount_no'] = setaccount_nodf7f1,
        codeStates['account_nodf7f1'] = account_nodf7f1Props,
        codeStates['setaccount_nodf7f1'] = setaccount_nodf7f1Props,
        codeStates['cust_name'] = cust_name6acd2,
        codeStates['setcust_name'] = setcust_name6acd2,
        codeStates['cust_name6acd2'] = cust_name6acd2Props,
        codeStates['setcust_name6acd2'] = setcust_name6acd2Props,
        codeStates['divider'] = divider42bd0,
        codeStates['setdivider'] = setdivider42bd0,
        codeStates['divider42bd0'] = divider42bd0Props,
        codeStates['setdivider42bd0'] = setdivider42bd0Props,
        codeStates['state_code'] = state_code0774d,
        codeStates['setstate_code'] = setstate_code0774d,
        codeStates['state_code0774d'] = state_code0774dProps,
        codeStates['setstate_code0774d'] = setstate_code0774dProps,
        codeStates['venue_name'] = venue_namea8b91,
        codeStates['setvenue_name'] = setvenue_namea8b91,
        codeStates['venue_namea8b91'] = venue_namea8b91Props,
        codeStates['setvenue_namea8b91'] = setvenue_namea8b91Props,
        codeStates['status_checks_customwidget'] = status_checks_customwidget645d2,
        codeStates['setstatus_checks_customwidget'] = setstatus_checks_customwidget645d2,
        codeStates['status_checks_customwidget645d2'] = status_checks_customwidget645d2Props,
        codeStates['setstatus_checks_customwidget645d2'] = setstatus_checks_customwidget645d2Props,
        codeStates['ready_for_attorney_review_text'] = ready_for_attorney_review_text9b85d,
        codeStates['setready_for_attorney_review_text'] = setready_for_attorney_review_text9b85d,
        codeStates['ready_for_attorney_review_text9b85d'] = ready_for_attorney_review_text9b85dProps,
        codeStates['setready_for_attorney_review_text9b85d'] = setready_for_attorney_review_text9b85dProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(account_detail_group5d91dProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setaccount_detail_group5d91dProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setaccount_text5b1a1((pre:any)=>({...pre,isDisabled:null}));
       setaccount_nodf7f1((pre:any)=>({...pre,isDisabled:null}));
       setcust_name6acd2((pre:any)=>({...pre,isDisabled:null}));
       setdivider42bd0((pre:any)=>({...pre,isDisabled:null}));
       setstate_code0774d((pre:any)=>({...pre,isDisabled:null}));
       setvenue_namea8b91((pre:any)=>({...pre,isDisabled:null}));
       setstatus_checks_customwidget645d2((pre:any)=>({...pre,isDisabled:null}));
       setready_for_attorney_review_text9b85d((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = account_detail_group5d91dProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = account_detail_group5d91dProps?.isDisabled === true;
      setaccount_text5b1a1((pre:any)=>({...pre,isDisabled:disabled}));
      setaccount_nodf7f1((pre:any)=>({...pre,isDisabled:disabled}));
      setcust_name6acd2((pre:any)=>({...pre,isDisabled:disabled}));
      setdivider42bd0((pre:any)=>({...pre,isDisabled:disabled}));
      setstate_code0774d((pre:any)=>({...pre,isDisabled:disabled}));
      setvenue_namea8b91((pre:any)=>({...pre,isDisabled:disabled}));
      setstatus_checks_customwidget645d2((pre:any)=>({...pre,isDisabled:disabled}));
      setready_for_attorney_review_text9b85d((pre:any)=>({...pre,isDisabled:disabled}));
},[account_detail_group5d91dProps?.isDisabled, account_detail_group5d91dProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "4274c630fdad4fe59f60fb9b03e5d91d");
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
        codeStates['review_mani_group'] = review_mani_group5c4b1,
        codeStates['setreview_mani_group'] = setreview_mani_group5c4b1,
        codeStates['review_mani_group5c4b1'] = review_mani_group5c4b1Props,
        codeStates['setreview_mani_group5c4b1'] = setreview_mani_group5c4b1Props,
        codeStates['account_detail_group'] = account_detail_group5d91d,
        codeStates['setaccount_detail_group'] = setaccount_detail_group5d91d,
        codeStates['account_detail_group5d91d'] = account_detail_group5d91dProps,
        codeStates['setaccount_detail_group5d91d'] = setaccount_detail_group5d91dProps,
        codeStates['account_text'] = account_text5b1a1,
        codeStates['setaccount_text'] = setaccount_text5b1a1,
        codeStates['account_text5b1a1'] = account_text5b1a1Props,
        codeStates['setaccount_text5b1a1'] = setaccount_text5b1a1Props,
        codeStates['account_no'] = account_nodf7f1,
        codeStates['setaccount_no'] = setaccount_nodf7f1,
        codeStates['account_nodf7f1'] = account_nodf7f1Props,
        codeStates['setaccount_nodf7f1'] = setaccount_nodf7f1Props,
        codeStates['cust_name'] = cust_name6acd2,
        codeStates['setcust_name'] = setcust_name6acd2,
        codeStates['cust_name6acd2'] = cust_name6acd2Props,
        codeStates['setcust_name6acd2'] = setcust_name6acd2Props,
        codeStates['divider'] = divider42bd0,
        codeStates['setdivider'] = setdivider42bd0,
        codeStates['divider42bd0'] = divider42bd0Props,
        codeStates['setdivider42bd0'] = setdivider42bd0Props,
        codeStates['state_code'] = state_code0774d,
        codeStates['setstate_code'] = setstate_code0774d,
        codeStates['state_code0774d'] = state_code0774dProps,
        codeStates['setstate_code0774d'] = setstate_code0774dProps,
        codeStates['venue_name'] = venue_namea8b91,
        codeStates['setvenue_name'] = setvenue_namea8b91,
        codeStates['venue_namea8b91'] = venue_namea8b91Props,
        codeStates['setvenue_namea8b91'] = setvenue_namea8b91Props,
        codeStates['status_checks_customwidget'] = status_checks_customwidget645d2,
        codeStates['setstatus_checks_customwidget'] = setstatus_checks_customwidget645d2,
        codeStates['status_checks_customwidget645d2'] = status_checks_customwidget645d2Props,
        codeStates['setstatus_checks_customwidget645d2'] = setstatus_checks_customwidget645d2Props,
        codeStates['ready_for_attorney_review_text'] = ready_for_attorney_review_text9b85d,
        codeStates['setready_for_attorney_review_text'] = setready_for_attorney_review_text9b85d,
        codeStates['ready_for_attorney_review_text9b85d'] = ready_for_attorney_review_text9b85dProps,
        codeStates['setready_for_attorney_review_text9b85d'] = setready_for_attorney_review_text9b85dProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const account_detail_group5d91dRef = useRef<any>(null);
  const handleClearSearch = () => {
    account_detail_group5d91dRef.current?.setSearchParams();
    account_detail_group5d91dRef.current?.handleSearch({});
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
        !Array.isArray(account_detail_group5d91d) &&
        Object.keys(account_detail_group5d91d)?.length > 0
      ) {
        setaccount_detail_group5d91d({})
        setaccount_detail_group5d91dProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [account_detail_group5d91dProps?.refresh])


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
        gridRow: '3 / 36',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '2px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-2 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setreview_v1((pre:any)=>({...pre,_selectedGroup_:"account_detail_group"}))
        }}
    >
          {allowedControls.includes("account_text") ?<Textaccount_text   /* 5b1a1 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("account_no") ?<Textaccount_no   /* df7f1 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("cust_name") ?<Textcust_name   /* 6acd2 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* 42bd0 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("state_code") ?<Textstate_code   /* 0774d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("venue_name") ?<Textvenue_name   /* a8b91 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("status_checks_customwidget") ?<CustomWidgetstatus_checks_customwidget /* 645d2 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("ready_for_attorney_review_text") ?<Textready_for_attorney_review_text   /* 9b85d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupaccount_detail_group
