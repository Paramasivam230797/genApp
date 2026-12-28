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
import Textcontrol_amount_text  from "./Textcontrol_amount_text";
import Texttotal_amount_text  from "./Texttotal_amount_text";
import Textcurrecy_text  from "./Textcurrecy_text";
import Textchequ_numer_text  from "./Textchequ_numer_text";
import Textcontrol_amount_vale  from "./Textcontrol_amount_vale";
import Texttaotal_aount  from "./Texttaotal_aount";
import Textcurrency  from "./Textcurrency";
import Textnumber_cheque  from "./Textnumber_cheque";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupdetails_info = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "control_amount_text",
      "total_amount_text",
      "currecy_text",
      "chequ_numer_text",
      "control_amount_vale",
      "taotal_aount",
      "currency",
      "number_cheque"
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
      "control_amount_text",
      "total_amount_text",
      "currecy_text",
      "chequ_numer_text",
      "control_amount_vale",
      "taotal_aount",
      "currency",
      "number_cheque"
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
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5be, setdetails_groupbe5be}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5beProps, setdetails_groupbe5beProps}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_text9a06a, setcontrol_amount_text9a06a}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_text9a06aProps, setcontrol_amount_text9a06aProps}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_texta1784, settotal_amount_texta1784}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_texta1784Props, settotal_amount_texta1784Props}= useContext(TotalContext) as TotalContextProps;
  const {currecy_text16cae, setcurrecy_text16cae}= useContext(TotalContext) as TotalContextProps;
  const {currecy_text16caeProps, setcurrecy_text16caeProps}= useContext(TotalContext) as TotalContextProps;
  const {chequ_numer_textc543f, setchequ_numer_textc543f}= useContext(TotalContext) as TotalContextProps;
  const {chequ_numer_textc543fProps, setchequ_numer_textc543fProps}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_valec2643, setcontrol_amount_valec2643}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_valec2643Props, setcontrol_amount_valec2643Props}= useContext(TotalContext) as TotalContextProps;
  const {taotal_aount7ee8f, settaotal_aount7ee8f}= useContext(TotalContext) as TotalContextProps;
  const {taotal_aount7ee8fProps, settaotal_aount7ee8fProps}= useContext(TotalContext) as TotalContextProps;
  const {currency3c67c, setcurrency3c67c}= useContext(TotalContext) as TotalContextProps;
  const {currency3c67cProps, setcurrency3c67cProps}= useContext(TotalContext) as TotalContextProps;
  const {number_chequeff887, setnumber_chequeff887}= useContext(TotalContext) as TotalContextProps;
  const {number_chequeff887Props, setnumber_chequeff887Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupDetailsInfo',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "86febbd1eb994d2b99a52106123325a6");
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
    setdetails_info325a6Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("control_amount_text")){
        setcontrol_amount_text9a06a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(control_amount_text9a06a?.isDisabled==null)
      {
        setcontrol_amount_text9a06a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("total_amount_text")){
        settotal_amount_texta1784((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(total_amount_texta1784?.isDisabled==null)
      {
        settotal_amount_texta1784((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("currecy_text")){
        setcurrecy_text16cae((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(currecy_text16cae?.isDisabled==null)
      {
        setcurrecy_text16cae((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("chequ_numer_text")){
        setchequ_numer_textc543f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(chequ_numer_textc543f?.isDisabled==null)
      {
        setchequ_numer_textc543f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("control_amount_vale")){
        setcontrol_amount_valec2643((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(control_amount_valec2643?.isDisabled==null)
      {
        setcontrol_amount_valec2643((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("taotal_aount")){
        settaotal_aount7ee8f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(taotal_aount7ee8f?.isDisabled==null)
      {
        settaotal_aount7ee8f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("currency")){
        setcurrency3c67c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(currency3c67c?.isDisabled==null)
      {
        setcurrency3c67c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("number_cheque")){
        setnumber_chequeff887((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(number_chequeff887?.isDisabled==null)
      {
        setnumber_chequeff887((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['control_amount_text'] = control_amount_text9a06a,
        codeStates['setcontrol_amount_text'] = setcontrol_amount_text9a06a,
        codeStates['control_amount_text9a06a'] = control_amount_text9a06aProps,
        codeStates['setcontrol_amount_text9a06a'] = setcontrol_amount_text9a06aProps,
        codeStates['total_amount_text'] = total_amount_texta1784,
        codeStates['settotal_amount_text'] = settotal_amount_texta1784,
        codeStates['total_amount_texta1784'] = total_amount_texta1784Props,
        codeStates['settotal_amount_texta1784'] = settotal_amount_texta1784Props,
        codeStates['currecy_text'] = currecy_text16cae,
        codeStates['setcurrecy_text'] = setcurrecy_text16cae,
        codeStates['currecy_text16cae'] = currecy_text16caeProps,
        codeStates['setcurrecy_text16cae'] = setcurrecy_text16caeProps,
        codeStates['chequ_numer_text'] = chequ_numer_textc543f,
        codeStates['setchequ_numer_text'] = setchequ_numer_textc543f,
        codeStates['chequ_numer_textc543f'] = chequ_numer_textc543fProps,
        codeStates['setchequ_numer_textc543f'] = setchequ_numer_textc543fProps,
        codeStates['control_amount_vale'] = control_amount_valec2643,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_valec2643,
        codeStates['control_amount_valec2643'] = control_amount_valec2643Props,
        codeStates['setcontrol_amount_valec2643'] = setcontrol_amount_valec2643Props,
        codeStates['taotal_aount'] = taotal_aount7ee8f,
        codeStates['settaotal_aount'] = settaotal_aount7ee8f,
        codeStates['taotal_aount7ee8f'] = taotal_aount7ee8fProps,
        codeStates['settaotal_aount7ee8f'] = settaotal_aount7ee8fProps,
        codeStates['currency'] = currency3c67c,
        codeStates['setcurrency'] = setcurrency3c67c,
        codeStates['currency3c67c'] = currency3c67cProps,
        codeStates['setcurrency3c67c'] = setcurrency3c67cProps,
        codeStates['number_cheque'] = number_chequeff887,
        codeStates['setnumber_cheque'] = setnumber_chequeff887,
        codeStates['number_chequeff887'] = number_chequeff887Props,
        codeStates['setnumber_chequeff887'] = setnumber_chequeff887Props,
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
  const stateEnableDisableTriggerRef = useRef(details_info325a6Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdetails_info325a6Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcontrol_amount_text9a06a((pre:any)=>({...pre,isDisabled:null}));
      // settotal_amount_texta1784((pre:any)=>({...pre,isDisabled:null}));
      // setcurrecy_text16cae((pre:any)=>({...pre,isDisabled:null}));
      // setchequ_numer_textc543f((pre:any)=>({...pre,isDisabled:null}));
      // setcontrol_amount_valec2643((pre:any)=>({...pre,isDisabled:null}));
      // settaotal_aount7ee8f((pre:any)=>({...pre,isDisabled:null}));
      // setcurrency3c67c((pre:any)=>({...pre,isDisabled:null}));
      // setnumber_chequeff887((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = details_info325a6Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = details_info325a6Props?.isDisabled === true;
      setcontrol_amount_text9a06a((pre:any)=>({...pre,isDisabled:disabled}));
      settotal_amount_texta1784((pre:any)=>({...pre,isDisabled:disabled}));
      setcurrecy_text16cae((pre:any)=>({...pre,isDisabled:disabled}));
      setchequ_numer_textc543f((pre:any)=>({...pre,isDisabled:disabled}));
      setcontrol_amount_valec2643((pre:any)=>({...pre,isDisabled:disabled}));
      settaotal_aount7ee8f((pre:any)=>({...pre,isDisabled:disabled}));
      setcurrency3c67c((pre:any)=>({...pre,isDisabled:disabled}));
      setnumber_chequeff887((pre:any)=>({...pre,isDisabled:disabled}));
},[details_info325a6Props?.isDisabled, details_info325a6Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "86febbd1eb994d2b99a52106123325a6");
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
        codeStates['control_amount_text'] = control_amount_text9a06a,
        codeStates['setcontrol_amount_text'] = setcontrol_amount_text9a06a,
        codeStates['control_amount_text9a06a'] = control_amount_text9a06aProps,
        codeStates['setcontrol_amount_text9a06a'] = setcontrol_amount_text9a06aProps,
        codeStates['total_amount_text'] = total_amount_texta1784,
        codeStates['settotal_amount_text'] = settotal_amount_texta1784,
        codeStates['total_amount_texta1784'] = total_amount_texta1784Props,
        codeStates['settotal_amount_texta1784'] = settotal_amount_texta1784Props,
        codeStates['currecy_text'] = currecy_text16cae,
        codeStates['setcurrecy_text'] = setcurrecy_text16cae,
        codeStates['currecy_text16cae'] = currecy_text16caeProps,
        codeStates['setcurrecy_text16cae'] = setcurrecy_text16caeProps,
        codeStates['chequ_numer_text'] = chequ_numer_textc543f,
        codeStates['setchequ_numer_text'] = setchequ_numer_textc543f,
        codeStates['chequ_numer_textc543f'] = chequ_numer_textc543fProps,
        codeStates['setchequ_numer_textc543f'] = setchequ_numer_textc543fProps,
        codeStates['control_amount_vale'] = control_amount_valec2643,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_valec2643,
        codeStates['control_amount_valec2643'] = control_amount_valec2643Props,
        codeStates['setcontrol_amount_valec2643'] = setcontrol_amount_valec2643Props,
        codeStates['taotal_aount'] = taotal_aount7ee8f,
        codeStates['settaotal_aount'] = settaotal_aount7ee8f,
        codeStates['taotal_aount7ee8f'] = taotal_aount7ee8fProps,
        codeStates['settaotal_aount7ee8f'] = settaotal_aount7ee8fProps,
        codeStates['currency'] = currency3c67c,
        codeStates['setcurrency'] = setcurrency3c67c,
        codeStates['currency3c67c'] = currency3c67cProps,
        codeStates['setcurrency3c67c'] = setcurrency3c67cProps,
        codeStates['number_cheque'] = number_chequeff887,
        codeStates['setnumber_cheque'] = setnumber_chequeff887,
        codeStates['number_chequeff887'] = number_chequeff887Props,
        codeStates['setnumber_chequeff887'] = setnumber_chequeff887Props,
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


  const details_info325a6Ref = useRef<any>(null);
  const handleClearSearch = () => {
    details_info325a6Ref.current?.setSearchParams();
    details_info325a6Ref.current?.handleSearch({});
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
        !Array.isArray(details_info325a6) &&
        Object.keys(details_info325a6)?.length > 0
      ) {
        setdetails_info325a6({})
        setdetails_info325a6Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [details_info325a6Props?.refresh])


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
        gridColumn: '1 / 12',
        gridRow: '79 / 99',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '5px',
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
          setbatchscreenprocess_v1((pre:any)=>({...pre,_selectedGroup_:"details_info"}))
        }}
    >
          {allowedControls.includes("control_amount_text") ?<Textcontrol_amount_text   /* 9a06a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("total_amount_text") ?<Texttotal_amount_text   /* a1784 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("currecy_text") ?<Textcurrecy_text   /* 16cae */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("chequ_numer_text") ?<Textchequ_numer_text   /* c543f */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("control_amount_vale") ?<Textcontrol_amount_vale   /* c2643 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("taotal_aount") ?<Texttaotal_aount   /* 7ee8f */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("currency") ?<Textcurrency   /* 3c67c */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("number_cheque") ?<Textnumber_cheque   /* ff887 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupdetails_info
