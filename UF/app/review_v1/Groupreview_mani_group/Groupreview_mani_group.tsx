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
import Groupaccount_detail_group  from "../Groupaccount_detail_group/Groupaccount_detail_group";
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
import CustomWidgetview_customwidget  from "./CustomWidgetview_customwidget";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupreview_mani_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "view_customwidget"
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
      "view_customwidget"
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
      "view_customwidget"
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
  const {view_customwidget59e45, setview_customwidget59e45}= useContext(TotalContext) as TotalContextProps;
  const {view_customwidget59e45Props, setview_customwidget59e45Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupReviewManiGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "8ce043161255474e8f0341136925c4b1");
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
    setreview_mani_group5c4b1Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("account_detail_group")){
        setaccount_detail_group5d91d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(account_detail_group5d91d?.isDisabled==null)
      {
        setaccount_detail_group5d91d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("view_customwidget")){
        setview_customwidget59e45((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(view_customwidget59e45?.isDisabled==null)
      {
        setview_customwidget59e45((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['view_customwidget'] = view_customwidget59e45,
        codeStates['setview_customwidget'] = setview_customwidget59e45,
        codeStates['view_customwidget59e45'] = view_customwidget59e45Props,
        codeStates['setview_customwidget59e45'] = setview_customwidget59e45Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(review_mani_group5c4b1Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setreview_mani_group5c4b1Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setaccount_detail_group5d91d((pre:any)=>({...pre,isDisabled:null}));
       setview_customwidget59e45((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = review_mani_group5c4b1Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = review_mani_group5c4b1Props?.isDisabled === true;
      setaccount_detail_group5d91d((pre:any)=>({...pre,isDisabled:disabled}));
      setview_customwidget59e45((pre:any)=>({...pre,isDisabled:disabled}));
},[review_mani_group5c4b1Props?.isDisabled, review_mani_group5c4b1Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "8ce043161255474e8f0341136925c4b1");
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
        codeStates['view_customwidget'] = view_customwidget59e45,
        codeStates['setview_customwidget'] = setview_customwidget59e45,
        codeStates['view_customwidget59e45'] = view_customwidget59e45Props,
        codeStates['setview_customwidget59e45'] = setview_customwidget59e45Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const review_mani_group5c4b1Ref = useRef<any>(null);
  const handleClearSearch = () => {
    review_mani_group5c4b1Ref.current?.setSearchParams();
    review_mani_group5c4b1Ref.current?.handleSearch({});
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
        !Array.isArray(review_mani_group5c4b1) &&
        Object.keys(review_mani_group5c4b1)?.length > 0
      ) {
        setreview_mani_group5c4b1({})
        setreview_mani_group5c4b1Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [review_mani_group5c4b1Props?.refresh])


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
        gridRow: '1 / 223',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'#edf4f7',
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
          setreview_v1((pre:any)=>({...pre,_selectedGroup_:"review_mani_group"}))
        }}
    >
        {allowedComponent.includes("account_detail_group")  &&<Groupaccount_detail_group  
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
        {allowedControls.includes("view_customwidget") ?<CustomWidgetview_customwidget /* 59e45 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupreview_mani_group
