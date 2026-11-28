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

const Groupover_all_group = dynamic(() => import("./Groupover_all_group/Groupover_all_group"), { ssr: false });

export default function PageCustomerPortalV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Agent Operator": {
    "blockedGroups": [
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
      "withdraw_cash_amount_to_withdraw_group"
    ]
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
  "over_all_group": {},
  "tab_group": {},
  "home_tab_header": {},
  "welcome_header_group": {
    "welcome_text": {
      "show": false
    },
    "welcome_user_name_text": {
      "show": false
    },
    "welcome_content_text": {
      "show": false
    },
    "welcome_date_text": {
      "show": false
    }
  },
  "cust_home_group": {},
  "available_balance_group": {
    "available_balance_text": {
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
    "start_send_amount_value": {
      "show": false
    },
    "of_text": {
      "show": false
    },
    "end_send_currency_value": {
      "show": false
    },
    "end_send_amount_value": {
      "show": false
    },
    "up_to_withdrawal_text": {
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
    },
    "transfer_currency_value": {
      "show": false
    },
    "transfer_amount_value": {
      "show": false
    }
  },
  "withdraw_cash_home_group": {
    "withdraw_home_icon": {
      "show": false
    },
    "withdraw_cash_home_text": {
      "show": false
    },
    "at_an_agent_near_you_home_text": {
      "show": false
    }
  },
  "send_money_home_group": {
    "send_home_icon": {
      "show": false
    },
    "send_money_home_text": {
      "show": false
    },
    "to_another_wallet_home_text": {
      "show": false
    }
  },
  "approval_requests_home_group": {
    "approval_home_icon": {
      "show": false
    },
    "approval_requests_home_text": {
      "show": false
    },
    "waiting_home_text": {
      "show": false
    }
  },
  "all_transaction_home_group": {
    "all_transaction_home_icon": {
      "show": false
    },
    "all_transaction_home_text": {
      "show": false
    },
    "lookup_and_journeys_home_text": {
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
  "pie_chart_group": {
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
  "dynamic_recent_group": {
    "recent_tran_text": {
      "show": false
    },
    "recent_tran_amount_text": {
      "show": false
    },
    "recent_tran_process_status_text": {
      "show": false
    },
    "recent_tran_id_text": {
      "show": false
    },
    "recent_tran_date_text": {
      "show": false
    }
  },
  "withdraw_cash_tab_header": {},
  "withdraw_cash_group": {
    "withdraw_cash_text": {
      "show": false
    },
    "withdraw_cash_content_text": {
      "show": false
    }
  },
  "withdraw_cash_sub_group": {},
  "withdraw_cash_tab_group": {},
  "withdraw_cash_detail_tabs_header": {},
  "details_group": {
    "cust_customwidget": {
      "show": false
    }
  },
  "withdraw_cash_details_sub_group": {
    "withdraw_cash_at_anagent_text": {
      "show": false
    },
    "withdraw_cash_agent_till_code_text": {
      "show": false
    },
    "withdraw_cash_agent_till_code_combobox": {
      "show": false
    },
    "withdraw_cash_agent_till_code_content_text": {
      "show": false
    },
    "withdraw_cash_amount_to_withdraw_text": {
      "show": false
    },
    "withdraw_cash_review_withdrawal_button": {
      "show": false
    },
    "customwidget": {
      "show": false
    }
  },
  "withdraw_cash_from_wallet_group": {
    "withdraw_cash_from_wallet_text": {
      "show": false
    },
    "withdraw_cash_from_wallet_name_value": {
      "show": false
    },
    "withdraw_cash_from_wallet_moblie_value": {
      "show": false
    },
    "withdraw_cash_from_wallet_balance_text": {
      "show": false
    },
    "withdraw_cash_from_wallet_currency_text": {
      "show": false
    },
    "withdraw_cash_from_wallet_amount_value": {
      "show": false
    }
  },
  "withdraw_cash_amount_to_withdraw_group": {
    "withdraw_cash_amount_to_withdraw_amount_value": {
      "show": false
    },
    "withdraw_cash_amount_to_withdraw_currency_text": {
      "show": false
    }
  },
  "withdraw_cash_review_tab_header": {},
  "withdraw_cash_review_group": {
    "withdraw_cash_review_withdraw_cash_text": {
      "show": false
    },
    "withdraw_cash_review_withdraw_at_text": {
      "show": false
    },
    "withdraw_cash_review_legal_name_value": {
      "show": false
    },
    "withdraw_cash_review_till_text": {
      "show": false
    },
    "withdraw_cash_review_agent_code_value": {
      "show": false
    },
    "withdraw_cash_review_location_text": {
      "show": false
    },
    "withdraw_cash_review_physical_address_value": {
      "show": false
    },
    "withdraw_cash_review_town_value": {
      "show": false
    },
    "withdraw_cash_review_amount_text": {
      "show": false
    },
    "withdraw_cash_review_amount_currency_text": {
      "show": false
    },
    "withdraw_cash_review_amount_amount_value": {
      "show": false
    },
    "withdraw_cash_review_fee_text": {
      "show": false
    },
    "withdraw_cash_review_fee_currency_text": {
      "show": false
    },
    "withdraw_cash_review_fee_amount_value": {
      "show": false
    },
    "withdraw_cash_review_tax_text": {
      "show": false
    },
    "withdraw_cash_review_tax_currency_text": {
      "show": false
    },
    "withdraw_cash_review_tax_amount_value": {
      "show": false
    },
    "withdraw_cash_review_divider": {
      "show": false
    },
    "withdraw_cash_review_total_you_pay_text": {
      "show": false
    },
    "withdraw_cash_review_total_currency_text": {
      "show": false
    },
    "withdraw_cash_review_total_amount_value": {
      "show": false
    },
    "withdraw_cash_review_edit_details_button": {
      "show": false
    },
    "withdraw_cash_review_confirm_button": {
      "show": false
    }
  },
  "withdraw_cash_pin_tab_header": {},
  "withdraw_cash_pin_group": {},
  "withdraw_cash_pin_sub_group": {
    "withdraw_cash_pin_enter_text": {
      "show": false
    },
    "withdraw_cash_pin_currency_text": {
      "show": false
    },
    "withdraw_cash_pin_amount_text": {
      "show": false
    },
    "withdraw_cash_your_pin_currency_text": {
      "show": false
    },
    "withdraw_cash_pin_digits_text": {
      "show": false
    },
    "withdraw_cash_pin_back_button": {
      "show": false
    },
    "withdraw_cash_pin_confirm_payment_button": {
      "show": false
    }
  },
  "transactions_tab_header": {},
  "transactions_header_group": {
    "transaction_look_up_text": {
      "show": false
    },
    "transaction_look_up_content_text": {
      "show": false
    }
  },
  "transaction_sub_group": {},
  "transaction_tab_group": {},
  "transaction_view_all_tab_header": {},
  "transaction_view_all_list_group": {
    "view_all_reference": {
      "show": false
    },
    "view_all_date_and_time": {
      "show": false
    },
    "view_all_type": {
      "show": false
    },
    "view_all_sender": {
      "show": false
    },
    "view_all_beneficiary": {
      "show": false
    },
    "view_all_amount": {
      "show": false
    },
    "view_all_process_status": {
      "show": false
    }
  },
  "transaction_success_tab_header": {},
  "transaction_success_list_group": {
    "success_reference": {
      "show": false
    },
    "success_date_and_time": {
      "show": false
    },
    "success_all_type": {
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
  "transaction_failure_tab_header": {},
  "transaction_failure_list_group": {
    "failure_reference": {
      "show": false
    },
    "failure_date_and_time": {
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
  "transaction_return_tab_header": {},
  "transaction_return_list_group": {
    "return_reference": {
      "show": false
    },
    "return_date_and_time": {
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
  const screenName:string = "customer portal";
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refetch, setRefetch} = useContext(TotalContext) as TotalContextProps;
  const { encAppFalg,setEncAppFalg}= useContext(TotalContext) as TotalContextProps;
  const {lockedData, setLockedData} = useContext(TotalContext) as TotalContextProps;
  const [tableData, setTableData] = useState<any[]>([]);  
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const {customerportal_v1, setcustomerportal_v1} = useContext(TotalContext) as TotalContextProps;
  const {customerportal_v1Props, setcustomerportal_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkover_all_group,setCheckover_all_group,]=useState<boolean>(false);
  const [checkwelcome_header_group,setCheckwelcome_header_group,]=useState<boolean>(false);
  const [checkcust_home_group,setCheckcust_home_group,]=useState<boolean>(false);
  const [checkavailable_balance_group,setCheckavailable_balance_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_home_group,setCheckwithdraw_cash_home_group,]=useState<boolean>(false);
  const [checksend_money_home_group,setChecksend_money_home_group,]=useState<boolean>(false);
  const [checkapproval_requests_home_group,setCheckapproval_requests_home_group,]=useState<boolean>(false);
  const [checkall_transaction_home_group,setCheckall_transaction_home_group,]=useState<boolean>(false);
  const [checkcombo_group,setCheckcombo_group,]=useState<boolean>(false);
  const [checkcard_group,setCheckcard_group,]=useState<boolean>(false);
  const [checktotal_group,setChecktotal_group,]=useState<boolean>(false);
  const [checksuccessful_group,setChecksuccessful_group,]=useState<boolean>(false);
  const [checkfailed_group,setCheckfailed_group,]=useState<boolean>(false);
  const [checkpending_group,setCheckpending_group,]=useState<boolean>(false);
  const [checkreturned_group,setCheckreturned_group,]=useState<boolean>(false);
  const [checkbar_chart_group,setCheckbar_chart_group,]=useState<boolean>(false);
  const [checkpie_chart_group,setCheckpie_chart_group,]=useState<boolean>(false);
  const [checkrecent_transactions_group,setCheckrecent_transactions_group,]=useState<boolean>(false);
  const [checkdynamic_recent_group,setCheckdynamic_recent_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_group,setCheckwithdraw_cash_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_sub_group,setCheckwithdraw_cash_sub_group,]=useState<boolean>(false);
  const [checkdetails_group,setCheckdetails_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_details_sub_group,setCheckwithdraw_cash_details_sub_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_from_wallet_group,setCheckwithdraw_cash_from_wallet_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_amount_to_withdraw_group,setCheckwithdraw_cash_amount_to_withdraw_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_review_group,setCheckwithdraw_cash_review_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_pin_group,setCheckwithdraw_cash_pin_group,]=useState<boolean>(false);
  const [checkwithdraw_cash_pin_sub_group,setCheckwithdraw_cash_pin_sub_group,]=useState<boolean>(false);
  const [checktransactions_header_group,setChecktransactions_header_group,]=useState<boolean>(false);
  const [checktransaction_sub_group,setChecktransaction_sub_group,]=useState<boolean>(false);
  const [checktransaction_view_all_list_group,setChecktransaction_view_all_list_group,]=useState<boolean>(false);
  const [checktransaction_success_list_group,setChecktransaction_success_list_group,]=useState<boolean>(false);
  const [checktransaction_failure_list_group,setChecktransaction_failure_list_group,]=useState<boolean>(false);
  const [checktransaction_return_list_group,setChecktransaction_return_list_group,]=useState<boolean>(false);
  const {over_all_group68d1c, setover_all_group68d1c} = useContext(TotalContext) as TotalContextProps;
  const {welcome_header_groupcfa79, setwelcome_header_groupcfa79} = useContext(TotalContext) as TotalContextProps;
  const {cust_home_group04bcd, setcust_home_group04bcd} = useContext(TotalContext) as TotalContextProps;
  const {available_balance_groupad6c4, setavailable_balance_groupad6c4} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_home_groupc88a7, setwithdraw_cash_home_groupc88a7} = useContext(TotalContext) as TotalContextProps;
  const {send_money_home_groupb053a, setsend_money_home_groupb053a} = useContext(TotalContext) as TotalContextProps;
  const {approval_requests_home_group69bb3, setapproval_requests_home_group69bb3} = useContext(TotalContext) as TotalContextProps;
  const {all_transaction_home_group51b3c, setall_transaction_home_group51b3c} = useContext(TotalContext) as TotalContextProps;
  const {combo_group35eed, setcombo_group35eed} = useContext(TotalContext) as TotalContextProps;
  const {card_group5d85c, setcard_group5d85c} = useContext(TotalContext) as TotalContextProps;
  const {total_group193ba, settotal_group193ba} = useContext(TotalContext) as TotalContextProps;
  const {successful_groupf688b, setsuccessful_groupf688b} = useContext(TotalContext) as TotalContextProps;
  const {failed_groupa8ec6, setfailed_groupa8ec6} = useContext(TotalContext) as TotalContextProps;
  const {pending_groupeaca2, setpending_groupeaca2} = useContext(TotalContext) as TotalContextProps;
  const {returned_group532f9, setreturned_group532f9} = useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group74614, setbar_chart_group74614} = useContext(TotalContext) as TotalContextProps;
  const {pie_chart_groupb6484, setpie_chart_groupb6484} = useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf7d0c, setrecent_transactions_groupf7d0c} = useContext(TotalContext) as TotalContextProps;
  const {dynamic_recent_groupb02d3, setdynamic_recent_groupb02d3} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_group4099a, setwithdraw_cash_group4099a} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_sub_group8bf8e, setwithdraw_cash_sub_group8bf8e} = useContext(TotalContext) as TotalContextProps;
  const {details_groupcdb2c, setdetails_groupcdb2c} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_details_sub_groupde580, setwithdraw_cash_details_sub_groupde580} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_groupa92ad, setwithdraw_cash_review_groupa92ad} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_group9bed5, setwithdraw_cash_pin_group9bed5} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_sub_group4c557, setwithdraw_cash_pin_sub_group4c557} = useContext(TotalContext) as TotalContextProps;
  const {transactions_header_groupdaf43, settransactions_header_groupdaf43} = useContext(TotalContext) as TotalContextProps;
  const {transaction_sub_group74d13, settransaction_sub_group74d13} = useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_list_groupdf554, settransaction_view_all_list_groupdf554} = useContext(TotalContext) as TotalContextProps;
  const {transaction_success_list_group6f30e, settransaction_success_list_group6f30e} = useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_list_groupa6a9e, settransaction_failure_list_groupa6a9e} = useContext(TotalContext) as TotalContextProps;
  const {transaction_return_list_group4ab36, settransaction_return_list_group4ab36} = useContext(TotalContext) as TotalContextProps;
  const {tab_group6509e, settab_group6509e} = useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_group76b4f, setwithdraw_cash_tab_group76b4f} = useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group83b46, settransaction_tab_group83b46} = useContext(TotalContext) as TotalContextProps;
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
      daterangecomboquery_v1:false,
      recenttransactionsquery_v1:false,
      transactiontypecomboquery_v1:false,
      processstatuscomboquery_v1:false,
      currentdatetimequery_v1:false,
      loginnamequery_v1:false,
      fromwalletcustquery_v1:false,
      cptransactionpiechart_v1:false,
      cashinagentnamebindquery_v1:false,
      viewalltranquery_v1:false,
      custdetailgroupquery_v1:false,
      cptransactionbarchartquery_v1:false,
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:dateRangeComboQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:processStatusComboQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:currentDateTimeQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:loginNameQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custDetailGroupQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
        if(customerportal_v1Props.length > 0){
          for(let i=0;i< customerportal_v1Props.length;i++){
            if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashFromcustBindFunction:AFVK:v1"){
              // delete customerportal_v1Props[i].DFDkey;
              let temp=structuredClone(customerportal_v1Props[i])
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
    setcustomerportal_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1"
        }
      : { key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1" }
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
        'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1',
        [user],
        'pageCustomerPortalV1',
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
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1`)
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
    await daterangecomboquery_v1DFD(pagination)
    await recenttransactionsquery_v1DFD(pagination)
    await transactiontypecomboquery_v1DFD(pagination)
    await processstatuscomboquery_v1DFD(pagination)
    await currentdatetimequery_v1DFD(pagination)
    await loginnamequery_v1DFD(pagination)
    await fromwalletcustquery_v1DFD(pagination)
    await cptransactionpiechart_v1DFD(pagination)
    await cashinagentnamebindquery_v1DFD(pagination)
    await viewalltranquery_v1DFD(pagination)
    await custdetailgroupquery_v1DFD(pagination)
    await cptransactionbarchartquery_v1DFD(pagination)
    await cashfromcustbindfunction_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'over_all_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckover_all_group(true)
            }
            if(nodes?.groupName == 'welcome_header_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwelcome_header_group(true)
            }
            if(nodes?.groupName == 'cust_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcust_home_group(true)
            }
            if(nodes?.groupName == 'available_balance_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckavailable_balance_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_home_group(true)
            }
            if(nodes?.groupName == 'send_money_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecksend_money_home_group(true)
            }
            if(nodes?.groupName == 'approval_requests_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckapproval_requests_home_group(true)
            }
            if(nodes?.groupName == 'all_transaction_home_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckall_transaction_home_group(true)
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
            if(nodes?.groupName == 'pie_chart_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckpie_chart_group(true)
            }
            if(nodes?.groupName == 'recent_transactions_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckrecent_transactions_group(true)
            }
            if(nodes?.groupName == 'dynamic_recent_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdynamic_recent_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_sub_group(true)
            }
            if(nodes?.groupName == 'details_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdetails_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_details_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_details_sub_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_from_wallet_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_from_wallet_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_amount_to_withdraw_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_amount_to_withdraw_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_review_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_review_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_pin_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_pin_group(true)
            }
            if(nodes?.groupName == 'withdraw_cash_pin_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwithdraw_cash_pin_sub_group(true)
            }
            if(nodes?.groupName == 'transactions_header_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransactions_header_group(true)
            }
            if(nodes?.groupName == 'transaction_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransaction_sub_group(true)
            }
            if(nodes?.groupName == 'transaction_view_all_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransaction_view_all_list_group(true)
            }
            if(nodes?.groupName == 'transaction_success_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransaction_success_list_group(true)
            }
            if(nodes?.groupName == 'transaction_failure_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransaction_failure_list_group(true)
            }
            if(nodes?.groupName == 'transaction_return_list_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktransaction_return_list_group(true)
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
          codeStates['over_all_group'] = over_all_group68d1c;
          codeStates['setover_all_group'] = setover_all_group68d1c;
          codeStates['welcome_header_group'] = welcome_header_groupcfa79;
          codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79;
          codeStates['cust_home_group'] = cust_home_group04bcd;
          codeStates['setcust_home_group'] = setcust_home_group04bcd;
          codeStates['available_balance_group'] = available_balance_groupad6c4;
          codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4;
          codeStates['withdraw_cash_home_group'] = withdraw_cash_home_groupc88a7;
          codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7;
          codeStates['send_money_home_group'] = send_money_home_groupb053a;
          codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a;
          codeStates['approval_requests_home_group'] = approval_requests_home_group69bb3;
          codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3;
          codeStates['all_transaction_home_group'] = all_transaction_home_group51b3c;
          codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c;
          codeStates['combo_group'] = combo_group35eed;
          codeStates['setcombo_group'] = setcombo_group35eed;
          codeStates['card_group'] = card_group5d85c;
          codeStates['setcard_group'] = setcard_group5d85c;
          codeStates['total_group'] = total_group193ba;
          codeStates['settotal_group'] = settotal_group193ba;
          codeStates['successful_group'] = successful_groupf688b;
          codeStates['setsuccessful_group'] = setsuccessful_groupf688b;
          codeStates['failed_group'] = failed_groupa8ec6;
          codeStates['setfailed_group'] = setfailed_groupa8ec6;
          codeStates['pending_group'] = pending_groupeaca2;
          codeStates['setpending_group'] = setpending_groupeaca2;
          codeStates['returned_group'] = returned_group532f9;
          codeStates['setreturned_group'] = setreturned_group532f9;
          codeStates['bar_chart_group'] = bar_chart_group74614;
          codeStates['setbar_chart_group'] = setbar_chart_group74614;
          codeStates['pie_chart_group'] = pie_chart_groupb6484;
          codeStates['setpie_chart_group'] = setpie_chart_groupb6484;
          codeStates['recent_transactions_group'] = recent_transactions_groupf7d0c;
          codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c;
          codeStates['dynamic_recent_group'] = dynamic_recent_groupb02d3;
          codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3;
          codeStates['withdraw_cash_group'] = withdraw_cash_group4099a;
          codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a;
          codeStates['withdraw_cash_sub_group'] = withdraw_cash_sub_group8bf8e;
          codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e;
          codeStates['details_group'] = details_groupcdb2c;
          codeStates['setdetails_group'] = setdetails_groupcdb2c;
          codeStates['withdraw_cash_details_sub_group'] = withdraw_cash_details_sub_groupde580;
          codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580;
          codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a;
          codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a;
          codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730;
          codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730;
          codeStates['withdraw_cash_review_group'] = withdraw_cash_review_groupa92ad;
          codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad;
          codeStates['withdraw_cash_pin_group'] = withdraw_cash_pin_group9bed5;
          codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5;
          codeStates['withdraw_cash_pin_sub_group'] = withdraw_cash_pin_sub_group4c557;
          codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557;
          codeStates['transactions_header_group'] = transactions_header_groupdaf43;
          codeStates['settransactions_header_group'] = settransactions_header_groupdaf43;
          codeStates['transaction_sub_group'] = transaction_sub_group74d13;
          codeStates['settransaction_sub_group'] = settransaction_sub_group74d13;
          codeStates['transaction_view_all_list_group'] = transaction_view_all_list_groupdf554;
          codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554;
          codeStates['transaction_success_list_group'] = transaction_success_list_group6f30e;
          codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e;
          codeStates['transaction_failure_list_group'] = transaction_failure_list_groupa6a9e;
          codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e;
          codeStates['transaction_return_list_group'] = transaction_return_list_group4ab36;
          codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36;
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
    setcustomerportal_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(customerportal_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
tab_group:tab_group6509e.tab_group,withdraw_cash_tab_group:withdraw_cash_tab_group76b4f.withdraw_cash_tab_group,transaction_tab_group:transaction_tab_group83b46.transaction_tab_group,      }
      handleArtfactRule(customerportal_v1?._artfactPFRule_,data,allRuleData)
    }
  },[tab_group6509e.tab_group,withdraw_cash_tab_group76b4f.withdraw_cash_tab_group,transaction_tab_group83b46.transaction_tab_group,])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setcustomerportal_v1((pre:any)=>({...pre,_selectedGroup_:""}))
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
        {checkover_all_group && initialLoad &&<Groupover_all_group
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
    