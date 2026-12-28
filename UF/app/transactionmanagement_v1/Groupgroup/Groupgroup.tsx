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
import Textsource_name  from "./Textsource_name";
import Texttrs_sub_org_code  from "./Texttrs_sub_org_code";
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
      "source_name",
      "trs_sub_org_code",
      "trs_created_by",
      "business_date"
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
      "text",
      "corporate_name_text",
      "user_name_text",
      "bussines_date_text",
      "source_name",
      "trs_sub_org_code",
      "trs_created_by",
      "business_date"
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
  const {text5dc9a, settext5dc9a}= useContext(TotalContext) as TotalContextProps;
  const {text5dc9aProps, settext5dc9aProps}= useContext(TotalContext) as TotalContextProps;
  const {corporate_name_text98ae2, setcorporate_name_text98ae2}= useContext(TotalContext) as TotalContextProps;
  const {corporate_name_text98ae2Props, setcorporate_name_text98ae2Props}= useContext(TotalContext) as TotalContextProps;
  const {user_name_textfed90, setuser_name_textfed90}= useContext(TotalContext) as TotalContextProps;
  const {user_name_textfed90Props, setuser_name_textfed90Props}= useContext(TotalContext) as TotalContextProps;
  const {bussines_date_textfefcb, setbussines_date_textfefcb}= useContext(TotalContext) as TotalContextProps;
  const {bussines_date_textfefcbProps, setbussines_date_textfefcbProps}= useContext(TotalContext) as TotalContextProps;
  const {source_namec5b09, setsource_namec5b09}= useContext(TotalContext) as TotalContextProps;
  const {source_namec5b09Props, setsource_namec5b09Props}= useContext(TotalContext) as TotalContextProps;
  const {trs_sub_org_codec1ce0, settrs_sub_org_codec1ce0}= useContext(TotalContext) as TotalContextProps;
  const {trs_sub_org_codec1ce0Props, settrs_sub_org_codec1ce0Props}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_by0d20a, settrs_created_by0d20a}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_by0d20aProps, settrs_created_by0d20aProps}= useContext(TotalContext) as TotalContextProps;
  const {business_date35b62, setbusiness_date35b62}= useContext(TotalContext) as TotalContextProps;
  const {business_date35b62Props, setbusiness_date35b62Props}= useContext(TotalContext) as TotalContextProps;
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "d6dde4d70a442ea78e062c4edbe0a16c");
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
    setgroup0a16cProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("text")){
        settext5dc9a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(text5dc9a?.isDisabled==null)
      {
        settext5dc9a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("corporate_name_text")){
        setcorporate_name_text98ae2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(corporate_name_text98ae2?.isDisabled==null)
      {
        setcorporate_name_text98ae2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("user_name_text")){
        setuser_name_textfed90((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(user_name_textfed90?.isDisabled==null)
      {
        setuser_name_textfed90((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("bussines_date_text")){
        setbussines_date_textfefcb((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(bussines_date_textfefcb?.isDisabled==null)
      {
        setbussines_date_textfefcb((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("source_name")){
        setsource_namec5b09((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(source_namec5b09?.isDisabled==null)
      {
        setsource_namec5b09((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_sub_org_code")){
        settrs_sub_org_codec1ce0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_sub_org_codec1ce0?.isDisabled==null)
      {
        settrs_sub_org_codec1ce0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trs_created_by")){
        settrs_created_by0d20a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trs_created_by0d20a?.isDisabled==null)
      {
        settrs_created_by0d20a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("business_date")){
        setbusiness_date35b62((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(business_date35b62?.isDisabled==null)
      {
        setbusiness_date35b62((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transaction_tab_group")){
        settransaction_tab_group55713((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transaction_tab_group55713?.isDisabled==null)
      {
        settransaction_tab_group55713((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = group0a16c,
        codeStates['setgroup'] = setgroup0a16c,
        codeStates['group0a16c'] = group0a16cProps,
        codeStates['setgroup0a16c'] = setgroup0a16cProps,
        codeStates['text'] = text5dc9a,
        codeStates['settext'] = settext5dc9a,
        codeStates['text5dc9a'] = text5dc9aProps,
        codeStates['settext5dc9a'] = settext5dc9aProps,
        codeStates['corporate_name_text'] = corporate_name_text98ae2,
        codeStates['setcorporate_name_text'] = setcorporate_name_text98ae2,
        codeStates['corporate_name_text98ae2'] = corporate_name_text98ae2Props,
        codeStates['setcorporate_name_text98ae2'] = setcorporate_name_text98ae2Props,
        codeStates['user_name_text'] = user_name_textfed90,
        codeStates['setuser_name_text'] = setuser_name_textfed90,
        codeStates['user_name_textfed90'] = user_name_textfed90Props,
        codeStates['setuser_name_textfed90'] = setuser_name_textfed90Props,
        codeStates['bussines_date_text'] = bussines_date_textfefcb,
        codeStates['setbussines_date_text'] = setbussines_date_textfefcb,
        codeStates['bussines_date_textfefcb'] = bussines_date_textfefcbProps,
        codeStates['setbussines_date_textfefcb'] = setbussines_date_textfefcbProps,
        codeStates['source_name'] = source_namec5b09,
        codeStates['setsource_name'] = setsource_namec5b09,
        codeStates['source_namec5b09'] = source_namec5b09Props,
        codeStates['setsource_namec5b09'] = setsource_namec5b09Props,
        codeStates['trs_sub_org_code'] = trs_sub_org_codec1ce0,
        codeStates['settrs_sub_org_code'] = settrs_sub_org_codec1ce0,
        codeStates['trs_sub_org_codec1ce0'] = trs_sub_org_codec1ce0Props,
        codeStates['settrs_sub_org_codec1ce0'] = settrs_sub_org_codec1ce0Props,
        codeStates['trs_created_by'] = trs_created_by0d20a,
        codeStates['settrs_created_by'] = settrs_created_by0d20a,
        codeStates['trs_created_by0d20a'] = trs_created_by0d20aProps,
        codeStates['settrs_created_by0d20a'] = settrs_created_by0d20aProps,
        codeStates['business_date'] = business_date35b62,
        codeStates['setbusiness_date'] = setbusiness_date35b62,
        codeStates['business_date35b62'] = business_date35b62Props,
        codeStates['setbusiness_date35b62'] = setbusiness_date35b62Props,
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

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(group0a16cProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroup0a16cProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // settext5dc9a((pre:any)=>({...pre,isDisabled:null}));
      // setcorporate_name_text98ae2((pre:any)=>({...pre,isDisabled:null}));
      // setuser_name_textfed90((pre:any)=>({...pre,isDisabled:null}));
      // setbussines_date_textfefcb((pre:any)=>({...pre,isDisabled:null}));
      // setsource_namec5b09((pre:any)=>({...pre,isDisabled:null}));
      // settrs_sub_org_codec1ce0((pre:any)=>({...pre,isDisabled:null}));
      // settrs_created_by0d20a((pre:any)=>({...pre,isDisabled:null}));
      // setbusiness_date35b62((pre:any)=>({...pre,isDisabled:null}));
      // settransaction_tab_group55713((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = group0a16cProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = group0a16cProps?.isDisabled === true;
      settext5dc9a((pre:any)=>({...pre,isDisabled:disabled}));
      setcorporate_name_text98ae2((pre:any)=>({...pre,isDisabled:disabled}));
      setuser_name_textfed90((pre:any)=>({...pre,isDisabled:disabled}));
      setbussines_date_textfefcb((pre:any)=>({...pre,isDisabled:disabled}));
      setsource_namec5b09((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_sub_org_codec1ce0((pre:any)=>({...pre,isDisabled:disabled}));
      settrs_created_by0d20a((pre:any)=>({...pre,isDisabled:disabled}));
      setbusiness_date35b62((pre:any)=>({...pre,isDisabled:disabled}));
      settransaction_tab_group55713((pre:any)=>({...pre,isDisabled:disabled}));
},[group0a16cProps?.isDisabled, group0a16cProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "d6dde4d70a442ea78e062c4edbe0a16c");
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
        codeStates['text'] = text5dc9a,
        codeStates['settext'] = settext5dc9a,
        codeStates['text5dc9a'] = text5dc9aProps,
        codeStates['settext5dc9a'] = settext5dc9aProps,
        codeStates['corporate_name_text'] = corporate_name_text98ae2,
        codeStates['setcorporate_name_text'] = setcorporate_name_text98ae2,
        codeStates['corporate_name_text98ae2'] = corporate_name_text98ae2Props,
        codeStates['setcorporate_name_text98ae2'] = setcorporate_name_text98ae2Props,
        codeStates['user_name_text'] = user_name_textfed90,
        codeStates['setuser_name_text'] = setuser_name_textfed90,
        codeStates['user_name_textfed90'] = user_name_textfed90Props,
        codeStates['setuser_name_textfed90'] = setuser_name_textfed90Props,
        codeStates['bussines_date_text'] = bussines_date_textfefcb,
        codeStates['setbussines_date_text'] = setbussines_date_textfefcb,
        codeStates['bussines_date_textfefcb'] = bussines_date_textfefcbProps,
        codeStates['setbussines_date_textfefcb'] = setbussines_date_textfefcbProps,
        codeStates['source_name'] = source_namec5b09,
        codeStates['setsource_name'] = setsource_namec5b09,
        codeStates['source_namec5b09'] = source_namec5b09Props,
        codeStates['setsource_namec5b09'] = setsource_namec5b09Props,
        codeStates['trs_sub_org_code'] = trs_sub_org_codec1ce0,
        codeStates['settrs_sub_org_code'] = settrs_sub_org_codec1ce0,
        codeStates['trs_sub_org_codec1ce0'] = trs_sub_org_codec1ce0Props,
        codeStates['settrs_sub_org_codec1ce0'] = settrs_sub_org_codec1ce0Props,
        codeStates['trs_created_by'] = trs_created_by0d20a,
        codeStates['settrs_created_by'] = settrs_created_by0d20a,
        codeStates['trs_created_by0d20a'] = trs_created_by0d20aProps,
        codeStates['settrs_created_by0d20a'] = settrs_created_by0d20aProps,
        codeStates['business_date'] = business_date35b62,
        codeStates['setbusiness_date'] = setbusiness_date35b62,
        codeStates['business_date35b62'] = business_date35b62Props,
        codeStates['setbusiness_date35b62'] = setbusiness_date35b62Props,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const group0a16cRef = useRef<any>(null);
  const handleClearSearch = () => {
    group0a16cRef.current?.setSearchParams();
    group0a16cRef.current?.handleSearch({});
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
        !Array.isArray(group0a16c) &&
        Object.keys(group0a16c)?.length > 0
      ) {
        setgroup0a16c({})
        setgroup0a16cProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [group0a16cProps?.refresh])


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
        gridRow: '2 / 233',
      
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
          settransactionmanagement_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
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
          {allowedControls.includes("text") ?<Texttext   /* 5dc9a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("corporate_name_text") ?<Textcorporate_name_text   /* 98ae2 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("user_name_text") ?<Textuser_name_text   /* fed90 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("bussines_date_text") ?<Textbussines_date_text   /* fefcb */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("source_name") ?<Textsource_name   /* c5b09 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trs_sub_org_code") ?<Texttrs_sub_org_code   /* c1ce0 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trs_created_by") ?<Texttrs_created_by   /* 0d20a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("business_date") ?<Textbusiness_date   /* 35b62 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupgroup
