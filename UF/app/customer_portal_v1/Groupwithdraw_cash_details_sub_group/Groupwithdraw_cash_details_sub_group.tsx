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
import Groupwithdraw_cash_from_wallet_group  from "../Groupwithdraw_cash_from_wallet_group/Groupwithdraw_cash_from_wallet_group";
import Groupwithdraw_cash_amount_to_withdraw_group  from "../Groupwithdraw_cash_amount_to_withdraw_group/Groupwithdraw_cash_amount_to_withdraw_group";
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
import Textwithdraw_cash_at_anagent_text  from "./Textwithdraw_cash_at_anagent_text";
import Textwithdraw_cash_agent_till_code_text  from "./Textwithdraw_cash_agent_till_code_text";
import ComboBoxwithdraw_cash_agent_till_code_combobox  from "./ComboBoxwithdraw_cash_agent_till_code_combobox";
import Textwithdraw_cash_agent_till_code_content_text  from "./Textwithdraw_cash_agent_till_code_content_text";
import Textwithdraw_cash_amount_to_withdraw_text  from "./Textwithdraw_cash_amount_to_withdraw_text";
import Buttonwithdraw_cash_review_withdrawal_button  from "./Buttonwithdraw_cash_review_withdrawal_button";
import CustomWidgetcustomwidget  from "./CustomWidgetcustomwidget";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupwithdraw_cash_details_sub_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
    "blockedControls": [
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text"
    ],
    "readOnlyControls": []
  },
  "Agent Owner": {
    "allowedControls": [
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
      "withdraw_cash_at_anagent_text",
      "withdraw_cash_agent_till_code_text",
      "withdraw_cash_agent_till_code_combobox",
      "withdraw_cash_agent_till_code_content_text",
      "withdraw_cash_amount_to_withdraw_text",
      "withdraw_cash_review_withdrawal_button",
      "customwidget"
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
  const {withdraw_cash_at_anagent_text9ad0e, setwithdraw_cash_at_anagent_text9ad0e}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_at_anagent_text9ad0eProps, setwithdraw_cash_at_anagent_text9ad0eProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753aProps, setwithdraw_cash_from_wallet_group8753aProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_text2cf97, setwithdraw_cash_agent_till_code_text2cf97}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_text2cf97Props, setwithdraw_cash_agent_till_code_text2cf97Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_comboboxeb499, setwithdraw_cash_agent_till_code_comboboxeb499}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_comboboxeb499Props, setwithdraw_cash_agent_till_code_comboboxeb499Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_content_textc508e, setwithdraw_cash_agent_till_code_content_textc508e}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_agent_till_code_content_textc508eProps, setwithdraw_cash_agent_till_code_content_textc508eProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_texta4a36, setwithdraw_cash_amount_to_withdraw_texta4a36}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_texta4a36Props, setwithdraw_cash_amount_to_withdraw_texta4a36Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730Props, setwithdraw_cash_amount_to_withdraw_grouped730Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_withdrawal_button2c40d, setwithdraw_cash_review_withdrawal_button2c40d}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_withdrawal_button2c40dProps, setwithdraw_cash_review_withdrawal_button2c40dProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidgetc5320, setcustomwidgetc5320}= useContext(TotalContext) as TotalContextProps;
  const {customwidgetc5320Props, setcustomwidgetc5320Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupWithdrawCashDetailsSubGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "9c34e91c018c4bc8b0de4cf0263de580");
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
    setwithdraw_cash_details_sub_groupde580Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_at_anagent_text")){
        setwithdraw_cash_at_anagent_text9ad0e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_at_anagent_text9ad0e?.isDisabled==null)
      {
        setwithdraw_cash_at_anagent_text9ad0e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_from_wallet_group")){
        setwithdraw_cash_from_wallet_group8753a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_from_wallet_group8753a?.isDisabled==null)
      {
        setwithdraw_cash_from_wallet_group8753a((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_agent_till_code_text")){
        setwithdraw_cash_agent_till_code_text2cf97((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_agent_till_code_text2cf97?.isDisabled==null)
      {
        setwithdraw_cash_agent_till_code_text2cf97((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_agent_till_code_combobox")){
        setwithdraw_cash_agent_till_code_comboboxeb499((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_agent_till_code_comboboxeb499?.isDisabled==null)
      {
        setwithdraw_cash_agent_till_code_comboboxeb499((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_agent_till_code_content_text")){
        setwithdraw_cash_agent_till_code_content_textc508e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_agent_till_code_content_textc508e?.isDisabled==null)
      {
        setwithdraw_cash_agent_till_code_content_textc508e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_amount_to_withdraw_text")){
        setwithdraw_cash_amount_to_withdraw_texta4a36((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_amount_to_withdraw_texta4a36?.isDisabled==null)
      {
        setwithdraw_cash_amount_to_withdraw_texta4a36((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_amount_to_withdraw_group")){
        setwithdraw_cash_amount_to_withdraw_grouped730((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_amount_to_withdraw_grouped730?.isDisabled==null)
      {
        setwithdraw_cash_amount_to_withdraw_grouped730((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_withdrawal_button")){
        setwithdraw_cash_review_withdrawal_button2c40d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_withdrawal_button2c40d?.isDisabled==null)
      {
        setwithdraw_cash_review_withdrawal_button2c40d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customwidget")){
        setcustomwidgetc5320((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customwidgetc5320?.isDisabled==null)
      {
        setcustomwidgetc5320((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['withdraw_cash_at_anagent_text'] = withdraw_cash_at_anagent_text9ad0e,
        codeStates['setwithdraw_cash_at_anagent_text'] = setwithdraw_cash_at_anagent_text9ad0e,
        codeStates['withdraw_cash_at_anagent_text9ad0e'] = withdraw_cash_at_anagent_text9ad0eProps,
        codeStates['setwithdraw_cash_at_anagent_text9ad0e'] = setwithdraw_cash_at_anagent_text9ad0eProps,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_agent_till_code_text'] = withdraw_cash_agent_till_code_text2cf97,
        codeStates['setwithdraw_cash_agent_till_code_text'] = setwithdraw_cash_agent_till_code_text2cf97,
        codeStates['withdraw_cash_agent_till_code_text2cf97'] = withdraw_cash_agent_till_code_text2cf97Props,
        codeStates['setwithdraw_cash_agent_till_code_text2cf97'] = setwithdraw_cash_agent_till_code_text2cf97Props,
        codeStates['withdraw_cash_agent_till_code_combobox'] = withdraw_cash_agent_till_code_comboboxeb499,
        codeStates['setwithdraw_cash_agent_till_code_combobox'] = setwithdraw_cash_agent_till_code_comboboxeb499,
        codeStates['withdraw_cash_agent_till_code_comboboxeb499'] = withdraw_cash_agent_till_code_comboboxeb499Props,
        codeStates['setwithdraw_cash_agent_till_code_comboboxeb499'] = setwithdraw_cash_agent_till_code_comboboxeb499Props,
        codeStates['withdraw_cash_agent_till_code_content_text'] = withdraw_cash_agent_till_code_content_textc508e,
        codeStates['setwithdraw_cash_agent_till_code_content_text'] = setwithdraw_cash_agent_till_code_content_textc508e,
        codeStates['withdraw_cash_agent_till_code_content_textc508e'] = withdraw_cash_agent_till_code_content_textc508eProps,
        codeStates['setwithdraw_cash_agent_till_code_content_textc508e'] = setwithdraw_cash_agent_till_code_content_textc508eProps,
        codeStates['withdraw_cash_amount_to_withdraw_text'] = withdraw_cash_amount_to_withdraw_texta4a36,
        codeStates['setwithdraw_cash_amount_to_withdraw_text'] = setwithdraw_cash_amount_to_withdraw_texta4a36,
        codeStates['withdraw_cash_amount_to_withdraw_texta4a36'] = withdraw_cash_amount_to_withdraw_texta4a36Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_texta4a36'] = setwithdraw_cash_amount_to_withdraw_texta4a36Props,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_withdrawal_button'] = withdraw_cash_review_withdrawal_button2c40d,
        codeStates['setwithdraw_cash_review_withdrawal_button'] = setwithdraw_cash_review_withdrawal_button2c40d,
        codeStates['withdraw_cash_review_withdrawal_button2c40d'] = withdraw_cash_review_withdrawal_button2c40dProps,
        codeStates['setwithdraw_cash_review_withdrawal_button2c40d'] = setwithdraw_cash_review_withdrawal_button2c40dProps,
        codeStates['customwidget'] = customwidgetc5320,
        codeStates['setcustomwidget'] = setcustomwidgetc5320,
        codeStates['customwidgetc5320'] = customwidgetc5320Props,
        codeStates['setcustomwidgetc5320'] = setcustomwidgetc5320Props,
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
  const stateEnableDisableTriggerRef = useRef(withdraw_cash_details_sub_groupde580Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setwithdraw_cash_details_sub_groupde580Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setwithdraw_cash_at_anagent_text9ad0e((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_from_wallet_group8753a((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_agent_till_code_text2cf97((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_agent_till_code_comboboxeb499((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_agent_till_code_content_textc508e((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_amount_to_withdraw_texta4a36((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_amount_to_withdraw_grouped730((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_withdrawal_button2c40d((pre:any)=>({...pre,isDisabled:null}));
       setcustomwidgetc5320((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = withdraw_cash_details_sub_groupde580Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = withdraw_cash_details_sub_groupde580Props?.isDisabled === true;
      setwithdraw_cash_at_anagent_text9ad0e((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_from_wallet_group8753a((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_agent_till_code_text2cf97((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_agent_till_code_comboboxeb499((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_agent_till_code_content_textc508e((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_amount_to_withdraw_texta4a36((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_amount_to_withdraw_grouped730((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_withdrawal_button2c40d((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomwidgetc5320((pre:any)=>({...pre,isDisabled:disabled}));
},[withdraw_cash_details_sub_groupde580Props?.isDisabled, withdraw_cash_details_sub_groupde580Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "9c34e91c018c4bc8b0de4cf0263de580");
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
        codeStates['withdraw_cash_at_anagent_text'] = withdraw_cash_at_anagent_text9ad0e,
        codeStates['setwithdraw_cash_at_anagent_text'] = setwithdraw_cash_at_anagent_text9ad0e,
        codeStates['withdraw_cash_at_anagent_text9ad0e'] = withdraw_cash_at_anagent_text9ad0eProps,
        codeStates['setwithdraw_cash_at_anagent_text9ad0e'] = setwithdraw_cash_at_anagent_text9ad0eProps,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_agent_till_code_text'] = withdraw_cash_agent_till_code_text2cf97,
        codeStates['setwithdraw_cash_agent_till_code_text'] = setwithdraw_cash_agent_till_code_text2cf97,
        codeStates['withdraw_cash_agent_till_code_text2cf97'] = withdraw_cash_agent_till_code_text2cf97Props,
        codeStates['setwithdraw_cash_agent_till_code_text2cf97'] = setwithdraw_cash_agent_till_code_text2cf97Props,
        codeStates['withdraw_cash_agent_till_code_combobox'] = withdraw_cash_agent_till_code_comboboxeb499,
        codeStates['setwithdraw_cash_agent_till_code_combobox'] = setwithdraw_cash_agent_till_code_comboboxeb499,
        codeStates['withdraw_cash_agent_till_code_comboboxeb499'] = withdraw_cash_agent_till_code_comboboxeb499Props,
        codeStates['setwithdraw_cash_agent_till_code_comboboxeb499'] = setwithdraw_cash_agent_till_code_comboboxeb499Props,
        codeStates['withdraw_cash_agent_till_code_content_text'] = withdraw_cash_agent_till_code_content_textc508e,
        codeStates['setwithdraw_cash_agent_till_code_content_text'] = setwithdraw_cash_agent_till_code_content_textc508e,
        codeStates['withdraw_cash_agent_till_code_content_textc508e'] = withdraw_cash_agent_till_code_content_textc508eProps,
        codeStates['setwithdraw_cash_agent_till_code_content_textc508e'] = setwithdraw_cash_agent_till_code_content_textc508eProps,
        codeStates['withdraw_cash_amount_to_withdraw_text'] = withdraw_cash_amount_to_withdraw_texta4a36,
        codeStates['setwithdraw_cash_amount_to_withdraw_text'] = setwithdraw_cash_amount_to_withdraw_texta4a36,
        codeStates['withdraw_cash_amount_to_withdraw_texta4a36'] = withdraw_cash_amount_to_withdraw_texta4a36Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_texta4a36'] = setwithdraw_cash_amount_to_withdraw_texta4a36Props,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_withdrawal_button'] = withdraw_cash_review_withdrawal_button2c40d,
        codeStates['setwithdraw_cash_review_withdrawal_button'] = setwithdraw_cash_review_withdrawal_button2c40d,
        codeStates['withdraw_cash_review_withdrawal_button2c40d'] = withdraw_cash_review_withdrawal_button2c40dProps,
        codeStates['setwithdraw_cash_review_withdrawal_button2c40d'] = setwithdraw_cash_review_withdrawal_button2c40dProps,
        codeStates['customwidget'] = customwidgetc5320,
        codeStates['setcustomwidget'] = setcustomwidgetc5320,
        codeStates['customwidgetc5320'] = customwidgetc5320Props,
        codeStates['setcustomwidgetc5320'] = setcustomwidgetc5320Props,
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


  const withdraw_cash_details_sub_groupde580Ref = useRef<any>(null);
  const handleClearSearch = () => {
    withdraw_cash_details_sub_groupde580Ref.current?.setSearchParams();
    withdraw_cash_details_sub_groupde580Ref.current?.handleSearch({});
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
        !Array.isArray(withdraw_cash_details_sub_groupde580) &&
        Object.keys(withdraw_cash_details_sub_groupde580)?.length > 0
      ) {
        setwithdraw_cash_details_sub_groupde580({})
        setwithdraw_cash_details_sub_groupde580Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [withdraw_cash_details_sub_groupde580Props?.refresh])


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
        gridColumn: '1 / 14',
        gridRow: '1 / 106',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'#ffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md rounded-xl p-2 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setcustomerportal_v1((pre:any)=>({...pre,_selectedGroup_:"withdraw_cash_details_sub_group"}))
        }}
    >
        {allowedComponent.includes("withdraw_cash_from_wallet_group")  &&<Groupwithdraw_cash_from_wallet_group  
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
        {allowedComponent.includes("withdraw_cash_amount_to_withdraw_group")  &&<Groupwithdraw_cash_amount_to_withdraw_group  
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
          {allowedControls.includes("withdraw_cash_at_anagent_text") ?<Textwithdraw_cash_at_anagent_text   /* 9ad0e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_agent_till_code_text") ?<Textwithdraw_cash_agent_till_code_text   /* 2cf97 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("withdraw_cash_agent_till_code_combobox") ?<ComboBoxwithdraw_cash_agent_till_code_combobox /* eb499 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_agent_till_code_content_text") ?<Textwithdraw_cash_agent_till_code_content_text   /* c508e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_amount_to_withdraw_text") ?<Textwithdraw_cash_amount_to_withdraw_text   /* a4a36 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "withdraw_cash_review_withdrawal_button" in ButtonGoRuleData)?ButtonGoRuleData["withdraw_cash_review_withdrawal_button"]:true) && 
          allowedControls.includes("withdraw_cash_review_withdrawal_button")  ?            <Buttonwithdraw_cash_review_withdrawal_button tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("customwidget") ?<CustomWidgetcustomwidget /* c5320 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupwithdraw_cash_details_sub_group
