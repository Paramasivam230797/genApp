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
import Textavailable_balance_text  from "./Textavailable_balance_text";
import Texttill_value_bind_text  from "./Texttill_value_bind_text";
import Textavailable_balance_currency_value  from "./Textavailable_balance_currency_value";
import Textavailable_balance_amount_value  from "./Textavailable_balance_amount_value";
import Textsend_text  from "./Textsend_text";
import Textwith_dralwel_text  from "./Textwith_dralwel_text";
import Texttransfer_text  from "./Texttransfer_text";
import Textstart_send_currency_value  from "./Textstart_send_currency_value";
import Textend_send_amount_value  from "./Textend_send_amount_value";
import Textwithdrawal_currency_value  from "./Textwithdrawal_currency_value";
import Textwithdrawal_amount_value  from "./Textwithdrawal_amount_value";
import Textup_to_transfer_text  from "./Textup_to_transfer_text";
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
      "available_balance_text",
      "till_value_bind_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "end_send_amount_value",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text"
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
  const {available_balance_text4b72d, setavailable_balance_text4b72d}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_text4b72dProps, setavailable_balance_text4b72dProps}= useContext(TotalContext) as TotalContextProps;
  const {till_value_bind_text30196, settill_value_bind_text30196}= useContext(TotalContext) as TotalContextProps;
  const {till_value_bind_text30196Props, settill_value_bind_text30196Props}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_currency_valued156d, setavailable_balance_currency_valued156d}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_currency_valued156dProps, setavailable_balance_currency_valued156dProps}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_amount_value1714a, setavailable_balance_amount_value1714a}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_amount_value1714aProps, setavailable_balance_amount_value1714aProps}= useContext(TotalContext) as TotalContextProps;
  const {send_textb4952, setsend_textb4952}= useContext(TotalContext) as TotalContextProps;
  const {send_textb4952Props, setsend_textb4952Props}= useContext(TotalContext) as TotalContextProps;
  const {with_dralwel_textd5abc, setwith_dralwel_textd5abc}= useContext(TotalContext) as TotalContextProps;
  const {with_dralwel_textd5abcProps, setwith_dralwel_textd5abcProps}= useContext(TotalContext) as TotalContextProps;
  const {transfer_texte3ae6, settransfer_texte3ae6}= useContext(TotalContext) as TotalContextProps;
  const {transfer_texte3ae6Props, settransfer_texte3ae6Props}= useContext(TotalContext) as TotalContextProps;
  const {start_send_currency_value69b6e, setstart_send_currency_value69b6e}= useContext(TotalContext) as TotalContextProps;
  const {start_send_currency_value69b6eProps, setstart_send_currency_value69b6eProps}= useContext(TotalContext) as TotalContextProps;
  const {end_send_amount_value9bd67, setend_send_amount_value9bd67}= useContext(TotalContext) as TotalContextProps;
  const {end_send_amount_value9bd67Props, setend_send_amount_value9bd67Props}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_currency_value557df, setwithdrawal_currency_value557df}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_currency_value557dfProps, setwithdrawal_currency_value557dfProps}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_amount_valuef06d6, setwithdrawal_amount_valuef06d6}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_amount_valuef06d6Props, setwithdrawal_amount_valuef06d6Props}= useContext(TotalContext) as TotalContextProps;
  const {up_to_transfer_text7eb60, setup_to_transfer_text7eb60}= useContext(TotalContext) as TotalContextProps;
  const {up_to_transfer_text7eb60Props, setup_to_transfer_text7eb60Props}= useContext(TotalContext) as TotalContextProps;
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
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123adProps, setbanda_enterprise_group123adProps}= useContext(TotalContext) as TotalContextProps;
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
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "8356d674ce787fa018990828c8c333bb");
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
    setgroup333bbProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("available_balance_text")){
        setavailable_balance_text4b72d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_text4b72d?.isDisabled==null)
      {
        setavailable_balance_text4b72d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("till_value_bind_text")){
        settill_value_bind_text30196((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(till_value_bind_text30196?.isDisabled==null)
      {
        settill_value_bind_text30196((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("available_balance_currency_value")){
        setavailable_balance_currency_valued156d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_currency_valued156d?.isDisabled==null)
      {
        setavailable_balance_currency_valued156d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("available_balance_amount_value")){
        setavailable_balance_amount_value1714a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_amount_value1714a?.isDisabled==null)
      {
        setavailable_balance_amount_value1714a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("send_text")){
        setsend_textb4952((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(send_textb4952?.isDisabled==null)
      {
        setsend_textb4952((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("with_dralwel_text")){
        setwith_dralwel_textd5abc((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(with_dralwel_textd5abc?.isDisabled==null)
      {
        setwith_dralwel_textd5abc((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transfer_text")){
        settransfer_texte3ae6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transfer_texte3ae6?.isDisabled==null)
      {
        settransfer_texte3ae6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("start_send_currency_value")){
        setstart_send_currency_value69b6e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(start_send_currency_value69b6e?.isDisabled==null)
      {
        setstart_send_currency_value69b6e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("end_send_amount_value")){
        setend_send_amount_value9bd67((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(end_send_amount_value9bd67?.isDisabled==null)
      {
        setend_send_amount_value9bd67((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdrawal_currency_value")){
        setwithdrawal_currency_value557df((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdrawal_currency_value557df?.isDisabled==null)
      {
        setwithdrawal_currency_value557df((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdrawal_amount_value")){
        setwithdrawal_amount_valuef06d6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdrawal_amount_valuef06d6?.isDisabled==null)
      {
        setwithdrawal_amount_valuef06d6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("up_to_transfer_text")){
        setup_to_transfer_text7eb60((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(up_to_transfer_text7eb60?.isDisabled==null)
      {
        setup_to_transfer_text7eb60((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['available_balance_text'] = available_balance_text4b72d,
        codeStates['setavailable_balance_text'] = setavailable_balance_text4b72d,
        codeStates['available_balance_text4b72d'] = available_balance_text4b72dProps,
        codeStates['setavailable_balance_text4b72d'] = setavailable_balance_text4b72dProps,
        codeStates['till_value_bind_text'] = till_value_bind_text30196,
        codeStates['settill_value_bind_text'] = settill_value_bind_text30196,
        codeStates['till_value_bind_text30196'] = till_value_bind_text30196Props,
        codeStates['settill_value_bind_text30196'] = settill_value_bind_text30196Props,
        codeStates['available_balance_currency_value'] = available_balance_currency_valued156d,
        codeStates['setavailable_balance_currency_value'] = setavailable_balance_currency_valued156d,
        codeStates['available_balance_currency_valued156d'] = available_balance_currency_valued156dProps,
        codeStates['setavailable_balance_currency_valued156d'] = setavailable_balance_currency_valued156dProps,
        codeStates['available_balance_amount_value'] = available_balance_amount_value1714a,
        codeStates['setavailable_balance_amount_value'] = setavailable_balance_amount_value1714a,
        codeStates['available_balance_amount_value1714a'] = available_balance_amount_value1714aProps,
        codeStates['setavailable_balance_amount_value1714a'] = setavailable_balance_amount_value1714aProps,
        codeStates['send_text'] = send_textb4952,
        codeStates['setsend_text'] = setsend_textb4952,
        codeStates['send_textb4952'] = send_textb4952Props,
        codeStates['setsend_textb4952'] = setsend_textb4952Props,
        codeStates['with_dralwel_text'] = with_dralwel_textd5abc,
        codeStates['setwith_dralwel_text'] = setwith_dralwel_textd5abc,
        codeStates['with_dralwel_textd5abc'] = with_dralwel_textd5abcProps,
        codeStates['setwith_dralwel_textd5abc'] = setwith_dralwel_textd5abcProps,
        codeStates['transfer_text'] = transfer_texte3ae6,
        codeStates['settransfer_text'] = settransfer_texte3ae6,
        codeStates['transfer_texte3ae6'] = transfer_texte3ae6Props,
        codeStates['settransfer_texte3ae6'] = settransfer_texte3ae6Props,
        codeStates['start_send_currency_value'] = start_send_currency_value69b6e,
        codeStates['setstart_send_currency_value'] = setstart_send_currency_value69b6e,
        codeStates['start_send_currency_value69b6e'] = start_send_currency_value69b6eProps,
        codeStates['setstart_send_currency_value69b6e'] = setstart_send_currency_value69b6eProps,
        codeStates['end_send_amount_value'] = end_send_amount_value9bd67,
        codeStates['setend_send_amount_value'] = setend_send_amount_value9bd67,
        codeStates['end_send_amount_value9bd67'] = end_send_amount_value9bd67Props,
        codeStates['setend_send_amount_value9bd67'] = setend_send_amount_value9bd67Props,
        codeStates['withdrawal_currency_value'] = withdrawal_currency_value557df,
        codeStates['setwithdrawal_currency_value'] = setwithdrawal_currency_value557df,
        codeStates['withdrawal_currency_value557df'] = withdrawal_currency_value557dfProps,
        codeStates['setwithdrawal_currency_value557df'] = setwithdrawal_currency_value557dfProps,
        codeStates['withdrawal_amount_value'] = withdrawal_amount_valuef06d6,
        codeStates['setwithdrawal_amount_value'] = setwithdrawal_amount_valuef06d6,
        codeStates['withdrawal_amount_valuef06d6'] = withdrawal_amount_valuef06d6Props,
        codeStates['setwithdrawal_amount_valuef06d6'] = setwithdrawal_amount_valuef06d6Props,
        codeStates['up_to_transfer_text'] = up_to_transfer_text7eb60,
        codeStates['setup_to_transfer_text'] = setup_to_transfer_text7eb60,
        codeStates['up_to_transfer_text7eb60'] = up_to_transfer_text7eb60Props,
        codeStates['setup_to_transfer_text7eb60'] = setup_to_transfer_text7eb60Props,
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
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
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
  const stateEnableDisableTriggerRef = useRef(group333bbProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroup333bbProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setavailable_balance_text4b72d((pre:any)=>({...pre,isDisabled:null}));
       settill_value_bind_text30196((pre:any)=>({...pre,isDisabled:null}));
       setavailable_balance_currency_valued156d((pre:any)=>({...pre,isDisabled:null}));
       setavailable_balance_amount_value1714a((pre:any)=>({...pre,isDisabled:null}));
       setsend_textb4952((pre:any)=>({...pre,isDisabled:null}));
       setwith_dralwel_textd5abc((pre:any)=>({...pre,isDisabled:null}));
       settransfer_texte3ae6((pre:any)=>({...pre,isDisabled:null}));
       setstart_send_currency_value69b6e((pre:any)=>({...pre,isDisabled:null}));
       setend_send_amount_value9bd67((pre:any)=>({...pre,isDisabled:null}));
       setwithdrawal_currency_value557df((pre:any)=>({...pre,isDisabled:null}));
       setwithdrawal_amount_valuef06d6((pre:any)=>({...pre,isDisabled:null}));
       setup_to_transfer_text7eb60((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = group333bbProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = group333bbProps?.isDisabled === true;
      setavailable_balance_text4b72d((pre:any)=>({...pre,isDisabled:disabled}));
      settill_value_bind_text30196((pre:any)=>({...pre,isDisabled:disabled}));
      setavailable_balance_currency_valued156d((pre:any)=>({...pre,isDisabled:disabled}));
      setavailable_balance_amount_value1714a((pre:any)=>({...pre,isDisabled:disabled}));
      setsend_textb4952((pre:any)=>({...pre,isDisabled:disabled}));
      setwith_dralwel_textd5abc((pre:any)=>({...pre,isDisabled:disabled}));
      settransfer_texte3ae6((pre:any)=>({...pre,isDisabled:disabled}));
      setstart_send_currency_value69b6e((pre:any)=>({...pre,isDisabled:disabled}));
      setend_send_amount_value9bd67((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdrawal_currency_value557df((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdrawal_amount_valuef06d6((pre:any)=>({...pre,isDisabled:disabled}));
      setup_to_transfer_text7eb60((pre:any)=>({...pre,isDisabled:disabled}));
},[group333bbProps?.isDisabled, group333bbProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "8356d674ce787fa018990828c8c333bb");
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
        codeStates['available_balance_text'] = available_balance_text4b72d,
        codeStates['setavailable_balance_text'] = setavailable_balance_text4b72d,
        codeStates['available_balance_text4b72d'] = available_balance_text4b72dProps,
        codeStates['setavailable_balance_text4b72d'] = setavailable_balance_text4b72dProps,
        codeStates['till_value_bind_text'] = till_value_bind_text30196,
        codeStates['settill_value_bind_text'] = settill_value_bind_text30196,
        codeStates['till_value_bind_text30196'] = till_value_bind_text30196Props,
        codeStates['settill_value_bind_text30196'] = settill_value_bind_text30196Props,
        codeStates['available_balance_currency_value'] = available_balance_currency_valued156d,
        codeStates['setavailable_balance_currency_value'] = setavailable_balance_currency_valued156d,
        codeStates['available_balance_currency_valued156d'] = available_balance_currency_valued156dProps,
        codeStates['setavailable_balance_currency_valued156d'] = setavailable_balance_currency_valued156dProps,
        codeStates['available_balance_amount_value'] = available_balance_amount_value1714a,
        codeStates['setavailable_balance_amount_value'] = setavailable_balance_amount_value1714a,
        codeStates['available_balance_amount_value1714a'] = available_balance_amount_value1714aProps,
        codeStates['setavailable_balance_amount_value1714a'] = setavailable_balance_amount_value1714aProps,
        codeStates['send_text'] = send_textb4952,
        codeStates['setsend_text'] = setsend_textb4952,
        codeStates['send_textb4952'] = send_textb4952Props,
        codeStates['setsend_textb4952'] = setsend_textb4952Props,
        codeStates['with_dralwel_text'] = with_dralwel_textd5abc,
        codeStates['setwith_dralwel_text'] = setwith_dralwel_textd5abc,
        codeStates['with_dralwel_textd5abc'] = with_dralwel_textd5abcProps,
        codeStates['setwith_dralwel_textd5abc'] = setwith_dralwel_textd5abcProps,
        codeStates['transfer_text'] = transfer_texte3ae6,
        codeStates['settransfer_text'] = settransfer_texte3ae6,
        codeStates['transfer_texte3ae6'] = transfer_texte3ae6Props,
        codeStates['settransfer_texte3ae6'] = settransfer_texte3ae6Props,
        codeStates['start_send_currency_value'] = start_send_currency_value69b6e,
        codeStates['setstart_send_currency_value'] = setstart_send_currency_value69b6e,
        codeStates['start_send_currency_value69b6e'] = start_send_currency_value69b6eProps,
        codeStates['setstart_send_currency_value69b6e'] = setstart_send_currency_value69b6eProps,
        codeStates['end_send_amount_value'] = end_send_amount_value9bd67,
        codeStates['setend_send_amount_value'] = setend_send_amount_value9bd67,
        codeStates['end_send_amount_value9bd67'] = end_send_amount_value9bd67Props,
        codeStates['setend_send_amount_value9bd67'] = setend_send_amount_value9bd67Props,
        codeStates['withdrawal_currency_value'] = withdrawal_currency_value557df,
        codeStates['setwithdrawal_currency_value'] = setwithdrawal_currency_value557df,
        codeStates['withdrawal_currency_value557df'] = withdrawal_currency_value557dfProps,
        codeStates['setwithdrawal_currency_value557df'] = setwithdrawal_currency_value557dfProps,
        codeStates['withdrawal_amount_value'] = withdrawal_amount_valuef06d6,
        codeStates['setwithdrawal_amount_value'] = setwithdrawal_amount_valuef06d6,
        codeStates['withdrawal_amount_valuef06d6'] = withdrawal_amount_valuef06d6Props,
        codeStates['setwithdrawal_amount_valuef06d6'] = setwithdrawal_amount_valuef06d6Props,
        codeStates['up_to_transfer_text'] = up_to_transfer_text7eb60,
        codeStates['setup_to_transfer_text'] = setup_to_transfer_text7eb60,
        codeStates['up_to_transfer_text7eb60'] = up_to_transfer_text7eb60Props,
        codeStates['setup_to_transfer_text7eb60'] = setup_to_transfer_text7eb60Props,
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
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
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


  const group333bbRef = useRef<any>(null);
  const handleClearSearch = () => {
    group333bbRef.current?.setSearchParams();
    group333bbRef.current?.handleSearch({});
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
        !Array.isArray(group333bb) &&
        Object.keys(group333bb)?.length > 0
      ) {
        setgroup333bb({})
        setgroup333bbProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [group333bbProps?.refresh])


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
        gridColumn: '1 / 15',
        gridRow: '2 / 60',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'',
        backgroundImage:"url('https://tdps3api.toruslowcode.com/torus/9.1/CT005/resources/images/Warm Brown UI Banner with Circular Accent.png')",
        backgroundPosition: 'top',
        backgroundSize: 'cover',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md rounded-xl  ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setagentportal_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
        }}
    >
          {allowedControls.includes("available_balance_text") ?<Textavailable_balance_text   /* 4b72d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("till_value_bind_text") ?<Texttill_value_bind_text   /* 30196 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("available_balance_currency_value") ?<Textavailable_balance_currency_value   /* d156d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("available_balance_amount_value") ?<Textavailable_balance_amount_value   /* 1714a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("send_text") ?<Textsend_text   /* b4952 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("with_dralwel_text") ?<Textwith_dralwel_text   /* d5abc */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("transfer_text") ?<Texttransfer_text   /* e3ae6 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("start_send_currency_value") ?<Textstart_send_currency_value   /* 69b6e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("end_send_amount_value") ?<Textend_send_amount_value   /* 9bd67 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdrawal_currency_value") ?<Textwithdrawal_currency_value   /* 557df */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdrawal_amount_value") ?<Textwithdrawal_amount_value   /* f06d6 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("up_to_transfer_text") ?<Textup_to_transfer_text   /* 7eb60 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupgroup
