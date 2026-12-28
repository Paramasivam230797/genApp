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
import TextInputamount  from "./TextInputamount";
import Buttonacc_no_details  from "./Buttonacc_no_details";
import TextInputcheck_no  from "./TextInputcheck_no";
import TextInputdr_bank_code  from "./TextInputdr_bank_code";
import TextInputcheck_digit  from "./TextInputcheck_digit";
import Dropdowntran_code  from "./Dropdowntran_code";
import TextInputdr_account  from "./TextInputdr_account";
import TextInputdr_name  from "./TextInputdr_name";
import Checkboxcheckbox  from "./Checkboxcheckbox";
import TextInputuuid  from "./TextInputuuid";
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
      "cr_account",
      "cr_name",
      "amount",
      "acc_no_details",
      "check_no",
      "dr_bank_code",
      "check_digit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox",
      "uuid"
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
    "readOnlyControls": [
      "cr_account",
      "cr_name",
      "amount",
      "acc_no_details",
      "check_no",
      "dr_bank_code",
      "check_digit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox"
    ]
  },
  "Operational Officer": {
    "allowedControls": [
      "cr_account",
      "cr_name",
      "amount",
      "acc_no_details",
      "check_no",
      "dr_bank_code",
      "check_digit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox",
      "uuid"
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
    "readOnlyControls": [
      "cr_account",
      "cr_name",
      "amount",
      "acc_no_details",
      "check_no",
      "dr_bank_code",
      "check_digit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox"
    ]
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
  const {cr_account22ad9, setcr_account22ad9}= useContext(TotalContext) as TotalContextProps;
  const {cr_account22ad9Props, setcr_account22ad9Props}= useContext(TotalContext) as TotalContextProps;
  const {cr_name211e1, setcr_name211e1}= useContext(TotalContext) as TotalContextProps;
  const {cr_name211e1Props, setcr_name211e1Props}= useContext(TotalContext) as TotalContextProps;
  const {amountadcb0, setamountadcb0}= useContext(TotalContext) as TotalContextProps;
  const {amountadcb0Props, setamountadcb0Props}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details15a83, setacc_no_details15a83}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details15a83Props, setacc_no_details15a83Props}= useContext(TotalContext) as TotalContextProps;
  const {check_no409c3, setcheck_no409c3}= useContext(TotalContext) as TotalContextProps;
  const {check_no409c3Props, setcheck_no409c3Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_bank_codecc791, setdr_bank_codecc791}= useContext(TotalContext) as TotalContextProps;
  const {dr_bank_codecc791Props, setdr_bank_codecc791Props}= useContext(TotalContext) as TotalContextProps;
  const {check_digit405e7, setcheck_digit405e7}= useContext(TotalContext) as TotalContextProps;
  const {check_digit405e7Props, setcheck_digit405e7Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_code7b520, settran_code7b520}= useContext(TotalContext) as TotalContextProps;
  const {tran_code7b520Props, settran_code7b520Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_account482d0, setdr_account482d0}= useContext(TotalContext) as TotalContextProps;
  const {dr_account482d0Props, setdr_account482d0Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_name77e0c, setdr_name77e0c}= useContext(TotalContext) as TotalContextProps;
  const {dr_name77e0cProps, setdr_name77e0cProps}= useContext(TotalContext) as TotalContextProps;
  const {checkbox0002d, setcheckbox0002d}= useContext(TotalContext) as TotalContextProps;
  const {checkbox0002dProps, setcheckbox0002dProps}= useContext(TotalContext) as TotalContextProps;
  const {uuidc486a, setuuidc486a}= useContext(TotalContext) as TotalContextProps;
  const {uuidc486aProps, setuuidc486aProps}= useContext(TotalContext) as TotalContextProps;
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
  const {dynamicactionsaac7b, setdynamicactionsaac7b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7bProps, setdynamicactionsaac7bProps}= useContext(TotalContext) as TotalContextProps;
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "50f332d59f651385fe4588c1429af3b6");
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
    setcheque_info_grpaf3b6Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("cr_account")){
        setcr_account22ad9((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_account22ad9?.isDisabled==null)
      {
        setcr_account22ad9((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_name")){
        setcr_name211e1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_name211e1?.isDisabled==null)
      {
        setcr_name211e1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount")){
        setamountadcb0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amountadcb0?.isDisabled==null)
      {
        setamountadcb0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("acc_no_details")){
        setacc_no_details15a83((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(acc_no_details15a83?.isDisabled==null)
      {
        setacc_no_details15a83((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("check_no")){
        setcheck_no409c3((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(check_no409c3?.isDisabled==null)
      {
        setcheck_no409c3((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_bank_code")){
        setdr_bank_codecc791((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_bank_codecc791?.isDisabled==null)
      {
        setdr_bank_codecc791((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("check_digit")){
        setcheck_digit405e7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(check_digit405e7?.isDisabled==null)
      {
        setcheck_digit405e7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("tran_code")){
        settran_code7b520((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(tran_code7b520?.isDisabled==null)
      {
        settran_code7b520((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_account")){
        setdr_account482d0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_account482d0?.isDisabled==null)
      {
        setdr_account482d0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_name")){
        setdr_name77e0c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_name77e0c?.isDisabled==null)
      {
        setdr_name77e0c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkbox")){
        setcheckbox0002d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkbox0002d?.isDisabled==null)
      {
        setcheckbox0002d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("uuid")){
        setuuidc486a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(uuidc486a?.isDisabled==null)
      {
        setuuidc486a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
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
        codeStates['cr_account'] = cr_account22ad9,
        codeStates['setcr_account'] = setcr_account22ad9,
        codeStates['cr_account22ad9'] = cr_account22ad9Props,
        codeStates['setcr_account22ad9'] = setcr_account22ad9Props,
        codeStates['cr_name'] = cr_name211e1,
        codeStates['setcr_name'] = setcr_name211e1,
        codeStates['cr_name211e1'] = cr_name211e1Props,
        codeStates['setcr_name211e1'] = setcr_name211e1Props,
        codeStates['amount'] = amountadcb0,
        codeStates['setamount'] = setamountadcb0,
        codeStates['amountadcb0'] = amountadcb0Props,
        codeStates['setamountadcb0'] = setamountadcb0Props,
        codeStates['acc_no_details'] = acc_no_details15a83,
        codeStates['setacc_no_details'] = setacc_no_details15a83,
        codeStates['acc_no_details15a83'] = acc_no_details15a83Props,
        codeStates['setacc_no_details15a83'] = setacc_no_details15a83Props,
        codeStates['check_no'] = check_no409c3,
        codeStates['setcheck_no'] = setcheck_no409c3,
        codeStates['check_no409c3'] = check_no409c3Props,
        codeStates['setcheck_no409c3'] = setcheck_no409c3Props,
        codeStates['dr_bank_code'] = dr_bank_codecc791,
        codeStates['setdr_bank_code'] = setdr_bank_codecc791,
        codeStates['dr_bank_codecc791'] = dr_bank_codecc791Props,
        codeStates['setdr_bank_codecc791'] = setdr_bank_codecc791Props,
        codeStates['check_digit'] = check_digit405e7,
        codeStates['setcheck_digit'] = setcheck_digit405e7,
        codeStates['check_digit405e7'] = check_digit405e7Props,
        codeStates['setcheck_digit405e7'] = setcheck_digit405e7Props,
        codeStates['tran_code'] = tran_code7b520,
        codeStates['settran_code'] = settran_code7b520,
        codeStates['tran_code7b520'] = tran_code7b520Props,
        codeStates['settran_code7b520'] = settran_code7b520Props,
        codeStates['dr_account'] = dr_account482d0,
        codeStates['setdr_account'] = setdr_account482d0,
        codeStates['dr_account482d0'] = dr_account482d0Props,
        codeStates['setdr_account482d0'] = setdr_account482d0Props,
        codeStates['dr_name'] = dr_name77e0c,
        codeStates['setdr_name'] = setdr_name77e0c,
        codeStates['dr_name77e0c'] = dr_name77e0cProps,
        codeStates['setdr_name77e0c'] = setdr_name77e0cProps,
        codeStates['checkbox'] = checkbox0002d,
        codeStates['setcheckbox'] = setcheckbox0002d,
        codeStates['checkbox0002d'] = checkbox0002dProps,
        codeStates['setcheckbox0002d'] = setcheckbox0002dProps,
        codeStates['uuid'] = uuidc486a,
        codeStates['setuuid'] = setuuidc486a,
        codeStates['uuidc486a'] = uuidc486aProps,
        codeStates['setuuidc486a'] = setuuidc486aProps,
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
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(cheque_info_grpaf3b6Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcheque_info_grpaf3b6Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcr_account22ad9((pre:any)=>({...pre,isDisabled:null}));
      // setcr_name211e1((pre:any)=>({...pre,isDisabled:null}));
      // setamountadcb0((pre:any)=>({...pre,isDisabled:null}));
      // setacc_no_details15a83((pre:any)=>({...pre,isDisabled:null}));
      // setcheck_no409c3((pre:any)=>({...pre,isDisabled:null}));
      // setdr_bank_codecc791((pre:any)=>({...pre,isDisabled:null}));
      // setcheck_digit405e7((pre:any)=>({...pre,isDisabled:null}));
      // settran_code7b520((pre:any)=>({...pre,isDisabled:null}));
      // setdr_account482d0((pre:any)=>({...pre,isDisabled:null}));
      // setdr_name77e0c((pre:any)=>({...pre,isDisabled:null}));
      // setcheckbox0002d((pre:any)=>({...pre,isDisabled:null}));
      // setuuidc486a((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = cheque_info_grpaf3b6Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = cheque_info_grpaf3b6Props?.isDisabled === true;
      setcr_account22ad9((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_name211e1((pre:any)=>({...pre,isDisabled:disabled}));
      setamountadcb0((pre:any)=>({...pre,isDisabled:disabled}));
      setacc_no_details15a83((pre:any)=>({...pre,isDisabled:disabled}));
      setcheck_no409c3((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_bank_codecc791((pre:any)=>({...pre,isDisabled:disabled}));
      setcheck_digit405e7((pre:any)=>({...pre,isDisabled:disabled}));
      settran_code7b520((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_account482d0((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_name77e0c((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckbox0002d((pre:any)=>({...pre,isDisabled:disabled}));
      setuuidc486a((pre:any)=>({...pre,isDisabled:disabled}));
},[cheque_info_grpaf3b6Props?.isDisabled, cheque_info_grpaf3b6Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "50f332d59f651385fe4588c1429af3b6");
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
      setdynamic_button_group023b8((prev:any) => ({ ...prev, ...cheque_info_grpaf3b6 }));
      // copyFormData for group
      setdynamicactionsaac7b((prev:any) => ({ ...prev, ...cheque_info_grpaf3b6 }));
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
        codeStates['cr_account'] = cr_account22ad9,
        codeStates['setcr_account'] = setcr_account22ad9,
        codeStates['cr_account22ad9'] = cr_account22ad9Props,
        codeStates['setcr_account22ad9'] = setcr_account22ad9Props,
        codeStates['cr_name'] = cr_name211e1,
        codeStates['setcr_name'] = setcr_name211e1,
        codeStates['cr_name211e1'] = cr_name211e1Props,
        codeStates['setcr_name211e1'] = setcr_name211e1Props,
        codeStates['amount'] = amountadcb0,
        codeStates['setamount'] = setamountadcb0,
        codeStates['amountadcb0'] = amountadcb0Props,
        codeStates['setamountadcb0'] = setamountadcb0Props,
        codeStates['acc_no_details'] = acc_no_details15a83,
        codeStates['setacc_no_details'] = setacc_no_details15a83,
        codeStates['acc_no_details15a83'] = acc_no_details15a83Props,
        codeStates['setacc_no_details15a83'] = setacc_no_details15a83Props,
        codeStates['check_no'] = check_no409c3,
        codeStates['setcheck_no'] = setcheck_no409c3,
        codeStates['check_no409c3'] = check_no409c3Props,
        codeStates['setcheck_no409c3'] = setcheck_no409c3Props,
        codeStates['dr_bank_code'] = dr_bank_codecc791,
        codeStates['setdr_bank_code'] = setdr_bank_codecc791,
        codeStates['dr_bank_codecc791'] = dr_bank_codecc791Props,
        codeStates['setdr_bank_codecc791'] = setdr_bank_codecc791Props,
        codeStates['check_digit'] = check_digit405e7,
        codeStates['setcheck_digit'] = setcheck_digit405e7,
        codeStates['check_digit405e7'] = check_digit405e7Props,
        codeStates['setcheck_digit405e7'] = setcheck_digit405e7Props,
        codeStates['tran_code'] = tran_code7b520,
        codeStates['settran_code'] = settran_code7b520,
        codeStates['tran_code7b520'] = tran_code7b520Props,
        codeStates['settran_code7b520'] = settran_code7b520Props,
        codeStates['dr_account'] = dr_account482d0,
        codeStates['setdr_account'] = setdr_account482d0,
        codeStates['dr_account482d0'] = dr_account482d0Props,
        codeStates['setdr_account482d0'] = setdr_account482d0Props,
        codeStates['dr_name'] = dr_name77e0c,
        codeStates['setdr_name'] = setdr_name77e0c,
        codeStates['dr_name77e0c'] = dr_name77e0cProps,
        codeStates['setdr_name77e0c'] = setdr_name77e0cProps,
        codeStates['checkbox'] = checkbox0002d,
        codeStates['setcheckbox'] = setcheckbox0002d,
        codeStates['checkbox0002d'] = checkbox0002dProps,
        codeStates['setcheckbox0002d'] = setcheckbox0002dProps,
        codeStates['uuid'] = uuidc486a,
        codeStates['setuuid'] = setuuidc486a,
        codeStates['uuidc486a'] = uuidc486aProps,
        codeStates['setuuidc486a'] = setuuidc486aProps,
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
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const cheque_info_grpaf3b6Ref = useRef<any>(null);
  const handleClearSearch = () => {
    cheque_info_grpaf3b6Ref.current?.setSearchParams();
    cheque_info_grpaf3b6Ref.current?.handleSearch({});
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
        !Array.isArray(cheque_info_grpaf3b6) &&
        Object.keys(cheque_info_grpaf3b6)?.length > 0
      ) {
        setcheque_info_grpaf3b6({})
        setcheque_info_grpaf3b6Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [cheque_info_grpaf3b6Props?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])

  useEffect(() => {      
    handleOnload()
    handleOnChange()
  }, [cheque_info_grpaf3b6])

  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 12',
        gridRow: '1 / 91',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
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
          settransactionmanagement_v1((pre:any)=>({...pre,_selectedGroup_:"cheque_info_grp"}))
        }}
    >
        {allowedControls.includes("cr_account") ?<TextInputcr_account   /* 22ad9 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("cr_name") ?<TextInputcr_name   /* 211e1 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("amount") ?<TextInputamount   /* adcb0 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "acc_no_details" in ButtonGoRuleData)?ButtonGoRuleData["acc_no_details"]:true) && 
          allowedControls.includes("acc_no_details")  ?            <Buttonacc_no_details tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("check_no") ?<TextInputcheck_no   /* 409c3 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dr_bank_code") ?<TextInputdr_bank_code   /* cc791 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("check_digit") ?<TextInputcheck_digit   /* 405e7 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("tran_code") ?<Dropdowntran_code   /* 7b520 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("dr_account") ?<TextInputdr_account   /* 482d0 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dr_name") ?<TextInputdr_name   /* 77e0c */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("checkbox") ?<Checkboxcheckbox   /* 0002d */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("uuid") ?<TextInputuuid   /* c486a */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupcheque_info_grp
