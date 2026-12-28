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
import Texttext  from "./Texttext";
import Textcorporate_name_text  from "./Textcorporate_name_text";
import Textuser_name_text  from "./Textuser_name_text";
import Textbussines_date_text  from "./Textbussines_date_text";
import Texttrs_sub_org_code  from "./Texttrs_sub_org_code";
import Textsource_name  from "./Textsource_name";
import Texttrs_created_by  from "./Texttrs_created_by";
import Textbusiness_date  from "./Textbusiness_date";
import Grouptransaction_tab_group  from "../Grouptransaction_tab_group/Grouptransaction_tab_group";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "text",
      "corporate_name_text",
      "user_name_text",
      "bussines_date_text",
      "trs_sub_org_code",
      "source_name",
      "trs_created_by",
      "business_date"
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
      "text",
      "corporate_name_text",
      "user_name_text",
      "bussines_date_text",
      "trs_sub_org_code",
      "source_name",
      "trs_created_by",
      "business_date"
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
  const {text38778, settext38778}= useContext(TotalContext) as TotalContextProps;
  const {text38778Props, settext38778Props}= useContext(TotalContext) as TotalContextProps;
  const {corporate_name_textcfb53, setcorporate_name_textcfb53}= useContext(TotalContext) as TotalContextProps;
  const {corporate_name_textcfb53Props, setcorporate_name_textcfb53Props}= useContext(TotalContext) as TotalContextProps;
  const {user_name_text93dfd, setuser_name_text93dfd}= useContext(TotalContext) as TotalContextProps;
  const {user_name_text93dfdProps, setuser_name_text93dfdProps}= useContext(TotalContext) as TotalContextProps;
  const {bussines_date_textdc688, setbussines_date_textdc688}= useContext(TotalContext) as TotalContextProps;
  const {bussines_date_textdc688Props, setbussines_date_textdc688Props}= useContext(TotalContext) as TotalContextProps;
  const {trs_sub_org_code702ea, settrs_sub_org_code702ea}= useContext(TotalContext) as TotalContextProps;
  const {trs_sub_org_code702eaProps, settrs_sub_org_code702eaProps}= useContext(TotalContext) as TotalContextProps;
  const {source_namebd0ff, setsource_namebd0ff}= useContext(TotalContext) as TotalContextProps;
  const {source_namebd0ffProps, setsource_namebd0ffProps}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_bybc54e, settrs_created_bybc54e}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_bybc54eProps, settrs_created_bybc54eProps}= useContext(TotalContext) as TotalContextProps;
  const {business_datea1572, setbusiness_datea1572}= useContext(TotalContext) as TotalContextProps;
  const {business_datea1572Props, setbusiness_datea1572Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7, settransaction_tab_group281e7}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7Props, settransaction_tab_group281e7Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab, setdynamic_button_group08eab}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eabProps, setdynamic_button_group08eabProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32be, setcheque_infoa32be}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32beProps, setcheque_infoa32beProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197eProps, setcheque_info_grp6197eProps}= useContext(TotalContext) as TotalContextProps;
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
  const {signature6b574, setsignature6b574}= useContext(TotalContext) as TotalContextProps;
  const {signature6b574Props, setsignature6b574Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "b17b27aa42f62dc47a0297ac67a56f6c");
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
    setgroup56f6cProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("text")){
        settext38778((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(text38778?.isDisabled==null)
      {
        settext38778((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("corporate_name_text")){
        setcorporate_name_textcfb53((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(corporate_name_textcfb53?.isDisabled==null)
      {
        setcorporate_name_textcfb53((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("user_name_text")){
        setuser_name_text93dfd((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(user_name_text93dfd?.isDisabled==null)
      {
        setuser_name_text93dfd((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("bussines_date_text")){
        setbussines_date_textdc688((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(bussines_date_textdc688?.isDisabled==null)
      {
        setbussines_date_textdc688((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_sub_org_code")){
        settrs_sub_org_code702ea((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_sub_org_code702ea?.isDisabled==null)
      {
        settrs_sub_org_code702ea((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("source_name")){
        setsource_namebd0ff((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(source_namebd0ff?.isDisabled==null)
      {
        setsource_namebd0ff((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_created_by")){
        settrs_created_bybc54e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_created_bybc54e?.isDisabled==null)
      {
        settrs_created_bybc54e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("business_date")){
        setbusiness_datea1572((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(business_datea1572?.isDisabled==null)
      {
        setbusiness_datea1572((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transaction_tab_group")){
        settransaction_tab_group281e7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transaction_tab_group281e7?.isDisabled==null)
      {
        settransaction_tab_group281e7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = group56f6c,
        codeStates['setgroup'] = setgroup56f6c,
        codeStates['group56f6c'] = group56f6cProps,
        codeStates['setgroup56f6c'] = setgroup56f6cProps,
        codeStates['text'] = text38778,
        codeStates['settext'] = settext38778,
        codeStates['text38778'] = text38778Props,
        codeStates['settext38778'] = settext38778Props,
        codeStates['corporate_name_text'] = corporate_name_textcfb53,
        codeStates['setcorporate_name_text'] = setcorporate_name_textcfb53,
        codeStates['corporate_name_textcfb53'] = corporate_name_textcfb53Props,
        codeStates['setcorporate_name_textcfb53'] = setcorporate_name_textcfb53Props,
        codeStates['user_name_text'] = user_name_text93dfd,
        codeStates['setuser_name_text'] = setuser_name_text93dfd,
        codeStates['user_name_text93dfd'] = user_name_text93dfdProps,
        codeStates['setuser_name_text93dfd'] = setuser_name_text93dfdProps,
        codeStates['bussines_date_text'] = bussines_date_textdc688,
        codeStates['setbussines_date_text'] = setbussines_date_textdc688,
        codeStates['bussines_date_textdc688'] = bussines_date_textdc688Props,
        codeStates['setbussines_date_textdc688'] = setbussines_date_textdc688Props,
        codeStates['trs_sub_org_code'] = trs_sub_org_code702ea,
        codeStates['settrs_sub_org_code'] = settrs_sub_org_code702ea,
        codeStates['trs_sub_org_code702ea'] = trs_sub_org_code702eaProps,
        codeStates['settrs_sub_org_code702ea'] = settrs_sub_org_code702eaProps,
        codeStates['source_name'] = source_namebd0ff,
        codeStates['setsource_name'] = setsource_namebd0ff,
        codeStates['source_namebd0ff'] = source_namebd0ffProps,
        codeStates['setsource_namebd0ff'] = setsource_namebd0ffProps,
        codeStates['trs_created_by'] = trs_created_bybc54e,
        codeStates['settrs_created_by'] = settrs_created_bybc54e,
        codeStates['trs_created_bybc54e'] = trs_created_bybc54eProps,
        codeStates['settrs_created_bybc54e'] = settrs_created_bybc54eProps,
        codeStates['business_date'] = business_datea1572,
        codeStates['setbusiness_date'] = setbusiness_datea1572,
        codeStates['business_datea1572'] = business_datea1572Props,
        codeStates['setbusiness_datea1572'] = setbusiness_datea1572Props,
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
        codeStates['signature'] = signature6b574,
        codeStates['setsignature'] = setsignature6b574,
        codeStates['signature6b574'] = signature6b574Props,
        codeStates['setsignature6b574'] = setsignature6b574Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(group56f6cProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroup56f6cProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settext38778((pre:any)=>({...pre,isDisabled:null}));
      // setcorporate_name_textcfb53((pre:any)=>({...pre,isDisabled:null}));
      // setuser_name_text93dfd((pre:any)=>({...pre,isDisabled:null}));
      // setbussines_date_textdc688((pre:any)=>({...pre,isDisabled:null}));
      // settrs_sub_org_code702ea((pre:any)=>({...pre,isDisabled:null}));
      // setsource_namebd0ff((pre:any)=>({...pre,isDisabled:null}));
      // settrs_created_bybc54e((pre:any)=>({...pre,isDisabled:null}));
      // setbusiness_datea1572((pre:any)=>({...pre,isDisabled:null}));
      // settransaction_tab_group281e7((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = group56f6cProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = group56f6cProps?.isDisabled === true;
      settext38778((pre:any)=>({...pre,isDisabled:disabled}));
      setcorporate_name_textcfb53((pre:any)=>({...pre,isDisabled:disabled}));
      setuser_name_text93dfd((pre:any)=>({...pre,isDisabled:disabled}));
      setbussines_date_textdc688((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_sub_org_code702ea((pre:any)=>({...pre,isDisabled:disabled}));
      setsource_namebd0ff((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_created_bybc54e((pre:any)=>({...pre,isDisabled:disabled}));
      setbusiness_datea1572((pre:any)=>({...pre,isDisabled:disabled}));
      settransaction_tab_group281e7((pre:any)=>({...pre,isDisabled:disabled}));
},[group56f6cProps?.isDisabled, group56f6cProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "b17b27aa42f62dc47a0297ac67a56f6c");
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
      // selectFirstRecord
          settran_table31382Props((pre:any)=>({...pre,selectFirstRecord:true}));
      setsignature6b574((prev: any) => ({ ...prev, isHidden: true }));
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
        codeStates['text'] = text38778,
        codeStates['settext'] = settext38778,
        codeStates['text38778'] = text38778Props,
        codeStates['settext38778'] = settext38778Props,
        codeStates['corporate_name_text'] = corporate_name_textcfb53,
        codeStates['setcorporate_name_text'] = setcorporate_name_textcfb53,
        codeStates['corporate_name_textcfb53'] = corporate_name_textcfb53Props,
        codeStates['setcorporate_name_textcfb53'] = setcorporate_name_textcfb53Props,
        codeStates['user_name_text'] = user_name_text93dfd,
        codeStates['setuser_name_text'] = setuser_name_text93dfd,
        codeStates['user_name_text93dfd'] = user_name_text93dfdProps,
        codeStates['setuser_name_text93dfd'] = setuser_name_text93dfdProps,
        codeStates['bussines_date_text'] = bussines_date_textdc688,
        codeStates['setbussines_date_text'] = setbussines_date_textdc688,
        codeStates['bussines_date_textdc688'] = bussines_date_textdc688Props,
        codeStates['setbussines_date_textdc688'] = setbussines_date_textdc688Props,
        codeStates['trs_sub_org_code'] = trs_sub_org_code702ea,
        codeStates['settrs_sub_org_code'] = settrs_sub_org_code702ea,
        codeStates['trs_sub_org_code702ea'] = trs_sub_org_code702eaProps,
        codeStates['settrs_sub_org_code702ea'] = settrs_sub_org_code702eaProps,
        codeStates['source_name'] = source_namebd0ff,
        codeStates['setsource_name'] = setsource_namebd0ff,
        codeStates['source_namebd0ff'] = source_namebd0ffProps,
        codeStates['setsource_namebd0ff'] = setsource_namebd0ffProps,
        codeStates['trs_created_by'] = trs_created_bybc54e,
        codeStates['settrs_created_by'] = settrs_created_bybc54e,
        codeStates['trs_created_bybc54e'] = trs_created_bybc54eProps,
        codeStates['settrs_created_bybc54e'] = settrs_created_bybc54eProps,
        codeStates['business_date'] = business_datea1572,
        codeStates['setbusiness_date'] = setbusiness_datea1572,
        codeStates['business_datea1572'] = business_datea1572Props,
        codeStates['setbusiness_datea1572'] = setbusiness_datea1572Props,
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
        codeStates['signature'] = signature6b574,
        codeStates['setsignature'] = setsignature6b574,
        codeStates['signature6b574'] = signature6b574Props,
        codeStates['setsignature6b574'] = setsignature6b574Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const group56f6cRef = useRef<any>(null);
  const handleClearSearch = () => {
    group56f6cRef.current?.setSearchParams();
    group56f6cRef.current?.handleSearch({});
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
        !Array.isArray(group56f6c) &&
        Object.keys(group56f6c)?.length > 0
      ) {
        setgroup56f6c({})
        setgroup56f6cProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [group56f6cProps?.refresh])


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
        gridRow: '2 / 237',
      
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
      className={`flex flex-col overflow-auto rounded-md !bg-white !min-h-screen !w-full !bg-[radial-gradient(ellipse_at_bottom_right,rgba(165,43,43,0.9)_0%,rgba(255,150,150,0.5)_35%,transparent_65%)] !shadow-[inset_0_0_8px_rgba(40,80,220,0.25)] ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          settransactionrepairscreen_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
        }}
    >
        {allowedComponent.includes("transaction_tab_group")  &&<Grouptransaction_tab_group  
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
          {allowedControls.includes("text") ?<Texttext   /* 38778 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("corporate_name_text") ?<Textcorporate_name_text   /* cfb53 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("user_name_text") ?<Textuser_name_text   /* 93dfd */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("bussines_date_text") ?<Textbussines_date_text   /* dc688 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trs_sub_org_code") ?<Texttrs_sub_org_code   /* 702ea */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("source_name") ?<Textsource_name   /* bd0ff */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trs_created_by") ?<Texttrs_created_by   /* bc54e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("business_date") ?<Textbusiness_date   /* a1572 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupgroup
