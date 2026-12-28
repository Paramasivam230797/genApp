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
import Groupben_list_group  from "../Groupben_list_group/Groupben_list_group";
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
import Textbenificiary_text  from "./Textbenificiary_text";
import TextInputcrnamesearch  from "./TextInputcrnamesearch";
import Buttonsearch  from "./Buttonsearch";
import Dividerben_divider  from "./Dividerben_divider";
import Dividerconfirm_divider  from "./Dividerconfirm_divider";
import Buttoncancel_button  from "./Buttoncancel_button";
import Buttonconfirm_button  from "./Buttonconfirm_button";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupbeneficiary_list_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_beneficiarylistquery_v1Props, setdfd_beneficiarylistquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "benificiary_text",
      "crnamesearch",
      "search",
      "ben_divider",
      "confirm_divider",
      "cancel_button",
      "confirm_button"
    ],
    "allowedGroups": [
      "canvas",
      "beneficiary_list_group",
      "ben_list_group",
      "benc_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "benificiary_text",
      "crnamesearch",
      "search",
      "ben_divider",
      "confirm_divider",
      "cancel_button",
      "confirm_button"
    ],
    "allowedGroups": [
      "canvas",
      "beneficiary_list_group",
      "ben_list_group",
      "benc_group"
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
  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps;
  const {benificiary_text9d96a, setbenificiary_text9d96a}= useContext(TotalContext) as TotalContextProps;
  const {benificiary_text9d96aProps, setbenificiary_text9d96aProps}= useContext(TotalContext) as TotalContextProps;
  const {crnamesearch3e52f, setcrnamesearch3e52f}= useContext(TotalContext) as TotalContextProps;
  const {crnamesearch3e52fProps, setcrnamesearch3e52fProps}= useContext(TotalContext) as TotalContextProps;
  const {searchc8758, setsearchc8758}= useContext(TotalContext) as TotalContextProps;
  const {searchc8758Props, setsearchc8758Props}= useContext(TotalContext) as TotalContextProps;
  const {ben_divider33ac0, setben_divider33ac0}= useContext(TotalContext) as TotalContextProps;
  const {ben_divider33ac0Props, setben_divider33ac0Props}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_dividerc881f, setconfirm_dividerc881f}= useContext(TotalContext) as TotalContextProps;
  const {confirm_dividerc881fProps, setconfirm_dividerc881fProps}= useContext(TotalContext) as TotalContextProps;
  const {cancel_button690e6, setcancel_button690e6}= useContext(TotalContext) as TotalContextProps;
  const {cancel_button690e6Props, setcancel_button690e6Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_button32510, setconfirm_button32510}= useContext(TotalContext) as TotalContextProps;
  const {confirm_button32510Props, setconfirm_button32510Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {corporateaccountnumberdetailpop_v1, setcorporateaccountnumberdetailpop_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:corporateAccountNumberDetailPop:AFVK:v1',
    [user],
    'GroupBeneficiaryListGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "facdf3f84ad79077ee4c1b576fc01b7b");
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
    setbeneficiary_list_group01b7bProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("benificiary_text")){
        setbenificiary_text9d96a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(benificiary_text9d96a?.isDisabled==null)
      {
        setbenificiary_text9d96a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("crnamesearch")){
        setcrnamesearch3e52f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(crnamesearch3e52f?.isDisabled==null)
      {
        setcrnamesearch3e52f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("search")){
        setsearchc8758((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(searchc8758?.isDisabled==null)
      {
        setsearchc8758((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("ben_divider")){
        setben_divider33ac0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(ben_divider33ac0?.isDisabled==null)
      {
        setben_divider33ac0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("ben_list_group")){
        setben_list_groupeba87((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(ben_list_groupeba87?.isDisabled==null)
      {
        setben_list_groupeba87((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("confirm_divider")){
        setconfirm_dividerc881f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(confirm_dividerc881f?.isDisabled==null)
      {
        setconfirm_dividerc881f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cancel_button")){
        setcancel_button690e6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cancel_button690e6?.isDisabled==null)
      {
        setcancel_button690e6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("confirm_button")){
        setconfirm_button32510((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(confirm_button32510?.isDisabled==null)
      {
        setconfirm_button32510((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['beneficiary_list_group'] = beneficiary_list_group01b7b,
        codeStates['setbeneficiary_list_group'] = setbeneficiary_list_group01b7b,
        codeStates['beneficiary_list_group01b7b'] = beneficiary_list_group01b7bProps,
        codeStates['setbeneficiary_list_group01b7b'] = setbeneficiary_list_group01b7bProps,
        codeStates['benificiary_text'] = benificiary_text9d96a,
        codeStates['setbenificiary_text'] = setbenificiary_text9d96a,
        codeStates['benificiary_text9d96a'] = benificiary_text9d96aProps,
        codeStates['setbenificiary_text9d96a'] = setbenificiary_text9d96aProps,
        codeStates['crnamesearch'] = crnamesearch3e52f,
        codeStates['setcrnamesearch'] = setcrnamesearch3e52f,
        codeStates['crnamesearch3e52f'] = crnamesearch3e52fProps,
        codeStates['setcrnamesearch3e52f'] = setcrnamesearch3e52fProps,
        codeStates['search'] = searchc8758,
        codeStates['setsearch'] = setsearchc8758,
        codeStates['searchc8758'] = searchc8758Props,
        codeStates['setsearchc8758'] = setsearchc8758Props,
        codeStates['ben_divider'] = ben_divider33ac0,
        codeStates['setben_divider'] = setben_divider33ac0,
        codeStates['ben_divider33ac0'] = ben_divider33ac0Props,
        codeStates['setben_divider33ac0'] = setben_divider33ac0Props,
        codeStates['ben_list_group'] = ben_list_groupeba87,
        codeStates['setben_list_group'] = setben_list_groupeba87,
        codeStates['ben_list_groupeba87'] = ben_list_groupeba87Props,
        codeStates['setben_list_groupeba87'] = setben_list_groupeba87Props,
        codeStates['benc_group'] = benc_group01484,
        codeStates['setbenc_group'] = setbenc_group01484,
        codeStates['benc_group01484'] = benc_group01484Props,
        codeStates['setbenc_group01484'] = setbenc_group01484Props,
        codeStates['confirm_divider'] = confirm_dividerc881f,
        codeStates['setconfirm_divider'] = setconfirm_dividerc881f,
        codeStates['confirm_dividerc881f'] = confirm_dividerc881fProps,
        codeStates['setconfirm_dividerc881f'] = setconfirm_dividerc881fProps,
        codeStates['cancel_button'] = cancel_button690e6,
        codeStates['setcancel_button'] = setcancel_button690e6,
        codeStates['cancel_button690e6'] = cancel_button690e6Props,
        codeStates['setcancel_button690e6'] = setcancel_button690e6Props,
        codeStates['confirm_button'] = confirm_button32510,
        codeStates['setconfirm_button'] = setconfirm_button32510,
        codeStates['confirm_button32510'] = confirm_button32510Props,
        codeStates['setconfirm_button32510'] = setconfirm_button32510Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(beneficiary_list_group01b7bProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setbeneficiary_list_group01b7bProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setbenificiary_text9d96a((pre:any)=>({...pre,isDisabled:null}));
      // setcrnamesearch3e52f((pre:any)=>({...pre,isDisabled:null}));
      // setsearchc8758((pre:any)=>({...pre,isDisabled:null}));
      // setben_divider33ac0((pre:any)=>({...pre,isDisabled:null}));
      // setben_list_groupeba87((pre:any)=>({...pre,isDisabled:null}));
      // setconfirm_dividerc881f((pre:any)=>({...pre,isDisabled:null}));
      // setcancel_button690e6((pre:any)=>({...pre,isDisabled:null}));
      // setconfirm_button32510((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = beneficiary_list_group01b7bProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = beneficiary_list_group01b7bProps?.isDisabled === true;
      setbenificiary_text9d96a((pre:any)=>({...pre,isDisabled:disabled}));
      setcrnamesearch3e52f((pre:any)=>({...pre,isDisabled:disabled}));
      setsearchc8758((pre:any)=>({...pre,isDisabled:disabled}));
      setben_divider33ac0((pre:any)=>({...pre,isDisabled:disabled}));
      setben_list_groupeba87((pre:any)=>({...pre,isDisabled:disabled}));
      setconfirm_dividerc881f((pre:any)=>({...pre,isDisabled:disabled}));
      setcancel_button690e6((pre:any)=>({...pre,isDisabled:disabled}));
      setconfirm_button32510((pre:any)=>({...pre,isDisabled:disabled}));
},[beneficiary_list_group01b7bProps?.isDisabled, beneficiary_list_group01b7bProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "facdf3f84ad79077ee4c1b576fc01b7b");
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
        codeStates['beneficiary_list_group'] = beneficiary_list_group01b7b,
        codeStates['setbeneficiary_list_group'] = setbeneficiary_list_group01b7b,
        codeStates['beneficiary_list_group01b7b'] = beneficiary_list_group01b7bProps,
        codeStates['setbeneficiary_list_group01b7b'] = setbeneficiary_list_group01b7bProps,
        codeStates['benificiary_text'] = benificiary_text9d96a,
        codeStates['setbenificiary_text'] = setbenificiary_text9d96a,
        codeStates['benificiary_text9d96a'] = benificiary_text9d96aProps,
        codeStates['setbenificiary_text9d96a'] = setbenificiary_text9d96aProps,
        codeStates['crnamesearch'] = crnamesearch3e52f,
        codeStates['setcrnamesearch'] = setcrnamesearch3e52f,
        codeStates['crnamesearch3e52f'] = crnamesearch3e52fProps,
        codeStates['setcrnamesearch3e52f'] = setcrnamesearch3e52fProps,
        codeStates['search'] = searchc8758,
        codeStates['setsearch'] = setsearchc8758,
        codeStates['searchc8758'] = searchc8758Props,
        codeStates['setsearchc8758'] = setsearchc8758Props,
        codeStates['ben_divider'] = ben_divider33ac0,
        codeStates['setben_divider'] = setben_divider33ac0,
        codeStates['ben_divider33ac0'] = ben_divider33ac0Props,
        codeStates['setben_divider33ac0'] = setben_divider33ac0Props,
        codeStates['ben_list_group'] = ben_list_groupeba87,
        codeStates['setben_list_group'] = setben_list_groupeba87,
        codeStates['ben_list_groupeba87'] = ben_list_groupeba87Props,
        codeStates['setben_list_groupeba87'] = setben_list_groupeba87Props,
        codeStates['benc_group'] = benc_group01484,
        codeStates['setbenc_group'] = setbenc_group01484,
        codeStates['benc_group01484'] = benc_group01484Props,
        codeStates['setbenc_group01484'] = setbenc_group01484Props,
        codeStates['confirm_divider'] = confirm_dividerc881f,
        codeStates['setconfirm_divider'] = setconfirm_dividerc881f,
        codeStates['confirm_dividerc881f'] = confirm_dividerc881fProps,
        codeStates['setconfirm_dividerc881f'] = setconfirm_dividerc881fProps,
        codeStates['cancel_button'] = cancel_button690e6,
        codeStates['setcancel_button'] = setcancel_button690e6,
        codeStates['cancel_button690e6'] = cancel_button690e6Props,
        codeStates['setcancel_button690e6'] = setcancel_button690e6Props,
        codeStates['confirm_button'] = confirm_button32510,
        codeStates['setconfirm_button'] = setconfirm_button32510,
        codeStates['confirm_button32510'] = confirm_button32510Props,
        codeStates['setconfirm_button32510'] = setconfirm_button32510Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const beneficiary_list_group01b7bRef = useRef<any>(null);
  const handleClearSearch = () => {
    beneficiary_list_group01b7bRef.current?.setSearchParams();
    beneficiary_list_group01b7bRef.current?.handleSearch({});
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
        !Array.isArray(beneficiary_list_group01b7b) &&
        Object.keys(beneficiary_list_group01b7b)?.length > 0
      ) {
        setbeneficiary_list_group01b7b({})
        setbeneficiary_list_group01b7bProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [beneficiary_list_group01b7bProps?.refresh])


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
        gridRow: '4 / 100',
      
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
      className={`flex flex-col overflow-auto rounded-md !bg-white p-1 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setcorporateaccountnumberdetailpop_v1((pre:any)=>({...pre,_selectedGroup_:"beneficiary_list_group"}))
        }}
    >
        {allowedComponent.includes("ben_list_group")  &&<Groupben_list_group  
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
          {allowedControls.includes("benificiary_text") ?<Textbenificiary_text   /* 9d96a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("crnamesearch") ?<TextInputcrnamesearch   /* 3e52f */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "search" in ButtonGoRuleData)?ButtonGoRuleData["search"]:true) && 
          allowedControls.includes("search")  ?            <Buttonsearch tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("ben_divider") ?<Dividerben_divider   /* 33ac0 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("confirm_divider") ?<Dividerconfirm_divider   /* c881f */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "cancel_button" in ButtonGoRuleData)?ButtonGoRuleData["cancel_button"]:true) && 
          allowedControls.includes("cancel_button")  ?            <Buttoncancel_button tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "confirm_button" in ButtonGoRuleData)?ButtonGoRuleData["confirm_button"]:true) && 
          allowedControls.includes("confirm_button")  ?            <Buttonconfirm_button tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupbeneficiary_list_group
