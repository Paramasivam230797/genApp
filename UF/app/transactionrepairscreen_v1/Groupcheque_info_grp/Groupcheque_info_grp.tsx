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
import TextInputcheckno  from "./TextInputcheckno";
import TextInputroutingno  from "./TextInputroutingno";
import TextInputcheckdigit  from "./TextInputcheckdigit";
import Dropdowntran_code  from "./Dropdowntran_code";
import TextInputdr_account  from "./TextInputdr_account";
import TextInputdr_name  from "./TextInputdr_name";
import Checkboxcheckbox  from "./Checkboxcheckbox";
import CustomWidgetsignature_screen  from "./CustomWidgetsignature_screen";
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
  const {dfd_commentlist_v1Props, setdfd_commentlist_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "checkno",
      "routingno",
      "checkdigit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox",
      "signature_screen",
      "uuid"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "cheque_info_grp",
      "check_scan_group",
      "cheque_info_group",
      "cheque_info_tab_group",
      "tran_ist",
      "tran_table",
      "comment_list",
      "comment_table",
      "validation_list",
      "validation_table",
      "tran_info",
      "tran_info_group",
      "tran_info_table",
      "comment_info",
      "cmt_info_group",
      "cmt_info_table",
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
      "amount",
      "acc_no_details",
      "checkno",
      "routingno",
      "checkdigit",
      "tran_code",
      "dr_account",
      "dr_name",
      "checkbox",
      "signature_screen",
      "uuid"
    ],
    "allowedGroups": [
      "canvas",
      "group",
      "transaction_tab_group",
      "dynamic_button_group",
      "cheque_info",
      "cheque_info_grp",
      "check_scan_group",
      "cheque_info_group",
      "cheque_info_tab_group",
      "tran_ist",
      "tran_table",
      "comment_list",
      "comment_table",
      "validation_list",
      "validation_table",
      "tran_info",
      "tran_info_group",
      "tran_info_table",
      "comment_info",
      "cmt_info_group",
      "cmt_info_table",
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
  const {group56f6c, setgroup56f6c}= useContext(TotalContext) as TotalContextProps;
  const {group56f6cProps, setgroup56f6cProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7, settransaction_tab_group281e7}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7Props, settransaction_tab_group281e7Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab, setdynamic_button_group08eab}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eabProps, setdynamic_button_group08eabProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32be, setcheque_infoa32be}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32beProps, setcheque_infoa32beProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197eProps, setcheque_info_grp6197eProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_accountcfde3, setcr_accountcfde3}= useContext(TotalContext) as TotalContextProps;
  const {cr_accountcfde3Props, setcr_accountcfde3Props}= useContext(TotalContext) as TotalContextProps;
  const {cr_name5b716, setcr_name5b716}= useContext(TotalContext) as TotalContextProps;
  const {cr_name5b716Props, setcr_name5b716Props}= useContext(TotalContext) as TotalContextProps;
  const {amount611e0, setamount611e0}= useContext(TotalContext) as TotalContextProps;
  const {amount611e0Props, setamount611e0Props}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details625b1, setacc_no_details625b1}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details625b1Props, setacc_no_details625b1Props}= useContext(TotalContext) as TotalContextProps;
  const {checknob551c, setchecknob551c}= useContext(TotalContext) as TotalContextProps;
  const {checknob551cProps, setchecknob551cProps}= useContext(TotalContext) as TotalContextProps;
  const {routingnoe9033, setroutingnoe9033}= useContext(TotalContext) as TotalContextProps;
  const {routingnoe9033Props, setroutingnoe9033Props}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit35901, setcheckdigit35901}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit35901Props, setcheckdigit35901Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_code01360, settran_code01360}= useContext(TotalContext) as TotalContextProps;
  const {tran_code01360Props, settran_code01360Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_account955c6, setdr_account955c6}= useContext(TotalContext) as TotalContextProps;
  const {dr_account955c6Props, setdr_account955c6Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_name3871c, setdr_name3871c}= useContext(TotalContext) as TotalContextProps;
  const {dr_name3871cProps, setdr_name3871cProps}= useContext(TotalContext) as TotalContextProps;
  const {checkboxa7be4, setcheckboxa7be4}= useContext(TotalContext) as TotalContextProps;
  const {checkboxa7be4Props, setcheckboxa7be4Props}= useContext(TotalContext) as TotalContextProps;
  const {signature_screen8ed0c, setsignature_screen8ed0c}= useContext(TotalContext) as TotalContextProps;
  const {signature_screen8ed0cProps, setsignature_screen8ed0cProps}= useContext(TotalContext) as TotalContextProps;
  const {uuidd922b, setuuidd922b}= useContext(TotalContext) as TotalContextProps;
  const {uuidd922bProps, setuuidd922bProps}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764, setcheck_scan_groupfd764}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764Props, setcheck_scan_groupfd764Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049, setcheque_info_group81049}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049Props, setcheque_info_group81049Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8bProps, setcheque_info_tab_group0db8bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3, settran_ist1bee3}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3Props, settran_ist1bee3Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382, settran_table31382}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382Props, settran_table31382Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406, setcomment_list0c406}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406Props, setcomment_list0c406Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dab, setcomment_table44dab}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dabProps, setcomment_table44dabProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586, setvalidation_list36586}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586Props, setvalidation_list36586Props}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518, setvalidation_tablea1518}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518Props, setvalidation_tablea1518Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60, settran_infoc1a60}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60Props, settran_infoc1a60Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842f, settran_info_group1842f}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842fProps, settran_info_group1842fProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5, settran_info_table1bad5}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5Props, settran_info_table1bad5Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34a, setcomment_info3a34a}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34aProps, setcomment_info3a34aProps}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20, setcmt_info_group83d20}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20Props, setcmt_info_group83d20Props}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1f, setcmt_info_table23e1f}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1fProps, setcmt_info_table23e1fProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2, setrejected_info005b2}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2Props, setrejected_info005b2Props}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772, setreject_info89772}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772Props, setreject_info89772Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06, setrejected_info_list54c06}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06Props, setrejected_info_list54c06Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {transactionrepairscreen_v1, settransactionrepairscreen_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1',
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "716fb03211d746ad50dace9fd5f6197e");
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
    setcheque_info_grp6197eProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("cr_account")){
        setcr_accountcfde3((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_accountcfde3?.isDisabled==null)
      {
        setcr_accountcfde3((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_name")){
        setcr_name5b716((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_name5b716?.isDisabled==null)
      {
        setcr_name5b716((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount")){
        setamount611e0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount611e0?.isDisabled==null)
      {
        setamount611e0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("acc_no_details")){
        setacc_no_details625b1((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(acc_no_details625b1?.isDisabled==null)
      {
        setacc_no_details625b1((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkno")){
        setchecknob551c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checknob551c?.isDisabled==null)
      {
        setchecknob551c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("routingno")){
        setroutingnoe9033((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(routingnoe9033?.isDisabled==null)
      {
        setroutingnoe9033((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkdigit")){
        setcheckdigit35901((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkdigit35901?.isDisabled==null)
      {
        setcheckdigit35901((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("tran_code")){
        settran_code01360((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(tran_code01360?.isDisabled==null)
      {
        settran_code01360((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_account")){
        setdr_account955c6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_account955c6?.isDisabled==null)
      {
        setdr_account955c6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_name")){
        setdr_name3871c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_name3871c?.isDisabled==null)
      {
        setdr_name3871c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkbox")){
        setcheckboxa7be4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkboxa7be4?.isDisabled==null)
      {
        setcheckboxa7be4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("signature_screen")){
        setsignature_screen8ed0c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(signature_screen8ed0c?.isDisabled==null)
      {
        setsignature_screen8ed0c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("uuid")){
        setuuidd922b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(uuidd922b?.isDisabled==null)
      {
        setuuidd922b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = group56f6c,
        codeStates['setgroup'] = setgroup56f6c,
        codeStates['group56f6c'] = group56f6cProps,
        codeStates['setgroup56f6c'] = setgroup56f6cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group281e7,
        codeStates['settransaction_tab_group'] = settransaction_tab_group281e7,
        codeStates['transaction_tab_group281e7'] = transaction_tab_group281e7Props,
        codeStates['settransaction_tab_group281e7'] = settransaction_tab_group281e7Props,
        codeStates['dynamic_button_group'] = dynamic_button_group08eab,
        codeStates['setdynamic_button_group'] = setdynamic_button_group08eab,
        codeStates['dynamic_button_group08eab'] = dynamic_button_group08eabProps,
        codeStates['setdynamic_button_group08eab'] = setdynamic_button_group08eabProps,
        codeStates['cheque_info'] = cheque_infoa32be,
        codeStates['setcheque_info'] = setcheque_infoa32be,
        codeStates['cheque_infoa32be'] = cheque_infoa32beProps,
        codeStates['setcheque_infoa32be'] = setcheque_infoa32beProps,
        codeStates['cheque_info_grp'] = cheque_info_grp6197e,
        codeStates['setcheque_info_grp'] = setcheque_info_grp6197e,
        codeStates['cheque_info_grp6197e'] = cheque_info_grp6197eProps,
        codeStates['setcheque_info_grp6197e'] = setcheque_info_grp6197eProps,
        codeStates['cr_account'] = cr_accountcfde3,
        codeStates['setcr_account'] = setcr_accountcfde3,
        codeStates['cr_accountcfde3'] = cr_accountcfde3Props,
        codeStates['setcr_accountcfde3'] = setcr_accountcfde3Props,
        codeStates['cr_name'] = cr_name5b716,
        codeStates['setcr_name'] = setcr_name5b716,
        codeStates['cr_name5b716'] = cr_name5b716Props,
        codeStates['setcr_name5b716'] = setcr_name5b716Props,
        codeStates['amount'] = amount611e0,
        codeStates['setamount'] = setamount611e0,
        codeStates['amount611e0'] = amount611e0Props,
        codeStates['setamount611e0'] = setamount611e0Props,
        codeStates['acc_no_details'] = acc_no_details625b1,
        codeStates['setacc_no_details'] = setacc_no_details625b1,
        codeStates['acc_no_details625b1'] = acc_no_details625b1Props,
        codeStates['setacc_no_details625b1'] = setacc_no_details625b1Props,
        codeStates['checkno'] = checknob551c,
        codeStates['setcheckno'] = setchecknob551c,
        codeStates['checknob551c'] = checknob551cProps,
        codeStates['setchecknob551c'] = setchecknob551cProps,
        codeStates['routingno'] = routingnoe9033,
        codeStates['setroutingno'] = setroutingnoe9033,
        codeStates['routingnoe9033'] = routingnoe9033Props,
        codeStates['setroutingnoe9033'] = setroutingnoe9033Props,
        codeStates['checkdigit'] = checkdigit35901,
        codeStates['setcheckdigit'] = setcheckdigit35901,
        codeStates['checkdigit35901'] = checkdigit35901Props,
        codeStates['setcheckdigit35901'] = setcheckdigit35901Props,
        codeStates['tran_code'] = tran_code01360,
        codeStates['settran_code'] = settran_code01360,
        codeStates['tran_code01360'] = tran_code01360Props,
        codeStates['settran_code01360'] = settran_code01360Props,
        codeStates['dr_account'] = dr_account955c6,
        codeStates['setdr_account'] = setdr_account955c6,
        codeStates['dr_account955c6'] = dr_account955c6Props,
        codeStates['setdr_account955c6'] = setdr_account955c6Props,
        codeStates['dr_name'] = dr_name3871c,
        codeStates['setdr_name'] = setdr_name3871c,
        codeStates['dr_name3871c'] = dr_name3871cProps,
        codeStates['setdr_name3871c'] = setdr_name3871cProps,
        codeStates['checkbox'] = checkboxa7be4,
        codeStates['setcheckbox'] = setcheckboxa7be4,
        codeStates['checkboxa7be4'] = checkboxa7be4Props,
        codeStates['setcheckboxa7be4'] = setcheckboxa7be4Props,
        codeStates['signature_screen'] = signature_screen8ed0c,
        codeStates['setsignature_screen'] = setsignature_screen8ed0c,
        codeStates['signature_screen8ed0c'] = signature_screen8ed0cProps,
        codeStates['setsignature_screen8ed0c'] = setsignature_screen8ed0cProps,
        codeStates['uuid'] = uuidd922b,
        codeStates['setuuid'] = setuuidd922b,
        codeStates['uuidd922b'] = uuidd922bProps,
        codeStates['setuuidd922b'] = setuuidd922bProps,
        codeStates['check_scan_group'] = check_scan_groupfd764,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764,
        codeStates['check_scan_groupfd764'] = check_scan_groupfd764Props,
        codeStates['setcheck_scan_groupfd764'] = setcheck_scan_groupfd764Props,
        codeStates['cheque_info_group'] = cheque_info_group81049,
        codeStates['setcheque_info_group'] = setcheque_info_group81049,
        codeStates['cheque_info_group81049'] = cheque_info_group81049Props,
        codeStates['setcheque_info_group81049'] = setcheque_info_group81049Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_group0db8b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_group0db8b,
        codeStates['cheque_info_tab_group0db8b'] = cheque_info_tab_group0db8bProps,
        codeStates['setcheque_info_tab_group0db8b'] = setcheque_info_tab_group0db8bProps,
        codeStates['tran_ist'] = tran_ist1bee3,
        codeStates['settran_ist'] = settran_ist1bee3,
        codeStates['tran_ist1bee3'] = tran_ist1bee3Props,
        codeStates['settran_ist1bee3'] = settran_ist1bee3Props,
        codeStates['tran_table'] = tran_table31382,
        codeStates['settran_table'] = settran_table31382,
        codeStates['tran_table31382'] = tran_table31382Props,
        codeStates['settran_table31382'] = settran_table31382Props,
        codeStates['comment_list'] = comment_list0c406,
        codeStates['setcomment_list'] = setcomment_list0c406,
        codeStates['comment_list0c406'] = comment_list0c406Props,
        codeStates['setcomment_list0c406'] = setcomment_list0c406Props,
        codeStates['comment_table'] = comment_table44dab,
        codeStates['setcomment_table'] = setcomment_table44dab,
        codeStates['comment_table44dab'] = comment_table44dabProps,
        codeStates['setcomment_table44dab'] = setcomment_table44dabProps,
        codeStates['validation_list'] = validation_list36586,
        codeStates['setvalidation_list'] = setvalidation_list36586,
        codeStates['validation_list36586'] = validation_list36586Props,
        codeStates['setvalidation_list36586'] = setvalidation_list36586Props,
        codeStates['validation_table'] = validation_tablea1518,
        codeStates['setvalidation_table'] = setvalidation_tablea1518,
        codeStates['validation_tablea1518'] = validation_tablea1518Props,
        codeStates['setvalidation_tablea1518'] = setvalidation_tablea1518Props,
        codeStates['tran_info'] = tran_infoc1a60,
        codeStates['settran_info'] = settran_infoc1a60,
        codeStates['tran_infoc1a60'] = tran_infoc1a60Props,
        codeStates['settran_infoc1a60'] = settran_infoc1a60Props,
        codeStates['tran_info_group'] = tran_info_group1842f,
        codeStates['settran_info_group'] = settran_info_group1842f,
        codeStates['tran_info_group1842f'] = tran_info_group1842fProps,
        codeStates['settran_info_group1842f'] = settran_info_group1842fProps,
        codeStates['tran_info_table'] = tran_info_table1bad5,
        codeStates['settran_info_table'] = settran_info_table1bad5,
        codeStates['tran_info_table1bad5'] = tran_info_table1bad5Props,
        codeStates['settran_info_table1bad5'] = settran_info_table1bad5Props,
        codeStates['comment_info'] = comment_info3a34a,
        codeStates['setcomment_info'] = setcomment_info3a34a,
        codeStates['comment_info3a34a'] = comment_info3a34aProps,
        codeStates['setcomment_info3a34a'] = setcomment_info3a34aProps,
        codeStates['cmt_info_group'] = cmt_info_group83d20,
        codeStates['setcmt_info_group'] = setcmt_info_group83d20,
        codeStates['cmt_info_group83d20'] = cmt_info_group83d20Props,
        codeStates['setcmt_info_group83d20'] = setcmt_info_group83d20Props,
        codeStates['cmt_info_table'] = cmt_info_table23e1f,
        codeStates['setcmt_info_table'] = setcmt_info_table23e1f,
        codeStates['cmt_info_table23e1f'] = cmt_info_table23e1fProps,
        codeStates['setcmt_info_table23e1f'] = setcmt_info_table23e1fProps,
        codeStates['rejected_info'] = rejected_info005b2,
        codeStates['setrejected_info'] = setrejected_info005b2,
        codeStates['rejected_info005b2'] = rejected_info005b2Props,
        codeStates['setrejected_info005b2'] = setrejected_info005b2Props,
        codeStates['reject_info'] = reject_info89772,
        codeStates['setreject_info'] = setreject_info89772,
        codeStates['reject_info89772'] = reject_info89772Props,
        codeStates['setreject_info89772'] = setreject_info89772Props,
        codeStates['rejected_info_list'] = rejected_info_list54c06,
        codeStates['setrejected_info_list'] = setrejected_info_list54c06,
        codeStates['rejected_info_list54c06'] = rejected_info_list54c06Props,
        codeStates['setrejected_info_list54c06'] = setrejected_info_list54c06Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(cheque_info_grp6197eProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setcheque_info_grp6197eProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setcr_accountcfde3((pre:any)=>({...pre,isDisabled:null}));
      // setcr_name5b716((pre:any)=>({...pre,isDisabled:null}));
      // setamount611e0((pre:any)=>({...pre,isDisabled:null}));
      // setacc_no_details625b1((pre:any)=>({...pre,isDisabled:null}));
      // setchecknob551c((pre:any)=>({...pre,isDisabled:null}));
      // setroutingnoe9033((pre:any)=>({...pre,isDisabled:null}));
      // setcheckdigit35901((pre:any)=>({...pre,isDisabled:null}));
      // settran_code01360((pre:any)=>({...pre,isDisabled:null}));
      // setdr_account955c6((pre:any)=>({...pre,isDisabled:null}));
      // setdr_name3871c((pre:any)=>({...pre,isDisabled:null}));
      // setcheckboxa7be4((pre:any)=>({...pre,isDisabled:null}));
      // setsignature_screen8ed0c((pre:any)=>({...pre,isDisabled:null}));
      // setuuidd922b((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = cheque_info_grp6197eProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = cheque_info_grp6197eProps?.isDisabled === true;
      setcr_accountcfde3((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_name5b716((pre:any)=>({...pre,isDisabled:disabled}));
      setamount611e0((pre:any)=>({...pre,isDisabled:disabled}));
      setacc_no_details625b1((pre:any)=>({...pre,isDisabled:disabled}));
      setchecknob551c((pre:any)=>({...pre,isDisabled:disabled}));
      setroutingnoe9033((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckdigit35901((pre:any)=>({...pre,isDisabled:disabled}));
      settran_code01360((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_account955c6((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_name3871c((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckboxa7be4((pre:any)=>({...pre,isDisabled:disabled}));
      setsignature_screen8ed0c((pre:any)=>({...pre,isDisabled:disabled}));
      setuuidd922b((pre:any)=>({...pre,isDisabled:disabled}));
},[cheque_info_grp6197eProps?.isDisabled, cheque_info_grp6197eProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "716fb03211d746ad50dace9fd5f6197e");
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
      setdynamic_button_group08eab((prev:any) => ({ ...prev, ...cheque_info_grp6197e }));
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
        codeStates['group'] = group56f6c,
        codeStates['setgroup'] = setgroup56f6c,
        codeStates['group56f6c'] = group56f6cProps,
        codeStates['setgroup56f6c'] = setgroup56f6cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group281e7,
        codeStates['settransaction_tab_group'] = settransaction_tab_group281e7,
        codeStates['transaction_tab_group281e7'] = transaction_tab_group281e7Props,
        codeStates['settransaction_tab_group281e7'] = settransaction_tab_group281e7Props,
        codeStates['dynamic_button_group'] = dynamic_button_group08eab,
        codeStates['setdynamic_button_group'] = setdynamic_button_group08eab,
        codeStates['dynamic_button_group08eab'] = dynamic_button_group08eabProps,
        codeStates['setdynamic_button_group08eab'] = setdynamic_button_group08eabProps,
        codeStates['cheque_info'] = cheque_infoa32be,
        codeStates['setcheque_info'] = setcheque_infoa32be,
        codeStates['cheque_infoa32be'] = cheque_infoa32beProps,
        codeStates['setcheque_infoa32be'] = setcheque_infoa32beProps,
        codeStates['cheque_info_grp'] = cheque_info_grp6197e,
        codeStates['setcheque_info_grp'] = setcheque_info_grp6197e,
        codeStates['cheque_info_grp6197e'] = cheque_info_grp6197eProps,
        codeStates['setcheque_info_grp6197e'] = setcheque_info_grp6197eProps,
        codeStates['cr_account'] = cr_accountcfde3,
        codeStates['setcr_account'] = setcr_accountcfde3,
        codeStates['cr_accountcfde3'] = cr_accountcfde3Props,
        codeStates['setcr_accountcfde3'] = setcr_accountcfde3Props,
        codeStates['cr_name'] = cr_name5b716,
        codeStates['setcr_name'] = setcr_name5b716,
        codeStates['cr_name5b716'] = cr_name5b716Props,
        codeStates['setcr_name5b716'] = setcr_name5b716Props,
        codeStates['amount'] = amount611e0,
        codeStates['setamount'] = setamount611e0,
        codeStates['amount611e0'] = amount611e0Props,
        codeStates['setamount611e0'] = setamount611e0Props,
        codeStates['acc_no_details'] = acc_no_details625b1,
        codeStates['setacc_no_details'] = setacc_no_details625b1,
        codeStates['acc_no_details625b1'] = acc_no_details625b1Props,
        codeStates['setacc_no_details625b1'] = setacc_no_details625b1Props,
        codeStates['checkno'] = checknob551c,
        codeStates['setcheckno'] = setchecknob551c,
        codeStates['checknob551c'] = checknob551cProps,
        codeStates['setchecknob551c'] = setchecknob551cProps,
        codeStates['routingno'] = routingnoe9033,
        codeStates['setroutingno'] = setroutingnoe9033,
        codeStates['routingnoe9033'] = routingnoe9033Props,
        codeStates['setroutingnoe9033'] = setroutingnoe9033Props,
        codeStates['checkdigit'] = checkdigit35901,
        codeStates['setcheckdigit'] = setcheckdigit35901,
        codeStates['checkdigit35901'] = checkdigit35901Props,
        codeStates['setcheckdigit35901'] = setcheckdigit35901Props,
        codeStates['tran_code'] = tran_code01360,
        codeStates['settran_code'] = settran_code01360,
        codeStates['tran_code01360'] = tran_code01360Props,
        codeStates['settran_code01360'] = settran_code01360Props,
        codeStates['dr_account'] = dr_account955c6,
        codeStates['setdr_account'] = setdr_account955c6,
        codeStates['dr_account955c6'] = dr_account955c6Props,
        codeStates['setdr_account955c6'] = setdr_account955c6Props,
        codeStates['dr_name'] = dr_name3871c,
        codeStates['setdr_name'] = setdr_name3871c,
        codeStates['dr_name3871c'] = dr_name3871cProps,
        codeStates['setdr_name3871c'] = setdr_name3871cProps,
        codeStates['checkbox'] = checkboxa7be4,
        codeStates['setcheckbox'] = setcheckboxa7be4,
        codeStates['checkboxa7be4'] = checkboxa7be4Props,
        codeStates['setcheckboxa7be4'] = setcheckboxa7be4Props,
        codeStates['signature_screen'] = signature_screen8ed0c,
        codeStates['setsignature_screen'] = setsignature_screen8ed0c,
        codeStates['signature_screen8ed0c'] = signature_screen8ed0cProps,
        codeStates['setsignature_screen8ed0c'] = setsignature_screen8ed0cProps,
        codeStates['uuid'] = uuidd922b,
        codeStates['setuuid'] = setuuidd922b,
        codeStates['uuidd922b'] = uuidd922bProps,
        codeStates['setuuidd922b'] = setuuidd922bProps,
        codeStates['check_scan_group'] = check_scan_groupfd764,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764,
        codeStates['check_scan_groupfd764'] = check_scan_groupfd764Props,
        codeStates['setcheck_scan_groupfd764'] = setcheck_scan_groupfd764Props,
        codeStates['cheque_info_group'] = cheque_info_group81049,
        codeStates['setcheque_info_group'] = setcheque_info_group81049,
        codeStates['cheque_info_group81049'] = cheque_info_group81049Props,
        codeStates['setcheque_info_group81049'] = setcheque_info_group81049Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_group0db8b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_group0db8b,
        codeStates['cheque_info_tab_group0db8b'] = cheque_info_tab_group0db8bProps,
        codeStates['setcheque_info_tab_group0db8b'] = setcheque_info_tab_group0db8bProps,
        codeStates['tran_ist'] = tran_ist1bee3,
        codeStates['settran_ist'] = settran_ist1bee3,
        codeStates['tran_ist1bee3'] = tran_ist1bee3Props,
        codeStates['settran_ist1bee3'] = settran_ist1bee3Props,
        codeStates['tran_table'] = tran_table31382,
        codeStates['settran_table'] = settran_table31382,
        codeStates['tran_table31382'] = tran_table31382Props,
        codeStates['settran_table31382'] = settran_table31382Props,
        codeStates['comment_list'] = comment_list0c406,
        codeStates['setcomment_list'] = setcomment_list0c406,
        codeStates['comment_list0c406'] = comment_list0c406Props,
        codeStates['setcomment_list0c406'] = setcomment_list0c406Props,
        codeStates['comment_table'] = comment_table44dab,
        codeStates['setcomment_table'] = setcomment_table44dab,
        codeStates['comment_table44dab'] = comment_table44dabProps,
        codeStates['setcomment_table44dab'] = setcomment_table44dabProps,
        codeStates['validation_list'] = validation_list36586,
        codeStates['setvalidation_list'] = setvalidation_list36586,
        codeStates['validation_list36586'] = validation_list36586Props,
        codeStates['setvalidation_list36586'] = setvalidation_list36586Props,
        codeStates['validation_table'] = validation_tablea1518,
        codeStates['setvalidation_table'] = setvalidation_tablea1518,
        codeStates['validation_tablea1518'] = validation_tablea1518Props,
        codeStates['setvalidation_tablea1518'] = setvalidation_tablea1518Props,
        codeStates['tran_info'] = tran_infoc1a60,
        codeStates['settran_info'] = settran_infoc1a60,
        codeStates['tran_infoc1a60'] = tran_infoc1a60Props,
        codeStates['settran_infoc1a60'] = settran_infoc1a60Props,
        codeStates['tran_info_group'] = tran_info_group1842f,
        codeStates['settran_info_group'] = settran_info_group1842f,
        codeStates['tran_info_group1842f'] = tran_info_group1842fProps,
        codeStates['settran_info_group1842f'] = settran_info_group1842fProps,
        codeStates['tran_info_table'] = tran_info_table1bad5,
        codeStates['settran_info_table'] = settran_info_table1bad5,
        codeStates['tran_info_table1bad5'] = tran_info_table1bad5Props,
        codeStates['settran_info_table1bad5'] = settran_info_table1bad5Props,
        codeStates['comment_info'] = comment_info3a34a,
        codeStates['setcomment_info'] = setcomment_info3a34a,
        codeStates['comment_info3a34a'] = comment_info3a34aProps,
        codeStates['setcomment_info3a34a'] = setcomment_info3a34aProps,
        codeStates['cmt_info_group'] = cmt_info_group83d20,
        codeStates['setcmt_info_group'] = setcmt_info_group83d20,
        codeStates['cmt_info_group83d20'] = cmt_info_group83d20Props,
        codeStates['setcmt_info_group83d20'] = setcmt_info_group83d20Props,
        codeStates['cmt_info_table'] = cmt_info_table23e1f,
        codeStates['setcmt_info_table'] = setcmt_info_table23e1f,
        codeStates['cmt_info_table23e1f'] = cmt_info_table23e1fProps,
        codeStates['setcmt_info_table23e1f'] = setcmt_info_table23e1fProps,
        codeStates['rejected_info'] = rejected_info005b2,
        codeStates['setrejected_info'] = setrejected_info005b2,
        codeStates['rejected_info005b2'] = rejected_info005b2Props,
        codeStates['setrejected_info005b2'] = setrejected_info005b2Props,
        codeStates['reject_info'] = reject_info89772,
        codeStates['setreject_info'] = setreject_info89772,
        codeStates['reject_info89772'] = reject_info89772Props,
        codeStates['setreject_info89772'] = setreject_info89772Props,
        codeStates['rejected_info_list'] = rejected_info_list54c06,
        codeStates['setrejected_info_list'] = setrejected_info_list54c06,
        codeStates['rejected_info_list54c06'] = rejected_info_list54c06Props,
        codeStates['setrejected_info_list54c06'] = setrejected_info_list54c06Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const cheque_info_grp6197eRef = useRef<any>(null);
  const handleClearSearch = () => {
    cheque_info_grp6197eRef.current?.setSearchParams();
    cheque_info_grp6197eRef.current?.handleSearch({});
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
        !Array.isArray(cheque_info_grp6197e) &&
        Object.keys(cheque_info_grp6197e)?.length > 0
      ) {
        setcheque_info_grp6197e({})
        setcheque_info_grp6197eProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [cheque_info_grp6197eProps?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])

  useEffect(() => {      
    handleOnload()
    handleOnChange()
  }, [cheque_info_grp6197e])

  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 12',
        gridRow: '1 / 90',
      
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
          settransactionrepairscreen_v1((pre:any)=>({...pre,_selectedGroup_:"cheque_info_grp"}))
        }}
    >
        {allowedControls.includes("cr_account") ?<TextInputcr_account   /* cfde3 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("cr_name") ?<TextInputcr_name   /* 5b716 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("amount") ?<TextInputamount   /* 611e0 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "acc_no_details" in ButtonGoRuleData)?ButtonGoRuleData["acc_no_details"]:true) && 
          allowedControls.includes("acc_no_details")  ?            <Buttonacc_no_details tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("checkno") ?<TextInputcheckno   /* b551c */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("routingno") ?<TextInputroutingno   /* e9033 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("checkdigit") ?<TextInputcheckdigit   /* 35901 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("tran_code") ?<Dropdowntran_code   /* 01360 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("dr_account") ?<TextInputdr_account   /* 955c6 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dr_name") ?<TextInputdr_name   /* 3871c */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("checkbox") ?<Checkboxcheckbox   /* a7be4 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("signature_screen") ?<CustomWidgetsignature_screen /* 8ed0c */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("uuid") ?<TextInputuuid   /* d922b */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupcheque_info_grp
