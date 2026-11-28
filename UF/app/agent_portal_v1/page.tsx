'use client'
import React,{ useContext,useEffect,useState,useRef } from "react";
import { AxiosService } from '@/app/components/axiosService';
import { te_refreshDto,api_paginationDto } from '@/app/interfaces/interfaces';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { TotalContext, TotalContextProps } from "../globalContext";
import decodeToken from "../components/decodeToken";
import { useRouter } from 'next/navigation';
import { useTheme } from '@/hooks/useTheme';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode } from "@/types/global";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import clsx from "clsx";
import dynamic from 'next/dynamic';
import { useGlobal } from '@/context/GlobalContext'
import { logout } from "@/app/components/utils";  
import { getPublicEnv } from "@/app/components/public-env";

const Groupover_all_agent_group = dynamic(() => import("./Groupover_all_agent_group/Groupover_all_agent_group"), { ssr: false });

export default function PageAgentPortalV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Agent Operator": {
    "blockedGroups": []
  },
  "Agent Owner": {
    "blockedGroups": []
  },
  "BO Auditor": {
    "blockedGroups": []
  },
  "BO Head": {
    "blockedGroups": []
  },
  "BO Manager": {
    "blockedGroups": []
  },
  "BO Officer": {
    "blockedGroups": []
  },
  "BO Operator": {
    "blockedGroups": []
  },
  "Corporate Operator": {
    "blockedGroups": []
  },
  "Corporate Owner": {
    "blockedGroups": []
  },
  "Customer": {
    "blockedGroups": []
  },
  "Merchant Operator": {
    "blockedGroups": []
  },
  "Merchant Owner": {
    "blockedGroups": []
  }
};
  let code : string = "";
  const routes : AppRouterInstance = useRouter();
  const toast : Function = useInfoMsg();
  const [primaryTableData, setPrimaryTableData] = useState<PrimaryTableData>({primaryKey:"",value:"",compName:""});
  const [checkToAdd, setCheckToAdd] = useState<Record<string, any>>({});
  const allRuleData:any={
  "over_all_agent_group": {},
  "cash_in_tab_group": {},
  "home_tab_header": {},
  "agent_home_header_group": {
    "agent_dashboard_text": {
      "show": false
    },
    "home_title_text": {
      "show": false
    },
    "current_date_text": {
      "show": false
    }
  },
  "agent_home_group": {},
  "group": {
    "available_balance_text": {
      "show": false
    },
    "till_value_bind_text": {
      "show": false
    },
    "available_balance_currency_value": {
      "show": false
    },
    "available_balance_amount_value": {
      "show": false
    },
    "send_text": {
      "show": false
    },
    "with_dralwel_text": {
      "show": false
    },
    "transfer_text": {
      "show": false
    },
    "start_send_currency_value": {
      "show": false
    },
    "end_send_amount_value": {
      "show": false
    },
    "withdrawal_currency_value": {
      "show": false
    },
    "withdrawal_amount_value": {
      "show": false
    },
    "up_to_transfer_text": {
      "show": false
    }
  },
  "cash_in_group": {
    "withdraw_icon": {
      "show": false
    },
    "withdraw_cash_text": {
      "show": false
    },
    "at_an_agent_near_you_text": {
      "show": false
    }
  },
  "cash_out_group": {
    "send_icon": {
      "show": false
    },
    "send_money_text": {
      "show": false
    },
    "to_another_wallet_text": {
      "show": false
    }
  },
  "all_transaction_group": {
    "all_transaction_icon": {
      "show": false
    },
    "all_transaction_text": {
      "show": false
    },
    "lookup_and_journeys_text": {
      "show": false
    }
  },
  "authorizations_group": {
    "approval_icon": {
      "show": false
    },
    "approval_requests_text": {
      "show": false
    },
    "waiting_text": {
      "show": false
    }
  },
  "combo_group": {
    "date_range_text": {
      "show": false
    },
    "transaction_type_text": {
      "show": false
    },
    "status_text": {
      "show": false
    },
    "date_range_combobox": {
      "show": false
    },
    "transaction_type_combobox": {
      "show": false
    },
    "status_combobox": {
      "show": false
    },
    "reset_filters_button": {
      "show": false
    }
  },
  "card_group": {},
  "total_group": {
    "total_text": {
      "show": false
    },
    "total_count_value": {
      "show": false
    },
    "total_currency_text": {
      "show": false
    },
    "total_amount_value": {
      "show": false
    }
  },
  "successful_group": {
    "successful_text": {
      "show": false
    },
    "successful_count_value": {
      "show": false
    },
    "successful_currency_text": {
      "show": false
    },
    "successful_amount_value": {
      "show": false
    }
  },
  "failed_group": {
    "failed_text": {
      "show": false
    },
    "failed_count_value": {
      "show": false
    },
    "failed_currency_text": {
      "show": false
    },
    "failed_amont_value": {
      "show": false
    }
  },
  "pending_group": {
    "pending_text": {
      "show": false
    },
    "pending_count_value": {
      "show": false
    },
    "pending_currency_text": {
      "show": false
    },
    "pending_amount_value": {
      "show": false
    }
  },
  "returned_group": {
    "returned_text": {
      "show": false
    },
    "returned_count_value": {
      "show": false
    },
    "returned_currency_text": {
      "show": false
    },
    "returned_amount_value": {
      "show": false
    }
  },
  "bar_chart_group": {
    "bar_chart_label": {
      "show": false
    },
    "transaction_barchart": {
      "show": false
    }
  },
  "piea_chart_group": {
    "status_mix_label": {
      "show": false
    },
    "piechart": {
      "show": false
    }
  },
  "recent_transactions_group": {
    "recent_transactions_label": {
      "show": false
    },
    "recent_transactions_view_all_button": {
      "show": false
    }
  },
  "recent_tran_value_group": {
    "tran_cr_amount_text": {
      "show": false
    },
    "tran_category_text": {
      "show": false
    },
    "tran_created_date_text": {
      "show": false
    },
    "tran_id_text": {
      "show": false
    },
    "tran_process_status_text": {
      "show": false
    }
  },
  "cash_in_tab": {},
  "agent_cash_in_header_group": {
    "cash_in_text": {
      "show": false
    },
    "cash_in_title_text": {
      "show": false
    }
  },
  "cash_in_sub_group": {},
  "cash_in_details_tab_group": {},
  "cash_in_details_tab_header": {},
  "details_group": {
    "cust_customwidget": {
      "show": false
    }
  },
  "details_sub_group": {
    "cash_in_cust_text": {
      "show": false
    },
    "customer_number_dropdown": {
      "show": false
    },
    "check_cust_id_text": {
      "show": false
    },
    "cash_recevide_from_cus_text": {
      "show": false
    },
    "cash_recevied_text": {
      "show": false
    },
    "review_cash_in": {
      "show": false
    },
    "customwidget": {
      "show": false
    }
  },
  "banda_enterprise_group": {
    "legal_name_text": {
      "show": false
    },
    "banda_enterprise2_text": {
      "show": false
    },
    "trading_name_text": {
      "show": false
    },
    "agent_float_name_text": {
      "show": false
    },
    "available_balance1_amount_value": {
      "show": false
    }
  },
  "review_tab_header": {},
  "review_group": {
    "review_name_text": {
      "show": false
    },
    "custome_label": {
      "show": false
    },
    "customer_name_text": {
      "show": false
    },
    "initiated_by_label": {
      "show": false
    },
    "trading_name_text": {
      "show": false
    },
    "trading_name_agent_text": {
      "show": false
    },
    "amount_label": {
      "show": false
    },
    "cr_amount_zmw_text": {
      "show": false
    },
    "cr_amount_text": {
      "show": false
    },
    "fee_label": {
      "show": false
    },
    "zmw_fee_text": {
      "show": false
    },
    "fee_text": {
      "show": false
    },
    "vat_label": {
      "show": false
    },
    "zmw_tax_text": {
      "show": false
    },
    "vat_text": {
      "show": false
    },
    "divider": {
      "show": false
    },
    "customer_pays_label": {
      "show": false
    },
    "total_amount_zmw_text": {
      "show": false
    },
    "total_amount_text": {
      "show": false
    },
    "edit_details_btn": {
      "show": false
    },
    "confirm_btn": {
      "show": false
    }
  },
  "pin_header": {},
  "pin_group": {},
  "pin_value_group": {
    "pn_to_submit_header_text": {
      "show": false
    },
    "cash_in_zmw_text": {
      "show": false
    },
    "cash_in_value_bind_text": {
      "show": false
    },
    "agent_pin_textinput": {
      "show": false
    },
    "back_button": {
      "show": false
    },
    "confrim_payment_button": {
      "show": false
    }
  },
  "processing_tab_header": {},
  "processing_group": {
    "text": {
      "show": false
    },
    "process_value_text": {
      "show": false
    }
  },
  "transactions": {},
  "view_all_group": {
    "transaction_lookup_text": {
      "show": false
    },
    "transaction_lookup_content_text": {
      "show": false
    }
  },
  "transction_lookup_tab_group": {},
  "view_all": {},
  "list_group": {
    "reference": {
      "show": false
    },
    "dateandtime": {
      "show": false
    },
    "type": {
      "show": false
    },
    "sender": {
      "show": false
    },
    "beneficiary": {
      "show": false
    },
    "amount": {
      "show": false
    },
    "process_status": {
      "show": false
    }
  },
  "success_tab": {},
  "success_list_group": {
    "success_reference": {
      "show": false
    },
    "success_dateandtime": {
      "show": false
    },
    "success_type": {
      "show": false
    },
    "success_sender": {
      "show": false
    },
    "success_beneficiary": {
      "show": false
    },
    "success_amount": {
      "show": false
    },
    "success_process_status": {
      "show": false
    }
  },
  "failure_tab": {},
  "failure_list_group": {
    "failure_reference": {
      "show": false
    },
    "failure__dateandtime": {
      "show": false
    },
    "failure_type": {
      "show": false
    },
    "failure_sender": {
      "show": false
    },
    "failure_beneficiary": {
      "show": false
    },
    "failure_amount": {
      "show": false
    },
    "failure_process_status": {
      "show": false
    }
  },
  "return_tab": {},
  "return_list_group": {
    "return_reference": {
      "show": false
    },
    "return_dateandtime": {
      "show": false
    },
    "return_type": {
      "show": false
    },
    "return_sender": {
      "show": false
    },
    "return_beneficiary": {
      "show": false
    },
    "return_amount": {
      "show": false
    },
    "return_process_status": {
      "show": false
    }
  }
}
  const { token } = useGlobal();
  const decodedTokenObj: DecodedToken = decodeToken(token);
  const screenName:string = "agent portal";
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refetch, setRefetch} = useContext(TotalContext) as TotalContextProps;
  const { encAppFalg,setEncAppFalg}= useContext(TotalContext) as TotalContextProps;
  const {lockedData, setLockedData} = useContext(TotalContext) as TotalContextProps;
  const [tableData, setTableData] = useState<any[]>([]);  
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const {agentportal_v1, setagentportal_v1} = useContext(TotalContext) as TotalContextProps;
  const {agentportal_v1Props, setagentportal_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkover_all_agent_group,setCheckover_all_agent_group,]=useState<boolean>(false);
  const [checkagent_home_header_group,setCheckagent_home_header_group,]=useState<boolean>(false);
  const [checkagent_home_group,setCheckagent_home_group,]=useState<boolean>(false);
  const [checkgroup,setCheckgroup,]=useState<boolean>(false);
  const [checkcash_in_group,setCheckcash_in_group,]=useState<boolean>(false);
  const [checkcash_out_group,setCheckcash_out_group,]=useState<boolean>(false);
  const [checkall_transaction_group,setCheckall_transaction_group,]=useState<boolean>(false);
  const [checkauthorizations_group,setCheckauthorizations_group,]=useState<boolean>(false);
  const [checkcombo_group,setCheckcombo_group,]=useState<boolean>(false);
  const [checkcard_group,setCheckcard_group,]=useState<boolean>(false);
  const [checktotal_group,setChecktotal_group,]=useState<boolean>(false);
  const [checksuccessful_group,setChecksuccessful_group,]=useState<boolean>(false);
  const [checkfailed_group,setCheckfailed_group,]=useState<boolean>(false);
  const [checkpending_group,setCheckpending_group,]=useState<boolean>(false);
  const [checkreturned_group,setCheckreturned_group,]=useState<boolean>(false);
  const [checkbar_chart_group,setCheckbar_chart_group,]=useState<boolean>(false);
  const [checkpiea_chart_group,setCheckpiea_chart_group,]=useState<boolean>(false);
  const [checkrecent_transactions_group,setCheckrecent_transactions_group,]=useState<boolean>(false);
  const [checkrecent_tran_value_group,setCheckrecent_tran_value_group,]=useState<boolean>(false);
  const [checkagent_cash_in_header_group,setCheckagent_cash_in_header_group,]=useState<boolean>(false);
  const [checkcash_in_sub_group,setCheckcash_in_sub_group,]=useState<boolean>(false);
  const [checkdetails_group,setCheckdetails_group,]=useState<boolean>(false);
  const [checkdetails_sub_group,setCheckdetails_sub_group,]=useState<boolean>(false);
  const [checkbanda_enterprise_group,setCheckbanda_enterprise_group,]=useState<boolean>(false);
  const [checkreview_group,setCheckreview_group,]=useState<boolean>(false);
  const [checkpin_group,setCheckpin_group,]=useState<boolean>(false);
  const [checkpin_value_group,setCheckpin_value_group,]=useState<boolean>(false);
  const [checkprocessing_group,setCheckprocessing_group,]=useState<boolean>(false);
  const [checkview_all_group,setCheckview_all_group,]=useState<boolean>(false);
  const [checklist_group,setChecklist_group,]=useState<boolean>(false);
  const [checksuccess_list_group,setChecksuccess_list_group,]=useState<boolean>(false);
  const [checkfailure_list_group,setCheckfailure_list_group,]=useState<boolean>(false);
  const [checkreturn_list_group,setCheckreturn_list_group,]=useState<boolean>(false);
  const {over_all_agent_groupd5815, setover_all_agent_groupd5815} = useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253e, setagent_home_header_group4253e} = useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21, setagent_home_group9fa21} = useContext(TotalContext) as TotalContextProps;
  const {group333bb, setgroup333bb} = useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4, setcash_in_group0c9f4} = useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cd, setcash_out_group794cd} = useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126, setall_transaction_groupf1126} = useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9, setauthorizations_groupebbd9} = useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49, setcombo_groupfbe49} = useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5, setcard_groupd8ab5} = useContext(TotalContext) as TotalContextProps;
  const {total_group865ac, settotal_group865ac} = useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4a, setsuccessful_group6db4a} = useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486, setfailed_groupad486} = useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3, setpending_group712e3} = useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcf, setreturned_groupdcfcf} = useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10, setbar_chart_group43f10} = useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9e, setpiea_chart_groupb5c9e} = useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36, setrecent_transactions_groupf5c36} = useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fb, setrecent_tran_value_group8d7fb} = useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047a, setagent_cash_in_header_group0047a} = useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6, setcash_in_sub_group517b6} = useContext(TotalContext) as TotalContextProps;
  const {details_group2ccae, setdetails_group2ccae} = useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92, setdetails_sub_group1cc92} = useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad} = useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047, setreview_groupe9047} = useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3, setpin_group6b7b3} = useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179, setpin_value_groupa4179} = useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32d, setprocessing_groupcf32d} = useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440, setview_all_group49440} = useContext(TotalContext) as TotalContextProps;
  const {list_group0a42e, setlist_group0a42e} = useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8b, setsuccess_list_groupc4f8b} = useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531a, setfailure_list_group9531a} = useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3, setreturn_list_group8f2a3} = useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeeb, setcash_in_tab_groupdbeeb} = useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2, setcash_in_details_tab_group830e2} = useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7, settransction_lookup_tab_group50ba7} = useContext(TotalContext) as TotalContextProps;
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
  const [controlData, setControlData] = useState<any>({});
  const [groupData, setGroupData] = useState<any>({});
  const encryptionFlagPage: boolean = false|| encAppFalg.flag;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encAppFalg.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encAppFalg.method;
  let encryptionFlagPageData : EncryptionFlagPageData ={
    "flag":encryptionFlagPage,
    "dpd":encryptionDpd,
    "method":encryptionMethod
  }
  const [paginationDetails, setpaginationDetails] = useState<Record<string, any>>({});
  const [paginationData,setPaginationData]=useState<PaginationData>({count:10,page:1})
    const prevRefreshRef = useRef<any>({
      availablebalanceamount_v1:false,
      cardtotalquery_v1:false,
      cardsuccessquery_v1:false,
      cardfailedquery_v1:false,
      cardpendingquery_v1:false,
      cardreturnedquery_v1:false,
      cptransactionbarchartquery_v1:false,
      recenttransactionsquery_v1:false,
      loginnamequery_v1:false,
      custmobilenocomboquery_v1:false,
      custdetailgroupquery_v1:false,
      currentdatetimequery_v1:false,
      cashinagentnamebindquery_v1:false,
      daterangecomboquery_v1:false,
      transactiontypecomboquery_v1:false,
      processstatuscomboquery_v1:false,
      fromwalletcustquery_v1:false,
      viewalltranquery_v1:false,
      cptransactionpiechart_v1:false,
      cashfromcustbindfunction_v1:false,
    });
    async function availablebalanceamount_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let availablebalanceamount_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          availablebalanceamount_v1Body["dpdKey"] = encryptionDpd;
          availablebalanceamount_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          availablebalanceamount_v1Body['filterData'] = filterData;
        }
        const availablebalanceamount_v1Data:any=await AxiosService.post("/te/eventEmitter",availablebalanceamount_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=availablebalanceamount_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(availablebalanceamount_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_availablebalanceamount_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_availablebalanceamount_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (availablebalanceamount_v1Data?.data?.dataset) {
           setdfd_availablebalanceamount_v1Props(
              Array.isArray(availablebalanceamount_v1Data?.data?.dataset?.data)
                 ? availablebalanceamount_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_availablebalanceamount_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.availablebalanceamount_v1) {
      availablebalanceamount_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.availablebalanceamount_v1= true
  },[refetch?.availablebalanceamount_v1])
    async function cardtotalquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cardtotalquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cardtotalquery_v1Body["dpdKey"] = encryptionDpd;
          cardtotalquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cardtotalquery_v1Body['filterData'] = filterData;
        }
        const cardtotalquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cardtotalquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cardtotalquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cardtotalquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardtotalquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cardtotalquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cardtotalquery_v1Data?.data?.dataset) {
           setdfd_cardtotalquery_v1Props(
              Array.isArray(cardtotalquery_v1Data?.data?.dataset?.data)
                 ? cardtotalquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardtotalquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cardtotalquery_v1) {
      cardtotalquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cardtotalquery_v1= true
  },[refetch?.cardtotalquery_v1])
    async function cardsuccessquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cardsuccessquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cardsuccessquery_v1Body["dpdKey"] = encryptionDpd;
          cardsuccessquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cardsuccessquery_v1Body['filterData'] = filterData;
        }
        const cardsuccessquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cardsuccessquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cardsuccessquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cardsuccessquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardsuccessquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cardsuccessquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cardsuccessquery_v1Data?.data?.dataset) {
           setdfd_cardsuccessquery_v1Props(
              Array.isArray(cardsuccessquery_v1Data?.data?.dataset?.data)
                 ? cardsuccessquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardsuccessquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cardsuccessquery_v1) {
      cardsuccessquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cardsuccessquery_v1= true
  },[refetch?.cardsuccessquery_v1])
    async function cardfailedquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cardfailedquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cardfailedquery_v1Body["dpdKey"] = encryptionDpd;
          cardfailedquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cardfailedquery_v1Body['filterData'] = filterData;
        }
        const cardfailedquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cardfailedquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cardfailedquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cardfailedquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardfailedquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cardfailedquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cardfailedquery_v1Data?.data?.dataset) {
           setdfd_cardfailedquery_v1Props(
              Array.isArray(cardfailedquery_v1Data?.data?.dataset?.data)
                 ? cardfailedquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardfailedquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cardfailedquery_v1) {
      cardfailedquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cardfailedquery_v1= true
  },[refetch?.cardfailedquery_v1])
    async function cardpendingquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cardpendingquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cardpendingquery_v1Body["dpdKey"] = encryptionDpd;
          cardpendingquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cardpendingquery_v1Body['filterData'] = filterData;
        }
        const cardpendingquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cardpendingquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cardpendingquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cardpendingquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardpendingquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cardpendingquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cardpendingquery_v1Data?.data?.dataset) {
           setdfd_cardpendingquery_v1Props(
              Array.isArray(cardpendingquery_v1Data?.data?.dataset?.data)
                 ? cardpendingquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardpendingquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cardpendingquery_v1) {
      cardpendingquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cardpendingquery_v1= true
  },[refetch?.cardpendingquery_v1])
    async function cardreturnedquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cardreturnedquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cardreturnedquery_v1Body["dpdKey"] = encryptionDpd;
          cardreturnedquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cardreturnedquery_v1Body['filterData'] = filterData;
        }
        const cardreturnedquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cardreturnedquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cardreturnedquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cardreturnedquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardreturnedquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cardreturnedquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cardreturnedquery_v1Data?.data?.dataset) {
           setdfd_cardreturnedquery_v1Props(
              Array.isArray(cardreturnedquery_v1Data?.data?.dataset?.data)
                 ? cardreturnedquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cardreturnedquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cardreturnedquery_v1) {
      cardreturnedquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cardreturnedquery_v1= true
  },[refetch?.cardreturnedquery_v1])
    async function cptransactionbarchartquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cptransactionbarchartquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cptransactionbarchartquery_v1Body["dpdKey"] = encryptionDpd;
          cptransactionbarchartquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cptransactionbarchartquery_v1Body['filterData'] = filterData;
        }
        const cptransactionbarchartquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cptransactionbarchartquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cptransactionbarchartquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cptransactionbarchartquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cptransactionbarchartquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cptransactionbarchartquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cptransactionbarchartquery_v1Data?.data?.dataset) {
           setdfd_cptransactionbarchartquery_v1Props(
              Array.isArray(cptransactionbarchartquery_v1Data?.data?.dataset?.data)
                 ? cptransactionbarchartquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cptransactionbarchartquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cptransactionbarchartquery_v1) {
      cptransactionbarchartquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cptransactionbarchartquery_v1= true
  },[refetch?.cptransactionbarchartquery_v1])
    async function recenttransactionsquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let recenttransactionsquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          recenttransactionsquery_v1Body["dpdKey"] = encryptionDpd;
          recenttransactionsquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          recenttransactionsquery_v1Body['filterData'] = filterData;
        }
        const recenttransactionsquery_v1Data:any=await AxiosService.post("/te/eventEmitter",recenttransactionsquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=recenttransactionsquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(recenttransactionsquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_recenttransactionsquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_recenttransactionsquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (recenttransactionsquery_v1Data?.data?.dataset) {
           setdfd_recenttransactionsquery_v1Props(
              Array.isArray(recenttransactionsquery_v1Data?.data?.dataset?.data)
                 ? recenttransactionsquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_recenttransactionsquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.recenttransactionsquery_v1) {
      recenttransactionsquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.recenttransactionsquery_v1= true
  },[refetch?.recenttransactionsquery_v1])
    async function loginnamequery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let loginnamequery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:loginNameQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          loginnamequery_v1Body["dpdKey"] = encryptionDpd;
          loginnamequery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:loginNameQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          loginnamequery_v1Body['filterData'] = filterData;
        }
        const loginnamequery_v1Data:any=await AxiosService.post("/te/eventEmitter",loginnamequery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=loginnamequery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(loginnamequery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_loginnamequery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_loginnamequery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (loginnamequery_v1Data?.data?.dataset) {
           setdfd_loginnamequery_v1Props(
              Array.isArray(loginnamequery_v1Data?.data?.dataset?.data)
                 ? loginnamequery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_loginnamequery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.loginnamequery_v1) {
      loginnamequery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.loginnamequery_v1= true
  },[refetch?.loginnamequery_v1])
    async function custmobilenocomboquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let custmobilenocomboquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custMobileNoComboQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          custmobilenocomboquery_v1Body["dpdKey"] = encryptionDpd;
          custmobilenocomboquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custMobileNoComboQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          custmobilenocomboquery_v1Body['filterData'] = filterData;
        }
        const custmobilenocomboquery_v1Data:any=await AxiosService.post("/te/eventEmitter",custmobilenocomboquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=custmobilenocomboquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(custmobilenocomboquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_custmobilenocomboquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_custmobilenocomboquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (custmobilenocomboquery_v1Data?.data?.dataset) {
           setdfd_custmobilenocomboquery_v1Props(
              Array.isArray(custmobilenocomboquery_v1Data?.data?.dataset?.data)
                 ? custmobilenocomboquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_custmobilenocomboquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.custmobilenocomboquery_v1) {
      custmobilenocomboquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.custmobilenocomboquery_v1= true
  },[refetch?.custmobilenocomboquery_v1])
    async function custdetailgroupquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let custdetailgroupquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custDetailGroupQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          custdetailgroupquery_v1Body["dpdKey"] = encryptionDpd;
          custdetailgroupquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custDetailGroupQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          custdetailgroupquery_v1Body['filterData'] = filterData;
        }
        const custdetailgroupquery_v1Data:any=await AxiosService.post("/te/eventEmitter",custdetailgroupquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=custdetailgroupquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(custdetailgroupquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_custdetailgroupquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_custdetailgroupquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (custdetailgroupquery_v1Data?.data?.dataset) {
           setdfd_custdetailgroupquery_v1Props(
              Array.isArray(custdetailgroupquery_v1Data?.data?.dataset?.data)
                 ? custdetailgroupquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_custdetailgroupquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.custdetailgroupquery_v1) {
      custdetailgroupquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.custdetailgroupquery_v1= true
  },[refetch?.custdetailgroupquery_v1])
    async function currentdatetimequery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let currentdatetimequery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:currentDateTimeQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          currentdatetimequery_v1Body["dpdKey"] = encryptionDpd;
          currentdatetimequery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:currentDateTimeQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          currentdatetimequery_v1Body['filterData'] = filterData;
        }
        const currentdatetimequery_v1Data:any=await AxiosService.post("/te/eventEmitter",currentdatetimequery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=currentdatetimequery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(currentdatetimequery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_currentdatetimequery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_currentdatetimequery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (currentdatetimequery_v1Data?.data?.dataset) {
           setdfd_currentdatetimequery_v1Props(
              Array.isArray(currentdatetimequery_v1Data?.data?.dataset?.data)
                 ? currentdatetimequery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_currentdatetimequery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.currentdatetimequery_v1) {
      currentdatetimequery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.currentdatetimequery_v1= true
  },[refetch?.currentdatetimequery_v1])
    async function cashinagentnamebindquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cashinagentnamebindquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cashinagentnamebindquery_v1Body["dpdKey"] = encryptionDpd;
          cashinagentnamebindquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cashinagentnamebindquery_v1Body['filterData'] = filterData;
        }
        const cashinagentnamebindquery_v1Data:any=await AxiosService.post("/te/eventEmitter",cashinagentnamebindquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cashinagentnamebindquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cashinagentnamebindquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cashinagentnamebindquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cashinagentnamebindquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cashinagentnamebindquery_v1Data?.data?.dataset) {
           setdfd_cashinagentnamebindquery_v1Props(
              Array.isArray(cashinagentnamebindquery_v1Data?.data?.dataset?.data)
                 ? cashinagentnamebindquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cashinagentnamebindquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cashinagentnamebindquery_v1) {
      cashinagentnamebindquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cashinagentnamebindquery_v1= true
  },[refetch?.cashinagentnamebindquery_v1])
    async function daterangecomboquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let daterangecomboquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:dateRangeComboQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          daterangecomboquery_v1Body["dpdKey"] = encryptionDpd;
          daterangecomboquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:dateRangeComboQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          daterangecomboquery_v1Body['filterData'] = filterData;
        }
        const daterangecomboquery_v1Data:any=await AxiosService.post("/te/eventEmitter",daterangecomboquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=daterangecomboquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(daterangecomboquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_daterangecomboquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_daterangecomboquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (daterangecomboquery_v1Data?.data?.dataset) {
           setdfd_daterangecomboquery_v1Props(
              Array.isArray(daterangecomboquery_v1Data?.data?.dataset?.data)
                 ? daterangecomboquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_daterangecomboquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.daterangecomboquery_v1) {
      daterangecomboquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.daterangecomboquery_v1= true
  },[refetch?.daterangecomboquery_v1])
    async function transactiontypecomboquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let transactiontypecomboquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          transactiontypecomboquery_v1Body["dpdKey"] = encryptionDpd;
          transactiontypecomboquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          transactiontypecomboquery_v1Body['filterData'] = filterData;
        }
        const transactiontypecomboquery_v1Data:any=await AxiosService.post("/te/eventEmitter",transactiontypecomboquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=transactiontypecomboquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(transactiontypecomboquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_transactiontypecomboquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_transactiontypecomboquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (transactiontypecomboquery_v1Data?.data?.dataset) {
           setdfd_transactiontypecomboquery_v1Props(
              Array.isArray(transactiontypecomboquery_v1Data?.data?.dataset?.data)
                 ? transactiontypecomboquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_transactiontypecomboquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.transactiontypecomboquery_v1) {
      transactiontypecomboquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.transactiontypecomboquery_v1= true
  },[refetch?.transactiontypecomboquery_v1])
    async function processstatuscomboquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let processstatuscomboquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:processStatusComboQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          processstatuscomboquery_v1Body["dpdKey"] = encryptionDpd;
          processstatuscomboquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:processStatusComboQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          processstatuscomboquery_v1Body['filterData'] = filterData;
        }
        const processstatuscomboquery_v1Data:any=await AxiosService.post("/te/eventEmitter",processstatuscomboquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=processstatuscomboquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(processstatuscomboquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_processstatuscomboquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_processstatuscomboquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (processstatuscomboquery_v1Data?.data?.dataset) {
           setdfd_processstatuscomboquery_v1Props(
              Array.isArray(processstatuscomboquery_v1Data?.data?.dataset?.data)
                 ? processstatuscomboquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_processstatuscomboquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.processstatuscomboquery_v1) {
      processstatuscomboquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.processstatuscomboquery_v1= true
  },[refetch?.processstatuscomboquery_v1])
    async function fromwalletcustquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let fromwalletcustquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          fromwalletcustquery_v1Body["dpdKey"] = encryptionDpd;
          fromwalletcustquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          fromwalletcustquery_v1Body['filterData'] = filterData;
        }
        const fromwalletcustquery_v1Data:any=await AxiosService.post("/te/eventEmitter",fromwalletcustquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=fromwalletcustquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(fromwalletcustquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_fromwalletcustquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_fromwalletcustquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (fromwalletcustquery_v1Data?.data?.dataset) {
           setdfd_fromwalletcustquery_v1Props(
              Array.isArray(fromwalletcustquery_v1Data?.data?.dataset?.data)
                 ? fromwalletcustquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_fromwalletcustquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.fromwalletcustquery_v1) {
      fromwalletcustquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.fromwalletcustquery_v1= true
  },[refetch?.fromwalletcustquery_v1])
    async function viewalltranquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let viewalltranquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          viewalltranquery_v1Body["dpdKey"] = encryptionDpd;
          viewalltranquery_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          viewalltranquery_v1Body['filterData'] = filterData;
        }
        const viewalltranquery_v1Data:any=await AxiosService.post("/te/eventEmitter",viewalltranquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=viewalltranquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(viewalltranquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_viewalltranquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_viewalltranquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (viewalltranquery_v1Data?.data?.dataset) {
           setdfd_viewalltranquery_v1Props(
              Array.isArray(viewalltranquery_v1Data?.data?.dataset?.data)
                 ? viewalltranquery_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_viewalltranquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.viewalltranquery_v1) {
      viewalltranquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.viewalltranquery_v1= true
  },[refetch?.viewalltranquery_v1])
    async function cptransactionpiechart_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cptransactionpiechart_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cptransactionpiechart_v1Body["dpdKey"] = encryptionDpd;
          cptransactionpiechart_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cptransactionpiechart_v1Body['filterData'] = filterData;
        }
        const cptransactionpiechart_v1Data:any=await AxiosService.post("/te/eventEmitter",cptransactionpiechart_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cptransactionpiechart_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cptransactionpiechart_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cptransactionpiechart_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cptransactionpiechart_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cptransactionpiechart_v1Data?.data?.dataset) {
           setdfd_cptransactionpiechart_v1Props(
              Array.isArray(cptransactionpiechart_v1Data?.data?.dataset?.data)
                 ? cptransactionpiechart_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cptransactionpiechart_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cptransactionpiechart_v1) {
      cptransactionpiechart_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cptransactionpiechart_v1= true
  },[refetch?.cptransactionpiechart_v1])
    async function cashfromcustbindfunction_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let cashfromcustbindfunction_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashFromcustBindFunction:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          cashfromcustbindfunction_v1Body["dpdKey"] = encryptionDpd;
          cashfromcustbindfunction_v1Body["method"] = encryptionMethod;
        }
        if(agentportal_v1Props.length > 0){
          for(let i=0;i< agentportal_v1Props.length;i++){
            if(agentportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashFromcustBindFunction:AFVK:v1"){
              // delete agentportal_v1Props[i].DFDkey;
              let temp=structuredClone(agentportal_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          cashfromcustbindfunction_v1Body['filterData'] = filterData;
        }
        const cashfromcustbindfunction_v1Data:any=await AxiosService.post("/te/eventEmitter",cashfromcustbindfunction_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=cashfromcustbindfunction_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(cashfromcustbindfunction_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cashfromcustbindfunction_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_cashfromcustbindfunction_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (cashfromcustbindfunction_v1Data?.data?.dataset) {
           setdfd_cashfromcustbindfunction_v1Props(
              Array.isArray(cashfromcustbindfunction_v1Data?.data?.dataset?.data)
                 ? cashfromcustbindfunction_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_cashfromcustbindfunction_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.cashfromcustbindfunction_v1) {
      cashfromcustbindfunction_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.cashfromcustbindfunction_v1= true
  },[refetch?.cashfromcustbindfunction_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    setagentportal_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1"
        }
      : { key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1" }
    const encryptionFlagPageData: EncryptionFlagPageData = {
      flag: encryptionFlagPage,
      dpd: encryptionDpd,
      method: encryptionMethod
    }
    // fetchBatchData, introspect and myAccount-for-client don't depend on one
    // another's results — only programmain_v1DFD (below) needs the pagination
    // value that comes out of fetchBatchData. Run all three concurrently
    // instead of one after another. Each call is caught locally so one
    // failure doesn't swallow the other two responses (Promise.all rejects
    // on the first rejection otherwise).
    const [data, myAccountRes]: [any, any] = await Promise.all([
      fetchBatchData(
        'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1',
        [user],
        'pageAgentPortalV1',
        token,
        encryptionFlagPageData
      ),
      token
        ? AxiosService.get("/UF/myAccount-for-client", {
            headers: { Authorization: `Bearer ${token}` },
            params: introspectParams
          }).catch((err: any) => ({ __error: err }))
        : Promise.resolve(null)
    ])
    const orchestrationData: any = data.pageData
    setGroupData(data.groupData || {});
    setControlData(data.controlData || {});
    const security:string = orchestrationData?.security;
    const allowedGroup: AllowedGroupNode[] = orchestrationData?.allowedGroup||[];
    code = orchestrationData?.code;
    const pagination:any = orchestrationData?.action?.pagination;
    setpaginationDetails({
      page: +orchestrationData?.action?.pagination?.page || 0,
      pageSize: +orchestrationData?.action?.pagination?.count || 0
    })
    if("artfactPFRule" in orchestrationData && orchestrationData?.artfactPFRule?.nodes?.length>0){
      await handleArtfactRule(orchestrationData?.artfactPFRule,{...decodedTokenObj},allRuleData)  
    }
    if (token) {
      const basePath = getPublicEnv('NEXT_PUBLIC_BASE_PATH');
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1`)
      if (!res.ok) {
        logout(token)
        return
      }
      //routes.refresh()

      try {
        if (myAccountRes?.__error) throw myAccountRes.__error;
        if( user != "" && user != null){
          setAccessProfile([user]);
        }
        try{
    await availablebalanceamount_v1DFD(pagination)
    await cardtotalquery_v1DFD(pagination)
    await cardsuccessquery_v1DFD(pagination)
    await cardfailedquery_v1DFD(pagination)
    await cardpendingquery_v1DFD(pagination)
    await cardreturnedquery_v1DFD(pagination)
    await cptransactionbarchartquery_v1DFD(pagination)
    await recenttransactionsquery_v1DFD(pagination)
    await loginnamequery_v1DFD(pagination)
    await custmobilenocomboquery_v1DFD(pagination)
    await custdetailgroupquery_v1DFD(pagination)
    await currentdatetimequery_v1DFD(pagination)
    await cashinagentnamebindquery_v1DFD(pagination)
    await daterangecomboquery_v1DFD(pagination)
    await transactiontypecomboquery_v1DFD(pagination)
    await processstatuscomboquery_v1DFD(pagination)
    await fromwalletcustquery_v1DFD(pagination)
    await viewalltranquery_v1DFD(pagination)
    await cptransactionpiechart_v1DFD(pagination)
    await cashfromcustbindfunction_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'over_all_agent_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckover_all_agent_group(true)
            }
            if(nodes?.groupName == 'agent_home_header_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckagent_home_header_group(true)
            }
            if(nodes?.groupName == 'agent_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckagent_home_group(true)
            }
            if(nodes?.groupName == 'group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckgroup(true)
            }
            if(nodes?.groupName == 'cash_in_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcash_in_group(true)
            }
            if(nodes?.groupName == 'cash_out_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcash_out_group(true)
            }
            if(nodes?.groupName == 'all_transaction_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckall_transaction_group(true)
            }
            if(nodes?.groupName == 'authorizations_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckauthorizations_group(true)
            }
            if(nodes?.groupName == 'combo_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcombo_group(true)
            }
            if(nodes?.groupName == 'card_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcard_group(true)
            }
            if(nodes?.groupName == 'total_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktotal_group(true)
            }
            if(nodes?.groupName == 'successful_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecksuccessful_group(true)
            }
            if(nodes?.groupName == 'failed_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfailed_group(true)
            }
            if(nodes?.groupName == 'pending_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckpending_group(true)
            }
            if(nodes?.groupName == 'returned_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckreturned_group(true)
            }
            if(nodes?.groupName == 'bar_chart_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckbar_chart_group(true)
            }
            if(nodes?.groupName == 'piea_chart_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckpiea_chart_group(true)
            }
            if(nodes?.groupName == 'recent_transactions_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckrecent_transactions_group(true)
            }
            if(nodes?.groupName == 'recent_tran_value_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckrecent_tran_value_group(true)
            }
            if(nodes?.groupName == 'agent_cash_in_header_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckagent_cash_in_header_group(true)
            }
            if(nodes?.groupName == 'cash_in_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcash_in_sub_group(true)
            }
            if(nodes?.groupName == 'details_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdetails_group(true)
            }
            if(nodes?.groupName == 'details_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdetails_sub_group(true)
            }
            if(nodes?.groupName == 'banda_enterprise_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckbanda_enterprise_group(true)
            }
            if(nodes?.groupName == 'review_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckreview_group(true)
            }
            if(nodes?.groupName == 'pin_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckpin_group(true)
            }
            if(nodes?.groupName == 'pin_value_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckpin_value_group(true)
            }
            if(nodes?.groupName == 'processing_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckprocessing_group(true)
            }
            if(nodes?.groupName == 'view_all_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckview_all_group(true)
            }
            if(nodes?.groupName == 'list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecklist_group(true)
            }
            if(nodes?.groupName == 'success_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecksuccess_list_group(true)
            }
            if(nodes?.groupName == 'failure_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfailure_list_group(true)
            }
            if(nodes?.groupName == 'return_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckreturn_list_group(true)
            }
          })
          }
           }catch(err:any)
          {
            if( typeof err =='string')
              toast(err, 'danger');
            else
              toast(err?.response?.data?.message, 'danger');
          }
        /////////
        //Code Execution
        if (code !="" ) {
          let codeStates: Record<string, any> = {}
          codeStates['over_all_agent_group'] = over_all_agent_groupd5815;
          codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815;
          codeStates['agent_home_header_group'] = agent_home_header_group4253e;
          codeStates['setagent_home_header_group'] = setagent_home_header_group4253e;
          codeStates['agent_home_group'] = agent_home_group9fa21;
          codeStates['setagent_home_group'] = setagent_home_group9fa21;
          codeStates['group'] = group333bb;
          codeStates['setgroup'] = setgroup333bb;
          codeStates['cash_in_group'] = cash_in_group0c9f4;
          codeStates['setcash_in_group'] = setcash_in_group0c9f4;
          codeStates['cash_out_group'] = cash_out_group794cd;
          codeStates['setcash_out_group'] = setcash_out_group794cd;
          codeStates['all_transaction_group'] = all_transaction_groupf1126;
          codeStates['setall_transaction_group'] = setall_transaction_groupf1126;
          codeStates['authorizations_group'] = authorizations_groupebbd9;
          codeStates['setauthorizations_group'] = setauthorizations_groupebbd9;
          codeStates['combo_group'] = combo_groupfbe49;
          codeStates['setcombo_group'] = setcombo_groupfbe49;
          codeStates['card_group'] = card_groupd8ab5;
          codeStates['setcard_group'] = setcard_groupd8ab5;
          codeStates['total_group'] = total_group865ac;
          codeStates['settotal_group'] = settotal_group865ac;
          codeStates['successful_group'] = successful_group6db4a;
          codeStates['setsuccessful_group'] = setsuccessful_group6db4a;
          codeStates['failed_group'] = failed_groupad486;
          codeStates['setfailed_group'] = setfailed_groupad486;
          codeStates['pending_group'] = pending_group712e3;
          codeStates['setpending_group'] = setpending_group712e3;
          codeStates['returned_group'] = returned_groupdcfcf;
          codeStates['setreturned_group'] = setreturned_groupdcfcf;
          codeStates['bar_chart_group'] = bar_chart_group43f10;
          codeStates['setbar_chart_group'] = setbar_chart_group43f10;
          codeStates['piea_chart_group'] = piea_chart_groupb5c9e;
          codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e;
          codeStates['recent_transactions_group'] = recent_transactions_groupf5c36;
          codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36;
          codeStates['recent_tran_value_group'] = recent_tran_value_group8d7fb;
          codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb;
          codeStates['agent_cash_in_header_group'] = agent_cash_in_header_group0047a;
          codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a;
          codeStates['cash_in_sub_group'] = cash_in_sub_group517b6;
          codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6;
          codeStates['details_group'] = details_group2ccae;
          codeStates['setdetails_group'] = setdetails_group2ccae;
          codeStates['details_sub_group'] = details_sub_group1cc92;
          codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92;
          codeStates['banda_enterprise_group'] = banda_enterprise_group123ad;
          codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad;
          codeStates['review_group'] = review_groupe9047;
          codeStates['setreview_group'] = setreview_groupe9047;
          codeStates['pin_group'] = pin_group6b7b3;
          codeStates['setpin_group'] = setpin_group6b7b3;
          codeStates['pin_value_group'] = pin_value_groupa4179;
          codeStates['setpin_value_group'] = setpin_value_groupa4179;
          codeStates['processing_group'] = processing_groupcf32d;
          codeStates['setprocessing_group'] = setprocessing_groupcf32d;
          codeStates['view_all_group'] = view_all_group49440;
          codeStates['setview_all_group'] = setview_all_group49440;
          codeStates['list_group'] = list_group0a42e;
          codeStates['setlist_group'] = setlist_group0a42e;
          codeStates['success_list_group'] = success_list_groupc4f8b;
          codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b;
          codeStates['failure_list_group'] = failure_list_group9531a;
          codeStates['setfailure_list_group'] = setfailure_list_group9531a;
          codeStates['return_list_group'] = return_list_group8f2a3;
          codeStates['setreturn_list_group'] = setreturn_list_group8f2a3;
          const { codeExecution } = await import("../utils/codeExecution");
          codeExecution(code,codeStates);
        }   
        setInitialLoad(true);        
      } catch (err: any) {
        toast(err?.message, 'danger');
      }
    
    }else{
      toast('token not found','danger');
    }    
  }
  const handleClick = (): void => {
    routes.push("/");
  }
  const handleOnload = (): void => {
  }

  useEffect(() => {    
    setMemoryVariables((prev: Record<string, string>) => ({
      ...prev,
      screenName: screenName,    
    }))
    securityCheck().finally(() => onReady?.());
    handleOnload();
    setagentportal_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(agentportal_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
cash_in_tab_group:cash_in_tab_groupdbeeb.cash_in_tab_group,cash_in_details_tab_group:cash_in_details_tab_group830e2.cash_in_details_tab_group,transction_lookup_tab_group:transction_lookup_tab_group50ba7.transction_lookup_tab_group,      }
      handleArtfactRule(agentportal_v1?._artfactPFRule_,data,allRuleData)
    }
  },[cash_in_tab_groupdbeeb.cash_in_tab_group,cash_in_details_tab_group830e2.cash_in_details_tab_group,transction_lookup_tab_group50ba7.transction_lookup_tab_group,])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setagentportal_v1((pre:any)=>({...pre,_selectedGroup_:""}))
      }
    };
      document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>

     <div className={clsx("",
        "w-full",
        isDark ? 'text-white' : 'text-black',
        isProcessing && "pointer-events-none select-none"
      )}

      ref={parentRef}
     style={{
        gridColumn: '',
        gridRow: '',
        gridAutoRows: '4px',
        columnGap: '0px',
        rowGap: '0px',
        display: "grid",
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: '',
        height: '',
        overflow: '',
        backgroundColor:bgStyle,
        backgroundImage:'',
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: '',
        color: textStyle,
       // minHeight: '100vh',
        ...(isHighContrast && {
          fontWeight: '500',
          borderWidth: '2px'
      })
      }}>
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="flex items-center gap-3 rounded-xl bg-neutral-900/80 px-6 py-4 text-sm text-white shadow-lg backdrop-blur">
            {/* Spinner */}
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

            {/* Text */}
            <span className="font-medium tracking-wide">
              Processing, please wait…
            </span>
          </div>
        </div>
      )}
        {checkover_all_agent_group && initialLoad &&<Groupover_all_agent_group
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          tableData={tableData}
          setTableData={setTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          controlData={controlData} 
          groupData={groupData}        />}
        
      </div> 
    </>
  )
}
    