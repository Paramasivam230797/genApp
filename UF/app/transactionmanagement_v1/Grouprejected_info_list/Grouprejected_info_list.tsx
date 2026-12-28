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
import Tablerejected_info_list  from './Tablerejected_info_list';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouprejected_info_list = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_transaction_transactionproduct_v1Props, setdfd_transaction_transactionproduct_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_trancodecombo_v1Props, setdfd_trancodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_chequebindquery_v1Props, setdfd_chequebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "id",
      "cr_account_number",
      "amount",
      "created_date",
      "status",
      "created_by",
      "modified_by"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "check_scan_group",
      "cheque_info_group",
      "cheque_info_tab_group",
      "tran_tab",
      "tran_table",
      "comment_ist",
      "vaildation_table",
      "tran_info",
      "tran_info_group",
      "tran_info_table",
      "rejected_info",
      "reject_info",
      "rejected_info_list"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "id",
      "cr_account_number",
      "amount",
      "created_date",
      "status",
      "created_by",
      "modified_by"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "check_scan_group",
      "cheque_info_group",
      "cheque_info_tab_group",
      "tran_tab",
      "tran_table",
      "comment_ist",
      "vaildation_table",
      "tran_info",
      "tran_info_group",
      "tran_info_table",
      "rejected_info",
      "reject_info",
      "rejected_info_list"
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
  const {group0a16c, setgroup0a16c}= useContext(TotalContext) as TotalContextProps;
  const {group0a16cProps, setgroup0a16cProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group55713, settransaction_tab_group55713}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group55713Props, settransaction_tab_group55713Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group023b8, setdynamic_button_group023b8}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group023b8Props, setdynamic_button_group023b8Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof37da, setcheque_infof37da}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof37daProps, setcheque_infof37daProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grpaf3b6, setcheque_info_grpaf3b6}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grpaf3b6Props, setcheque_info_grpaf3b6Props}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupb3bc5, setcheck_scan_groupb3bc5}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupb3bc5Props, setcheck_scan_groupb3bc5Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group6a981, setcheque_info_group6a981}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group6a981Props, setcheque_info_group6a981Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupb732b, setcheque_info_tab_groupb732b}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupb732bProps, setcheque_info_tab_groupb732bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_tabdce41, settran_tabdce41}= useContext(TotalContext) as TotalContextProps;
  const {tran_tabdce41Props, settran_tabdce41Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_table1e1a3, settran_table1e1a3}= useContext(TotalContext) as TotalContextProps;
  const {tran_table1e1a3Props, settran_table1e1a3Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist49399, setcomment_ist49399}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist49399Props, setcomment_ist49399Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table15c4a, setvaildation_table15c4a}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table15c4aProps, setvaildation_table15c4aProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_infobe732, settran_infobe732}= useContext(TotalContext) as TotalContextProps;
  const {tran_infobe732Props, settran_infobe732Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_groupf89c3, settran_info_groupf89c3}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_groupf89c3Props, settran_info_groupf89c3Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablea99c0, settran_info_tablea99c0}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablea99c0Props, settran_info_tablea99c0Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_infode532, setrejected_infode532}= useContext(TotalContext) as TotalContextProps;
  const {rejected_infode532Props, setrejected_infode532Props}= useContext(TotalContext) as TotalContextProps;
  const {reject_infoefea4, setreject_infoefea4}= useContext(TotalContext) as TotalContextProps;
  const {reject_infoefea4Props, setreject_infoefea4Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list2143b, setrejected_info_list2143b}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list2143bProps, setrejected_info_list2143bProps}= useContext(TotalContext) as TotalContextProps;
  const {id9d96f, setid9d96f}= useContext(TotalContext) as TotalContextProps;
  const {id9d96fProps, setid9d96fProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_account_number94997, setcr_account_number94997}= useContext(TotalContext) as TotalContextProps;
  const {cr_account_number94997Props, setcr_account_number94997Props}= useContext(TotalContext) as TotalContextProps;
  const {amount35017, setamount35017}= useContext(TotalContext) as TotalContextProps;
  const {amount35017Props, setamount35017Props}= useContext(TotalContext) as TotalContextProps;
  const {created_date305a4, setcreated_date305a4}= useContext(TotalContext) as TotalContextProps;
  const {created_date305a4Props, setcreated_date305a4Props}= useContext(TotalContext) as TotalContextProps;
  const {status170a2, setstatus170a2}= useContext(TotalContext) as TotalContextProps;
  const {status170a2Props, setstatus170a2Props}= useContext(TotalContext) as TotalContextProps;
  const {created_by8507a, setcreated_by8507a}= useContext(TotalContext) as TotalContextProps;
  const {created_by8507aProps, setcreated_by8507aProps}= useContext(TotalContext) as TotalContextProps;
  const {modified_by4ae13, setmodified_by4ae13}= useContext(TotalContext) as TotalContextProps;
  const {modified_by4ae13Props, setmodified_by4ae13Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {transactionmanagement_v1, settransactionmanagement_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionManagement:AFVK:v1',
    [user],
    'GroupRejectedInfoList',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "546862d164e39c5be0846b4e2202143b");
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
    setrejected_info_list2143bProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("id")){
        setid9d96f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(id9d96f?.isDisabled==null)
      {
        setid9d96f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_account_number")){
        setcr_account_number94997((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_account_number94997?.isDisabled==null)
      {
        setcr_account_number94997((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount")){
        setamount35017((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount35017?.isDisabled==null)
      {
        setamount35017((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("created_date")){
        setcreated_date305a4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(created_date305a4?.isDisabled==null)
      {
        setcreated_date305a4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("status")){
        setstatus170a2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(status170a2?.isDisabled==null)
      {
        setstatus170a2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("created_by")){
        setcreated_by8507a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(created_by8507a?.isDisabled==null)
      {
        setcreated_by8507a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("modified_by")){
        setmodified_by4ae13((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(modified_by4ae13?.isDisabled==null)
      {
        setmodified_by4ae13((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(rejected_info_list2143bProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setrejected_info_list2143bProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setid9d96f((pre:any)=>({...pre,isDisabled:null}));
      // setcr_account_number94997((pre:any)=>({...pre,isDisabled:null}));
      // setamount35017((pre:any)=>({...pre,isDisabled:null}));
      // setcreated_date305a4((pre:any)=>({...pre,isDisabled:null}));
      // setstatus170a2((pre:any)=>({...pre,isDisabled:null}));
      // setcreated_by8507a((pre:any)=>({...pre,isDisabled:null}));
      // setmodified_by4ae13((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = rejected_info_list2143bProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = rejected_info_list2143bProps?.isDisabled === true;
      setid9d96f((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_account_number94997((pre:any)=>({...pre,isDisabled:disabled}));
      setamount35017((pre:any)=>({...pre,isDisabled:disabled}));
      setcreated_date305a4((pre:any)=>({...pre,isDisabled:disabled}));
      setstatus170a2((pre:any)=>({...pre,isDisabled:disabled}));
      setcreated_by8507a((pre:any)=>({...pre,isDisabled:disabled}));
      setmodified_by4ae13((pre:any)=>({...pre,isDisabled:disabled}));
},[rejected_info_list2143bProps?.isDisabled, rejected_info_list2143bProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "546862d164e39c5be0846b4e2202143b");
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
        codeStates['group'] = group0a16c,
        codeStates['setgroup'] = setgroup0a16c,
        codeStates['group0a16c'] = group0a16cProps,
        codeStates['setgroup0a16c'] = setgroup0a16cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group55713,
        codeStates['settransaction_tab_group'] = settransaction_tab_group55713,
        codeStates['transaction_tab_group55713'] = transaction_tab_group55713Props,
        codeStates['settransaction_tab_group55713'] = settransaction_tab_group55713Props,
        codeStates['dynamic_button_group'] = dynamic_button_group023b8,
        codeStates['setdynamic_button_group'] = setdynamic_button_group023b8,
        codeStates['dynamic_button_group023b8'] = dynamic_button_group023b8Props,
        codeStates['setdynamic_button_group023b8'] = setdynamic_button_group023b8Props,
        codeStates['cheque_info'] = cheque_infof37da,
        codeStates['setcheque_info'] = setcheque_infof37da,
        codeStates['cheque_infof37da'] = cheque_infof37daProps,
        codeStates['setcheque_infof37da'] = setcheque_infof37daProps,
        codeStates['cheque_info_grp'] = cheque_info_grpaf3b6,
        codeStates['setcheque_info_grp'] = setcheque_info_grpaf3b6,
        codeStates['cheque_info_grpaf3b6'] = cheque_info_grpaf3b6Props,
        codeStates['setcheque_info_grpaf3b6'] = setcheque_info_grpaf3b6Props,
        codeStates['check_scan_group'] = check_scan_groupb3bc5,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupb3bc5,
        codeStates['check_scan_groupb3bc5'] = check_scan_groupb3bc5Props,
        codeStates['setcheck_scan_groupb3bc5'] = setcheck_scan_groupb3bc5Props,
        codeStates['cheque_info_group'] = cheque_info_group6a981,
        codeStates['setcheque_info_group'] = setcheque_info_group6a981,
        codeStates['cheque_info_group6a981'] = cheque_info_group6a981Props,
        codeStates['setcheque_info_group6a981'] = setcheque_info_group6a981Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupb732b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupb732b,
        codeStates['cheque_info_tab_groupb732b'] = cheque_info_tab_groupb732bProps,
        codeStates['setcheque_info_tab_groupb732b'] = setcheque_info_tab_groupb732bProps,
        codeStates['tran_tab'] = tran_tabdce41,
        codeStates['settran_tab'] = settran_tabdce41,
        codeStates['tran_tabdce41'] = tran_tabdce41Props,
        codeStates['settran_tabdce41'] = settran_tabdce41Props,
        codeStates['tran_table'] = tran_table1e1a3,
        codeStates['settran_table'] = settran_table1e1a3,
        codeStates['tran_table1e1a3'] = tran_table1e1a3Props,
        codeStates['settran_table1e1a3'] = settran_table1e1a3Props,
        codeStates['comment_ist'] = comment_ist49399,
        codeStates['setcomment_ist'] = setcomment_ist49399,
        codeStates['comment_ist49399'] = comment_ist49399Props,
        codeStates['setcomment_ist49399'] = setcomment_ist49399Props,
        codeStates['vaildation_table'] = vaildation_table15c4a,
        codeStates['setvaildation_table'] = setvaildation_table15c4a,
        codeStates['vaildation_table15c4a'] = vaildation_table15c4aProps,
        codeStates['setvaildation_table15c4a'] = setvaildation_table15c4aProps,
        codeStates['tran_info'] = tran_infobe732,
        codeStates['settran_info'] = settran_infobe732,
        codeStates['tran_infobe732'] = tran_infobe732Props,
        codeStates['settran_infobe732'] = settran_infobe732Props,
        codeStates['tran_info_group'] = tran_info_groupf89c3,
        codeStates['settran_info_group'] = settran_info_groupf89c3,
        codeStates['tran_info_groupf89c3'] = tran_info_groupf89c3Props,
        codeStates['settran_info_groupf89c3'] = settran_info_groupf89c3Props,
        codeStates['tran_info_table'] = tran_info_tablea99c0,
        codeStates['settran_info_table'] = settran_info_tablea99c0,
        codeStates['tran_info_tablea99c0'] = tran_info_tablea99c0Props,
        codeStates['settran_info_tablea99c0'] = settran_info_tablea99c0Props,
        codeStates['rejected_info'] = rejected_infode532,
        codeStates['setrejected_info'] = setrejected_infode532,
        codeStates['rejected_infode532'] = rejected_infode532Props,
        codeStates['setrejected_infode532'] = setrejected_infode532Props,
        codeStates['reject_info'] = reject_infoefea4,
        codeStates['setreject_info'] = setreject_infoefea4,
        codeStates['reject_infoefea4'] = reject_infoefea4Props,
        codeStates['setreject_infoefea4'] = setreject_infoefea4Props,
        codeStates['rejected_info_list'] = rejected_info_list2143b,
        codeStates['setrejected_info_list'] = setrejected_info_list2143b,
        codeStates['rejected_info_list2143b'] = rejected_info_list2143bProps,
        codeStates['setrejected_info_list2143b'] = setrejected_info_list2143bProps,
        codeStates['id'] = id9d96f,
        codeStates['setid'] = setid9d96f,
        codeStates['id9d96f'] = id9d96fProps,
        codeStates['setid9d96f'] = setid9d96fProps,
        codeStates['cr_account_number'] = cr_account_number94997,
        codeStates['setcr_account_number'] = setcr_account_number94997,
        codeStates['cr_account_number94997'] = cr_account_number94997Props,
        codeStates['setcr_account_number94997'] = setcr_account_number94997Props,
        codeStates['amount'] = amount35017,
        codeStates['setamount'] = setamount35017,
        codeStates['amount35017'] = amount35017Props,
        codeStates['setamount35017'] = setamount35017Props,
        codeStates['created_date'] = created_date305a4,
        codeStates['setcreated_date'] = setcreated_date305a4,
        codeStates['created_date305a4'] = created_date305a4Props,
        codeStates['setcreated_date305a4'] = setcreated_date305a4Props,
        codeStates['status'] = status170a2,
        codeStates['setstatus'] = setstatus170a2,
        codeStates['status170a2'] = status170a2Props,
        codeStates['setstatus170a2'] = setstatus170a2Props,
        codeStates['created_by'] = created_by8507a,
        codeStates['setcreated_by'] = setcreated_by8507a,
        codeStates['created_by8507a'] = created_by8507aProps,
        codeStates['setcreated_by8507a'] = setcreated_by8507aProps,
        codeStates['modified_by'] = modified_by4ae13,
        codeStates['setmodified_by'] = setmodified_by4ae13,
        codeStates['modified_by4ae13'] = modified_by4ae13Props,
        codeStates['setmodified_by4ae13'] = setmodified_by4ae13Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const rejected_info_list2143bRef = useRef<any>(null);
  const handleClearSearch = () => {
    rejected_info_list2143bRef.current?.setSearchParams();
    rejected_info_list2143bRef.current?.handleSearch({});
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
        !Array.isArray(rejected_info_list2143b) &&
        Object.keys(rejected_info_list2143b)?.length > 0
      ) {
        setrejected_info_list2143b({})
        setrejected_info_list2143bProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [rejected_info_list2143bProps?.refresh])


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
        gridRow: '1 / 104',
      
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
          settransactionmanagement_v1((pre:any)=>({...pre,_selectedGroup_:"rejected_info_list"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tablerejected_info_list headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={rejected_info_list2143bRef} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Grouprejected_info_list
