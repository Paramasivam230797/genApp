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
import Tablenotification_pending_table  from './Tablenotification_pending_table';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupnotification_pending_table = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_transactionproductstatuscount_v1Props, setdfd_transactionproductstatuscount_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_journey_v1Props, setdfd_journey_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      "value_date_notification_pending",
      "dr_account_notification_pending",
      "dr_name_notification_pending",
      "dr_currency_notification_pending",
      "dr_amount_notification_pending",
      "cr_account_notification_pending",
      "cr_name_notification_pending",
      "cr_currency_notification_pending",
      "cr_amount_notification_pending",
      "uuid_notification_pending",
      "product_code_notification_pending",
      "channel_name_notification_pending",
      "remittance_info_notification_pending",
      "status_notification_pending",
      "notify_pending_mk_retry_btn",
      "notify_pending_chk_reject_btn",
      "notify_pending_chk_approve_btn"
    ],
    "allowedGroups": [
      "canvas",
      "tran_main_group",
      "tran_tab_group",
      "view_all_tab",
      "view_all_table",
      "view_all_journey_group",
      "failure_queue_tab",
      "failure_queue_table",
      "failure_queue_journey_group",
      "success_queue_tab",
      "success_queue_table",
      "success_queue_journey_group",
      "return_queue_tab",
      "return_queue_table",
      "return_queue_journey_group",
      "operational_pending_tab",
      "tran_table",
      "vgph_source_main",
      "operational_pending_journey_group",
      "prepare_btn_group",
      "dynamicactions",
      "operational_pending_table",
      "technical_pending_tab",
      "technical_pending_table",
      "technical_pending_journey_group",
      "notification_pending_tab",
      "notification_pending_table",
      "notification_pending_journey_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Operational Officer": {
    "allowedControls": [
      "value_date_notification_pending",
      "dr_account_notification_pending",
      "dr_name_notification_pending",
      "dr_currency_notification_pending",
      "dr_amount_notification_pending",
      "cr_account_notification_pending",
      "cr_name_notification_pending",
      "cr_currency_notification_pending",
      "cr_amount_notification_pending",
      "uuid_notification_pending",
      "product_code_notification_pending",
      "channel_name_notification_pending",
      "remittance_info_notification_pending",
      "status_notification_pending",
      "notify_pending_mk_retry_btn",
      "notify_pending_chk_reject_btn",
      "notify_pending_chk_approve_btn"
    ],
    "allowedGroups": [
      "canvas",
      "tran_main_group",
      "tran_tab_group",
      "view_all_tab",
      "view_all_table",
      "view_all_journey_group",
      "failure_queue_tab",
      "failure_queue_table",
      "failure_queue_journey_group",
      "success_queue_tab",
      "success_queue_table",
      "success_queue_journey_group",
      "return_queue_tab",
      "return_queue_table",
      "return_queue_journey_group",
      "operational_pending_tab",
      "tran_table",
      "vgph_source_main",
      "operational_pending_journey_group",
      "prepare_btn_group",
      "dynamicactions",
      "operational_pending_table",
      "technical_pending_tab",
      "technical_pending_table",
      "technical_pending_journey_group",
      "notification_pending_tab",
      "notification_pending_table",
      "notification_pending_journey_group"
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
  const {tran_main_group1dc7f, settran_main_group1dc7f}= useContext(TotalContext) as TotalContextProps;
  const {tran_main_group1dc7fProps, settran_main_group1dc7fProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_tab_group08b64, settran_tab_group08b64}= useContext(TotalContext) as TotalContextProps;
  const {tran_tab_group08b64Props, settran_tab_group08b64Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_tab4a963, setview_all_tab4a963}= useContext(TotalContext) as TotalContextProps;
  const {view_all_tab4a963Props, setview_all_tab4a963Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_tablec9e87, setview_all_tablec9e87}= useContext(TotalContext) as TotalContextProps;
  const {view_all_tablec9e87Props, setview_all_tablec9e87Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_journey_group67ce4, setview_all_journey_group67ce4}= useContext(TotalContext) as TotalContextProps;
  const {view_all_journey_group67ce4Props, setview_all_journey_group67ce4Props}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_tab69f01, setfailure_queue_tab69f01}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_tab69f01Props, setfailure_queue_tab69f01Props}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_tablea476f, setfailure_queue_tablea476f}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_tablea476fProps, setfailure_queue_tablea476fProps}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_journey_group36aba, setfailure_queue_journey_group36aba}= useContext(TotalContext) as TotalContextProps;
  const {failure_queue_journey_group36abaProps, setfailure_queue_journey_group36abaProps}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_tabef582, setsuccess_queue_tabef582}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_tabef582Props, setsuccess_queue_tabef582Props}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_table63aae, setsuccess_queue_table63aae}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_table63aaeProps, setsuccess_queue_table63aaeProps}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_journey_group755eb, setsuccess_queue_journey_group755eb}= useContext(TotalContext) as TotalContextProps;
  const {success_queue_journey_group755ebProps, setsuccess_queue_journey_group755ebProps}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_tab5611e, setreturn_queue_tab5611e}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_tab5611eProps, setreturn_queue_tab5611eProps}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_table267f0, setreturn_queue_table267f0}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_table267f0Props, setreturn_queue_table267f0Props}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_journey_group92c55, setreturn_queue_journey_group92c55}= useContext(TotalContext) as TotalContextProps;
  const {return_queue_journey_group92c55Props, setreturn_queue_journey_group92c55Props}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_tab67331, setoperational_pending_tab67331}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_tab67331Props, setoperational_pending_tab67331Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_tablebf33f, settran_tablebf33f}= useContext(TotalContext) as TotalContextProps;
  const {tran_tablebf33fProps, settran_tablebf33fProps}= useContext(TotalContext) as TotalContextProps;
  const {vgph_source_main4eeb1, setvgph_source_main4eeb1}= useContext(TotalContext) as TotalContextProps;
  const {vgph_source_main4eeb1Props, setvgph_source_main4eeb1Props}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_journey_group63667, setoperational_pending_journey_group63667}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_journey_group63667Props, setoperational_pending_journey_group63667Props}= useContext(TotalContext) as TotalContextProps;
  const {prepare_btn_groupc141e, setprepare_btn_groupc141e}= useContext(TotalContext) as TotalContextProps;
  const {prepare_btn_groupc141eProps, setprepare_btn_groupc141eProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionseb6b1, setdynamicactionseb6b1}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionseb6b1Props, setdynamicactionseb6b1Props}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_table0a253, setoperational_pending_table0a253}= useContext(TotalContext) as TotalContextProps;
  const {operational_pending_table0a253Props, setoperational_pending_table0a253Props}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_tab0b23f, settechnical_pending_tab0b23f}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_tab0b23fProps, settechnical_pending_tab0b23fProps}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_table84f30, settechnical_pending_table84f30}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_table84f30Props, settechnical_pending_table84f30Props}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_journey_groupe4f03, settechnical_pending_journey_groupe4f03}= useContext(TotalContext) as TotalContextProps;
  const {technical_pending_journey_groupe4f03Props, settechnical_pending_journey_groupe4f03Props}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_tabac197, setnotification_pending_tabac197}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_tabac197Props, setnotification_pending_tabac197Props}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_tablebf98e, setnotification_pending_tablebf98e}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_tablebf98eProps, setnotification_pending_tablebf98eProps}= useContext(TotalContext) as TotalContextProps;
  const {value_date_notification_pending59020, setvalue_date_notification_pending59020}= useContext(TotalContext) as TotalContextProps;
  const {value_date_notification_pending59020Props, setvalue_date_notification_pending59020Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_account_notification_pendinga96df, setdr_account_notification_pendinga96df}= useContext(TotalContext) as TotalContextProps;
  const {dr_account_notification_pendinga96dfProps, setdr_account_notification_pendinga96dfProps}= useContext(TotalContext) as TotalContextProps;
  const {dr_name_notification_pendingee481, setdr_name_notification_pendingee481}= useContext(TotalContext) as TotalContextProps;
  const {dr_name_notification_pendingee481Props, setdr_name_notification_pendingee481Props}= useContext(TotalContext) as TotalContextProps;
  const {dr_currency_notification_pendingb069d, setdr_currency_notification_pendingb069d}= useContext(TotalContext) as TotalContextProps;
  const {dr_currency_notification_pendingb069dProps, setdr_currency_notification_pendingb069dProps}= useContext(TotalContext) as TotalContextProps;
  const {dr_amount_notification_pendingbeff7, setdr_amount_notification_pendingbeff7}= useContext(TotalContext) as TotalContextProps;
  const {dr_amount_notification_pendingbeff7Props, setdr_amount_notification_pendingbeff7Props}= useContext(TotalContext) as TotalContextProps;
  const {cr_account_notification_pendingfcb3d, setcr_account_notification_pendingfcb3d}= useContext(TotalContext) as TotalContextProps;
  const {cr_account_notification_pendingfcb3dProps, setcr_account_notification_pendingfcb3dProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_name_notification_pending68687, setcr_name_notification_pending68687}= useContext(TotalContext) as TotalContextProps;
  const {cr_name_notification_pending68687Props, setcr_name_notification_pending68687Props}= useContext(TotalContext) as TotalContextProps;
  const {cr_currency_notification_pending636bf, setcr_currency_notification_pending636bf}= useContext(TotalContext) as TotalContextProps;
  const {cr_currency_notification_pending636bfProps, setcr_currency_notification_pending636bfProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_notification_pendingdbc46, setcr_amount_notification_pendingdbc46}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_notification_pendingdbc46Props, setcr_amount_notification_pendingdbc46Props}= useContext(TotalContext) as TotalContextProps;
  const {uuid_notification_pending3d655, setuuid_notification_pending3d655}= useContext(TotalContext) as TotalContextProps;
  const {uuid_notification_pending3d655Props, setuuid_notification_pending3d655Props}= useContext(TotalContext) as TotalContextProps;
  const {product_code_notification_pending704ca, setproduct_code_notification_pending704ca}= useContext(TotalContext) as TotalContextProps;
  const {product_code_notification_pending704caProps, setproduct_code_notification_pending704caProps}= useContext(TotalContext) as TotalContextProps;
  const {channel_name_notification_pending80056, setchannel_name_notification_pending80056}= useContext(TotalContext) as TotalContextProps;
  const {channel_name_notification_pending80056Props, setchannel_name_notification_pending80056Props}= useContext(TotalContext) as TotalContextProps;
  const {remittance_info_notification_pendinge8129, setremittance_info_notification_pendinge8129}= useContext(TotalContext) as TotalContextProps;
  const {remittance_info_notification_pendinge8129Props, setremittance_info_notification_pendinge8129Props}= useContext(TotalContext) as TotalContextProps;
  const {status_notification_pending3a57f, setstatus_notification_pending3a57f}= useContext(TotalContext) as TotalContextProps;
  const {status_notification_pending3a57fProps, setstatus_notification_pending3a57fProps}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_mk_retry_btnddf2c, setnotify_pending_mk_retry_btnddf2c}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_mk_retry_btnddf2cProps, setnotify_pending_mk_retry_btnddf2cProps}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_chk_reject_btn2e87a, setnotify_pending_chk_reject_btn2e87a}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_chk_reject_btn2e87aProps, setnotify_pending_chk_reject_btn2e87aProps}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_chk_approve_btnc7900, setnotify_pending_chk_approve_btnc7900}= useContext(TotalContext) as TotalContextProps;
  const {notify_pending_chk_approve_btnc7900Props, setnotify_pending_chk_approve_btnc7900Props}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_journey_group85aa9, setnotification_pending_journey_group85aa9}= useContext(TotalContext) as TotalContextProps;
  const {notification_pending_journey_group85aa9Props, setnotification_pending_journey_group85aa9Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {transactionproduct_v1, settransactionproduct_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionProduct:AFVK:v1',
    [user],
    'GroupNotificationPendingTable',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "540055aa5af143488a1e29c0a69bf98e");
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
    setnotification_pending_tablebf98eProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("value_date_notification_pending")){
        setvalue_date_notification_pending59020((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(value_date_notification_pending59020?.isDisabled==null)
      {
        setvalue_date_notification_pending59020((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_account_notification_pending")){
        setdr_account_notification_pendinga96df((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_account_notification_pendinga96df?.isDisabled==null)
      {
        setdr_account_notification_pendinga96df((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_name_notification_pending")){
        setdr_name_notification_pendingee481((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_name_notification_pendingee481?.isDisabled==null)
      {
        setdr_name_notification_pendingee481((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_currency_notification_pending")){
        setdr_currency_notification_pendingb069d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_currency_notification_pendingb069d?.isDisabled==null)
      {
        setdr_currency_notification_pendingb069d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dr_amount_notification_pending")){
        setdr_amount_notification_pendingbeff7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dr_amount_notification_pendingbeff7?.isDisabled==null)
      {
        setdr_amount_notification_pendingbeff7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_account_notification_pending")){
        setcr_account_notification_pendingfcb3d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_account_notification_pendingfcb3d?.isDisabled==null)
      {
        setcr_account_notification_pendingfcb3d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_name_notification_pending")){
        setcr_name_notification_pending68687((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_name_notification_pending68687?.isDisabled==null)
      {
        setcr_name_notification_pending68687((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_currency_notification_pending")){
        setcr_currency_notification_pending636bf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_currency_notification_pending636bf?.isDisabled==null)
      {
        setcr_currency_notification_pending636bf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_amount_notification_pending")){
        setcr_amount_notification_pendingdbc46((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_amount_notification_pendingdbc46?.isDisabled==null)
      {
        setcr_amount_notification_pendingdbc46((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("uuid_notification_pending")){
        setuuid_notification_pending3d655((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(uuid_notification_pending3d655?.isDisabled==null)
      {
        setuuid_notification_pending3d655((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("product_code_notification_pending")){
        setproduct_code_notification_pending704ca((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(product_code_notification_pending704ca?.isDisabled==null)
      {
        setproduct_code_notification_pending704ca((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("channel_name_notification_pending")){
        setchannel_name_notification_pending80056((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(channel_name_notification_pending80056?.isDisabled==null)
      {
        setchannel_name_notification_pending80056((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("remittance_info_notification_pending")){
        setremittance_info_notification_pendinge8129((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(remittance_info_notification_pendinge8129?.isDisabled==null)
      {
        setremittance_info_notification_pendinge8129((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("status_notification_pending")){
        setstatus_notification_pending3a57f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(status_notification_pending3a57f?.isDisabled==null)
      {
        setstatus_notification_pending3a57f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("notify_pending_mk_retry_btn")){
        setnotify_pending_mk_retry_btnddf2c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(notify_pending_mk_retry_btnddf2c?.isDisabled==null)
      {
        setnotify_pending_mk_retry_btnddf2c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("notify_pending_chk_reject_btn")){
        setnotify_pending_chk_reject_btn2e87a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(notify_pending_chk_reject_btn2e87a?.isDisabled==null)
      {
        setnotify_pending_chk_reject_btn2e87a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("notify_pending_chk_approve_btn")){
        setnotify_pending_chk_approve_btnc7900((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(notify_pending_chk_approve_btnc7900?.isDisabled==null)
      {
        setnotify_pending_chk_approve_btnc7900((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(notification_pending_tablebf98eProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setnotification_pending_tablebf98eProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setvalue_date_notification_pending59020((pre:any)=>({...pre,isDisabled:null}));
      // setdr_account_notification_pendinga96df((pre:any)=>({...pre,isDisabled:null}));
      // setdr_name_notification_pendingee481((pre:any)=>({...pre,isDisabled:null}));
      // setdr_currency_notification_pendingb069d((pre:any)=>({...pre,isDisabled:null}));
      // setdr_amount_notification_pendingbeff7((pre:any)=>({...pre,isDisabled:null}));
      // setcr_account_notification_pendingfcb3d((pre:any)=>({...pre,isDisabled:null}));
      // setcr_name_notification_pending68687((pre:any)=>({...pre,isDisabled:null}));
      // setcr_currency_notification_pending636bf((pre:any)=>({...pre,isDisabled:null}));
      // setcr_amount_notification_pendingdbc46((pre:any)=>({...pre,isDisabled:null}));
      // setuuid_notification_pending3d655((pre:any)=>({...pre,isDisabled:null}));
      // setproduct_code_notification_pending704ca((pre:any)=>({...pre,isDisabled:null}));
      // setchannel_name_notification_pending80056((pre:any)=>({...pre,isDisabled:null}));
      // setremittance_info_notification_pendinge8129((pre:any)=>({...pre,isDisabled:null}));
      // setstatus_notification_pending3a57f((pre:any)=>({...pre,isDisabled:null}));
      // setnotify_pending_mk_retry_btnddf2c((pre:any)=>({...pre,isDisabled:null}));
      // setnotify_pending_chk_reject_btn2e87a((pre:any)=>({...pre,isDisabled:null}));
      // setnotify_pending_chk_approve_btnc7900((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = notification_pending_tablebf98eProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = notification_pending_tablebf98eProps?.isDisabled === true;
      setvalue_date_notification_pending59020((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_account_notification_pendinga96df((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_name_notification_pendingee481((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_currency_notification_pendingb069d((pre:any)=>({...pre,isDisabled:disabled}));
      setdr_amount_notification_pendingbeff7((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_account_notification_pendingfcb3d((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_name_notification_pending68687((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_currency_notification_pending636bf((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_amount_notification_pendingdbc46((pre:any)=>({...pre,isDisabled:disabled}));
      setuuid_notification_pending3d655((pre:any)=>({...pre,isDisabled:disabled}));
      setproduct_code_notification_pending704ca((pre:any)=>({...pre,isDisabled:disabled}));
      setchannel_name_notification_pending80056((pre:any)=>({...pre,isDisabled:disabled}));
      setremittance_info_notification_pendinge8129((pre:any)=>({...pre,isDisabled:disabled}));
      setstatus_notification_pending3a57f((pre:any)=>({...pre,isDisabled:disabled}));
      setnotify_pending_mk_retry_btnddf2c((pre:any)=>({...pre,isDisabled:disabled}));
      setnotify_pending_chk_reject_btn2e87a((pre:any)=>({...pre,isDisabled:disabled}));
      setnotify_pending_chk_approve_btnc7900((pre:any)=>({...pre,isDisabled:disabled}));
},[notification_pending_tablebf98eProps?.isDisabled, notification_pending_tablebf98eProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "540055aa5af143488a1e29c0a69bf98e");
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
        codeStates['tran_main_group'] = tran_main_group1dc7f,
        codeStates['settran_main_group'] = settran_main_group1dc7f,
        codeStates['tran_main_group1dc7f'] = tran_main_group1dc7fProps,
        codeStates['settran_main_group1dc7f'] = settran_main_group1dc7fProps,
        codeStates['tran_tab_group'] = tran_tab_group08b64,
        codeStates['settran_tab_group'] = settran_tab_group08b64,
        codeStates['tran_tab_group08b64'] = tran_tab_group08b64Props,
        codeStates['settran_tab_group08b64'] = settran_tab_group08b64Props,
        codeStates['view_all_tab'] = view_all_tab4a963,
        codeStates['setview_all_tab'] = setview_all_tab4a963,
        codeStates['view_all_tab4a963'] = view_all_tab4a963Props,
        codeStates['setview_all_tab4a963'] = setview_all_tab4a963Props,
        codeStates['view_all_table'] = view_all_tablec9e87,
        codeStates['setview_all_table'] = setview_all_tablec9e87,
        codeStates['view_all_tablec9e87'] = view_all_tablec9e87Props,
        codeStates['setview_all_tablec9e87'] = setview_all_tablec9e87Props,
        codeStates['view_all_journey_group'] = view_all_journey_group67ce4,
        codeStates['setview_all_journey_group'] = setview_all_journey_group67ce4,
        codeStates['view_all_journey_group67ce4'] = view_all_journey_group67ce4Props,
        codeStates['setview_all_journey_group67ce4'] = setview_all_journey_group67ce4Props,
        codeStates['failure_queue_tab'] = failure_queue_tab69f01,
        codeStates['setfailure_queue_tab'] = setfailure_queue_tab69f01,
        codeStates['failure_queue_tab69f01'] = failure_queue_tab69f01Props,
        codeStates['setfailure_queue_tab69f01'] = setfailure_queue_tab69f01Props,
        codeStates['failure_queue_table'] = failure_queue_tablea476f,
        codeStates['setfailure_queue_table'] = setfailure_queue_tablea476f,
        codeStates['failure_queue_tablea476f'] = failure_queue_tablea476fProps,
        codeStates['setfailure_queue_tablea476f'] = setfailure_queue_tablea476fProps,
        codeStates['failure_queue_journey_group'] = failure_queue_journey_group36aba,
        codeStates['setfailure_queue_journey_group'] = setfailure_queue_journey_group36aba,
        codeStates['failure_queue_journey_group36aba'] = failure_queue_journey_group36abaProps,
        codeStates['setfailure_queue_journey_group36aba'] = setfailure_queue_journey_group36abaProps,
        codeStates['success_queue_tab'] = success_queue_tabef582,
        codeStates['setsuccess_queue_tab'] = setsuccess_queue_tabef582,
        codeStates['success_queue_tabef582'] = success_queue_tabef582Props,
        codeStates['setsuccess_queue_tabef582'] = setsuccess_queue_tabef582Props,
        codeStates['success_queue_table'] = success_queue_table63aae,
        codeStates['setsuccess_queue_table'] = setsuccess_queue_table63aae,
        codeStates['success_queue_table63aae'] = success_queue_table63aaeProps,
        codeStates['setsuccess_queue_table63aae'] = setsuccess_queue_table63aaeProps,
        codeStates['success_queue_journey_group'] = success_queue_journey_group755eb,
        codeStates['setsuccess_queue_journey_group'] = setsuccess_queue_journey_group755eb,
        codeStates['success_queue_journey_group755eb'] = success_queue_journey_group755ebProps,
        codeStates['setsuccess_queue_journey_group755eb'] = setsuccess_queue_journey_group755ebProps,
        codeStates['return_queue_tab'] = return_queue_tab5611e,
        codeStates['setreturn_queue_tab'] = setreturn_queue_tab5611e,
        codeStates['return_queue_tab5611e'] = return_queue_tab5611eProps,
        codeStates['setreturn_queue_tab5611e'] = setreturn_queue_tab5611eProps,
        codeStates['return_queue_table'] = return_queue_table267f0,
        codeStates['setreturn_queue_table'] = setreturn_queue_table267f0,
        codeStates['return_queue_table267f0'] = return_queue_table267f0Props,
        codeStates['setreturn_queue_table267f0'] = setreturn_queue_table267f0Props,
        codeStates['return_queue_journey_group'] = return_queue_journey_group92c55,
        codeStates['setreturn_queue_journey_group'] = setreturn_queue_journey_group92c55,
        codeStates['return_queue_journey_group92c55'] = return_queue_journey_group92c55Props,
        codeStates['setreturn_queue_journey_group92c55'] = setreturn_queue_journey_group92c55Props,
        codeStates['operational_pending_tab'] = operational_pending_tab67331,
        codeStates['setoperational_pending_tab'] = setoperational_pending_tab67331,
        codeStates['operational_pending_tab67331'] = operational_pending_tab67331Props,
        codeStates['setoperational_pending_tab67331'] = setoperational_pending_tab67331Props,
        codeStates['tran_table'] = tran_tablebf33f,
        codeStates['settran_table'] = settran_tablebf33f,
        codeStates['tran_tablebf33f'] = tran_tablebf33fProps,
        codeStates['settran_tablebf33f'] = settran_tablebf33fProps,
        codeStates['vgph_source_main'] = vgph_source_main4eeb1,
        codeStates['setvgph_source_main'] = setvgph_source_main4eeb1,
        codeStates['vgph_source_main4eeb1'] = vgph_source_main4eeb1Props,
        codeStates['setvgph_source_main4eeb1'] = setvgph_source_main4eeb1Props,
        codeStates['operational_pending_journey_group'] = operational_pending_journey_group63667,
        codeStates['setoperational_pending_journey_group'] = setoperational_pending_journey_group63667,
        codeStates['operational_pending_journey_group63667'] = operational_pending_journey_group63667Props,
        codeStates['setoperational_pending_journey_group63667'] = setoperational_pending_journey_group63667Props,
        codeStates['prepare_btn_group'] = prepare_btn_groupc141e,
        codeStates['setprepare_btn_group'] = setprepare_btn_groupc141e,
        codeStates['prepare_btn_groupc141e'] = prepare_btn_groupc141eProps,
        codeStates['setprepare_btn_groupc141e'] = setprepare_btn_groupc141eProps,
        codeStates['dynamicactions'] = dynamicactionseb6b1,
        codeStates['setdynamicactions'] = setdynamicactionseb6b1,
        codeStates['dynamicactionseb6b1'] = dynamicactionseb6b1Props,
        codeStates['setdynamicactionseb6b1'] = setdynamicactionseb6b1Props,
        codeStates['operational_pending_table'] = operational_pending_table0a253,
        codeStates['setoperational_pending_table'] = setoperational_pending_table0a253,
        codeStates['operational_pending_table0a253'] = operational_pending_table0a253Props,
        codeStates['setoperational_pending_table0a253'] = setoperational_pending_table0a253Props,
        codeStates['technical_pending_tab'] = technical_pending_tab0b23f,
        codeStates['settechnical_pending_tab'] = settechnical_pending_tab0b23f,
        codeStates['technical_pending_tab0b23f'] = technical_pending_tab0b23fProps,
        codeStates['settechnical_pending_tab0b23f'] = settechnical_pending_tab0b23fProps,
        codeStates['technical_pending_table'] = technical_pending_table84f30,
        codeStates['settechnical_pending_table'] = settechnical_pending_table84f30,
        codeStates['technical_pending_table84f30'] = technical_pending_table84f30Props,
        codeStates['settechnical_pending_table84f30'] = settechnical_pending_table84f30Props,
        codeStates['technical_pending_journey_group'] = technical_pending_journey_groupe4f03,
        codeStates['settechnical_pending_journey_group'] = settechnical_pending_journey_groupe4f03,
        codeStates['technical_pending_journey_groupe4f03'] = technical_pending_journey_groupe4f03Props,
        codeStates['settechnical_pending_journey_groupe4f03'] = settechnical_pending_journey_groupe4f03Props,
        codeStates['notification_pending_tab'] = notification_pending_tabac197,
        codeStates['setnotification_pending_tab'] = setnotification_pending_tabac197,
        codeStates['notification_pending_tabac197'] = notification_pending_tabac197Props,
        codeStates['setnotification_pending_tabac197'] = setnotification_pending_tabac197Props,
        codeStates['notification_pending_table'] = notification_pending_tablebf98e,
        codeStates['setnotification_pending_table'] = setnotification_pending_tablebf98e,
        codeStates['notification_pending_tablebf98e'] = notification_pending_tablebf98eProps,
        codeStates['setnotification_pending_tablebf98e'] = setnotification_pending_tablebf98eProps,
        codeStates['value_date_notification_pending'] = value_date_notification_pending59020,
        codeStates['setvalue_date_notification_pending'] = setvalue_date_notification_pending59020,
        codeStates['value_date_notification_pending59020'] = value_date_notification_pending59020Props,
        codeStates['setvalue_date_notification_pending59020'] = setvalue_date_notification_pending59020Props,
        codeStates['dr_account_notification_pending'] = dr_account_notification_pendinga96df,
        codeStates['setdr_account_notification_pending'] = setdr_account_notification_pendinga96df,
        codeStates['dr_account_notification_pendinga96df'] = dr_account_notification_pendinga96dfProps,
        codeStates['setdr_account_notification_pendinga96df'] = setdr_account_notification_pendinga96dfProps,
        codeStates['dr_name_notification_pending'] = dr_name_notification_pendingee481,
        codeStates['setdr_name_notification_pending'] = setdr_name_notification_pendingee481,
        codeStates['dr_name_notification_pendingee481'] = dr_name_notification_pendingee481Props,
        codeStates['setdr_name_notification_pendingee481'] = setdr_name_notification_pendingee481Props,
        codeStates['dr_currency_notification_pending'] = dr_currency_notification_pendingb069d,
        codeStates['setdr_currency_notification_pending'] = setdr_currency_notification_pendingb069d,
        codeStates['dr_currency_notification_pendingb069d'] = dr_currency_notification_pendingb069dProps,
        codeStates['setdr_currency_notification_pendingb069d'] = setdr_currency_notification_pendingb069dProps,
        codeStates['dr_amount_notification_pending'] = dr_amount_notification_pendingbeff7,
        codeStates['setdr_amount_notification_pending'] = setdr_amount_notification_pendingbeff7,
        codeStates['dr_amount_notification_pendingbeff7'] = dr_amount_notification_pendingbeff7Props,
        codeStates['setdr_amount_notification_pendingbeff7'] = setdr_amount_notification_pendingbeff7Props,
        codeStates['cr_account_notification_pending'] = cr_account_notification_pendingfcb3d,
        codeStates['setcr_account_notification_pending'] = setcr_account_notification_pendingfcb3d,
        codeStates['cr_account_notification_pendingfcb3d'] = cr_account_notification_pendingfcb3dProps,
        codeStates['setcr_account_notification_pendingfcb3d'] = setcr_account_notification_pendingfcb3dProps,
        codeStates['cr_name_notification_pending'] = cr_name_notification_pending68687,
        codeStates['setcr_name_notification_pending'] = setcr_name_notification_pending68687,
        codeStates['cr_name_notification_pending68687'] = cr_name_notification_pending68687Props,
        codeStates['setcr_name_notification_pending68687'] = setcr_name_notification_pending68687Props,
        codeStates['cr_currency_notification_pending'] = cr_currency_notification_pending636bf,
        codeStates['setcr_currency_notification_pending'] = setcr_currency_notification_pending636bf,
        codeStates['cr_currency_notification_pending636bf'] = cr_currency_notification_pending636bfProps,
        codeStates['setcr_currency_notification_pending636bf'] = setcr_currency_notification_pending636bfProps,
        codeStates['cr_amount_notification_pending'] = cr_amount_notification_pendingdbc46,
        codeStates['setcr_amount_notification_pending'] = setcr_amount_notification_pendingdbc46,
        codeStates['cr_amount_notification_pendingdbc46'] = cr_amount_notification_pendingdbc46Props,
        codeStates['setcr_amount_notification_pendingdbc46'] = setcr_amount_notification_pendingdbc46Props,
        codeStates['uuid_notification_pending'] = uuid_notification_pending3d655,
        codeStates['setuuid_notification_pending'] = setuuid_notification_pending3d655,
        codeStates['uuid_notification_pending3d655'] = uuid_notification_pending3d655Props,
        codeStates['setuuid_notification_pending3d655'] = setuuid_notification_pending3d655Props,
        codeStates['product_code_notification_pending'] = product_code_notification_pending704ca,
        codeStates['setproduct_code_notification_pending'] = setproduct_code_notification_pending704ca,
        codeStates['product_code_notification_pending704ca'] = product_code_notification_pending704caProps,
        codeStates['setproduct_code_notification_pending704ca'] = setproduct_code_notification_pending704caProps,
        codeStates['channel_name_notification_pending'] = channel_name_notification_pending80056,
        codeStates['setchannel_name_notification_pending'] = setchannel_name_notification_pending80056,
        codeStates['channel_name_notification_pending80056'] = channel_name_notification_pending80056Props,
        codeStates['setchannel_name_notification_pending80056'] = setchannel_name_notification_pending80056Props,
        codeStates['remittance_info_notification_pending'] = remittance_info_notification_pendinge8129,
        codeStates['setremittance_info_notification_pending'] = setremittance_info_notification_pendinge8129,
        codeStates['remittance_info_notification_pendinge8129'] = remittance_info_notification_pendinge8129Props,
        codeStates['setremittance_info_notification_pendinge8129'] = setremittance_info_notification_pendinge8129Props,
        codeStates['status_notification_pending'] = status_notification_pending3a57f,
        codeStates['setstatus_notification_pending'] = setstatus_notification_pending3a57f,
        codeStates['status_notification_pending3a57f'] = status_notification_pending3a57fProps,
        codeStates['setstatus_notification_pending3a57f'] = setstatus_notification_pending3a57fProps,
        codeStates['notify_pending_mk_retry_btn'] = notify_pending_mk_retry_btnddf2c,
        codeStates['setnotify_pending_mk_retry_btn'] = setnotify_pending_mk_retry_btnddf2c,
        codeStates['notify_pending_mk_retry_btnddf2c'] = notify_pending_mk_retry_btnddf2cProps,
        codeStates['setnotify_pending_mk_retry_btnddf2c'] = setnotify_pending_mk_retry_btnddf2cProps,
        codeStates['notify_pending_chk_reject_btn'] = notify_pending_chk_reject_btn2e87a,
        codeStates['setnotify_pending_chk_reject_btn'] = setnotify_pending_chk_reject_btn2e87a,
        codeStates['notify_pending_chk_reject_btn2e87a'] = notify_pending_chk_reject_btn2e87aProps,
        codeStates['setnotify_pending_chk_reject_btn2e87a'] = setnotify_pending_chk_reject_btn2e87aProps,
        codeStates['notify_pending_chk_approve_btn'] = notify_pending_chk_approve_btnc7900,
        codeStates['setnotify_pending_chk_approve_btn'] = setnotify_pending_chk_approve_btnc7900,
        codeStates['notify_pending_chk_approve_btnc7900'] = notify_pending_chk_approve_btnc7900Props,
        codeStates['setnotify_pending_chk_approve_btnc7900'] = setnotify_pending_chk_approve_btnc7900Props,
        codeStates['notification_pending_journey_group'] = notification_pending_journey_group85aa9,
        codeStates['setnotification_pending_journey_group'] = setnotification_pending_journey_group85aa9,
        codeStates['notification_pending_journey_group85aa9'] = notification_pending_journey_group85aa9Props,
        codeStates['setnotification_pending_journey_group85aa9'] = setnotification_pending_journey_group85aa9Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const notification_pending_tablebf98eRef = useRef<any>(null);
  const handleClearSearch = () => {
    notification_pending_tablebf98eRef.current?.setSearchParams();
    notification_pending_tablebf98eRef.current?.handleSearch({});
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
        !Array.isArray(notification_pending_tablebf98e) &&
        Object.keys(notification_pending_tablebf98e)?.length > 0
      ) {
        setnotification_pending_tablebf98e({})
        setnotification_pending_tablebf98eProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [notification_pending_tablebf98eProps?.refresh])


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
        gridColumn: '1 / 21',
        gridRow: '1 / 131',
      
        //rowGap: '0px',
        overflow: 'visible',
        backgroundColor:'#ffffff',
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
          settransactionproduct_v1((pre:any)=>({...pre,_selectedGroup_:"notification_pending_table"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tablenotification_pending_table headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={notification_pending_tablebf98eRef} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Groupnotification_pending_table
