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
import Tabletable  from './Tabletable';  
import Buttonbutton  from "./Buttonbutton";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouptable = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "name",
      "code",
      "trs_created_date",
      "button"
    ],
    "allowedGroups": [
      "canvas",
      "table",
      "group",
      "dhgdhf",
      "mytable"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "TGW2": {
    "allowedControls": [
      "name",
      "code",
      "trs_created_date",
      "button"
    ],
    "allowedGroups": [
      "canvas",
      "table",
      "group",
      "dhgdhf",
      "mytable"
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
  const {table80218, settable80218}= useContext(TotalContext) as TotalContextProps;
  const {table80218Props, settable80218Props}= useContext(TotalContext) as TotalContextProps;
  const {namea80ec, setnamea80ec}= useContext(TotalContext) as TotalContextProps;
  const {namea80ecProps, setnamea80ecProps}= useContext(TotalContext) as TotalContextProps;
  const {code1af1c, setcode1af1c}= useContext(TotalContext) as TotalContextProps;
  const {code1af1cProps, setcode1af1cProps}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_dateed693, settrs_created_dateed693}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_dateed693Props, settrs_created_dateed693Props}= useContext(TotalContext) as TotalContextProps;
  const {button308d9, setbutton308d9}= useContext(TotalContext) as TotalContextProps;
  const {button308d9Props, setbutton308d9Props}= useContext(TotalContext) as TotalContextProps;
  const {groupa01df, setgroupa01df}= useContext(TotalContext) as TotalContextProps;
  const {groupa01dfProps, setgroupa01dfProps}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7, setdhgdhf060b7}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7Props, setdhgdhf060b7Props}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10, setmytablea3a10}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10Props, setmytablea3a10Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {avatar_barchart_button_v1, setavatar_barchart_button_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:avatar_barChart_button:AFVK:v1',
    [user],
    'GroupTable',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "46c1cfcdcc2f49c098abc558f8b80218");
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
    settable80218Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("name")){
        setnamea80ec((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(namea80ec?.isDisabled==null)
      {
        setnamea80ec((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("code")){
        setcode1af1c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(code1af1c?.isDisabled==null)
      {
        setcode1af1c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_created_date")){
        settrs_created_dateed693((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_created_dateed693?.isDisabled==null)
      {
        settrs_created_dateed693((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("button")){
        setbutton308d9((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(button308d9?.isDisabled==null)
      {
        setbutton308d9((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(table80218Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    settable80218Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setnamea80ec((pre:any)=>({...pre,isDisabled:null}));
      // setcode1af1c((pre:any)=>({...pre,isDisabled:null}));
      // settrs_created_dateed693((pre:any)=>({...pre,isDisabled:null}));
      // setbutton308d9((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = table80218Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = table80218Props?.isDisabled === true;
      setnamea80ec((pre:any)=>({...pre,isDisabled:disabled}));
      setcode1af1c((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_created_dateed693((pre:any)=>({...pre,isDisabled:disabled}));
      setbutton308d9((pre:any)=>({...pre,isDisabled:disabled}));
},[table80218Props?.isDisabled, table80218Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "46c1cfcdcc2f49c098abc558f8b80218");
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
        codeStates['table'] = table80218,
        codeStates['settable'] = settable80218,
        codeStates['table80218'] = table80218Props,
        codeStates['settable80218'] = settable80218Props,
        codeStates['name'] = namea80ec,
        codeStates['setname'] = setnamea80ec,
        codeStates['namea80ec'] = namea80ecProps,
        codeStates['setnamea80ec'] = setnamea80ecProps,
        codeStates['code'] = code1af1c,
        codeStates['setcode'] = setcode1af1c,
        codeStates['code1af1c'] = code1af1cProps,
        codeStates['setcode1af1c'] = setcode1af1cProps,
        codeStates['trs_created_date'] = trs_created_dateed693,
        codeStates['settrs_created_date'] = settrs_created_dateed693,
        codeStates['trs_created_dateed693'] = trs_created_dateed693Props,
        codeStates['settrs_created_dateed693'] = settrs_created_dateed693Props,
        codeStates['button'] = button308d9,
        codeStates['setbutton'] = setbutton308d9,
        codeStates['button308d9'] = button308d9Props,
        codeStates['setbutton308d9'] = setbutton308d9Props,
        codeStates['group'] = groupa01df,
        codeStates['setgroup'] = setgroupa01df,
        codeStates['groupa01df'] = groupa01dfProps,
        codeStates['setgroupa01df'] = setgroupa01dfProps,
        codeStates['dhgdhf'] = dhgdhf060b7,
        codeStates['setdhgdhf'] = setdhgdhf060b7,
        codeStates['dhgdhf060b7'] = dhgdhf060b7Props,
        codeStates['setdhgdhf060b7'] = setdhgdhf060b7Props,
        codeStates['mytable'] = mytablea3a10,
        codeStates['setmytable'] = setmytablea3a10,
        codeStates['mytablea3a10'] = mytablea3a10Props,
        codeStates['setmytablea3a10'] = setmytablea3a10Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const table80218Ref = useRef<any>(null);
  const handleClearSearch = () => {
    table80218Ref.current?.setSearchParams();
    table80218Ref.current?.handleSearch({});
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
        !Array.isArray(table80218) &&
        Object.keys(table80218)?.length > 0
      ) {
        settable80218({})
        settable80218Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [table80218Props?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])


  const renderBUttons=()=>{
    return (
        <div
          className='flex-shrink-0 overflow-x-auto pl-1'>
          <div className='flex justify-end w-max min-w-full gap-1'>
        <div className='flex flex-row shrink-0'>
          <Button
            view='action'
            pin={"circle-circle"}
            onClick={() => setOpen(true)}
            icon="FaSearch"
            iconDisplay={table80218Ref?.current?.isHaveSearch?  "Icon only" : "Start with Icon"}
            className="p-2"
            >
            Search
          </Button>
          {table80218Ref?.current?.isHaveSearch&&(
            <Button 
              pin={"circle-circle"}
              onClick={() => handleClearSearch()}
              view='action'
              icon="FaTimes"
              iconDisplay="Icon only"
              className="p-2"
              />
            )}
        </div>
        {        (("button" in ButtonGoRuleData)?ButtonGoRuleData["button"]:true) && 
          allowedControls.includes("button")  ?          <div className="shrink-0"><Buttonbutton tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/></div>: <div></div>} 
      </div>
      </div>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '2 / 24',
        gridRow: '47 / 159',
      
        //rowGap: '0px',
        overflow: 'visible',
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
          setavatar_barchart_button_v1((pre:any)=>({...pre,_selectedGroup_:"table"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tabletable headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={table80218Ref} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Grouptable
