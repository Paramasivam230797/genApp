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
import Groupbanda_enterprise_group  from "../Groupbanda_enterprise_group/Groupbanda_enterprise_group";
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
import Textcash_in_cust_text  from "./Textcash_in_cust_text";
import Dropdowncustomer_number_dropdown  from "./Dropdowncustomer_number_dropdown";
import Textcheck_cust_id_text  from "./Textcheck_cust_id_text";
import TextInputcash_recevide_from_cus_text  from "./TextInputcash_recevide_from_cus_text";
import Textcash_recevied_text  from "./Textcash_recevied_text";
import Buttonreview_cash_in  from "./Buttonreview_cash_in";
import CustomWidgetcustomwidget  from "./CustomWidgetcustomwidget";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupdetails_sub_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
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
  const {dfd_availablebalanceamount_v1Props, setdfd_availablebalanceamount_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cardtotalquery_v1Props, setdfd_cardtotalquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cardsuccessquery_v1Props, setdfd_cardsuccessquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cardfailedquery_v1Props, setdfd_cardfailedquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cardpendingquery_v1Props, setdfd_cardpendingquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cardreturnedquery_v1Props, setdfd_cardreturnedquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cptransactionbarchartquery_v1Props, setdfd_cptransactionbarchartquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_recenttransactionsquery_v1Props, setdfd_recenttransactionsquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_loginnamequery_v1Props, setdfd_loginnamequery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_custmobilenocomboquery_v1Props, setdfd_custmobilenocomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_custdetailgroupquery_v1Props, setdfd_custdetailgroupquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_currentdatetimequery_v1Props, setdfd_currentdatetimequery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cashinagentnamebindquery_v1Props, setdfd_cashinagentnamebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_daterangecomboquery_v1Props, setdfd_daterangecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_transactiontypecomboquery_v1Props, setdfd_transactiontypecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_processstatuscomboquery_v1Props, setdfd_processstatuscomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_fromwalletcustquery_v1Props, setdfd_fromwalletcustquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_viewalltranquery_v1Props, setdfd_viewalltranquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cptransactionpiechart_v1Props, setdfd_cptransactionpiechart_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cashfromcustbindfunction_v1Props, setdfd_cashfromcustbindfunction_v1Props} = useContext(TotalContext) as TotalContextProps;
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
  "Agent Operator": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Agent Owner": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Auditor": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Head": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Manager": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Officer": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Operator": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Operator": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Owner": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Customer": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Operator": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Owner": {
    "allowedControls": [
      "cash_in_cust_text",
      "customer_number_dropdown",
      "check_cust_id_text",
      "cash_recevide_from_cus_text",
      "cash_recevied_text",
      "review_cash_in",
      "customwidget"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_agent_group",
      "cash_in_tab_group",
      "home_tab_header",
      "agent_home_header_group",
      "agent_home_group",
      "group",
      "cash_in_group",
      "cash_out_group",
      "all_transaction_group",
      "authorizations_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "piea_chart_group",
      "recent_transactions_group",
      "recent_tran_value_group",
      "cash_in_tab",
      "agent_cash_in_header_group",
      "cash_in_sub_group",
      "cash_in_details_tab_group",
      "cash_in_details_tab_header",
      "details_group",
      "details_sub_group",
      "banda_enterprise_group",
      "review_tab_header",
      "review_group",
      "pin_header",
      "pin_group",
      "pin_value_group",
      "processing_tab_header",
      "processing_group",
      "transactions",
      "view_all_group",
      "transction_lookup_tab_group",
      "view_all",
      "list_group",
      "success_tab",
      "success_list_group",
      "failure_tab",
      "failure_list_group",
      "return_tab",
      "return_list_group"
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
  const {over_all_agent_groupd5815, setover_all_agent_groupd5815}= useContext(TotalContext) as TotalContextProps;
  const {over_all_agent_groupd5815Props, setover_all_agent_groupd5815Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeeb, setcash_in_tab_groupdbeeb}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeebProps, setcash_in_tab_groupdbeebProps}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33, sethome_tab_header30b33}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33Props, sethome_tab_header30b33Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253e, setagent_home_header_group4253e}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253eProps, setagent_home_header_group4253eProps}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21, setagent_home_group9fa21}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21Props, setagent_home_group9fa21Props}= useContext(TotalContext) as TotalContextProps;
  const {group333bb, setgroup333bb}= useContext(TotalContext) as TotalContextProps;
  const {group333bbProps, setgroup333bbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4, setcash_in_group0c9f4}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4Props, setcash_in_group0c9f4Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cd, setcash_out_group794cd}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cdProps, setcash_out_group794cdProps}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126, setall_transaction_groupf1126}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126Props, setall_transaction_groupf1126Props}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9, setauthorizations_groupebbd9}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9Props, setauthorizations_groupebbd9Props}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49, setcombo_groupfbe49}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49Props, setcombo_groupfbe49Props}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5, setcard_groupd8ab5}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5Props, setcard_groupd8ab5Props}= useContext(TotalContext) as TotalContextProps;
  const {total_group865ac, settotal_group865ac}= useContext(TotalContext) as TotalContextProps;
  const {total_group865acProps, settotal_group865acProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4a, setsuccessful_group6db4a}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4aProps, setsuccessful_group6db4aProps}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486, setfailed_groupad486}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486Props, setfailed_groupad486Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3, setpending_group712e3}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3Props, setpending_group712e3Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcf, setreturned_groupdcfcf}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcfProps, setreturned_groupdcfcfProps}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10, setbar_chart_group43f10}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10Props, setbar_chart_group43f10Props}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9e, setpiea_chart_groupb5c9e}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9eProps, setpiea_chart_groupb5c9eProps}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36, setrecent_transactions_groupf5c36}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36Props, setrecent_transactions_groupf5c36Props}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fb, setrecent_tran_value_group8d7fb}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fbProps, setrecent_tran_value_group8d7fbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92, setcash_in_tab08d92}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92Props, setcash_in_tab08d92Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047a, setagent_cash_in_header_group0047a}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047aProps, setagent_cash_in_header_group0047aProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6, setcash_in_sub_group517b6}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6Props, setcash_in_sub_group517b6Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2, setcash_in_details_tab_group830e2}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2Props, setcash_in_details_tab_group830e2Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3d, setcash_in_details_tab_header8ba3d}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3dProps, setcash_in_details_tab_header8ba3dProps}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccae, setdetails_group2ccae}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccaeProps, setdetails_group2ccaeProps}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92, setdetails_sub_group1cc92}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92Props, setdetails_sub_group1cc92Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_cust_text0544a, setcash_in_cust_text0544a}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_cust_text0544aProps, setcash_in_cust_text0544aProps}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123adProps, setbanda_enterprise_group123adProps}= useContext(TotalContext) as TotalContextProps;
  const {customer_number_dropdown98bdf, setcustomer_number_dropdown98bdf}= useContext(TotalContext) as TotalContextProps;
  const {customer_number_dropdown98bdfProps, setcustomer_number_dropdown98bdfProps}= useContext(TotalContext) as TotalContextProps;
  const {check_cust_id_textb10fa, setcheck_cust_id_textb10fa}= useContext(TotalContext) as TotalContextProps;
  const {check_cust_id_textb10faProps, setcheck_cust_id_textb10faProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_recevide_from_cus_textf5dc8, setcash_recevide_from_cus_textf5dc8}= useContext(TotalContext) as TotalContextProps;
  const {cash_recevide_from_cus_textf5dc8Props, setcash_recevide_from_cus_textf5dc8Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_recevied_texteaa1b, setcash_recevied_texteaa1b}= useContext(TotalContext) as TotalContextProps;
  const {cash_recevied_texteaa1bProps, setcash_recevied_texteaa1bProps}= useContext(TotalContext) as TotalContextProps;
  const {review_cash_in6701a, setreview_cash_in6701a}= useContext(TotalContext) as TotalContextProps;
  const {review_cash_in6701aProps, setreview_cash_in6701aProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8a23d, setcustomwidget8a23d}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8a23dProps, setcustomwidget8a23dProps}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92e, setreview_tab_header7f92e}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92eProps, setreview_tab_header7f92eProps}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047, setreview_groupe9047}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047Props, setreview_groupe9047Props}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfab, setpin_header2dfab}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfabProps, setpin_header2dfabProps}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3, setpin_group6b7b3}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3Props, setpin_group6b7b3Props}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179, setpin_value_groupa4179}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179Props, setpin_value_groupa4179Props}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005, setprocessing_tab_header65005}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005Props, setprocessing_tab_header65005Props}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32d, setprocessing_groupcf32d}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32dProps, setprocessing_groupcf32dProps}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112, settransactions5c112}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112Props, settransactions5c112Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440, setview_all_group49440}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440Props, setview_all_group49440Props}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7, settransction_lookup_tab_group50ba7}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7Props, settransction_lookup_tab_group50ba7Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007, setview_all88007}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007Props, setview_all88007Props}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42e, setlist_group0a42e}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42eProps, setlist_group0a42eProps}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322ca, setsuccess_tab322ca}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322caProps, setsuccess_tab322caProps}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8b, setsuccess_list_groupc4f8b}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8bProps, setsuccess_list_groupc4f8bProps}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93, setfailure_tab7cf93}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93Props, setfailure_tab7cf93Props}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531a, setfailure_list_group9531a}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531aProps, setfailure_list_group9531aProps}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302f, setreturn_tab3302f}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302fProps, setreturn_tab3302fProps}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3, setreturn_list_group8f2a3}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3Props, setreturn_list_group8f2a3Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {agentportal_v1, setagentportal_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1',
    [user],
    'GroupDetailsSubGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "3503be10937548189fb09353e091cc92");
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
    setdetails_sub_group1cc92Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("cash_in_cust_text")){
        setcash_in_cust_text0544a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cash_in_cust_text0544a?.isDisabled==null)
      {
        setcash_in_cust_text0544a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("banda_enterprise_group")){
        setbanda_enterprise_group123ad((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(banda_enterprise_group123ad?.isDisabled==null)
      {
        setbanda_enterprise_group123ad((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customer_number_dropdown")){
        setcustomer_number_dropdown98bdf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customer_number_dropdown98bdf?.isDisabled==null)
      {
        setcustomer_number_dropdown98bdf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("check_cust_id_text")){
        setcheck_cust_id_textb10fa((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(check_cust_id_textb10fa?.isDisabled==null)
      {
        setcheck_cust_id_textb10fa((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cash_recevide_from_cus_text")){
        setcash_recevide_from_cus_textf5dc8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cash_recevide_from_cus_textf5dc8?.isDisabled==null)
      {
        setcash_recevide_from_cus_textf5dc8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cash_recevied_text")){
        setcash_recevied_texteaa1b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cash_recevied_texteaa1b?.isDisabled==null)
      {
        setcash_recevied_texteaa1b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("review_cash_in")){
        setreview_cash_in6701a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(review_cash_in6701a?.isDisabled==null)
      {
        setreview_cash_in6701a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customwidget")){
        setcustomwidget8a23d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customwidget8a23d?.isDisabled==null)
      {
        setcustomwidget8a23d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['over_all_agent_group'] = over_all_agent_groupd5815,
        codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815,
        codeStates['over_all_agent_groupd5815'] = over_all_agent_groupd5815Props,
        codeStates['setover_all_agent_groupd5815'] = setover_all_agent_groupd5815Props,
        codeStates['cash_in_tab_group'] = cash_in_tab_groupdbeeb,
        codeStates['setcash_in_tab_group'] = setcash_in_tab_groupdbeeb,
        codeStates['cash_in_tab_groupdbeeb'] = cash_in_tab_groupdbeebProps,
        codeStates['setcash_in_tab_groupdbeeb'] = setcash_in_tab_groupdbeebProps,
        codeStates['home_tab_header'] = home_tab_header30b33,
        codeStates['sethome_tab_header'] = sethome_tab_header30b33,
        codeStates['home_tab_header30b33'] = home_tab_header30b33Props,
        codeStates['sethome_tab_header30b33'] = sethome_tab_header30b33Props,
        codeStates['agent_home_header_group'] = agent_home_header_group4253e,
        codeStates['setagent_home_header_group'] = setagent_home_header_group4253e,
        codeStates['agent_home_header_group4253e'] = agent_home_header_group4253eProps,
        codeStates['setagent_home_header_group4253e'] = setagent_home_header_group4253eProps,
        codeStates['agent_home_group'] = agent_home_group9fa21,
        codeStates['setagent_home_group'] = setagent_home_group9fa21,
        codeStates['agent_home_group9fa21'] = agent_home_group9fa21Props,
        codeStates['setagent_home_group9fa21'] = setagent_home_group9fa21Props,
        codeStates['group'] = group333bb,
        codeStates['setgroup'] = setgroup333bb,
        codeStates['group333bb'] = group333bbProps,
        codeStates['setgroup333bb'] = setgroup333bbProps,
        codeStates['cash_in_group'] = cash_in_group0c9f4,
        codeStates['setcash_in_group'] = setcash_in_group0c9f4,
        codeStates['cash_in_group0c9f4'] = cash_in_group0c9f4Props,
        codeStates['setcash_in_group0c9f4'] = setcash_in_group0c9f4Props,
        codeStates['cash_out_group'] = cash_out_group794cd,
        codeStates['setcash_out_group'] = setcash_out_group794cd,
        codeStates['cash_out_group794cd'] = cash_out_group794cdProps,
        codeStates['setcash_out_group794cd'] = setcash_out_group794cdProps,
        codeStates['all_transaction_group'] = all_transaction_groupf1126,
        codeStates['setall_transaction_group'] = setall_transaction_groupf1126,
        codeStates['all_transaction_groupf1126'] = all_transaction_groupf1126Props,
        codeStates['setall_transaction_groupf1126'] = setall_transaction_groupf1126Props,
        codeStates['authorizations_group'] = authorizations_groupebbd9,
        codeStates['setauthorizations_group'] = setauthorizations_groupebbd9,
        codeStates['authorizations_groupebbd9'] = authorizations_groupebbd9Props,
        codeStates['setauthorizations_groupebbd9'] = setauthorizations_groupebbd9Props,
        codeStates['combo_group'] = combo_groupfbe49,
        codeStates['setcombo_group'] = setcombo_groupfbe49,
        codeStates['combo_groupfbe49'] = combo_groupfbe49Props,
        codeStates['setcombo_groupfbe49'] = setcombo_groupfbe49Props,
        codeStates['card_group'] = card_groupd8ab5,
        codeStates['setcard_group'] = setcard_groupd8ab5,
        codeStates['card_groupd8ab5'] = card_groupd8ab5Props,
        codeStates['setcard_groupd8ab5'] = setcard_groupd8ab5Props,
        codeStates['total_group'] = total_group865ac,
        codeStates['settotal_group'] = settotal_group865ac,
        codeStates['total_group865ac'] = total_group865acProps,
        codeStates['settotal_group865ac'] = settotal_group865acProps,
        codeStates['successful_group'] = successful_group6db4a,
        codeStates['setsuccessful_group'] = setsuccessful_group6db4a,
        codeStates['successful_group6db4a'] = successful_group6db4aProps,
        codeStates['setsuccessful_group6db4a'] = setsuccessful_group6db4aProps,
        codeStates['failed_group'] = failed_groupad486,
        codeStates['setfailed_group'] = setfailed_groupad486,
        codeStates['failed_groupad486'] = failed_groupad486Props,
        codeStates['setfailed_groupad486'] = setfailed_groupad486Props,
        codeStates['pending_group'] = pending_group712e3,
        codeStates['setpending_group'] = setpending_group712e3,
        codeStates['pending_group712e3'] = pending_group712e3Props,
        codeStates['setpending_group712e3'] = setpending_group712e3Props,
        codeStates['returned_group'] = returned_groupdcfcf,
        codeStates['setreturned_group'] = setreturned_groupdcfcf,
        codeStates['returned_groupdcfcf'] = returned_groupdcfcfProps,
        codeStates['setreturned_groupdcfcf'] = setreturned_groupdcfcfProps,
        codeStates['bar_chart_group'] = bar_chart_group43f10,
        codeStates['setbar_chart_group'] = setbar_chart_group43f10,
        codeStates['bar_chart_group43f10'] = bar_chart_group43f10Props,
        codeStates['setbar_chart_group43f10'] = setbar_chart_group43f10Props,
        codeStates['piea_chart_group'] = piea_chart_groupb5c9e,
        codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e,
        codeStates['piea_chart_groupb5c9e'] = piea_chart_groupb5c9eProps,
        codeStates['setpiea_chart_groupb5c9e'] = setpiea_chart_groupb5c9eProps,
        codeStates['recent_transactions_group'] = recent_transactions_groupf5c36,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36,
        codeStates['recent_transactions_groupf5c36'] = recent_transactions_groupf5c36Props,
        codeStates['setrecent_transactions_groupf5c36'] = setrecent_transactions_groupf5c36Props,
        codeStates['recent_tran_value_group'] = recent_tran_value_group8d7fb,
        codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb,
        codeStates['recent_tran_value_group8d7fb'] = recent_tran_value_group8d7fbProps,
        codeStates['setrecent_tran_value_group8d7fb'] = setrecent_tran_value_group8d7fbProps,
        codeStates['cash_in_tab'] = cash_in_tab08d92,
        codeStates['setcash_in_tab'] = setcash_in_tab08d92,
        codeStates['cash_in_tab08d92'] = cash_in_tab08d92Props,
        codeStates['setcash_in_tab08d92'] = setcash_in_tab08d92Props,
        codeStates['agent_cash_in_header_group'] = agent_cash_in_header_group0047a,
        codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a,
        codeStates['agent_cash_in_header_group0047a'] = agent_cash_in_header_group0047aProps,
        codeStates['setagent_cash_in_header_group0047a'] = setagent_cash_in_header_group0047aProps,
        codeStates['cash_in_sub_group'] = cash_in_sub_group517b6,
        codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6,
        codeStates['cash_in_sub_group517b6'] = cash_in_sub_group517b6Props,
        codeStates['setcash_in_sub_group517b6'] = setcash_in_sub_group517b6Props,
        codeStates['cash_in_details_tab_group'] = cash_in_details_tab_group830e2,
        codeStates['setcash_in_details_tab_group'] = setcash_in_details_tab_group830e2,
        codeStates['cash_in_details_tab_group830e2'] = cash_in_details_tab_group830e2Props,
        codeStates['setcash_in_details_tab_group830e2'] = setcash_in_details_tab_group830e2Props,
        codeStates['cash_in_details_tab_header'] = cash_in_details_tab_header8ba3d,
        codeStates['setcash_in_details_tab_header'] = setcash_in_details_tab_header8ba3d,
        codeStates['cash_in_details_tab_header8ba3d'] = cash_in_details_tab_header8ba3dProps,
        codeStates['setcash_in_details_tab_header8ba3d'] = setcash_in_details_tab_header8ba3dProps,
        codeStates['details_group'] = details_group2ccae,
        codeStates['setdetails_group'] = setdetails_group2ccae,
        codeStates['details_group2ccae'] = details_group2ccaeProps,
        codeStates['setdetails_group2ccae'] = setdetails_group2ccaeProps,
        codeStates['details_sub_group'] = details_sub_group1cc92,
        codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92,
        codeStates['details_sub_group1cc92'] = details_sub_group1cc92Props,
        codeStates['setdetails_sub_group1cc92'] = setdetails_sub_group1cc92Props,
        codeStates['cash_in_cust_text'] = cash_in_cust_text0544a,
        codeStates['setcash_in_cust_text'] = setcash_in_cust_text0544a,
        codeStates['cash_in_cust_text0544a'] = cash_in_cust_text0544aProps,
        codeStates['setcash_in_cust_text0544a'] = setcash_in_cust_text0544aProps,
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
        codeStates['customer_number_dropdown'] = customer_number_dropdown98bdf,
        codeStates['setcustomer_number_dropdown'] = setcustomer_number_dropdown98bdf,
        codeStates['customer_number_dropdown98bdf'] = customer_number_dropdown98bdfProps,
        codeStates['setcustomer_number_dropdown98bdf'] = setcustomer_number_dropdown98bdfProps,
        codeStates['check_cust_id_text'] = check_cust_id_textb10fa,
        codeStates['setcheck_cust_id_text'] = setcheck_cust_id_textb10fa,
        codeStates['check_cust_id_textb10fa'] = check_cust_id_textb10faProps,
        codeStates['setcheck_cust_id_textb10fa'] = setcheck_cust_id_textb10faProps,
        codeStates['cash_recevide_from_cus_text'] = cash_recevide_from_cus_textf5dc8,
        codeStates['setcash_recevide_from_cus_text'] = setcash_recevide_from_cus_textf5dc8,
        codeStates['cash_recevide_from_cus_textf5dc8'] = cash_recevide_from_cus_textf5dc8Props,
        codeStates['setcash_recevide_from_cus_textf5dc8'] = setcash_recevide_from_cus_textf5dc8Props,
        codeStates['cash_recevied_text'] = cash_recevied_texteaa1b,
        codeStates['setcash_recevied_text'] = setcash_recevied_texteaa1b,
        codeStates['cash_recevied_texteaa1b'] = cash_recevied_texteaa1bProps,
        codeStates['setcash_recevied_texteaa1b'] = setcash_recevied_texteaa1bProps,
        codeStates['review_cash_in'] = review_cash_in6701a,
        codeStates['setreview_cash_in'] = setreview_cash_in6701a,
        codeStates['review_cash_in6701a'] = review_cash_in6701aProps,
        codeStates['setreview_cash_in6701a'] = setreview_cash_in6701aProps,
        codeStates['customwidget'] = customwidget8a23d,
        codeStates['setcustomwidget'] = setcustomwidget8a23d,
        codeStates['customwidget8a23d'] = customwidget8a23dProps,
        codeStates['setcustomwidget8a23d'] = setcustomwidget8a23dProps,
        codeStates['review_tab_header'] = review_tab_header7f92e,
        codeStates['setreview_tab_header'] = setreview_tab_header7f92e,
        codeStates['review_tab_header7f92e'] = review_tab_header7f92eProps,
        codeStates['setreview_tab_header7f92e'] = setreview_tab_header7f92eProps,
        codeStates['review_group'] = review_groupe9047,
        codeStates['setreview_group'] = setreview_groupe9047,
        codeStates['review_groupe9047'] = review_groupe9047Props,
        codeStates['setreview_groupe9047'] = setreview_groupe9047Props,
        codeStates['pin_header'] = pin_header2dfab,
        codeStates['setpin_header'] = setpin_header2dfab,
        codeStates['pin_header2dfab'] = pin_header2dfabProps,
        codeStates['setpin_header2dfab'] = setpin_header2dfabProps,
        codeStates['pin_group'] = pin_group6b7b3,
        codeStates['setpin_group'] = setpin_group6b7b3,
        codeStates['pin_group6b7b3'] = pin_group6b7b3Props,
        codeStates['setpin_group6b7b3'] = setpin_group6b7b3Props,
        codeStates['pin_value_group'] = pin_value_groupa4179,
        codeStates['setpin_value_group'] = setpin_value_groupa4179,
        codeStates['pin_value_groupa4179'] = pin_value_groupa4179Props,
        codeStates['setpin_value_groupa4179'] = setpin_value_groupa4179Props,
        codeStates['processing_tab_header'] = processing_tab_header65005,
        codeStates['setprocessing_tab_header'] = setprocessing_tab_header65005,
        codeStates['processing_tab_header65005'] = processing_tab_header65005Props,
        codeStates['setprocessing_tab_header65005'] = setprocessing_tab_header65005Props,
        codeStates['processing_group'] = processing_groupcf32d,
        codeStates['setprocessing_group'] = setprocessing_groupcf32d,
        codeStates['processing_groupcf32d'] = processing_groupcf32dProps,
        codeStates['setprocessing_groupcf32d'] = setprocessing_groupcf32dProps,
        codeStates['transactions'] = transactions5c112,
        codeStates['settransactions'] = settransactions5c112,
        codeStates['transactions5c112'] = transactions5c112Props,
        codeStates['settransactions5c112'] = settransactions5c112Props,
        codeStates['view_all_group'] = view_all_group49440,
        codeStates['setview_all_group'] = setview_all_group49440,
        codeStates['view_all_group49440'] = view_all_group49440Props,
        codeStates['setview_all_group49440'] = setview_all_group49440Props,
        codeStates['transction_lookup_tab_group'] = transction_lookup_tab_group50ba7,
        codeStates['settransction_lookup_tab_group'] = settransction_lookup_tab_group50ba7,
        codeStates['transction_lookup_tab_group50ba7'] = transction_lookup_tab_group50ba7Props,
        codeStates['settransction_lookup_tab_group50ba7'] = settransction_lookup_tab_group50ba7Props,
        codeStates['view_all'] = view_all88007,
        codeStates['setview_all'] = setview_all88007,
        codeStates['view_all88007'] = view_all88007Props,
        codeStates['setview_all88007'] = setview_all88007Props,
        codeStates['list_group'] = list_group0a42e,
        codeStates['setlist_group'] = setlist_group0a42e,
        codeStates['list_group0a42e'] = list_group0a42eProps,
        codeStates['setlist_group0a42e'] = setlist_group0a42eProps,
        codeStates['success_tab'] = success_tab322ca,
        codeStates['setsuccess_tab'] = setsuccess_tab322ca,
        codeStates['success_tab322ca'] = success_tab322caProps,
        codeStates['setsuccess_tab322ca'] = setsuccess_tab322caProps,
        codeStates['success_list_group'] = success_list_groupc4f8b,
        codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b,
        codeStates['success_list_groupc4f8b'] = success_list_groupc4f8bProps,
        codeStates['setsuccess_list_groupc4f8b'] = setsuccess_list_groupc4f8bProps,
        codeStates['failure_tab'] = failure_tab7cf93,
        codeStates['setfailure_tab'] = setfailure_tab7cf93,
        codeStates['failure_tab7cf93'] = failure_tab7cf93Props,
        codeStates['setfailure_tab7cf93'] = setfailure_tab7cf93Props,
        codeStates['failure_list_group'] = failure_list_group9531a,
        codeStates['setfailure_list_group'] = setfailure_list_group9531a,
        codeStates['failure_list_group9531a'] = failure_list_group9531aProps,
        codeStates['setfailure_list_group9531a'] = setfailure_list_group9531aProps,
        codeStates['return_tab'] = return_tab3302f,
        codeStates['setreturn_tab'] = setreturn_tab3302f,
        codeStates['return_tab3302f'] = return_tab3302fProps,
        codeStates['setreturn_tab3302f'] = setreturn_tab3302fProps,
        codeStates['return_list_group'] = return_list_group8f2a3,
        codeStates['setreturn_list_group'] = setreturn_list_group8f2a3,
        codeStates['return_list_group8f2a3'] = return_list_group8f2a3Props,
        codeStates['setreturn_list_group8f2a3'] = setreturn_list_group8f2a3Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(details_sub_group1cc92Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setdetails_sub_group1cc92Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setcash_in_cust_text0544a((pre:any)=>({...pre,isDisabled:null}));
       setbanda_enterprise_group123ad((pre:any)=>({...pre,isDisabled:null}));
       setcustomer_number_dropdown98bdf((pre:any)=>({...pre,isDisabled:null}));
       setcheck_cust_id_textb10fa((pre:any)=>({...pre,isDisabled:null}));
       setcash_recevide_from_cus_textf5dc8((pre:any)=>({...pre,isDisabled:null}));
       setcash_recevied_texteaa1b((pre:any)=>({...pre,isDisabled:null}));
       setreview_cash_in6701a((pre:any)=>({...pre,isDisabled:null}));
       setcustomwidget8a23d((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = details_sub_group1cc92Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = details_sub_group1cc92Props?.isDisabled === true;
      setcash_in_cust_text0544a((pre:any)=>({...pre,isDisabled:disabled}));
      setbanda_enterprise_group123ad((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomer_number_dropdown98bdf((pre:any)=>({...pre,isDisabled:disabled}));
      setcheck_cust_id_textb10fa((pre:any)=>({...pre,isDisabled:disabled}));
      setcash_recevide_from_cus_textf5dc8((pre:any)=>({...pre,isDisabled:disabled}));
      setcash_recevied_texteaa1b((pre:any)=>({...pre,isDisabled:disabled}));
      setreview_cash_in6701a((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomwidget8a23d((pre:any)=>({...pre,isDisabled:disabled}));
},[details_sub_group1cc92Props?.isDisabled, details_sub_group1cc92Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "3503be10937548189fb09353e091cc92");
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
        codeStates['over_all_agent_group'] = over_all_agent_groupd5815,
        codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815,
        codeStates['over_all_agent_groupd5815'] = over_all_agent_groupd5815Props,
        codeStates['setover_all_agent_groupd5815'] = setover_all_agent_groupd5815Props,
        codeStates['cash_in_tab_group'] = cash_in_tab_groupdbeeb,
        codeStates['setcash_in_tab_group'] = setcash_in_tab_groupdbeeb,
        codeStates['cash_in_tab_groupdbeeb'] = cash_in_tab_groupdbeebProps,
        codeStates['setcash_in_tab_groupdbeeb'] = setcash_in_tab_groupdbeebProps,
        codeStates['home_tab_header'] = home_tab_header30b33,
        codeStates['sethome_tab_header'] = sethome_tab_header30b33,
        codeStates['home_tab_header30b33'] = home_tab_header30b33Props,
        codeStates['sethome_tab_header30b33'] = sethome_tab_header30b33Props,
        codeStates['agent_home_header_group'] = agent_home_header_group4253e,
        codeStates['setagent_home_header_group'] = setagent_home_header_group4253e,
        codeStates['agent_home_header_group4253e'] = agent_home_header_group4253eProps,
        codeStates['setagent_home_header_group4253e'] = setagent_home_header_group4253eProps,
        codeStates['agent_home_group'] = agent_home_group9fa21,
        codeStates['setagent_home_group'] = setagent_home_group9fa21,
        codeStates['agent_home_group9fa21'] = agent_home_group9fa21Props,
        codeStates['setagent_home_group9fa21'] = setagent_home_group9fa21Props,
        codeStates['group'] = group333bb,
        codeStates['setgroup'] = setgroup333bb,
        codeStates['group333bb'] = group333bbProps,
        codeStates['setgroup333bb'] = setgroup333bbProps,
        codeStates['cash_in_group'] = cash_in_group0c9f4,
        codeStates['setcash_in_group'] = setcash_in_group0c9f4,
        codeStates['cash_in_group0c9f4'] = cash_in_group0c9f4Props,
        codeStates['setcash_in_group0c9f4'] = setcash_in_group0c9f4Props,
        codeStates['cash_out_group'] = cash_out_group794cd,
        codeStates['setcash_out_group'] = setcash_out_group794cd,
        codeStates['cash_out_group794cd'] = cash_out_group794cdProps,
        codeStates['setcash_out_group794cd'] = setcash_out_group794cdProps,
        codeStates['all_transaction_group'] = all_transaction_groupf1126,
        codeStates['setall_transaction_group'] = setall_transaction_groupf1126,
        codeStates['all_transaction_groupf1126'] = all_transaction_groupf1126Props,
        codeStates['setall_transaction_groupf1126'] = setall_transaction_groupf1126Props,
        codeStates['authorizations_group'] = authorizations_groupebbd9,
        codeStates['setauthorizations_group'] = setauthorizations_groupebbd9,
        codeStates['authorizations_groupebbd9'] = authorizations_groupebbd9Props,
        codeStates['setauthorizations_groupebbd9'] = setauthorizations_groupebbd9Props,
        codeStates['combo_group'] = combo_groupfbe49,
        codeStates['setcombo_group'] = setcombo_groupfbe49,
        codeStates['combo_groupfbe49'] = combo_groupfbe49Props,
        codeStates['setcombo_groupfbe49'] = setcombo_groupfbe49Props,
        codeStates['card_group'] = card_groupd8ab5,
        codeStates['setcard_group'] = setcard_groupd8ab5,
        codeStates['card_groupd8ab5'] = card_groupd8ab5Props,
        codeStates['setcard_groupd8ab5'] = setcard_groupd8ab5Props,
        codeStates['total_group'] = total_group865ac,
        codeStates['settotal_group'] = settotal_group865ac,
        codeStates['total_group865ac'] = total_group865acProps,
        codeStates['settotal_group865ac'] = settotal_group865acProps,
        codeStates['successful_group'] = successful_group6db4a,
        codeStates['setsuccessful_group'] = setsuccessful_group6db4a,
        codeStates['successful_group6db4a'] = successful_group6db4aProps,
        codeStates['setsuccessful_group6db4a'] = setsuccessful_group6db4aProps,
        codeStates['failed_group'] = failed_groupad486,
        codeStates['setfailed_group'] = setfailed_groupad486,
        codeStates['failed_groupad486'] = failed_groupad486Props,
        codeStates['setfailed_groupad486'] = setfailed_groupad486Props,
        codeStates['pending_group'] = pending_group712e3,
        codeStates['setpending_group'] = setpending_group712e3,
        codeStates['pending_group712e3'] = pending_group712e3Props,
        codeStates['setpending_group712e3'] = setpending_group712e3Props,
        codeStates['returned_group'] = returned_groupdcfcf,
        codeStates['setreturned_group'] = setreturned_groupdcfcf,
        codeStates['returned_groupdcfcf'] = returned_groupdcfcfProps,
        codeStates['setreturned_groupdcfcf'] = setreturned_groupdcfcfProps,
        codeStates['bar_chart_group'] = bar_chart_group43f10,
        codeStates['setbar_chart_group'] = setbar_chart_group43f10,
        codeStates['bar_chart_group43f10'] = bar_chart_group43f10Props,
        codeStates['setbar_chart_group43f10'] = setbar_chart_group43f10Props,
        codeStates['piea_chart_group'] = piea_chart_groupb5c9e,
        codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e,
        codeStates['piea_chart_groupb5c9e'] = piea_chart_groupb5c9eProps,
        codeStates['setpiea_chart_groupb5c9e'] = setpiea_chart_groupb5c9eProps,
        codeStates['recent_transactions_group'] = recent_transactions_groupf5c36,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36,
        codeStates['recent_transactions_groupf5c36'] = recent_transactions_groupf5c36Props,
        codeStates['setrecent_transactions_groupf5c36'] = setrecent_transactions_groupf5c36Props,
        codeStates['recent_tran_value_group'] = recent_tran_value_group8d7fb,
        codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb,
        codeStates['recent_tran_value_group8d7fb'] = recent_tran_value_group8d7fbProps,
        codeStates['setrecent_tran_value_group8d7fb'] = setrecent_tran_value_group8d7fbProps,
        codeStates['cash_in_tab'] = cash_in_tab08d92,
        codeStates['setcash_in_tab'] = setcash_in_tab08d92,
        codeStates['cash_in_tab08d92'] = cash_in_tab08d92Props,
        codeStates['setcash_in_tab08d92'] = setcash_in_tab08d92Props,
        codeStates['agent_cash_in_header_group'] = agent_cash_in_header_group0047a,
        codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a,
        codeStates['agent_cash_in_header_group0047a'] = agent_cash_in_header_group0047aProps,
        codeStates['setagent_cash_in_header_group0047a'] = setagent_cash_in_header_group0047aProps,
        codeStates['cash_in_sub_group'] = cash_in_sub_group517b6,
        codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6,
        codeStates['cash_in_sub_group517b6'] = cash_in_sub_group517b6Props,
        codeStates['setcash_in_sub_group517b6'] = setcash_in_sub_group517b6Props,
        codeStates['cash_in_details_tab_group'] = cash_in_details_tab_group830e2,
        codeStates['setcash_in_details_tab_group'] = setcash_in_details_tab_group830e2,
        codeStates['cash_in_details_tab_group830e2'] = cash_in_details_tab_group830e2Props,
        codeStates['setcash_in_details_tab_group830e2'] = setcash_in_details_tab_group830e2Props,
        codeStates['cash_in_details_tab_header'] = cash_in_details_tab_header8ba3d,
        codeStates['setcash_in_details_tab_header'] = setcash_in_details_tab_header8ba3d,
        codeStates['cash_in_details_tab_header8ba3d'] = cash_in_details_tab_header8ba3dProps,
        codeStates['setcash_in_details_tab_header8ba3d'] = setcash_in_details_tab_header8ba3dProps,
        codeStates['details_group'] = details_group2ccae,
        codeStates['setdetails_group'] = setdetails_group2ccae,
        codeStates['details_group2ccae'] = details_group2ccaeProps,
        codeStates['setdetails_group2ccae'] = setdetails_group2ccaeProps,
        codeStates['details_sub_group'] = details_sub_group1cc92,
        codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92,
        codeStates['details_sub_group1cc92'] = details_sub_group1cc92Props,
        codeStates['setdetails_sub_group1cc92'] = setdetails_sub_group1cc92Props,
        codeStates['cash_in_cust_text'] = cash_in_cust_text0544a,
        codeStates['setcash_in_cust_text'] = setcash_in_cust_text0544a,
        codeStates['cash_in_cust_text0544a'] = cash_in_cust_text0544aProps,
        codeStates['setcash_in_cust_text0544a'] = setcash_in_cust_text0544aProps,
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
        codeStates['customer_number_dropdown'] = customer_number_dropdown98bdf,
        codeStates['setcustomer_number_dropdown'] = setcustomer_number_dropdown98bdf,
        codeStates['customer_number_dropdown98bdf'] = customer_number_dropdown98bdfProps,
        codeStates['setcustomer_number_dropdown98bdf'] = setcustomer_number_dropdown98bdfProps,
        codeStates['check_cust_id_text'] = check_cust_id_textb10fa,
        codeStates['setcheck_cust_id_text'] = setcheck_cust_id_textb10fa,
        codeStates['check_cust_id_textb10fa'] = check_cust_id_textb10faProps,
        codeStates['setcheck_cust_id_textb10fa'] = setcheck_cust_id_textb10faProps,
        codeStates['cash_recevide_from_cus_text'] = cash_recevide_from_cus_textf5dc8,
        codeStates['setcash_recevide_from_cus_text'] = setcash_recevide_from_cus_textf5dc8,
        codeStates['cash_recevide_from_cus_textf5dc8'] = cash_recevide_from_cus_textf5dc8Props,
        codeStates['setcash_recevide_from_cus_textf5dc8'] = setcash_recevide_from_cus_textf5dc8Props,
        codeStates['cash_recevied_text'] = cash_recevied_texteaa1b,
        codeStates['setcash_recevied_text'] = setcash_recevied_texteaa1b,
        codeStates['cash_recevied_texteaa1b'] = cash_recevied_texteaa1bProps,
        codeStates['setcash_recevied_texteaa1b'] = setcash_recevied_texteaa1bProps,
        codeStates['review_cash_in'] = review_cash_in6701a,
        codeStates['setreview_cash_in'] = setreview_cash_in6701a,
        codeStates['review_cash_in6701a'] = review_cash_in6701aProps,
        codeStates['setreview_cash_in6701a'] = setreview_cash_in6701aProps,
        codeStates['customwidget'] = customwidget8a23d,
        codeStates['setcustomwidget'] = setcustomwidget8a23d,
        codeStates['customwidget8a23d'] = customwidget8a23dProps,
        codeStates['setcustomwidget8a23d'] = setcustomwidget8a23dProps,
        codeStates['review_tab_header'] = review_tab_header7f92e,
        codeStates['setreview_tab_header'] = setreview_tab_header7f92e,
        codeStates['review_tab_header7f92e'] = review_tab_header7f92eProps,
        codeStates['setreview_tab_header7f92e'] = setreview_tab_header7f92eProps,
        codeStates['review_group'] = review_groupe9047,
        codeStates['setreview_group'] = setreview_groupe9047,
        codeStates['review_groupe9047'] = review_groupe9047Props,
        codeStates['setreview_groupe9047'] = setreview_groupe9047Props,
        codeStates['pin_header'] = pin_header2dfab,
        codeStates['setpin_header'] = setpin_header2dfab,
        codeStates['pin_header2dfab'] = pin_header2dfabProps,
        codeStates['setpin_header2dfab'] = setpin_header2dfabProps,
        codeStates['pin_group'] = pin_group6b7b3,
        codeStates['setpin_group'] = setpin_group6b7b3,
        codeStates['pin_group6b7b3'] = pin_group6b7b3Props,
        codeStates['setpin_group6b7b3'] = setpin_group6b7b3Props,
        codeStates['pin_value_group'] = pin_value_groupa4179,
        codeStates['setpin_value_group'] = setpin_value_groupa4179,
        codeStates['pin_value_groupa4179'] = pin_value_groupa4179Props,
        codeStates['setpin_value_groupa4179'] = setpin_value_groupa4179Props,
        codeStates['processing_tab_header'] = processing_tab_header65005,
        codeStates['setprocessing_tab_header'] = setprocessing_tab_header65005,
        codeStates['processing_tab_header65005'] = processing_tab_header65005Props,
        codeStates['setprocessing_tab_header65005'] = setprocessing_tab_header65005Props,
        codeStates['processing_group'] = processing_groupcf32d,
        codeStates['setprocessing_group'] = setprocessing_groupcf32d,
        codeStates['processing_groupcf32d'] = processing_groupcf32dProps,
        codeStates['setprocessing_groupcf32d'] = setprocessing_groupcf32dProps,
        codeStates['transactions'] = transactions5c112,
        codeStates['settransactions'] = settransactions5c112,
        codeStates['transactions5c112'] = transactions5c112Props,
        codeStates['settransactions5c112'] = settransactions5c112Props,
        codeStates['view_all_group'] = view_all_group49440,
        codeStates['setview_all_group'] = setview_all_group49440,
        codeStates['view_all_group49440'] = view_all_group49440Props,
        codeStates['setview_all_group49440'] = setview_all_group49440Props,
        codeStates['transction_lookup_tab_group'] = transction_lookup_tab_group50ba7,
        codeStates['settransction_lookup_tab_group'] = settransction_lookup_tab_group50ba7,
        codeStates['transction_lookup_tab_group50ba7'] = transction_lookup_tab_group50ba7Props,
        codeStates['settransction_lookup_tab_group50ba7'] = settransction_lookup_tab_group50ba7Props,
        codeStates['view_all'] = view_all88007,
        codeStates['setview_all'] = setview_all88007,
        codeStates['view_all88007'] = view_all88007Props,
        codeStates['setview_all88007'] = setview_all88007Props,
        codeStates['list_group'] = list_group0a42e,
        codeStates['setlist_group'] = setlist_group0a42e,
        codeStates['list_group0a42e'] = list_group0a42eProps,
        codeStates['setlist_group0a42e'] = setlist_group0a42eProps,
        codeStates['success_tab'] = success_tab322ca,
        codeStates['setsuccess_tab'] = setsuccess_tab322ca,
        codeStates['success_tab322ca'] = success_tab322caProps,
        codeStates['setsuccess_tab322ca'] = setsuccess_tab322caProps,
        codeStates['success_list_group'] = success_list_groupc4f8b,
        codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b,
        codeStates['success_list_groupc4f8b'] = success_list_groupc4f8bProps,
        codeStates['setsuccess_list_groupc4f8b'] = setsuccess_list_groupc4f8bProps,
        codeStates['failure_tab'] = failure_tab7cf93,
        codeStates['setfailure_tab'] = setfailure_tab7cf93,
        codeStates['failure_tab7cf93'] = failure_tab7cf93Props,
        codeStates['setfailure_tab7cf93'] = setfailure_tab7cf93Props,
        codeStates['failure_list_group'] = failure_list_group9531a,
        codeStates['setfailure_list_group'] = setfailure_list_group9531a,
        codeStates['failure_list_group9531a'] = failure_list_group9531aProps,
        codeStates['setfailure_list_group9531a'] = setfailure_list_group9531aProps,
        codeStates['return_tab'] = return_tab3302f,
        codeStates['setreturn_tab'] = setreturn_tab3302f,
        codeStates['return_tab3302f'] = return_tab3302fProps,
        codeStates['setreturn_tab3302f'] = setreturn_tab3302fProps,
        codeStates['return_list_group'] = return_list_group8f2a3,
        codeStates['setreturn_list_group'] = setreturn_list_group8f2a3,
        codeStates['return_list_group8f2a3'] = return_list_group8f2a3Props,
        codeStates['setreturn_list_group8f2a3'] = setreturn_list_group8f2a3Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const details_sub_group1cc92Ref = useRef<any>(null);
  const handleClearSearch = () => {
    details_sub_group1cc92Ref.current?.setSearchParams();
    details_sub_group1cc92Ref.current?.handleSearch({});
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
        !Array.isArray(details_sub_group1cc92) &&
        Object.keys(details_sub_group1cc92)?.length > 0
      ) {
        setdetails_sub_group1cc92({})
        setdetails_sub_group1cc92Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [details_sub_group1cc92Props?.refresh])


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
        gridColumn: '1 / 16',
        gridRow: '1 / 87',
      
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
      className={`flex flex-col overflow-auto rounded-md bg-[#FFFFFF] p-2 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setagentportal_v1((pre:any)=>({...pre,_selectedGroup_:"details_sub_group"}))
        }}
    >
        {allowedComponent.includes("banda_enterprise_group")  &&<Groupbanda_enterprise_group  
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
          {allowedControls.includes("cash_in_cust_text") ?<Textcash_in_cust_text   /* 0544a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("customer_number_dropdown") ?<Dropdowncustomer_number_dropdown   /* 98bdf */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
          {allowedControls.includes("check_cust_id_text") ?<Textcheck_cust_id_text   /* b10fa */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("cash_recevide_from_cus_text") ?<TextInputcash_recevide_from_cus_text   /* f5dc8 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("cash_recevied_text") ?<Textcash_recevied_text   /* eaa1b */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "review_cash_in" in ButtonGoRuleData)?ButtonGoRuleData["review_cash_in"]:true) && 
          allowedControls.includes("review_cash_in")  ?            <Buttonreview_cash_in tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("customwidget") ?<CustomWidgetcustomwidget /* 8a23d */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupdetails_sub_group
