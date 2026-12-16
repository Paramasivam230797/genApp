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
import Dividerdivider_top  from "./Dividerdivider_top";
import DocumentUploadPaneldocumentuploadpanel  from "./DocumentUploadPaneldocumentuploadpanel";
import Dividerdivider  from "./Dividerdivider";
import Buttoncancel_btn  from "./Buttoncancel_btn";
import Buttonsubmit_btn  from "./Buttonsubmit_btn";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupfile_upload_main_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  "Advocate": {
    "allowedControls": [
      "divider_top",
      "documentuploadpanel",
      "divider",
      "cancel_btn",
      "submit_btn"
    ],
    "allowedGroups": [
      "canvas",
      "file_upload_main_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "divider_top",
      "documentuploadpanel",
      "divider",
      "cancel_btn",
      "submit_btn"
    ],
    "allowedGroups": [
      "canvas",
      "file_upload_main_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "divider_top",
      "documentuploadpanel",
      "divider",
      "cancel_btn",
      "submit_btn"
    ],
    "allowedGroups": [
      "canvas",
      "file_upload_main_group"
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
  const {file_upload_main_group7f67b, setfile_upload_main_group7f67b}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group7f67bProps, setfile_upload_main_group7f67bProps}= useContext(TotalContext) as TotalContextProps;
  const {divider_top04ea6, setdivider_top04ea6}= useContext(TotalContext) as TotalContextProps;
  const {divider_top04ea6Props, setdivider_top04ea6Props}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpaneldeb05, setdocumentuploadpaneldeb05}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpaneldeb05Props, setdocumentuploadpaneldeb05Props}= useContext(TotalContext) as TotalContextProps;
  const {dividerbfe2d, setdividerbfe2d}= useContext(TotalContext) as TotalContextProps;
  const {dividerbfe2dProps, setdividerbfe2dProps}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn01d0f, setcancel_btn01d0f}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn01d0fProps, setcancel_btn01d0fProps}= useContext(TotalContext) as TotalContextProps;
  const {submit_btn63ec5, setsubmit_btn63ec5}= useContext(TotalContext) as TotalContextProps;
  const {submit_btn63ec5Props, setsubmit_btn63ec5Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {docupload_v1, setdocupload_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:docUpload:AFVK:v1',
    [user],
    'GroupFileUploadMainGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cbad1422ec5b135131c40f9101a7f67b");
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
    setfile_upload_main_group7f67bProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("divider_top")){
        setdivider_top04ea6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider_top04ea6?.isDisabled==null)
      {
        setdivider_top04ea6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("documentuploadpanel")){
        setdocumentuploadpaneldeb05((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(documentuploadpaneldeb05?.isDisabled==null)
      {
        setdocumentuploadpaneldeb05((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdividerbfe2d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dividerbfe2d?.isDisabled==null)
      {
        setdividerbfe2d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cancel_btn")){
        setcancel_btn01d0f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cancel_btn01d0f?.isDisabled==null)
      {
        setcancel_btn01d0f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("submit_btn")){
        setsubmit_btn63ec5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(submit_btn63ec5?.isDisabled==null)
      {
        setsubmit_btn63ec5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['file_upload_main_group'] = file_upload_main_group7f67b,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group7f67b,
        codeStates['file_upload_main_group7f67b'] = file_upload_main_group7f67bProps,
        codeStates['setfile_upload_main_group7f67b'] = setfile_upload_main_group7f67bProps,
        codeStates['divider_top'] = divider_top04ea6,
        codeStates['setdivider_top'] = setdivider_top04ea6,
        codeStates['divider_top04ea6'] = divider_top04ea6Props,
        codeStates['setdivider_top04ea6'] = setdivider_top04ea6Props,
        codeStates['documentuploadpanel'] = documentuploadpaneldeb05,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpaneldeb05,
        codeStates['documentuploadpaneldeb05'] = documentuploadpaneldeb05Props,
        codeStates['setdocumentuploadpaneldeb05'] = setdocumentuploadpaneldeb05Props,
        codeStates['divider'] = dividerbfe2d,
        codeStates['setdivider'] = setdividerbfe2d,
        codeStates['dividerbfe2d'] = dividerbfe2dProps,
        codeStates['setdividerbfe2d'] = setdividerbfe2dProps,
        codeStates['cancel_btn'] = cancel_btn01d0f,
        codeStates['setcancel_btn'] = setcancel_btn01d0f,
        codeStates['cancel_btn01d0f'] = cancel_btn01d0fProps,
        codeStates['setcancel_btn01d0f'] = setcancel_btn01d0fProps,
        codeStates['submit_btn'] = submit_btn63ec5,
        codeStates['setsubmit_btn'] = setsubmit_btn63ec5,
        codeStates['submit_btn63ec5'] = submit_btn63ec5Props,
        codeStates['setsubmit_btn63ec5'] = setsubmit_btn63ec5Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(file_upload_main_group7f67bProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setfile_upload_main_group7f67bProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setdivider_top04ea6((pre:any)=>({...pre,isDisabled:null}));
      // setdocumentuploadpaneldeb05((pre:any)=>({...pre,isDisabled:null}));
      // setdividerbfe2d((pre:any)=>({...pre,isDisabled:null}));
      // setcancel_btn01d0f((pre:any)=>({...pre,isDisabled:null}));
      // setsubmit_btn63ec5((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = file_upload_main_group7f67bProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = file_upload_main_group7f67bProps?.isDisabled === true;
      setdivider_top04ea6((pre:any)=>({...pre,isDisabled:disabled}));
      setdocumentuploadpaneldeb05((pre:any)=>({...pre,isDisabled:disabled}));
      setdividerbfe2d((pre:any)=>({...pre,isDisabled:disabled}));
      setcancel_btn01d0f((pre:any)=>({...pre,isDisabled:disabled}));
      setsubmit_btn63ec5((pre:any)=>({...pre,isDisabled:disabled}));
},[file_upload_main_group7f67bProps?.isDisabled, file_upload_main_group7f67bProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "cbad1422ec5b135131c40f9101a7f67b");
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
        codeStates['file_upload_main_group'] = file_upload_main_group7f67b,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group7f67b,
        codeStates['file_upload_main_group7f67b'] = file_upload_main_group7f67bProps,
        codeStates['setfile_upload_main_group7f67b'] = setfile_upload_main_group7f67bProps,
        codeStates['divider_top'] = divider_top04ea6,
        codeStates['setdivider_top'] = setdivider_top04ea6,
        codeStates['divider_top04ea6'] = divider_top04ea6Props,
        codeStates['setdivider_top04ea6'] = setdivider_top04ea6Props,
        codeStates['documentuploadpanel'] = documentuploadpaneldeb05,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpaneldeb05,
        codeStates['documentuploadpaneldeb05'] = documentuploadpaneldeb05Props,
        codeStates['setdocumentuploadpaneldeb05'] = setdocumentuploadpaneldeb05Props,
        codeStates['divider'] = dividerbfe2d,
        codeStates['setdivider'] = setdividerbfe2d,
        codeStates['dividerbfe2d'] = dividerbfe2dProps,
        codeStates['setdividerbfe2d'] = setdividerbfe2dProps,
        codeStates['cancel_btn'] = cancel_btn01d0f,
        codeStates['setcancel_btn'] = setcancel_btn01d0f,
        codeStates['cancel_btn01d0f'] = cancel_btn01d0fProps,
        codeStates['setcancel_btn01d0f'] = setcancel_btn01d0fProps,
        codeStates['submit_btn'] = submit_btn63ec5,
        codeStates['setsubmit_btn'] = setsubmit_btn63ec5,
        codeStates['submit_btn63ec5'] = submit_btn63ec5Props,
        codeStates['setsubmit_btn63ec5'] = setsubmit_btn63ec5Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const file_upload_main_group7f67bRef = useRef<any>(null);
  const handleClearSearch = () => {
    file_upload_main_group7f67bRef.current?.setSearchParams();
    file_upload_main_group7f67bRef.current?.handleSearch({});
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
        !Array.isArray(file_upload_main_group7f67b) &&
        Object.keys(file_upload_main_group7f67b)?.length > 0
      ) {
        setfile_upload_main_group7f67b({})
        setfile_upload_main_group7f67bProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [file_upload_main_group7f67bProps?.refresh])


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
        gridRow: '1 / 201',
      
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
      className={`flex flex-col overflow-auto rounded-md p-1 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setdocupload_v1((pre:any)=>({...pre,_selectedGroup_:"file_upload_main_group"}))
        }}
    >
        {allowedControls.includes("divider_top") ?<Dividerdivider_top   /* 04ea6 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("documentuploadpanel") ?<DocumentUploadPaneldocumentuploadpanel   /* deb05 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* bfe2d */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "cancel_btn" in ButtonGoRuleData)?ButtonGoRuleData["cancel_btn"]:true) && 
          allowedControls.includes("cancel_btn")  ?            <Buttoncancel_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "submit_btn" in ButtonGoRuleData)?ButtonGoRuleData["submit_btn"]:true) && 
          allowedControls.includes("submit_btn")  ?            <Buttonsubmit_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupfile_upload_main_group
