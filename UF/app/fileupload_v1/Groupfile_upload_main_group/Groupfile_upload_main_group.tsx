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
import Documentuploaderdocumentuploader  from "./Documentuploaderdocumentuploader";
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
      "documentuploader",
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
      "documentuploader",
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
      "documentuploader",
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
  const {file_upload_main_group69914, setfile_upload_main_group69914}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group69914Props, setfile_upload_main_group69914Props}= useContext(TotalContext) as TotalContextProps;
  const {divider_topc6b0a, setdivider_topc6b0a}= useContext(TotalContext) as TotalContextProps;
  const {divider_topc6b0aProps, setdivider_topc6b0aProps}= useContext(TotalContext) as TotalContextProps;
  const {documentuploader7c7b2, setdocumentuploader7c7b2}= useContext(TotalContext) as TotalContextProps;
  const {documentuploader7c7b2Props, setdocumentuploader7c7b2Props}= useContext(TotalContext) as TotalContextProps;
  const {divider7e940, setdivider7e940}= useContext(TotalContext) as TotalContextProps;
  const {divider7e940Props, setdivider7e940Props}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn8f797, setcancel_btn8f797}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn8f797Props, setcancel_btn8f797Props}= useContext(TotalContext) as TotalContextProps;
  const {submit_btnedd0d, setsubmit_btnedd0d}= useContext(TotalContext) as TotalContextProps;
  const {submit_btnedd0dProps, setsubmit_btnedd0dProps}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {fileupload_v1, setfileupload_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:fileUpload:AFVK:v1',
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "9a820e95f24940b78938073c2b469914");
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
    setfile_upload_main_group69914Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("divider_top")){
        setdivider_topc6b0a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider_topc6b0a?.isDisabled==null)
      {
        setdivider_topc6b0a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("documentuploader")){
        setdocumentuploader7c7b2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(documentuploader7c7b2?.isDisabled==null)
      {
        setdocumentuploader7c7b2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdivider7e940((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider7e940?.isDisabled==null)
      {
        setdivider7e940((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cancel_btn")){
        setcancel_btn8f797((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cancel_btn8f797?.isDisabled==null)
      {
        setcancel_btn8f797((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("submit_btn")){
        setsubmit_btnedd0d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(submit_btnedd0d?.isDisabled==null)
      {
        setsubmit_btnedd0d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['file_upload_main_group'] = file_upload_main_group69914,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group69914,
        codeStates['file_upload_main_group69914'] = file_upload_main_group69914Props,
        codeStates['setfile_upload_main_group69914'] = setfile_upload_main_group69914Props,
        codeStates['divider_top'] = divider_topc6b0a,
        codeStates['setdivider_top'] = setdivider_topc6b0a,
        codeStates['divider_topc6b0a'] = divider_topc6b0aProps,
        codeStates['setdivider_topc6b0a'] = setdivider_topc6b0aProps,
        codeStates['documentuploader'] = documentuploader7c7b2,
        codeStates['setdocumentuploader'] = setdocumentuploader7c7b2,
        codeStates['documentuploader7c7b2'] = documentuploader7c7b2Props,
        codeStates['setdocumentuploader7c7b2'] = setdocumentuploader7c7b2Props,
        codeStates['divider'] = divider7e940,
        codeStates['setdivider'] = setdivider7e940,
        codeStates['divider7e940'] = divider7e940Props,
        codeStates['setdivider7e940'] = setdivider7e940Props,
        codeStates['cancel_btn'] = cancel_btn8f797,
        codeStates['setcancel_btn'] = setcancel_btn8f797,
        codeStates['cancel_btn8f797'] = cancel_btn8f797Props,
        codeStates['setcancel_btn8f797'] = setcancel_btn8f797Props,
        codeStates['submit_btn'] = submit_btnedd0d,
        codeStates['setsubmit_btn'] = setsubmit_btnedd0d,
        codeStates['submit_btnedd0d'] = submit_btnedd0dProps,
        codeStates['setsubmit_btnedd0d'] = setsubmit_btnedd0dProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(file_upload_main_group69914Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setfile_upload_main_group69914Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setdivider_topc6b0a((pre:any)=>({...pre,isDisabled:null}));
      // setdocumentuploader7c7b2((pre:any)=>({...pre,isDisabled:null}));
      // setdivider7e940((pre:any)=>({...pre,isDisabled:null}));
      // setcancel_btn8f797((pre:any)=>({...pre,isDisabled:null}));
      // setsubmit_btnedd0d((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = file_upload_main_group69914Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = file_upload_main_group69914Props?.isDisabled === true;
      setdivider_topc6b0a((pre:any)=>({...pre,isDisabled:disabled}));
      setdocumentuploader7c7b2((pre:any)=>({...pre,isDisabled:disabled}));
      setdivider7e940((pre:any)=>({...pre,isDisabled:disabled}));
      setcancel_btn8f797((pre:any)=>({...pre,isDisabled:disabled}));
      setsubmit_btnedd0d((pre:any)=>({...pre,isDisabled:disabled}));
},[file_upload_main_group69914Props?.isDisabled, file_upload_main_group69914Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "9a820e95f24940b78938073c2b469914");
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
        codeStates['file_upload_main_group'] = file_upload_main_group69914,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group69914,
        codeStates['file_upload_main_group69914'] = file_upload_main_group69914Props,
        codeStates['setfile_upload_main_group69914'] = setfile_upload_main_group69914Props,
        codeStates['divider_top'] = divider_topc6b0a,
        codeStates['setdivider_top'] = setdivider_topc6b0a,
        codeStates['divider_topc6b0a'] = divider_topc6b0aProps,
        codeStates['setdivider_topc6b0a'] = setdivider_topc6b0aProps,
        codeStates['documentuploader'] = documentuploader7c7b2,
        codeStates['setdocumentuploader'] = setdocumentuploader7c7b2,
        codeStates['documentuploader7c7b2'] = documentuploader7c7b2Props,
        codeStates['setdocumentuploader7c7b2'] = setdocumentuploader7c7b2Props,
        codeStates['divider'] = divider7e940,
        codeStates['setdivider'] = setdivider7e940,
        codeStates['divider7e940'] = divider7e940Props,
        codeStates['setdivider7e940'] = setdivider7e940Props,
        codeStates['cancel_btn'] = cancel_btn8f797,
        codeStates['setcancel_btn'] = setcancel_btn8f797,
        codeStates['cancel_btn8f797'] = cancel_btn8f797Props,
        codeStates['setcancel_btn8f797'] = setcancel_btn8f797Props,
        codeStates['submit_btn'] = submit_btnedd0d,
        codeStates['setsubmit_btn'] = setsubmit_btnedd0d,
        codeStates['submit_btnedd0d'] = submit_btnedd0dProps,
        codeStates['setsubmit_btnedd0d'] = setsubmit_btnedd0dProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const file_upload_main_group69914Ref = useRef<any>(null);
  const handleClearSearch = () => {
    file_upload_main_group69914Ref.current?.setSearchParams();
    file_upload_main_group69914Ref.current?.handleSearch({});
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
        !Array.isArray(file_upload_main_group69914) &&
        Object.keys(file_upload_main_group69914)?.length > 0
      ) {
        setfile_upload_main_group69914({})
        setfile_upload_main_group69914Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [file_upload_main_group69914Props?.refresh])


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
        gridRow: '1 / 79',
      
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
          setfileupload_v1((pre:any)=>({...pre,_selectedGroup_:"file_upload_main_group"}))
        }}
    >
        {allowedControls.includes("divider_top") ?<Dividerdivider_top   /* c6b0a */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("documentuploader") ?<Documentuploaderdocumentuploader   /* 7c7b2 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* 7e940 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "cancel_btn" in ButtonGoRuleData)?ButtonGoRuleData["cancel_btn"]:true) && 
          allowedControls.includes("cancel_btn")  ?            <Buttoncancel_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "submit_btn" in ButtonGoRuleData)?ButtonGoRuleData["submit_btn"]:true) && 
          allowedControls.includes("submit_btn")  ?            <Buttonsubmit_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupfile_upload_main_group
