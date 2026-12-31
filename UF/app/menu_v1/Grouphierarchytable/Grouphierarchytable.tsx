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
import Tablehierarchytable  from './Tablehierarchytable';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouphierarchytable = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "parent_company",
      "company",
      "parent_company_process_flag",
      "company_process_flag"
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
      "parent_company",
      "company",
      "parent_company_process_flag",
      "company_process_flag"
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
  const {hierarchytable3b67e, sethierarchytable3b67e}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67eProps, sethierarchytable3b67eProps}= useContext(TotalContext) as TotalContextProps;
  const {parent_company493fa, setparent_company493fa}= useContext(TotalContext) as TotalContextProps;
  const {parent_company493faProps, setparent_company493faProps}= useContext(TotalContext) as TotalContextProps;
  const {companya4c59, setcompanya4c59}= useContext(TotalContext) as TotalContextProps;
  const {companya4c59Props, setcompanya4c59Props}= useContext(TotalContext) as TotalContextProps;
  const {parent_company_process_flag5d866, setparent_company_process_flag5d866}= useContext(TotalContext) as TotalContextProps;
  const {parent_company_process_flag5d866Props, setparent_company_process_flag5d866Props}= useContext(TotalContext) as TotalContextProps;
  const {company_process_flag128f2, setcompany_process_flag128f2}= useContext(TotalContext) as TotalContextProps;
  const {company_process_flag128f2Props, setcompany_process_flag128f2Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupHierarchytable',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c1e4351a231c49f2a4d1676865d3b67e");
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
    sethierarchytable3b67eProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("parent_company")){
        setparent_company493fa((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(parent_company493fa?.isDisabled==null)
      {
        setparent_company493fa((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("company")){
        setcompanya4c59((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(companya4c59?.isDisabled==null)
      {
        setcompanya4c59((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("parent_company_process_flag")){
        setparent_company_process_flag5d866((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(parent_company_process_flag5d866?.isDisabled==null)
      {
        setparent_company_process_flag5d866((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("company_process_flag")){
        setcompany_process_flag128f2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(company_process_flag128f2?.isDisabled==null)
      {
        setcompany_process_flag128f2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(hierarchytable3b67eProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    sethierarchytable3b67eProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setparent_company493fa((pre:any)=>({...pre,isDisabled:null}));
      // setcompanya4c59((pre:any)=>({...pre,isDisabled:null}));
      // setparent_company_process_flag5d866((pre:any)=>({...pre,isDisabled:null}));
      // setcompany_process_flag128f2((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = hierarchytable3b67eProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = hierarchytable3b67eProps?.isDisabled === true;
      setparent_company493fa((pre:any)=>({...pre,isDisabled:disabled}));
      setcompanya4c59((pre:any)=>({...pre,isDisabled:disabled}));
      setparent_company_process_flag5d866((pre:any)=>({...pre,isDisabled:disabled}));
      setcompany_process_flag128f2((pre:any)=>({...pre,isDisabled:disabled}));
},[hierarchytable3b67eProps?.isDisabled, hierarchytable3b67eProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c1e4351a231c49f2a4d1676865d3b67e");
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
        codeStates['hierarchytable'] = hierarchytable3b67e,
        codeStates['sethierarchytable'] = sethierarchytable3b67e,
        codeStates['hierarchytable3b67e'] = hierarchytable3b67eProps,
        codeStates['sethierarchytable3b67e'] = sethierarchytable3b67eProps,
        codeStates['parent_company'] = parent_company493fa,
        codeStates['setparent_company'] = setparent_company493fa,
        codeStates['parent_company493fa'] = parent_company493faProps,
        codeStates['setparent_company493fa'] = setparent_company493faProps,
        codeStates['company'] = companya4c59,
        codeStates['setcompany'] = setcompanya4c59,
        codeStates['companya4c59'] = companya4c59Props,
        codeStates['setcompanya4c59'] = setcompanya4c59Props,
        codeStates['parent_company_process_flag'] = parent_company_process_flag5d866,
        codeStates['setparent_company_process_flag'] = setparent_company_process_flag5d866,
        codeStates['parent_company_process_flag5d866'] = parent_company_process_flag5d866Props,
        codeStates['setparent_company_process_flag5d866'] = setparent_company_process_flag5d866Props,
        codeStates['company_process_flag'] = company_process_flag128f2,
        codeStates['setcompany_process_flag'] = setcompany_process_flag128f2,
        codeStates['company_process_flag128f2'] = company_process_flag128f2Props,
        codeStates['setcompany_process_flag128f2'] = setcompany_process_flag128f2Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const hierarchytable3b67eRef = useRef<any>(null);
  const handleClearSearch = () => {
    hierarchytable3b67eRef.current?.setSearchParams();
    hierarchytable3b67eRef.current?.handleSearch({});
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
        !Array.isArray(hierarchytable3b67e) &&
        Object.keys(hierarchytable3b67e)?.length > 0
      ) {
        sethierarchytable3b67e({})
        sethierarchytable3b67eProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [hierarchytable3b67eProps?.refresh])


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
        gridRow: '366 / 477',
      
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
          setadvancesearch_v1((pre:any)=>({...pre,_selectedGroup_:"hierarchytable"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tablehierarchytable headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={hierarchytable3b67eRef} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Grouphierarchytable
