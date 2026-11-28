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
import Tabletransaction_return_list_group  from './Tabletransaction_return_list_group';  
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Grouptransaction_return_list_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
    "allowedControls": [
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
    ],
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
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Agent Owner": {
    "allowedControls": [
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
      "return_reference",
      "return_date_and_time",
      "return_type",
      "return_sender",
      "return_beneficiary",
      "return_amount",
      "return_process_status"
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
  const {return_referencef5029, setreturn_referencef5029}= useContext(TotalContext) as TotalContextProps;
  const {return_referencef5029Props, setreturn_referencef5029Props}= useContext(TotalContext) as TotalContextProps;
  const {return_date_and_time01e22, setreturn_date_and_time01e22}= useContext(TotalContext) as TotalContextProps;
  const {return_date_and_time01e22Props, setreturn_date_and_time01e22Props}= useContext(TotalContext) as TotalContextProps;
  const {return_typee2b4a, setreturn_typee2b4a}= useContext(TotalContext) as TotalContextProps;
  const {return_typee2b4aProps, setreturn_typee2b4aProps}= useContext(TotalContext) as TotalContextProps;
  const {return_sender14f3c, setreturn_sender14f3c}= useContext(TotalContext) as TotalContextProps;
  const {return_sender14f3cProps, setreturn_sender14f3cProps}= useContext(TotalContext) as TotalContextProps;
  const {return_beneficiaryc0511, setreturn_beneficiaryc0511}= useContext(TotalContext) as TotalContextProps;
  const {return_beneficiaryc0511Props, setreturn_beneficiaryc0511Props}= useContext(TotalContext) as TotalContextProps;
  const {return_amount16514, setreturn_amount16514}= useContext(TotalContext) as TotalContextProps;
  const {return_amount16514Props, setreturn_amount16514Props}= useContext(TotalContext) as TotalContextProps;
  const {return_process_statusbed3e, setreturn_process_statusbed3e}= useContext(TotalContext) as TotalContextProps;
  const {return_process_statusbed3eProps, setreturn_process_statusbed3eProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupTransactionReturnListGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "6106b5ef74414c5a824652a865b4ab36");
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
    settransaction_return_list_group4ab36Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("return_reference")){
        setreturn_referencef5029((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_referencef5029?.isDisabled==null)
      {
        setreturn_referencef5029((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_date_and_time")){
        setreturn_date_and_time01e22((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_date_and_time01e22?.isDisabled==null)
      {
        setreturn_date_and_time01e22((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_type")){
        setreturn_typee2b4a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_typee2b4a?.isDisabled==null)
      {
        setreturn_typee2b4a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_sender")){
        setreturn_sender14f3c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_sender14f3c?.isDisabled==null)
      {
        setreturn_sender14f3c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_beneficiary")){
        setreturn_beneficiaryc0511((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_beneficiaryc0511?.isDisabled==null)
      {
        setreturn_beneficiaryc0511((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_amount")){
        setreturn_amount16514((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_amount16514?.isDisabled==null)
      {
        setreturn_amount16514((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("return_process_status")){
        setreturn_process_statusbed3e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(return_process_statusbed3e?.isDisabled==null)
      {
        setreturn_process_statusbed3e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(transaction_return_list_group4ab36Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    settransaction_return_list_group4ab36Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setreturn_referencef5029((pre:any)=>({...pre,isDisabled:null}));
       setreturn_date_and_time01e22((pre:any)=>({...pre,isDisabled:null}));
       setreturn_typee2b4a((pre:any)=>({...pre,isDisabled:null}));
       setreturn_sender14f3c((pre:any)=>({...pre,isDisabled:null}));
       setreturn_beneficiaryc0511((pre:any)=>({...pre,isDisabled:null}));
       setreturn_amount16514((pre:any)=>({...pre,isDisabled:null}));
       setreturn_process_statusbed3e((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = transaction_return_list_group4ab36Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = transaction_return_list_group4ab36Props?.isDisabled === true;
      setreturn_referencef5029((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_date_and_time01e22((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_typee2b4a((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_sender14f3c((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_beneficiaryc0511((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_amount16514((pre:any)=>({...pre,isDisabled:disabled}));
      setreturn_process_statusbed3e((pre:any)=>({...pre,isDisabled:disabled}));
},[transaction_return_list_group4ab36Props?.isDisabled, transaction_return_list_group4ab36Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "6106b5ef74414c5a824652a865b4ab36");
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
        codeStates['return_reference'] = return_referencef5029,
        codeStates['setreturn_reference'] = setreturn_referencef5029,
        codeStates['return_referencef5029'] = return_referencef5029Props,
        codeStates['setreturn_referencef5029'] = setreturn_referencef5029Props,
        codeStates['return_date_and_time'] = return_date_and_time01e22,
        codeStates['setreturn_date_and_time'] = setreturn_date_and_time01e22,
        codeStates['return_date_and_time01e22'] = return_date_and_time01e22Props,
        codeStates['setreturn_date_and_time01e22'] = setreturn_date_and_time01e22Props,
        codeStates['return_type'] = return_typee2b4a,
        codeStates['setreturn_type'] = setreturn_typee2b4a,
        codeStates['return_typee2b4a'] = return_typee2b4aProps,
        codeStates['setreturn_typee2b4a'] = setreturn_typee2b4aProps,
        codeStates['return_sender'] = return_sender14f3c,
        codeStates['setreturn_sender'] = setreturn_sender14f3c,
        codeStates['return_sender14f3c'] = return_sender14f3cProps,
        codeStates['setreturn_sender14f3c'] = setreturn_sender14f3cProps,
        codeStates['return_beneficiary'] = return_beneficiaryc0511,
        codeStates['setreturn_beneficiary'] = setreturn_beneficiaryc0511,
        codeStates['return_beneficiaryc0511'] = return_beneficiaryc0511Props,
        codeStates['setreturn_beneficiaryc0511'] = setreturn_beneficiaryc0511Props,
        codeStates['return_amount'] = return_amount16514,
        codeStates['setreturn_amount'] = setreturn_amount16514,
        codeStates['return_amount16514'] = return_amount16514Props,
        codeStates['setreturn_amount16514'] = setreturn_amount16514Props,
        codeStates['return_process_status'] = return_process_statusbed3e,
        codeStates['setreturn_process_status'] = setreturn_process_statusbed3e,
        codeStates['return_process_statusbed3e'] = return_process_statusbed3eProps,
        codeStates['setreturn_process_statusbed3e'] = setreturn_process_statusbed3eProps,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const transaction_return_list_group4ab36Ref = useRef<any>(null);
  const handleClearSearch = () => {
    transaction_return_list_group4ab36Ref.current?.setSearchParams();
    transaction_return_list_group4ab36Ref.current?.handleSearch({});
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
        !Array.isArray(transaction_return_list_group4ab36) &&
        Object.keys(transaction_return_list_group4ab36)?.length > 0
      ) {
        settransaction_return_list_group4ab36({})
        settransaction_return_list_group4ab36Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [transaction_return_list_group4ab36Props?.refresh])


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
        gridRow: '1 / 116',
      
        //rowGap: '0px',
        overflow: 'visible',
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
          setcustomerportal_v1((pre:any)=>({...pre,_selectedGroup_:"transaction_return_list_group"}))
        }}
    >
      <div className='flex flex-col h-full w-full min-w-0 overflow-auto'>
        <div className='flex flex-1 w-full min-h-0'>
       {<Tabletransaction_return_list_group headerButtonsRenders={renderBUttons}
        tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData}  primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData}  refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} paginationDetails={paginationDetails} open={open} setOpen={setOpen} ref={transaction_return_list_group4ab36Ref} ButtonGoRuleData={ButtonGoRuleData} setButtonGoRuleData ={setButtonGoRuleData} setIsProcessing={setIsProcessing} groupData={groupData} controlData={controlData}/>}
      </div>
      </div>
    </div>
 )
}

export default Grouptransaction_return_list_group
