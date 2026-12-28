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
import TextInputcr_account  from "./TextInputcr_account";
import TextInputcr_name  from "./TextInputcr_name";
import TextInputdr_amount  from "./TextInputdr_amount";
import Buttonacc_no_details  from "./Buttonacc_no_details";
import TextInputcheckno  from "./TextInputcheckno";
import TextInputroutingno  from "./TextInputroutingno";
import TextInputcheckdigit  from "./TextInputcheckdigit";
import Dropdowntran_code  from "./Dropdowntran_code";
import TextInputaccountno  from "./TextInputaccountno";
import TextInputdr_customer_name  from "./TextInputdr_customer_name";
import Dropdownclr_house_type_combobox  from "./Dropdownclr_house_type_combobox";
import CustomWidgetcustomwidget  from "./CustomWidgetcustomwidget";
import Checkboxcheckbox  from "./Checkboxcheckbox";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupcheque_info_grp = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_sourcebatchtran_v1Props, setdfd_sourcebatchtran_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_chequescanquery_v1Props, setdfd_chequescanquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "cr_account",
      "cr_name",
      "dr_amount",
      "acc_no_details",
      "checkno",
      "routingno",
      "checkdigit",
      "tran_code",
      "accountno",
      "dr_customer_name",
      "clr_house_type_combobox",
      "customwidget",
      "checkbox"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "header_group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "cheque_info_grp",
      "check_scan_group",
      "details_group",
      "details_info",
      "cheque_info_group",
      "cheque_info_tab_group",
      "failuers_tab_header",
      "vaildation_list",
      "vaildation_table",
      "comment_ist",
      "comment_table",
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
      "cr_account",
      "cr_name",
      "dr_amount",
      "acc_no_details",
      "checkno",
      "routingno",
      "checkdigit",
      "tran_code",
      "accountno",
      "dr_customer_name",
      "clr_house_type_combobox",
      "customwidget",
      "checkbox"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "header_group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "cheque_info_grp",
      "check_scan_group",
      "details_group",
      "details_info",
      "cheque_info_group",
      "cheque_info_tab_group",
      "failuers_tab_header",
      "vaildation_list",
      "vaildation_table",
      "comment_ist",
      "comment_table",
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
  const {groupb130a, setgroupb130a}= useContext(TotalContext) as TotalContextProps;
  const {groupb130aProps, setgroupb130aProps}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8, setheader_group6dfa8}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8Props, setheader_group6dfa8Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425e, settransaction_tab_group0425e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425eProps, settransaction_tab_group0425eProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08b, setdynamic_button_group6b08b}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08bProps, setdynamic_button_group6b08bProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5d, setcheque_infof6f5d}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5dProps, setcheque_infof6f5dProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_account9248c, setcr_account9248c}= useContext(TotalContext) as TotalContextProps;
  const {cr_account9248cProps, setcr_account9248cProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_named4c8f, setcr_named4c8f}= useContext(TotalContext) as TotalContextProps;
  const {cr_named4c8fProps, setcr_named4c8fProps}= useContext(TotalContext) as TotalContextProps;
  const {dr_amount05946, setdr_amount05946}= useContext(TotalContext) as TotalContextProps;
  const {dr_amount05946Props, setdr_amount05946Props}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details2ad9b, setacc_no_details2ad9b}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details2ad9bProps, setacc_no_details2ad9bProps}= useContext(TotalContext) as TotalContextProps;
  const {checknocf964, setchecknocf964}= useContext(TotalContext) as TotalContextProps;
  const {checknocf964Props, setchecknocf964Props}= useContext(TotalContext) as TotalContextProps;
  const {routingno28bd8, setroutingno28bd8}= useContext(TotalContext) as TotalContextProps;
  const {routingno28bd8Props, setroutingno28bd8Props}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit98f9f, setcheckdigit98f9f}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit98f9fProps, setcheckdigit98f9fProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_code5948f, settran_code5948f}= useContext(TotalContext) as TotalContextProps;
  const {tran_code5948fProps, settran_code5948fProps}= useContext(TotalContext) as TotalContextProps;
  const {accountnoa8be7, setaccountnoa8be7}= useContext(TotalContext) as TotalContextProps;
  const {accountnoa8be7Props, setaccountnoa8be7Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_customer_namee5472, setdr_customer_namee5472}= useContext(TotalContext) as TotalContextProps;
  const {dr_customer_namee5472Props, setdr_customer_namee5472Props}= useContext(TotalContext) as TotalContextProps;
  const {clr_house_type_combobox5385e, setclr_house_type_combobox5385e}= useContext(TotalContext) as TotalContextProps;
  const {clr_house_type_combobox5385eProps, setclr_house_type_combobox5385eProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidgetdd6c2, setcustomwidgetdd6c2}= useContext(TotalContext) as TotalContextProps;
  const {customwidgetdd6c2Props, setcustomwidgetdd6c2Props}= useContext(TotalContext) as TotalContextProps;
  const {checkbox07cf6, setcheckbox07cf6}= useContext(TotalContext) as TotalContextProps;
  const {checkbox07cf6Props, setcheckbox07cf6Props}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5be, setdetails_groupbe5be}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5beProps, setdetails_groupbe5beProps}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709, setcheque_info_groupf9709}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709Props, setcheque_info_groupf9709Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3Props, setcheque_info_tab_groupe95c3Props}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581d, setfailuers_tab_headerc581d}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581dProps, setfailuers_tab_headerc581dProps}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197, setfailuers_tableeb197}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197Props, setfailuers_tableeb197Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677, setvaildation_list64677}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677Props, setvaildation_list64677Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149, setvaildation_table6a149}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149Props, setvaildation_table6a149Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2, setcomment_ist501b2}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2Props, setcomment_ist501b2Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febb, setcomment_table9febb}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febbProps, setcomment_table9febbProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144, settran_info0d144}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144Props, settran_info0d144Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208b, settran_info_group8208b}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208bProps, settran_info_group8208bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4, settran_info_tablefb8c4}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4Props, settran_info_tablefb8c4Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86d, setrejected_info2a86d}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86dProps, setrejected_info2a86dProps}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645, setreject_info31645}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645Props, setreject_info31645Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34, setrejected_info_listbfa34}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34Props, setrejected_info_listbfa34Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {batchscreenprocess_v1, setbatchscreenprocess_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1',
    [user],
    'GroupChequeInfoGrp',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c85a54df4c9e4181a2e43e598657d02f");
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
    setcheque_info_grp7d02fProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("cr_account")){
        setcr_account9248c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_account9248c?.isDisabled==null)
      {
        setcr_account9248c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_name")){
        setcr_named4c8f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_named4c8f?.isDisabled==null)
      {
        setcr_named4c8f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_amount")){
        setdr_amount05946((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_amount05946?.isDisabled==null)
      {
        setdr_amount05946((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("acc_no_details")){
        setacc_no_details2ad9b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(acc_no_details2ad9b?.isDisabled==null)
      {
        setacc_no_details2ad9b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkno")){
        setchecknocf964((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checknocf964?.isDisabled==null)
      {
        setchecknocf964((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("routingno")){
        setroutingno28bd8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(routingno28bd8?.isDisabled==null)
      {
        setroutingno28bd8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkdigit")){
        setcheckdigit98f9f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkdigit98f9f?.isDisabled==null)
      {
        setcheckdigit98f9f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("tran_code")){
        settran_code5948f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(tran_code5948f?.isDisabled==null)
      {
        settran_code5948f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("accountno")){
        setaccountnoa8be7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(accountnoa8be7?.isDisabled==null)
      {
        setaccountnoa8be7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_customer_name")){
        setdr_customer_namee5472((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_customer_namee5472?.isDisabled==null)
      {
        setdr_customer_namee5472((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("clr_house_type_combobox")){
        setclr_house_type_combobox5385e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(clr_house_type_combobox5385e?.isDisabled==null)
      {
        setclr_house_type_combobox5385e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customwidget")){
        setcustomwidgetdd6c2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customwidgetdd6c2?.isDisabled==null)
      {
        setcustomwidgetdd6c2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkbox")){
        setcheckbox07cf6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkbox07cf6?.isDisabled==null)
      {
        setcheckbox07cf6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = groupb130a,
        codeStates['setgroup'] = setgroupb130a,
        codeStates['groupb130a'] = groupb130aProps,
        codeStates['setgroupb130a'] = setgroupb130aProps,
        codeStates['header_group'] = header_group6dfa8,
        codeStates['setheader_group'] = setheader_group6dfa8,
        codeStates['header_group6dfa8'] = header_group6dfa8Props,
        codeStates['setheader_group6dfa8'] = setheader_group6dfa8Props,
        codeStates['transaction_tab_group'] = transaction_tab_group0425e,
        codeStates['settransaction_tab_group'] = settransaction_tab_group0425e,
        codeStates['transaction_tab_group0425e'] = transaction_tab_group0425eProps,
        codeStates['settransaction_tab_group0425e'] = settransaction_tab_group0425eProps,
        codeStates['dynamic_button_group'] = dynamic_button_group6b08b,
        codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b,
        codeStates['dynamic_button_group6b08b'] = dynamic_button_group6b08bProps,
        codeStates['setdynamic_button_group6b08b'] = setdynamic_button_group6b08bProps,
        codeStates['cheque_info'] = cheque_infof6f5d,
        codeStates['setcheque_info'] = setcheque_infof6f5d,
        codeStates['cheque_infof6f5d'] = cheque_infof6f5dProps,
        codeStates['setcheque_infof6f5d'] = setcheque_infof6f5dProps,
        codeStates['cheque_info_grp'] = cheque_info_grp7d02f,
        codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f,
        codeStates['cheque_info_grp7d02f'] = cheque_info_grp7d02fProps,
        codeStates['setcheque_info_grp7d02f'] = setcheque_info_grp7d02fProps,
        codeStates['cr_account'] = cr_account9248c,
        codeStates['setcr_account'] = setcr_account9248c,
        codeStates['cr_account9248c'] = cr_account9248cProps,
        codeStates['setcr_account9248c'] = setcr_account9248cProps,
        codeStates['cr_name'] = cr_named4c8f,
        codeStates['setcr_name'] = setcr_named4c8f,
        codeStates['cr_named4c8f'] = cr_named4c8fProps,
        codeStates['setcr_named4c8f'] = setcr_named4c8fProps,
        codeStates['dr_amount'] = dr_amount05946,
        codeStates['setdr_amount'] = setdr_amount05946,
        codeStates['dr_amount05946'] = dr_amount05946Props,
        codeStates['setdr_amount05946'] = setdr_amount05946Props,
        codeStates['acc_no_details'] = acc_no_details2ad9b,
        codeStates['setacc_no_details'] = setacc_no_details2ad9b,
        codeStates['acc_no_details2ad9b'] = acc_no_details2ad9bProps,
        codeStates['setacc_no_details2ad9b'] = setacc_no_details2ad9bProps,
        codeStates['checkno'] = checknocf964,
        codeStates['setcheckno'] = setchecknocf964,
        codeStates['checknocf964'] = checknocf964Props,
        codeStates['setchecknocf964'] = setchecknocf964Props,
        codeStates['routingno'] = routingno28bd8,
        codeStates['setroutingno'] = setroutingno28bd8,
        codeStates['routingno28bd8'] = routingno28bd8Props,
        codeStates['setroutingno28bd8'] = setroutingno28bd8Props,
        codeStates['checkdigit'] = checkdigit98f9f,
        codeStates['setcheckdigit'] = setcheckdigit98f9f,
        codeStates['checkdigit98f9f'] = checkdigit98f9fProps,
        codeStates['setcheckdigit98f9f'] = setcheckdigit98f9fProps,
        codeStates['tran_code'] = tran_code5948f,
        codeStates['settran_code'] = settran_code5948f,
        codeStates['tran_code5948f'] = tran_code5948fProps,
        codeStates['settran_code5948f'] = settran_code5948fProps,
        codeStates['accountno'] = accountnoa8be7,
        codeStates['setaccountno'] = setaccountnoa8be7,
        codeStates['accountnoa8be7'] = accountnoa8be7Props,
        codeStates['setaccountnoa8be7'] = setaccountnoa8be7Props,
        codeStates['dr_customer_name'] = dr_customer_namee5472,
        codeStates['setdr_customer_name'] = setdr_customer_namee5472,
        codeStates['dr_customer_namee5472'] = dr_customer_namee5472Props,
        codeStates['setdr_customer_namee5472'] = setdr_customer_namee5472Props,
        codeStates['clr_house_type_combobox'] = clr_house_type_combobox5385e,
        codeStates['setclr_house_type_combobox'] = setclr_house_type_combobox5385e,
        codeStates['clr_house_type_combobox5385e'] = clr_house_type_combobox5385eProps,
        codeStates['setclr_house_type_combobox5385e'] = setclr_house_type_combobox5385eProps,
        codeStates['customwidget'] = customwidgetdd6c2,
        codeStates['setcustomwidget'] = setcustomwidgetdd6c2,
        codeStates['customwidgetdd6c2'] = customwidgetdd6c2Props,
        codeStates['setcustomwidgetdd6c2'] = setcustomwidgetdd6c2Props,
        codeStates['checkbox'] = checkbox07cf6,
        codeStates['setcheckbox'] = setcheckbox07cf6,
        codeStates['checkbox07cf6'] = checkbox07cf6Props,
        codeStates['setcheckbox07cf6'] = setcheckbox07cf6Props,
        codeStates['check_scan_group'] = check_scan_group32fc0,
        codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0,
        codeStates['check_scan_group32fc0'] = check_scan_group32fc0Props,
        codeStates['setcheck_scan_group32fc0'] = setcheck_scan_group32fc0Props,
        codeStates['details_group'] = details_groupbe5be,
        codeStates['setdetails_group'] = setdetails_groupbe5be,
        codeStates['details_groupbe5be'] = details_groupbe5beProps,
        codeStates['setdetails_groupbe5be'] = setdetails_groupbe5beProps,
        codeStates['details_info'] = details_info325a6,
        codeStates['setdetails_info'] = setdetails_info325a6,
        codeStates['details_info325a6'] = details_info325a6Props,
        codeStates['setdetails_info325a6'] = setdetails_info325a6Props,
        codeStates['cheque_info_group'] = cheque_info_groupf9709,
        codeStates['setcheque_info_group'] = setcheque_info_groupf9709,
        codeStates['cheque_info_groupf9709'] = cheque_info_groupf9709Props,
        codeStates['setcheque_info_groupf9709'] = setcheque_info_groupf9709Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupe95c3,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupe95c3,
        codeStates['cheque_info_tab_groupe95c3'] = cheque_info_tab_groupe95c3Props,
        codeStates['setcheque_info_tab_groupe95c3'] = setcheque_info_tab_groupe95c3Props,
        codeStates['failuers_tab_header'] = failuers_tab_headerc581d,
        codeStates['setfailuers_tab_header'] = setfailuers_tab_headerc581d,
        codeStates['failuers_tab_headerc581d'] = failuers_tab_headerc581dProps,
        codeStates['setfailuers_tab_headerc581d'] = setfailuers_tab_headerc581dProps,
        codeStates['failuers_table'] = failuers_tableeb197,
        codeStates['setfailuers_table'] = setfailuers_tableeb197,
        codeStates['failuers_tableeb197'] = failuers_tableeb197Props,
        codeStates['setfailuers_tableeb197'] = setfailuers_tableeb197Props,
        codeStates['vaildation_list'] = vaildation_list64677,
        codeStates['setvaildation_list'] = setvaildation_list64677,
        codeStates['vaildation_list64677'] = vaildation_list64677Props,
        codeStates['setvaildation_list64677'] = setvaildation_list64677Props,
        codeStates['vaildation_table'] = vaildation_table6a149,
        codeStates['setvaildation_table'] = setvaildation_table6a149,
        codeStates['vaildation_table6a149'] = vaildation_table6a149Props,
        codeStates['setvaildation_table6a149'] = setvaildation_table6a149Props,
        codeStates['comment_ist'] = comment_ist501b2,
        codeStates['setcomment_ist'] = setcomment_ist501b2,
        codeStates['comment_ist501b2'] = comment_ist501b2Props,
        codeStates['setcomment_ist501b2'] = setcomment_ist501b2Props,
        codeStates['comment_table'] = comment_table9febb,
        codeStates['setcomment_table'] = setcomment_table9febb,
        codeStates['comment_table9febb'] = comment_table9febbProps,
        codeStates['setcomment_table9febb'] = setcomment_table9febbProps,
        codeStates['tran_info'] = tran_info0d144,
        codeStates['settran_info'] = settran_info0d144,
        codeStates['tran_info0d144'] = tran_info0d144Props,
        codeStates['settran_info0d144'] = settran_info0d144Props,
        codeStates['tran_info_group'] = tran_info_group8208b,
        codeStates['settran_info_group'] = settran_info_group8208b,
        codeStates['tran_info_group8208b'] = tran_info_group8208bProps,
        codeStates['settran_info_group8208b'] = settran_info_group8208bProps,
        codeStates['tran_info_table'] = tran_info_tablefb8c4,
        codeStates['settran_info_table'] = settran_info_tablefb8c4,
        codeStates['tran_info_tablefb8c4'] = tran_info_tablefb8c4Props,
        codeStates['settran_info_tablefb8c4'] = settran_info_tablefb8c4Props,
        codeStates['rejected_info'] = rejected_info2a86d,
        codeStates['setrejected_info'] = setrejected_info2a86d,
        codeStates['rejected_info2a86d'] = rejected_info2a86dProps,
        codeStates['setrejected_info2a86d'] = setrejected_info2a86dProps,
        codeStates['reject_info'] = reject_info31645,
        codeStates['setreject_info'] = setreject_info31645,
        codeStates['reject_info31645'] = reject_info31645Props,
        codeStates['setreject_info31645'] = setreject_info31645Props,
        codeStates['rejected_info_list'] = rejected_info_listbfa34,
        codeStates['setrejected_info_list'] = setrejected_info_listbfa34,
        codeStates['rejected_info_listbfa34'] = rejected_info_listbfa34Props,
        codeStates['setrejected_info_listbfa34'] = setrejected_info_listbfa34Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(cheque_info_grp7d02fProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcheque_info_grp7d02fProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcr_account9248c((pre:any)=>({...pre,isDisabled:null}));
      // setcr_named4c8f((pre:any)=>({...pre,isDisabled:null}));
      // setdr_amount05946((pre:any)=>({...pre,isDisabled:null}));
      // setacc_no_details2ad9b((pre:any)=>({...pre,isDisabled:null}));
      // setchecknocf964((pre:any)=>({...pre,isDisabled:null}));
      // setroutingno28bd8((pre:any)=>({...pre,isDisabled:null}));
      // setcheckdigit98f9f((pre:any)=>({...pre,isDisabled:null}));
      // settran_code5948f((pre:any)=>({...pre,isDisabled:null}));
      // setaccountnoa8be7((pre:any)=>({...pre,isDisabled:null}));
      // setdr_customer_namee5472((pre:any)=>({...pre,isDisabled:null}));
      // setclr_house_type_combobox5385e((pre:any)=>({...pre,isDisabled:null}));
      // setcustomwidgetdd6c2((pre:any)=>({...pre,isDisabled:null}));
      // setcheckbox07cf6((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = cheque_info_grp7d02fProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = cheque_info_grp7d02fProps?.isDisabled === true;
      setcr_account9248c((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_named4c8f((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_amount05946((pre:any)=>({...pre,isDisabled:disabled}));
      setacc_no_details2ad9b((pre:any)=>({...pre,isDisabled:disabled}));
      setchecknocf964((pre:any)=>({...pre,isDisabled:disabled}));
      setroutingno28bd8((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckdigit98f9f((pre:any)=>({...pre,isDisabled:disabled}));
      settran_code5948f((pre:any)=>({...pre,isDisabled:disabled}));
      setaccountnoa8be7((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_customer_namee5472((pre:any)=>({...pre,isDisabled:disabled}));
      setclr_house_type_combobox5385e((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomwidgetdd6c2((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckbox07cf6((pre:any)=>({...pre,isDisabled:disabled}));
},[cheque_info_grp7d02fProps?.isDisabled, cheque_info_grp7d02fProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "c85a54df4c9e4181a2e43e598657d02f");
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

  function handleConfirmOnLoad(){
  }

    const handleOnload=()=>{
      // copyFormData for group
      setdynamic_button_group6b08b((prev:any) => ({ ...prev, ...cheque_info_grp7d02f }));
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
        codeStates['group'] = groupb130a,
        codeStates['setgroup'] = setgroupb130a,
        codeStates['groupb130a'] = groupb130aProps,
        codeStates['setgroupb130a'] = setgroupb130aProps,
        codeStates['header_group'] = header_group6dfa8,
        codeStates['setheader_group'] = setheader_group6dfa8,
        codeStates['header_group6dfa8'] = header_group6dfa8Props,
        codeStates['setheader_group6dfa8'] = setheader_group6dfa8Props,
        codeStates['transaction_tab_group'] = transaction_tab_group0425e,
        codeStates['settransaction_tab_group'] = settransaction_tab_group0425e,
        codeStates['transaction_tab_group0425e'] = transaction_tab_group0425eProps,
        codeStates['settransaction_tab_group0425e'] = settransaction_tab_group0425eProps,
        codeStates['dynamic_button_group'] = dynamic_button_group6b08b,
        codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b,
        codeStates['dynamic_button_group6b08b'] = dynamic_button_group6b08bProps,
        codeStates['setdynamic_button_group6b08b'] = setdynamic_button_group6b08bProps,
        codeStates['cheque_info'] = cheque_infof6f5d,
        codeStates['setcheque_info'] = setcheque_infof6f5d,
        codeStates['cheque_infof6f5d'] = cheque_infof6f5dProps,
        codeStates['setcheque_infof6f5d'] = setcheque_infof6f5dProps,
        codeStates['cheque_info_grp'] = cheque_info_grp7d02f,
        codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f,
        codeStates['cheque_info_grp7d02f'] = cheque_info_grp7d02fProps,
        codeStates['setcheque_info_grp7d02f'] = setcheque_info_grp7d02fProps,
        codeStates['cr_account'] = cr_account9248c,
        codeStates['setcr_account'] = setcr_account9248c,
        codeStates['cr_account9248c'] = cr_account9248cProps,
        codeStates['setcr_account9248c'] = setcr_account9248cProps,
        codeStates['cr_name'] = cr_named4c8f,
        codeStates['setcr_name'] = setcr_named4c8f,
        codeStates['cr_named4c8f'] = cr_named4c8fProps,
        codeStates['setcr_named4c8f'] = setcr_named4c8fProps,
        codeStates['dr_amount'] = dr_amount05946,
        codeStates['setdr_amount'] = setdr_amount05946,
        codeStates['dr_amount05946'] = dr_amount05946Props,
        codeStates['setdr_amount05946'] = setdr_amount05946Props,
        codeStates['acc_no_details'] = acc_no_details2ad9b,
        codeStates['setacc_no_details'] = setacc_no_details2ad9b,
        codeStates['acc_no_details2ad9b'] = acc_no_details2ad9bProps,
        codeStates['setacc_no_details2ad9b'] = setacc_no_details2ad9bProps,
        codeStates['checkno'] = checknocf964,
        codeStates['setcheckno'] = setchecknocf964,
        codeStates['checknocf964'] = checknocf964Props,
        codeStates['setchecknocf964'] = setchecknocf964Props,
        codeStates['routingno'] = routingno28bd8,
        codeStates['setroutingno'] = setroutingno28bd8,
        codeStates['routingno28bd8'] = routingno28bd8Props,
        codeStates['setroutingno28bd8'] = setroutingno28bd8Props,
        codeStates['checkdigit'] = checkdigit98f9f,
        codeStates['setcheckdigit'] = setcheckdigit98f9f,
        codeStates['checkdigit98f9f'] = checkdigit98f9fProps,
        codeStates['setcheckdigit98f9f'] = setcheckdigit98f9fProps,
        codeStates['tran_code'] = tran_code5948f,
        codeStates['settran_code'] = settran_code5948f,
        codeStates['tran_code5948f'] = tran_code5948fProps,
        codeStates['settran_code5948f'] = settran_code5948fProps,
        codeStates['accountno'] = accountnoa8be7,
        codeStates['setaccountno'] = setaccountnoa8be7,
        codeStates['accountnoa8be7'] = accountnoa8be7Props,
        codeStates['setaccountnoa8be7'] = setaccountnoa8be7Props,
        codeStates['dr_customer_name'] = dr_customer_namee5472,
        codeStates['setdr_customer_name'] = setdr_customer_namee5472,
        codeStates['dr_customer_namee5472'] = dr_customer_namee5472Props,
        codeStates['setdr_customer_namee5472'] = setdr_customer_namee5472Props,
        codeStates['clr_house_type_combobox'] = clr_house_type_combobox5385e,
        codeStates['setclr_house_type_combobox'] = setclr_house_type_combobox5385e,
        codeStates['clr_house_type_combobox5385e'] = clr_house_type_combobox5385eProps,
        codeStates['setclr_house_type_combobox5385e'] = setclr_house_type_combobox5385eProps,
        codeStates['customwidget'] = customwidgetdd6c2,
        codeStates['setcustomwidget'] = setcustomwidgetdd6c2,
        codeStates['customwidgetdd6c2'] = customwidgetdd6c2Props,
        codeStates['setcustomwidgetdd6c2'] = setcustomwidgetdd6c2Props,
        codeStates['checkbox'] = checkbox07cf6,
        codeStates['setcheckbox'] = setcheckbox07cf6,
        codeStates['checkbox07cf6'] = checkbox07cf6Props,
        codeStates['setcheckbox07cf6'] = setcheckbox07cf6Props,
        codeStates['check_scan_group'] = check_scan_group32fc0,
        codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0,
        codeStates['check_scan_group32fc0'] = check_scan_group32fc0Props,
        codeStates['setcheck_scan_group32fc0'] = setcheck_scan_group32fc0Props,
        codeStates['details_group'] = details_groupbe5be,
        codeStates['setdetails_group'] = setdetails_groupbe5be,
        codeStates['details_groupbe5be'] = details_groupbe5beProps,
        codeStates['setdetails_groupbe5be'] = setdetails_groupbe5beProps,
        codeStates['details_info'] = details_info325a6,
        codeStates['setdetails_info'] = setdetails_info325a6,
        codeStates['details_info325a6'] = details_info325a6Props,
        codeStates['setdetails_info325a6'] = setdetails_info325a6Props,
        codeStates['cheque_info_group'] = cheque_info_groupf9709,
        codeStates['setcheque_info_group'] = setcheque_info_groupf9709,
        codeStates['cheque_info_groupf9709'] = cheque_info_groupf9709Props,
        codeStates['setcheque_info_groupf9709'] = setcheque_info_groupf9709Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupe95c3,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupe95c3,
        codeStates['cheque_info_tab_groupe95c3'] = cheque_info_tab_groupe95c3Props,
        codeStates['setcheque_info_tab_groupe95c3'] = setcheque_info_tab_groupe95c3Props,
        codeStates['failuers_tab_header'] = failuers_tab_headerc581d,
        codeStates['setfailuers_tab_header'] = setfailuers_tab_headerc581d,
        codeStates['failuers_tab_headerc581d'] = failuers_tab_headerc581dProps,
        codeStates['setfailuers_tab_headerc581d'] = setfailuers_tab_headerc581dProps,
        codeStates['failuers_table'] = failuers_tableeb197,
        codeStates['setfailuers_table'] = setfailuers_tableeb197,
        codeStates['failuers_tableeb197'] = failuers_tableeb197Props,
        codeStates['setfailuers_tableeb197'] = setfailuers_tableeb197Props,
        codeStates['vaildation_list'] = vaildation_list64677,
        codeStates['setvaildation_list'] = setvaildation_list64677,
        codeStates['vaildation_list64677'] = vaildation_list64677Props,
        codeStates['setvaildation_list64677'] = setvaildation_list64677Props,
        codeStates['vaildation_table'] = vaildation_table6a149,
        codeStates['setvaildation_table'] = setvaildation_table6a149,
        codeStates['vaildation_table6a149'] = vaildation_table6a149Props,
        codeStates['setvaildation_table6a149'] = setvaildation_table6a149Props,
        codeStates['comment_ist'] = comment_ist501b2,
        codeStates['setcomment_ist'] = setcomment_ist501b2,
        codeStates['comment_ist501b2'] = comment_ist501b2Props,
        codeStates['setcomment_ist501b2'] = setcomment_ist501b2Props,
        codeStates['comment_table'] = comment_table9febb,
        codeStates['setcomment_table'] = setcomment_table9febb,
        codeStates['comment_table9febb'] = comment_table9febbProps,
        codeStates['setcomment_table9febb'] = setcomment_table9febbProps,
        codeStates['tran_info'] = tran_info0d144,
        codeStates['settran_info'] = settran_info0d144,
        codeStates['tran_info0d144'] = tran_info0d144Props,
        codeStates['settran_info0d144'] = settran_info0d144Props,
        codeStates['tran_info_group'] = tran_info_group8208b,
        codeStates['settran_info_group'] = settran_info_group8208b,
        codeStates['tran_info_group8208b'] = tran_info_group8208bProps,
        codeStates['settran_info_group8208b'] = settran_info_group8208bProps,
        codeStates['tran_info_table'] = tran_info_tablefb8c4,
        codeStates['settran_info_table'] = settran_info_tablefb8c4,
        codeStates['tran_info_tablefb8c4'] = tran_info_tablefb8c4Props,
        codeStates['settran_info_tablefb8c4'] = settran_info_tablefb8c4Props,
        codeStates['rejected_info'] = rejected_info2a86d,
        codeStates['setrejected_info'] = setrejected_info2a86d,
        codeStates['rejected_info2a86d'] = rejected_info2a86dProps,
        codeStates['setrejected_info2a86d'] = setrejected_info2a86dProps,
        codeStates['reject_info'] = reject_info31645,
        codeStates['setreject_info'] = setreject_info31645,
        codeStates['reject_info31645'] = reject_info31645Props,
        codeStates['setreject_info31645'] = setreject_info31645Props,
        codeStates['rejected_info_list'] = rejected_info_listbfa34,
        codeStates['setrejected_info_list'] = setrejected_info_listbfa34,
        codeStates['rejected_info_listbfa34'] = rejected_info_listbfa34Props,
        codeStates['setrejected_info_listbfa34'] = setrejected_info_listbfa34Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const cheque_info_grp7d02fRef = useRef<any>(null);
  const handleClearSearch = () => {
    cheque_info_grp7d02fRef.current?.setSearchParams();
    cheque_info_grp7d02fRef.current?.handleSearch({});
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
        !Array.isArray(cheque_info_grp7d02f) &&
        Object.keys(cheque_info_grp7d02f)?.length > 0
      ) {
        setcheque_info_grp7d02f({})
        setcheque_info_grp7d02fProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [cheque_info_grp7d02fProps?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])

  useEffect(() => {      
    handleOnload()
    handleOnChange()
  }, [cheque_info_grp7d02f])

  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 12',
        gridRow: '1 / 69',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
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
          setbatchscreenprocess_v1((pre:any)=>({...pre,_selectedGroup_:"cheque_info_grp"}))
        }}
    >
        {allowedControls.includes("cr_account") ?<TextInputcr_account   /* 9248c */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("cr_name") ?<TextInputcr_name   /* d4c8f */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dr_amount") ?<TextInputdr_amount   /* 05946 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "acc_no_details" in ButtonGoRuleData)?ButtonGoRuleData["acc_no_details"]:true) && 
          allowedControls.includes("acc_no_details")  ?            <Buttonacc_no_details tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("checkno") ?<TextInputcheckno   /* cf964 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("routingno") ?<TextInputroutingno   /* 28bd8 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("checkdigit") ?<TextInputcheckdigit   /* 98f9f */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("tran_code") ?<Dropdowntran_code   /* 5948f */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("accountno") ?<TextInputaccountno   /* a8be7 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dr_customer_name") ?<TextInputdr_customer_name   /* e5472 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("clr_house_type_combobox") ?<Dropdownclr_house_type_combobox   /* 5385e */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("customwidget") ?<CustomWidgetcustomwidget /* dd6c2 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("checkbox") ?<Checkboxcheckbox   /* 07cf6 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupcheque_info_grp
