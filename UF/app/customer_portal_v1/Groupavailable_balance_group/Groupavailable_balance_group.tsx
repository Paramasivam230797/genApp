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
import Textavailable_balance_currency_value  from "./Textavailable_balance_currency_value";
import Textavailable_balance_amount_value  from "./Textavailable_balance_amount_value";
import Textsend_text  from "./Textsend_text";
import Textwith_dralwel_text  from "./Textwith_dralwel_text";
import Texttransfer_text  from "./Texttransfer_text";
import Textstart_send_currency_value  from "./Textstart_send_currency_value";
import Textstart_send_amount_value  from "./Textstart_send_amount_value";
import Textof_text  from "./Textof_text";
import Textend_send_currency_value  from "./Textend_send_currency_value";
import Textend_send_amount_value  from "./Textend_send_amount_value";
import Textup_to_withdrawal_text  from "./Textup_to_withdrawal_text";
import Textwithdrawal_currency_value  from "./Textwithdrawal_currency_value";
import Textwithdrawal_amount_value  from "./Textwithdrawal_amount_value";
import Textup_to_transfer_text  from "./Textup_to_transfer_text";
import Texttransfer_currency_value  from "./Texttransfer_currency_value";
import Texttransfer_amount_value  from "./Texttransfer_amount_value";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupavailable_balance_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
  const {dfd_daterangecomboquery_v1Props, setdfd_daterangecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_recenttransactionsquery_v1Props, setdfd_recenttransactionsquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_transactiontypecomboquery_v1Props, setdfd_transactiontypecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_processstatuscomboquery_v1Props, setdfd_processstatuscomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_currentdatetimequery_v1Props, setdfd_currentdatetimequery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_loginnamequery_v1Props, setdfd_loginnamequery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_fromwalletcustquery_v1Props, setdfd_fromwalletcustquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cptransactionpiechart_v1Props, setdfd_cptransactionpiechart_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cashinagentnamebindquery_v1Props, setdfd_cashinagentnamebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_viewalltranquery_v1Props, setdfd_viewalltranquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_custdetailgroupquery_v1Props, setdfd_custdetailgroupquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_cptransactionbarchartquery_v1Props, setdfd_cptransactionbarchartquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
    "allowedControls": [],
    "allowedGroups": [
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "readOnlyControls": []
  },
  "Agent Owner": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Auditor": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Head": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Manager": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Officer": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Operator": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Operator": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Owner": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Customer": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Operator": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Owner": {
    "allowedControls": [
      "available_balance_text",
      "available_balance_currency_value",
      "available_balance_amount_value",
      "send_text",
      "with_dralwel_text",
      "transfer_text",
      "start_send_currency_value",
      "start_send_amount_value",
      "of_text",
      "end_send_currency_value",
      "end_send_amount_value",
      "up_to_withdrawal_text",
      "withdrawal_currency_value",
      "withdrawal_amount_value",
      "up_to_transfer_text",
      "transfer_currency_value",
      "transfer_amount_value"
    ],
    "allowedGroups": [
      "canvas",
      "over_all_group",
      "tab_group",
      "home_tab_header",
      "welcome_header_group",
      "cust_home_group",
      "available_balance_group",
      "withdraw_cash_home_group",
      "send_money_home_group",
      "approval_requests_home_group",
      "all_transaction_home_group",
      "combo_group",
      "card_group",
      "total_group",
      "successful_group",
      "failed_group",
      "pending_group",
      "returned_group",
      "bar_chart_group",
      "pie_chart_group",
      "recent_transactions_group",
      "dynamic_recent_group",
      "withdraw_cash_tab_header",
      "withdraw_cash_group",
      "withdraw_cash_sub_group",
      "withdraw_cash_tab_group",
      "withdraw_cash_detail_tabs_header",
      "details_group",
      "withdraw_cash_details_sub_group",
      "withdraw_cash_from_wallet_group",
      "withdraw_cash_amount_to_withdraw_group",
      "withdraw_cash_review_tab_header",
      "withdraw_cash_review_group",
      "withdraw_cash_pin_tab_header",
      "withdraw_cash_pin_group",
      "withdraw_cash_pin_sub_group",
      "transactions_tab_header",
      "transactions_header_group",
      "transaction_sub_group",
      "transaction_tab_group",
      "transaction_view_all_tab_header",
      "transaction_view_all_list_group",
      "transaction_success_tab_header",
      "transaction_success_list_group",
      "transaction_failure_tab_header",
      "transaction_failure_list_group",
      "transaction_return_tab_header",
      "transaction_return_list_group"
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
  const {over_all_group68d1c, setover_all_group68d1c}= useContext(TotalContext) as TotalContextProps;
  const {over_all_group68d1cProps, setover_all_group68d1cProps}= useContext(TotalContext) as TotalContextProps;
  const {tab_group6509e, settab_group6509e}= useContext(TotalContext) as TotalContextProps;
  const {tab_group6509eProps, settab_group6509eProps}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header05a8f, sethome_tab_header05a8f}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header05a8fProps, sethome_tab_header05a8fProps}= useContext(TotalContext) as TotalContextProps;
  const {welcome_header_groupcfa79, setwelcome_header_groupcfa79}= useContext(TotalContext) as TotalContextProps;
  const {welcome_header_groupcfa79Props, setwelcome_header_groupcfa79Props}= useContext(TotalContext) as TotalContextProps;
  const {cust_home_group04bcd, setcust_home_group04bcd}= useContext(TotalContext) as TotalContextProps;
  const {cust_home_group04bcdProps, setcust_home_group04bcdProps}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_groupad6c4, setavailable_balance_groupad6c4}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_groupad6c4Props, setavailable_balance_groupad6c4Props}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_text2b6a5, setavailable_balance_text2b6a5}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_text2b6a5Props, setavailable_balance_text2b6a5Props}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_currency_value68aff, setavailable_balance_currency_value68aff}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_currency_value68affProps, setavailable_balance_currency_value68affProps}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_amount_value65073, setavailable_balance_amount_value65073}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_amount_value65073Props, setavailable_balance_amount_value65073Props}= useContext(TotalContext) as TotalContextProps;
  const {send_text904d8, setsend_text904d8}= useContext(TotalContext) as TotalContextProps;
  const {send_text904d8Props, setsend_text904d8Props}= useContext(TotalContext) as TotalContextProps;
  const {with_dralwel_text62de4, setwith_dralwel_text62de4}= useContext(TotalContext) as TotalContextProps;
  const {with_dralwel_text62de4Props, setwith_dralwel_text62de4Props}= useContext(TotalContext) as TotalContextProps;
  const {transfer_text8a925, settransfer_text8a925}= useContext(TotalContext) as TotalContextProps;
  const {transfer_text8a925Props, settransfer_text8a925Props}= useContext(TotalContext) as TotalContextProps;
  const {start_send_currency_value7cf1d, setstart_send_currency_value7cf1d}= useContext(TotalContext) as TotalContextProps;
  const {start_send_currency_value7cf1dProps, setstart_send_currency_value7cf1dProps}= useContext(TotalContext) as TotalContextProps;
  const {start_send_amount_valueb1ba8, setstart_send_amount_valueb1ba8}= useContext(TotalContext) as TotalContextProps;
  const {start_send_amount_valueb1ba8Props, setstart_send_amount_valueb1ba8Props}= useContext(TotalContext) as TotalContextProps;
  const {of_text4f07a, setof_text4f07a}= useContext(TotalContext) as TotalContextProps;
  const {of_text4f07aProps, setof_text4f07aProps}= useContext(TotalContext) as TotalContextProps;
  const {end_send_currency_value5edb5, setend_send_currency_value5edb5}= useContext(TotalContext) as TotalContextProps;
  const {end_send_currency_value5edb5Props, setend_send_currency_value5edb5Props}= useContext(TotalContext) as TotalContextProps;
  const {end_send_amount_valuef649a, setend_send_amount_valuef649a}= useContext(TotalContext) as TotalContextProps;
  const {end_send_amount_valuef649aProps, setend_send_amount_valuef649aProps}= useContext(TotalContext) as TotalContextProps;
  const {up_to_withdrawal_text60c7d, setup_to_withdrawal_text60c7d}= useContext(TotalContext) as TotalContextProps;
  const {up_to_withdrawal_text60c7dProps, setup_to_withdrawal_text60c7dProps}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_currency_value67c6d, setwithdrawal_currency_value67c6d}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_currency_value67c6dProps, setwithdrawal_currency_value67c6dProps}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_amount_valueb3014, setwithdrawal_amount_valueb3014}= useContext(TotalContext) as TotalContextProps;
  const {withdrawal_amount_valueb3014Props, setwithdrawal_amount_valueb3014Props}= useContext(TotalContext) as TotalContextProps;
  const {up_to_transfer_textb18f2, setup_to_transfer_textb18f2}= useContext(TotalContext) as TotalContextProps;
  const {up_to_transfer_textb18f2Props, setup_to_transfer_textb18f2Props}= useContext(TotalContext) as TotalContextProps;
  const {transfer_currency_valuedb513, settransfer_currency_valuedb513}= useContext(TotalContext) as TotalContextProps;
  const {transfer_currency_valuedb513Props, settransfer_currency_valuedb513Props}= useContext(TotalContext) as TotalContextProps;
  const {transfer_amount_value4c12b, settransfer_amount_value4c12b}= useContext(TotalContext) as TotalContextProps;
  const {transfer_amount_value4c12bProps, settransfer_amount_value4c12bProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_home_groupc88a7, setwithdraw_cash_home_groupc88a7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_home_groupc88a7Props, setwithdraw_cash_home_groupc88a7Props}= useContext(TotalContext) as TotalContextProps;
  const {send_money_home_groupb053a, setsend_money_home_groupb053a}= useContext(TotalContext) as TotalContextProps;
  const {send_money_home_groupb053aProps, setsend_money_home_groupb053aProps}= useContext(TotalContext) as TotalContextProps;
  const {approval_requests_home_group69bb3, setapproval_requests_home_group69bb3}= useContext(TotalContext) as TotalContextProps;
  const {approval_requests_home_group69bb3Props, setapproval_requests_home_group69bb3Props}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_home_group51b3c, setall_transaction_home_group51b3c}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_home_group51b3cProps, setall_transaction_home_group51b3cProps}= useContext(TotalContext) as TotalContextProps;
  const {combo_group35eed, setcombo_group35eed}= useContext(TotalContext) as TotalContextProps;
  const {combo_group35eedProps, setcombo_group35eedProps}= useContext(TotalContext) as TotalContextProps;
  const {card_group5d85c, setcard_group5d85c}= useContext(TotalContext) as TotalContextProps;
  const {card_group5d85cProps, setcard_group5d85cProps}= useContext(TotalContext) as TotalContextProps;
  const {total_group193ba, settotal_group193ba}= useContext(TotalContext) as TotalContextProps;
  const {total_group193baProps, settotal_group193baProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_groupf688b, setsuccessful_groupf688b}= useContext(TotalContext) as TotalContextProps;
  const {successful_groupf688bProps, setsuccessful_groupf688bProps}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupa8ec6, setfailed_groupa8ec6}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupa8ec6Props, setfailed_groupa8ec6Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_groupeaca2, setpending_groupeaca2}= useContext(TotalContext) as TotalContextProps;
  const {pending_groupeaca2Props, setpending_groupeaca2Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_group532f9, setreturned_group532f9}= useContext(TotalContext) as TotalContextProps;
  const {returned_group532f9Props, setreturned_group532f9Props}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group74614, setbar_chart_group74614}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group74614Props, setbar_chart_group74614Props}= useContext(TotalContext) as TotalContextProps;
  const {pie_chart_groupb6484, setpie_chart_groupb6484}= useContext(TotalContext) as TotalContextProps;
  const {pie_chart_groupb6484Props, setpie_chart_groupb6484Props}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf7d0c, setrecent_transactions_groupf7d0c}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf7d0cProps, setrecent_transactions_groupf7d0cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_recent_groupb02d3, setdynamic_recent_groupb02d3}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_recent_groupb02d3Props, setdynamic_recent_groupb02d3Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_header712c4, setwithdraw_cash_tab_header712c4}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_header712c4Props, setwithdraw_cash_tab_header712c4Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_group4099a, setwithdraw_cash_group4099a}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_group4099aProps, setwithdraw_cash_group4099aProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_sub_group8bf8e, setwithdraw_cash_sub_group8bf8e}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_sub_group8bf8eProps, setwithdraw_cash_sub_group8bf8eProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_group76b4f, setwithdraw_cash_tab_group76b4f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_group76b4fProps, setwithdraw_cash_tab_group76b4fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_detail_tabs_header0e6b3, setwithdraw_cash_detail_tabs_header0e6b3}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_detail_tabs_header0e6b3Props, setwithdraw_cash_detail_tabs_header0e6b3Props}= useContext(TotalContext) as TotalContextProps;
  const {details_groupcdb2c, setdetails_groupcdb2c}= useContext(TotalContext) as TotalContextProps;
  const {details_groupcdb2cProps, setdetails_groupcdb2cProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_details_sub_groupde580, setwithdraw_cash_details_sub_groupde580}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_details_sub_groupde580Props, setwithdraw_cash_details_sub_groupde580Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753aProps, setwithdraw_cash_from_wallet_group8753aProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730Props, setwithdraw_cash_amount_to_withdraw_grouped730Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tab_header7d83f, setwithdraw_cash_review_tab_header7d83f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tab_header7d83fProps, setwithdraw_cash_review_tab_header7d83fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_groupa92ad, setwithdraw_cash_review_groupa92ad}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_groupa92adProps, setwithdraw_cash_review_groupa92adProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_tab_header622c7, setwithdraw_cash_pin_tab_header622c7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_tab_header622c7Props, setwithdraw_cash_pin_tab_header622c7Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_group9bed5, setwithdraw_cash_pin_group9bed5}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_group9bed5Props, setwithdraw_cash_pin_group9bed5Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_sub_group4c557, setwithdraw_cash_pin_sub_group4c557}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_sub_group4c557Props, setwithdraw_cash_pin_sub_group4c557Props}= useContext(TotalContext) as TotalContextProps;
  const {transactions_tab_headerf3cf2, settransactions_tab_headerf3cf2}= useContext(TotalContext) as TotalContextProps;
  const {transactions_tab_headerf3cf2Props, settransactions_tab_headerf3cf2Props}= useContext(TotalContext) as TotalContextProps;
  const {transactions_header_groupdaf43, settransactions_header_groupdaf43}= useContext(TotalContext) as TotalContextProps;
  const {transactions_header_groupdaf43Props, settransactions_header_groupdaf43Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_sub_group74d13, settransaction_sub_group74d13}= useContext(TotalContext) as TotalContextProps;
  const {transaction_sub_group74d13Props, settransaction_sub_group74d13Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group83b46, settransaction_tab_group83b46}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group83b46Props, settransaction_tab_group83b46Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_tab_header56057, settransaction_view_all_tab_header56057}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_tab_header56057Props, settransaction_view_all_tab_header56057Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_list_groupdf554, settransaction_view_all_list_groupdf554}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_list_groupdf554Props, settransaction_view_all_list_groupdf554Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_tab_header018ca, settransaction_success_tab_header018ca}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_tab_header018caProps, settransaction_success_tab_header018caProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_list_group6f30e, settransaction_success_list_group6f30e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_list_group6f30eProps, settransaction_success_list_group6f30eProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_tab_header2fd18, settransaction_failure_tab_header2fd18}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_tab_header2fd18Props, settransaction_failure_tab_header2fd18Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_list_groupa6a9e, settransaction_failure_list_groupa6a9e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_list_groupa6a9eProps, settransaction_failure_list_groupa6a9eProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_tab_header7afb9, settransaction_return_tab_header7afb9}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_tab_header7afb9Props, settransaction_return_tab_header7afb9Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_list_group4ab36, settransaction_return_list_group4ab36}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_list_group4ab36Props, settransaction_return_list_group4ab36Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {customerportal_v1, setcustomerportal_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1',
    [user],
    'GroupAvailableBalanceGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "ee2223aa4a33421c9b707bcf61ead6c4");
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
    setavailable_balance_groupad6c4Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("available_balance_text")){
        setavailable_balance_text2b6a5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_text2b6a5?.isDisabled==null)
      {
        setavailable_balance_text2b6a5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("available_balance_currency_value")){
        setavailable_balance_currency_value68aff((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_currency_value68aff?.isDisabled==null)
      {
        setavailable_balance_currency_value68aff((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("available_balance_amount_value")){
        setavailable_balance_amount_value65073((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(available_balance_amount_value65073?.isDisabled==null)
      {
        setavailable_balance_amount_value65073((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("send_text")){
        setsend_text904d8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(send_text904d8?.isDisabled==null)
      {
        setsend_text904d8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("with_dralwel_text")){
        setwith_dralwel_text62de4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(with_dralwel_text62de4?.isDisabled==null)
      {
        setwith_dralwel_text62de4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transfer_text")){
        settransfer_text8a925((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transfer_text8a925?.isDisabled==null)
      {
        settransfer_text8a925((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("start_send_currency_value")){
        setstart_send_currency_value7cf1d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(start_send_currency_value7cf1d?.isDisabled==null)
      {
        setstart_send_currency_value7cf1d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("start_send_amount_value")){
        setstart_send_amount_valueb1ba8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(start_send_amount_valueb1ba8?.isDisabled==null)
      {
        setstart_send_amount_valueb1ba8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("of_text")){
        setof_text4f07a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(of_text4f07a?.isDisabled==null)
      {
        setof_text4f07a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("end_send_currency_value")){
        setend_send_currency_value5edb5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(end_send_currency_value5edb5?.isDisabled==null)
      {
        setend_send_currency_value5edb5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("end_send_amount_value")){
        setend_send_amount_valuef649a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(end_send_amount_valuef649a?.isDisabled==null)
      {
        setend_send_amount_valuef649a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("up_to_withdrawal_text")){
        setup_to_withdrawal_text60c7d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(up_to_withdrawal_text60c7d?.isDisabled==null)
      {
        setup_to_withdrawal_text60c7d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdrawal_currency_value")){
        setwithdrawal_currency_value67c6d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdrawal_currency_value67c6d?.isDisabled==null)
      {
        setwithdrawal_currency_value67c6d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdrawal_amount_value")){
        setwithdrawal_amount_valueb3014((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdrawal_amount_valueb3014?.isDisabled==null)
      {
        setwithdrawal_amount_valueb3014((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("up_to_transfer_text")){
        setup_to_transfer_textb18f2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(up_to_transfer_textb18f2?.isDisabled==null)
      {
        setup_to_transfer_textb18f2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transfer_currency_value")){
        settransfer_currency_valuedb513((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transfer_currency_valuedb513?.isDisabled==null)
      {
        settransfer_currency_valuedb513((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("transfer_amount_value")){
        settransfer_amount_value4c12b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(transfer_amount_value4c12b?.isDisabled==null)
      {
        settransfer_amount_value4c12b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['over_all_group'] = over_all_group68d1c,
        codeStates['setover_all_group'] = setover_all_group68d1c,
        codeStates['over_all_group68d1c'] = over_all_group68d1cProps,
        codeStates['setover_all_group68d1c'] = setover_all_group68d1cProps,
        codeStates['tab_group'] = tab_group6509e,
        codeStates['settab_group'] = settab_group6509e,
        codeStates['tab_group6509e'] = tab_group6509eProps,
        codeStates['settab_group6509e'] = settab_group6509eProps,
        codeStates['home_tab_header'] = home_tab_header05a8f,
        codeStates['sethome_tab_header'] = sethome_tab_header05a8f,
        codeStates['home_tab_header05a8f'] = home_tab_header05a8fProps,
        codeStates['sethome_tab_header05a8f'] = sethome_tab_header05a8fProps,
        codeStates['welcome_header_group'] = welcome_header_groupcfa79,
        codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79,
        codeStates['welcome_header_groupcfa79'] = welcome_header_groupcfa79Props,
        codeStates['setwelcome_header_groupcfa79'] = setwelcome_header_groupcfa79Props,
        codeStates['cust_home_group'] = cust_home_group04bcd,
        codeStates['setcust_home_group'] = setcust_home_group04bcd,
        codeStates['cust_home_group04bcd'] = cust_home_group04bcdProps,
        codeStates['setcust_home_group04bcd'] = setcust_home_group04bcdProps,
        codeStates['available_balance_group'] = available_balance_groupad6c4,
        codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4,
        codeStates['available_balance_groupad6c4'] = available_balance_groupad6c4Props,
        codeStates['setavailable_balance_groupad6c4'] = setavailable_balance_groupad6c4Props,
        codeStates['available_balance_text'] = available_balance_text2b6a5,
        codeStates['setavailable_balance_text'] = setavailable_balance_text2b6a5,
        codeStates['available_balance_text2b6a5'] = available_balance_text2b6a5Props,
        codeStates['setavailable_balance_text2b6a5'] = setavailable_balance_text2b6a5Props,
        codeStates['available_balance_currency_value'] = available_balance_currency_value68aff,
        codeStates['setavailable_balance_currency_value'] = setavailable_balance_currency_value68aff,
        codeStates['available_balance_currency_value68aff'] = available_balance_currency_value68affProps,
        codeStates['setavailable_balance_currency_value68aff'] = setavailable_balance_currency_value68affProps,
        codeStates['available_balance_amount_value'] = available_balance_amount_value65073,
        codeStates['setavailable_balance_amount_value'] = setavailable_balance_amount_value65073,
        codeStates['available_balance_amount_value65073'] = available_balance_amount_value65073Props,
        codeStates['setavailable_balance_amount_value65073'] = setavailable_balance_amount_value65073Props,
        codeStates['send_text'] = send_text904d8,
        codeStates['setsend_text'] = setsend_text904d8,
        codeStates['send_text904d8'] = send_text904d8Props,
        codeStates['setsend_text904d8'] = setsend_text904d8Props,
        codeStates['with_dralwel_text'] = with_dralwel_text62de4,
        codeStates['setwith_dralwel_text'] = setwith_dralwel_text62de4,
        codeStates['with_dralwel_text62de4'] = with_dralwel_text62de4Props,
        codeStates['setwith_dralwel_text62de4'] = setwith_dralwel_text62de4Props,
        codeStates['transfer_text'] = transfer_text8a925,
        codeStates['settransfer_text'] = settransfer_text8a925,
        codeStates['transfer_text8a925'] = transfer_text8a925Props,
        codeStates['settransfer_text8a925'] = settransfer_text8a925Props,
        codeStates['start_send_currency_value'] = start_send_currency_value7cf1d,
        codeStates['setstart_send_currency_value'] = setstart_send_currency_value7cf1d,
        codeStates['start_send_currency_value7cf1d'] = start_send_currency_value7cf1dProps,
        codeStates['setstart_send_currency_value7cf1d'] = setstart_send_currency_value7cf1dProps,
        codeStates['start_send_amount_value'] = start_send_amount_valueb1ba8,
        codeStates['setstart_send_amount_value'] = setstart_send_amount_valueb1ba8,
        codeStates['start_send_amount_valueb1ba8'] = start_send_amount_valueb1ba8Props,
        codeStates['setstart_send_amount_valueb1ba8'] = setstart_send_amount_valueb1ba8Props,
        codeStates['of_text'] = of_text4f07a,
        codeStates['setof_text'] = setof_text4f07a,
        codeStates['of_text4f07a'] = of_text4f07aProps,
        codeStates['setof_text4f07a'] = setof_text4f07aProps,
        codeStates['end_send_currency_value'] = end_send_currency_value5edb5,
        codeStates['setend_send_currency_value'] = setend_send_currency_value5edb5,
        codeStates['end_send_currency_value5edb5'] = end_send_currency_value5edb5Props,
        codeStates['setend_send_currency_value5edb5'] = setend_send_currency_value5edb5Props,
        codeStates['end_send_amount_value'] = end_send_amount_valuef649a,
        codeStates['setend_send_amount_value'] = setend_send_amount_valuef649a,
        codeStates['end_send_amount_valuef649a'] = end_send_amount_valuef649aProps,
        codeStates['setend_send_amount_valuef649a'] = setend_send_amount_valuef649aProps,
        codeStates['up_to_withdrawal_text'] = up_to_withdrawal_text60c7d,
        codeStates['setup_to_withdrawal_text'] = setup_to_withdrawal_text60c7d,
        codeStates['up_to_withdrawal_text60c7d'] = up_to_withdrawal_text60c7dProps,
        codeStates['setup_to_withdrawal_text60c7d'] = setup_to_withdrawal_text60c7dProps,
        codeStates['withdrawal_currency_value'] = withdrawal_currency_value67c6d,
        codeStates['setwithdrawal_currency_value'] = setwithdrawal_currency_value67c6d,
        codeStates['withdrawal_currency_value67c6d'] = withdrawal_currency_value67c6dProps,
        codeStates['setwithdrawal_currency_value67c6d'] = setwithdrawal_currency_value67c6dProps,
        codeStates['withdrawal_amount_value'] = withdrawal_amount_valueb3014,
        codeStates['setwithdrawal_amount_value'] = setwithdrawal_amount_valueb3014,
        codeStates['withdrawal_amount_valueb3014'] = withdrawal_amount_valueb3014Props,
        codeStates['setwithdrawal_amount_valueb3014'] = setwithdrawal_amount_valueb3014Props,
        codeStates['up_to_transfer_text'] = up_to_transfer_textb18f2,
        codeStates['setup_to_transfer_text'] = setup_to_transfer_textb18f2,
        codeStates['up_to_transfer_textb18f2'] = up_to_transfer_textb18f2Props,
        codeStates['setup_to_transfer_textb18f2'] = setup_to_transfer_textb18f2Props,
        codeStates['transfer_currency_value'] = transfer_currency_valuedb513,
        codeStates['settransfer_currency_value'] = settransfer_currency_valuedb513,
        codeStates['transfer_currency_valuedb513'] = transfer_currency_valuedb513Props,
        codeStates['settransfer_currency_valuedb513'] = settransfer_currency_valuedb513Props,
        codeStates['transfer_amount_value'] = transfer_amount_value4c12b,
        codeStates['settransfer_amount_value'] = settransfer_amount_value4c12b,
        codeStates['transfer_amount_value4c12b'] = transfer_amount_value4c12bProps,
        codeStates['settransfer_amount_value4c12b'] = settransfer_amount_value4c12bProps,
        codeStates['withdraw_cash_home_group'] = withdraw_cash_home_groupc88a7,
        codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7,
        codeStates['withdraw_cash_home_groupc88a7'] = withdraw_cash_home_groupc88a7Props,
        codeStates['setwithdraw_cash_home_groupc88a7'] = setwithdraw_cash_home_groupc88a7Props,
        codeStates['send_money_home_group'] = send_money_home_groupb053a,
        codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a,
        codeStates['send_money_home_groupb053a'] = send_money_home_groupb053aProps,
        codeStates['setsend_money_home_groupb053a'] = setsend_money_home_groupb053aProps,
        codeStates['approval_requests_home_group'] = approval_requests_home_group69bb3,
        codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3,
        codeStates['approval_requests_home_group69bb3'] = approval_requests_home_group69bb3Props,
        codeStates['setapproval_requests_home_group69bb3'] = setapproval_requests_home_group69bb3Props,
        codeStates['all_transaction_home_group'] = all_transaction_home_group51b3c,
        codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c,
        codeStates['all_transaction_home_group51b3c'] = all_transaction_home_group51b3cProps,
        codeStates['setall_transaction_home_group51b3c'] = setall_transaction_home_group51b3cProps,
        codeStates['combo_group'] = combo_group35eed,
        codeStates['setcombo_group'] = setcombo_group35eed,
        codeStates['combo_group35eed'] = combo_group35eedProps,
        codeStates['setcombo_group35eed'] = setcombo_group35eedProps,
        codeStates['card_group'] = card_group5d85c,
        codeStates['setcard_group'] = setcard_group5d85c,
        codeStates['card_group5d85c'] = card_group5d85cProps,
        codeStates['setcard_group5d85c'] = setcard_group5d85cProps,
        codeStates['total_group'] = total_group193ba,
        codeStates['settotal_group'] = settotal_group193ba,
        codeStates['total_group193ba'] = total_group193baProps,
        codeStates['settotal_group193ba'] = settotal_group193baProps,
        codeStates['successful_group'] = successful_groupf688b,
        codeStates['setsuccessful_group'] = setsuccessful_groupf688b,
        codeStates['successful_groupf688b'] = successful_groupf688bProps,
        codeStates['setsuccessful_groupf688b'] = setsuccessful_groupf688bProps,
        codeStates['failed_group'] = failed_groupa8ec6,
        codeStates['setfailed_group'] = setfailed_groupa8ec6,
        codeStates['failed_groupa8ec6'] = failed_groupa8ec6Props,
        codeStates['setfailed_groupa8ec6'] = setfailed_groupa8ec6Props,
        codeStates['pending_group'] = pending_groupeaca2,
        codeStates['setpending_group'] = setpending_groupeaca2,
        codeStates['pending_groupeaca2'] = pending_groupeaca2Props,
        codeStates['setpending_groupeaca2'] = setpending_groupeaca2Props,
        codeStates['returned_group'] = returned_group532f9,
        codeStates['setreturned_group'] = setreturned_group532f9,
        codeStates['returned_group532f9'] = returned_group532f9Props,
        codeStates['setreturned_group532f9'] = setreturned_group532f9Props,
        codeStates['bar_chart_group'] = bar_chart_group74614,
        codeStates['setbar_chart_group'] = setbar_chart_group74614,
        codeStates['bar_chart_group74614'] = bar_chart_group74614Props,
        codeStates['setbar_chart_group74614'] = setbar_chart_group74614Props,
        codeStates['pie_chart_group'] = pie_chart_groupb6484,
        codeStates['setpie_chart_group'] = setpie_chart_groupb6484,
        codeStates['pie_chart_groupb6484'] = pie_chart_groupb6484Props,
        codeStates['setpie_chart_groupb6484'] = setpie_chart_groupb6484Props,
        codeStates['recent_transactions_group'] = recent_transactions_groupf7d0c,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c,
        codeStates['recent_transactions_groupf7d0c'] = recent_transactions_groupf7d0cProps,
        codeStates['setrecent_transactions_groupf7d0c'] = setrecent_transactions_groupf7d0cProps,
        codeStates['dynamic_recent_group'] = dynamic_recent_groupb02d3,
        codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3,
        codeStates['dynamic_recent_groupb02d3'] = dynamic_recent_groupb02d3Props,
        codeStates['setdynamic_recent_groupb02d3'] = setdynamic_recent_groupb02d3Props,
        codeStates['withdraw_cash_tab_header'] = withdraw_cash_tab_header712c4,
        codeStates['setwithdraw_cash_tab_header'] = setwithdraw_cash_tab_header712c4,
        codeStates['withdraw_cash_tab_header712c4'] = withdraw_cash_tab_header712c4Props,
        codeStates['setwithdraw_cash_tab_header712c4'] = setwithdraw_cash_tab_header712c4Props,
        codeStates['withdraw_cash_group'] = withdraw_cash_group4099a,
        codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a,
        codeStates['withdraw_cash_group4099a'] = withdraw_cash_group4099aProps,
        codeStates['setwithdraw_cash_group4099a'] = setwithdraw_cash_group4099aProps,
        codeStates['withdraw_cash_sub_group'] = withdraw_cash_sub_group8bf8e,
        codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e,
        codeStates['withdraw_cash_sub_group8bf8e'] = withdraw_cash_sub_group8bf8eProps,
        codeStates['setwithdraw_cash_sub_group8bf8e'] = setwithdraw_cash_sub_group8bf8eProps,
        codeStates['withdraw_cash_tab_group'] = withdraw_cash_tab_group76b4f,
        codeStates['setwithdraw_cash_tab_group'] = setwithdraw_cash_tab_group76b4f,
        codeStates['withdraw_cash_tab_group76b4f'] = withdraw_cash_tab_group76b4fProps,
        codeStates['setwithdraw_cash_tab_group76b4f'] = setwithdraw_cash_tab_group76b4fProps,
        codeStates['withdraw_cash_detail_tabs_header'] = withdraw_cash_detail_tabs_header0e6b3,
        codeStates['setwithdraw_cash_detail_tabs_header'] = setwithdraw_cash_detail_tabs_header0e6b3,
        codeStates['withdraw_cash_detail_tabs_header0e6b3'] = withdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['setwithdraw_cash_detail_tabs_header0e6b3'] = setwithdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['details_group'] = details_groupcdb2c,
        codeStates['setdetails_group'] = setdetails_groupcdb2c,
        codeStates['details_groupcdb2c'] = details_groupcdb2cProps,
        codeStates['setdetails_groupcdb2c'] = setdetails_groupcdb2cProps,
        codeStates['withdraw_cash_details_sub_group'] = withdraw_cash_details_sub_groupde580,
        codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580,
        codeStates['withdraw_cash_details_sub_groupde580'] = withdraw_cash_details_sub_groupde580Props,
        codeStates['setwithdraw_cash_details_sub_groupde580'] = setwithdraw_cash_details_sub_groupde580Props,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_tab_header'] = withdraw_cash_review_tab_header7d83f,
        codeStates['setwithdraw_cash_review_tab_header'] = setwithdraw_cash_review_tab_header7d83f,
        codeStates['withdraw_cash_review_tab_header7d83f'] = withdraw_cash_review_tab_header7d83fProps,
        codeStates['setwithdraw_cash_review_tab_header7d83f'] = setwithdraw_cash_review_tab_header7d83fProps,
        codeStates['withdraw_cash_review_group'] = withdraw_cash_review_groupa92ad,
        codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad,
        codeStates['withdraw_cash_review_groupa92ad'] = withdraw_cash_review_groupa92adProps,
        codeStates['setwithdraw_cash_review_groupa92ad'] = setwithdraw_cash_review_groupa92adProps,
        codeStates['withdraw_cash_pin_tab_header'] = withdraw_cash_pin_tab_header622c7,
        codeStates['setwithdraw_cash_pin_tab_header'] = setwithdraw_cash_pin_tab_header622c7,
        codeStates['withdraw_cash_pin_tab_header622c7'] = withdraw_cash_pin_tab_header622c7Props,
        codeStates['setwithdraw_cash_pin_tab_header622c7'] = setwithdraw_cash_pin_tab_header622c7Props,
        codeStates['withdraw_cash_pin_group'] = withdraw_cash_pin_group9bed5,
        codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5,
        codeStates['withdraw_cash_pin_group9bed5'] = withdraw_cash_pin_group9bed5Props,
        codeStates['setwithdraw_cash_pin_group9bed5'] = setwithdraw_cash_pin_group9bed5Props,
        codeStates['withdraw_cash_pin_sub_group'] = withdraw_cash_pin_sub_group4c557,
        codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557,
        codeStates['withdraw_cash_pin_sub_group4c557'] = withdraw_cash_pin_sub_group4c557Props,
        codeStates['setwithdraw_cash_pin_sub_group4c557'] = setwithdraw_cash_pin_sub_group4c557Props,
        codeStates['transactions_tab_header'] = transactions_tab_headerf3cf2,
        codeStates['settransactions_tab_header'] = settransactions_tab_headerf3cf2,
        codeStates['transactions_tab_headerf3cf2'] = transactions_tab_headerf3cf2Props,
        codeStates['settransactions_tab_headerf3cf2'] = settransactions_tab_headerf3cf2Props,
        codeStates['transactions_header_group'] = transactions_header_groupdaf43,
        codeStates['settransactions_header_group'] = settransactions_header_groupdaf43,
        codeStates['transactions_header_groupdaf43'] = transactions_header_groupdaf43Props,
        codeStates['settransactions_header_groupdaf43'] = settransactions_header_groupdaf43Props,
        codeStates['transaction_sub_group'] = transaction_sub_group74d13,
        codeStates['settransaction_sub_group'] = settransaction_sub_group74d13,
        codeStates['transaction_sub_group74d13'] = transaction_sub_group74d13Props,
        codeStates['settransaction_sub_group74d13'] = settransaction_sub_group74d13Props,
        codeStates['transaction_tab_group'] = transaction_tab_group83b46,
        codeStates['settransaction_tab_group'] = settransaction_tab_group83b46,
        codeStates['transaction_tab_group83b46'] = transaction_tab_group83b46Props,
        codeStates['settransaction_tab_group83b46'] = settransaction_tab_group83b46Props,
        codeStates['transaction_view_all_tab_header'] = transaction_view_all_tab_header56057,
        codeStates['settransaction_view_all_tab_header'] = settransaction_view_all_tab_header56057,
        codeStates['transaction_view_all_tab_header56057'] = transaction_view_all_tab_header56057Props,
        codeStates['settransaction_view_all_tab_header56057'] = settransaction_view_all_tab_header56057Props,
        codeStates['transaction_view_all_list_group'] = transaction_view_all_list_groupdf554,
        codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554,
        codeStates['transaction_view_all_list_groupdf554'] = transaction_view_all_list_groupdf554Props,
        codeStates['settransaction_view_all_list_groupdf554'] = settransaction_view_all_list_groupdf554Props,
        codeStates['transaction_success_tab_header'] = transaction_success_tab_header018ca,
        codeStates['settransaction_success_tab_header'] = settransaction_success_tab_header018ca,
        codeStates['transaction_success_tab_header018ca'] = transaction_success_tab_header018caProps,
        codeStates['settransaction_success_tab_header018ca'] = settransaction_success_tab_header018caProps,
        codeStates['transaction_success_list_group'] = transaction_success_list_group6f30e,
        codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e,
        codeStates['transaction_success_list_group6f30e'] = transaction_success_list_group6f30eProps,
        codeStates['settransaction_success_list_group6f30e'] = settransaction_success_list_group6f30eProps,
        codeStates['transaction_failure_tab_header'] = transaction_failure_tab_header2fd18,
        codeStates['settransaction_failure_tab_header'] = settransaction_failure_tab_header2fd18,
        codeStates['transaction_failure_tab_header2fd18'] = transaction_failure_tab_header2fd18Props,
        codeStates['settransaction_failure_tab_header2fd18'] = settransaction_failure_tab_header2fd18Props,
        codeStates['transaction_failure_list_group'] = transaction_failure_list_groupa6a9e,
        codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e,
        codeStates['transaction_failure_list_groupa6a9e'] = transaction_failure_list_groupa6a9eProps,
        codeStates['settransaction_failure_list_groupa6a9e'] = settransaction_failure_list_groupa6a9eProps,
        codeStates['transaction_return_tab_header'] = transaction_return_tab_header7afb9,
        codeStates['settransaction_return_tab_header'] = settransaction_return_tab_header7afb9,
        codeStates['transaction_return_tab_header7afb9'] = transaction_return_tab_header7afb9Props,
        codeStates['settransaction_return_tab_header7afb9'] = settransaction_return_tab_header7afb9Props,
        codeStates['transaction_return_list_group'] = transaction_return_list_group4ab36,
        codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36,
        codeStates['transaction_return_list_group4ab36'] = transaction_return_list_group4ab36Props,
        codeStates['settransaction_return_list_group4ab36'] = settransaction_return_list_group4ab36Props,

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(available_balance_groupad6c4Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setavailable_balance_groupad6c4Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setavailable_balance_text2b6a5((pre:any)=>({...pre,isDisabled:null}));
       setavailable_balance_currency_value68aff((pre:any)=>({...pre,isDisabled:null}));
       setavailable_balance_amount_value65073((pre:any)=>({...pre,isDisabled:null}));
       setsend_text904d8((pre:any)=>({...pre,isDisabled:null}));
       setwith_dralwel_text62de4((pre:any)=>({...pre,isDisabled:null}));
       settransfer_text8a925((pre:any)=>({...pre,isDisabled:null}));
       setstart_send_currency_value7cf1d((pre:any)=>({...pre,isDisabled:null}));
       setstart_send_amount_valueb1ba8((pre:any)=>({...pre,isDisabled:null}));
       setof_text4f07a((pre:any)=>({...pre,isDisabled:null}));
       setend_send_currency_value5edb5((pre:any)=>({...pre,isDisabled:null}));
       setend_send_amount_valuef649a((pre:any)=>({...pre,isDisabled:null}));
       setup_to_withdrawal_text60c7d((pre:any)=>({...pre,isDisabled:null}));
       setwithdrawal_currency_value67c6d((pre:any)=>({...pre,isDisabled:null}));
       setwithdrawal_amount_valueb3014((pre:any)=>({...pre,isDisabled:null}));
       setup_to_transfer_textb18f2((pre:any)=>({...pre,isDisabled:null}));
       settransfer_currency_valuedb513((pre:any)=>({...pre,isDisabled:null}));
       settransfer_amount_value4c12b((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = available_balance_groupad6c4Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = available_balance_groupad6c4Props?.isDisabled === true;
      setavailable_balance_text2b6a5((pre:any)=>({...pre,isDisabled:disabled}));
      setavailable_balance_currency_value68aff((pre:any)=>({...pre,isDisabled:disabled}));
      setavailable_balance_amount_value65073((pre:any)=>({...pre,isDisabled:disabled}));
      setsend_text904d8((pre:any)=>({...pre,isDisabled:disabled}));
      setwith_dralwel_text62de4((pre:any)=>({...pre,isDisabled:disabled}));
      settransfer_text8a925((pre:any)=>({...pre,isDisabled:disabled}));
      setstart_send_currency_value7cf1d((pre:any)=>({...pre,isDisabled:disabled}));
      setstart_send_amount_valueb1ba8((pre:any)=>({...pre,isDisabled:disabled}));
      setof_text4f07a((pre:any)=>({...pre,isDisabled:disabled}));
      setend_send_currency_value5edb5((pre:any)=>({...pre,isDisabled:disabled}));
      setend_send_amount_valuef649a((pre:any)=>({...pre,isDisabled:disabled}));
      setup_to_withdrawal_text60c7d((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdrawal_currency_value67c6d((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdrawal_amount_valueb3014((pre:any)=>({...pre,isDisabled:disabled}));
      setup_to_transfer_textb18f2((pre:any)=>({...pre,isDisabled:disabled}));
      settransfer_currency_valuedb513((pre:any)=>({...pre,isDisabled:disabled}));
      settransfer_amount_value4c12b((pre:any)=>({...pre,isDisabled:disabled}));
},[available_balance_groupad6c4Props?.isDisabled, available_balance_groupad6c4Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "ee2223aa4a33421c9b707bcf61ead6c4");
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
        codeStates['over_all_group'] = over_all_group68d1c,
        codeStates['setover_all_group'] = setover_all_group68d1c,
        codeStates['over_all_group68d1c'] = over_all_group68d1cProps,
        codeStates['setover_all_group68d1c'] = setover_all_group68d1cProps,
        codeStates['tab_group'] = tab_group6509e,
        codeStates['settab_group'] = settab_group6509e,
        codeStates['tab_group6509e'] = tab_group6509eProps,
        codeStates['settab_group6509e'] = settab_group6509eProps,
        codeStates['home_tab_header'] = home_tab_header05a8f,
        codeStates['sethome_tab_header'] = sethome_tab_header05a8f,
        codeStates['home_tab_header05a8f'] = home_tab_header05a8fProps,
        codeStates['sethome_tab_header05a8f'] = sethome_tab_header05a8fProps,
        codeStates['welcome_header_group'] = welcome_header_groupcfa79,
        codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79,
        codeStates['welcome_header_groupcfa79'] = welcome_header_groupcfa79Props,
        codeStates['setwelcome_header_groupcfa79'] = setwelcome_header_groupcfa79Props,
        codeStates['cust_home_group'] = cust_home_group04bcd,
        codeStates['setcust_home_group'] = setcust_home_group04bcd,
        codeStates['cust_home_group04bcd'] = cust_home_group04bcdProps,
        codeStates['setcust_home_group04bcd'] = setcust_home_group04bcdProps,
        codeStates['available_balance_group'] = available_balance_groupad6c4,
        codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4,
        codeStates['available_balance_groupad6c4'] = available_balance_groupad6c4Props,
        codeStates['setavailable_balance_groupad6c4'] = setavailable_balance_groupad6c4Props,
        codeStates['available_balance_text'] = available_balance_text2b6a5,
        codeStates['setavailable_balance_text'] = setavailable_balance_text2b6a5,
        codeStates['available_balance_text2b6a5'] = available_balance_text2b6a5Props,
        codeStates['setavailable_balance_text2b6a5'] = setavailable_balance_text2b6a5Props,
        codeStates['available_balance_currency_value'] = available_balance_currency_value68aff,
        codeStates['setavailable_balance_currency_value'] = setavailable_balance_currency_value68aff,
        codeStates['available_balance_currency_value68aff'] = available_balance_currency_value68affProps,
        codeStates['setavailable_balance_currency_value68aff'] = setavailable_balance_currency_value68affProps,
        codeStates['available_balance_amount_value'] = available_balance_amount_value65073,
        codeStates['setavailable_balance_amount_value'] = setavailable_balance_amount_value65073,
        codeStates['available_balance_amount_value65073'] = available_balance_amount_value65073Props,
        codeStates['setavailable_balance_amount_value65073'] = setavailable_balance_amount_value65073Props,
        codeStates['send_text'] = send_text904d8,
        codeStates['setsend_text'] = setsend_text904d8,
        codeStates['send_text904d8'] = send_text904d8Props,
        codeStates['setsend_text904d8'] = setsend_text904d8Props,
        codeStates['with_dralwel_text'] = with_dralwel_text62de4,
        codeStates['setwith_dralwel_text'] = setwith_dralwel_text62de4,
        codeStates['with_dralwel_text62de4'] = with_dralwel_text62de4Props,
        codeStates['setwith_dralwel_text62de4'] = setwith_dralwel_text62de4Props,
        codeStates['transfer_text'] = transfer_text8a925,
        codeStates['settransfer_text'] = settransfer_text8a925,
        codeStates['transfer_text8a925'] = transfer_text8a925Props,
        codeStates['settransfer_text8a925'] = settransfer_text8a925Props,
        codeStates['start_send_currency_value'] = start_send_currency_value7cf1d,
        codeStates['setstart_send_currency_value'] = setstart_send_currency_value7cf1d,
        codeStates['start_send_currency_value7cf1d'] = start_send_currency_value7cf1dProps,
        codeStates['setstart_send_currency_value7cf1d'] = setstart_send_currency_value7cf1dProps,
        codeStates['start_send_amount_value'] = start_send_amount_valueb1ba8,
        codeStates['setstart_send_amount_value'] = setstart_send_amount_valueb1ba8,
        codeStates['start_send_amount_valueb1ba8'] = start_send_amount_valueb1ba8Props,
        codeStates['setstart_send_amount_valueb1ba8'] = setstart_send_amount_valueb1ba8Props,
        codeStates['of_text'] = of_text4f07a,
        codeStates['setof_text'] = setof_text4f07a,
        codeStates['of_text4f07a'] = of_text4f07aProps,
        codeStates['setof_text4f07a'] = setof_text4f07aProps,
        codeStates['end_send_currency_value'] = end_send_currency_value5edb5,
        codeStates['setend_send_currency_value'] = setend_send_currency_value5edb5,
        codeStates['end_send_currency_value5edb5'] = end_send_currency_value5edb5Props,
        codeStates['setend_send_currency_value5edb5'] = setend_send_currency_value5edb5Props,
        codeStates['end_send_amount_value'] = end_send_amount_valuef649a,
        codeStates['setend_send_amount_value'] = setend_send_amount_valuef649a,
        codeStates['end_send_amount_valuef649a'] = end_send_amount_valuef649aProps,
        codeStates['setend_send_amount_valuef649a'] = setend_send_amount_valuef649aProps,
        codeStates['up_to_withdrawal_text'] = up_to_withdrawal_text60c7d,
        codeStates['setup_to_withdrawal_text'] = setup_to_withdrawal_text60c7d,
        codeStates['up_to_withdrawal_text60c7d'] = up_to_withdrawal_text60c7dProps,
        codeStates['setup_to_withdrawal_text60c7d'] = setup_to_withdrawal_text60c7dProps,
        codeStates['withdrawal_currency_value'] = withdrawal_currency_value67c6d,
        codeStates['setwithdrawal_currency_value'] = setwithdrawal_currency_value67c6d,
        codeStates['withdrawal_currency_value67c6d'] = withdrawal_currency_value67c6dProps,
        codeStates['setwithdrawal_currency_value67c6d'] = setwithdrawal_currency_value67c6dProps,
        codeStates['withdrawal_amount_value'] = withdrawal_amount_valueb3014,
        codeStates['setwithdrawal_amount_value'] = setwithdrawal_amount_valueb3014,
        codeStates['withdrawal_amount_valueb3014'] = withdrawal_amount_valueb3014Props,
        codeStates['setwithdrawal_amount_valueb3014'] = setwithdrawal_amount_valueb3014Props,
        codeStates['up_to_transfer_text'] = up_to_transfer_textb18f2,
        codeStates['setup_to_transfer_text'] = setup_to_transfer_textb18f2,
        codeStates['up_to_transfer_textb18f2'] = up_to_transfer_textb18f2Props,
        codeStates['setup_to_transfer_textb18f2'] = setup_to_transfer_textb18f2Props,
        codeStates['transfer_currency_value'] = transfer_currency_valuedb513,
        codeStates['settransfer_currency_value'] = settransfer_currency_valuedb513,
        codeStates['transfer_currency_valuedb513'] = transfer_currency_valuedb513Props,
        codeStates['settransfer_currency_valuedb513'] = settransfer_currency_valuedb513Props,
        codeStates['transfer_amount_value'] = transfer_amount_value4c12b,
        codeStates['settransfer_amount_value'] = settransfer_amount_value4c12b,
        codeStates['transfer_amount_value4c12b'] = transfer_amount_value4c12bProps,
        codeStates['settransfer_amount_value4c12b'] = settransfer_amount_value4c12bProps,
        codeStates['withdraw_cash_home_group'] = withdraw_cash_home_groupc88a7,
        codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7,
        codeStates['withdraw_cash_home_groupc88a7'] = withdraw_cash_home_groupc88a7Props,
        codeStates['setwithdraw_cash_home_groupc88a7'] = setwithdraw_cash_home_groupc88a7Props,
        codeStates['send_money_home_group'] = send_money_home_groupb053a,
        codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a,
        codeStates['send_money_home_groupb053a'] = send_money_home_groupb053aProps,
        codeStates['setsend_money_home_groupb053a'] = setsend_money_home_groupb053aProps,
        codeStates['approval_requests_home_group'] = approval_requests_home_group69bb3,
        codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3,
        codeStates['approval_requests_home_group69bb3'] = approval_requests_home_group69bb3Props,
        codeStates['setapproval_requests_home_group69bb3'] = setapproval_requests_home_group69bb3Props,
        codeStates['all_transaction_home_group'] = all_transaction_home_group51b3c,
        codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c,
        codeStates['all_transaction_home_group51b3c'] = all_transaction_home_group51b3cProps,
        codeStates['setall_transaction_home_group51b3c'] = setall_transaction_home_group51b3cProps,
        codeStates['combo_group'] = combo_group35eed,
        codeStates['setcombo_group'] = setcombo_group35eed,
        codeStates['combo_group35eed'] = combo_group35eedProps,
        codeStates['setcombo_group35eed'] = setcombo_group35eedProps,
        codeStates['card_group'] = card_group5d85c,
        codeStates['setcard_group'] = setcard_group5d85c,
        codeStates['card_group5d85c'] = card_group5d85cProps,
        codeStates['setcard_group5d85c'] = setcard_group5d85cProps,
        codeStates['total_group'] = total_group193ba,
        codeStates['settotal_group'] = settotal_group193ba,
        codeStates['total_group193ba'] = total_group193baProps,
        codeStates['settotal_group193ba'] = settotal_group193baProps,
        codeStates['successful_group'] = successful_groupf688b,
        codeStates['setsuccessful_group'] = setsuccessful_groupf688b,
        codeStates['successful_groupf688b'] = successful_groupf688bProps,
        codeStates['setsuccessful_groupf688b'] = setsuccessful_groupf688bProps,
        codeStates['failed_group'] = failed_groupa8ec6,
        codeStates['setfailed_group'] = setfailed_groupa8ec6,
        codeStates['failed_groupa8ec6'] = failed_groupa8ec6Props,
        codeStates['setfailed_groupa8ec6'] = setfailed_groupa8ec6Props,
        codeStates['pending_group'] = pending_groupeaca2,
        codeStates['setpending_group'] = setpending_groupeaca2,
        codeStates['pending_groupeaca2'] = pending_groupeaca2Props,
        codeStates['setpending_groupeaca2'] = setpending_groupeaca2Props,
        codeStates['returned_group'] = returned_group532f9,
        codeStates['setreturned_group'] = setreturned_group532f9,
        codeStates['returned_group532f9'] = returned_group532f9Props,
        codeStates['setreturned_group532f9'] = setreturned_group532f9Props,
        codeStates['bar_chart_group'] = bar_chart_group74614,
        codeStates['setbar_chart_group'] = setbar_chart_group74614,
        codeStates['bar_chart_group74614'] = bar_chart_group74614Props,
        codeStates['setbar_chart_group74614'] = setbar_chart_group74614Props,
        codeStates['pie_chart_group'] = pie_chart_groupb6484,
        codeStates['setpie_chart_group'] = setpie_chart_groupb6484,
        codeStates['pie_chart_groupb6484'] = pie_chart_groupb6484Props,
        codeStates['setpie_chart_groupb6484'] = setpie_chart_groupb6484Props,
        codeStates['recent_transactions_group'] = recent_transactions_groupf7d0c,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c,
        codeStates['recent_transactions_groupf7d0c'] = recent_transactions_groupf7d0cProps,
        codeStates['setrecent_transactions_groupf7d0c'] = setrecent_transactions_groupf7d0cProps,
        codeStates['dynamic_recent_group'] = dynamic_recent_groupb02d3,
        codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3,
        codeStates['dynamic_recent_groupb02d3'] = dynamic_recent_groupb02d3Props,
        codeStates['setdynamic_recent_groupb02d3'] = setdynamic_recent_groupb02d3Props,
        codeStates['withdraw_cash_tab_header'] = withdraw_cash_tab_header712c4,
        codeStates['setwithdraw_cash_tab_header'] = setwithdraw_cash_tab_header712c4,
        codeStates['withdraw_cash_tab_header712c4'] = withdraw_cash_tab_header712c4Props,
        codeStates['setwithdraw_cash_tab_header712c4'] = setwithdraw_cash_tab_header712c4Props,
        codeStates['withdraw_cash_group'] = withdraw_cash_group4099a,
        codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a,
        codeStates['withdraw_cash_group4099a'] = withdraw_cash_group4099aProps,
        codeStates['setwithdraw_cash_group4099a'] = setwithdraw_cash_group4099aProps,
        codeStates['withdraw_cash_sub_group'] = withdraw_cash_sub_group8bf8e,
        codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e,
        codeStates['withdraw_cash_sub_group8bf8e'] = withdraw_cash_sub_group8bf8eProps,
        codeStates['setwithdraw_cash_sub_group8bf8e'] = setwithdraw_cash_sub_group8bf8eProps,
        codeStates['withdraw_cash_tab_group'] = withdraw_cash_tab_group76b4f,
        codeStates['setwithdraw_cash_tab_group'] = setwithdraw_cash_tab_group76b4f,
        codeStates['withdraw_cash_tab_group76b4f'] = withdraw_cash_tab_group76b4fProps,
        codeStates['setwithdraw_cash_tab_group76b4f'] = setwithdraw_cash_tab_group76b4fProps,
        codeStates['withdraw_cash_detail_tabs_header'] = withdraw_cash_detail_tabs_header0e6b3,
        codeStates['setwithdraw_cash_detail_tabs_header'] = setwithdraw_cash_detail_tabs_header0e6b3,
        codeStates['withdraw_cash_detail_tabs_header0e6b3'] = withdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['setwithdraw_cash_detail_tabs_header0e6b3'] = setwithdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['details_group'] = details_groupcdb2c,
        codeStates['setdetails_group'] = setdetails_groupcdb2c,
        codeStates['details_groupcdb2c'] = details_groupcdb2cProps,
        codeStates['setdetails_groupcdb2c'] = setdetails_groupcdb2cProps,
        codeStates['withdraw_cash_details_sub_group'] = withdraw_cash_details_sub_groupde580,
        codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580,
        codeStates['withdraw_cash_details_sub_groupde580'] = withdraw_cash_details_sub_groupde580Props,
        codeStates['setwithdraw_cash_details_sub_groupde580'] = setwithdraw_cash_details_sub_groupde580Props,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_tab_header'] = withdraw_cash_review_tab_header7d83f,
        codeStates['setwithdraw_cash_review_tab_header'] = setwithdraw_cash_review_tab_header7d83f,
        codeStates['withdraw_cash_review_tab_header7d83f'] = withdraw_cash_review_tab_header7d83fProps,
        codeStates['setwithdraw_cash_review_tab_header7d83f'] = setwithdraw_cash_review_tab_header7d83fProps,
        codeStates['withdraw_cash_review_group'] = withdraw_cash_review_groupa92ad,
        codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad,
        codeStates['withdraw_cash_review_groupa92ad'] = withdraw_cash_review_groupa92adProps,
        codeStates['setwithdraw_cash_review_groupa92ad'] = setwithdraw_cash_review_groupa92adProps,
        codeStates['withdraw_cash_pin_tab_header'] = withdraw_cash_pin_tab_header622c7,
        codeStates['setwithdraw_cash_pin_tab_header'] = setwithdraw_cash_pin_tab_header622c7,
        codeStates['withdraw_cash_pin_tab_header622c7'] = withdraw_cash_pin_tab_header622c7Props,
        codeStates['setwithdraw_cash_pin_tab_header622c7'] = setwithdraw_cash_pin_tab_header622c7Props,
        codeStates['withdraw_cash_pin_group'] = withdraw_cash_pin_group9bed5,
        codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5,
        codeStates['withdraw_cash_pin_group9bed5'] = withdraw_cash_pin_group9bed5Props,
        codeStates['setwithdraw_cash_pin_group9bed5'] = setwithdraw_cash_pin_group9bed5Props,
        codeStates['withdraw_cash_pin_sub_group'] = withdraw_cash_pin_sub_group4c557,
        codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557,
        codeStates['withdraw_cash_pin_sub_group4c557'] = withdraw_cash_pin_sub_group4c557Props,
        codeStates['setwithdraw_cash_pin_sub_group4c557'] = setwithdraw_cash_pin_sub_group4c557Props,
        codeStates['transactions_tab_header'] = transactions_tab_headerf3cf2,
        codeStates['settransactions_tab_header'] = settransactions_tab_headerf3cf2,
        codeStates['transactions_tab_headerf3cf2'] = transactions_tab_headerf3cf2Props,
        codeStates['settransactions_tab_headerf3cf2'] = settransactions_tab_headerf3cf2Props,
        codeStates['transactions_header_group'] = transactions_header_groupdaf43,
        codeStates['settransactions_header_group'] = settransactions_header_groupdaf43,
        codeStates['transactions_header_groupdaf43'] = transactions_header_groupdaf43Props,
        codeStates['settransactions_header_groupdaf43'] = settransactions_header_groupdaf43Props,
        codeStates['transaction_sub_group'] = transaction_sub_group74d13,
        codeStates['settransaction_sub_group'] = settransaction_sub_group74d13,
        codeStates['transaction_sub_group74d13'] = transaction_sub_group74d13Props,
        codeStates['settransaction_sub_group74d13'] = settransaction_sub_group74d13Props,
        codeStates['transaction_tab_group'] = transaction_tab_group83b46,
        codeStates['settransaction_tab_group'] = settransaction_tab_group83b46,
        codeStates['transaction_tab_group83b46'] = transaction_tab_group83b46Props,
        codeStates['settransaction_tab_group83b46'] = settransaction_tab_group83b46Props,
        codeStates['transaction_view_all_tab_header'] = transaction_view_all_tab_header56057,
        codeStates['settransaction_view_all_tab_header'] = settransaction_view_all_tab_header56057,
        codeStates['transaction_view_all_tab_header56057'] = transaction_view_all_tab_header56057Props,
        codeStates['settransaction_view_all_tab_header56057'] = settransaction_view_all_tab_header56057Props,
        codeStates['transaction_view_all_list_group'] = transaction_view_all_list_groupdf554,
        codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554,
        codeStates['transaction_view_all_list_groupdf554'] = transaction_view_all_list_groupdf554Props,
        codeStates['settransaction_view_all_list_groupdf554'] = settransaction_view_all_list_groupdf554Props,
        codeStates['transaction_success_tab_header'] = transaction_success_tab_header018ca,
        codeStates['settransaction_success_tab_header'] = settransaction_success_tab_header018ca,
        codeStates['transaction_success_tab_header018ca'] = transaction_success_tab_header018caProps,
        codeStates['settransaction_success_tab_header018ca'] = settransaction_success_tab_header018caProps,
        codeStates['transaction_success_list_group'] = transaction_success_list_group6f30e,
        codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e,
        codeStates['transaction_success_list_group6f30e'] = transaction_success_list_group6f30eProps,
        codeStates['settransaction_success_list_group6f30e'] = settransaction_success_list_group6f30eProps,
        codeStates['transaction_failure_tab_header'] = transaction_failure_tab_header2fd18,
        codeStates['settransaction_failure_tab_header'] = settransaction_failure_tab_header2fd18,
        codeStates['transaction_failure_tab_header2fd18'] = transaction_failure_tab_header2fd18Props,
        codeStates['settransaction_failure_tab_header2fd18'] = settransaction_failure_tab_header2fd18Props,
        codeStates['transaction_failure_list_group'] = transaction_failure_list_groupa6a9e,
        codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e,
        codeStates['transaction_failure_list_groupa6a9e'] = transaction_failure_list_groupa6a9eProps,
        codeStates['settransaction_failure_list_groupa6a9e'] = settransaction_failure_list_groupa6a9eProps,
        codeStates['transaction_return_tab_header'] = transaction_return_tab_header7afb9,
        codeStates['settransaction_return_tab_header'] = settransaction_return_tab_header7afb9,
        codeStates['transaction_return_tab_header7afb9'] = transaction_return_tab_header7afb9Props,
        codeStates['settransaction_return_tab_header7afb9'] = settransaction_return_tab_header7afb9Props,
        codeStates['transaction_return_list_group'] = transaction_return_list_group4ab36,
        codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36,
        codeStates['transaction_return_list_group4ab36'] = transaction_return_list_group4ab36Props,
        codeStates['settransaction_return_list_group4ab36'] = settransaction_return_list_group4ab36Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const available_balance_groupad6c4Ref = useRef<any>(null);
  const handleClearSearch = () => {
    available_balance_groupad6c4Ref.current?.setSearchParams();
    available_balance_groupad6c4Ref.current?.handleSearch({});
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
        !Array.isArray(available_balance_groupad6c4) &&
        Object.keys(available_balance_groupad6c4)?.length > 0
      ) {
        setavailable_balance_groupad6c4({})
        setavailable_balance_groupad6c4Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [available_balance_groupad6c4Props?.refresh])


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
        backgroundImage:"url('https://tdps3api.toruslowcode.com/torus/9.1/CT005/resources/images/Minimal Deep Green Ring Card.png')",
        backgroundPosition: 'top',
        backgroundSize: 'cover',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md rounded-xl ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setcustomerportal_v1((pre:any)=>({...pre,_selectedGroup_:"available_balance_group"}))
        }}
    >
          {allowedControls.includes("available_balance_text") ?<Textavailable_balance_text   /* 2b6a5 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("available_balance_currency_value") ?<Textavailable_balance_currency_value   /* 68aff */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("available_balance_amount_value") ?<Textavailable_balance_amount_value   /* 65073 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("send_text") ?<Textsend_text   /* 904d8 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("with_dralwel_text") ?<Textwith_dralwel_text   /* 62de4 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("transfer_text") ?<Texttransfer_text   /* 8a925 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("start_send_currency_value") ?<Textstart_send_currency_value   /* 7cf1d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("start_send_amount_value") ?<Textstart_send_amount_value   /* b1ba8 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("of_text") ?<Textof_text   /* 4f07a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("end_send_currency_value") ?<Textend_send_currency_value   /* 5edb5 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("end_send_amount_value") ?<Textend_send_amount_value   /* f649a */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("up_to_withdrawal_text") ?<Textup_to_withdrawal_text   /* 60c7d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdrawal_currency_value") ?<Textwithdrawal_currency_value   /* 67c6d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdrawal_amount_value") ?<Textwithdrawal_amount_value   /* b3014 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("up_to_transfer_text") ?<Textup_to_transfer_text   /* b18f2 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("transfer_currency_value") ?<Texttransfer_currency_value   /* db513 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("transfer_amount_value") ?<Texttransfer_amount_value   /* 4c12b */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupavailable_balance_group
