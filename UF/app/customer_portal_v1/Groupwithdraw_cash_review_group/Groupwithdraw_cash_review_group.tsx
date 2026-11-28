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
import Textwithdraw_cash_review_withdraw_cash_text  from "./Textwithdraw_cash_review_withdraw_cash_text";
import Textwithdraw_cash_review_withdraw_at_text  from "./Textwithdraw_cash_review_withdraw_at_text";
import Textwithdraw_cash_review_legal_name_value  from "./Textwithdraw_cash_review_legal_name_value";
import Textwithdraw_cash_review_till_text  from "./Textwithdraw_cash_review_till_text";
import Textwithdraw_cash_review_agent_code_value  from "./Textwithdraw_cash_review_agent_code_value";
import Textwithdraw_cash_review_location_text  from "./Textwithdraw_cash_review_location_text";
import Textwithdraw_cash_review_physical_address_value  from "./Textwithdraw_cash_review_physical_address_value";
import Textwithdraw_cash_review_town_value  from "./Textwithdraw_cash_review_town_value";
import Textwithdraw_cash_review_amount_text  from "./Textwithdraw_cash_review_amount_text";
import Textwithdraw_cash_review_amount_currency_text  from "./Textwithdraw_cash_review_amount_currency_text";
import Textwithdraw_cash_review_amount_amount_value  from "./Textwithdraw_cash_review_amount_amount_value";
import Textwithdraw_cash_review_fee_text  from "./Textwithdraw_cash_review_fee_text";
import Textwithdraw_cash_review_fee_currency_text  from "./Textwithdraw_cash_review_fee_currency_text";
import Textwithdraw_cash_review_fee_amount_value  from "./Textwithdraw_cash_review_fee_amount_value";
import Textwithdraw_cash_review_tax_text  from "./Textwithdraw_cash_review_tax_text";
import Textwithdraw_cash_review_tax_currency_text  from "./Textwithdraw_cash_review_tax_currency_text";
import Textwithdraw_cash_review_tax_amount_value  from "./Textwithdraw_cash_review_tax_amount_value";
import Dividerwithdraw_cash_review_divider  from "./Dividerwithdraw_cash_review_divider";
import Textwithdraw_cash_review_total_you_pay_text  from "./Textwithdraw_cash_review_total_you_pay_text";
import Textwithdraw_cash_review_total_currency_text  from "./Textwithdraw_cash_review_total_currency_text";
import Textwithdraw_cash_review_total_amount_value  from "./Textwithdraw_cash_review_total_amount_value";
import Buttonwithdraw_cash_review_edit_details_button  from "./Buttonwithdraw_cash_review_edit_details_button";
import Buttonwithdraw_cash_review_confirm_button  from "./Buttonwithdraw_cash_review_confirm_button";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupwithdraw_cash_review_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
      "withdraw_cash_review_withdraw_cash_text",
      "withdraw_cash_review_withdraw_at_text",
      "withdraw_cash_review_legal_name_value",
      "withdraw_cash_review_till_text",
      "withdraw_cash_review_agent_code_value",
      "withdraw_cash_review_location_text",
      "withdraw_cash_review_physical_address_value",
      "withdraw_cash_review_town_value",
      "withdraw_cash_review_amount_text",
      "withdraw_cash_review_amount_currency_text",
      "withdraw_cash_review_amount_amount_value",
      "withdraw_cash_review_fee_text",
      "withdraw_cash_review_fee_currency_text",
      "withdraw_cash_review_fee_amount_value",
      "withdraw_cash_review_tax_text",
      "withdraw_cash_review_tax_currency_text",
      "withdraw_cash_review_tax_amount_value",
      "withdraw_cash_review_divider",
      "withdraw_cash_review_total_you_pay_text",
      "withdraw_cash_review_total_currency_text",
      "withdraw_cash_review_total_amount_value",
      "withdraw_cash_review_edit_details_button",
      "withdraw_cash_review_confirm_button"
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
  const {withdraw_cash_review_withdraw_cash_textb12aa, setwithdraw_cash_review_withdraw_cash_textb12aa}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_withdraw_cash_textb12aaProps, setwithdraw_cash_review_withdraw_cash_textb12aaProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_withdraw_at_text814dd, setwithdraw_cash_review_withdraw_at_text814dd}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_withdraw_at_text814ddProps, setwithdraw_cash_review_withdraw_at_text814ddProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_legal_name_valuebcfd8, setwithdraw_cash_review_legal_name_valuebcfd8}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_legal_name_valuebcfd8Props, setwithdraw_cash_review_legal_name_valuebcfd8Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_till_text17afc, setwithdraw_cash_review_till_text17afc}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_till_text17afcProps, setwithdraw_cash_review_till_text17afcProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_agent_code_value15e3d, setwithdraw_cash_review_agent_code_value15e3d}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_agent_code_value15e3dProps, setwithdraw_cash_review_agent_code_value15e3dProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_location_text52cc0, setwithdraw_cash_review_location_text52cc0}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_location_text52cc0Props, setwithdraw_cash_review_location_text52cc0Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_physical_address_value4aa65, setwithdraw_cash_review_physical_address_value4aa65}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_physical_address_value4aa65Props, setwithdraw_cash_review_physical_address_value4aa65Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_town_value5c30c, setwithdraw_cash_review_town_value5c30c}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_town_value5c30cProps, setwithdraw_cash_review_town_value5c30cProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_text056b8, setwithdraw_cash_review_amount_text056b8}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_text056b8Props, setwithdraw_cash_review_amount_text056b8Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_currency_text6709b, setwithdraw_cash_review_amount_currency_text6709b}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_currency_text6709bProps, setwithdraw_cash_review_amount_currency_text6709bProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_amount_valuee0bc7, setwithdraw_cash_review_amount_amount_valuee0bc7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_amount_amount_valuee0bc7Props, setwithdraw_cash_review_amount_amount_valuee0bc7Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_text22e12, setwithdraw_cash_review_fee_text22e12}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_text22e12Props, setwithdraw_cash_review_fee_text22e12Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_currency_text6032f, setwithdraw_cash_review_fee_currency_text6032f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_currency_text6032fProps, setwithdraw_cash_review_fee_currency_text6032fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_amount_value9fef7, setwithdraw_cash_review_fee_amount_value9fef7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_fee_amount_value9fef7Props, setwithdraw_cash_review_fee_amount_value9fef7Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_text2e07e, setwithdraw_cash_review_tax_text2e07e}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_text2e07eProps, setwithdraw_cash_review_tax_text2e07eProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_currency_text2e507, setwithdraw_cash_review_tax_currency_text2e507}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_currency_text2e507Props, setwithdraw_cash_review_tax_currency_text2e507Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_amount_value4cab5, setwithdraw_cash_review_tax_amount_value4cab5}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tax_amount_value4cab5Props, setwithdraw_cash_review_tax_amount_value4cab5Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_dividerb956b, setwithdraw_cash_review_dividerb956b}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_dividerb956bProps, setwithdraw_cash_review_dividerb956bProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_you_pay_text90a7f, setwithdraw_cash_review_total_you_pay_text90a7f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_you_pay_text90a7fProps, setwithdraw_cash_review_total_you_pay_text90a7fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_currency_text52364, setwithdraw_cash_review_total_currency_text52364}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_currency_text52364Props, setwithdraw_cash_review_total_currency_text52364Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_amount_value06421, setwithdraw_cash_review_total_amount_value06421}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_total_amount_value06421Props, setwithdraw_cash_review_total_amount_value06421Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_edit_details_button2c2b4, setwithdraw_cash_review_edit_details_button2c2b4}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_edit_details_button2c2b4Props, setwithdraw_cash_review_edit_details_button2c2b4Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_confirm_buttoncbfd7, setwithdraw_cash_review_confirm_buttoncbfd7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_confirm_buttoncbfd7Props, setwithdraw_cash_review_confirm_buttoncbfd7Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupWithdrawCashReviewGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "457c1efa19ca4cc19bebc7dbb09a92ad");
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
    setwithdraw_cash_review_groupa92adProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_withdraw_cash_text")){
        setwithdraw_cash_review_withdraw_cash_textb12aa((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_withdraw_cash_textb12aa?.isDisabled==null)
      {
        setwithdraw_cash_review_withdraw_cash_textb12aa((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_withdraw_at_text")){
        setwithdraw_cash_review_withdraw_at_text814dd((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_withdraw_at_text814dd?.isDisabled==null)
      {
        setwithdraw_cash_review_withdraw_at_text814dd((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_legal_name_value")){
        setwithdraw_cash_review_legal_name_valuebcfd8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_legal_name_valuebcfd8?.isDisabled==null)
      {
        setwithdraw_cash_review_legal_name_valuebcfd8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_till_text")){
        setwithdraw_cash_review_till_text17afc((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_till_text17afc?.isDisabled==null)
      {
        setwithdraw_cash_review_till_text17afc((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_agent_code_value")){
        setwithdraw_cash_review_agent_code_value15e3d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_agent_code_value15e3d?.isDisabled==null)
      {
        setwithdraw_cash_review_agent_code_value15e3d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_location_text")){
        setwithdraw_cash_review_location_text52cc0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_location_text52cc0?.isDisabled==null)
      {
        setwithdraw_cash_review_location_text52cc0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_physical_address_value")){
        setwithdraw_cash_review_physical_address_value4aa65((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_physical_address_value4aa65?.isDisabled==null)
      {
        setwithdraw_cash_review_physical_address_value4aa65((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_town_value")){
        setwithdraw_cash_review_town_value5c30c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_town_value5c30c?.isDisabled==null)
      {
        setwithdraw_cash_review_town_value5c30c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_amount_text")){
        setwithdraw_cash_review_amount_text056b8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_amount_text056b8?.isDisabled==null)
      {
        setwithdraw_cash_review_amount_text056b8((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_amount_currency_text")){
        setwithdraw_cash_review_amount_currency_text6709b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_amount_currency_text6709b?.isDisabled==null)
      {
        setwithdraw_cash_review_amount_currency_text6709b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_amount_amount_value")){
        setwithdraw_cash_review_amount_amount_valuee0bc7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_amount_amount_valuee0bc7?.isDisabled==null)
      {
        setwithdraw_cash_review_amount_amount_valuee0bc7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_fee_text")){
        setwithdraw_cash_review_fee_text22e12((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_fee_text22e12?.isDisabled==null)
      {
        setwithdraw_cash_review_fee_text22e12((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_fee_currency_text")){
        setwithdraw_cash_review_fee_currency_text6032f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_fee_currency_text6032f?.isDisabled==null)
      {
        setwithdraw_cash_review_fee_currency_text6032f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_fee_amount_value")){
        setwithdraw_cash_review_fee_amount_value9fef7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_fee_amount_value9fef7?.isDisabled==null)
      {
        setwithdraw_cash_review_fee_amount_value9fef7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_tax_text")){
        setwithdraw_cash_review_tax_text2e07e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_tax_text2e07e?.isDisabled==null)
      {
        setwithdraw_cash_review_tax_text2e07e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_tax_currency_text")){
        setwithdraw_cash_review_tax_currency_text2e507((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_tax_currency_text2e507?.isDisabled==null)
      {
        setwithdraw_cash_review_tax_currency_text2e507((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_tax_amount_value")){
        setwithdraw_cash_review_tax_amount_value4cab5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_tax_amount_value4cab5?.isDisabled==null)
      {
        setwithdraw_cash_review_tax_amount_value4cab5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_divider")){
        setwithdraw_cash_review_dividerb956b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_dividerb956b?.isDisabled==null)
      {
        setwithdraw_cash_review_dividerb956b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_total_you_pay_text")){
        setwithdraw_cash_review_total_you_pay_text90a7f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_total_you_pay_text90a7f?.isDisabled==null)
      {
        setwithdraw_cash_review_total_you_pay_text90a7f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_total_currency_text")){
        setwithdraw_cash_review_total_currency_text52364((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_total_currency_text52364?.isDisabled==null)
      {
        setwithdraw_cash_review_total_currency_text52364((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_total_amount_value")){
        setwithdraw_cash_review_total_amount_value06421((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_total_amount_value06421?.isDisabled==null)
      {
        setwithdraw_cash_review_total_amount_value06421((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_edit_details_button")){
        setwithdraw_cash_review_edit_details_button2c2b4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_edit_details_button2c2b4?.isDisabled==null)
      {
        setwithdraw_cash_review_edit_details_button2c2b4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("withdraw_cash_review_confirm_button")){
        setwithdraw_cash_review_confirm_buttoncbfd7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(withdraw_cash_review_confirm_buttoncbfd7?.isDisabled==null)
      {
        setwithdraw_cash_review_confirm_buttoncbfd7((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['withdraw_cash_review_withdraw_cash_text'] = withdraw_cash_review_withdraw_cash_textb12aa,
        codeStates['setwithdraw_cash_review_withdraw_cash_text'] = setwithdraw_cash_review_withdraw_cash_textb12aa,
        codeStates['withdraw_cash_review_withdraw_cash_textb12aa'] = withdraw_cash_review_withdraw_cash_textb12aaProps,
        codeStates['setwithdraw_cash_review_withdraw_cash_textb12aa'] = setwithdraw_cash_review_withdraw_cash_textb12aaProps,
        codeStates['withdraw_cash_review_withdraw_at_text'] = withdraw_cash_review_withdraw_at_text814dd,
        codeStates['setwithdraw_cash_review_withdraw_at_text'] = setwithdraw_cash_review_withdraw_at_text814dd,
        codeStates['withdraw_cash_review_withdraw_at_text814dd'] = withdraw_cash_review_withdraw_at_text814ddProps,
        codeStates['setwithdraw_cash_review_withdraw_at_text814dd'] = setwithdraw_cash_review_withdraw_at_text814ddProps,
        codeStates['withdraw_cash_review_legal_name_value'] = withdraw_cash_review_legal_name_valuebcfd8,
        codeStates['setwithdraw_cash_review_legal_name_value'] = setwithdraw_cash_review_legal_name_valuebcfd8,
        codeStates['withdraw_cash_review_legal_name_valuebcfd8'] = withdraw_cash_review_legal_name_valuebcfd8Props,
        codeStates['setwithdraw_cash_review_legal_name_valuebcfd8'] = setwithdraw_cash_review_legal_name_valuebcfd8Props,
        codeStates['withdraw_cash_review_till_text'] = withdraw_cash_review_till_text17afc,
        codeStates['setwithdraw_cash_review_till_text'] = setwithdraw_cash_review_till_text17afc,
        codeStates['withdraw_cash_review_till_text17afc'] = withdraw_cash_review_till_text17afcProps,
        codeStates['setwithdraw_cash_review_till_text17afc'] = setwithdraw_cash_review_till_text17afcProps,
        codeStates['withdraw_cash_review_agent_code_value'] = withdraw_cash_review_agent_code_value15e3d,
        codeStates['setwithdraw_cash_review_agent_code_value'] = setwithdraw_cash_review_agent_code_value15e3d,
        codeStates['withdraw_cash_review_agent_code_value15e3d'] = withdraw_cash_review_agent_code_value15e3dProps,
        codeStates['setwithdraw_cash_review_agent_code_value15e3d'] = setwithdraw_cash_review_agent_code_value15e3dProps,
        codeStates['withdraw_cash_review_location_text'] = withdraw_cash_review_location_text52cc0,
        codeStates['setwithdraw_cash_review_location_text'] = setwithdraw_cash_review_location_text52cc0,
        codeStates['withdraw_cash_review_location_text52cc0'] = withdraw_cash_review_location_text52cc0Props,
        codeStates['setwithdraw_cash_review_location_text52cc0'] = setwithdraw_cash_review_location_text52cc0Props,
        codeStates['withdraw_cash_review_physical_address_value'] = withdraw_cash_review_physical_address_value4aa65,
        codeStates['setwithdraw_cash_review_physical_address_value'] = setwithdraw_cash_review_physical_address_value4aa65,
        codeStates['withdraw_cash_review_physical_address_value4aa65'] = withdraw_cash_review_physical_address_value4aa65Props,
        codeStates['setwithdraw_cash_review_physical_address_value4aa65'] = setwithdraw_cash_review_physical_address_value4aa65Props,
        codeStates['withdraw_cash_review_town_value'] = withdraw_cash_review_town_value5c30c,
        codeStates['setwithdraw_cash_review_town_value'] = setwithdraw_cash_review_town_value5c30c,
        codeStates['withdraw_cash_review_town_value5c30c'] = withdraw_cash_review_town_value5c30cProps,
        codeStates['setwithdraw_cash_review_town_value5c30c'] = setwithdraw_cash_review_town_value5c30cProps,
        codeStates['withdraw_cash_review_amount_text'] = withdraw_cash_review_amount_text056b8,
        codeStates['setwithdraw_cash_review_amount_text'] = setwithdraw_cash_review_amount_text056b8,
        codeStates['withdraw_cash_review_amount_text056b8'] = withdraw_cash_review_amount_text056b8Props,
        codeStates['setwithdraw_cash_review_amount_text056b8'] = setwithdraw_cash_review_amount_text056b8Props,
        codeStates['withdraw_cash_review_amount_currency_text'] = withdraw_cash_review_amount_currency_text6709b,
        codeStates['setwithdraw_cash_review_amount_currency_text'] = setwithdraw_cash_review_amount_currency_text6709b,
        codeStates['withdraw_cash_review_amount_currency_text6709b'] = withdraw_cash_review_amount_currency_text6709bProps,
        codeStates['setwithdraw_cash_review_amount_currency_text6709b'] = setwithdraw_cash_review_amount_currency_text6709bProps,
        codeStates['withdraw_cash_review_amount_amount_value'] = withdraw_cash_review_amount_amount_valuee0bc7,
        codeStates['setwithdraw_cash_review_amount_amount_value'] = setwithdraw_cash_review_amount_amount_valuee0bc7,
        codeStates['withdraw_cash_review_amount_amount_valuee0bc7'] = withdraw_cash_review_amount_amount_valuee0bc7Props,
        codeStates['setwithdraw_cash_review_amount_amount_valuee0bc7'] = setwithdraw_cash_review_amount_amount_valuee0bc7Props,
        codeStates['withdraw_cash_review_fee_text'] = withdraw_cash_review_fee_text22e12,
        codeStates['setwithdraw_cash_review_fee_text'] = setwithdraw_cash_review_fee_text22e12,
        codeStates['withdraw_cash_review_fee_text22e12'] = withdraw_cash_review_fee_text22e12Props,
        codeStates['setwithdraw_cash_review_fee_text22e12'] = setwithdraw_cash_review_fee_text22e12Props,
        codeStates['withdraw_cash_review_fee_currency_text'] = withdraw_cash_review_fee_currency_text6032f,
        codeStates['setwithdraw_cash_review_fee_currency_text'] = setwithdraw_cash_review_fee_currency_text6032f,
        codeStates['withdraw_cash_review_fee_currency_text6032f'] = withdraw_cash_review_fee_currency_text6032fProps,
        codeStates['setwithdraw_cash_review_fee_currency_text6032f'] = setwithdraw_cash_review_fee_currency_text6032fProps,
        codeStates['withdraw_cash_review_fee_amount_value'] = withdraw_cash_review_fee_amount_value9fef7,
        codeStates['setwithdraw_cash_review_fee_amount_value'] = setwithdraw_cash_review_fee_amount_value9fef7,
        codeStates['withdraw_cash_review_fee_amount_value9fef7'] = withdraw_cash_review_fee_amount_value9fef7Props,
        codeStates['setwithdraw_cash_review_fee_amount_value9fef7'] = setwithdraw_cash_review_fee_amount_value9fef7Props,
        codeStates['withdraw_cash_review_tax_text'] = withdraw_cash_review_tax_text2e07e,
        codeStates['setwithdraw_cash_review_tax_text'] = setwithdraw_cash_review_tax_text2e07e,
        codeStates['withdraw_cash_review_tax_text2e07e'] = withdraw_cash_review_tax_text2e07eProps,
        codeStates['setwithdraw_cash_review_tax_text2e07e'] = setwithdraw_cash_review_tax_text2e07eProps,
        codeStates['withdraw_cash_review_tax_currency_text'] = withdraw_cash_review_tax_currency_text2e507,
        codeStates['setwithdraw_cash_review_tax_currency_text'] = setwithdraw_cash_review_tax_currency_text2e507,
        codeStates['withdraw_cash_review_tax_currency_text2e507'] = withdraw_cash_review_tax_currency_text2e507Props,
        codeStates['setwithdraw_cash_review_tax_currency_text2e507'] = setwithdraw_cash_review_tax_currency_text2e507Props,
        codeStates['withdraw_cash_review_tax_amount_value'] = withdraw_cash_review_tax_amount_value4cab5,
        codeStates['setwithdraw_cash_review_tax_amount_value'] = setwithdraw_cash_review_tax_amount_value4cab5,
        codeStates['withdraw_cash_review_tax_amount_value4cab5'] = withdraw_cash_review_tax_amount_value4cab5Props,
        codeStates['setwithdraw_cash_review_tax_amount_value4cab5'] = setwithdraw_cash_review_tax_amount_value4cab5Props,
        codeStates['withdraw_cash_review_divider'] = withdraw_cash_review_dividerb956b,
        codeStates['setwithdraw_cash_review_divider'] = setwithdraw_cash_review_dividerb956b,
        codeStates['withdraw_cash_review_dividerb956b'] = withdraw_cash_review_dividerb956bProps,
        codeStates['setwithdraw_cash_review_dividerb956b'] = setwithdraw_cash_review_dividerb956bProps,
        codeStates['withdraw_cash_review_total_you_pay_text'] = withdraw_cash_review_total_you_pay_text90a7f,
        codeStates['setwithdraw_cash_review_total_you_pay_text'] = setwithdraw_cash_review_total_you_pay_text90a7f,
        codeStates['withdraw_cash_review_total_you_pay_text90a7f'] = withdraw_cash_review_total_you_pay_text90a7fProps,
        codeStates['setwithdraw_cash_review_total_you_pay_text90a7f'] = setwithdraw_cash_review_total_you_pay_text90a7fProps,
        codeStates['withdraw_cash_review_total_currency_text'] = withdraw_cash_review_total_currency_text52364,
        codeStates['setwithdraw_cash_review_total_currency_text'] = setwithdraw_cash_review_total_currency_text52364,
        codeStates['withdraw_cash_review_total_currency_text52364'] = withdraw_cash_review_total_currency_text52364Props,
        codeStates['setwithdraw_cash_review_total_currency_text52364'] = setwithdraw_cash_review_total_currency_text52364Props,
        codeStates['withdraw_cash_review_total_amount_value'] = withdraw_cash_review_total_amount_value06421,
        codeStates['setwithdraw_cash_review_total_amount_value'] = setwithdraw_cash_review_total_amount_value06421,
        codeStates['withdraw_cash_review_total_amount_value06421'] = withdraw_cash_review_total_amount_value06421Props,
        codeStates['setwithdraw_cash_review_total_amount_value06421'] = setwithdraw_cash_review_total_amount_value06421Props,
        codeStates['withdraw_cash_review_edit_details_button'] = withdraw_cash_review_edit_details_button2c2b4,
        codeStates['setwithdraw_cash_review_edit_details_button'] = setwithdraw_cash_review_edit_details_button2c2b4,
        codeStates['withdraw_cash_review_edit_details_button2c2b4'] = withdraw_cash_review_edit_details_button2c2b4Props,
        codeStates['setwithdraw_cash_review_edit_details_button2c2b4'] = setwithdraw_cash_review_edit_details_button2c2b4Props,
        codeStates['withdraw_cash_review_confirm_button'] = withdraw_cash_review_confirm_buttoncbfd7,
        codeStates['setwithdraw_cash_review_confirm_button'] = setwithdraw_cash_review_confirm_buttoncbfd7,
        codeStates['withdraw_cash_review_confirm_buttoncbfd7'] = withdraw_cash_review_confirm_buttoncbfd7Props,
        codeStates['setwithdraw_cash_review_confirm_buttoncbfd7'] = setwithdraw_cash_review_confirm_buttoncbfd7Props,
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
  const stateEnableDisableTriggerRef = useRef(withdraw_cash_review_groupa92adProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setwithdraw_cash_review_groupa92adProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setwithdraw_cash_review_withdraw_cash_textb12aa((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_withdraw_at_text814dd((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_legal_name_valuebcfd8((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_till_text17afc((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_agent_code_value15e3d((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_location_text52cc0((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_physical_address_value4aa65((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_town_value5c30c((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_amount_text056b8((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_amount_currency_text6709b((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_amount_amount_valuee0bc7((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_fee_text22e12((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_fee_currency_text6032f((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_fee_amount_value9fef7((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_tax_text2e07e((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_tax_currency_text2e507((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_tax_amount_value4cab5((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_dividerb956b((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_total_you_pay_text90a7f((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_total_currency_text52364((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_total_amount_value06421((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_edit_details_button2c2b4((pre:any)=>({...pre,isDisabled:null}));
       setwithdraw_cash_review_confirm_buttoncbfd7((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = withdraw_cash_review_groupa92adProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = withdraw_cash_review_groupa92adProps?.isDisabled === true;
      setwithdraw_cash_review_withdraw_cash_textb12aa((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_withdraw_at_text814dd((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_legal_name_valuebcfd8((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_till_text17afc((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_agent_code_value15e3d((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_location_text52cc0((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_physical_address_value4aa65((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_town_value5c30c((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_amount_text056b8((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_amount_currency_text6709b((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_amount_amount_valuee0bc7((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_fee_text22e12((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_fee_currency_text6032f((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_fee_amount_value9fef7((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_tax_text2e07e((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_tax_currency_text2e507((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_tax_amount_value4cab5((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_dividerb956b((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_total_you_pay_text90a7f((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_total_currency_text52364((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_total_amount_value06421((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_edit_details_button2c2b4((pre:any)=>({...pre,isDisabled:disabled}));
      setwithdraw_cash_review_confirm_buttoncbfd7((pre:any)=>({...pre,isDisabled:disabled}));
},[withdraw_cash_review_groupa92adProps?.isDisabled, withdraw_cash_review_groupa92adProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "457c1efa19ca4cc19bebc7dbb09a92ad");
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
        codeStates['withdraw_cash_review_withdraw_cash_text'] = withdraw_cash_review_withdraw_cash_textb12aa,
        codeStates['setwithdraw_cash_review_withdraw_cash_text'] = setwithdraw_cash_review_withdraw_cash_textb12aa,
        codeStates['withdraw_cash_review_withdraw_cash_textb12aa'] = withdraw_cash_review_withdraw_cash_textb12aaProps,
        codeStates['setwithdraw_cash_review_withdraw_cash_textb12aa'] = setwithdraw_cash_review_withdraw_cash_textb12aaProps,
        codeStates['withdraw_cash_review_withdraw_at_text'] = withdraw_cash_review_withdraw_at_text814dd,
        codeStates['setwithdraw_cash_review_withdraw_at_text'] = setwithdraw_cash_review_withdraw_at_text814dd,
        codeStates['withdraw_cash_review_withdraw_at_text814dd'] = withdraw_cash_review_withdraw_at_text814ddProps,
        codeStates['setwithdraw_cash_review_withdraw_at_text814dd'] = setwithdraw_cash_review_withdraw_at_text814ddProps,
        codeStates['withdraw_cash_review_legal_name_value'] = withdraw_cash_review_legal_name_valuebcfd8,
        codeStates['setwithdraw_cash_review_legal_name_value'] = setwithdraw_cash_review_legal_name_valuebcfd8,
        codeStates['withdraw_cash_review_legal_name_valuebcfd8'] = withdraw_cash_review_legal_name_valuebcfd8Props,
        codeStates['setwithdraw_cash_review_legal_name_valuebcfd8'] = setwithdraw_cash_review_legal_name_valuebcfd8Props,
        codeStates['withdraw_cash_review_till_text'] = withdraw_cash_review_till_text17afc,
        codeStates['setwithdraw_cash_review_till_text'] = setwithdraw_cash_review_till_text17afc,
        codeStates['withdraw_cash_review_till_text17afc'] = withdraw_cash_review_till_text17afcProps,
        codeStates['setwithdraw_cash_review_till_text17afc'] = setwithdraw_cash_review_till_text17afcProps,
        codeStates['withdraw_cash_review_agent_code_value'] = withdraw_cash_review_agent_code_value15e3d,
        codeStates['setwithdraw_cash_review_agent_code_value'] = setwithdraw_cash_review_agent_code_value15e3d,
        codeStates['withdraw_cash_review_agent_code_value15e3d'] = withdraw_cash_review_agent_code_value15e3dProps,
        codeStates['setwithdraw_cash_review_agent_code_value15e3d'] = setwithdraw_cash_review_agent_code_value15e3dProps,
        codeStates['withdraw_cash_review_location_text'] = withdraw_cash_review_location_text52cc0,
        codeStates['setwithdraw_cash_review_location_text'] = setwithdraw_cash_review_location_text52cc0,
        codeStates['withdraw_cash_review_location_text52cc0'] = withdraw_cash_review_location_text52cc0Props,
        codeStates['setwithdraw_cash_review_location_text52cc0'] = setwithdraw_cash_review_location_text52cc0Props,
        codeStates['withdraw_cash_review_physical_address_value'] = withdraw_cash_review_physical_address_value4aa65,
        codeStates['setwithdraw_cash_review_physical_address_value'] = setwithdraw_cash_review_physical_address_value4aa65,
        codeStates['withdraw_cash_review_physical_address_value4aa65'] = withdraw_cash_review_physical_address_value4aa65Props,
        codeStates['setwithdraw_cash_review_physical_address_value4aa65'] = setwithdraw_cash_review_physical_address_value4aa65Props,
        codeStates['withdraw_cash_review_town_value'] = withdraw_cash_review_town_value5c30c,
        codeStates['setwithdraw_cash_review_town_value'] = setwithdraw_cash_review_town_value5c30c,
        codeStates['withdraw_cash_review_town_value5c30c'] = withdraw_cash_review_town_value5c30cProps,
        codeStates['setwithdraw_cash_review_town_value5c30c'] = setwithdraw_cash_review_town_value5c30cProps,
        codeStates['withdraw_cash_review_amount_text'] = withdraw_cash_review_amount_text056b8,
        codeStates['setwithdraw_cash_review_amount_text'] = setwithdraw_cash_review_amount_text056b8,
        codeStates['withdraw_cash_review_amount_text056b8'] = withdraw_cash_review_amount_text056b8Props,
        codeStates['setwithdraw_cash_review_amount_text056b8'] = setwithdraw_cash_review_amount_text056b8Props,
        codeStates['withdraw_cash_review_amount_currency_text'] = withdraw_cash_review_amount_currency_text6709b,
        codeStates['setwithdraw_cash_review_amount_currency_text'] = setwithdraw_cash_review_amount_currency_text6709b,
        codeStates['withdraw_cash_review_amount_currency_text6709b'] = withdraw_cash_review_amount_currency_text6709bProps,
        codeStates['setwithdraw_cash_review_amount_currency_text6709b'] = setwithdraw_cash_review_amount_currency_text6709bProps,
        codeStates['withdraw_cash_review_amount_amount_value'] = withdraw_cash_review_amount_amount_valuee0bc7,
        codeStates['setwithdraw_cash_review_amount_amount_value'] = setwithdraw_cash_review_amount_amount_valuee0bc7,
        codeStates['withdraw_cash_review_amount_amount_valuee0bc7'] = withdraw_cash_review_amount_amount_valuee0bc7Props,
        codeStates['setwithdraw_cash_review_amount_amount_valuee0bc7'] = setwithdraw_cash_review_amount_amount_valuee0bc7Props,
        codeStates['withdraw_cash_review_fee_text'] = withdraw_cash_review_fee_text22e12,
        codeStates['setwithdraw_cash_review_fee_text'] = setwithdraw_cash_review_fee_text22e12,
        codeStates['withdraw_cash_review_fee_text22e12'] = withdraw_cash_review_fee_text22e12Props,
        codeStates['setwithdraw_cash_review_fee_text22e12'] = setwithdraw_cash_review_fee_text22e12Props,
        codeStates['withdraw_cash_review_fee_currency_text'] = withdraw_cash_review_fee_currency_text6032f,
        codeStates['setwithdraw_cash_review_fee_currency_text'] = setwithdraw_cash_review_fee_currency_text6032f,
        codeStates['withdraw_cash_review_fee_currency_text6032f'] = withdraw_cash_review_fee_currency_text6032fProps,
        codeStates['setwithdraw_cash_review_fee_currency_text6032f'] = setwithdraw_cash_review_fee_currency_text6032fProps,
        codeStates['withdraw_cash_review_fee_amount_value'] = withdraw_cash_review_fee_amount_value9fef7,
        codeStates['setwithdraw_cash_review_fee_amount_value'] = setwithdraw_cash_review_fee_amount_value9fef7,
        codeStates['withdraw_cash_review_fee_amount_value9fef7'] = withdraw_cash_review_fee_amount_value9fef7Props,
        codeStates['setwithdraw_cash_review_fee_amount_value9fef7'] = setwithdraw_cash_review_fee_amount_value9fef7Props,
        codeStates['withdraw_cash_review_tax_text'] = withdraw_cash_review_tax_text2e07e,
        codeStates['setwithdraw_cash_review_tax_text'] = setwithdraw_cash_review_tax_text2e07e,
        codeStates['withdraw_cash_review_tax_text2e07e'] = withdraw_cash_review_tax_text2e07eProps,
        codeStates['setwithdraw_cash_review_tax_text2e07e'] = setwithdraw_cash_review_tax_text2e07eProps,
        codeStates['withdraw_cash_review_tax_currency_text'] = withdraw_cash_review_tax_currency_text2e507,
        codeStates['setwithdraw_cash_review_tax_currency_text'] = setwithdraw_cash_review_tax_currency_text2e507,
        codeStates['withdraw_cash_review_tax_currency_text2e507'] = withdraw_cash_review_tax_currency_text2e507Props,
        codeStates['setwithdraw_cash_review_tax_currency_text2e507'] = setwithdraw_cash_review_tax_currency_text2e507Props,
        codeStates['withdraw_cash_review_tax_amount_value'] = withdraw_cash_review_tax_amount_value4cab5,
        codeStates['setwithdraw_cash_review_tax_amount_value'] = setwithdraw_cash_review_tax_amount_value4cab5,
        codeStates['withdraw_cash_review_tax_amount_value4cab5'] = withdraw_cash_review_tax_amount_value4cab5Props,
        codeStates['setwithdraw_cash_review_tax_amount_value4cab5'] = setwithdraw_cash_review_tax_amount_value4cab5Props,
        codeStates['withdraw_cash_review_divider'] = withdraw_cash_review_dividerb956b,
        codeStates['setwithdraw_cash_review_divider'] = setwithdraw_cash_review_dividerb956b,
        codeStates['withdraw_cash_review_dividerb956b'] = withdraw_cash_review_dividerb956bProps,
        codeStates['setwithdraw_cash_review_dividerb956b'] = setwithdraw_cash_review_dividerb956bProps,
        codeStates['withdraw_cash_review_total_you_pay_text'] = withdraw_cash_review_total_you_pay_text90a7f,
        codeStates['setwithdraw_cash_review_total_you_pay_text'] = setwithdraw_cash_review_total_you_pay_text90a7f,
        codeStates['withdraw_cash_review_total_you_pay_text90a7f'] = withdraw_cash_review_total_you_pay_text90a7fProps,
        codeStates['setwithdraw_cash_review_total_you_pay_text90a7f'] = setwithdraw_cash_review_total_you_pay_text90a7fProps,
        codeStates['withdraw_cash_review_total_currency_text'] = withdraw_cash_review_total_currency_text52364,
        codeStates['setwithdraw_cash_review_total_currency_text'] = setwithdraw_cash_review_total_currency_text52364,
        codeStates['withdraw_cash_review_total_currency_text52364'] = withdraw_cash_review_total_currency_text52364Props,
        codeStates['setwithdraw_cash_review_total_currency_text52364'] = setwithdraw_cash_review_total_currency_text52364Props,
        codeStates['withdraw_cash_review_total_amount_value'] = withdraw_cash_review_total_amount_value06421,
        codeStates['setwithdraw_cash_review_total_amount_value'] = setwithdraw_cash_review_total_amount_value06421,
        codeStates['withdraw_cash_review_total_amount_value06421'] = withdraw_cash_review_total_amount_value06421Props,
        codeStates['setwithdraw_cash_review_total_amount_value06421'] = setwithdraw_cash_review_total_amount_value06421Props,
        codeStates['withdraw_cash_review_edit_details_button'] = withdraw_cash_review_edit_details_button2c2b4,
        codeStates['setwithdraw_cash_review_edit_details_button'] = setwithdraw_cash_review_edit_details_button2c2b4,
        codeStates['withdraw_cash_review_edit_details_button2c2b4'] = withdraw_cash_review_edit_details_button2c2b4Props,
        codeStates['setwithdraw_cash_review_edit_details_button2c2b4'] = setwithdraw_cash_review_edit_details_button2c2b4Props,
        codeStates['withdraw_cash_review_confirm_button'] = withdraw_cash_review_confirm_buttoncbfd7,
        codeStates['setwithdraw_cash_review_confirm_button'] = setwithdraw_cash_review_confirm_buttoncbfd7,
        codeStates['withdraw_cash_review_confirm_buttoncbfd7'] = withdraw_cash_review_confirm_buttoncbfd7Props,
        codeStates['setwithdraw_cash_review_confirm_buttoncbfd7'] = setwithdraw_cash_review_confirm_buttoncbfd7Props,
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


  const withdraw_cash_review_groupa92adRef = useRef<any>(null);
  const handleClearSearch = () => {
    withdraw_cash_review_groupa92adRef.current?.setSearchParams();
    withdraw_cash_review_groupa92adRef.current?.handleSearch({});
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
        !Array.isArray(withdraw_cash_review_groupa92ad) &&
        Object.keys(withdraw_cash_review_groupa92ad)?.length > 0
      ) {
        setwithdraw_cash_review_groupa92ad({})
        setwithdraw_cash_review_groupa92adProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [withdraw_cash_review_groupa92adProps?.refresh])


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
        gridColumn: '1 / 13',
        gridRow: '1 / 87',
      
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
      className={`flex flex-col overflow-auto rounded-md rounded-xl ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setcustomerportal_v1((pre:any)=>({...pre,_selectedGroup_:"withdraw_cash_review_group"}))
        }}
    >
          {allowedControls.includes("withdraw_cash_review_withdraw_cash_text") ?<Textwithdraw_cash_review_withdraw_cash_text   /* b12aa */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_withdraw_at_text") ?<Textwithdraw_cash_review_withdraw_at_text   /* 814dd */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_legal_name_value") ?<Textwithdraw_cash_review_legal_name_value   /* bcfd8 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_till_text") ?<Textwithdraw_cash_review_till_text   /* 17afc */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_agent_code_value") ?<Textwithdraw_cash_review_agent_code_value   /* 15e3d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_location_text") ?<Textwithdraw_cash_review_location_text   /* 52cc0 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_physical_address_value") ?<Textwithdraw_cash_review_physical_address_value   /* 4aa65 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_town_value") ?<Textwithdraw_cash_review_town_value   /* 5c30c */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_amount_text") ?<Textwithdraw_cash_review_amount_text   /* 056b8 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_amount_currency_text") ?<Textwithdraw_cash_review_amount_currency_text   /* 6709b */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_amount_amount_value") ?<Textwithdraw_cash_review_amount_amount_value   /* e0bc7 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_fee_text") ?<Textwithdraw_cash_review_fee_text   /* 22e12 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_fee_currency_text") ?<Textwithdraw_cash_review_fee_currency_text   /* 6032f */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_fee_amount_value") ?<Textwithdraw_cash_review_fee_amount_value   /* 9fef7 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_tax_text") ?<Textwithdraw_cash_review_tax_text   /* 2e07e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_tax_currency_text") ?<Textwithdraw_cash_review_tax_currency_text   /* 2e507 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_tax_amount_value") ?<Textwithdraw_cash_review_tax_amount_value   /* 4cab5 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("withdraw_cash_review_divider") ?<Dividerwithdraw_cash_review_divider   /* b956b */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_total_you_pay_text") ?<Textwithdraw_cash_review_total_you_pay_text   /* 90a7f */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_total_currency_text") ?<Textwithdraw_cash_review_total_currency_text   /* 52364 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("withdraw_cash_review_total_amount_value") ?<Textwithdraw_cash_review_total_amount_value   /* 06421 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "withdraw_cash_review_edit_details_button" in ButtonGoRuleData)?ButtonGoRuleData["withdraw_cash_review_edit_details_button"]:true) && 
          allowedControls.includes("withdraw_cash_review_edit_details_button")  ?            <Buttonwithdraw_cash_review_edit_details_button tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "withdraw_cash_review_confirm_button" in ButtonGoRuleData)?ButtonGoRuleData["withdraw_cash_review_confirm_button"]:true) && 
          allowedControls.includes("withdraw_cash_review_confirm_button")  ?            <Buttonwithdraw_cash_review_confirm_button tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupwithdraw_cash_review_group
