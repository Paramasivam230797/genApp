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
import Buttonexport_btn  from "./Buttonexport_btn";
import Buttonupload_files_btn  from "./Buttonupload_files_btn";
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
  const {dfd_dashboardlist_v1Props, setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_countycodecombo_v1Props, setdfd_countycodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_filescombo_v1Props, setdfd_filescombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_originalbalancecombo_v1Props, setdfd_originalbalancecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_venuenamecombo_v1Props, setdfd_venuenamecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_accounttotalcount_v1Props, setdfd_accounttotalcount_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "export_btn",
      "upload_files_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "export_btn",
      "upload_files_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "export_btn",
      "upload_files_btn"
    ],
    "allowedGroups": [
      "canvas",
      "oald_group",
      "oald_card_group",
      "dynamicactions",
      "main_group",
      "leap_transaction_list"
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
  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {export_btn82047, setexport_btn82047}= useContext(TotalContext) as TotalContextProps;
  const {export_btn82047Props, setexport_btn82047Props}= useContext(TotalContext) as TotalContextProps;
  const {upload_files_btn02faf, setupload_files_btn02faf}= useContext(TotalContext) as TotalContextProps;
  const {upload_files_btn02fafProps, setupload_files_btn02fafProps}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {dashboard_v1, setdashboard_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1',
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "1c04385bba374d6ba9b3563ab7f942d2");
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
    setdynamicactions942d2Props((pre:any)=>({...pre,isHaveRule:true}))
      actionRuleHandle(orchestrationData?.data?.rule.nodes,{...decodedTokenObj,session:decodedTokenObj,
});
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("export_btn")){
        setexport_btn82047((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(export_btn82047?.isDisabled==null)
      {
        setexport_btn82047((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("upload_files_btn")){
        setupload_files_btn02faf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(upload_files_btn02faf?.isDisabled==null)
      {
        setupload_files_btn02faf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['oald_group'] = oald_groupa89e9,
        codeStates['setoald_group'] = setoald_groupa89e9,
        codeStates['oald_groupa89e9'] = oald_groupa89e9Props,
        codeStates['setoald_groupa89e9'] = setoald_groupa89e9Props,
        codeStates['oald_card_group'] = oald_card_groupbf18c,
        codeStates['setoald_card_group'] = setoald_card_groupbf18c,
        codeStates['oald_card_groupbf18c'] = oald_card_groupbf18cProps,
        codeStates['setoald_card_groupbf18c'] = setoald_card_groupbf18cProps,
        codeStates['dynamicactions'] = dynamicactions942d2,
        codeStates['setdynamicactions'] = setdynamicactions942d2,
        codeStates['dynamicactions942d2'] = dynamicactions942d2Props,
        codeStates['setdynamicactions942d2'] = setdynamicactions942d2Props,
        codeStates['export_btn'] = export_btn82047,
        codeStates['setexport_btn'] = setexport_btn82047,
        codeStates['export_btn82047'] = export_btn82047Props,
        codeStates['setexport_btn82047'] = setexport_btn82047Props,
        codeStates['upload_files_btn'] = upload_files_btn02faf,
        codeStates['setupload_files_btn'] = setupload_files_btn02faf,
        codeStates['upload_files_btn02faf'] = upload_files_btn02fafProps,
        codeStates['setupload_files_btn02faf'] = setupload_files_btn02fafProps,
        codeStates['main_group'] = main_groupa2429,
        codeStates['setmain_group'] = setmain_groupa2429,
        codeStates['main_groupa2429'] = main_groupa2429Props,
        codeStates['setmain_groupa2429'] = setmain_groupa2429Props,
        codeStates['leap_transaction_list'] = leap_transaction_list678d4,
        codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
        codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
        codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(dynamicactions942d2Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdynamicactions942d2Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setexport_btn82047((pre:any)=>({...pre,isDisabled:null}));
      // setupload_files_btn02faf((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = dynamicactions942d2Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = dynamicactions942d2Props?.isDisabled === true;
      setexport_btn82047((pre:any)=>({...pre,isDisabled:disabled}));
      setupload_files_btn02faf((pre:any)=>({...pre,isDisabled:disabled}));
},[dynamicactions942d2Props?.isDisabled, dynamicactions942d2Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "1c04385bba374d6ba9b3563ab7f942d2");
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
        codeStates['oald_group'] = oald_groupa89e9,
        codeStates['setoald_group'] = setoald_groupa89e9,
        codeStates['oald_groupa89e9'] = oald_groupa89e9Props,
        codeStates['setoald_groupa89e9'] = setoald_groupa89e9Props,
        codeStates['oald_card_group'] = oald_card_groupbf18c,
        codeStates['setoald_card_group'] = setoald_card_groupbf18c,
        codeStates['oald_card_groupbf18c'] = oald_card_groupbf18cProps,
        codeStates['setoald_card_groupbf18c'] = setoald_card_groupbf18cProps,
        codeStates['dynamicactions'] = dynamicactions942d2,
        codeStates['setdynamicactions'] = setdynamicactions942d2,
        codeStates['dynamicactions942d2'] = dynamicactions942d2Props,
        codeStates['setdynamicactions942d2'] = setdynamicactions942d2Props,
        codeStates['export_btn'] = export_btn82047,
        codeStates['setexport_btn'] = setexport_btn82047,
        codeStates['export_btn82047'] = export_btn82047Props,
        codeStates['setexport_btn82047'] = setexport_btn82047Props,
        codeStates['upload_files_btn'] = upload_files_btn02faf,
        codeStates['setupload_files_btn'] = setupload_files_btn02faf,
        codeStates['upload_files_btn02faf'] = upload_files_btn02fafProps,
        codeStates['setupload_files_btn02faf'] = setupload_files_btn02fafProps,
        codeStates['main_group'] = main_groupa2429,
        codeStates['setmain_group'] = setmain_groupa2429,
        codeStates['main_groupa2429'] = main_groupa2429Props,
        codeStates['setmain_groupa2429'] = setmain_groupa2429Props,
        codeStates['leap_transaction_list'] = leap_transaction_list678d4,
        codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
        codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
        codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const dynamicactions942d2Ref = useRef<any>(null);
  const handleClearSearch = () => {
    dynamicactions942d2Ref.current?.setSearchParams();
    dynamicactions942d2Ref.current?.handleSearch({});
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
        setdynamicactions942d2Props((pre:any)=>({...pre,dynamicActionRule:buttonOrder||{}}))
      }else{
        setButtonGoRuleData({})
        setdynamicactions942d2Props((pre:any)=>({...pre,dynamicActionRule:{}}))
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
        !Array.isArray(dynamicactions942d2) &&
        Object.keys(dynamicactions942d2)?.length > 0
      ) {
        setdynamicactions942d2({})
        setdynamicactions942d2Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [dynamicactions942d2Props?.refresh])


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
        gridColumn: '13 / 25',
        gridRow: '5 / 17',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '5px',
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
          setdashboard_v1((pre:any)=>({...pre,_selectedGroup_:"dynamicactions"}))
        }}
    >
        {        ((ruleData?.length>0 && "export_btn" in ButtonGoRuleData)?ButtonGoRuleData["export_btn"]:true) && 
          allowedControls.includes("export_btn")  ?            <Buttonexport_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "upload_files_btn" in ButtonGoRuleData)?ButtonGoRuleData["upload_files_btn"]:true) && 
          allowedControls.includes("upload_files_btn")  ?            <Buttonupload_files_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupdynamicactions
