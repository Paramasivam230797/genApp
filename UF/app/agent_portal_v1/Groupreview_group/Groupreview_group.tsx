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
import Textreview_name_text  from "./Textreview_name_text";
import Labelcustome_label  from "./Labelcustome_label";
import Textcustomer_name_text  from "./Textcustomer_name_text";
import Labelinitiated_by_label  from "./Labelinitiated_by_label";
import Texttrading_name_text  from "./Texttrading_name_text";
import Texttrading_name_agent_text  from "./Texttrading_name_agent_text";
import Labelamount_label  from "./Labelamount_label";
import Textcr_amount_zmw_text  from "./Textcr_amount_zmw_text";
import Textcr_amount_text  from "./Textcr_amount_text";
import Labelfee_label  from "./Labelfee_label";
import Textzmw_fee_text  from "./Textzmw_fee_text";
import Textfee_text  from "./Textfee_text";
import Labelvat_label  from "./Labelvat_label";
import Textzmw_tax_text  from "./Textzmw_tax_text";
import Textvat_text  from "./Textvat_text";
import Dividerdivider  from "./Dividerdivider";
import Labelcustomer_pays_label  from "./Labelcustomer_pays_label";
import Texttotal_amount_zmw_text  from "./Texttotal_amount_zmw_text";
import Texttotal_amount_text  from "./Texttotal_amount_text";
import Buttonedit_details_btn  from "./Buttonedit_details_btn";
import Buttonconfirm_btn  from "./Buttonconfirm_btn";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupreview_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
      "review_name_text",
      "custome_label",
      "customer_name_text",
      "initiated_by_label",
      "trading_name_text",
      "trading_name_agent_text",
      "amount_label",
      "cr_amount_zmw_text",
      "cr_amount_text",
      "fee_label",
      "zmw_fee_text",
      "fee_text",
      "vat_label",
      "zmw_tax_text",
      "vat_text",
      "divider",
      "customer_pays_label",
      "total_amount_zmw_text",
      "total_amount_text",
      "edit_details_btn",
      "confirm_btn"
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
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123adProps, setbanda_enterprise_group123adProps}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92e, setreview_tab_header7f92e}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92eProps, setreview_tab_header7f92eProps}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047, setreview_groupe9047}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047Props, setreview_groupe9047Props}= useContext(TotalContext) as TotalContextProps;
  const {review_name_texte9f94, setreview_name_texte9f94}= useContext(TotalContext) as TotalContextProps;
  const {review_name_texte9f94Props, setreview_name_texte9f94Props}= useContext(TotalContext) as TotalContextProps;
  const {custome_label5cef3, setcustome_label5cef3}= useContext(TotalContext) as TotalContextProps;
  const {custome_label5cef3Props, setcustome_label5cef3Props}= useContext(TotalContext) as TotalContextProps;
  const {customer_name_text73aa4, setcustomer_name_text73aa4}= useContext(TotalContext) as TotalContextProps;
  const {customer_name_text73aa4Props, setcustomer_name_text73aa4Props}= useContext(TotalContext) as TotalContextProps;
  const {initiated_by_label5d92b, setinitiated_by_label5d92b}= useContext(TotalContext) as TotalContextProps;
  const {initiated_by_label5d92bProps, setinitiated_by_label5d92bProps}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_text658bf, settrading_name_text658bf}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_text658bfProps, settrading_name_text658bfProps}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_agent_text521f2, settrading_name_agent_text521f2}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_agent_text521f2Props, settrading_name_agent_text521f2Props}= useContext(TotalContext) as TotalContextProps;
  const {amount_label7c085, setamount_label7c085}= useContext(TotalContext) as TotalContextProps;
  const {amount_label7c085Props, setamount_label7c085Props}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_zmw_text1490d, setcr_amount_zmw_text1490d}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_zmw_text1490dProps, setcr_amount_zmw_text1490dProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_textb63ff, setcr_amount_textb63ff}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_textb63ffProps, setcr_amount_textb63ffProps}= useContext(TotalContext) as TotalContextProps;
  const {fee_labelcc927, setfee_labelcc927}= useContext(TotalContext) as TotalContextProps;
  const {fee_labelcc927Props, setfee_labelcc927Props}= useContext(TotalContext) as TotalContextProps;
  const {zmw_fee_textbeaa2, setzmw_fee_textbeaa2}= useContext(TotalContext) as TotalContextProps;
  const {zmw_fee_textbeaa2Props, setzmw_fee_textbeaa2Props}= useContext(TotalContext) as TotalContextProps;
  const {fee_text92f17, setfee_text92f17}= useContext(TotalContext) as TotalContextProps;
  const {fee_text92f17Props, setfee_text92f17Props}= useContext(TotalContext) as TotalContextProps;
  const {vat_label7f1bf, setvat_label7f1bf}= useContext(TotalContext) as TotalContextProps;
  const {vat_label7f1bfProps, setvat_label7f1bfProps}= useContext(TotalContext) as TotalContextProps;
  const {zmw_tax_text203c0, setzmw_tax_text203c0}= useContext(TotalContext) as TotalContextProps;
  const {zmw_tax_text203c0Props, setzmw_tax_text203c0Props}= useContext(TotalContext) as TotalContextProps;
  const {vat_textde5ea, setvat_textde5ea}= useContext(TotalContext) as TotalContextProps;
  const {vat_textde5eaProps, setvat_textde5eaProps}= useContext(TotalContext) as TotalContextProps;
  const {dividerf8b9c, setdividerf8b9c}= useContext(TotalContext) as TotalContextProps;
  const {dividerf8b9cProps, setdividerf8b9cProps}= useContext(TotalContext) as TotalContextProps;
  const {customer_pays_labele5f0e, setcustomer_pays_labele5f0e}= useContext(TotalContext) as TotalContextProps;
  const {customer_pays_labele5f0eProps, setcustomer_pays_labele5f0eProps}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_zmw_text23518, settotal_amount_zmw_text23518}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_zmw_text23518Props, settotal_amount_zmw_text23518Props}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_textc2886, settotal_amount_textc2886}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_textc2886Props, settotal_amount_textc2886Props}= useContext(TotalContext) as TotalContextProps;
  const {edit_details_btn7e37b, setedit_details_btn7e37b}= useContext(TotalContext) as TotalContextProps;
  const {edit_details_btn7e37bProps, setedit_details_btn7e37bProps}= useContext(TotalContext) as TotalContextProps;
  const {confirm_btnd260a, setconfirm_btnd260a}= useContext(TotalContext) as TotalContextProps;
  const {confirm_btnd260aProps, setconfirm_btnd260aProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupReviewGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "28e73d1b0ea241b483cff2e9fc1e9047");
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
    setreview_groupe9047Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("review_name_text")){
        setreview_name_texte9f94((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(review_name_texte9f94?.isDisabled==null)
      {
        setreview_name_texte9f94((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("custome_label")){
        setcustome_label5cef3((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(custome_label5cef3?.isDisabled==null)
      {
        setcustome_label5cef3((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customer_name_text")){
        setcustomer_name_text73aa4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customer_name_text73aa4?.isDisabled==null)
      {
        setcustomer_name_text73aa4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("initiated_by_label")){
        setinitiated_by_label5d92b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(initiated_by_label5d92b?.isDisabled==null)
      {
        setinitiated_by_label5d92b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trading_name_text")){
        settrading_name_text658bf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trading_name_text658bf?.isDisabled==null)
      {
        settrading_name_text658bf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("trading_name_agent_text")){
        settrading_name_agent_text521f2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(trading_name_agent_text521f2?.isDisabled==null)
      {
        settrading_name_agent_text521f2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount_label")){
        setamount_label7c085((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount_label7c085?.isDisabled==null)
      {
        setamount_label7c085((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_amount_zmw_text")){
        setcr_amount_zmw_text1490d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_amount_zmw_text1490d?.isDisabled==null)
      {
        setcr_amount_zmw_text1490d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("cr_amount_text")){
        setcr_amount_textb63ff((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cr_amount_textb63ff?.isDisabled==null)
      {
        setcr_amount_textb63ff((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("fee_label")){
        setfee_labelcc927((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(fee_labelcc927?.isDisabled==null)
      {
        setfee_labelcc927((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("zmw_fee_text")){
        setzmw_fee_textbeaa2((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(zmw_fee_textbeaa2?.isDisabled==null)
      {
        setzmw_fee_textbeaa2((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("fee_text")){
        setfee_text92f17((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(fee_text92f17?.isDisabled==null)
      {
        setfee_text92f17((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("vat_label")){
        setvat_label7f1bf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(vat_label7f1bf?.isDisabled==null)
      {
        setvat_label7f1bf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("zmw_tax_text")){
        setzmw_tax_text203c0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(zmw_tax_text203c0?.isDisabled==null)
      {
        setzmw_tax_text203c0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("vat_text")){
        setvat_textde5ea((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(vat_textde5ea?.isDisabled==null)
      {
        setvat_textde5ea((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdividerf8b9c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dividerf8b9c?.isDisabled==null)
      {
        setdividerf8b9c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("customer_pays_label")){
        setcustomer_pays_labele5f0e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(customer_pays_labele5f0e?.isDisabled==null)
      {
        setcustomer_pays_labele5f0e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("total_amount_zmw_text")){
        settotal_amount_zmw_text23518((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(total_amount_zmw_text23518?.isDisabled==null)
      {
        settotal_amount_zmw_text23518((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("total_amount_text")){
        settotal_amount_textc2886((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(total_amount_textc2886?.isDisabled==null)
      {
        settotal_amount_textc2886((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("edit_details_btn")){
        setedit_details_btn7e37b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(edit_details_btn7e37b?.isDisabled==null)
      {
        setedit_details_btn7e37b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("confirm_btn")){
        setconfirm_btnd260a((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(confirm_btnd260a?.isDisabled==null)
      {
        setconfirm_btnd260a((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['review_name_text'] = review_name_texte9f94,
        codeStates['setreview_name_text'] = setreview_name_texte9f94,
        codeStates['review_name_texte9f94'] = review_name_texte9f94Props,
        codeStates['setreview_name_texte9f94'] = setreview_name_texte9f94Props,
        codeStates['custome_label'] = custome_label5cef3,
        codeStates['setcustome_label'] = setcustome_label5cef3,
        codeStates['custome_label5cef3'] = custome_label5cef3Props,
        codeStates['setcustome_label5cef3'] = setcustome_label5cef3Props,
        codeStates['customer_name_text'] = customer_name_text73aa4,
        codeStates['setcustomer_name_text'] = setcustomer_name_text73aa4,
        codeStates['customer_name_text73aa4'] = customer_name_text73aa4Props,
        codeStates['setcustomer_name_text73aa4'] = setcustomer_name_text73aa4Props,
        codeStates['initiated_by_label'] = initiated_by_label5d92b,
        codeStates['setinitiated_by_label'] = setinitiated_by_label5d92b,
        codeStates['initiated_by_label5d92b'] = initiated_by_label5d92bProps,
        codeStates['setinitiated_by_label5d92b'] = setinitiated_by_label5d92bProps,
        codeStates['trading_name_text'] = trading_name_text658bf,
        codeStates['settrading_name_text'] = settrading_name_text658bf,
        codeStates['trading_name_text658bf'] = trading_name_text658bfProps,
        codeStates['settrading_name_text658bf'] = settrading_name_text658bfProps,
        codeStates['trading_name_agent_text'] = trading_name_agent_text521f2,
        codeStates['settrading_name_agent_text'] = settrading_name_agent_text521f2,
        codeStates['trading_name_agent_text521f2'] = trading_name_agent_text521f2Props,
        codeStates['settrading_name_agent_text521f2'] = settrading_name_agent_text521f2Props,
        codeStates['amount_label'] = amount_label7c085,
        codeStates['setamount_label'] = setamount_label7c085,
        codeStates['amount_label7c085'] = amount_label7c085Props,
        codeStates['setamount_label7c085'] = setamount_label7c085Props,
        codeStates['cr_amount_zmw_text'] = cr_amount_zmw_text1490d,
        codeStates['setcr_amount_zmw_text'] = setcr_amount_zmw_text1490d,
        codeStates['cr_amount_zmw_text1490d'] = cr_amount_zmw_text1490dProps,
        codeStates['setcr_amount_zmw_text1490d'] = setcr_amount_zmw_text1490dProps,
        codeStates['cr_amount_text'] = cr_amount_textb63ff,
        codeStates['setcr_amount_text'] = setcr_amount_textb63ff,
        codeStates['cr_amount_textb63ff'] = cr_amount_textb63ffProps,
        codeStates['setcr_amount_textb63ff'] = setcr_amount_textb63ffProps,
        codeStates['fee_label'] = fee_labelcc927,
        codeStates['setfee_label'] = setfee_labelcc927,
        codeStates['fee_labelcc927'] = fee_labelcc927Props,
        codeStates['setfee_labelcc927'] = setfee_labelcc927Props,
        codeStates['zmw_fee_text'] = zmw_fee_textbeaa2,
        codeStates['setzmw_fee_text'] = setzmw_fee_textbeaa2,
        codeStates['zmw_fee_textbeaa2'] = zmw_fee_textbeaa2Props,
        codeStates['setzmw_fee_textbeaa2'] = setzmw_fee_textbeaa2Props,
        codeStates['fee_text'] = fee_text92f17,
        codeStates['setfee_text'] = setfee_text92f17,
        codeStates['fee_text92f17'] = fee_text92f17Props,
        codeStates['setfee_text92f17'] = setfee_text92f17Props,
        codeStates['vat_label'] = vat_label7f1bf,
        codeStates['setvat_label'] = setvat_label7f1bf,
        codeStates['vat_label7f1bf'] = vat_label7f1bfProps,
        codeStates['setvat_label7f1bf'] = setvat_label7f1bfProps,
        codeStates['zmw_tax_text'] = zmw_tax_text203c0,
        codeStates['setzmw_tax_text'] = setzmw_tax_text203c0,
        codeStates['zmw_tax_text203c0'] = zmw_tax_text203c0Props,
        codeStates['setzmw_tax_text203c0'] = setzmw_tax_text203c0Props,
        codeStates['vat_text'] = vat_textde5ea,
        codeStates['setvat_text'] = setvat_textde5ea,
        codeStates['vat_textde5ea'] = vat_textde5eaProps,
        codeStates['setvat_textde5ea'] = setvat_textde5eaProps,
        codeStates['divider'] = dividerf8b9c,
        codeStates['setdivider'] = setdividerf8b9c,
        codeStates['dividerf8b9c'] = dividerf8b9cProps,
        codeStates['setdividerf8b9c'] = setdividerf8b9cProps,
        codeStates['customer_pays_label'] = customer_pays_labele5f0e,
        codeStates['setcustomer_pays_label'] = setcustomer_pays_labele5f0e,
        codeStates['customer_pays_labele5f0e'] = customer_pays_labele5f0eProps,
        codeStates['setcustomer_pays_labele5f0e'] = setcustomer_pays_labele5f0eProps,
        codeStates['total_amount_zmw_text'] = total_amount_zmw_text23518,
        codeStates['settotal_amount_zmw_text'] = settotal_amount_zmw_text23518,
        codeStates['total_amount_zmw_text23518'] = total_amount_zmw_text23518Props,
        codeStates['settotal_amount_zmw_text23518'] = settotal_amount_zmw_text23518Props,
        codeStates['total_amount_text'] = total_amount_textc2886,
        codeStates['settotal_amount_text'] = settotal_amount_textc2886,
        codeStates['total_amount_textc2886'] = total_amount_textc2886Props,
        codeStates['settotal_amount_textc2886'] = settotal_amount_textc2886Props,
        codeStates['edit_details_btn'] = edit_details_btn7e37b,
        codeStates['setedit_details_btn'] = setedit_details_btn7e37b,
        codeStates['edit_details_btn7e37b'] = edit_details_btn7e37bProps,
        codeStates['setedit_details_btn7e37b'] = setedit_details_btn7e37bProps,
        codeStates['confirm_btn'] = confirm_btnd260a,
        codeStates['setconfirm_btn'] = setconfirm_btnd260a,
        codeStates['confirm_btnd260a'] = confirm_btnd260aProps,
        codeStates['setconfirm_btnd260a'] = setconfirm_btnd260aProps,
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
  const stateEnableDisableTriggerRef = useRef(review_groupe9047Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setreview_groupe9047Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
       setreview_name_texte9f94((pre:any)=>({...pre,isDisabled:null}));
       setcustome_label5cef3((pre:any)=>({...pre,isDisabled:null}));
       setcustomer_name_text73aa4((pre:any)=>({...pre,isDisabled:null}));
       setinitiated_by_label5d92b((pre:any)=>({...pre,isDisabled:null}));
       settrading_name_text658bf((pre:any)=>({...pre,isDisabled:null}));
       settrading_name_agent_text521f2((pre:any)=>({...pre,isDisabled:null}));
       setamount_label7c085((pre:any)=>({...pre,isDisabled:null}));
       setcr_amount_zmw_text1490d((pre:any)=>({...pre,isDisabled:null}));
       setcr_amount_textb63ff((pre:any)=>({...pre,isDisabled:null}));
       setfee_labelcc927((pre:any)=>({...pre,isDisabled:null}));
       setzmw_fee_textbeaa2((pre:any)=>({...pre,isDisabled:null}));
       setfee_text92f17((pre:any)=>({...pre,isDisabled:null}));
       setvat_label7f1bf((pre:any)=>({...pre,isDisabled:null}));
       setzmw_tax_text203c0((pre:any)=>({...pre,isDisabled:null}));
       setvat_textde5ea((pre:any)=>({...pre,isDisabled:null}));
       setdividerf8b9c((pre:any)=>({...pre,isDisabled:null}));
       setcustomer_pays_labele5f0e((pre:any)=>({...pre,isDisabled:null}));
       settotal_amount_zmw_text23518((pre:any)=>({...pre,isDisabled:null}));
       settotal_amount_textc2886((pre:any)=>({...pre,isDisabled:null}));
       setedit_details_btn7e37b((pre:any)=>({...pre,isDisabled:null}));
       setconfirm_btnd260a((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = review_groupe9047Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = review_groupe9047Props?.isDisabled === true;
      setreview_name_texte9f94((pre:any)=>({...pre,isDisabled:disabled}));
      setcustome_label5cef3((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomer_name_text73aa4((pre:any)=>({...pre,isDisabled:disabled}));
      setinitiated_by_label5d92b((pre:any)=>({...pre,isDisabled:disabled}));
      settrading_name_text658bf((pre:any)=>({...pre,isDisabled:disabled}));
      settrading_name_agent_text521f2((pre:any)=>({...pre,isDisabled:disabled}));
      setamount_label7c085((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_amount_zmw_text1490d((pre:any)=>({...pre,isDisabled:disabled}));
      setcr_amount_textb63ff((pre:any)=>({...pre,isDisabled:disabled}));
      setfee_labelcc927((pre:any)=>({...pre,isDisabled:disabled}));
      setzmw_fee_textbeaa2((pre:any)=>({...pre,isDisabled:disabled}));
      setfee_text92f17((pre:any)=>({...pre,isDisabled:disabled}));
      setvat_label7f1bf((pre:any)=>({...pre,isDisabled:disabled}));
      setzmw_tax_text203c0((pre:any)=>({...pre,isDisabled:disabled}));
      setvat_textde5ea((pre:any)=>({...pre,isDisabled:disabled}));
      setdividerf8b9c((pre:any)=>({...pre,isDisabled:disabled}));
      setcustomer_pays_labele5f0e((pre:any)=>({...pre,isDisabled:disabled}));
      settotal_amount_zmw_text23518((pre:any)=>({...pre,isDisabled:disabled}));
      settotal_amount_textc2886((pre:any)=>({...pre,isDisabled:disabled}));
      setedit_details_btn7e37b((pre:any)=>({...pre,isDisabled:disabled}));
      setconfirm_btnd260a((pre:any)=>({...pre,isDisabled:disabled}));
},[review_groupe9047Props?.isDisabled, review_groupe9047Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "28e73d1b0ea241b483cff2e9fc1e9047");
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
        codeStates['review_name_text'] = review_name_texte9f94,
        codeStates['setreview_name_text'] = setreview_name_texte9f94,
        codeStates['review_name_texte9f94'] = review_name_texte9f94Props,
        codeStates['setreview_name_texte9f94'] = setreview_name_texte9f94Props,
        codeStates['custome_label'] = custome_label5cef3,
        codeStates['setcustome_label'] = setcustome_label5cef3,
        codeStates['custome_label5cef3'] = custome_label5cef3Props,
        codeStates['setcustome_label5cef3'] = setcustome_label5cef3Props,
        codeStates['customer_name_text'] = customer_name_text73aa4,
        codeStates['setcustomer_name_text'] = setcustomer_name_text73aa4,
        codeStates['customer_name_text73aa4'] = customer_name_text73aa4Props,
        codeStates['setcustomer_name_text73aa4'] = setcustomer_name_text73aa4Props,
        codeStates['initiated_by_label'] = initiated_by_label5d92b,
        codeStates['setinitiated_by_label'] = setinitiated_by_label5d92b,
        codeStates['initiated_by_label5d92b'] = initiated_by_label5d92bProps,
        codeStates['setinitiated_by_label5d92b'] = setinitiated_by_label5d92bProps,
        codeStates['trading_name_text'] = trading_name_text658bf,
        codeStates['settrading_name_text'] = settrading_name_text658bf,
        codeStates['trading_name_text658bf'] = trading_name_text658bfProps,
        codeStates['settrading_name_text658bf'] = settrading_name_text658bfProps,
        codeStates['trading_name_agent_text'] = trading_name_agent_text521f2,
        codeStates['settrading_name_agent_text'] = settrading_name_agent_text521f2,
        codeStates['trading_name_agent_text521f2'] = trading_name_agent_text521f2Props,
        codeStates['settrading_name_agent_text521f2'] = settrading_name_agent_text521f2Props,
        codeStates['amount_label'] = amount_label7c085,
        codeStates['setamount_label'] = setamount_label7c085,
        codeStates['amount_label7c085'] = amount_label7c085Props,
        codeStates['setamount_label7c085'] = setamount_label7c085Props,
        codeStates['cr_amount_zmw_text'] = cr_amount_zmw_text1490d,
        codeStates['setcr_amount_zmw_text'] = setcr_amount_zmw_text1490d,
        codeStates['cr_amount_zmw_text1490d'] = cr_amount_zmw_text1490dProps,
        codeStates['setcr_amount_zmw_text1490d'] = setcr_amount_zmw_text1490dProps,
        codeStates['cr_amount_text'] = cr_amount_textb63ff,
        codeStates['setcr_amount_text'] = setcr_amount_textb63ff,
        codeStates['cr_amount_textb63ff'] = cr_amount_textb63ffProps,
        codeStates['setcr_amount_textb63ff'] = setcr_amount_textb63ffProps,
        codeStates['fee_label'] = fee_labelcc927,
        codeStates['setfee_label'] = setfee_labelcc927,
        codeStates['fee_labelcc927'] = fee_labelcc927Props,
        codeStates['setfee_labelcc927'] = setfee_labelcc927Props,
        codeStates['zmw_fee_text'] = zmw_fee_textbeaa2,
        codeStates['setzmw_fee_text'] = setzmw_fee_textbeaa2,
        codeStates['zmw_fee_textbeaa2'] = zmw_fee_textbeaa2Props,
        codeStates['setzmw_fee_textbeaa2'] = setzmw_fee_textbeaa2Props,
        codeStates['fee_text'] = fee_text92f17,
        codeStates['setfee_text'] = setfee_text92f17,
        codeStates['fee_text92f17'] = fee_text92f17Props,
        codeStates['setfee_text92f17'] = setfee_text92f17Props,
        codeStates['vat_label'] = vat_label7f1bf,
        codeStates['setvat_label'] = setvat_label7f1bf,
        codeStates['vat_label7f1bf'] = vat_label7f1bfProps,
        codeStates['setvat_label7f1bf'] = setvat_label7f1bfProps,
        codeStates['zmw_tax_text'] = zmw_tax_text203c0,
        codeStates['setzmw_tax_text'] = setzmw_tax_text203c0,
        codeStates['zmw_tax_text203c0'] = zmw_tax_text203c0Props,
        codeStates['setzmw_tax_text203c0'] = setzmw_tax_text203c0Props,
        codeStates['vat_text'] = vat_textde5ea,
        codeStates['setvat_text'] = setvat_textde5ea,
        codeStates['vat_textde5ea'] = vat_textde5eaProps,
        codeStates['setvat_textde5ea'] = setvat_textde5eaProps,
        codeStates['divider'] = dividerf8b9c,
        codeStates['setdivider'] = setdividerf8b9c,
        codeStates['dividerf8b9c'] = dividerf8b9cProps,
        codeStates['setdividerf8b9c'] = setdividerf8b9cProps,
        codeStates['customer_pays_label'] = customer_pays_labele5f0e,
        codeStates['setcustomer_pays_label'] = setcustomer_pays_labele5f0e,
        codeStates['customer_pays_labele5f0e'] = customer_pays_labele5f0eProps,
        codeStates['setcustomer_pays_labele5f0e'] = setcustomer_pays_labele5f0eProps,
        codeStates['total_amount_zmw_text'] = total_amount_zmw_text23518,
        codeStates['settotal_amount_zmw_text'] = settotal_amount_zmw_text23518,
        codeStates['total_amount_zmw_text23518'] = total_amount_zmw_text23518Props,
        codeStates['settotal_amount_zmw_text23518'] = settotal_amount_zmw_text23518Props,
        codeStates['total_amount_text'] = total_amount_textc2886,
        codeStates['settotal_amount_text'] = settotal_amount_textc2886,
        codeStates['total_amount_textc2886'] = total_amount_textc2886Props,
        codeStates['settotal_amount_textc2886'] = settotal_amount_textc2886Props,
        codeStates['edit_details_btn'] = edit_details_btn7e37b,
        codeStates['setedit_details_btn'] = setedit_details_btn7e37b,
        codeStates['edit_details_btn7e37b'] = edit_details_btn7e37bProps,
        codeStates['setedit_details_btn7e37b'] = setedit_details_btn7e37bProps,
        codeStates['confirm_btn'] = confirm_btnd260a,
        codeStates['setconfirm_btn'] = setconfirm_btnd260a,
        codeStates['confirm_btnd260a'] = confirm_btnd260aProps,
        codeStates['setconfirm_btnd260a'] = setconfirm_btnd260aProps,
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


  const review_groupe9047Ref = useRef<any>(null);
  const handleClearSearch = () => {
    review_groupe9047Ref.current?.setSearchParams();
    review_groupe9047Ref.current?.handleSearch({});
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
        !Array.isArray(review_groupe9047) &&
        Object.keys(review_groupe9047)?.length > 0
      ) {
        setreview_groupe9047({})
        setreview_groupe9047Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [review_groupe9047Props?.refresh])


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
        gridRow: '2 / 85',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '5px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md p-2 ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setagentportal_v1((pre:any)=>({...pre,_selectedGroup_:"review_group"}))
        }}
    >
          {allowedControls.includes("review_name_text") ?<Textreview_name_text   /* e9f94 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("custome_label")?<Labelcustome_label   /* 5cef3 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("customer_name_text") ?<Textcustomer_name_text   /* 73aa4 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("initiated_by_label")?<Labelinitiated_by_label   /* 5d92b */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trading_name_text") ?<Texttrading_name_text   /* 658bf */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("trading_name_agent_text") ?<Texttrading_name_agent_text   /* 521f2 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("amount_label")?<Labelamount_label   /* 7c085 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("cr_amount_zmw_text") ?<Textcr_amount_zmw_text   /* 1490d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("cr_amount_text") ?<Textcr_amount_text   /* b63ff */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("fee_label")?<Labelfee_label   /* cc927 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("zmw_fee_text") ?<Textzmw_fee_text   /* beaa2 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("fee_text") ?<Textfee_text   /* 92f17 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("vat_label")?<Labelvat_label   /* 7f1bf */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("zmw_tax_text") ?<Textzmw_tax_text   /* 203c0 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("vat_text") ?<Textvat_text   /* de5ea */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* f8b9c */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("customer_pays_label")?<Labelcustomer_pays_label   /* e5f0e */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("total_amount_zmw_text") ?<Texttotal_amount_zmw_text   /* 23518 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("total_amount_text") ?<Texttotal_amount_text   /* c2886 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "edit_details_btn" in ButtonGoRuleData)?ButtonGoRuleData["edit_details_btn"]:true) && 
          allowedControls.includes("edit_details_btn")  ?            <Buttonedit_details_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {        ((ruleData?.length>0 && "confirm_btn" in ButtonGoRuleData)?ButtonGoRuleData["confirm_btn"]:true) && 
          allowedControls.includes("confirm_btn")  ?            <Buttonconfirm_btn tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
    </div>
 )
}

export default Groupreview_group
