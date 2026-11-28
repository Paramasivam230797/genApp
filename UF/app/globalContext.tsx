


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  over_all_group68d1c: any 
  setover_all_group68d1c: React.Dispatch<React.SetStateAction<any>>
  over_all_group68d1cProps: any 
  setover_all_group68d1cProps: React.Dispatch<React.SetStateAction<any>>
  tab_group6509e: any 
  settab_group6509e: React.Dispatch<React.SetStateAction<any>>
  tab_group6509eProps: any 
  settab_group6509eProps: React.Dispatch<React.SetStateAction<any>>
  home_tab_header05a8f: any 
  sethome_tab_header05a8f: React.Dispatch<React.SetStateAction<any>>
  home_tab_header05a8fProps: any 
  sethome_tab_header05a8fProps: React.Dispatch<React.SetStateAction<any>>
  welcome_header_groupcfa79: any 
  setwelcome_header_groupcfa79: React.Dispatch<React.SetStateAction<any>>
  welcome_header_groupcfa79Props: any 
  setwelcome_header_groupcfa79Props: React.Dispatch<React.SetStateAction<any>>
  cust_home_group04bcd: any 
  setcust_home_group04bcd: React.Dispatch<React.SetStateAction<any>>
  cust_home_group04bcdProps: any 
  setcust_home_group04bcdProps: React.Dispatch<React.SetStateAction<any>>
  available_balance_groupad6c4: any 
  setavailable_balance_groupad6c4: React.Dispatch<React.SetStateAction<any>>
  available_balance_groupad6c4Props: any 
  setavailable_balance_groupad6c4Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_home_groupc88a7: any 
  setwithdraw_cash_home_groupc88a7: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_home_groupc88a7Props: any 
  setwithdraw_cash_home_groupc88a7Props: React.Dispatch<React.SetStateAction<any>>
  send_money_home_groupb053a: any 
  setsend_money_home_groupb053a: React.Dispatch<React.SetStateAction<any>>
  send_money_home_groupb053aProps: any 
  setsend_money_home_groupb053aProps: React.Dispatch<React.SetStateAction<any>>
  approval_requests_home_group69bb3: any 
  setapproval_requests_home_group69bb3: React.Dispatch<React.SetStateAction<any>>
  approval_requests_home_group69bb3Props: any 
  setapproval_requests_home_group69bb3Props: React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_group51b3c: any 
  setall_transaction_home_group51b3c: React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_group51b3cProps: any 
  setall_transaction_home_group51b3cProps: React.Dispatch<React.SetStateAction<any>>
  combo_group35eed: any 
  setcombo_group35eed: React.Dispatch<React.SetStateAction<any>>
  combo_group35eedProps: any 
  setcombo_group35eedProps: React.Dispatch<React.SetStateAction<any>>
  card_group5d85c: any 
  setcard_group5d85c: React.Dispatch<React.SetStateAction<any>>
  card_group5d85cProps: any 
  setcard_group5d85cProps: React.Dispatch<React.SetStateAction<any>>
  total_group193ba: any 
  settotal_group193ba: React.Dispatch<React.SetStateAction<any>>
  total_group193baProps: any 
  settotal_group193baProps: React.Dispatch<React.SetStateAction<any>>
  successful_groupf688b: any 
  setsuccessful_groupf688b: React.Dispatch<React.SetStateAction<any>>
  successful_groupf688bProps: any 
  setsuccessful_groupf688bProps: React.Dispatch<React.SetStateAction<any>>
  failed_groupa8ec6: any 
  setfailed_groupa8ec6: React.Dispatch<React.SetStateAction<any>>
  failed_groupa8ec6Props: any 
  setfailed_groupa8ec6Props: React.Dispatch<React.SetStateAction<any>>
  pending_groupeaca2: any 
  setpending_groupeaca2: React.Dispatch<React.SetStateAction<any>>
  pending_groupeaca2Props: any 
  setpending_groupeaca2Props: React.Dispatch<React.SetStateAction<any>>
  returned_group532f9: any 
  setreturned_group532f9: React.Dispatch<React.SetStateAction<any>>
  returned_group532f9Props: any 
  setreturned_group532f9Props: React.Dispatch<React.SetStateAction<any>>
  bar_chart_group74614: any 
  setbar_chart_group74614: React.Dispatch<React.SetStateAction<any>>
  bar_chart_group74614Props: any 
  setbar_chart_group74614Props: React.Dispatch<React.SetStateAction<any>>
  pie_chart_groupb6484: any 
  setpie_chart_groupb6484: React.Dispatch<React.SetStateAction<any>>
  pie_chart_groupb6484Props: any 
  setpie_chart_groupb6484Props: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_groupf7d0c: any 
  setrecent_transactions_groupf7d0c: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_groupf7d0cProps: any 
  setrecent_transactions_groupf7d0cProps: React.Dispatch<React.SetStateAction<any>>
  dynamic_recent_groupb02d3: any 
  setdynamic_recent_groupb02d3: React.Dispatch<React.SetStateAction<any>>
  dynamic_recent_groupb02d3Props: any 
  setdynamic_recent_groupb02d3Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_tab_header712c4: any 
  setwithdraw_cash_tab_header712c4: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_tab_header712c4Props: any 
  setwithdraw_cash_tab_header712c4Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_group4099a: any 
  setwithdraw_cash_group4099a: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_group4099aProps: any 
  setwithdraw_cash_group4099aProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_sub_group8bf8e: any 
  setwithdraw_cash_sub_group8bf8e: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_sub_group8bf8eProps: any 
  setwithdraw_cash_sub_group8bf8eProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_tab_group76b4f: any 
  setwithdraw_cash_tab_group76b4f: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_tab_group76b4fProps: any 
  setwithdraw_cash_tab_group76b4fProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_detail_tabs_header0e6b3: any 
  setwithdraw_cash_detail_tabs_header0e6b3: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_detail_tabs_header0e6b3Props: any 
  setwithdraw_cash_detail_tabs_header0e6b3Props: React.Dispatch<React.SetStateAction<any>>
  details_groupcdb2c: any 
  setdetails_groupcdb2c: React.Dispatch<React.SetStateAction<any>>
  details_groupcdb2cProps: any 
  setdetails_groupcdb2cProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_details_sub_groupde580: any 
  setwithdraw_cash_details_sub_groupde580: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_details_sub_groupde580Props: any 
  setwithdraw_cash_details_sub_groupde580Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_group8753a: any 
  setwithdraw_cash_from_wallet_group8753a: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_group8753aProps: any 
  setwithdraw_cash_from_wallet_group8753aProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_grouped730: any 
  setwithdraw_cash_amount_to_withdraw_grouped730: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_grouped730Props: any 
  setwithdraw_cash_amount_to_withdraw_grouped730Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tab_header7d83f: any 
  setwithdraw_cash_review_tab_header7d83f: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tab_header7d83fProps: any 
  setwithdraw_cash_review_tab_header7d83fProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_groupa92ad: any 
  setwithdraw_cash_review_groupa92ad: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_groupa92adProps: any 
  setwithdraw_cash_review_groupa92adProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_tab_header622c7: any 
  setwithdraw_cash_pin_tab_header622c7: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_tab_header622c7Props: any 
  setwithdraw_cash_pin_tab_header622c7Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_group9bed5: any 
  setwithdraw_cash_pin_group9bed5: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_group9bed5Props: any 
  setwithdraw_cash_pin_group9bed5Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_sub_group4c557: any 
  setwithdraw_cash_pin_sub_group4c557: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_sub_group4c557Props: any 
  setwithdraw_cash_pin_sub_group4c557Props: React.Dispatch<React.SetStateAction<any>>
  transactions_tab_headerf3cf2: any 
  settransactions_tab_headerf3cf2: React.Dispatch<React.SetStateAction<any>>
  transactions_tab_headerf3cf2Props: any 
  settransactions_tab_headerf3cf2Props: React.Dispatch<React.SetStateAction<any>>
  transactions_header_groupdaf43: any 
  settransactions_header_groupdaf43: React.Dispatch<React.SetStateAction<any>>
  transactions_header_groupdaf43Props: any 
  settransactions_header_groupdaf43Props: React.Dispatch<React.SetStateAction<any>>
  transaction_sub_group74d13: any 
  settransaction_sub_group74d13: React.Dispatch<React.SetStateAction<any>>
  transaction_sub_group74d13Props: any 
  settransaction_sub_group74d13Props: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group83b46: any 
  settransaction_tab_group83b46: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group83b46Props: any 
  settransaction_tab_group83b46Props: React.Dispatch<React.SetStateAction<any>>
  transaction_view_all_tab_header56057: any 
  settransaction_view_all_tab_header56057: React.Dispatch<React.SetStateAction<any>>
  transaction_view_all_tab_header56057Props: any 
  settransaction_view_all_tab_header56057Props: React.Dispatch<React.SetStateAction<any>>
  transaction_view_all_list_groupdf554: any 
  settransaction_view_all_list_groupdf554: React.Dispatch<React.SetStateAction<any>>
  transaction_view_all_list_groupdf554Props: any 
  settransaction_view_all_list_groupdf554Props: React.Dispatch<React.SetStateAction<any>>
  transaction_success_tab_header018ca: any 
  settransaction_success_tab_header018ca: React.Dispatch<React.SetStateAction<any>>
  transaction_success_tab_header018caProps: any 
  settransaction_success_tab_header018caProps: React.Dispatch<React.SetStateAction<any>>
  transaction_success_list_group6f30e: any 
  settransaction_success_list_group6f30e: React.Dispatch<React.SetStateAction<any>>
  transaction_success_list_group6f30eProps: any 
  settransaction_success_list_group6f30eProps: React.Dispatch<React.SetStateAction<any>>
  transaction_failure_tab_header2fd18: any 
  settransaction_failure_tab_header2fd18: React.Dispatch<React.SetStateAction<any>>
  transaction_failure_tab_header2fd18Props: any 
  settransaction_failure_tab_header2fd18Props: React.Dispatch<React.SetStateAction<any>>
  transaction_failure_list_groupa6a9e: any 
  settransaction_failure_list_groupa6a9e: React.Dispatch<React.SetStateAction<any>>
  transaction_failure_list_groupa6a9eProps: any 
  settransaction_failure_list_groupa6a9eProps: React.Dispatch<React.SetStateAction<any>>
  transaction_return_tab_header7afb9: any 
  settransaction_return_tab_header7afb9: React.Dispatch<React.SetStateAction<any>>
  transaction_return_tab_header7afb9Props: any 
  settransaction_return_tab_header7afb9Props: React.Dispatch<React.SetStateAction<any>>
  transaction_return_list_group4ab36: any 
  settransaction_return_list_group4ab36: React.Dispatch<React.SetStateAction<any>>
  transaction_return_list_group4ab36Props: any 
  settransaction_return_list_group4ab36Props: React.Dispatch<React.SetStateAction<any>>
  over_all_agent_groupd5815: any 
  setover_all_agent_groupd5815: React.Dispatch<React.SetStateAction<any>>
  over_all_agent_groupd5815Props: any 
  setover_all_agent_groupd5815Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_tab_groupdbeeb: any 
  setcash_in_tab_groupdbeeb: React.Dispatch<React.SetStateAction<any>>
  cash_in_tab_groupdbeebProps: any 
  setcash_in_tab_groupdbeebProps: React.Dispatch<React.SetStateAction<any>>
  home_tab_header30b33: any 
  sethome_tab_header30b33: React.Dispatch<React.SetStateAction<any>>
  home_tab_header30b33Props: any 
  sethome_tab_header30b33Props: React.Dispatch<React.SetStateAction<any>>
  agent_home_header_group4253e: any 
  setagent_home_header_group4253e: React.Dispatch<React.SetStateAction<any>>
  agent_home_header_group4253eProps: any 
  setagent_home_header_group4253eProps: React.Dispatch<React.SetStateAction<any>>
  agent_home_group9fa21: any 
  setagent_home_group9fa21: React.Dispatch<React.SetStateAction<any>>
  agent_home_group9fa21Props: any 
  setagent_home_group9fa21Props: React.Dispatch<React.SetStateAction<any>>
  group333bb: any 
  setgroup333bb: React.Dispatch<React.SetStateAction<any>>
  group333bbProps: any 
  setgroup333bbProps: React.Dispatch<React.SetStateAction<any>>
  cash_in_group0c9f4: any 
  setcash_in_group0c9f4: React.Dispatch<React.SetStateAction<any>>
  cash_in_group0c9f4Props: any 
  setcash_in_group0c9f4Props: React.Dispatch<React.SetStateAction<any>>
  cash_out_group794cd: any 
  setcash_out_group794cd: React.Dispatch<React.SetStateAction<any>>
  cash_out_group794cdProps: any 
  setcash_out_group794cdProps: React.Dispatch<React.SetStateAction<any>>
  all_transaction_groupf1126: any 
  setall_transaction_groupf1126: React.Dispatch<React.SetStateAction<any>>
  all_transaction_groupf1126Props: any 
  setall_transaction_groupf1126Props: React.Dispatch<React.SetStateAction<any>>
  authorizations_groupebbd9: any 
  setauthorizations_groupebbd9: React.Dispatch<React.SetStateAction<any>>
  authorizations_groupebbd9Props: any 
  setauthorizations_groupebbd9Props: React.Dispatch<React.SetStateAction<any>>
  combo_groupfbe49: any 
  setcombo_groupfbe49: React.Dispatch<React.SetStateAction<any>>
  combo_groupfbe49Props: any 
  setcombo_groupfbe49Props: React.Dispatch<React.SetStateAction<any>>
  card_groupd8ab5: any 
  setcard_groupd8ab5: React.Dispatch<React.SetStateAction<any>>
  card_groupd8ab5Props: any 
  setcard_groupd8ab5Props: React.Dispatch<React.SetStateAction<any>>
  total_group865ac: any 
  settotal_group865ac: React.Dispatch<React.SetStateAction<any>>
  total_group865acProps: any 
  settotal_group865acProps: React.Dispatch<React.SetStateAction<any>>
  successful_group6db4a: any 
  setsuccessful_group6db4a: React.Dispatch<React.SetStateAction<any>>
  successful_group6db4aProps: any 
  setsuccessful_group6db4aProps: React.Dispatch<React.SetStateAction<any>>
  failed_groupad486: any 
  setfailed_groupad486: React.Dispatch<React.SetStateAction<any>>
  failed_groupad486Props: any 
  setfailed_groupad486Props: React.Dispatch<React.SetStateAction<any>>
  pending_group712e3: any 
  setpending_group712e3: React.Dispatch<React.SetStateAction<any>>
  pending_group712e3Props: any 
  setpending_group712e3Props: React.Dispatch<React.SetStateAction<any>>
  returned_groupdcfcf: any 
  setreturned_groupdcfcf: React.Dispatch<React.SetStateAction<any>>
  returned_groupdcfcfProps: any 
  setreturned_groupdcfcfProps: React.Dispatch<React.SetStateAction<any>>
  bar_chart_group43f10: any 
  setbar_chart_group43f10: React.Dispatch<React.SetStateAction<any>>
  bar_chart_group43f10Props: any 
  setbar_chart_group43f10Props: React.Dispatch<React.SetStateAction<any>>
  piea_chart_groupb5c9e: any 
  setpiea_chart_groupb5c9e: React.Dispatch<React.SetStateAction<any>>
  piea_chart_groupb5c9eProps: any 
  setpiea_chart_groupb5c9eProps: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_groupf5c36: any 
  setrecent_transactions_groupf5c36: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_groupf5c36Props: any 
  setrecent_transactions_groupf5c36Props: React.Dispatch<React.SetStateAction<any>>
  recent_tran_value_group8d7fb: any 
  setrecent_tran_value_group8d7fb: React.Dispatch<React.SetStateAction<any>>
  recent_tran_value_group8d7fbProps: any 
  setrecent_tran_value_group8d7fbProps: React.Dispatch<React.SetStateAction<any>>
  cash_in_tab08d92: any 
  setcash_in_tab08d92: React.Dispatch<React.SetStateAction<any>>
  cash_in_tab08d92Props: any 
  setcash_in_tab08d92Props: React.Dispatch<React.SetStateAction<any>>
  agent_cash_in_header_group0047a: any 
  setagent_cash_in_header_group0047a: React.Dispatch<React.SetStateAction<any>>
  agent_cash_in_header_group0047aProps: any 
  setagent_cash_in_header_group0047aProps: React.Dispatch<React.SetStateAction<any>>
  cash_in_sub_group517b6: any 
  setcash_in_sub_group517b6: React.Dispatch<React.SetStateAction<any>>
  cash_in_sub_group517b6Props: any 
  setcash_in_sub_group517b6Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_details_tab_group830e2: any 
  setcash_in_details_tab_group830e2: React.Dispatch<React.SetStateAction<any>>
  cash_in_details_tab_group830e2Props: any 
  setcash_in_details_tab_group830e2Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_details_tab_header8ba3d: any 
  setcash_in_details_tab_header8ba3d: React.Dispatch<React.SetStateAction<any>>
  cash_in_details_tab_header8ba3dProps: any 
  setcash_in_details_tab_header8ba3dProps: React.Dispatch<React.SetStateAction<any>>
  details_group2ccae: any 
  setdetails_group2ccae: React.Dispatch<React.SetStateAction<any>>
  details_group2ccaeProps: any 
  setdetails_group2ccaeProps: React.Dispatch<React.SetStateAction<any>>
  details_sub_group1cc92: any 
  setdetails_sub_group1cc92: React.Dispatch<React.SetStateAction<any>>
  details_sub_group1cc92Props: any 
  setdetails_sub_group1cc92Props: React.Dispatch<React.SetStateAction<any>>
  banda_enterprise_group123ad: any 
  setbanda_enterprise_group123ad: React.Dispatch<React.SetStateAction<any>>
  banda_enterprise_group123adProps: any 
  setbanda_enterprise_group123adProps: React.Dispatch<React.SetStateAction<any>>
  review_tab_header7f92e: any 
  setreview_tab_header7f92e: React.Dispatch<React.SetStateAction<any>>
  review_tab_header7f92eProps: any 
  setreview_tab_header7f92eProps: React.Dispatch<React.SetStateAction<any>>
  review_groupe9047: any 
  setreview_groupe9047: React.Dispatch<React.SetStateAction<any>>
  review_groupe9047Props: any 
  setreview_groupe9047Props: React.Dispatch<React.SetStateAction<any>>
  pin_header2dfab: any 
  setpin_header2dfab: React.Dispatch<React.SetStateAction<any>>
  pin_header2dfabProps: any 
  setpin_header2dfabProps: React.Dispatch<React.SetStateAction<any>>
  pin_group6b7b3: any 
  setpin_group6b7b3: React.Dispatch<React.SetStateAction<any>>
  pin_group6b7b3Props: any 
  setpin_group6b7b3Props: React.Dispatch<React.SetStateAction<any>>
  pin_value_groupa4179: any 
  setpin_value_groupa4179: React.Dispatch<React.SetStateAction<any>>
  pin_value_groupa4179Props: any 
  setpin_value_groupa4179Props: React.Dispatch<React.SetStateAction<any>>
  processing_tab_header65005: any 
  setprocessing_tab_header65005: React.Dispatch<React.SetStateAction<any>>
  processing_tab_header65005Props: any 
  setprocessing_tab_header65005Props: React.Dispatch<React.SetStateAction<any>>
  processing_groupcf32d: any 
  setprocessing_groupcf32d: React.Dispatch<React.SetStateAction<any>>
  processing_groupcf32dProps: any 
  setprocessing_groupcf32dProps: React.Dispatch<React.SetStateAction<any>>
  transactions5c112: any 
  settransactions5c112: React.Dispatch<React.SetStateAction<any>>
  transactions5c112Props: any 
  settransactions5c112Props: React.Dispatch<React.SetStateAction<any>>
  view_all_group49440: any 
  setview_all_group49440: React.Dispatch<React.SetStateAction<any>>
  view_all_group49440Props: any 
  setview_all_group49440Props: React.Dispatch<React.SetStateAction<any>>
  transction_lookup_tab_group50ba7: any 
  settransction_lookup_tab_group50ba7: React.Dispatch<React.SetStateAction<any>>
  transction_lookup_tab_group50ba7Props: any 
  settransction_lookup_tab_group50ba7Props: React.Dispatch<React.SetStateAction<any>>
  view_all88007: any 
  setview_all88007: React.Dispatch<React.SetStateAction<any>>
  view_all88007Props: any 
  setview_all88007Props: React.Dispatch<React.SetStateAction<any>>
  list_group0a42e: any 
  setlist_group0a42e: React.Dispatch<React.SetStateAction<any>>
  list_group0a42eProps: any 
  setlist_group0a42eProps: React.Dispatch<React.SetStateAction<any>>
  success_tab322ca: any 
  setsuccess_tab322ca: React.Dispatch<React.SetStateAction<any>>
  success_tab322caProps: any 
  setsuccess_tab322caProps: React.Dispatch<React.SetStateAction<any>>
  success_list_groupc4f8b: any 
  setsuccess_list_groupc4f8b: React.Dispatch<React.SetStateAction<any>>
  success_list_groupc4f8bProps: any 
  setsuccess_list_groupc4f8bProps: React.Dispatch<React.SetStateAction<any>>
  failure_tab7cf93: any 
  setfailure_tab7cf93: React.Dispatch<React.SetStateAction<any>>
  failure_tab7cf93Props: any 
  setfailure_tab7cf93Props: React.Dispatch<React.SetStateAction<any>>
  failure_list_group9531a: any 
  setfailure_list_group9531a: React.Dispatch<React.SetStateAction<any>>
  failure_list_group9531aProps: any 
  setfailure_list_group9531aProps: React.Dispatch<React.SetStateAction<any>>
  return_tab3302f: any 
  setreturn_tab3302f: React.Dispatch<React.SetStateAction<any>>
  return_tab3302fProps: any 
  setreturn_tab3302fProps: React.Dispatch<React.SetStateAction<any>>
  return_list_group8f2a3: any 
  setreturn_list_group8f2a3: React.Dispatch<React.SetStateAction<any>>
  return_list_group8f2a3Props: any 
  setreturn_list_group8f2a3Props: React.Dispatch<React.SetStateAction<any>>
  welcome_textc8edf: any,
  setwelcome_textc8edf:React.Dispatch<React.SetStateAction<any>>
  welcome_textc8edfProps: any 
  setwelcome_textc8edfProps: React.Dispatch<React.SetStateAction<any>>
  welcome_user_name_text8c315: any,
  setwelcome_user_name_text8c315:React.Dispatch<React.SetStateAction<any>>
  welcome_user_name_text8c315Props: any 
  setwelcome_user_name_text8c315Props: React.Dispatch<React.SetStateAction<any>>
  welcome_content_text363f7: any,
  setwelcome_content_text363f7:React.Dispatch<React.SetStateAction<any>>
  welcome_content_text363f7Props: any 
  setwelcome_content_text363f7Props: React.Dispatch<React.SetStateAction<any>>
  welcome_date_textbcbff: any,
  setwelcome_date_textbcbff:React.Dispatch<React.SetStateAction<any>>
  welcome_date_textbcbffProps: any 
  setwelcome_date_textbcbffProps: React.Dispatch<React.SetStateAction<any>>
  available_balance_text2b6a5: any,
  setavailable_balance_text2b6a5:React.Dispatch<React.SetStateAction<any>>
  available_balance_text2b6a5Props: any 
  setavailable_balance_text2b6a5Props: React.Dispatch<React.SetStateAction<any>>
  available_balance_currency_value68aff: any,
  setavailable_balance_currency_value68aff:React.Dispatch<React.SetStateAction<any>>
  available_balance_currency_value68affProps: any 
  setavailable_balance_currency_value68affProps: React.Dispatch<React.SetStateAction<any>>
  available_balance_amount_value65073: any,
  setavailable_balance_amount_value65073:React.Dispatch<React.SetStateAction<any>>
  available_balance_amount_value65073Props: any 
  setavailable_balance_amount_value65073Props: React.Dispatch<React.SetStateAction<any>>
  send_text904d8: any,
  setsend_text904d8:React.Dispatch<React.SetStateAction<any>>
  send_text904d8Props: any 
  setsend_text904d8Props: React.Dispatch<React.SetStateAction<any>>
  with_dralwel_text62de4: any,
  setwith_dralwel_text62de4:React.Dispatch<React.SetStateAction<any>>
  with_dralwel_text62de4Props: any 
  setwith_dralwel_text62de4Props: React.Dispatch<React.SetStateAction<any>>
  transfer_text8a925: any,
  settransfer_text8a925:React.Dispatch<React.SetStateAction<any>>
  transfer_text8a925Props: any 
  settransfer_text8a925Props: React.Dispatch<React.SetStateAction<any>>
  start_send_currency_value7cf1d: any,
  setstart_send_currency_value7cf1d:React.Dispatch<React.SetStateAction<any>>
  start_send_currency_value7cf1dProps: any 
  setstart_send_currency_value7cf1dProps: React.Dispatch<React.SetStateAction<any>>
  start_send_amount_valueb1ba8: any,
  setstart_send_amount_valueb1ba8:React.Dispatch<React.SetStateAction<any>>
  start_send_amount_valueb1ba8Props: any 
  setstart_send_amount_valueb1ba8Props: React.Dispatch<React.SetStateAction<any>>
  of_text4f07a: any,
  setof_text4f07a:React.Dispatch<React.SetStateAction<any>>
  of_text4f07aProps: any 
  setof_text4f07aProps: React.Dispatch<React.SetStateAction<any>>
  end_send_currency_value5edb5: any,
  setend_send_currency_value5edb5:React.Dispatch<React.SetStateAction<any>>
  end_send_currency_value5edb5Props: any 
  setend_send_currency_value5edb5Props: React.Dispatch<React.SetStateAction<any>>
  end_send_amount_valuef649a: any,
  setend_send_amount_valuef649a:React.Dispatch<React.SetStateAction<any>>
  end_send_amount_valuef649aProps: any 
  setend_send_amount_valuef649aProps: React.Dispatch<React.SetStateAction<any>>
  up_to_withdrawal_text60c7d: any,
  setup_to_withdrawal_text60c7d:React.Dispatch<React.SetStateAction<any>>
  up_to_withdrawal_text60c7dProps: any 
  setup_to_withdrawal_text60c7dProps: React.Dispatch<React.SetStateAction<any>>
  withdrawal_currency_value67c6d: any,
  setwithdrawal_currency_value67c6d:React.Dispatch<React.SetStateAction<any>>
  withdrawal_currency_value67c6dProps: any 
  setwithdrawal_currency_value67c6dProps: React.Dispatch<React.SetStateAction<any>>
  withdrawal_amount_valueb3014: any,
  setwithdrawal_amount_valueb3014:React.Dispatch<React.SetStateAction<any>>
  withdrawal_amount_valueb3014Props: any 
  setwithdrawal_amount_valueb3014Props: React.Dispatch<React.SetStateAction<any>>
  up_to_transfer_textb18f2: any,
  setup_to_transfer_textb18f2:React.Dispatch<React.SetStateAction<any>>
  up_to_transfer_textb18f2Props: any 
  setup_to_transfer_textb18f2Props: React.Dispatch<React.SetStateAction<any>>
  transfer_currency_valuedb513: any,
  settransfer_currency_valuedb513:React.Dispatch<React.SetStateAction<any>>
  transfer_currency_valuedb513Props: any 
  settransfer_currency_valuedb513Props: React.Dispatch<React.SetStateAction<any>>
  transfer_amount_value4c12b: any,
  settransfer_amount_value4c12b:React.Dispatch<React.SetStateAction<any>>
  transfer_amount_value4c12bProps: any 
  settransfer_amount_value4c12bProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_home_icon76845: any,
  setwithdraw_home_icon76845:React.Dispatch<React.SetStateAction<any>>
  withdraw_home_icon76845Props: any 
  setwithdraw_home_icon76845Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_home_text5ce73: any,
  setwithdraw_cash_home_text5ce73:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_home_text5ce73Props: any 
  setwithdraw_cash_home_text5ce73Props: React.Dispatch<React.SetStateAction<any>>
  at_an_agent_near_you_home_textc2996: any,
  setat_an_agent_near_you_home_textc2996:React.Dispatch<React.SetStateAction<any>>
  at_an_agent_near_you_home_textc2996Props: any 
  setat_an_agent_near_you_home_textc2996Props: React.Dispatch<React.SetStateAction<any>>
  send_home_icon35db9: any,
  setsend_home_icon35db9:React.Dispatch<React.SetStateAction<any>>
  send_home_icon35db9Props: any 
  setsend_home_icon35db9Props: React.Dispatch<React.SetStateAction<any>>
  send_money_home_textaeb2d: any,
  setsend_money_home_textaeb2d:React.Dispatch<React.SetStateAction<any>>
  send_money_home_textaeb2dProps: any 
  setsend_money_home_textaeb2dProps: React.Dispatch<React.SetStateAction<any>>
  to_another_wallet_home_text590b5: any,
  setto_another_wallet_home_text590b5:React.Dispatch<React.SetStateAction<any>>
  to_another_wallet_home_text590b5Props: any 
  setto_another_wallet_home_text590b5Props: React.Dispatch<React.SetStateAction<any>>
  approval_home_iconaab7b: any,
  setapproval_home_iconaab7b:React.Dispatch<React.SetStateAction<any>>
  approval_home_iconaab7bProps: any 
  setapproval_home_iconaab7bProps: React.Dispatch<React.SetStateAction<any>>
  approval_requests_home_textd5448: any,
  setapproval_requests_home_textd5448:React.Dispatch<React.SetStateAction<any>>
  approval_requests_home_textd5448Props: any 
  setapproval_requests_home_textd5448Props: React.Dispatch<React.SetStateAction<any>>
  waiting_home_text62b23: any,
  setwaiting_home_text62b23:React.Dispatch<React.SetStateAction<any>>
  waiting_home_text62b23Props: any 
  setwaiting_home_text62b23Props: React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_icon89251: any,
  setall_transaction_home_icon89251:React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_icon89251Props: any 
  setall_transaction_home_icon89251Props: React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_text6fb02: any,
  setall_transaction_home_text6fb02:React.Dispatch<React.SetStateAction<any>>
  all_transaction_home_text6fb02Props: any 
  setall_transaction_home_text6fb02Props: React.Dispatch<React.SetStateAction<any>>
  lookup_and_journeys_home_text67b59: any,
  setlookup_and_journeys_home_text67b59:React.Dispatch<React.SetStateAction<any>>
  lookup_and_journeys_home_text67b59Props: any 
  setlookup_and_journeys_home_text67b59Props: React.Dispatch<React.SetStateAction<any>>
  date_range_text0fc73: any,
  setdate_range_text0fc73:React.Dispatch<React.SetStateAction<any>>
  date_range_text0fc73Props: any 
  setdate_range_text0fc73Props: React.Dispatch<React.SetStateAction<any>>
  transaction_type_texta2655: any,
  settransaction_type_texta2655:React.Dispatch<React.SetStateAction<any>>
  transaction_type_texta2655Props: any 
  settransaction_type_texta2655Props: React.Dispatch<React.SetStateAction<any>>
  status_text7a7bd: any,
  setstatus_text7a7bd:React.Dispatch<React.SetStateAction<any>>
  status_text7a7bdProps: any 
  setstatus_text7a7bdProps: React.Dispatch<React.SetStateAction<any>>
  date_range_combobox94fcf: any,
  setdate_range_combobox94fcf:React.Dispatch<React.SetStateAction<any>>
  date_range_combobox94fcfProps: any 
  setdate_range_combobox94fcfProps: React.Dispatch<React.SetStateAction<any>>
  transaction_type_combobox3ea1b: any,
  settransaction_type_combobox3ea1b:React.Dispatch<React.SetStateAction<any>>
  transaction_type_combobox3ea1bProps: any 
  settransaction_type_combobox3ea1bProps: React.Dispatch<React.SetStateAction<any>>
  status_combobox46647: any,
  setstatus_combobox46647:React.Dispatch<React.SetStateAction<any>>
  status_combobox46647Props: any 
  setstatus_combobox46647Props: React.Dispatch<React.SetStateAction<any>>
  reset_filters_button83147: any,
  setreset_filters_button83147:React.Dispatch<React.SetStateAction<any>>
  reset_filters_button83147Props: any 
  setreset_filters_button83147Props: React.Dispatch<React.SetStateAction<any>>
  total_textb9702: any,
  settotal_textb9702:React.Dispatch<React.SetStateAction<any>>
  total_textb9702Props: any 
  settotal_textb9702Props: React.Dispatch<React.SetStateAction<any>>
  total_count_valued4a0e: any,
  settotal_count_valued4a0e:React.Dispatch<React.SetStateAction<any>>
  total_count_valued4a0eProps: any 
  settotal_count_valued4a0eProps: React.Dispatch<React.SetStateAction<any>>
  total_currency_text01323: any,
  settotal_currency_text01323:React.Dispatch<React.SetStateAction<any>>
  total_currency_text01323Props: any 
  settotal_currency_text01323Props: React.Dispatch<React.SetStateAction<any>>
  total_amount_value94b4e: any,
  settotal_amount_value94b4e:React.Dispatch<React.SetStateAction<any>>
  total_amount_value94b4eProps: any 
  settotal_amount_value94b4eProps: React.Dispatch<React.SetStateAction<any>>
  successful_texta83f0: any,
  setsuccessful_texta83f0:React.Dispatch<React.SetStateAction<any>>
  successful_texta83f0Props: any 
  setsuccessful_texta83f0Props: React.Dispatch<React.SetStateAction<any>>
  successful_count_value40cb6: any,
  setsuccessful_count_value40cb6:React.Dispatch<React.SetStateAction<any>>
  successful_count_value40cb6Props: any 
  setsuccessful_count_value40cb6Props: React.Dispatch<React.SetStateAction<any>>
  successful_currency_textffd88: any,
  setsuccessful_currency_textffd88:React.Dispatch<React.SetStateAction<any>>
  successful_currency_textffd88Props: any 
  setsuccessful_currency_textffd88Props: React.Dispatch<React.SetStateAction<any>>
  successful_amount_value4bf25: any,
  setsuccessful_amount_value4bf25:React.Dispatch<React.SetStateAction<any>>
  successful_amount_value4bf25Props: any 
  setsuccessful_amount_value4bf25Props: React.Dispatch<React.SetStateAction<any>>
  failed_text89941: any,
  setfailed_text89941:React.Dispatch<React.SetStateAction<any>>
  failed_text89941Props: any 
  setfailed_text89941Props: React.Dispatch<React.SetStateAction<any>>
  failed_count_valuedea61: any,
  setfailed_count_valuedea61:React.Dispatch<React.SetStateAction<any>>
  failed_count_valuedea61Props: any 
  setfailed_count_valuedea61Props: React.Dispatch<React.SetStateAction<any>>
  failed_currency_text31c95: any,
  setfailed_currency_text31c95:React.Dispatch<React.SetStateAction<any>>
  failed_currency_text31c95Props: any 
  setfailed_currency_text31c95Props: React.Dispatch<React.SetStateAction<any>>
  failed_amont_value45f34: any,
  setfailed_amont_value45f34:React.Dispatch<React.SetStateAction<any>>
  failed_amont_value45f34Props: any 
  setfailed_amont_value45f34Props: React.Dispatch<React.SetStateAction<any>>
  pending_text6510c: any,
  setpending_text6510c:React.Dispatch<React.SetStateAction<any>>
  pending_text6510cProps: any 
  setpending_text6510cProps: React.Dispatch<React.SetStateAction<any>>
  pending_count_valuea92c7: any,
  setpending_count_valuea92c7:React.Dispatch<React.SetStateAction<any>>
  pending_count_valuea92c7Props: any 
  setpending_count_valuea92c7Props: React.Dispatch<React.SetStateAction<any>>
  pending_currency_text8bb08: any,
  setpending_currency_text8bb08:React.Dispatch<React.SetStateAction<any>>
  pending_currency_text8bb08Props: any 
  setpending_currency_text8bb08Props: React.Dispatch<React.SetStateAction<any>>
  pending_amount_value39f7d: any,
  setpending_amount_value39f7d:React.Dispatch<React.SetStateAction<any>>
  pending_amount_value39f7dProps: any 
  setpending_amount_value39f7dProps: React.Dispatch<React.SetStateAction<any>>
  returned_text0e243: any,
  setreturned_text0e243:React.Dispatch<React.SetStateAction<any>>
  returned_text0e243Props: any 
  setreturned_text0e243Props: React.Dispatch<React.SetStateAction<any>>
  returned_count_value44200: any,
  setreturned_count_value44200:React.Dispatch<React.SetStateAction<any>>
  returned_count_value44200Props: any 
  setreturned_count_value44200Props: React.Dispatch<React.SetStateAction<any>>
  returned_currency_textf6e5b: any,
  setreturned_currency_textf6e5b:React.Dispatch<React.SetStateAction<any>>
  returned_currency_textf6e5bProps: any 
  setreturned_currency_textf6e5bProps: React.Dispatch<React.SetStateAction<any>>
  returned_amount_value0715d: any,
  setreturned_amount_value0715d:React.Dispatch<React.SetStateAction<any>>
  returned_amount_value0715dProps: any 
  setreturned_amount_value0715dProps: React.Dispatch<React.SetStateAction<any>>
  bar_chart_labela7e3e: any,
  setbar_chart_labela7e3e:React.Dispatch<React.SetStateAction<any>>
  bar_chart_labela7e3eProps: any 
  setbar_chart_labela7e3eProps: React.Dispatch<React.SetStateAction<any>>
  transaction_barchartd2b5f: any,
  settransaction_barchartd2b5f:React.Dispatch<React.SetStateAction<any>>
  transaction_barchartd2b5fProps: any 
  settransaction_barchartd2b5fProps: React.Dispatch<React.SetStateAction<any>>
  status_mix_label82d4d: any,
  setstatus_mix_label82d4d:React.Dispatch<React.SetStateAction<any>>
  status_mix_label82d4dProps: any 
  setstatus_mix_label82d4dProps: React.Dispatch<React.SetStateAction<any>>
  piecharted4f6: any,
  setpiecharted4f6:React.Dispatch<React.SetStateAction<any>>
  piecharted4f6Props: any 
  setpiecharted4f6Props: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_label65728: any,
  setrecent_transactions_label65728:React.Dispatch<React.SetStateAction<any>>
  recent_transactions_label65728Props: any 
  setrecent_transactions_label65728Props: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_view_all_button9dad6: any,
  setrecent_transactions_view_all_button9dad6:React.Dispatch<React.SetStateAction<any>>
  recent_transactions_view_all_button9dad6Props: any 
  setrecent_transactions_view_all_button9dad6Props: React.Dispatch<React.SetStateAction<any>>
  recent_tran_textb9c6a: any,
  setrecent_tran_textb9c6a:React.Dispatch<React.SetStateAction<any>>
  recent_tran_textb9c6aProps: any 
  setrecent_tran_textb9c6aProps: React.Dispatch<React.SetStateAction<any>>
  recent_tran_amount_text4f7d8: any,
  setrecent_tran_amount_text4f7d8:React.Dispatch<React.SetStateAction<any>>
  recent_tran_amount_text4f7d8Props: any 
  setrecent_tran_amount_text4f7d8Props: React.Dispatch<React.SetStateAction<any>>
  recent_tran_process_status_text45c2a: any,
  setrecent_tran_process_status_text45c2a:React.Dispatch<React.SetStateAction<any>>
  recent_tran_process_status_text45c2aProps: any 
  setrecent_tran_process_status_text45c2aProps: React.Dispatch<React.SetStateAction<any>>
  recent_tran_id_textee6f8: any,
  setrecent_tran_id_textee6f8:React.Dispatch<React.SetStateAction<any>>
  recent_tran_id_textee6f8Props: any 
  setrecent_tran_id_textee6f8Props: React.Dispatch<React.SetStateAction<any>>
  recent_tran_date_text114a9: any,
  setrecent_tran_date_text114a9:React.Dispatch<React.SetStateAction<any>>
  recent_tran_date_text114a9Props: any 
  setrecent_tran_date_text114a9Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_textf17eb: any,
  setwithdraw_cash_textf17eb:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_textf17ebProps: any 
  setwithdraw_cash_textf17ebProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_content_text194e8: any,
  setwithdraw_cash_content_text194e8:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_content_text194e8Props: any 
  setwithdraw_cash_content_text194e8Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_at_anagent_text9ad0e: any,
  setwithdraw_cash_at_anagent_text9ad0e:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_at_anagent_text9ad0eProps: any 
  setwithdraw_cash_at_anagent_text9ad0eProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_text28232: any,
  setwithdraw_cash_from_wallet_text28232:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_text28232Props: any 
  setwithdraw_cash_from_wallet_text28232Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_name_value67c62: any,
  setwithdraw_cash_from_wallet_name_value67c62:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_name_value67c62Props: any 
  setwithdraw_cash_from_wallet_name_value67c62Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_moblie_value30bb1: any,
  setwithdraw_cash_from_wallet_moblie_value30bb1:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_moblie_value30bb1Props: any 
  setwithdraw_cash_from_wallet_moblie_value30bb1Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_balance_text49b24: any,
  setwithdraw_cash_from_wallet_balance_text49b24:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_balance_text49b24Props: any 
  setwithdraw_cash_from_wallet_balance_text49b24Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_currency_texte53e2: any,
  setwithdraw_cash_from_wallet_currency_texte53e2:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_currency_texte53e2Props: any 
  setwithdraw_cash_from_wallet_currency_texte53e2Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_amount_value524d1: any,
  setwithdraw_cash_from_wallet_amount_value524d1:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_from_wallet_amount_value524d1Props: any 
  setwithdraw_cash_from_wallet_amount_value524d1Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_text2cf97: any,
  setwithdraw_cash_agent_till_code_text2cf97:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_text2cf97Props: any 
  setwithdraw_cash_agent_till_code_text2cf97Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_comboboxeb499: any,
  setwithdraw_cash_agent_till_code_comboboxeb499:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_comboboxeb499Props: any 
  setwithdraw_cash_agent_till_code_comboboxeb499Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_content_textc508e: any,
  setwithdraw_cash_agent_till_code_content_textc508e:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_agent_till_code_content_textc508eProps: any 
  setwithdraw_cash_agent_till_code_content_textc508eProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_texta4a36: any,
  setwithdraw_cash_amount_to_withdraw_texta4a36:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_texta4a36Props: any 
  setwithdraw_cash_amount_to_withdraw_texta4a36Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_amount_value974c8: any,
  setwithdraw_cash_amount_to_withdraw_amount_value974c8:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_amount_value974c8Props: any 
  setwithdraw_cash_amount_to_withdraw_amount_value974c8Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_currency_text019a7: any,
  setwithdraw_cash_amount_to_withdraw_currency_text019a7:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_amount_to_withdraw_currency_text019a7Props: any 
  setwithdraw_cash_amount_to_withdraw_currency_text019a7Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdrawal_button2c40d: any,
  setwithdraw_cash_review_withdrawal_button2c40d:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdrawal_button2c40dProps: any 
  setwithdraw_cash_review_withdrawal_button2c40dProps: React.Dispatch<React.SetStateAction<any>>
  customwidgetc5320: any,
  setcustomwidgetc5320:React.Dispatch<React.SetStateAction<any>>
  customwidgetc5320Props: any 
  setcustomwidgetc5320Props: React.Dispatch<React.SetStateAction<any>>
  cust_customwidget949f2: any,
  setcust_customwidget949f2:React.Dispatch<React.SetStateAction<any>>
  cust_customwidget949f2Props: any 
  setcust_customwidget949f2Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdraw_cash_textb12aa: any,
  setwithdraw_cash_review_withdraw_cash_textb12aa:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdraw_cash_textb12aaProps: any 
  setwithdraw_cash_review_withdraw_cash_textb12aaProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdraw_at_text814dd: any,
  setwithdraw_cash_review_withdraw_at_text814dd:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_withdraw_at_text814ddProps: any 
  setwithdraw_cash_review_withdraw_at_text814ddProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_legal_name_valuebcfd8: any,
  setwithdraw_cash_review_legal_name_valuebcfd8:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_legal_name_valuebcfd8Props: any 
  setwithdraw_cash_review_legal_name_valuebcfd8Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_till_text17afc: any,
  setwithdraw_cash_review_till_text17afc:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_till_text17afcProps: any 
  setwithdraw_cash_review_till_text17afcProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_agent_code_value15e3d: any,
  setwithdraw_cash_review_agent_code_value15e3d:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_agent_code_value15e3dProps: any 
  setwithdraw_cash_review_agent_code_value15e3dProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_location_text52cc0: any,
  setwithdraw_cash_review_location_text52cc0:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_location_text52cc0Props: any 
  setwithdraw_cash_review_location_text52cc0Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_physical_address_value4aa65: any,
  setwithdraw_cash_review_physical_address_value4aa65:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_physical_address_value4aa65Props: any 
  setwithdraw_cash_review_physical_address_value4aa65Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_town_value5c30c: any,
  setwithdraw_cash_review_town_value5c30c:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_town_value5c30cProps: any 
  setwithdraw_cash_review_town_value5c30cProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_text056b8: any,
  setwithdraw_cash_review_amount_text056b8:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_text056b8Props: any 
  setwithdraw_cash_review_amount_text056b8Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_currency_text6709b: any,
  setwithdraw_cash_review_amount_currency_text6709b:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_currency_text6709bProps: any 
  setwithdraw_cash_review_amount_currency_text6709bProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_amount_valuee0bc7: any,
  setwithdraw_cash_review_amount_amount_valuee0bc7:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_amount_amount_valuee0bc7Props: any 
  setwithdraw_cash_review_amount_amount_valuee0bc7Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_text22e12: any,
  setwithdraw_cash_review_fee_text22e12:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_text22e12Props: any 
  setwithdraw_cash_review_fee_text22e12Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_currency_text6032f: any,
  setwithdraw_cash_review_fee_currency_text6032f:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_currency_text6032fProps: any 
  setwithdraw_cash_review_fee_currency_text6032fProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_amount_value9fef7: any,
  setwithdraw_cash_review_fee_amount_value9fef7:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_fee_amount_value9fef7Props: any 
  setwithdraw_cash_review_fee_amount_value9fef7Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_text2e07e: any,
  setwithdraw_cash_review_tax_text2e07e:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_text2e07eProps: any 
  setwithdraw_cash_review_tax_text2e07eProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_currency_text2e507: any,
  setwithdraw_cash_review_tax_currency_text2e507:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_currency_text2e507Props: any 
  setwithdraw_cash_review_tax_currency_text2e507Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_amount_value4cab5: any,
  setwithdraw_cash_review_tax_amount_value4cab5:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_tax_amount_value4cab5Props: any 
  setwithdraw_cash_review_tax_amount_value4cab5Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_dividerb956b: any,
  setwithdraw_cash_review_dividerb956b:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_dividerb956bProps: any 
  setwithdraw_cash_review_dividerb956bProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_you_pay_text90a7f: any,
  setwithdraw_cash_review_total_you_pay_text90a7f:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_you_pay_text90a7fProps: any 
  setwithdraw_cash_review_total_you_pay_text90a7fProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_currency_text52364: any,
  setwithdraw_cash_review_total_currency_text52364:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_currency_text52364Props: any 
  setwithdraw_cash_review_total_currency_text52364Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_amount_value06421: any,
  setwithdraw_cash_review_total_amount_value06421:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_total_amount_value06421Props: any 
  setwithdraw_cash_review_total_amount_value06421Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_edit_details_button2c2b4: any,
  setwithdraw_cash_review_edit_details_button2c2b4:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_edit_details_button2c2b4Props: any 
  setwithdraw_cash_review_edit_details_button2c2b4Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_confirm_buttoncbfd7: any,
  setwithdraw_cash_review_confirm_buttoncbfd7:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_review_confirm_buttoncbfd7Props: any 
  setwithdraw_cash_review_confirm_buttoncbfd7Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_enter_text77e64: any,
  setwithdraw_cash_pin_enter_text77e64:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_enter_text77e64Props: any 
  setwithdraw_cash_pin_enter_text77e64Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_currency_textb5e36: any,
  setwithdraw_cash_pin_currency_textb5e36:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_currency_textb5e36Props: any 
  setwithdraw_cash_pin_currency_textb5e36Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_amount_text96963: any,
  setwithdraw_cash_pin_amount_text96963:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_amount_text96963Props: any 
  setwithdraw_cash_pin_amount_text96963Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_your_pin_currency_textf0174: any,
  setwithdraw_cash_your_pin_currency_textf0174:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_your_pin_currency_textf0174Props: any 
  setwithdraw_cash_your_pin_currency_textf0174Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_digits_text8ee7d: any,
  setwithdraw_cash_pin_digits_text8ee7d:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_digits_text8ee7dProps: any 
  setwithdraw_cash_pin_digits_text8ee7dProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_back_button7e640: any,
  setwithdraw_cash_pin_back_button7e640:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_back_button7e640Props: any 
  setwithdraw_cash_pin_back_button7e640Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_confirm_payment_button810cb: any,
  setwithdraw_cash_pin_confirm_payment_button810cb:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_pin_confirm_payment_button810cbProps: any 
  setwithdraw_cash_pin_confirm_payment_button810cbProps: React.Dispatch<React.SetStateAction<any>>
  transaction_look_up_texta95dd: any,
  settransaction_look_up_texta95dd:React.Dispatch<React.SetStateAction<any>>
  transaction_look_up_texta95ddProps: any 
  settransaction_look_up_texta95ddProps: React.Dispatch<React.SetStateAction<any>>
  transaction_look_up_content_texteb346: any,
  settransaction_look_up_content_texteb346:React.Dispatch<React.SetStateAction<any>>
  transaction_look_up_content_texteb346Props: any 
  settransaction_look_up_content_texteb346Props: React.Dispatch<React.SetStateAction<any>>
  view_all_referencecd9c4: any,
  setview_all_referencecd9c4:React.Dispatch<React.SetStateAction<any>>
  view_all_referencecd9c4Props: any 
  setview_all_referencecd9c4Props: React.Dispatch<React.SetStateAction<any>>
  view_all_date_and_timed4eee: any,
  setview_all_date_and_timed4eee:React.Dispatch<React.SetStateAction<any>>
  view_all_date_and_timed4eeeProps: any 
  setview_all_date_and_timed4eeeProps: React.Dispatch<React.SetStateAction<any>>
  view_all_type4a499: any,
  setview_all_type4a499:React.Dispatch<React.SetStateAction<any>>
  view_all_type4a499Props: any 
  setview_all_type4a499Props: React.Dispatch<React.SetStateAction<any>>
  view_all_senderda0f2: any,
  setview_all_senderda0f2:React.Dispatch<React.SetStateAction<any>>
  view_all_senderda0f2Props: any 
  setview_all_senderda0f2Props: React.Dispatch<React.SetStateAction<any>>
  view_all_beneficiaryb43cc: any,
  setview_all_beneficiaryb43cc:React.Dispatch<React.SetStateAction<any>>
  view_all_beneficiaryb43ccProps: any 
  setview_all_beneficiaryb43ccProps: React.Dispatch<React.SetStateAction<any>>
  view_all_amount860a0: any,
  setview_all_amount860a0:React.Dispatch<React.SetStateAction<any>>
  view_all_amount860a0Props: any 
  setview_all_amount860a0Props: React.Dispatch<React.SetStateAction<any>>
  view_all_process_status8407b: any,
  setview_all_process_status8407b:React.Dispatch<React.SetStateAction<any>>
  view_all_process_status8407bProps: any 
  setview_all_process_status8407bProps: React.Dispatch<React.SetStateAction<any>>
  success_referenceb237b: any,
  setsuccess_referenceb237b:React.Dispatch<React.SetStateAction<any>>
  success_referenceb237bProps: any 
  setsuccess_referenceb237bProps: React.Dispatch<React.SetStateAction<any>>
  success_date_and_timeac372: any,
  setsuccess_date_and_timeac372:React.Dispatch<React.SetStateAction<any>>
  success_date_and_timeac372Props: any 
  setsuccess_date_and_timeac372Props: React.Dispatch<React.SetStateAction<any>>
  success_all_type473fd: any,
  setsuccess_all_type473fd:React.Dispatch<React.SetStateAction<any>>
  success_all_type473fdProps: any 
  setsuccess_all_type473fdProps: React.Dispatch<React.SetStateAction<any>>
  success_sendere2987: any,
  setsuccess_sendere2987:React.Dispatch<React.SetStateAction<any>>
  success_sendere2987Props: any 
  setsuccess_sendere2987Props: React.Dispatch<React.SetStateAction<any>>
  success_beneficiary9f5f5: any,
  setsuccess_beneficiary9f5f5:React.Dispatch<React.SetStateAction<any>>
  success_beneficiary9f5f5Props: any 
  setsuccess_beneficiary9f5f5Props: React.Dispatch<React.SetStateAction<any>>
  success_amount87cec: any,
  setsuccess_amount87cec:React.Dispatch<React.SetStateAction<any>>
  success_amount87cecProps: any 
  setsuccess_amount87cecProps: React.Dispatch<React.SetStateAction<any>>
  success_process_statusba406: any,
  setsuccess_process_statusba406:React.Dispatch<React.SetStateAction<any>>
  success_process_statusba406Props: any 
  setsuccess_process_statusba406Props: React.Dispatch<React.SetStateAction<any>>
  failure_reference29370: any,
  setfailure_reference29370:React.Dispatch<React.SetStateAction<any>>
  failure_reference29370Props: any 
  setfailure_reference29370Props: React.Dispatch<React.SetStateAction<any>>
  failure_date_and_time09c14: any,
  setfailure_date_and_time09c14:React.Dispatch<React.SetStateAction<any>>
  failure_date_and_time09c14Props: any 
  setfailure_date_and_time09c14Props: React.Dispatch<React.SetStateAction<any>>
  failure_typec2c69: any,
  setfailure_typec2c69:React.Dispatch<React.SetStateAction<any>>
  failure_typec2c69Props: any 
  setfailure_typec2c69Props: React.Dispatch<React.SetStateAction<any>>
  failure_sender8ed8a: any,
  setfailure_sender8ed8a:React.Dispatch<React.SetStateAction<any>>
  failure_sender8ed8aProps: any 
  setfailure_sender8ed8aProps: React.Dispatch<React.SetStateAction<any>>
  failure_beneficiary58ef3: any,
  setfailure_beneficiary58ef3:React.Dispatch<React.SetStateAction<any>>
  failure_beneficiary58ef3Props: any 
  setfailure_beneficiary58ef3Props: React.Dispatch<React.SetStateAction<any>>
  failure_amount49cc6: any,
  setfailure_amount49cc6:React.Dispatch<React.SetStateAction<any>>
  failure_amount49cc6Props: any 
  setfailure_amount49cc6Props: React.Dispatch<React.SetStateAction<any>>
  failure_process_status4c1a2: any,
  setfailure_process_status4c1a2:React.Dispatch<React.SetStateAction<any>>
  failure_process_status4c1a2Props: any 
  setfailure_process_status4c1a2Props: React.Dispatch<React.SetStateAction<any>>
  return_referencef5029: any,
  setreturn_referencef5029:React.Dispatch<React.SetStateAction<any>>
  return_referencef5029Props: any 
  setreturn_referencef5029Props: React.Dispatch<React.SetStateAction<any>>
  return_date_and_time01e22: any,
  setreturn_date_and_time01e22:React.Dispatch<React.SetStateAction<any>>
  return_date_and_time01e22Props: any 
  setreturn_date_and_time01e22Props: React.Dispatch<React.SetStateAction<any>>
  return_typee2b4a: any,
  setreturn_typee2b4a:React.Dispatch<React.SetStateAction<any>>
  return_typee2b4aProps: any 
  setreturn_typee2b4aProps: React.Dispatch<React.SetStateAction<any>>
  return_sender14f3c: any,
  setreturn_sender14f3c:React.Dispatch<React.SetStateAction<any>>
  return_sender14f3cProps: any 
  setreturn_sender14f3cProps: React.Dispatch<React.SetStateAction<any>>
  return_beneficiaryc0511: any,
  setreturn_beneficiaryc0511:React.Dispatch<React.SetStateAction<any>>
  return_beneficiaryc0511Props: any 
  setreturn_beneficiaryc0511Props: React.Dispatch<React.SetStateAction<any>>
  return_amount16514: any,
  setreturn_amount16514:React.Dispatch<React.SetStateAction<any>>
  return_amount16514Props: any 
  setreturn_amount16514Props: React.Dispatch<React.SetStateAction<any>>
  return_process_statusbed3e: any,
  setreturn_process_statusbed3e:React.Dispatch<React.SetStateAction<any>>
  return_process_statusbed3eProps: any 
  setreturn_process_statusbed3eProps: React.Dispatch<React.SetStateAction<any>>
  agent_dashboard_text0c0ee: any,
  setagent_dashboard_text0c0ee:React.Dispatch<React.SetStateAction<any>>
  agent_dashboard_text0c0eeProps: any 
  setagent_dashboard_text0c0eeProps: React.Dispatch<React.SetStateAction<any>>
  home_title_text96afa: any,
  sethome_title_text96afa:React.Dispatch<React.SetStateAction<any>>
  home_title_text96afaProps: any 
  sethome_title_text96afaProps: React.Dispatch<React.SetStateAction<any>>
  current_date_text94ee4: any,
  setcurrent_date_text94ee4:React.Dispatch<React.SetStateAction<any>>
  current_date_text94ee4Props: any 
  setcurrent_date_text94ee4Props: React.Dispatch<React.SetStateAction<any>>
  available_balance_text4b72d: any,
  setavailable_balance_text4b72d:React.Dispatch<React.SetStateAction<any>>
  available_balance_text4b72dProps: any 
  setavailable_balance_text4b72dProps: React.Dispatch<React.SetStateAction<any>>
  till_value_bind_text30196: any,
  settill_value_bind_text30196:React.Dispatch<React.SetStateAction<any>>
  till_value_bind_text30196Props: any 
  settill_value_bind_text30196Props: React.Dispatch<React.SetStateAction<any>>
  available_balance_currency_valued156d: any,
  setavailable_balance_currency_valued156d:React.Dispatch<React.SetStateAction<any>>
  available_balance_currency_valued156dProps: any 
  setavailable_balance_currency_valued156dProps: React.Dispatch<React.SetStateAction<any>>
  available_balance_amount_value1714a: any,
  setavailable_balance_amount_value1714a:React.Dispatch<React.SetStateAction<any>>
  available_balance_amount_value1714aProps: any 
  setavailable_balance_amount_value1714aProps: React.Dispatch<React.SetStateAction<any>>
  send_textb4952: any,
  setsend_textb4952:React.Dispatch<React.SetStateAction<any>>
  send_textb4952Props: any 
  setsend_textb4952Props: React.Dispatch<React.SetStateAction<any>>
  with_dralwel_textd5abc: any,
  setwith_dralwel_textd5abc:React.Dispatch<React.SetStateAction<any>>
  with_dralwel_textd5abcProps: any 
  setwith_dralwel_textd5abcProps: React.Dispatch<React.SetStateAction<any>>
  transfer_texte3ae6: any,
  settransfer_texte3ae6:React.Dispatch<React.SetStateAction<any>>
  transfer_texte3ae6Props: any 
  settransfer_texte3ae6Props: React.Dispatch<React.SetStateAction<any>>
  start_send_currency_value69b6e: any,
  setstart_send_currency_value69b6e:React.Dispatch<React.SetStateAction<any>>
  start_send_currency_value69b6eProps: any 
  setstart_send_currency_value69b6eProps: React.Dispatch<React.SetStateAction<any>>
  end_send_amount_value9bd67: any,
  setend_send_amount_value9bd67:React.Dispatch<React.SetStateAction<any>>
  end_send_amount_value9bd67Props: any 
  setend_send_amount_value9bd67Props: React.Dispatch<React.SetStateAction<any>>
  withdrawal_currency_value557df: any,
  setwithdrawal_currency_value557df:React.Dispatch<React.SetStateAction<any>>
  withdrawal_currency_value557dfProps: any 
  setwithdrawal_currency_value557dfProps: React.Dispatch<React.SetStateAction<any>>
  withdrawal_amount_valuef06d6: any,
  setwithdrawal_amount_valuef06d6:React.Dispatch<React.SetStateAction<any>>
  withdrawal_amount_valuef06d6Props: any 
  setwithdrawal_amount_valuef06d6Props: React.Dispatch<React.SetStateAction<any>>
  up_to_transfer_text7eb60: any,
  setup_to_transfer_text7eb60:React.Dispatch<React.SetStateAction<any>>
  up_to_transfer_text7eb60Props: any 
  setup_to_transfer_text7eb60Props: React.Dispatch<React.SetStateAction<any>>
  withdraw_icone9feb: any,
  setwithdraw_icone9feb:React.Dispatch<React.SetStateAction<any>>
  withdraw_icone9febProps: any 
  setwithdraw_icone9febProps: React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_text5dd9a: any,
  setwithdraw_cash_text5dd9a:React.Dispatch<React.SetStateAction<any>>
  withdraw_cash_text5dd9aProps: any 
  setwithdraw_cash_text5dd9aProps: React.Dispatch<React.SetStateAction<any>>
  at_an_agent_near_you_text8509b: any,
  setat_an_agent_near_you_text8509b:React.Dispatch<React.SetStateAction<any>>
  at_an_agent_near_you_text8509bProps: any 
  setat_an_agent_near_you_text8509bProps: React.Dispatch<React.SetStateAction<any>>
  send_iconaa0ba: any,
  setsend_iconaa0ba:React.Dispatch<React.SetStateAction<any>>
  send_iconaa0baProps: any 
  setsend_iconaa0baProps: React.Dispatch<React.SetStateAction<any>>
  send_money_text4b2c5: any,
  setsend_money_text4b2c5:React.Dispatch<React.SetStateAction<any>>
  send_money_text4b2c5Props: any 
  setsend_money_text4b2c5Props: React.Dispatch<React.SetStateAction<any>>
  to_another_wallet_textb54ec: any,
  setto_another_wallet_textb54ec:React.Dispatch<React.SetStateAction<any>>
  to_another_wallet_textb54ecProps: any 
  setto_another_wallet_textb54ecProps: React.Dispatch<React.SetStateAction<any>>
  all_transaction_icon1df92: any,
  setall_transaction_icon1df92:React.Dispatch<React.SetStateAction<any>>
  all_transaction_icon1df92Props: any 
  setall_transaction_icon1df92Props: React.Dispatch<React.SetStateAction<any>>
  all_transaction_text545f8: any,
  setall_transaction_text545f8:React.Dispatch<React.SetStateAction<any>>
  all_transaction_text545f8Props: any 
  setall_transaction_text545f8Props: React.Dispatch<React.SetStateAction<any>>
  lookup_and_journeys_text3a42b: any,
  setlookup_and_journeys_text3a42b:React.Dispatch<React.SetStateAction<any>>
  lookup_and_journeys_text3a42bProps: any 
  setlookup_and_journeys_text3a42bProps: React.Dispatch<React.SetStateAction<any>>
  approval_iconce8f5: any,
  setapproval_iconce8f5:React.Dispatch<React.SetStateAction<any>>
  approval_iconce8f5Props: any 
  setapproval_iconce8f5Props: React.Dispatch<React.SetStateAction<any>>
  approval_requests_text14d9c: any,
  setapproval_requests_text14d9c:React.Dispatch<React.SetStateAction<any>>
  approval_requests_text14d9cProps: any 
  setapproval_requests_text14d9cProps: React.Dispatch<React.SetStateAction<any>>
  waiting_text09d8b: any,
  setwaiting_text09d8b:React.Dispatch<React.SetStateAction<any>>
  waiting_text09d8bProps: any 
  setwaiting_text09d8bProps: React.Dispatch<React.SetStateAction<any>>
  date_range_text43e85: any,
  setdate_range_text43e85:React.Dispatch<React.SetStateAction<any>>
  date_range_text43e85Props: any 
  setdate_range_text43e85Props: React.Dispatch<React.SetStateAction<any>>
  transaction_type_textd1cd5: any,
  settransaction_type_textd1cd5:React.Dispatch<React.SetStateAction<any>>
  transaction_type_textd1cd5Props: any 
  settransaction_type_textd1cd5Props: React.Dispatch<React.SetStateAction<any>>
  status_text9ed1f: any,
  setstatus_text9ed1f:React.Dispatch<React.SetStateAction<any>>
  status_text9ed1fProps: any 
  setstatus_text9ed1fProps: React.Dispatch<React.SetStateAction<any>>
  date_range_combobox8bf80: any,
  setdate_range_combobox8bf80:React.Dispatch<React.SetStateAction<any>>
  date_range_combobox8bf80Props: any 
  setdate_range_combobox8bf80Props: React.Dispatch<React.SetStateAction<any>>
  transaction_type_comboboxe7b4c: any,
  settransaction_type_comboboxe7b4c:React.Dispatch<React.SetStateAction<any>>
  transaction_type_comboboxe7b4cProps: any 
  settransaction_type_comboboxe7b4cProps: React.Dispatch<React.SetStateAction<any>>
  status_combobox58de9: any,
  setstatus_combobox58de9:React.Dispatch<React.SetStateAction<any>>
  status_combobox58de9Props: any 
  setstatus_combobox58de9Props: React.Dispatch<React.SetStateAction<any>>
  reset_filters_buttona7c25: any,
  setreset_filters_buttona7c25:React.Dispatch<React.SetStateAction<any>>
  reset_filters_buttona7c25Props: any 
  setreset_filters_buttona7c25Props: React.Dispatch<React.SetStateAction<any>>
  total_text01d43: any,
  settotal_text01d43:React.Dispatch<React.SetStateAction<any>>
  total_text01d43Props: any 
  settotal_text01d43Props: React.Dispatch<React.SetStateAction<any>>
  total_count_value774b0: any,
  settotal_count_value774b0:React.Dispatch<React.SetStateAction<any>>
  total_count_value774b0Props: any 
  settotal_count_value774b0Props: React.Dispatch<React.SetStateAction<any>>
  total_currency_textc3655: any,
  settotal_currency_textc3655:React.Dispatch<React.SetStateAction<any>>
  total_currency_textc3655Props: any 
  settotal_currency_textc3655Props: React.Dispatch<React.SetStateAction<any>>
  total_amount_value009aa: any,
  settotal_amount_value009aa:React.Dispatch<React.SetStateAction<any>>
  total_amount_value009aaProps: any 
  settotal_amount_value009aaProps: React.Dispatch<React.SetStateAction<any>>
  successful_text62f5e: any,
  setsuccessful_text62f5e:React.Dispatch<React.SetStateAction<any>>
  successful_text62f5eProps: any 
  setsuccessful_text62f5eProps: React.Dispatch<React.SetStateAction<any>>
  successful_count_value53b96: any,
  setsuccessful_count_value53b96:React.Dispatch<React.SetStateAction<any>>
  successful_count_value53b96Props: any 
  setsuccessful_count_value53b96Props: React.Dispatch<React.SetStateAction<any>>
  successful_currency_text846ec: any,
  setsuccessful_currency_text846ec:React.Dispatch<React.SetStateAction<any>>
  successful_currency_text846ecProps: any 
  setsuccessful_currency_text846ecProps: React.Dispatch<React.SetStateAction<any>>
  successful_amount_value5721e: any,
  setsuccessful_amount_value5721e:React.Dispatch<React.SetStateAction<any>>
  successful_amount_value5721eProps: any 
  setsuccessful_amount_value5721eProps: React.Dispatch<React.SetStateAction<any>>
  failed_texta2d39: any,
  setfailed_texta2d39:React.Dispatch<React.SetStateAction<any>>
  failed_texta2d39Props: any 
  setfailed_texta2d39Props: React.Dispatch<React.SetStateAction<any>>
  failed_count_valued27be: any,
  setfailed_count_valued27be:React.Dispatch<React.SetStateAction<any>>
  failed_count_valued27beProps: any 
  setfailed_count_valued27beProps: React.Dispatch<React.SetStateAction<any>>
  failed_currency_textff4b9: any,
  setfailed_currency_textff4b9:React.Dispatch<React.SetStateAction<any>>
  failed_currency_textff4b9Props: any 
  setfailed_currency_textff4b9Props: React.Dispatch<React.SetStateAction<any>>
  failed_amont_value33197: any,
  setfailed_amont_value33197:React.Dispatch<React.SetStateAction<any>>
  failed_amont_value33197Props: any 
  setfailed_amont_value33197Props: React.Dispatch<React.SetStateAction<any>>
  pending_text9cde2: any,
  setpending_text9cde2:React.Dispatch<React.SetStateAction<any>>
  pending_text9cde2Props: any 
  setpending_text9cde2Props: React.Dispatch<React.SetStateAction<any>>
  pending_count_value12136: any,
  setpending_count_value12136:React.Dispatch<React.SetStateAction<any>>
  pending_count_value12136Props: any 
  setpending_count_value12136Props: React.Dispatch<React.SetStateAction<any>>
  pending_currency_text323d9: any,
  setpending_currency_text323d9:React.Dispatch<React.SetStateAction<any>>
  pending_currency_text323d9Props: any 
  setpending_currency_text323d9Props: React.Dispatch<React.SetStateAction<any>>
  pending_amount_valuec24a3: any,
  setpending_amount_valuec24a3:React.Dispatch<React.SetStateAction<any>>
  pending_amount_valuec24a3Props: any 
  setpending_amount_valuec24a3Props: React.Dispatch<React.SetStateAction<any>>
  returned_text51ea1: any,
  setreturned_text51ea1:React.Dispatch<React.SetStateAction<any>>
  returned_text51ea1Props: any 
  setreturned_text51ea1Props: React.Dispatch<React.SetStateAction<any>>
  returned_count_value80eef: any,
  setreturned_count_value80eef:React.Dispatch<React.SetStateAction<any>>
  returned_count_value80eefProps: any 
  setreturned_count_value80eefProps: React.Dispatch<React.SetStateAction<any>>
  returned_currency_textfe5da: any,
  setreturned_currency_textfe5da:React.Dispatch<React.SetStateAction<any>>
  returned_currency_textfe5daProps: any 
  setreturned_currency_textfe5daProps: React.Dispatch<React.SetStateAction<any>>
  returned_amount_value45c0e: any,
  setreturned_amount_value45c0e:React.Dispatch<React.SetStateAction<any>>
  returned_amount_value45c0eProps: any 
  setreturned_amount_value45c0eProps: React.Dispatch<React.SetStateAction<any>>
  bar_chart_label47b6d: any,
  setbar_chart_label47b6d:React.Dispatch<React.SetStateAction<any>>
  bar_chart_label47b6dProps: any 
  setbar_chart_label47b6dProps: React.Dispatch<React.SetStateAction<any>>
  transaction_barchartf5611: any,
  settransaction_barchartf5611:React.Dispatch<React.SetStateAction<any>>
  transaction_barchartf5611Props: any 
  settransaction_barchartf5611Props: React.Dispatch<React.SetStateAction<any>>
  status_mix_labele0179: any,
  setstatus_mix_labele0179:React.Dispatch<React.SetStateAction<any>>
  status_mix_labele0179Props: any 
  setstatus_mix_labele0179Props: React.Dispatch<React.SetStateAction<any>>
  piechart25408: any,
  setpiechart25408:React.Dispatch<React.SetStateAction<any>>
  piechart25408Props: any 
  setpiechart25408Props: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_label0e49b: any,
  setrecent_transactions_label0e49b:React.Dispatch<React.SetStateAction<any>>
  recent_transactions_label0e49bProps: any 
  setrecent_transactions_label0e49bProps: React.Dispatch<React.SetStateAction<any>>
  recent_transactions_view_all_button2d297: any,
  setrecent_transactions_view_all_button2d297:React.Dispatch<React.SetStateAction<any>>
  recent_transactions_view_all_button2d297Props: any 
  setrecent_transactions_view_all_button2d297Props: React.Dispatch<React.SetStateAction<any>>
  tran_cr_amount_text2c45b: any,
  settran_cr_amount_text2c45b:React.Dispatch<React.SetStateAction<any>>
  tran_cr_amount_text2c45bProps: any 
  settran_cr_amount_text2c45bProps: React.Dispatch<React.SetStateAction<any>>
  tran_category_text7101c: any,
  settran_category_text7101c:React.Dispatch<React.SetStateAction<any>>
  tran_category_text7101cProps: any 
  settran_category_text7101cProps: React.Dispatch<React.SetStateAction<any>>
  tran_created_date_text6ba94: any,
  settran_created_date_text6ba94:React.Dispatch<React.SetStateAction<any>>
  tran_created_date_text6ba94Props: any 
  settran_created_date_text6ba94Props: React.Dispatch<React.SetStateAction<any>>
  tran_id_text7e99e: any,
  settran_id_text7e99e:React.Dispatch<React.SetStateAction<any>>
  tran_id_text7e99eProps: any 
  settran_id_text7e99eProps: React.Dispatch<React.SetStateAction<any>>
  tran_process_status_text8839e: any,
  settran_process_status_text8839e:React.Dispatch<React.SetStateAction<any>>
  tran_process_status_text8839eProps: any 
  settran_process_status_text8839eProps: React.Dispatch<React.SetStateAction<any>>
  cash_in_text7cf81: any,
  setcash_in_text7cf81:React.Dispatch<React.SetStateAction<any>>
  cash_in_text7cf81Props: any 
  setcash_in_text7cf81Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_title_textc575e: any,
  setcash_in_title_textc575e:React.Dispatch<React.SetStateAction<any>>
  cash_in_title_textc575eProps: any 
  setcash_in_title_textc575eProps: React.Dispatch<React.SetStateAction<any>>
  cash_in_cust_text0544a: any,
  setcash_in_cust_text0544a:React.Dispatch<React.SetStateAction<any>>
  cash_in_cust_text0544aProps: any 
  setcash_in_cust_text0544aProps: React.Dispatch<React.SetStateAction<any>>
  legal_name_text7800e: any,
  setlegal_name_text7800e:React.Dispatch<React.SetStateAction<any>>
  legal_name_text7800eProps: any 
  setlegal_name_text7800eProps: React.Dispatch<React.SetStateAction<any>>
  banda_enterprise2_text136ba: any,
  setbanda_enterprise2_text136ba:React.Dispatch<React.SetStateAction<any>>
  banda_enterprise2_text136baProps: any 
  setbanda_enterprise2_text136baProps: React.Dispatch<React.SetStateAction<any>>
  trading_name_text3e48c: any,
  settrading_name_text3e48c:React.Dispatch<React.SetStateAction<any>>
  trading_name_text3e48cProps: any 
  settrading_name_text3e48cProps: React.Dispatch<React.SetStateAction<any>>
  agent_float_name_text4520c: any,
  setagent_float_name_text4520c:React.Dispatch<React.SetStateAction<any>>
  agent_float_name_text4520cProps: any 
  setagent_float_name_text4520cProps: React.Dispatch<React.SetStateAction<any>>
  available_balance1_amount_value59dee: any,
  setavailable_balance1_amount_value59dee:React.Dispatch<React.SetStateAction<any>>
  available_balance1_amount_value59deeProps: any 
  setavailable_balance1_amount_value59deeProps: React.Dispatch<React.SetStateAction<any>>
  customer_number_dropdown98bdf: any,
  setcustomer_number_dropdown98bdf:React.Dispatch<React.SetStateAction<any>>
  customer_number_dropdown98bdfProps: any 
  setcustomer_number_dropdown98bdfProps: React.Dispatch<React.SetStateAction<any>>
  check_cust_id_textb10fa: any,
  setcheck_cust_id_textb10fa:React.Dispatch<React.SetStateAction<any>>
  check_cust_id_textb10faProps: any 
  setcheck_cust_id_textb10faProps: React.Dispatch<React.SetStateAction<any>>
  cash_recevide_from_cus_textf5dc8: any,
  setcash_recevide_from_cus_textf5dc8:React.Dispatch<React.SetStateAction<any>>
  cash_recevide_from_cus_textf5dc8Props: any 
  setcash_recevide_from_cus_textf5dc8Props: React.Dispatch<React.SetStateAction<any>>
  cash_recevied_texteaa1b: any,
  setcash_recevied_texteaa1b:React.Dispatch<React.SetStateAction<any>>
  cash_recevied_texteaa1bProps: any 
  setcash_recevied_texteaa1bProps: React.Dispatch<React.SetStateAction<any>>
  review_cash_in6701a: any,
  setreview_cash_in6701a:React.Dispatch<React.SetStateAction<any>>
  review_cash_in6701aProps: any 
  setreview_cash_in6701aProps: React.Dispatch<React.SetStateAction<any>>
  customwidget8a23d: any,
  setcustomwidget8a23d:React.Dispatch<React.SetStateAction<any>>
  customwidget8a23dProps: any 
  setcustomwidget8a23dProps: React.Dispatch<React.SetStateAction<any>>
  cust_customwidget62d70: any,
  setcust_customwidget62d70:React.Dispatch<React.SetStateAction<any>>
  cust_customwidget62d70Props: any 
  setcust_customwidget62d70Props: React.Dispatch<React.SetStateAction<any>>
  review_name_texte9f94: any,
  setreview_name_texte9f94:React.Dispatch<React.SetStateAction<any>>
  review_name_texte9f94Props: any 
  setreview_name_texte9f94Props: React.Dispatch<React.SetStateAction<any>>
  custome_label5cef3: any,
  setcustome_label5cef3:React.Dispatch<React.SetStateAction<any>>
  custome_label5cef3Props: any 
  setcustome_label5cef3Props: React.Dispatch<React.SetStateAction<any>>
  customer_name_text73aa4: any,
  setcustomer_name_text73aa4:React.Dispatch<React.SetStateAction<any>>
  customer_name_text73aa4Props: any 
  setcustomer_name_text73aa4Props: React.Dispatch<React.SetStateAction<any>>
  initiated_by_label5d92b: any,
  setinitiated_by_label5d92b:React.Dispatch<React.SetStateAction<any>>
  initiated_by_label5d92bProps: any 
  setinitiated_by_label5d92bProps: React.Dispatch<React.SetStateAction<any>>
  trading_name_text658bf: any,
  settrading_name_text658bf:React.Dispatch<React.SetStateAction<any>>
  trading_name_text658bfProps: any 
  settrading_name_text658bfProps: React.Dispatch<React.SetStateAction<any>>
  trading_name_agent_text521f2: any,
  settrading_name_agent_text521f2:React.Dispatch<React.SetStateAction<any>>
  trading_name_agent_text521f2Props: any 
  settrading_name_agent_text521f2Props: React.Dispatch<React.SetStateAction<any>>
  amount_label7c085: any,
  setamount_label7c085:React.Dispatch<React.SetStateAction<any>>
  amount_label7c085Props: any 
  setamount_label7c085Props: React.Dispatch<React.SetStateAction<any>>
  cr_amount_zmw_text1490d: any,
  setcr_amount_zmw_text1490d:React.Dispatch<React.SetStateAction<any>>
  cr_amount_zmw_text1490dProps: any 
  setcr_amount_zmw_text1490dProps: React.Dispatch<React.SetStateAction<any>>
  cr_amount_textb63ff: any,
  setcr_amount_textb63ff:React.Dispatch<React.SetStateAction<any>>
  cr_amount_textb63ffProps: any 
  setcr_amount_textb63ffProps: React.Dispatch<React.SetStateAction<any>>
  fee_labelcc927: any,
  setfee_labelcc927:React.Dispatch<React.SetStateAction<any>>
  fee_labelcc927Props: any 
  setfee_labelcc927Props: React.Dispatch<React.SetStateAction<any>>
  zmw_fee_textbeaa2: any,
  setzmw_fee_textbeaa2:React.Dispatch<React.SetStateAction<any>>
  zmw_fee_textbeaa2Props: any 
  setzmw_fee_textbeaa2Props: React.Dispatch<React.SetStateAction<any>>
  fee_text92f17: any,
  setfee_text92f17:React.Dispatch<React.SetStateAction<any>>
  fee_text92f17Props: any 
  setfee_text92f17Props: React.Dispatch<React.SetStateAction<any>>
  vat_label7f1bf: any,
  setvat_label7f1bf:React.Dispatch<React.SetStateAction<any>>
  vat_label7f1bfProps: any 
  setvat_label7f1bfProps: React.Dispatch<React.SetStateAction<any>>
  zmw_tax_text203c0: any,
  setzmw_tax_text203c0:React.Dispatch<React.SetStateAction<any>>
  zmw_tax_text203c0Props: any 
  setzmw_tax_text203c0Props: React.Dispatch<React.SetStateAction<any>>
  vat_textde5ea: any,
  setvat_textde5ea:React.Dispatch<React.SetStateAction<any>>
  vat_textde5eaProps: any 
  setvat_textde5eaProps: React.Dispatch<React.SetStateAction<any>>
  dividerf8b9c: any,
  setdividerf8b9c:React.Dispatch<React.SetStateAction<any>>
  dividerf8b9cProps: any 
  setdividerf8b9cProps: React.Dispatch<React.SetStateAction<any>>
  customer_pays_labele5f0e: any,
  setcustomer_pays_labele5f0e:React.Dispatch<React.SetStateAction<any>>
  customer_pays_labele5f0eProps: any 
  setcustomer_pays_labele5f0eProps: React.Dispatch<React.SetStateAction<any>>
  total_amount_zmw_text23518: any,
  settotal_amount_zmw_text23518:React.Dispatch<React.SetStateAction<any>>
  total_amount_zmw_text23518Props: any 
  settotal_amount_zmw_text23518Props: React.Dispatch<React.SetStateAction<any>>
  total_amount_textc2886: any,
  settotal_amount_textc2886:React.Dispatch<React.SetStateAction<any>>
  total_amount_textc2886Props: any 
  settotal_amount_textc2886Props: React.Dispatch<React.SetStateAction<any>>
  edit_details_btn7e37b: any,
  setedit_details_btn7e37b:React.Dispatch<React.SetStateAction<any>>
  edit_details_btn7e37bProps: any 
  setedit_details_btn7e37bProps: React.Dispatch<React.SetStateAction<any>>
  confirm_btnd260a: any,
  setconfirm_btnd260a:React.Dispatch<React.SetStateAction<any>>
  confirm_btnd260aProps: any 
  setconfirm_btnd260aProps: React.Dispatch<React.SetStateAction<any>>
  pn_to_submit_header_text0ab43: any,
  setpn_to_submit_header_text0ab43:React.Dispatch<React.SetStateAction<any>>
  pn_to_submit_header_text0ab43Props: any 
  setpn_to_submit_header_text0ab43Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_zmw_text00f88: any,
  setcash_in_zmw_text00f88:React.Dispatch<React.SetStateAction<any>>
  cash_in_zmw_text00f88Props: any 
  setcash_in_zmw_text00f88Props: React.Dispatch<React.SetStateAction<any>>
  cash_in_value_bind_text045c1: any,
  setcash_in_value_bind_text045c1:React.Dispatch<React.SetStateAction<any>>
  cash_in_value_bind_text045c1Props: any 
  setcash_in_value_bind_text045c1Props: React.Dispatch<React.SetStateAction<any>>
  agent_pin_textinputeeb3f: any,
  setagent_pin_textinputeeb3f:React.Dispatch<React.SetStateAction<any>>
  agent_pin_textinputeeb3fProps: any 
  setagent_pin_textinputeeb3fProps: React.Dispatch<React.SetStateAction<any>>
  back_button1d407: any,
  setback_button1d407:React.Dispatch<React.SetStateAction<any>>
  back_button1d407Props: any 
  setback_button1d407Props: React.Dispatch<React.SetStateAction<any>>
  confrim_payment_button731d2: any,
  setconfrim_payment_button731d2:React.Dispatch<React.SetStateAction<any>>
  confrim_payment_button731d2Props: any 
  setconfrim_payment_button731d2Props: React.Dispatch<React.SetStateAction<any>>
  textfe51f: any,
  settextfe51f:React.Dispatch<React.SetStateAction<any>>
  textfe51fProps: any 
  settextfe51fProps: React.Dispatch<React.SetStateAction<any>>
  process_value_text45ed8: any,
  setprocess_value_text45ed8:React.Dispatch<React.SetStateAction<any>>
  process_value_text45ed8Props: any 
  setprocess_value_text45ed8Props: React.Dispatch<React.SetStateAction<any>>
  transaction_lookup_text0228b: any,
  settransaction_lookup_text0228b:React.Dispatch<React.SetStateAction<any>>
  transaction_lookup_text0228bProps: any 
  settransaction_lookup_text0228bProps: React.Dispatch<React.SetStateAction<any>>
  transaction_lookup_content_text820dc: any,
  settransaction_lookup_content_text820dc:React.Dispatch<React.SetStateAction<any>>
  transaction_lookup_content_text820dcProps: any 
  settransaction_lookup_content_text820dcProps: React.Dispatch<React.SetStateAction<any>>
  reference6a93e: any,
  setreference6a93e:React.Dispatch<React.SetStateAction<any>>
  reference6a93eProps: any 
  setreference6a93eProps: React.Dispatch<React.SetStateAction<any>>
  dateandtime93b9f: any,
  setdateandtime93b9f:React.Dispatch<React.SetStateAction<any>>
  dateandtime93b9fProps: any 
  setdateandtime93b9fProps: React.Dispatch<React.SetStateAction<any>>
  type214e0: any,
  settype214e0:React.Dispatch<React.SetStateAction<any>>
  type214e0Props: any 
  settype214e0Props: React.Dispatch<React.SetStateAction<any>>
  senderd4249: any,
  setsenderd4249:React.Dispatch<React.SetStateAction<any>>
  senderd4249Props: any 
  setsenderd4249Props: React.Dispatch<React.SetStateAction<any>>
  beneficiaryadb25: any,
  setbeneficiaryadb25:React.Dispatch<React.SetStateAction<any>>
  beneficiaryadb25Props: any 
  setbeneficiaryadb25Props: React.Dispatch<React.SetStateAction<any>>
  amount29ec3: any,
  setamount29ec3:React.Dispatch<React.SetStateAction<any>>
  amount29ec3Props: any 
  setamount29ec3Props: React.Dispatch<React.SetStateAction<any>>
  process_status6d79f: any,
  setprocess_status6d79f:React.Dispatch<React.SetStateAction<any>>
  process_status6d79fProps: any 
  setprocess_status6d79fProps: React.Dispatch<React.SetStateAction<any>>
  success_reference3ce25: any,
  setsuccess_reference3ce25:React.Dispatch<React.SetStateAction<any>>
  success_reference3ce25Props: any 
  setsuccess_reference3ce25Props: React.Dispatch<React.SetStateAction<any>>
  success_dateandtime1a272: any,
  setsuccess_dateandtime1a272:React.Dispatch<React.SetStateAction<any>>
  success_dateandtime1a272Props: any 
  setsuccess_dateandtime1a272Props: React.Dispatch<React.SetStateAction<any>>
  success_type0d27b: any,
  setsuccess_type0d27b:React.Dispatch<React.SetStateAction<any>>
  success_type0d27bProps: any 
  setsuccess_type0d27bProps: React.Dispatch<React.SetStateAction<any>>
  success_sender344be: any,
  setsuccess_sender344be:React.Dispatch<React.SetStateAction<any>>
  success_sender344beProps: any 
  setsuccess_sender344beProps: React.Dispatch<React.SetStateAction<any>>
  success_beneficiaryddec4: any,
  setsuccess_beneficiaryddec4:React.Dispatch<React.SetStateAction<any>>
  success_beneficiaryddec4Props: any 
  setsuccess_beneficiaryddec4Props: React.Dispatch<React.SetStateAction<any>>
  success_amount887be: any,
  setsuccess_amount887be:React.Dispatch<React.SetStateAction<any>>
  success_amount887beProps: any 
  setsuccess_amount887beProps: React.Dispatch<React.SetStateAction<any>>
  success_process_status76b21: any,
  setsuccess_process_status76b21:React.Dispatch<React.SetStateAction<any>>
  success_process_status76b21Props: any 
  setsuccess_process_status76b21Props: React.Dispatch<React.SetStateAction<any>>
  failure_referencef7ac2: any,
  setfailure_referencef7ac2:React.Dispatch<React.SetStateAction<any>>
  failure_referencef7ac2Props: any 
  setfailure_referencef7ac2Props: React.Dispatch<React.SetStateAction<any>>
  failure__dateandtime35b9e: any,
  setfailure__dateandtime35b9e:React.Dispatch<React.SetStateAction<any>>
  failure__dateandtime35b9eProps: any 
  setfailure__dateandtime35b9eProps: React.Dispatch<React.SetStateAction<any>>
  failure_type19aba: any,
  setfailure_type19aba:React.Dispatch<React.SetStateAction<any>>
  failure_type19abaProps: any 
  setfailure_type19abaProps: React.Dispatch<React.SetStateAction<any>>
  failure_sender82af9: any,
  setfailure_sender82af9:React.Dispatch<React.SetStateAction<any>>
  failure_sender82af9Props: any 
  setfailure_sender82af9Props: React.Dispatch<React.SetStateAction<any>>
  failure_beneficiary4b335: any,
  setfailure_beneficiary4b335:React.Dispatch<React.SetStateAction<any>>
  failure_beneficiary4b335Props: any 
  setfailure_beneficiary4b335Props: React.Dispatch<React.SetStateAction<any>>
  failure_amount2cfae: any,
  setfailure_amount2cfae:React.Dispatch<React.SetStateAction<any>>
  failure_amount2cfaeProps: any 
  setfailure_amount2cfaeProps: React.Dispatch<React.SetStateAction<any>>
  failure_process_statusc945f: any,
  setfailure_process_statusc945f:React.Dispatch<React.SetStateAction<any>>
  failure_process_statusc945fProps: any 
  setfailure_process_statusc945fProps: React.Dispatch<React.SetStateAction<any>>
  return_referenceccc7a: any,
  setreturn_referenceccc7a:React.Dispatch<React.SetStateAction<any>>
  return_referenceccc7aProps: any 
  setreturn_referenceccc7aProps: React.Dispatch<React.SetStateAction<any>>
  return_dateandtimee4bbf: any,
  setreturn_dateandtimee4bbf:React.Dispatch<React.SetStateAction<any>>
  return_dateandtimee4bbfProps: any 
  setreturn_dateandtimee4bbfProps: React.Dispatch<React.SetStateAction<any>>
  return_typea7198: any,
  setreturn_typea7198:React.Dispatch<React.SetStateAction<any>>
  return_typea7198Props: any 
  setreturn_typea7198Props: React.Dispatch<React.SetStateAction<any>>
  return_senderba872: any,
  setreturn_senderba872:React.Dispatch<React.SetStateAction<any>>
  return_senderba872Props: any 
  setreturn_senderba872Props: React.Dispatch<React.SetStateAction<any>>
  return_beneficiaryeadc8: any,
  setreturn_beneficiaryeadc8:React.Dispatch<React.SetStateAction<any>>
  return_beneficiaryeadc8Props: any 
  setreturn_beneficiaryeadc8Props: React.Dispatch<React.SetStateAction<any>>
  return_amount24825: any,
  setreturn_amount24825:React.Dispatch<React.SetStateAction<any>>
  return_amount24825Props: any 
  setreturn_amount24825Props: React.Dispatch<React.SetStateAction<any>>
  return_process_status9bc91: any,
  setreturn_process_status9bc91:React.Dispatch<React.SetStateAction<any>>
  return_process_status9bc91Props: any 
  setreturn_process_status9bc91Props: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  customerportal_v1: any 
  setcustomerportal_v1: React.Dispatch<React.SetStateAction<any>>
  customerportal_v1Props: any 
  setcustomerportal_v1Props: React.Dispatch<React.SetStateAction<any>>
  agentportal_v1: any 
  setagentportal_v1: React.Dispatch<React.SetStateAction<any>>
  agentportal_v1Props: any 
  setagentportal_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_availablebalanceamount_v1Props: any 
  setdfd_availablebalanceamount_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cardtotalquery_v1Props: any 
  setdfd_cardtotalquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cardsuccessquery_v1Props: any 
  setdfd_cardsuccessquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cardfailedquery_v1Props: any 
  setdfd_cardfailedquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cardpendingquery_v1Props: any 
  setdfd_cardpendingquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cardreturnedquery_v1Props: any 
  setdfd_cardreturnedquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_daterangecomboquery_v1Props: any 
  setdfd_daterangecomboquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_recenttransactionsquery_v1Props: any 
  setdfd_recenttransactionsquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_transactiontypecomboquery_v1Props: any 
  setdfd_transactiontypecomboquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_processstatuscomboquery_v1Props: any 
  setdfd_processstatuscomboquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_currentdatetimequery_v1Props: any 
  setdfd_currentdatetimequery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_loginnamequery_v1Props: any 
  setdfd_loginnamequery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_fromwalletcustquery_v1Props: any 
  setdfd_fromwalletcustquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cptransactionpiechart_v1Props: any 
  setdfd_cptransactionpiechart_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cashinagentnamebindquery_v1Props: any 
  setdfd_cashinagentnamebindquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_viewalltranquery_v1Props: any 
  setdfd_viewalltranquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_custdetailgroupquery_v1Props: any 
  setdfd_custdetailgroupquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cptransactionbarchartquery_v1Props: any 
  setdfd_cptransactionbarchartquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_cashfromcustbindfunction_v1Props: any 
  setdfd_cashfromcustbindfunction_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_custmobilenocomboquery_v1Props: any 
  setdfd_custmobilenocomboquery_v1Props: React.Dispatch<React.SetStateAction<any>>

  refetch: any,
  setRefetch: React.Dispatch<React.SetStateAction<any>>
  searchParam: string,
  setSearchParam: React.Dispatch<React.SetStateAction<string>>
  disableParam: Record<string, boolean>,
  setDisableParam: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  globalState: Record<string, any>,
  setGlobalState: React.Dispatch<React.SetStateAction<Record<string, any>>>
  // for all textInput validation
  validate: Record<string, any>,
  setValidate: React.Dispatch<React.SetStateAction<Record<string, any>>>

  //its used for validate once again on button click
  validateRefetch: { value: boolean; init: number },
  setValidateRefetch: React.Dispatch<React.SetStateAction<{ value: boolean; init: number }>>
  accessProfile:any,
  setAccessProfile: React.Dispatch<React.SetStateAction<any>>
  memoryVariables: Record<string, string>
  setMemoryVariables: React.Dispatch<React.SetStateAction<Record<string, string>>>
  property: Record<string, any>
  setProperty: React.Dispatch<React.SetStateAction<Record<string, any>>>
  refresh: Record<string, boolean>,
  setRefresh: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  lockedData: Record<string, any>,
  setLockedData: React.Dispatch<React.SetStateAction<Record<string, any>>>
  tableData: Record<string, any>,
  setTableData: React.Dispatch<React.SetStateAction<Record<string, any>>>    
  paginationDetails: Record<string, any>,
  setpaginationDetails: React.Dispatch<React.SetStateAction<Record<string, any>>>
  eventEmitterData: any,
  setEventEmitterData: React.Dispatch<React.SetStateAction<any>>
  userDetails: Record<string, any>,
  setUserDetails: React.Dispatch<React.SetStateAction<Record<string, any>>>
  encAppFalg: Record<string, any>,
  setEncAppFalg: React.Dispatch<React.SetStateAction<Record<string, any>>>
}

export const TotalContext = React.createContext<TotalContextProps | {}>({})

const GlobalContext = ({children} : {children: React.ReactNode}) => {
    const [currentToken, setCurrentToken ] = React.useState<any>({})
    const [matchedAccessProfileData, setMatchedAccessProfileData] = React.useState<any>({})
    const pathname = usePathname()
      //////////
        const [over_all_group68d1c, setover_all_group68d1c ] = React.useState<any>({}) 
    const [over_all_group68d1cProps, setover_all_group68d1cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [tab_group6509e, settab_group6509e ] = React.useState<any>({}) 
    const [tab_group6509eProps, settab_group6509eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [home_tab_header05a8f, sethome_tab_header05a8f ] = React.useState<any>({}) 
    const [home_tab_header05a8fProps, sethome_tab_header05a8fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [welcome_header_groupcfa79, setwelcome_header_groupcfa79 ] = React.useState<any>({}) 
    const [welcome_header_groupcfa79Props, setwelcome_header_groupcfa79Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "welcome_text",
            "first_name",
            "welcome_content_text",
            "current_date_time",
      ]
      }) 
        const [cust_home_group04bcd, setcust_home_group04bcd ] = React.useState<any>({}) 
    const [cust_home_group04bcdProps, setcust_home_group04bcdProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [available_balance_groupad6c4, setavailable_balance_groupad6c4 ] = React.useState<any>({}) 
    const [available_balance_groupad6c4Props, setavailable_balance_groupad6c4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "available_balance_text",
            "available_balance_currency_value",
            "total_amount",
            "send_text",
            "with_dralwel_text",
            "transfer_text",
            "start_send_currency_value",
            "dr_amount",
            "of_text",
            "end_send_currency_value",
            "end_send_amount_value",
            "up_to_withdrawal_text",
            "withdrawal_currency_value",
            "withdrawal_amount_value",
            "up_to_transfer_text",
            "transfer_currency_value",
            "transfer_amount_value",
      ]
      }) 
        const [withdraw_cash_home_groupc88a7, setwithdraw_cash_home_groupc88a7 ] = React.useState<any>({}) 
    const [withdraw_cash_home_groupc88a7Props, setwithdraw_cash_home_groupc88a7Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_home_icon",
            "withdraw_cash_home_text",
            "at_an_agent_near_you_home_text",
      ]
      }) 
        const [send_money_home_groupb053a, setsend_money_home_groupb053a ] = React.useState<any>({}) 
    const [send_money_home_groupb053aProps, setsend_money_home_groupb053aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "send_home_icon",
            "send_money_home_text",
            "to_another_wallet_home_text",
      ]
      }) 
        const [approval_requests_home_group69bb3, setapproval_requests_home_group69bb3 ] = React.useState<any>({}) 
    const [approval_requests_home_group69bb3Props, setapproval_requests_home_group69bb3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approval_home_icon",
            "approval_requests_home_text",
            "waiting_home_text",
      ]
      }) 
        const [all_transaction_home_group51b3c, setall_transaction_home_group51b3c ] = React.useState<any>({}) 
    const [all_transaction_home_group51b3cProps, setall_transaction_home_group51b3cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "all_transaction_home_icon",
            "all_transaction_home_text",
            "lookup_and_journeys_home_text",
      ]
      }) 
        const [combo_group35eed, setcombo_group35eed ] = React.useState<any>({}) 
    const [combo_group35eedProps, setcombo_group35eedProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "date_range_text",
            "transaction_type_text",
            "status_text",
            "date_range_combobox",
            "date_range_combobox",
            "transaction_type_combobox",
            "transaction_type_combobox",
            "status_combobox",
            "status_combobox",
            "reset_filters_button",
      ]
      }) 
        const [card_group5d85c, setcard_group5d85c ] = React.useState<any>({}) 
    const [card_group5d85cProps, setcard_group5d85cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [total_group193ba, settotal_group193ba ] = React.useState<any>({}) 
    const [total_group193baProps, settotal_group193baProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "total_text",
            "total_count",
            "total_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [successful_groupf688b, setsuccessful_groupf688b ] = React.useState<any>({}) 
    const [successful_groupf688bProps, setsuccessful_groupf688bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "successful_text",
            "total_count",
            "successful_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [failed_groupa8ec6, setfailed_groupa8ec6 ] = React.useState<any>({}) 
    const [failed_groupa8ec6Props, setfailed_groupa8ec6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failed_text",
            "total_count",
            "failed_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [pending_groupeaca2, setpending_groupeaca2 ] = React.useState<any>({}) 
    const [pending_groupeaca2Props, setpending_groupeaca2Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pending_text",
            "total_count",
            "pending_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [returned_group532f9, setreturned_group532f9 ] = React.useState<any>({}) 
    const [returned_group532f9Props, setreturned_group532f9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "returned_text",
            "total_count",
            "returned_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [bar_chart_group74614, setbar_chart_group74614 ] = React.useState<any>({}) 
    const [bar_chart_group74614Props, setbar_chart_group74614Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bar_chart_label",
            "name",
      ]
      }) 
        const [pie_chart_groupb6484, setpie_chart_groupb6484 ] = React.useState<any>({}) 
    const [pie_chart_groupb6484Props, setpie_chart_groupb6484Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "status_mix_label",
            "name",
      ]
      }) 
        const [recent_transactions_groupf7d0c, setrecent_transactions_groupf7d0c ] = React.useState<any>({}) 
    const [recent_transactions_groupf7d0cProps, setrecent_transactions_groupf7d0cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "recent_transactions_label",
            "recent_transactions_view_all_button",
      ]
      }) 
        const [dynamic_recent_groupb02d3, setdynamic_recent_groupb02d3 ] = React.useState<any>({}) 
    const [dynamic_recent_groupb02d3Props, setdynamic_recent_groupb02d3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "tran_category",
            "cr_amount",
            "trs_process_status",
            "vppst_id",
            "trs_created_date",
      ]
      }) 
        const [withdraw_cash_tab_header712c4, setwithdraw_cash_tab_header712c4 ] = React.useState<any>({}) 
    const [withdraw_cash_tab_header712c4Props, setwithdraw_cash_tab_header712c4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_group4099a, setwithdraw_cash_group4099a ] = React.useState<any>({}) 
    const [withdraw_cash_group4099aProps, setwithdraw_cash_group4099aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_text",
            "withdraw_cash_content_text",
      ]
      }) 
        const [withdraw_cash_sub_group8bf8e, setwithdraw_cash_sub_group8bf8e ] = React.useState<any>({}) 
    const [withdraw_cash_sub_group8bf8eProps, setwithdraw_cash_sub_group8bf8eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_tab_group76b4f, setwithdraw_cash_tab_group76b4f ] = React.useState<any>({}) 
    const [withdraw_cash_tab_group76b4fProps, setwithdraw_cash_tab_group76b4fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_detail_tabs_header0e6b3, setwithdraw_cash_detail_tabs_header0e6b3 ] = React.useState<any>({}) 
    const [withdraw_cash_detail_tabs_header0e6b3Props, setwithdraw_cash_detail_tabs_header0e6b3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [details_groupcdb2c, setdetails_groupcdb2c ] = React.useState<any>({}) 
    const [details_groupcdb2cProps, setdetails_groupcdb2cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customer_type",
      ]
      }) 
        const [withdraw_cash_details_sub_groupde580, setwithdraw_cash_details_sub_groupde580 ] = React.useState<any>({}) 
    const [withdraw_cash_details_sub_groupde580Props, setwithdraw_cash_details_sub_groupde580Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_at_anagent_text",
            "withdraw_cash_agent_till_code_text",
            "withdraw_cash_agent_till_code_combobox",
            "withdraw_cash_agent_till_code_combobox",
            "withdraw_cash_agent_till_code_content_text",
            "withdraw_cash_amount_to_withdraw_text",
            "withdraw_cash_review_withdrawal_button",
            "msisdn",
      ]
      }) 
        const [withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a ] = React.useState<any>({}) 
    const [withdraw_cash_from_wallet_group8753aProps, setwithdraw_cash_from_wallet_group8753aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_from_wallet_text",
            "name",
            "msisdn",
            "withdraw_cash_from_wallet_balance_text",
            "withdraw_cash_from_wallet_currency_text",
            "total_amount",
      ]
      }) 
        const [withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730 ] = React.useState<any>({}) 
    const [withdraw_cash_amount_to_withdraw_grouped730Props, setwithdraw_cash_amount_to_withdraw_grouped730Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_amount_to_withdraw_amount_value",
            "withdraw_cash_amount_to_withdraw_currency_text",
      ]
      }) 
        const [withdraw_cash_review_tab_header7d83f, setwithdraw_cash_review_tab_header7d83f ] = React.useState<any>({}) 
    const [withdraw_cash_review_tab_header7d83fProps, setwithdraw_cash_review_tab_header7d83fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_review_groupa92ad, setwithdraw_cash_review_groupa92ad ] = React.useState<any>({}) 
    const [withdraw_cash_review_groupa92adProps, setwithdraw_cash_review_groupa92adProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_review_withdraw_cash_text",
            "withdraw_cash_review_withdraw_at_text",
            "legal_name",
            "withdraw_cash_review_till_text",
            "agent_code",
            "withdraw_cash_review_location_text",
            "physical_address",
            "town",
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
            "withdraw_cash_review_confirm_button",
      ]
      }) 
        const [withdraw_cash_pin_tab_header622c7, setwithdraw_cash_pin_tab_header622c7 ] = React.useState<any>({}) 
    const [withdraw_cash_pin_tab_header622c7Props, setwithdraw_cash_pin_tab_header622c7Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_pin_group9bed5, setwithdraw_cash_pin_group9bed5 ] = React.useState<any>({}) 
    const [withdraw_cash_pin_group9bed5Props, setwithdraw_cash_pin_group9bed5Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [withdraw_cash_pin_sub_group4c557, setwithdraw_cash_pin_sub_group4c557 ] = React.useState<any>({}) 
    const [withdraw_cash_pin_sub_group4c557Props, setwithdraw_cash_pin_sub_group4c557Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_pin_enter_text",
            "withdraw_cash_pin_currency_text",
            "withdraw_cash_pin_amount_text",
            "withdraw_cash_your_pin_currency_text",
            "withdraw_cash_pin_digits_text",
            "withdraw_cash_pin_back_button",
            "withdraw_cash_pin_confirm_payment_button",
      ]
      }) 
        const [transactions_tab_headerf3cf2, settransactions_tab_headerf3cf2 ] = React.useState<any>({}) 
    const [transactions_tab_headerf3cf2Props, settransactions_tab_headerf3cf2Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [transactions_header_groupdaf43, settransactions_header_groupdaf43 ] = React.useState<any>({}) 
    const [transactions_header_groupdaf43Props, settransactions_header_groupdaf43Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "transaction_look_up_text",
            "transaction_look_up_content_text",
      ]
      }) 
        const [transaction_sub_group74d13, settransaction_sub_group74d13 ] = React.useState<any>({}) 
    const [transaction_sub_group74d13Props, settransaction_sub_group74d13Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [transaction_tab_group83b46, settransaction_tab_group83b46 ] = React.useState<any>({}) 
    const [transaction_tab_group83b46Props, settransaction_tab_group83b46Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [transaction_view_all_tab_header56057, settransaction_view_all_tab_header56057 ] = React.useState<any>({}) 
    const [transaction_view_all_tab_header56057Props, settransaction_view_all_tab_header56057Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [transaction_view_all_list_groupdf554, settransaction_view_all_list_groupdf554 ] = React.useState<any>([]) 
    const [transaction_view_all_list_groupdf554Props, settransaction_view_all_list_groupdf554Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [transaction_success_tab_header018ca, settransaction_success_tab_header018ca ] = React.useState<any>({}) 
    const [transaction_success_tab_header018caProps, settransaction_success_tab_header018caProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [transaction_success_list_group6f30e, settransaction_success_list_group6f30e ] = React.useState<any>([]) 
    const [transaction_success_list_group6f30eProps, settransaction_success_list_group6f30eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [transaction_failure_tab_header2fd18, settransaction_failure_tab_header2fd18 ] = React.useState<any>({}) 
    const [transaction_failure_tab_header2fd18Props, settransaction_failure_tab_header2fd18Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [transaction_failure_list_groupa6a9e, settransaction_failure_list_groupa6a9e ] = React.useState<any>([]) 
    const [transaction_failure_list_groupa6a9eProps, settransaction_failure_list_groupa6a9eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [transaction_return_tab_header7afb9, settransaction_return_tab_header7afb9 ] = React.useState<any>({}) 
    const [transaction_return_tab_header7afb9Props, settransaction_return_tab_header7afb9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [transaction_return_list_group4ab36, settransaction_return_list_group4ab36 ] = React.useState<any>([]) 
    const [transaction_return_list_group4ab36Props, settransaction_return_list_group4ab36Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [over_all_agent_groupd5815, setover_all_agent_groupd5815 ] = React.useState<any>({}) 
    const [over_all_agent_groupd5815Props, setover_all_agent_groupd5815Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [cash_in_tab_groupdbeeb, setcash_in_tab_groupdbeeb ] = React.useState<any>({}) 
    const [cash_in_tab_groupdbeebProps, setcash_in_tab_groupdbeebProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [home_tab_header30b33, sethome_tab_header30b33 ] = React.useState<any>({}) 
    const [home_tab_header30b33Props, sethome_tab_header30b33Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [agent_home_header_group4253e, setagent_home_header_group4253e ] = React.useState<any>({}) 
    const [agent_home_header_group4253eProps, setagent_home_header_group4253eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "agent_dashboard_text",
            "home_title_text",
            "current_date_time",
      ]
      }) 
        const [agent_home_group9fa21, setagent_home_group9fa21 ] = React.useState<any>({}) 
    const [agent_home_group9fa21Props, setagent_home_group9fa21Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [group333bb, setgroup333bb ] = React.useState<any>({}) 
    const [group333bbProps, setgroup333bbProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "available_balance_text",
            "agent_code",
            "available_balance_currency_value",
            "total_amount",
            "send_text",
            "with_dralwel_text",
            "transfer_text",
            "dr_amount",
            "end_send_amount_value",
            "withdrawal_currency_value",
            "withdrawal_amount_value",
            "up_to_transfer_text",
      ]
      }) 
        const [cash_in_group0c9f4, setcash_in_group0c9f4 ] = React.useState<any>({}) 
    const [cash_in_group0c9f4Props, setcash_in_group0c9f4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_icon",
            "withdraw_cash_text",
            "at_an_agent_near_you_text",
      ]
      }) 
        const [cash_out_group794cd, setcash_out_group794cd ] = React.useState<any>({}) 
    const [cash_out_group794cdProps, setcash_out_group794cdProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "send_icon",
            "send_money_text",
            "to_another_wallet_text",
      ]
      }) 
        const [all_transaction_groupf1126, setall_transaction_groupf1126 ] = React.useState<any>({}) 
    const [all_transaction_groupf1126Props, setall_transaction_groupf1126Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "all_transaction_icon",
            "all_transaction_text",
            "lookup_and_journeys_text",
      ]
      }) 
        const [authorizations_groupebbd9, setauthorizations_groupebbd9 ] = React.useState<any>({}) 
    const [authorizations_groupebbd9Props, setauthorizations_groupebbd9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approval_icon",
            "approval_requests_text",
            "waiting_text",
      ]
      }) 
        const [combo_groupfbe49, setcombo_groupfbe49 ] = React.useState<any>({}) 
    const [combo_groupfbe49Props, setcombo_groupfbe49Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "date_range_text",
            "transaction_type_text",
            "status_text",
            "date_range_combobox",
            "date_range_combobox",
            "transaction_type_combobox",
            "transaction_type_combobox",
            "status_combobox",
            "status_combobox",
            "reset_filters_button",
      ]
      }) 
        const [card_groupd8ab5, setcard_groupd8ab5 ] = React.useState<any>({}) 
    const [card_groupd8ab5Props, setcard_groupd8ab5Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [total_group865ac, settotal_group865ac ] = React.useState<any>({}) 
    const [total_group865acProps, settotal_group865acProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "total_text",
            "total_count",
            "total_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [successful_group6db4a, setsuccessful_group6db4a ] = React.useState<any>({}) 
    const [successful_group6db4aProps, setsuccessful_group6db4aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "successful_text",
            "total_count",
            "successful_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [failed_groupad486, setfailed_groupad486 ] = React.useState<any>({}) 
    const [failed_groupad486Props, setfailed_groupad486Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failed_text",
            "total_count",
            "failed_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [pending_group712e3, setpending_group712e3 ] = React.useState<any>({}) 
    const [pending_group712e3Props, setpending_group712e3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pending_text",
            "total_count",
            "pending_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [returned_groupdcfcf, setreturned_groupdcfcf ] = React.useState<any>({}) 
    const [returned_groupdcfcfProps, setreturned_groupdcfcfProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "returned_text",
            "total_count",
            "returned_currency_text",
            "total_dr_amount",
      ]
      }) 
        const [bar_chart_group43f10, setbar_chart_group43f10 ] = React.useState<any>({}) 
    const [bar_chart_group43f10Props, setbar_chart_group43f10Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bar_chart_label",
            "total_count",
      ]
      }) 
        const [piea_chart_groupb5c9e, setpiea_chart_groupb5c9e ] = React.useState<any>({}) 
    const [piea_chart_groupb5c9eProps, setpiea_chart_groupb5c9eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "status_mix_label",
            "name",
      ]
      }) 
        const [recent_transactions_groupf5c36, setrecent_transactions_groupf5c36 ] = React.useState<any>({}) 
    const [recent_transactions_groupf5c36Props, setrecent_transactions_groupf5c36Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "recent_transactions_label",
            "recent_transactions_view_all_button",
      ]
      }) 
        const [recent_tran_value_group8d7fb, setrecent_tran_value_group8d7fb ] = React.useState<any>({}) 
    const [recent_tran_value_group8d7fbProps, setrecent_tran_value_group8d7fbProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_amount",
            "tran_category",
            "trs_created_date",
            "vppst_id",
            "trs_process_status",
      ]
      }) 
        const [cash_in_tab08d92, setcash_in_tab08d92 ] = React.useState<any>({}) 
    const [cash_in_tab08d92Props, setcash_in_tab08d92Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [agent_cash_in_header_group0047a, setagent_cash_in_header_group0047a ] = React.useState<any>({}) 
    const [agent_cash_in_header_group0047aProps, setagent_cash_in_header_group0047aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cash_in_text",
            "cash_in_title_text",
      ]
      }) 
        const [cash_in_sub_group517b6, setcash_in_sub_group517b6 ] = React.useState<any>({}) 
    const [cash_in_sub_group517b6Props, setcash_in_sub_group517b6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [cash_in_details_tab_group830e2, setcash_in_details_tab_group830e2 ] = React.useState<any>({}) 
    const [cash_in_details_tab_group830e2Props, setcash_in_details_tab_group830e2Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [cash_in_details_tab_header8ba3d, setcash_in_details_tab_header8ba3d ] = React.useState<any>({}) 
    const [cash_in_details_tab_header8ba3dProps, setcash_in_details_tab_header8ba3dProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [details_group2ccae, setdetails_group2ccae ] = React.useState<any>({}) 
    const [details_group2ccaeProps, setdetails_group2ccaeProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customer_type",
      ]
      }) 
        const [details_sub_group1cc92, setdetails_sub_group1cc92 ] = React.useState<any>({}) 
    const [details_sub_group1cc92Props, setdetails_sub_group1cc92Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cash_in_cust_text",
            "customer_number_dropdown",
            "customer_number_dropdown",
            "check_cust_id_text",
            "cash_recevide_from_cus_text",
            "cash_recevied_text",
            "review_cash_in",
            "msisdn",
      ]
      }) 
        const [banda_enterprise_group123ad, setbanda_enterprise_group123ad ] = React.useState<any>({}) 
    const [banda_enterprise_group123adProps, setbanda_enterprise_group123adProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "legal_name",
            "banda_enterprise2_text",
            "trading_name",
            "agent_float_name_text",
            "total_amount",
      ]
      }) 
        const [review_tab_header7f92e, setreview_tab_header7f92e ] = React.useState<any>({}) 
    const [review_tab_header7f92eProps, setreview_tab_header7f92eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [review_groupe9047, setreview_groupe9047 ] = React.useState<any>({}) 
    const [review_groupe9047Props, setreview_groupe9047Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "review_name_text",
            "custome_label",
            "name",
            "initiated_by_label",
            "trading_name",
            "trading_name_agent_text",
            "amount_label",
            "cr_amount_zmw_text",
            "cr_amount",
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
            "confirm_btn",
      ]
      }) 
        const [pin_header2dfab, setpin_header2dfab ] = React.useState<any>({}) 
    const [pin_header2dfabProps, setpin_header2dfabProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [pin_group6b7b3, setpin_group6b7b3 ] = React.useState<any>({}) 
    const [pin_group6b7b3Props, setpin_group6b7b3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [pin_value_groupa4179, setpin_value_groupa4179 ] = React.useState<any>({}) 
    const [pin_value_groupa4179Props, setpin_value_groupa4179Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pn_to_submit_header_text",
            "cash_in_zmw_text",
            "cash_in_value_bind_text",
            "agent_pin_textinput",
            "back_button",
            "confrim_payment_button",
      ]
      }) 
        const [processing_tab_header65005, setprocessing_tab_header65005 ] = React.useState<any>({}) 
    const [processing_tab_header65005Props, setprocessing_tab_header65005Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [processing_groupcf32d, setprocessing_groupcf32d ] = React.useState<any>({}) 
    const [processing_groupcf32dProps, setprocessing_groupcf32dProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "text",
            "process_value_text",
      ]
      }) 
        const [transactions5c112, settransactions5c112 ] = React.useState<any>({}) 
    const [transactions5c112Props, settransactions5c112Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [view_all_group49440, setview_all_group49440 ] = React.useState<any>({}) 
    const [view_all_group49440Props, setview_all_group49440Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "transaction_lookup_text",
            "transaction_lookup_content_text",
      ]
      }) 
        const [transction_lookup_tab_group50ba7, settransction_lookup_tab_group50ba7 ] = React.useState<any>({}) 
    const [transction_lookup_tab_group50ba7Props, settransction_lookup_tab_group50ba7Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        const [view_all88007, setview_all88007 ] = React.useState<any>({}) 
    const [view_all88007Props, setview_all88007Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [list_group0a42e, setlist_group0a42e ] = React.useState<any>([]) 
    const [list_group0a42eProps, setlist_group0a42eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [success_tab322ca, setsuccess_tab322ca ] = React.useState<any>({}) 
    const [success_tab322caProps, setsuccess_tab322caProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [success_list_groupc4f8b, setsuccess_list_groupc4f8b ] = React.useState<any>([]) 
    const [success_list_groupc4f8bProps, setsuccess_list_groupc4f8bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [failure_tab7cf93, setfailure_tab7cf93 ] = React.useState<any>({}) 
    const [failure_tab7cf93Props, setfailure_tab7cf93Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [failure_list_group9531a, setfailure_list_group9531a ] = React.useState<any>([]) 
    const [failure_list_group9531aProps, setfailure_list_group9531aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [return_tab3302f, setreturn_tab3302f ] = React.useState<any>({}) 
    const [return_tab3302fProps, setreturn_tab3302fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [return_list_group8f2a3, setreturn_list_group8f2a3 ] = React.useState<any>([]) 
    const [return_list_group8f2a3Props, setreturn_list_group8f2a3Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
   const [welcome_textc8edf,setwelcome_textc8edf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [welcome_textc8edfProps,setwelcome_textc8edfProps] = React.useState<any>({}) 
   const [welcome_user_name_text8c315,setwelcome_user_name_text8c315] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [welcome_user_name_text8c315Props,setwelcome_user_name_text8c315Props] = React.useState<any>({}) 
   const [welcome_content_text363f7,setwelcome_content_text363f7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [welcome_content_text363f7Props,setwelcome_content_text363f7Props] = React.useState<any>({}) 
   const [welcome_date_textbcbff,setwelcome_date_textbcbff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [welcome_date_textbcbffProps,setwelcome_date_textbcbffProps] = React.useState<any>({}) 
   const [available_balance_text2b6a5,setavailable_balance_text2b6a5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_text2b6a5Props,setavailable_balance_text2b6a5Props] = React.useState<any>({}) 
   const [available_balance_currency_value68aff,setavailable_balance_currency_value68aff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_currency_value68affProps,setavailable_balance_currency_value68affProps] = React.useState<any>({}) 
   const [available_balance_amount_value65073,setavailable_balance_amount_value65073] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_amount_value65073Props,setavailable_balance_amount_value65073Props] = React.useState<any>({}) 
   const [send_text904d8,setsend_text904d8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_text904d8Props,setsend_text904d8Props] = React.useState<any>({}) 
   const [with_dralwel_text62de4,setwith_dralwel_text62de4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [with_dralwel_text62de4Props,setwith_dralwel_text62de4Props] = React.useState<any>({}) 
   const [transfer_text8a925,settransfer_text8a925] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transfer_text8a925Props,settransfer_text8a925Props] = React.useState<any>({}) 
   const [start_send_currency_value7cf1d,setstart_send_currency_value7cf1d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [start_send_currency_value7cf1dProps,setstart_send_currency_value7cf1dProps] = React.useState<any>({}) 
   const [start_send_amount_valueb1ba8,setstart_send_amount_valueb1ba8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [start_send_amount_valueb1ba8Props,setstart_send_amount_valueb1ba8Props] = React.useState<any>({}) 
   const [of_text4f07a,setof_text4f07a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [of_text4f07aProps,setof_text4f07aProps] = React.useState<any>({}) 
   const [end_send_currency_value5edb5,setend_send_currency_value5edb5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [end_send_currency_value5edb5Props,setend_send_currency_value5edb5Props] = React.useState<any>({}) 
   const [end_send_amount_valuef649a,setend_send_amount_valuef649a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [end_send_amount_valuef649aProps,setend_send_amount_valuef649aProps] = React.useState<any>({}) 
   const [up_to_withdrawal_text60c7d,setup_to_withdrawal_text60c7d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [up_to_withdrawal_text60c7dProps,setup_to_withdrawal_text60c7dProps] = React.useState<any>({}) 
   const [withdrawal_currency_value67c6d,setwithdrawal_currency_value67c6d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdrawal_currency_value67c6dProps,setwithdrawal_currency_value67c6dProps] = React.useState<any>({}) 
   const [withdrawal_amount_valueb3014,setwithdrawal_amount_valueb3014] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdrawal_amount_valueb3014Props,setwithdrawal_amount_valueb3014Props] = React.useState<any>({}) 
   const [up_to_transfer_textb18f2,setup_to_transfer_textb18f2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [up_to_transfer_textb18f2Props,setup_to_transfer_textb18f2Props] = React.useState<any>({}) 
   const [transfer_currency_valuedb513,settransfer_currency_valuedb513] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transfer_currency_valuedb513Props,settransfer_currency_valuedb513Props] = React.useState<any>({}) 
   const [transfer_amount_value4c12b,settransfer_amount_value4c12b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transfer_amount_value4c12bProps,settransfer_amount_value4c12bProps] = React.useState<any>({}) 
   const [withdraw_home_icon76845,setwithdraw_home_icon76845] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_home_icon76845Props,setwithdraw_home_icon76845Props] = React.useState<any>({}) 
   const [withdraw_cash_home_text5ce73,setwithdraw_cash_home_text5ce73] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_home_text5ce73Props,setwithdraw_cash_home_text5ce73Props] = React.useState<any>({}) 
   const [at_an_agent_near_you_home_textc2996,setat_an_agent_near_you_home_textc2996] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [at_an_agent_near_you_home_textc2996Props,setat_an_agent_near_you_home_textc2996Props] = React.useState<any>({}) 
   const [send_home_icon35db9,setsend_home_icon35db9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_home_icon35db9Props,setsend_home_icon35db9Props] = React.useState<any>({}) 
   const [send_money_home_textaeb2d,setsend_money_home_textaeb2d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_money_home_textaeb2dProps,setsend_money_home_textaeb2dProps] = React.useState<any>({}) 
   const [to_another_wallet_home_text590b5,setto_another_wallet_home_text590b5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [to_another_wallet_home_text590b5Props,setto_another_wallet_home_text590b5Props] = React.useState<any>({}) 
   const [approval_home_iconaab7b,setapproval_home_iconaab7b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [approval_home_iconaab7bProps,setapproval_home_iconaab7bProps] = React.useState<any>({}) 
   const [approval_requests_home_textd5448,setapproval_requests_home_textd5448] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [approval_requests_home_textd5448Props,setapproval_requests_home_textd5448Props] = React.useState<any>({}) 
   const [waiting_home_text62b23,setwaiting_home_text62b23] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [waiting_home_text62b23Props,setwaiting_home_text62b23Props] = React.useState<any>({}) 
   const [all_transaction_home_icon89251,setall_transaction_home_icon89251] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [all_transaction_home_icon89251Props,setall_transaction_home_icon89251Props] = React.useState<any>({}) 
   const [all_transaction_home_text6fb02,setall_transaction_home_text6fb02] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [all_transaction_home_text6fb02Props,setall_transaction_home_text6fb02Props] = React.useState<any>({}) 
   const [lookup_and_journeys_home_text67b59,setlookup_and_journeys_home_text67b59] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [lookup_and_journeys_home_text67b59Props,setlookup_and_journeys_home_text67b59Props] = React.useState<any>({}) 
   const [date_range_text0fc73,setdate_range_text0fc73] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_range_text0fc73Props,setdate_range_text0fc73Props] = React.useState<any>({}) 
   const [transaction_type_texta2655,settransaction_type_texta2655] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_type_texta2655Props,settransaction_type_texta2655Props] = React.useState<any>({}) 
   const [status_text7a7bd,setstatus_text7a7bd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_text7a7bdProps,setstatus_text7a7bdProps] = React.useState<any>({}) 
   const [date_range_combobox94fcf,setdate_range_combobox94fcf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_range_combobox94fcfProps,setdate_range_combobox94fcfProps] = React.useState<any>({}) 
   const [transaction_type_combobox3ea1b,settransaction_type_combobox3ea1b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_type_combobox3ea1bProps,settransaction_type_combobox3ea1bProps] = React.useState<any>({}) 
   const [status_combobox46647,setstatus_combobox46647] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_combobox46647Props,setstatus_combobox46647Props] = React.useState<any>({}) 
   const [reset_filters_button83147,setreset_filters_button83147] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [reset_filters_button83147Props,setreset_filters_button83147Props] = React.useState<any>({}) 
   const [total_textb9702,settotal_textb9702] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_textb9702Props,settotal_textb9702Props] = React.useState<any>({}) 
   const [total_count_valued4a0e,settotal_count_valued4a0e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_count_valued4a0eProps,settotal_count_valued4a0eProps] = React.useState<any>({}) 
   const [total_currency_text01323,settotal_currency_text01323] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_currency_text01323Props,settotal_currency_text01323Props] = React.useState<any>({}) 
   const [total_amount_value94b4e,settotal_amount_value94b4e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_amount_value94b4eProps,settotal_amount_value94b4eProps] = React.useState<any>({}) 
   const [successful_texta83f0,setsuccessful_texta83f0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_texta83f0Props,setsuccessful_texta83f0Props] = React.useState<any>({}) 
   const [successful_count_value40cb6,setsuccessful_count_value40cb6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_count_value40cb6Props,setsuccessful_count_value40cb6Props] = React.useState<any>({}) 
   const [successful_currency_textffd88,setsuccessful_currency_textffd88] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_currency_textffd88Props,setsuccessful_currency_textffd88Props] = React.useState<any>({}) 
   const [successful_amount_value4bf25,setsuccessful_amount_value4bf25] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_amount_value4bf25Props,setsuccessful_amount_value4bf25Props] = React.useState<any>({}) 
   const [failed_text89941,setfailed_text89941] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_text89941Props,setfailed_text89941Props] = React.useState<any>({}) 
   const [failed_count_valuedea61,setfailed_count_valuedea61] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_count_valuedea61Props,setfailed_count_valuedea61Props] = React.useState<any>({}) 
   const [failed_currency_text31c95,setfailed_currency_text31c95] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_currency_text31c95Props,setfailed_currency_text31c95Props] = React.useState<any>({}) 
   const [failed_amont_value45f34,setfailed_amont_value45f34] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_amont_value45f34Props,setfailed_amont_value45f34Props] = React.useState<any>({}) 
   const [pending_text6510c,setpending_text6510c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_text6510cProps,setpending_text6510cProps] = React.useState<any>({}) 
   const [pending_count_valuea92c7,setpending_count_valuea92c7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_count_valuea92c7Props,setpending_count_valuea92c7Props] = React.useState<any>({}) 
   const [pending_currency_text8bb08,setpending_currency_text8bb08] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_currency_text8bb08Props,setpending_currency_text8bb08Props] = React.useState<any>({}) 
   const [pending_amount_value39f7d,setpending_amount_value39f7d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_amount_value39f7dProps,setpending_amount_value39f7dProps] = React.useState<any>({}) 
   const [returned_text0e243,setreturned_text0e243] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_text0e243Props,setreturned_text0e243Props] = React.useState<any>({}) 
   const [returned_count_value44200,setreturned_count_value44200] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_count_value44200Props,setreturned_count_value44200Props] = React.useState<any>({}) 
   const [returned_currency_textf6e5b,setreturned_currency_textf6e5b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_currency_textf6e5bProps,setreturned_currency_textf6e5bProps] = React.useState<any>({}) 
   const [returned_amount_value0715d,setreturned_amount_value0715d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_amount_value0715dProps,setreturned_amount_value0715dProps] = React.useState<any>({}) 
   const [bar_chart_labela7e3e,setbar_chart_labela7e3e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bar_chart_labela7e3eProps,setbar_chart_labela7e3eProps] = React.useState<any>({}) 
   const [transaction_barchartd2b5f,settransaction_barchartd2b5f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_barchartd2b5fProps,settransaction_barchartd2b5fProps] = React.useState<any>({}) 
   const [status_mix_label82d4d,setstatus_mix_label82d4d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_mix_label82d4dProps,setstatus_mix_label82d4dProps] = React.useState<any>({}) 
   const [piecharted4f6,setpiecharted4f6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [piecharted4f6Props,setpiecharted4f6Props] = React.useState<any>({}) 
   const [recent_transactions_label65728,setrecent_transactions_label65728] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_transactions_label65728Props,setrecent_transactions_label65728Props] = React.useState<any>({}) 
   const [recent_transactions_view_all_button9dad6,setrecent_transactions_view_all_button9dad6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_transactions_view_all_button9dad6Props,setrecent_transactions_view_all_button9dad6Props] = React.useState<any>({}) 
   const [recent_tran_textb9c6a,setrecent_tran_textb9c6a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_tran_textb9c6aProps,setrecent_tran_textb9c6aProps] = React.useState<any>({}) 
   const [recent_tran_amount_text4f7d8,setrecent_tran_amount_text4f7d8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_tran_amount_text4f7d8Props,setrecent_tran_amount_text4f7d8Props] = React.useState<any>({}) 
   const [recent_tran_process_status_text45c2a,setrecent_tran_process_status_text45c2a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_tran_process_status_text45c2aProps,setrecent_tran_process_status_text45c2aProps] = React.useState<any>({}) 
   const [recent_tran_id_textee6f8,setrecent_tran_id_textee6f8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_tran_id_textee6f8Props,setrecent_tran_id_textee6f8Props] = React.useState<any>({}) 
   const [recent_tran_date_text114a9,setrecent_tran_date_text114a9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_tran_date_text114a9Props,setrecent_tran_date_text114a9Props] = React.useState<any>({}) 
   const [withdraw_cash_textf17eb,setwithdraw_cash_textf17eb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_textf17ebProps,setwithdraw_cash_textf17ebProps] = React.useState<any>({}) 
   const [withdraw_cash_content_text194e8,setwithdraw_cash_content_text194e8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_content_text194e8Props,setwithdraw_cash_content_text194e8Props] = React.useState<any>({}) 
   const [withdraw_cash_at_anagent_text9ad0e,setwithdraw_cash_at_anagent_text9ad0e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_at_anagent_text9ad0eProps,setwithdraw_cash_at_anagent_text9ad0eProps] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_text28232,setwithdraw_cash_from_wallet_text28232] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_text28232Props,setwithdraw_cash_from_wallet_text28232Props] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_name_value67c62,setwithdraw_cash_from_wallet_name_value67c62] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_name_value67c62Props,setwithdraw_cash_from_wallet_name_value67c62Props] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_moblie_value30bb1,setwithdraw_cash_from_wallet_moblie_value30bb1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_moblie_value30bb1Props,setwithdraw_cash_from_wallet_moblie_value30bb1Props] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_balance_text49b24,setwithdraw_cash_from_wallet_balance_text49b24] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_balance_text49b24Props,setwithdraw_cash_from_wallet_balance_text49b24Props] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_currency_texte53e2,setwithdraw_cash_from_wallet_currency_texte53e2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_currency_texte53e2Props,setwithdraw_cash_from_wallet_currency_texte53e2Props] = React.useState<any>({}) 
   const [withdraw_cash_from_wallet_amount_value524d1,setwithdraw_cash_from_wallet_amount_value524d1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_from_wallet_amount_value524d1Props,setwithdraw_cash_from_wallet_amount_value524d1Props] = React.useState<any>({}) 
   const [withdraw_cash_agent_till_code_text2cf97,setwithdraw_cash_agent_till_code_text2cf97] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_agent_till_code_text2cf97Props,setwithdraw_cash_agent_till_code_text2cf97Props] = React.useState<any>({}) 
   const [withdraw_cash_agent_till_code_comboboxeb499,setwithdraw_cash_agent_till_code_comboboxeb499] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_agent_till_code_comboboxeb499Props,setwithdraw_cash_agent_till_code_comboboxeb499Props] = React.useState<any>({}) 
   const [withdraw_cash_agent_till_code_content_textc508e,setwithdraw_cash_agent_till_code_content_textc508e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_agent_till_code_content_textc508eProps,setwithdraw_cash_agent_till_code_content_textc508eProps] = React.useState<any>({}) 
   const [withdraw_cash_amount_to_withdraw_texta4a36,setwithdraw_cash_amount_to_withdraw_texta4a36] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_amount_to_withdraw_texta4a36Props,setwithdraw_cash_amount_to_withdraw_texta4a36Props] = React.useState<any>({}) 
   const [withdraw_cash_amount_to_withdraw_amount_value974c8,setwithdraw_cash_amount_to_withdraw_amount_value974c8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_amount_to_withdraw_amount_value974c8Props,setwithdraw_cash_amount_to_withdraw_amount_value974c8Props] = React.useState<any>({}) 
   const [withdraw_cash_amount_to_withdraw_currency_text019a7,setwithdraw_cash_amount_to_withdraw_currency_text019a7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_amount_to_withdraw_currency_text019a7Props,setwithdraw_cash_amount_to_withdraw_currency_text019a7Props] = React.useState<any>({}) 
   const [withdraw_cash_review_withdrawal_button2c40d,setwithdraw_cash_review_withdrawal_button2c40d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_withdrawal_button2c40dProps,setwithdraw_cash_review_withdrawal_button2c40dProps] = React.useState<any>({}) 
   const [customwidgetc5320,setcustomwidgetc5320] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidgetc5320Props,setcustomwidgetc5320Props] = React.useState<any>({}) 
   const [cust_customwidget949f2,setcust_customwidget949f2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cust_customwidget949f2Props,setcust_customwidget949f2Props] = React.useState<any>({}) 
   const [withdraw_cash_review_withdraw_cash_textb12aa,setwithdraw_cash_review_withdraw_cash_textb12aa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_withdraw_cash_textb12aaProps,setwithdraw_cash_review_withdraw_cash_textb12aaProps] = React.useState<any>({}) 
   const [withdraw_cash_review_withdraw_at_text814dd,setwithdraw_cash_review_withdraw_at_text814dd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_withdraw_at_text814ddProps,setwithdraw_cash_review_withdraw_at_text814ddProps] = React.useState<any>({}) 
   const [withdraw_cash_review_legal_name_valuebcfd8,setwithdraw_cash_review_legal_name_valuebcfd8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_legal_name_valuebcfd8Props,setwithdraw_cash_review_legal_name_valuebcfd8Props] = React.useState<any>({}) 
   const [withdraw_cash_review_till_text17afc,setwithdraw_cash_review_till_text17afc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_till_text17afcProps,setwithdraw_cash_review_till_text17afcProps] = React.useState<any>({}) 
   const [withdraw_cash_review_agent_code_value15e3d,setwithdraw_cash_review_agent_code_value15e3d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_agent_code_value15e3dProps,setwithdraw_cash_review_agent_code_value15e3dProps] = React.useState<any>({}) 
   const [withdraw_cash_review_location_text52cc0,setwithdraw_cash_review_location_text52cc0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_location_text52cc0Props,setwithdraw_cash_review_location_text52cc0Props] = React.useState<any>({}) 
   const [withdraw_cash_review_physical_address_value4aa65,setwithdraw_cash_review_physical_address_value4aa65] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_physical_address_value4aa65Props,setwithdraw_cash_review_physical_address_value4aa65Props] = React.useState<any>({}) 
   const [withdraw_cash_review_town_value5c30c,setwithdraw_cash_review_town_value5c30c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_town_value5c30cProps,setwithdraw_cash_review_town_value5c30cProps] = React.useState<any>({}) 
   const [withdraw_cash_review_amount_text056b8,setwithdraw_cash_review_amount_text056b8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_amount_text056b8Props,setwithdraw_cash_review_amount_text056b8Props] = React.useState<any>({}) 
   const [withdraw_cash_review_amount_currency_text6709b,setwithdraw_cash_review_amount_currency_text6709b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_amount_currency_text6709bProps,setwithdraw_cash_review_amount_currency_text6709bProps] = React.useState<any>({}) 
   const [withdraw_cash_review_amount_amount_valuee0bc7,setwithdraw_cash_review_amount_amount_valuee0bc7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_amount_amount_valuee0bc7Props,setwithdraw_cash_review_amount_amount_valuee0bc7Props] = React.useState<any>({}) 
   const [withdraw_cash_review_fee_text22e12,setwithdraw_cash_review_fee_text22e12] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_fee_text22e12Props,setwithdraw_cash_review_fee_text22e12Props] = React.useState<any>({}) 
   const [withdraw_cash_review_fee_currency_text6032f,setwithdraw_cash_review_fee_currency_text6032f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_fee_currency_text6032fProps,setwithdraw_cash_review_fee_currency_text6032fProps] = React.useState<any>({}) 
   const [withdraw_cash_review_fee_amount_value9fef7,setwithdraw_cash_review_fee_amount_value9fef7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_fee_amount_value9fef7Props,setwithdraw_cash_review_fee_amount_value9fef7Props] = React.useState<any>({}) 
   const [withdraw_cash_review_tax_text2e07e,setwithdraw_cash_review_tax_text2e07e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_tax_text2e07eProps,setwithdraw_cash_review_tax_text2e07eProps] = React.useState<any>({}) 
   const [withdraw_cash_review_tax_currency_text2e507,setwithdraw_cash_review_tax_currency_text2e507] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_tax_currency_text2e507Props,setwithdraw_cash_review_tax_currency_text2e507Props] = React.useState<any>({}) 
   const [withdraw_cash_review_tax_amount_value4cab5,setwithdraw_cash_review_tax_amount_value4cab5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_tax_amount_value4cab5Props,setwithdraw_cash_review_tax_amount_value4cab5Props] = React.useState<any>({}) 
   const [withdraw_cash_review_dividerb956b,setwithdraw_cash_review_dividerb956b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_dividerb956bProps,setwithdraw_cash_review_dividerb956bProps] = React.useState<any>({}) 
   const [withdraw_cash_review_total_you_pay_text90a7f,setwithdraw_cash_review_total_you_pay_text90a7f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_total_you_pay_text90a7fProps,setwithdraw_cash_review_total_you_pay_text90a7fProps] = React.useState<any>({}) 
   const [withdraw_cash_review_total_currency_text52364,setwithdraw_cash_review_total_currency_text52364] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_total_currency_text52364Props,setwithdraw_cash_review_total_currency_text52364Props] = React.useState<any>({}) 
   const [withdraw_cash_review_total_amount_value06421,setwithdraw_cash_review_total_amount_value06421] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_total_amount_value06421Props,setwithdraw_cash_review_total_amount_value06421Props] = React.useState<any>({}) 
   const [withdraw_cash_review_edit_details_button2c2b4,setwithdraw_cash_review_edit_details_button2c2b4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_edit_details_button2c2b4Props,setwithdraw_cash_review_edit_details_button2c2b4Props] = React.useState<any>({}) 
   const [withdraw_cash_review_confirm_buttoncbfd7,setwithdraw_cash_review_confirm_buttoncbfd7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_review_confirm_buttoncbfd7Props,setwithdraw_cash_review_confirm_buttoncbfd7Props] = React.useState<any>({}) 
   const [withdraw_cash_pin_enter_text77e64,setwithdraw_cash_pin_enter_text77e64] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_enter_text77e64Props,setwithdraw_cash_pin_enter_text77e64Props] = React.useState<any>({}) 
   const [withdraw_cash_pin_currency_textb5e36,setwithdraw_cash_pin_currency_textb5e36] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_currency_textb5e36Props,setwithdraw_cash_pin_currency_textb5e36Props] = React.useState<any>({}) 
   const [withdraw_cash_pin_amount_text96963,setwithdraw_cash_pin_amount_text96963] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_amount_text96963Props,setwithdraw_cash_pin_amount_text96963Props] = React.useState<any>({}) 
   const [withdraw_cash_your_pin_currency_textf0174,setwithdraw_cash_your_pin_currency_textf0174] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_your_pin_currency_textf0174Props,setwithdraw_cash_your_pin_currency_textf0174Props] = React.useState<any>({}) 
   const [withdraw_cash_pin_digits_text8ee7d,setwithdraw_cash_pin_digits_text8ee7d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_digits_text8ee7dProps,setwithdraw_cash_pin_digits_text8ee7dProps] = React.useState<any>({}) 
   const [withdraw_cash_pin_back_button7e640,setwithdraw_cash_pin_back_button7e640] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_back_button7e640Props,setwithdraw_cash_pin_back_button7e640Props] = React.useState<any>({}) 
   const [withdraw_cash_pin_confirm_payment_button810cb,setwithdraw_cash_pin_confirm_payment_button810cb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_pin_confirm_payment_button810cbProps,setwithdraw_cash_pin_confirm_payment_button810cbProps] = React.useState<any>({}) 
   const [transaction_look_up_texta95dd,settransaction_look_up_texta95dd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_look_up_texta95ddProps,settransaction_look_up_texta95ddProps] = React.useState<any>({}) 
   const [transaction_look_up_content_texteb346,settransaction_look_up_content_texteb346] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_look_up_content_texteb346Props,settransaction_look_up_content_texteb346Props] = React.useState<any>({}) 
   const [view_all_referencecd9c4,setview_all_referencecd9c4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_referencecd9c4Props,setview_all_referencecd9c4Props] = React.useState<any>({}) 
   const [view_all_date_and_timed4eee,setview_all_date_and_timed4eee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_date_and_timed4eeeProps,setview_all_date_and_timed4eeeProps] = React.useState<any>({}) 
   const [view_all_type4a499,setview_all_type4a499] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_type4a499Props,setview_all_type4a499Props] = React.useState<any>({}) 
   const [view_all_senderda0f2,setview_all_senderda0f2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_senderda0f2Props,setview_all_senderda0f2Props] = React.useState<any>({}) 
   const [view_all_beneficiaryb43cc,setview_all_beneficiaryb43cc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_beneficiaryb43ccProps,setview_all_beneficiaryb43ccProps] = React.useState<any>({}) 
   const [view_all_amount860a0,setview_all_amount860a0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_amount860a0Props,setview_all_amount860a0Props] = React.useState<any>({}) 
   const [view_all_process_status8407b,setview_all_process_status8407b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_process_status8407bProps,setview_all_process_status8407bProps] = React.useState<any>({}) 
   const [success_referenceb237b,setsuccess_referenceb237b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_referenceb237bProps,setsuccess_referenceb237bProps] = React.useState<any>({}) 
   const [success_date_and_timeac372,setsuccess_date_and_timeac372] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_date_and_timeac372Props,setsuccess_date_and_timeac372Props] = React.useState<any>({}) 
   const [success_all_type473fd,setsuccess_all_type473fd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_all_type473fdProps,setsuccess_all_type473fdProps] = React.useState<any>({}) 
   const [success_sendere2987,setsuccess_sendere2987] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_sendere2987Props,setsuccess_sendere2987Props] = React.useState<any>({}) 
   const [success_beneficiary9f5f5,setsuccess_beneficiary9f5f5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_beneficiary9f5f5Props,setsuccess_beneficiary9f5f5Props] = React.useState<any>({}) 
   const [success_amount87cec,setsuccess_amount87cec] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_amount87cecProps,setsuccess_amount87cecProps] = React.useState<any>({}) 
   const [success_process_statusba406,setsuccess_process_statusba406] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_process_statusba406Props,setsuccess_process_statusba406Props] = React.useState<any>({}) 
   const [failure_reference29370,setfailure_reference29370] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_reference29370Props,setfailure_reference29370Props] = React.useState<any>({}) 
   const [failure_date_and_time09c14,setfailure_date_and_time09c14] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_date_and_time09c14Props,setfailure_date_and_time09c14Props] = React.useState<any>({}) 
   const [failure_typec2c69,setfailure_typec2c69] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_typec2c69Props,setfailure_typec2c69Props] = React.useState<any>({}) 
   const [failure_sender8ed8a,setfailure_sender8ed8a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_sender8ed8aProps,setfailure_sender8ed8aProps] = React.useState<any>({}) 
   const [failure_beneficiary58ef3,setfailure_beneficiary58ef3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_beneficiary58ef3Props,setfailure_beneficiary58ef3Props] = React.useState<any>({}) 
   const [failure_amount49cc6,setfailure_amount49cc6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_amount49cc6Props,setfailure_amount49cc6Props] = React.useState<any>({}) 
   const [failure_process_status4c1a2,setfailure_process_status4c1a2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_process_status4c1a2Props,setfailure_process_status4c1a2Props] = React.useState<any>({}) 
   const [return_referencef5029,setreturn_referencef5029] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_referencef5029Props,setreturn_referencef5029Props] = React.useState<any>({}) 
   const [return_date_and_time01e22,setreturn_date_and_time01e22] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_date_and_time01e22Props,setreturn_date_and_time01e22Props] = React.useState<any>({}) 
   const [return_typee2b4a,setreturn_typee2b4a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_typee2b4aProps,setreturn_typee2b4aProps] = React.useState<any>({}) 
   const [return_sender14f3c,setreturn_sender14f3c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_sender14f3cProps,setreturn_sender14f3cProps] = React.useState<any>({}) 
   const [return_beneficiaryc0511,setreturn_beneficiaryc0511] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_beneficiaryc0511Props,setreturn_beneficiaryc0511Props] = React.useState<any>({}) 
   const [return_amount16514,setreturn_amount16514] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_amount16514Props,setreturn_amount16514Props] = React.useState<any>({}) 
   const [return_process_statusbed3e,setreturn_process_statusbed3e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_process_statusbed3eProps,setreturn_process_statusbed3eProps] = React.useState<any>({}) 
   const [agent_dashboard_text0c0ee,setagent_dashboard_text0c0ee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agent_dashboard_text0c0eeProps,setagent_dashboard_text0c0eeProps] = React.useState<any>({}) 
   const [home_title_text96afa,sethome_title_text96afa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [home_title_text96afaProps,sethome_title_text96afaProps] = React.useState<any>({}) 
   const [current_date_text94ee4,setcurrent_date_text94ee4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [current_date_text94ee4Props,setcurrent_date_text94ee4Props] = React.useState<any>({}) 
   const [available_balance_text4b72d,setavailable_balance_text4b72d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_text4b72dProps,setavailable_balance_text4b72dProps] = React.useState<any>({}) 
   const [till_value_bind_text30196,settill_value_bind_text30196] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [till_value_bind_text30196Props,settill_value_bind_text30196Props] = React.useState<any>({}) 
   const [available_balance_currency_valued156d,setavailable_balance_currency_valued156d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_currency_valued156dProps,setavailable_balance_currency_valued156dProps] = React.useState<any>({}) 
   const [available_balance_amount_value1714a,setavailable_balance_amount_value1714a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance_amount_value1714aProps,setavailable_balance_amount_value1714aProps] = React.useState<any>({}) 
   const [send_textb4952,setsend_textb4952] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_textb4952Props,setsend_textb4952Props] = React.useState<any>({}) 
   const [with_dralwel_textd5abc,setwith_dralwel_textd5abc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [with_dralwel_textd5abcProps,setwith_dralwel_textd5abcProps] = React.useState<any>({}) 
   const [transfer_texte3ae6,settransfer_texte3ae6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transfer_texte3ae6Props,settransfer_texte3ae6Props] = React.useState<any>({}) 
   const [start_send_currency_value69b6e,setstart_send_currency_value69b6e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [start_send_currency_value69b6eProps,setstart_send_currency_value69b6eProps] = React.useState<any>({}) 
   const [end_send_amount_value9bd67,setend_send_amount_value9bd67] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [end_send_amount_value9bd67Props,setend_send_amount_value9bd67Props] = React.useState<any>({}) 
   const [withdrawal_currency_value557df,setwithdrawal_currency_value557df] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdrawal_currency_value557dfProps,setwithdrawal_currency_value557dfProps] = React.useState<any>({}) 
   const [withdrawal_amount_valuef06d6,setwithdrawal_amount_valuef06d6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdrawal_amount_valuef06d6Props,setwithdrawal_amount_valuef06d6Props] = React.useState<any>({}) 
   const [up_to_transfer_text7eb60,setup_to_transfer_text7eb60] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [up_to_transfer_text7eb60Props,setup_to_transfer_text7eb60Props] = React.useState<any>({}) 
   const [withdraw_icone9feb,setwithdraw_icone9feb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_icone9febProps,setwithdraw_icone9febProps] = React.useState<any>({}) 
   const [withdraw_cash_text5dd9a,setwithdraw_cash_text5dd9a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [withdraw_cash_text5dd9aProps,setwithdraw_cash_text5dd9aProps] = React.useState<any>({}) 
   const [at_an_agent_near_you_text8509b,setat_an_agent_near_you_text8509b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [at_an_agent_near_you_text8509bProps,setat_an_agent_near_you_text8509bProps] = React.useState<any>({}) 
   const [send_iconaa0ba,setsend_iconaa0ba] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_iconaa0baProps,setsend_iconaa0baProps] = React.useState<any>({}) 
   const [send_money_text4b2c5,setsend_money_text4b2c5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_money_text4b2c5Props,setsend_money_text4b2c5Props] = React.useState<any>({}) 
   const [to_another_wallet_textb54ec,setto_another_wallet_textb54ec] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [to_another_wallet_textb54ecProps,setto_another_wallet_textb54ecProps] = React.useState<any>({}) 
   const [all_transaction_icon1df92,setall_transaction_icon1df92] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [all_transaction_icon1df92Props,setall_transaction_icon1df92Props] = React.useState<any>({}) 
   const [all_transaction_text545f8,setall_transaction_text545f8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [all_transaction_text545f8Props,setall_transaction_text545f8Props] = React.useState<any>({}) 
   const [lookup_and_journeys_text3a42b,setlookup_and_journeys_text3a42b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [lookup_and_journeys_text3a42bProps,setlookup_and_journeys_text3a42bProps] = React.useState<any>({}) 
   const [approval_iconce8f5,setapproval_iconce8f5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [approval_iconce8f5Props,setapproval_iconce8f5Props] = React.useState<any>({}) 
   const [approval_requests_text14d9c,setapproval_requests_text14d9c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [approval_requests_text14d9cProps,setapproval_requests_text14d9cProps] = React.useState<any>({}) 
   const [waiting_text09d8b,setwaiting_text09d8b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [waiting_text09d8bProps,setwaiting_text09d8bProps] = React.useState<any>({}) 
   const [date_range_text43e85,setdate_range_text43e85] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_range_text43e85Props,setdate_range_text43e85Props] = React.useState<any>({}) 
   const [transaction_type_textd1cd5,settransaction_type_textd1cd5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_type_textd1cd5Props,settransaction_type_textd1cd5Props] = React.useState<any>({}) 
   const [status_text9ed1f,setstatus_text9ed1f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_text9ed1fProps,setstatus_text9ed1fProps] = React.useState<any>({}) 
   const [date_range_combobox8bf80,setdate_range_combobox8bf80] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_range_combobox8bf80Props,setdate_range_combobox8bf80Props] = React.useState<any>({}) 
   const [transaction_type_comboboxe7b4c,settransaction_type_comboboxe7b4c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_type_comboboxe7b4cProps,settransaction_type_comboboxe7b4cProps] = React.useState<any>({}) 
   const [status_combobox58de9,setstatus_combobox58de9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_combobox58de9Props,setstatus_combobox58de9Props] = React.useState<any>({}) 
   const [reset_filters_buttona7c25,setreset_filters_buttona7c25] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [reset_filters_buttona7c25Props,setreset_filters_buttona7c25Props] = React.useState<any>({}) 
   const [total_text01d43,settotal_text01d43] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_text01d43Props,settotal_text01d43Props] = React.useState<any>({}) 
   const [total_count_value774b0,settotal_count_value774b0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_count_value774b0Props,settotal_count_value774b0Props] = React.useState<any>({}) 
   const [total_currency_textc3655,settotal_currency_textc3655] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_currency_textc3655Props,settotal_currency_textc3655Props] = React.useState<any>({}) 
   const [total_amount_value009aa,settotal_amount_value009aa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_amount_value009aaProps,settotal_amount_value009aaProps] = React.useState<any>({}) 
   const [successful_text62f5e,setsuccessful_text62f5e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_text62f5eProps,setsuccessful_text62f5eProps] = React.useState<any>({}) 
   const [successful_count_value53b96,setsuccessful_count_value53b96] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_count_value53b96Props,setsuccessful_count_value53b96Props] = React.useState<any>({}) 
   const [successful_currency_text846ec,setsuccessful_currency_text846ec] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_currency_text846ecProps,setsuccessful_currency_text846ecProps] = React.useState<any>({}) 
   const [successful_amount_value5721e,setsuccessful_amount_value5721e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [successful_amount_value5721eProps,setsuccessful_amount_value5721eProps] = React.useState<any>({}) 
   const [failed_texta2d39,setfailed_texta2d39] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_texta2d39Props,setfailed_texta2d39Props] = React.useState<any>({}) 
   const [failed_count_valued27be,setfailed_count_valued27be] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_count_valued27beProps,setfailed_count_valued27beProps] = React.useState<any>({}) 
   const [failed_currency_textff4b9,setfailed_currency_textff4b9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_currency_textff4b9Props,setfailed_currency_textff4b9Props] = React.useState<any>({}) 
   const [failed_amont_value33197,setfailed_amont_value33197] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failed_amont_value33197Props,setfailed_amont_value33197Props] = React.useState<any>({}) 
   const [pending_text9cde2,setpending_text9cde2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_text9cde2Props,setpending_text9cde2Props] = React.useState<any>({}) 
   const [pending_count_value12136,setpending_count_value12136] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_count_value12136Props,setpending_count_value12136Props] = React.useState<any>({}) 
   const [pending_currency_text323d9,setpending_currency_text323d9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_currency_text323d9Props,setpending_currency_text323d9Props] = React.useState<any>({}) 
   const [pending_amount_valuec24a3,setpending_amount_valuec24a3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pending_amount_valuec24a3Props,setpending_amount_valuec24a3Props] = React.useState<any>({}) 
   const [returned_text51ea1,setreturned_text51ea1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_text51ea1Props,setreturned_text51ea1Props] = React.useState<any>({}) 
   const [returned_count_value80eef,setreturned_count_value80eef] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_count_value80eefProps,setreturned_count_value80eefProps] = React.useState<any>({}) 
   const [returned_currency_textfe5da,setreturned_currency_textfe5da] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_currency_textfe5daProps,setreturned_currency_textfe5daProps] = React.useState<any>({}) 
   const [returned_amount_value45c0e,setreturned_amount_value45c0e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [returned_amount_value45c0eProps,setreturned_amount_value45c0eProps] = React.useState<any>({}) 
   const [bar_chart_label47b6d,setbar_chart_label47b6d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bar_chart_label47b6dProps,setbar_chart_label47b6dProps] = React.useState<any>({}) 
   const [transaction_barchartf5611,settransaction_barchartf5611] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_barchartf5611Props,settransaction_barchartf5611Props] = React.useState<any>({}) 
   const [status_mix_labele0179,setstatus_mix_labele0179] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_mix_labele0179Props,setstatus_mix_labele0179Props] = React.useState<any>({}) 
   const [piechart25408,setpiechart25408] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [piechart25408Props,setpiechart25408Props] = React.useState<any>({}) 
   const [recent_transactions_label0e49b,setrecent_transactions_label0e49b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_transactions_label0e49bProps,setrecent_transactions_label0e49bProps] = React.useState<any>({}) 
   const [recent_transactions_view_all_button2d297,setrecent_transactions_view_all_button2d297] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [recent_transactions_view_all_button2d297Props,setrecent_transactions_view_all_button2d297Props] = React.useState<any>({}) 
   const [tran_cr_amount_text2c45b,settran_cr_amount_text2c45b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_cr_amount_text2c45bProps,settran_cr_amount_text2c45bProps] = React.useState<any>({}) 
   const [tran_category_text7101c,settran_category_text7101c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_category_text7101cProps,settran_category_text7101cProps] = React.useState<any>({}) 
   const [tran_created_date_text6ba94,settran_created_date_text6ba94] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_created_date_text6ba94Props,settran_created_date_text6ba94Props] = React.useState<any>({}) 
   const [tran_id_text7e99e,settran_id_text7e99e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_id_text7e99eProps,settran_id_text7e99eProps] = React.useState<any>({}) 
   const [tran_process_status_text8839e,settran_process_status_text8839e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_process_status_text8839eProps,settran_process_status_text8839eProps] = React.useState<any>({}) 
   const [cash_in_text7cf81,setcash_in_text7cf81] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_in_text7cf81Props,setcash_in_text7cf81Props] = React.useState<any>({}) 
   const [cash_in_title_textc575e,setcash_in_title_textc575e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_in_title_textc575eProps,setcash_in_title_textc575eProps] = React.useState<any>({}) 
   const [cash_in_cust_text0544a,setcash_in_cust_text0544a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_in_cust_text0544aProps,setcash_in_cust_text0544aProps] = React.useState<any>({}) 
   const [legal_name_text7800e,setlegal_name_text7800e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [legal_name_text7800eProps,setlegal_name_text7800eProps] = React.useState<any>({}) 
   const [banda_enterprise2_text136ba,setbanda_enterprise2_text136ba] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [banda_enterprise2_text136baProps,setbanda_enterprise2_text136baProps] = React.useState<any>({}) 
   const [trading_name_text3e48c,settrading_name_text3e48c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trading_name_text3e48cProps,settrading_name_text3e48cProps] = React.useState<any>({}) 
   const [agent_float_name_text4520c,setagent_float_name_text4520c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agent_float_name_text4520cProps,setagent_float_name_text4520cProps] = React.useState<any>({}) 
   const [available_balance1_amount_value59dee,setavailable_balance1_amount_value59dee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [available_balance1_amount_value59deeProps,setavailable_balance1_amount_value59deeProps] = React.useState<any>({}) 
   const [customer_number_dropdown98bdf,setcustomer_number_dropdown98bdf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customer_number_dropdown98bdfProps,setcustomer_number_dropdown98bdfProps] = React.useState<any>({}) 
   const [check_cust_id_textb10fa,setcheck_cust_id_textb10fa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_cust_id_textb10faProps,setcheck_cust_id_textb10faProps] = React.useState<any>({}) 
   const [cash_recevide_from_cus_textf5dc8,setcash_recevide_from_cus_textf5dc8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_recevide_from_cus_textf5dc8Props,setcash_recevide_from_cus_textf5dc8Props] = React.useState<any>({}) 
   const [cash_recevied_texteaa1b,setcash_recevied_texteaa1b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_recevied_texteaa1bProps,setcash_recevied_texteaa1bProps] = React.useState<any>({}) 
   const [review_cash_in6701a,setreview_cash_in6701a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [review_cash_in6701aProps,setreview_cash_in6701aProps] = React.useState<any>({}) 
   const [customwidget8a23d,setcustomwidget8a23d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidget8a23dProps,setcustomwidget8a23dProps] = React.useState<any>({}) 
   const [cust_customwidget62d70,setcust_customwidget62d70] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cust_customwidget62d70Props,setcust_customwidget62d70Props] = React.useState<any>({}) 
   const [review_name_texte9f94,setreview_name_texte9f94] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [review_name_texte9f94Props,setreview_name_texte9f94Props] = React.useState<any>({}) 
   const [custome_label5cef3,setcustome_label5cef3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [custome_label5cef3Props,setcustome_label5cef3Props] = React.useState<any>({}) 
   const [customer_name_text73aa4,setcustomer_name_text73aa4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customer_name_text73aa4Props,setcustomer_name_text73aa4Props] = React.useState<any>({}) 
   const [initiated_by_label5d92b,setinitiated_by_label5d92b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [initiated_by_label5d92bProps,setinitiated_by_label5d92bProps] = React.useState<any>({}) 
   const [trading_name_text658bf,settrading_name_text658bf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trading_name_text658bfProps,settrading_name_text658bfProps] = React.useState<any>({}) 
   const [trading_name_agent_text521f2,settrading_name_agent_text521f2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trading_name_agent_text521f2Props,settrading_name_agent_text521f2Props] = React.useState<any>({}) 
   const [amount_label7c085,setamount_label7c085] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount_label7c085Props,setamount_label7c085Props] = React.useState<any>({}) 
   const [cr_amount_zmw_text1490d,setcr_amount_zmw_text1490d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_zmw_text1490dProps,setcr_amount_zmw_text1490dProps] = React.useState<any>({}) 
   const [cr_amount_textb63ff,setcr_amount_textb63ff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_textb63ffProps,setcr_amount_textb63ffProps] = React.useState<any>({}) 
   const [fee_labelcc927,setfee_labelcc927] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fee_labelcc927Props,setfee_labelcc927Props] = React.useState<any>({}) 
   const [zmw_fee_textbeaa2,setzmw_fee_textbeaa2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [zmw_fee_textbeaa2Props,setzmw_fee_textbeaa2Props] = React.useState<any>({}) 
   const [fee_text92f17,setfee_text92f17] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fee_text92f17Props,setfee_text92f17Props] = React.useState<any>({}) 
   const [vat_label7f1bf,setvat_label7f1bf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [vat_label7f1bfProps,setvat_label7f1bfProps] = React.useState<any>({}) 
   const [zmw_tax_text203c0,setzmw_tax_text203c0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [zmw_tax_text203c0Props,setzmw_tax_text203c0Props] = React.useState<any>({}) 
   const [vat_textde5ea,setvat_textde5ea] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [vat_textde5eaProps,setvat_textde5eaProps] = React.useState<any>({}) 
   const [dividerf8b9c,setdividerf8b9c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dividerf8b9cProps,setdividerf8b9cProps] = React.useState<any>({}) 
   const [customer_pays_labele5f0e,setcustomer_pays_labele5f0e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customer_pays_labele5f0eProps,setcustomer_pays_labele5f0eProps] = React.useState<any>({}) 
   const [total_amount_zmw_text23518,settotal_amount_zmw_text23518] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_amount_zmw_text23518Props,settotal_amount_zmw_text23518Props] = React.useState<any>({}) 
   const [total_amount_textc2886,settotal_amount_textc2886] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_amount_textc2886Props,settotal_amount_textc2886Props] = React.useState<any>({}) 
   const [edit_details_btn7e37b,setedit_details_btn7e37b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [edit_details_btn7e37bProps,setedit_details_btn7e37bProps] = React.useState<any>({}) 
   const [confirm_btnd260a,setconfirm_btnd260a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirm_btnd260aProps,setconfirm_btnd260aProps] = React.useState<any>({}) 
   const [pn_to_submit_header_text0ab43,setpn_to_submit_header_text0ab43] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pn_to_submit_header_text0ab43Props,setpn_to_submit_header_text0ab43Props] = React.useState<any>({}) 
   const [cash_in_zmw_text00f88,setcash_in_zmw_text00f88] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_in_zmw_text00f88Props,setcash_in_zmw_text00f88Props] = React.useState<any>({}) 
   const [cash_in_value_bind_text045c1,setcash_in_value_bind_text045c1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cash_in_value_bind_text045c1Props,setcash_in_value_bind_text045c1Props] = React.useState<any>({}) 
   const [agent_pin_textinputeeb3f,setagent_pin_textinputeeb3f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agent_pin_textinputeeb3fProps,setagent_pin_textinputeeb3fProps] = React.useState<any>({}) 
   const [back_button1d407,setback_button1d407] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [back_button1d407Props,setback_button1d407Props] = React.useState<any>({}) 
   const [confrim_payment_button731d2,setconfrim_payment_button731d2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confrim_payment_button731d2Props,setconfrim_payment_button731d2Props] = React.useState<any>({}) 
   const [textfe51f,settextfe51f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textfe51fProps,settextfe51fProps] = React.useState<any>({}) 
   const [process_value_text45ed8,setprocess_value_text45ed8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [process_value_text45ed8Props,setprocess_value_text45ed8Props] = React.useState<any>({}) 
   const [transaction_lookup_text0228b,settransaction_lookup_text0228b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_lookup_text0228bProps,settransaction_lookup_text0228bProps] = React.useState<any>({}) 
   const [transaction_lookup_content_text820dc,settransaction_lookup_content_text820dc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [transaction_lookup_content_text820dcProps,settransaction_lookup_content_text820dcProps] = React.useState<any>({}) 
   const [reference6a93e,setreference6a93e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [reference6a93eProps,setreference6a93eProps] = React.useState<any>({}) 
   const [dateandtime93b9f,setdateandtime93b9f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dateandtime93b9fProps,setdateandtime93b9fProps] = React.useState<any>({}) 
   const [type214e0,settype214e0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [type214e0Props,settype214e0Props] = React.useState<any>({}) 
   const [senderd4249,setsenderd4249] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [senderd4249Props,setsenderd4249Props] = React.useState<any>({}) 
   const [beneficiaryadb25,setbeneficiaryadb25] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiaryadb25Props,setbeneficiaryadb25Props] = React.useState<any>({}) 
   const [amount29ec3,setamount29ec3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount29ec3Props,setamount29ec3Props] = React.useState<any>({}) 
   const [process_status6d79f,setprocess_status6d79f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [process_status6d79fProps,setprocess_status6d79fProps] = React.useState<any>({}) 
   const [success_reference3ce25,setsuccess_reference3ce25] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_reference3ce25Props,setsuccess_reference3ce25Props] = React.useState<any>({}) 
   const [success_dateandtime1a272,setsuccess_dateandtime1a272] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_dateandtime1a272Props,setsuccess_dateandtime1a272Props] = React.useState<any>({}) 
   const [success_type0d27b,setsuccess_type0d27b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_type0d27bProps,setsuccess_type0d27bProps] = React.useState<any>({}) 
   const [success_sender344be,setsuccess_sender344be] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_sender344beProps,setsuccess_sender344beProps] = React.useState<any>({}) 
   const [success_beneficiaryddec4,setsuccess_beneficiaryddec4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_beneficiaryddec4Props,setsuccess_beneficiaryddec4Props] = React.useState<any>({}) 
   const [success_amount887be,setsuccess_amount887be] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_amount887beProps,setsuccess_amount887beProps] = React.useState<any>({}) 
   const [success_process_status76b21,setsuccess_process_status76b21] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_process_status76b21Props,setsuccess_process_status76b21Props] = React.useState<any>({}) 
   const [failure_referencef7ac2,setfailure_referencef7ac2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_referencef7ac2Props,setfailure_referencef7ac2Props] = React.useState<any>({}) 
   const [failure__dateandtime35b9e,setfailure__dateandtime35b9e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure__dateandtime35b9eProps,setfailure__dateandtime35b9eProps] = React.useState<any>({}) 
   const [failure_type19aba,setfailure_type19aba] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_type19abaProps,setfailure_type19abaProps] = React.useState<any>({}) 
   const [failure_sender82af9,setfailure_sender82af9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_sender82af9Props,setfailure_sender82af9Props] = React.useState<any>({}) 
   const [failure_beneficiary4b335,setfailure_beneficiary4b335] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_beneficiary4b335Props,setfailure_beneficiary4b335Props] = React.useState<any>({}) 
   const [failure_amount2cfae,setfailure_amount2cfae] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_amount2cfaeProps,setfailure_amount2cfaeProps] = React.useState<any>({}) 
   const [failure_process_statusc945f,setfailure_process_statusc945f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_process_statusc945fProps,setfailure_process_statusc945fProps] = React.useState<any>({}) 
   const [return_referenceccc7a,setreturn_referenceccc7a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_referenceccc7aProps,setreturn_referenceccc7aProps] = React.useState<any>({}) 
   const [return_dateandtimee4bbf,setreturn_dateandtimee4bbf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_dateandtimee4bbfProps,setreturn_dateandtimee4bbfProps] = React.useState<any>({}) 
   const [return_typea7198,setreturn_typea7198] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_typea7198Props,setreturn_typea7198Props] = React.useState<any>({}) 
   const [return_senderba872,setreturn_senderba872] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_senderba872Props,setreturn_senderba872Props] = React.useState<any>({}) 
   const [return_beneficiaryeadc8,setreturn_beneficiaryeadc8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_beneficiaryeadc8Props,setreturn_beneficiaryeadc8Props] = React.useState<any>({}) 
   const [return_amount24825,setreturn_amount24825] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_amount24825Props,setreturn_amount24825Props] = React.useState<any>({}) 
   const [return_process_status9bc91,setreturn_process_status9bc91] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_process_status9bc91Props,setreturn_process_status9bc91Props] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       textwelcome_textc8edf:false,
       textwelcome_user_name_text8c315:false,
       textwelcome_content_text363f7:false,
       textwelcome_date_textbcbff:false,
       textavailable_balance_text2b6a5:false,
       textavailable_balance_currency_value68aff:false,
       textavailable_balance_amount_value65073:false,
       textsend_text904d8:false,
       textwith_dralwel_text62de4:false,
       texttransfer_text8a925:false,
       textstart_send_currency_value7cf1d:false,
       textstart_send_amount_valueb1ba8:false,
       textof_text4f07a:false,
       textend_send_currency_value5edb5:false,
       textend_send_amount_valuef649a:false,
       textup_to_withdrawal_text60c7d:false,
       textwithdrawal_currency_value67c6d:false,
       textwithdrawal_amount_valueb3014:false,
       textup_to_transfer_textb18f2:false,
       texttransfer_currency_valuedb513:false,
       texttransfer_amount_value4c12b:false,
       iconwithdraw_home_icon76845:false,
       textwithdraw_cash_home_text5ce73:false,
       textat_an_agent_near_you_home_textc2996:false,
       iconsend_home_icon35db9:false,
       textsend_money_home_textaeb2d:false,
       textto_another_wallet_home_text590b5:false,
       iconapproval_home_iconaab7b:false,
       textapproval_requests_home_textd5448:false,
       textwaiting_home_text62b23:false,
       iconall_transaction_home_icon89251:false,
       textall_transaction_home_text6fb02:false,
       textlookup_and_journeys_home_text67b59:false,
       textdate_range_text0fc73:false,
       texttransaction_type_texta2655:false,
       textstatus_text7a7bd:false,
       comboboxdate_range_combobox94fcf:false,
       comboboxtransaction_type_combobox3ea1b:false,
       comboboxstatus_combobox46647:false,
       buttonreset_filters_button83147:false,
       texttotal_textb9702:false,
       texttotal_count_valued4a0e:false,
       texttotal_currency_text01323:false,
       texttotal_amount_value94b4e:false,
       textsuccessful_texta83f0:false,
       textsuccessful_count_value40cb6:false,
       textsuccessful_currency_textffd88:false,
       textsuccessful_amount_value4bf25:false,
       textfailed_text89941:false,
       textfailed_count_valuedea61:false,
       textfailed_currency_text31c95:false,
       textfailed_amont_value45f34:false,
       textpending_text6510c:false,
       textpending_count_valuea92c7:false,
       textpending_currency_text8bb08:false,
       textpending_amount_value39f7d:false,
       textreturned_text0e243:false,
       textreturned_count_value44200:false,
       textreturned_currency_textf6e5b:false,
       textreturned_amount_value0715d:false,
       labelbar_chart_labela7e3e:false,
       barcharttransaction_barchartd2b5f:false,
       labelstatus_mix_label82d4d:false,
       piechartpiecharted4f6:false,
       labelrecent_transactions_label65728:false,
       buttonrecent_transactions_view_all_button9dad6:false,
       textrecent_tran_textb9c6a:false,
       textrecent_tran_amount_text4f7d8:false,
       textrecent_tran_process_status_text45c2a:false,
       textrecent_tran_id_textee6f8:false,
       textrecent_tran_date_text114a9:false,
       textwithdraw_cash_textf17eb:false,
       textwithdraw_cash_content_text194e8:false,
       textwithdraw_cash_at_anagent_text9ad0e:false,
       textwithdraw_cash_from_wallet_text28232:false,
       textwithdraw_cash_from_wallet_name_value67c62:false,
       textwithdraw_cash_from_wallet_moblie_value30bb1:false,
       textwithdraw_cash_from_wallet_balance_text49b24:false,
       textwithdraw_cash_from_wallet_currency_texte53e2:false,
       textwithdraw_cash_from_wallet_amount_value524d1:false,
       textwithdraw_cash_agent_till_code_text2cf97:false,
       comboboxwithdraw_cash_agent_till_code_comboboxeb499:false,
       textwithdraw_cash_agent_till_code_content_textc508e:false,
       textwithdraw_cash_amount_to_withdraw_texta4a36:false,
       textinputwithdraw_cash_amount_to_withdraw_amount_value974c8:false,
       textwithdraw_cash_amount_to_withdraw_currency_text019a7:false,
       buttonwithdraw_cash_review_withdrawal_button2c40d:false,
       customwidgetcustomwidgetc5320:false,
       customwidgetcust_customwidget949f2:false,
       textwithdraw_cash_review_withdraw_cash_textb12aa:false,
       textwithdraw_cash_review_withdraw_at_text814dd:false,
       textwithdraw_cash_review_legal_name_valuebcfd8:false,
       textwithdraw_cash_review_till_text17afc:false,
       textwithdraw_cash_review_agent_code_value15e3d:false,
       textwithdraw_cash_review_location_text52cc0:false,
       textwithdraw_cash_review_physical_address_value4aa65:false,
       textwithdraw_cash_review_town_value5c30c:false,
       textwithdraw_cash_review_amount_text056b8:false,
       textwithdraw_cash_review_amount_currency_text6709b:false,
       textwithdraw_cash_review_amount_amount_valuee0bc7:false,
       textwithdraw_cash_review_fee_text22e12:false,
       textwithdraw_cash_review_fee_currency_text6032f:false,
       textwithdraw_cash_review_fee_amount_value9fef7:false,
       textwithdraw_cash_review_tax_text2e07e:false,
       textwithdraw_cash_review_tax_currency_text2e507:false,
       textwithdraw_cash_review_tax_amount_value4cab5:false,
       dividerwithdraw_cash_review_dividerb956b:false,
       textwithdraw_cash_review_total_you_pay_text90a7f:false,
       textwithdraw_cash_review_total_currency_text52364:false,
       textwithdraw_cash_review_total_amount_value06421:false,
       buttonwithdraw_cash_review_edit_details_button2c2b4:false,
       buttonwithdraw_cash_review_confirm_buttoncbfd7:false,
       textwithdraw_cash_pin_enter_text77e64:false,
       textwithdraw_cash_pin_currency_textb5e36:false,
       textwithdraw_cash_pin_amount_text96963:false,
       textwithdraw_cash_your_pin_currency_textf0174:false,
       textinputwithdraw_cash_pin_digits_text8ee7d:false,
       buttonwithdraw_cash_pin_back_button7e640:false,
       buttonwithdraw_cash_pin_confirm_payment_button810cb:false,
       texttransaction_look_up_texta95dd:false,
       texttransaction_look_up_content_texteb346:false,
       columnview_all_referencecd9c4:false,
       columnview_all_date_and_timed4eee:false,
       columnview_all_type4a499:false,
       columnview_all_senderda0f2:false,
       columnview_all_beneficiaryb43cc:false,
       columnview_all_amount860a0:false,
       columnview_all_process_status8407b:false,
       columnsuccess_referenceb237b:false,
       columnsuccess_date_and_timeac372:false,
       columnsuccess_all_type473fd:false,
       columnsuccess_sendere2987:false,
       columnsuccess_beneficiary9f5f5:false,
       columnsuccess_amount87cec:false,
       columnsuccess_process_statusba406:false,
       columnfailure_reference29370:false,
       columnfailure_date_and_time09c14:false,
       columnfailure_typec2c69:false,
       columnfailure_sender8ed8a:false,
       columnfailure_beneficiary58ef3:false,
       columnfailure_amount49cc6:false,
       columnfailure_process_status4c1a2:false,
       columnreturn_referencef5029:false,
       columnreturn_date_and_time01e22:false,
       columnreturn_typee2b4a:false,
       columnreturn_sender14f3c:false,
       columnreturn_beneficiaryc0511:false,
       columnreturn_amount16514:false,
       columnreturn_process_statusbed3e:false,
       textagent_dashboard_text0c0ee:false,
       texthome_title_text96afa:false,
       textcurrent_date_text94ee4:false,
       textavailable_balance_text4b72d:false,
       texttill_value_bind_text30196:false,
       textavailable_balance_currency_valued156d:false,
       textavailable_balance_amount_value1714a:false,
       textsend_textb4952:false,
       textwith_dralwel_textd5abc:false,
       texttransfer_texte3ae6:false,
       textstart_send_currency_value69b6e:false,
       textend_send_amount_value9bd67:false,
       textwithdrawal_currency_value557df:false,
       textwithdrawal_amount_valuef06d6:false,
       textup_to_transfer_text7eb60:false,
       iconwithdraw_icone9feb:false,
       textwithdraw_cash_text5dd9a:false,
       textat_an_agent_near_you_text8509b:false,
       iconsend_iconaa0ba:false,
       textsend_money_text4b2c5:false,
       textto_another_wallet_textb54ec:false,
       iconall_transaction_icon1df92:false,
       textall_transaction_text545f8:false,
       textlookup_and_journeys_text3a42b:false,
       iconapproval_iconce8f5:false,
       textapproval_requests_text14d9c:false,
       textwaiting_text09d8b:false,
       textdate_range_text43e85:false,
       texttransaction_type_textd1cd5:false,
       textstatus_text9ed1f:false,
       comboboxdate_range_combobox8bf80:false,
       comboboxtransaction_type_comboboxe7b4c:false,
       comboboxstatus_combobox58de9:false,
       buttonreset_filters_buttona7c25:false,
       texttotal_text01d43:false,
       texttotal_count_value774b0:false,
       texttotal_currency_textc3655:false,
       texttotal_amount_value009aa:false,
       textsuccessful_text62f5e:false,
       textsuccessful_count_value53b96:false,
       textsuccessful_currency_text846ec:false,
       textsuccessful_amount_value5721e:false,
       textfailed_texta2d39:false,
       textfailed_count_valued27be:false,
       textfailed_currency_textff4b9:false,
       textfailed_amont_value33197:false,
       textpending_text9cde2:false,
       textpending_count_value12136:false,
       textpending_currency_text323d9:false,
       textpending_amount_valuec24a3:false,
       textreturned_text51ea1:false,
       textreturned_count_value80eef:false,
       textreturned_currency_textfe5da:false,
       textreturned_amount_value45c0e:false,
       labelbar_chart_label47b6d:false,
       barcharttransaction_barchartf5611:false,
       labelstatus_mix_labele0179:false,
       piechartpiechart25408:false,
       labelrecent_transactions_label0e49b:false,
       buttonrecent_transactions_view_all_button2d297:false,
       texttran_cr_amount_text2c45b:false,
       texttran_category_text7101c:false,
       texttran_created_date_text6ba94:false,
       texttran_id_text7e99e:false,
       texttran_process_status_text8839e:false,
       textcash_in_text7cf81:false,
       textcash_in_title_textc575e:false,
       textcash_in_cust_text0544a:false,
       textlegal_name_text7800e:false,
       textbanda_enterprise2_text136ba:false,
       texttrading_name_text3e48c:false,
       textagent_float_name_text4520c:false,
       textavailable_balance1_amount_value59dee:false,
       dropdowncustomer_number_dropdown98bdf:false,
       textcheck_cust_id_textb10fa:false,
       textinputcash_recevide_from_cus_textf5dc8:false,
       textcash_recevied_texteaa1b:false,
       buttonreview_cash_in6701a:false,
       customwidgetcustomwidget8a23d:false,
       customwidgetcust_customwidget62d70:false,
       textreview_name_texte9f94:false,
       labelcustome_label5cef3:false,
       textcustomer_name_text73aa4:false,
       labelinitiated_by_label5d92b:false,
       texttrading_name_text658bf:false,
       texttrading_name_agent_text521f2:false,
       labelamount_label7c085:false,
       textcr_amount_zmw_text1490d:false,
       textcr_amount_textb63ff:false,
       labelfee_labelcc927:false,
       textzmw_fee_textbeaa2:false,
       textfee_text92f17:false,
       labelvat_label7f1bf:false,
       textzmw_tax_text203c0:false,
       textvat_textde5ea:false,
       dividerdividerf8b9c:false,
       labelcustomer_pays_labele5f0e:false,
       texttotal_amount_zmw_text23518:false,
       texttotal_amount_textc2886:false,
       buttonedit_details_btn7e37b:false,
       buttonconfirm_btnd260a:false,
       textpn_to_submit_header_text0ab43:false,
       textcash_in_zmw_text00f88:false,
       textcash_in_value_bind_text045c1:false,
       textinputagent_pin_textinputeeb3f:false,
       buttonback_button1d407:false,
       buttonconfrim_payment_button731d2:false,
       texttextfe51f:false,
       textprocess_value_text45ed8:false,
       texttransaction_lookup_text0228b:false,
       texttransaction_lookup_content_text820dc:false,
       columnreference6a93e:false,
       columndateandtime93b9f:false,
       columntype214e0:false,
       columnsenderd4249:false,
       columnbeneficiaryadb25:false,
       columnamount29ec3:false,
       columnprocess_status6d79f:false,
       columnsuccess_reference3ce25:false,
       columnsuccess_dateandtime1a272:false,
       columnsuccess_type0d27b:false,
       columnsuccess_sender344be:false,
       columnsuccess_beneficiaryddec4:false,
       columnsuccess_amount887be:false,
       columnsuccess_process_status76b21:false,
       columnfailure_referencef7ac2:false,
       columnfailure__dateandtime35b9e:false,
       columnfailure_type19aba:false,
       columnfailure_sender82af9:false,
       columnfailure_beneficiary4b335:false,
       columnfailure_amount2cfae:false,
       columnfailure_process_statusc945f:false,
       columnreturn_referenceccc7a:false,
       columnreturn_dateandtimee4bbf:false,
       columnreturn_typea7198:false,
       columnreturn_senderba872:false,
       columnreturn_beneficiaryeadc8:false,
       columnreturn_amount24825:false,
       columnreturn_process_status9bc91:false,
       groupover_all_group68d1c:false,
       grouptab_group6509e:false,
       grouphome_tab_header05a8f:false,
       groupwelcome_header_groupcfa79:false,
       groupcust_home_group04bcd:false,
       groupavailable_balance_groupad6c4:false,
       groupwithdraw_cash_home_groupc88a7:false,
       groupsend_money_home_groupb053a:false,
       groupapproval_requests_home_group69bb3:false,
       groupall_transaction_home_group51b3c:false,
       groupcombo_group35eed:false,
       groupcard_group5d85c:false,
       grouptotal_group193ba:false,
       groupsuccessful_groupf688b:false,
       groupfailed_groupa8ec6:false,
       grouppending_groupeaca2:false,
       groupreturned_group532f9:false,
       groupbar_chart_group74614:false,
       grouppie_chart_groupb6484:false,
       grouprecent_transactions_groupf7d0c:false,
       groupdynamic_recent_groupb02d3:false,
       groupwithdraw_cash_tab_header712c4:false,
       groupwithdraw_cash_group4099a:false,
       groupwithdraw_cash_sub_group8bf8e:false,
       groupwithdraw_cash_tab_group76b4f:false,
       groupwithdraw_cash_detail_tabs_header0e6b3:false,
       groupdetails_groupcdb2c:false,
       groupwithdraw_cash_details_sub_groupde580:false,
       groupwithdraw_cash_from_wallet_group8753a:false,
       groupwithdraw_cash_amount_to_withdraw_grouped730:false,
       groupwithdraw_cash_review_tab_header7d83f:false,
       groupwithdraw_cash_review_groupa92ad:false,
       groupwithdraw_cash_pin_tab_header622c7:false,
       groupwithdraw_cash_pin_group9bed5:false,
       groupwithdraw_cash_pin_sub_group4c557:false,
       grouptransactions_tab_headerf3cf2:false,
       grouptransactions_header_groupdaf43:false,
       grouptransaction_sub_group74d13:false,
       grouptransaction_tab_group83b46:false,
       grouptransaction_view_all_tab_header56057:false,
       tabletransaction_view_all_list_groupdf554:false,
       grouptransaction_success_tab_header018ca:false,
       tabletransaction_success_list_group6f30e:false,
       grouptransaction_failure_tab_header2fd18:false,
       tabletransaction_failure_list_groupa6a9e:false,
       grouptransaction_return_tab_header7afb9:false,
       tabletransaction_return_list_group4ab36:false,
       groupover_all_agent_groupd5815:false,
       groupcash_in_tab_groupdbeeb:false,
       grouphome_tab_header30b33:false,
       groupagent_home_header_group4253e:false,
       groupagent_home_group9fa21:false,
       groupgroup333bb:false,
       groupcash_in_group0c9f4:false,
       groupcash_out_group794cd:false,
       groupall_transaction_groupf1126:false,
       groupauthorizations_groupebbd9:false,
       groupcombo_groupfbe49:false,
       groupcard_groupd8ab5:false,
       grouptotal_group865ac:false,
       groupsuccessful_group6db4a:false,
       groupfailed_groupad486:false,
       grouppending_group712e3:false,
       groupreturned_groupdcfcf:false,
       groupbar_chart_group43f10:false,
       grouppiea_chart_groupb5c9e:false,
       grouprecent_transactions_groupf5c36:false,
       grouprecent_tran_value_group8d7fb:false,
       groupcash_in_tab08d92:false,
       groupagent_cash_in_header_group0047a:false,
       groupcash_in_sub_group517b6:false,
       groupcash_in_details_tab_group830e2:false,
       groupcash_in_details_tab_header8ba3d:false,
       groupdetails_group2ccae:false,
       groupdetails_sub_group1cc92:false,
       groupbanda_enterprise_group123ad:false,
       groupreview_tab_header7f92e:false,
       groupreview_groupe9047:false,
       grouppin_header2dfab:false,
       grouppin_group6b7b3:false,
       grouppin_value_groupa4179:false,
       groupprocessing_tab_header65005:false,
       groupprocessing_groupcf32d:false,
       grouptransactions5c112:false,
       groupview_all_group49440:false,
       grouptransction_lookup_tab_group50ba7:false,
       groupview_all88007:false,
       tablelist_group0a42e:false,
       groupsuccess_tab322ca:false,
       tablesuccess_list_groupc4f8b:false,
       groupfailure_tab7cf93:false,
       tablefailure_list_group9531a:false,
       groupreturn_tab3302f:false,
       tablereturn_list_group8f2a3:false,
      })

  ////// screen states 
  const [customerportal_v1,setcustomerportal_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [customerportal_v1Props,setcustomerportal_v1Props] = React.useState<any>({})
  const [agentportal_v1,setagentportal_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [agentportal_v1Props,setagentportal_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_availablebalanceamount_v1Props,setdfd_availablebalanceamount_v1Props] = React.useState<any>([])
  const [dfd_cardtotalquery_v1Props,setdfd_cardtotalquery_v1Props] = React.useState<any>([])
  const [dfd_cardsuccessquery_v1Props,setdfd_cardsuccessquery_v1Props] = React.useState<any>([])
  const [dfd_cardfailedquery_v1Props,setdfd_cardfailedquery_v1Props] = React.useState<any>([])
  const [dfd_cardpendingquery_v1Props,setdfd_cardpendingquery_v1Props] = React.useState<any>([])
  const [dfd_cardreturnedquery_v1Props,setdfd_cardreturnedquery_v1Props] = React.useState<any>([])
  const [dfd_daterangecomboquery_v1Props,setdfd_daterangecomboquery_v1Props] = React.useState<any>([])
  const [dfd_recenttransactionsquery_v1Props,setdfd_recenttransactionsquery_v1Props] = React.useState<any>([])
  const [dfd_transactiontypecomboquery_v1Props,setdfd_transactiontypecomboquery_v1Props] = React.useState<any>([])
  const [dfd_processstatuscomboquery_v1Props,setdfd_processstatuscomboquery_v1Props] = React.useState<any>([])
  const [dfd_currentdatetimequery_v1Props,setdfd_currentdatetimequery_v1Props] = React.useState<any>([])
  const [dfd_loginnamequery_v1Props,setdfd_loginnamequery_v1Props] = React.useState<any>([])
  const [dfd_fromwalletcustquery_v1Props,setdfd_fromwalletcustquery_v1Props] = React.useState<any>([])
  const [dfd_cptransactionpiechart_v1Props,setdfd_cptransactionpiechart_v1Props] = React.useState<any>([])
  const [dfd_cashinagentnamebindquery_v1Props,setdfd_cashinagentnamebindquery_v1Props] = React.useState<any>([])
  const [dfd_viewalltranquery_v1Props,setdfd_viewalltranquery_v1Props] = React.useState<any>([])
  const [dfd_custdetailgroupquery_v1Props,setdfd_custdetailgroupquery_v1Props] = React.useState<any>([])
  const [dfd_cptransactionbarchartquery_v1Props,setdfd_cptransactionbarchartquery_v1Props] = React.useState<any>([])
  const [dfd_cashfromcustbindfunction_v1Props,setdfd_cashfromcustbindfunction_v1Props] = React.useState<any>([])
  const [dfd_custmobilenocomboquery_v1Props,setdfd_custmobilenocomboquery_v1Props] = React.useState<any>([])
    const [searchParam , setSearchParam] = React.useState<string>("")
    const [disableParam , setDisableParam] = React.useState<Record<string, boolean>>({})
    const [globalState , setGlobalState] = React.useState<Record<string, any>>({})
    const [refetch, setRefetch] = React.useState<any>(false)
    const [validate, setValidate] = React.useState<Record<string, any>>({});
    const [validateRefetch, setValidateRefetch] = React.useState<{ value: boolean; init: number }>({
      value:false,
      init:0
    })
    const [accessProfile, setAccessProfile] = React.useState<any>([])
    const [property, setProperty] = React.useState<any>({})
    const [memoryVariables, setMemoryVariables] = React.useState<any>({})
    const [lockedData, setLockedData] = React.useState<any>({})
    const [tableData, setTableData] = React.useState<any>({})      
    const [paginationDetails, setpaginationDetails] = React.useState<any>({})

    const [eventEmitterData,setEventEmitterData] = React.useState<any>([])
    const [userDetails , setUserDetails] = React.useState<any>({})
    const [encAppFalg , setEncAppFalg] = React.useState<any>({})
    const theme = getCookie('cfg_theme')


  const emptifyStateValues=()=>{ // for refresh disable key values exapmle app RTGS
    setValidateRefetch({
      value:false,
      init:0
    })
    setValidate({})
    setwelcome_textc8edf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwelcome_user_name_text8c315(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwelcome_content_text363f7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwelcome_date_textbcbff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_text2b6a5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_currency_value68aff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_amount_value65073(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_text904d8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwith_dralwel_text62de4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransfer_text8a925(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstart_send_currency_value7cf1d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstart_send_amount_valueb1ba8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setof_text4f07a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setend_send_currency_value5edb5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setend_send_amount_valuef649a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setup_to_withdrawal_text60c7d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdrawal_currency_value67c6d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdrawal_amount_valueb3014(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setup_to_transfer_textb18f2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransfer_currency_valuedb513(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransfer_amount_value4c12b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_home_icon76845(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_home_text5ce73(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setat_an_agent_near_you_home_textc2996(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_home_icon35db9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_money_home_textaeb2d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setto_another_wallet_home_text590b5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapproval_home_iconaab7b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapproval_requests_home_textd5448(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwaiting_home_text62b23(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setall_transaction_home_icon89251(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setall_transaction_home_text6fb02(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlookup_and_journeys_home_text67b59(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_range_text0fc73(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_type_texta2655(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_text7a7bd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_range_combobox94fcf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_type_combobox3ea1b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_combobox46647(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreset_filters_button83147(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_textb9702(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_count_valued4a0e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_currency_text01323(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_amount_value94b4e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_texta83f0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_count_value40cb6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_currency_textffd88(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_amount_value4bf25(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_text89941(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_count_valuedea61(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_currency_text31c95(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_amont_value45f34(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_text6510c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_count_valuea92c7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_currency_text8bb08(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_amount_value39f7d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_text0e243(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_count_value44200(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_currency_textf6e5b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_amount_value0715d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbar_chart_labela7e3e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_barchartd2b5f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_mix_label82d4d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpiecharted4f6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_transactions_label65728(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_transactions_view_all_button9dad6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_tran_textb9c6a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_tran_amount_text4f7d8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_tran_process_status_text45c2a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_tran_id_textee6f8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_tran_date_text114a9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_textf17eb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_content_text194e8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_at_anagent_text9ad0e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_text28232(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_name_value67c62(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_moblie_value30bb1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_balance_text49b24(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_currency_texte53e2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_from_wallet_amount_value524d1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_agent_till_code_text2cf97(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_agent_till_code_comboboxeb499(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_agent_till_code_content_textc508e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_amount_to_withdraw_texta4a36(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_amount_to_withdraw_amount_value974c8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_amount_to_withdraw_currency_text019a7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_withdrawal_button2c40d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidgetc5320(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcust_customwidget949f2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_withdraw_cash_textb12aa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_withdraw_at_text814dd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_legal_name_valuebcfd8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_till_text17afc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_agent_code_value15e3d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_location_text52cc0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_physical_address_value4aa65(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_town_value5c30c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_amount_text056b8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_amount_currency_text6709b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_amount_amount_valuee0bc7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_fee_text22e12(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_fee_currency_text6032f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_fee_amount_value9fef7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_tax_text2e07e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_tax_currency_text2e507(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_tax_amount_value4cab5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_dividerb956b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_total_you_pay_text90a7f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_total_currency_text52364(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_total_amount_value06421(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_edit_details_button2c2b4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_review_confirm_buttoncbfd7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_enter_text77e64(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_currency_textb5e36(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_amount_text96963(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_your_pin_currency_textf0174(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_digits_text8ee7d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_back_button7e640(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_pin_confirm_payment_button810cb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_look_up_texta95dd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_look_up_content_texteb346(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_referencecd9c4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_date_and_timed4eee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_type4a499(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_senderda0f2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_beneficiaryb43cc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_amount860a0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_process_status8407b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_referenceb237b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_date_and_timeac372(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_all_type473fd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_sendere2987(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_beneficiary9f5f5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_amount87cec(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_process_statusba406(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_reference29370(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_date_and_time09c14(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_typec2c69(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_sender8ed8a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_beneficiary58ef3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_amount49cc6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_process_status4c1a2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_referencef5029(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_date_and_time01e22(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_typee2b4a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_sender14f3c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_beneficiaryc0511(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_amount16514(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_process_statusbed3e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagent_dashboard_text0c0ee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethome_title_text96afa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrent_date_text94ee4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_text4b72d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settill_value_bind_text30196(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_currency_valued156d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance_amount_value1714a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_textb4952(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwith_dralwel_textd5abc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransfer_texte3ae6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstart_send_currency_value69b6e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setend_send_amount_value9bd67(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdrawal_currency_value557df(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdrawal_amount_valuef06d6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setup_to_transfer_text7eb60(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_icone9feb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwithdraw_cash_text5dd9a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setat_an_agent_near_you_text8509b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_iconaa0ba(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_money_text4b2c5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setto_another_wallet_textb54ec(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setall_transaction_icon1df92(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setall_transaction_text545f8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlookup_and_journeys_text3a42b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapproval_iconce8f5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapproval_requests_text14d9c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwaiting_text09d8b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_range_text43e85(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_type_textd1cd5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_text9ed1f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_range_combobox8bf80(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_type_comboboxe7b4c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_combobox58de9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreset_filters_buttona7c25(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_text01d43(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_count_value774b0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_currency_textc3655(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_amount_value009aa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_text62f5e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_count_value53b96(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_currency_text846ec(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccessful_amount_value5721e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_texta2d39(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_count_valued27be(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_currency_textff4b9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailed_amont_value33197(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_text9cde2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_count_value12136(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_currency_text323d9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpending_amount_valuec24a3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_text51ea1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_count_value80eef(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_currency_textfe5da(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturned_amount_value45c0e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbar_chart_label47b6d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_barchartf5611(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_mix_labele0179(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpiechart25408(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_transactions_label0e49b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrecent_transactions_view_all_button2d297(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_cr_amount_text2c45b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_category_text7101c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_created_date_text6ba94(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_id_text7e99e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_process_status_text8839e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_in_text7cf81(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_in_title_textc575e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_in_cust_text0544a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlegal_name_text7800e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbanda_enterprise2_text136ba(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrading_name_text3e48c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagent_float_name_text4520c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavailable_balance1_amount_value59dee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomer_number_dropdown98bdf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_cust_id_textb10fa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_recevide_from_cus_textf5dc8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_recevied_texteaa1b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreview_cash_in6701a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidget8a23d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcust_customwidget62d70(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreview_name_texte9f94(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustome_label5cef3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomer_name_text73aa4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setinitiated_by_label5d92b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrading_name_text658bf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrading_name_agent_text521f2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount_label7c085(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_zmw_text1490d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_textb63ff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfee_labelcc927(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setzmw_fee_textbeaa2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfee_text92f17(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvat_label7f1bf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setzmw_tax_text203c0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvat_textde5ea(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdividerf8b9c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomer_pays_labele5f0e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_amount_zmw_text23518(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_amount_textc2886(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setedit_details_btn7e37b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirm_btnd260a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpn_to_submit_header_text0ab43(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_in_zmw_text00f88(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcash_in_value_bind_text045c1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagent_pin_textinputeeb3f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setback_button1d407(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfrim_payment_button731d2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextfe51f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setprocess_value_text45ed8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_lookup_text0228b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settransaction_lookup_content_text820dc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreference6a93e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdateandtime93b9f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settype214e0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsenderd4249(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiaryadb25(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount29ec3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setprocess_status6d79f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_reference3ce25(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_dateandtime1a272(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_type0d27b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_sender344be(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_beneficiaryddec4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_amount887be(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_process_status76b21(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_referencef7ac2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure__dateandtime35b9e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_type19aba(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_sender82af9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_beneficiary4b335(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_amount2cfae(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_process_statusc945f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_referenceccc7a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_dateandtimee4bbf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_typea7198(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_senderba872(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_beneficiaryeadc8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_amount24825(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_process_status9bc91(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        setover_all_group68d1c({}) 
    setover_all_group68d1cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settab_group6509e({}) 
    settab_group6509eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        sethome_tab_header05a8f({}) 
    sethome_tab_header05a8fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwelcome_header_groupcfa79({}) 
    setwelcome_header_groupcfa79Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "welcome_text",
            "first_name",
            "welcome_content_text",
            "current_date_time",
      ]
      }) 
        setcust_home_group04bcd({}) 
    setcust_home_group04bcdProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setavailable_balance_groupad6c4({}) 
    setavailable_balance_groupad6c4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "available_balance_text",
            "available_balance_currency_value",
            "total_amount",
            "send_text",
            "with_dralwel_text",
            "transfer_text",
            "start_send_currency_value",
            "dr_amount",
            "of_text",
            "end_send_currency_value",
            "end_send_amount_value",
            "up_to_withdrawal_text",
            "withdrawal_currency_value",
            "withdrawal_amount_value",
            "up_to_transfer_text",
            "transfer_currency_value",
            "transfer_amount_value",
      ]
      }) 
        setwithdraw_cash_home_groupc88a7({}) 
    setwithdraw_cash_home_groupc88a7Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_home_icon",
            "withdraw_cash_home_text",
            "at_an_agent_near_you_home_text",
      ]
      }) 
        setsend_money_home_groupb053a({}) 
    setsend_money_home_groupb053aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "send_home_icon",
            "send_money_home_text",
            "to_another_wallet_home_text",
      ]
      }) 
        setapproval_requests_home_group69bb3({}) 
    setapproval_requests_home_group69bb3Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approval_home_icon",
            "approval_requests_home_text",
            "waiting_home_text",
      ]
      }) 
        setall_transaction_home_group51b3c({}) 
    setall_transaction_home_group51b3cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "all_transaction_home_icon",
            "all_transaction_home_text",
            "lookup_and_journeys_home_text",
      ]
      }) 
        setcombo_group35eed({}) 
    setcombo_group35eedProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "date_range_text",
            "transaction_type_text",
            "status_text",
            "date_range_combobox",
            "date_range_combobox",
            "transaction_type_combobox",
            "transaction_type_combobox",
            "status_combobox",
            "status_combobox",
            "reset_filters_button",
      ]
      }) 
        setcard_group5d85c({}) 
    setcard_group5d85cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settotal_group193ba({}) 
    settotal_group193baProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "total_text",
            "total_count",
            "total_currency_text",
            "total_dr_amount",
      ]
      }) 
        setsuccessful_groupf688b({}) 
    setsuccessful_groupf688bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "successful_text",
            "total_count",
            "successful_currency_text",
            "total_dr_amount",
      ]
      }) 
        setfailed_groupa8ec6({}) 
    setfailed_groupa8ec6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failed_text",
            "total_count",
            "failed_currency_text",
            "total_dr_amount",
      ]
      }) 
        setpending_groupeaca2({}) 
    setpending_groupeaca2Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pending_text",
            "total_count",
            "pending_currency_text",
            "total_dr_amount",
      ]
      }) 
        setreturned_group532f9({}) 
    setreturned_group532f9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "returned_text",
            "total_count",
            "returned_currency_text",
            "total_dr_amount",
      ]
      }) 
        setbar_chart_group74614({}) 
    setbar_chart_group74614Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bar_chart_label",
            "name",
      ]
      }) 
        setpie_chart_groupb6484({}) 
    setpie_chart_groupb6484Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "status_mix_label",
            "name",
      ]
      }) 
        setrecent_transactions_groupf7d0c({}) 
    setrecent_transactions_groupf7d0cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "recent_transactions_label",
            "recent_transactions_view_all_button",
      ]
      }) 
        setdynamic_recent_groupb02d3({}) 
    setdynamic_recent_groupb02d3Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "tran_category",
            "cr_amount",
            "trs_process_status",
            "vppst_id",
            "trs_created_date",
      ]
      }) 
        setwithdraw_cash_tab_header712c4({}) 
    setwithdraw_cash_tab_header712c4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_group4099a({}) 
    setwithdraw_cash_group4099aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_text",
            "withdraw_cash_content_text",
      ]
      }) 
        setwithdraw_cash_sub_group8bf8e({}) 
    setwithdraw_cash_sub_group8bf8eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_tab_group76b4f({}) 
    setwithdraw_cash_tab_group76b4fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_detail_tabs_header0e6b3({}) 
    setwithdraw_cash_detail_tabs_header0e6b3Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setdetails_groupcdb2c({}) 
    setdetails_groupcdb2cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customer_type",
      ]
      }) 
        setwithdraw_cash_details_sub_groupde580({}) 
    setwithdraw_cash_details_sub_groupde580Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_at_anagent_text",
            "withdraw_cash_agent_till_code_text",
            "withdraw_cash_agent_till_code_combobox",
            "withdraw_cash_agent_till_code_combobox",
            "withdraw_cash_agent_till_code_content_text",
            "withdraw_cash_amount_to_withdraw_text",
            "withdraw_cash_review_withdrawal_button",
            "msisdn",
      ]
      }) 
        setwithdraw_cash_from_wallet_group8753a({}) 
    setwithdraw_cash_from_wallet_group8753aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_from_wallet_text",
            "name",
            "msisdn",
            "withdraw_cash_from_wallet_balance_text",
            "withdraw_cash_from_wallet_currency_text",
            "total_amount",
      ]
      }) 
        setwithdraw_cash_amount_to_withdraw_grouped730({}) 
    setwithdraw_cash_amount_to_withdraw_grouped730Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_amount_to_withdraw_amount_value",
            "withdraw_cash_amount_to_withdraw_currency_text",
      ]
      }) 
        setwithdraw_cash_review_tab_header7d83f({}) 
    setwithdraw_cash_review_tab_header7d83fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_review_groupa92ad({}) 
    setwithdraw_cash_review_groupa92adProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_review_withdraw_cash_text",
            "withdraw_cash_review_withdraw_at_text",
            "legal_name",
            "withdraw_cash_review_till_text",
            "agent_code",
            "withdraw_cash_review_location_text",
            "physical_address",
            "town",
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
            "withdraw_cash_review_confirm_button",
      ]
      }) 
        setwithdraw_cash_pin_tab_header622c7({}) 
    setwithdraw_cash_pin_tab_header622c7Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_pin_group9bed5({}) 
    setwithdraw_cash_pin_group9bed5Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setwithdraw_cash_pin_sub_group4c557({}) 
    setwithdraw_cash_pin_sub_group4c557Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_cash_pin_enter_text",
            "withdraw_cash_pin_currency_text",
            "withdraw_cash_pin_amount_text",
            "withdraw_cash_your_pin_currency_text",
            "withdraw_cash_pin_digits_text",
            "withdraw_cash_pin_back_button",
            "withdraw_cash_pin_confirm_payment_button",
      ]
      }) 
        settransactions_tab_headerf3cf2({}) 
    settransactions_tab_headerf3cf2Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settransactions_header_groupdaf43({}) 
    settransactions_header_groupdaf43Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "transaction_look_up_text",
            "transaction_look_up_content_text",
      ]
      }) 
        settransaction_sub_group74d13({}) 
    settransaction_sub_group74d13Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settransaction_tab_group83b46({}) 
    settransaction_tab_group83b46Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settransaction_view_all_tab_header56057({}) 
    settransaction_view_all_tab_header56057Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    settransaction_view_all_list_groupdf554([]) 
    settransaction_view_all_list_groupdf554Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        settransaction_success_tab_header018ca({}) 
    settransaction_success_tab_header018caProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    settransaction_success_list_group6f30e([]) 
    settransaction_success_list_group6f30eProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        settransaction_failure_tab_header2fd18({}) 
    settransaction_failure_tab_header2fd18Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    settransaction_failure_list_groupa6a9e([]) 
    settransaction_failure_list_groupa6a9eProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        settransaction_return_tab_header7afb9({}) 
    settransaction_return_tab_header7afb9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    settransaction_return_list_group4ab36([]) 
    settransaction_return_list_group4ab36Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setover_all_agent_groupd5815({}) 
    setover_all_agent_groupd5815Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setcash_in_tab_groupdbeeb({}) 
    setcash_in_tab_groupdbeebProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        sethome_tab_header30b33({}) 
    sethome_tab_header30b33Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setagent_home_header_group4253e({}) 
    setagent_home_header_group4253eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "agent_dashboard_text",
            "home_title_text",
            "current_date_time",
      ]
      }) 
        setagent_home_group9fa21({}) 
    setagent_home_group9fa21Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setgroup333bb({}) 
    setgroup333bbProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "available_balance_text",
            "agent_code",
            "available_balance_currency_value",
            "total_amount",
            "send_text",
            "with_dralwel_text",
            "transfer_text",
            "dr_amount",
            "end_send_amount_value",
            "withdrawal_currency_value",
            "withdrawal_amount_value",
            "up_to_transfer_text",
      ]
      }) 
        setcash_in_group0c9f4({}) 
    setcash_in_group0c9f4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "withdraw_icon",
            "withdraw_cash_text",
            "at_an_agent_near_you_text",
      ]
      }) 
        setcash_out_group794cd({}) 
    setcash_out_group794cdProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "send_icon",
            "send_money_text",
            "to_another_wallet_text",
      ]
      }) 
        setall_transaction_groupf1126({}) 
    setall_transaction_groupf1126Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "all_transaction_icon",
            "all_transaction_text",
            "lookup_and_journeys_text",
      ]
      }) 
        setauthorizations_groupebbd9({}) 
    setauthorizations_groupebbd9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approval_icon",
            "approval_requests_text",
            "waiting_text",
      ]
      }) 
        setcombo_groupfbe49({}) 
    setcombo_groupfbe49Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "date_range_text",
            "transaction_type_text",
            "status_text",
            "date_range_combobox",
            "date_range_combobox",
            "transaction_type_combobox",
            "transaction_type_combobox",
            "status_combobox",
            "status_combobox",
            "reset_filters_button",
      ]
      }) 
        setcard_groupd8ab5({}) 
    setcard_groupd8ab5Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        settotal_group865ac({}) 
    settotal_group865acProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "total_text",
            "total_count",
            "total_currency_text",
            "total_dr_amount",
      ]
      }) 
        setsuccessful_group6db4a({}) 
    setsuccessful_group6db4aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "successful_text",
            "total_count",
            "successful_currency_text",
            "total_dr_amount",
      ]
      }) 
        setfailed_groupad486({}) 
    setfailed_groupad486Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failed_text",
            "total_count",
            "failed_currency_text",
            "total_dr_amount",
      ]
      }) 
        setpending_group712e3({}) 
    setpending_group712e3Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pending_text",
            "total_count",
            "pending_currency_text",
            "total_dr_amount",
      ]
      }) 
        setreturned_groupdcfcf({}) 
    setreturned_groupdcfcfProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "returned_text",
            "total_count",
            "returned_currency_text",
            "total_dr_amount",
      ]
      }) 
        setbar_chart_group43f10({}) 
    setbar_chart_group43f10Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bar_chart_label",
            "total_count",
      ]
      }) 
        setpiea_chart_groupb5c9e({}) 
    setpiea_chart_groupb5c9eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "status_mix_label",
            "name",
      ]
      }) 
        setrecent_transactions_groupf5c36({}) 
    setrecent_transactions_groupf5c36Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "recent_transactions_label",
            "recent_transactions_view_all_button",
      ]
      }) 
        setrecent_tran_value_group8d7fb({}) 
    setrecent_tran_value_group8d7fbProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_amount",
            "tran_category",
            "trs_created_date",
            "vppst_id",
            "trs_process_status",
      ]
      }) 
        setcash_in_tab08d92({}) 
    setcash_in_tab08d92Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setagent_cash_in_header_group0047a({}) 
    setagent_cash_in_header_group0047aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cash_in_text",
            "cash_in_title_text",
      ]
      }) 
        setcash_in_sub_group517b6({}) 
    setcash_in_sub_group517b6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setcash_in_details_tab_group830e2({}) 
    setcash_in_details_tab_group830e2Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setcash_in_details_tab_header8ba3d({}) 
    setcash_in_details_tab_header8ba3dProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setdetails_group2ccae({}) 
    setdetails_group2ccaeProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customer_type",
      ]
      }) 
        setdetails_sub_group1cc92({}) 
    setdetails_sub_group1cc92Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cash_in_cust_text",
            "customer_number_dropdown",
            "customer_number_dropdown",
            "check_cust_id_text",
            "cash_recevide_from_cus_text",
            "cash_recevied_text",
            "review_cash_in",
            "msisdn",
      ]
      }) 
        setbanda_enterprise_group123ad({}) 
    setbanda_enterprise_group123adProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "legal_name",
            "banda_enterprise2_text",
            "trading_name",
            "agent_float_name_text",
            "total_amount",
      ]
      }) 
        setreview_tab_header7f92e({}) 
    setreview_tab_header7f92eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setreview_groupe9047({}) 
    setreview_groupe9047Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "review_name_text",
            "custome_label",
            "name",
            "initiated_by_label",
            "trading_name",
            "trading_name_agent_text",
            "amount_label",
            "cr_amount_zmw_text",
            "cr_amount",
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
            "confirm_btn",
      ]
      }) 
        setpin_header2dfab({}) 
    setpin_header2dfabProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setpin_group6b7b3({}) 
    setpin_group6b7b3Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setpin_value_groupa4179({}) 
    setpin_value_groupa4179Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pn_to_submit_header_text",
            "cash_in_zmw_text",
            "cash_in_value_bind_text",
            "agent_pin_textinput",
            "back_button",
            "confrim_payment_button",
      ]
      }) 
        setprocessing_tab_header65005({}) 
    setprocessing_tab_header65005Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setprocessing_groupcf32d({}) 
    setprocessing_groupcf32dProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "text",
            "process_value_text",
      ]
      }) 
        settransactions5c112({}) 
    settransactions5c112Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setview_all_group49440({}) 
    setview_all_group49440Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "transaction_lookup_text",
            "transaction_lookup_content_text",
      ]
      }) 
        settransction_lookup_tab_group50ba7({}) 
    settransction_lookup_tab_group50ba7Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
        setview_all88007({}) 
    setview_all88007Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    setlist_group0a42e([]) 
    setlist_group0a42eProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setsuccess_tab322ca({}) 
    setsuccess_tab322caProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    setsuccess_list_groupc4f8b([]) 
    setsuccess_list_groupc4f8bProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setfailure_tab7cf93({}) 
    setfailure_tab7cf93Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    setfailure_list_group9531a([]) 
    setfailure_list_group9531aProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setreturn_tab3302f({}) 
    setreturn_tab3302fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    setreturn_list_group8f2a3([]) 
    setreturn_list_group8f2a3Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
  }
  useEffect(() => {
    if (pathname?.includes('select-context')) {
      emptifyStateValues()
    }
  }, [pathname])
    
  return (
    <TotalContext.Provider 
      value={
      {
      //
        currentToken,
        setCurrentToken,
        matchedAccessProfileData,
        setMatchedAccessProfileData,
        over_all_group68d1c, 
        setover_all_group68d1c,
        over_all_group68d1cProps, 
        setover_all_group68d1cProps,
        tab_group6509e, 
        settab_group6509e,
        tab_group6509eProps, 
        settab_group6509eProps,
        home_tab_header05a8f, 
        sethome_tab_header05a8f,
        home_tab_header05a8fProps, 
        sethome_tab_header05a8fProps,
        welcome_header_groupcfa79, 
        setwelcome_header_groupcfa79,
        welcome_header_groupcfa79Props, 
        setwelcome_header_groupcfa79Props,
        cust_home_group04bcd, 
        setcust_home_group04bcd,
        cust_home_group04bcdProps, 
        setcust_home_group04bcdProps,
        available_balance_groupad6c4, 
        setavailable_balance_groupad6c4,
        available_balance_groupad6c4Props, 
        setavailable_balance_groupad6c4Props,
        withdraw_cash_home_groupc88a7, 
        setwithdraw_cash_home_groupc88a7,
        withdraw_cash_home_groupc88a7Props, 
        setwithdraw_cash_home_groupc88a7Props,
        send_money_home_groupb053a, 
        setsend_money_home_groupb053a,
        send_money_home_groupb053aProps, 
        setsend_money_home_groupb053aProps,
        approval_requests_home_group69bb3, 
        setapproval_requests_home_group69bb3,
        approval_requests_home_group69bb3Props, 
        setapproval_requests_home_group69bb3Props,
        all_transaction_home_group51b3c, 
        setall_transaction_home_group51b3c,
        all_transaction_home_group51b3cProps, 
        setall_transaction_home_group51b3cProps,
        combo_group35eed, 
        setcombo_group35eed,
        combo_group35eedProps, 
        setcombo_group35eedProps,
        card_group5d85c, 
        setcard_group5d85c,
        card_group5d85cProps, 
        setcard_group5d85cProps,
        total_group193ba, 
        settotal_group193ba,
        total_group193baProps, 
        settotal_group193baProps,
        successful_groupf688b, 
        setsuccessful_groupf688b,
        successful_groupf688bProps, 
        setsuccessful_groupf688bProps,
        failed_groupa8ec6, 
        setfailed_groupa8ec6,
        failed_groupa8ec6Props, 
        setfailed_groupa8ec6Props,
        pending_groupeaca2, 
        setpending_groupeaca2,
        pending_groupeaca2Props, 
        setpending_groupeaca2Props,
        returned_group532f9, 
        setreturned_group532f9,
        returned_group532f9Props, 
        setreturned_group532f9Props,
        bar_chart_group74614, 
        setbar_chart_group74614,
        bar_chart_group74614Props, 
        setbar_chart_group74614Props,
        pie_chart_groupb6484, 
        setpie_chart_groupb6484,
        pie_chart_groupb6484Props, 
        setpie_chart_groupb6484Props,
        recent_transactions_groupf7d0c, 
        setrecent_transactions_groupf7d0c,
        recent_transactions_groupf7d0cProps, 
        setrecent_transactions_groupf7d0cProps,
        dynamic_recent_groupb02d3, 
        setdynamic_recent_groupb02d3,
        dynamic_recent_groupb02d3Props, 
        setdynamic_recent_groupb02d3Props,
        withdraw_cash_tab_header712c4, 
        setwithdraw_cash_tab_header712c4,
        withdraw_cash_tab_header712c4Props, 
        setwithdraw_cash_tab_header712c4Props,
        withdraw_cash_group4099a, 
        setwithdraw_cash_group4099a,
        withdraw_cash_group4099aProps, 
        setwithdraw_cash_group4099aProps,
        withdraw_cash_sub_group8bf8e, 
        setwithdraw_cash_sub_group8bf8e,
        withdraw_cash_sub_group8bf8eProps, 
        setwithdraw_cash_sub_group8bf8eProps,
        withdraw_cash_tab_group76b4f, 
        setwithdraw_cash_tab_group76b4f,
        withdraw_cash_tab_group76b4fProps, 
        setwithdraw_cash_tab_group76b4fProps,
        withdraw_cash_detail_tabs_header0e6b3, 
        setwithdraw_cash_detail_tabs_header0e6b3,
        withdraw_cash_detail_tabs_header0e6b3Props, 
        setwithdraw_cash_detail_tabs_header0e6b3Props,
        details_groupcdb2c, 
        setdetails_groupcdb2c,
        details_groupcdb2cProps, 
        setdetails_groupcdb2cProps,
        withdraw_cash_details_sub_groupde580, 
        setwithdraw_cash_details_sub_groupde580,
        withdraw_cash_details_sub_groupde580Props, 
        setwithdraw_cash_details_sub_groupde580Props,
        withdraw_cash_from_wallet_group8753a, 
        setwithdraw_cash_from_wallet_group8753a,
        withdraw_cash_from_wallet_group8753aProps, 
        setwithdraw_cash_from_wallet_group8753aProps,
        withdraw_cash_amount_to_withdraw_grouped730, 
        setwithdraw_cash_amount_to_withdraw_grouped730,
        withdraw_cash_amount_to_withdraw_grouped730Props, 
        setwithdraw_cash_amount_to_withdraw_grouped730Props,
        withdraw_cash_review_tab_header7d83f, 
        setwithdraw_cash_review_tab_header7d83f,
        withdraw_cash_review_tab_header7d83fProps, 
        setwithdraw_cash_review_tab_header7d83fProps,
        withdraw_cash_review_groupa92ad, 
        setwithdraw_cash_review_groupa92ad,
        withdraw_cash_review_groupa92adProps, 
        setwithdraw_cash_review_groupa92adProps,
        withdraw_cash_pin_tab_header622c7, 
        setwithdraw_cash_pin_tab_header622c7,
        withdraw_cash_pin_tab_header622c7Props, 
        setwithdraw_cash_pin_tab_header622c7Props,
        withdraw_cash_pin_group9bed5, 
        setwithdraw_cash_pin_group9bed5,
        withdraw_cash_pin_group9bed5Props, 
        setwithdraw_cash_pin_group9bed5Props,
        withdraw_cash_pin_sub_group4c557, 
        setwithdraw_cash_pin_sub_group4c557,
        withdraw_cash_pin_sub_group4c557Props, 
        setwithdraw_cash_pin_sub_group4c557Props,
        transactions_tab_headerf3cf2, 
        settransactions_tab_headerf3cf2,
        transactions_tab_headerf3cf2Props, 
        settransactions_tab_headerf3cf2Props,
        transactions_header_groupdaf43, 
        settransactions_header_groupdaf43,
        transactions_header_groupdaf43Props, 
        settransactions_header_groupdaf43Props,
        transaction_sub_group74d13, 
        settransaction_sub_group74d13,
        transaction_sub_group74d13Props, 
        settransaction_sub_group74d13Props,
        transaction_tab_group83b46, 
        settransaction_tab_group83b46,
        transaction_tab_group83b46Props, 
        settransaction_tab_group83b46Props,
        transaction_view_all_tab_header56057, 
        settransaction_view_all_tab_header56057,
        transaction_view_all_tab_header56057Props, 
        settransaction_view_all_tab_header56057Props,
        transaction_view_all_list_groupdf554, 
        settransaction_view_all_list_groupdf554,
        transaction_view_all_list_groupdf554Props, 
        settransaction_view_all_list_groupdf554Props,
        transaction_success_tab_header018ca, 
        settransaction_success_tab_header018ca,
        transaction_success_tab_header018caProps, 
        settransaction_success_tab_header018caProps,
        transaction_success_list_group6f30e, 
        settransaction_success_list_group6f30e,
        transaction_success_list_group6f30eProps, 
        settransaction_success_list_group6f30eProps,
        transaction_failure_tab_header2fd18, 
        settransaction_failure_tab_header2fd18,
        transaction_failure_tab_header2fd18Props, 
        settransaction_failure_tab_header2fd18Props,
        transaction_failure_list_groupa6a9e, 
        settransaction_failure_list_groupa6a9e,
        transaction_failure_list_groupa6a9eProps, 
        settransaction_failure_list_groupa6a9eProps,
        transaction_return_tab_header7afb9, 
        settransaction_return_tab_header7afb9,
        transaction_return_tab_header7afb9Props, 
        settransaction_return_tab_header7afb9Props,
        transaction_return_list_group4ab36, 
        settransaction_return_list_group4ab36,
        transaction_return_list_group4ab36Props, 
        settransaction_return_list_group4ab36Props,
        over_all_agent_groupd5815, 
        setover_all_agent_groupd5815,
        over_all_agent_groupd5815Props, 
        setover_all_agent_groupd5815Props,
        cash_in_tab_groupdbeeb, 
        setcash_in_tab_groupdbeeb,
        cash_in_tab_groupdbeebProps, 
        setcash_in_tab_groupdbeebProps,
        home_tab_header30b33, 
        sethome_tab_header30b33,
        home_tab_header30b33Props, 
        sethome_tab_header30b33Props,
        agent_home_header_group4253e, 
        setagent_home_header_group4253e,
        agent_home_header_group4253eProps, 
        setagent_home_header_group4253eProps,
        agent_home_group9fa21, 
        setagent_home_group9fa21,
        agent_home_group9fa21Props, 
        setagent_home_group9fa21Props,
        group333bb, 
        setgroup333bb,
        group333bbProps, 
        setgroup333bbProps,
        cash_in_group0c9f4, 
        setcash_in_group0c9f4,
        cash_in_group0c9f4Props, 
        setcash_in_group0c9f4Props,
        cash_out_group794cd, 
        setcash_out_group794cd,
        cash_out_group794cdProps, 
        setcash_out_group794cdProps,
        all_transaction_groupf1126, 
        setall_transaction_groupf1126,
        all_transaction_groupf1126Props, 
        setall_transaction_groupf1126Props,
        authorizations_groupebbd9, 
        setauthorizations_groupebbd9,
        authorizations_groupebbd9Props, 
        setauthorizations_groupebbd9Props,
        combo_groupfbe49, 
        setcombo_groupfbe49,
        combo_groupfbe49Props, 
        setcombo_groupfbe49Props,
        card_groupd8ab5, 
        setcard_groupd8ab5,
        card_groupd8ab5Props, 
        setcard_groupd8ab5Props,
        total_group865ac, 
        settotal_group865ac,
        total_group865acProps, 
        settotal_group865acProps,
        successful_group6db4a, 
        setsuccessful_group6db4a,
        successful_group6db4aProps, 
        setsuccessful_group6db4aProps,
        failed_groupad486, 
        setfailed_groupad486,
        failed_groupad486Props, 
        setfailed_groupad486Props,
        pending_group712e3, 
        setpending_group712e3,
        pending_group712e3Props, 
        setpending_group712e3Props,
        returned_groupdcfcf, 
        setreturned_groupdcfcf,
        returned_groupdcfcfProps, 
        setreturned_groupdcfcfProps,
        bar_chart_group43f10, 
        setbar_chart_group43f10,
        bar_chart_group43f10Props, 
        setbar_chart_group43f10Props,
        piea_chart_groupb5c9e, 
        setpiea_chart_groupb5c9e,
        piea_chart_groupb5c9eProps, 
        setpiea_chart_groupb5c9eProps,
        recent_transactions_groupf5c36, 
        setrecent_transactions_groupf5c36,
        recent_transactions_groupf5c36Props, 
        setrecent_transactions_groupf5c36Props,
        recent_tran_value_group8d7fb, 
        setrecent_tran_value_group8d7fb,
        recent_tran_value_group8d7fbProps, 
        setrecent_tran_value_group8d7fbProps,
        cash_in_tab08d92, 
        setcash_in_tab08d92,
        cash_in_tab08d92Props, 
        setcash_in_tab08d92Props,
        agent_cash_in_header_group0047a, 
        setagent_cash_in_header_group0047a,
        agent_cash_in_header_group0047aProps, 
        setagent_cash_in_header_group0047aProps,
        cash_in_sub_group517b6, 
        setcash_in_sub_group517b6,
        cash_in_sub_group517b6Props, 
        setcash_in_sub_group517b6Props,
        cash_in_details_tab_group830e2, 
        setcash_in_details_tab_group830e2,
        cash_in_details_tab_group830e2Props, 
        setcash_in_details_tab_group830e2Props,
        cash_in_details_tab_header8ba3d, 
        setcash_in_details_tab_header8ba3d,
        cash_in_details_tab_header8ba3dProps, 
        setcash_in_details_tab_header8ba3dProps,
        details_group2ccae, 
        setdetails_group2ccae,
        details_group2ccaeProps, 
        setdetails_group2ccaeProps,
        details_sub_group1cc92, 
        setdetails_sub_group1cc92,
        details_sub_group1cc92Props, 
        setdetails_sub_group1cc92Props,
        banda_enterprise_group123ad, 
        setbanda_enterprise_group123ad,
        banda_enterprise_group123adProps, 
        setbanda_enterprise_group123adProps,
        review_tab_header7f92e, 
        setreview_tab_header7f92e,
        review_tab_header7f92eProps, 
        setreview_tab_header7f92eProps,
        review_groupe9047, 
        setreview_groupe9047,
        review_groupe9047Props, 
        setreview_groupe9047Props,
        pin_header2dfab, 
        setpin_header2dfab,
        pin_header2dfabProps, 
        setpin_header2dfabProps,
        pin_group6b7b3, 
        setpin_group6b7b3,
        pin_group6b7b3Props, 
        setpin_group6b7b3Props,
        pin_value_groupa4179, 
        setpin_value_groupa4179,
        pin_value_groupa4179Props, 
        setpin_value_groupa4179Props,
        processing_tab_header65005, 
        setprocessing_tab_header65005,
        processing_tab_header65005Props, 
        setprocessing_tab_header65005Props,
        processing_groupcf32d, 
        setprocessing_groupcf32d,
        processing_groupcf32dProps, 
        setprocessing_groupcf32dProps,
        transactions5c112, 
        settransactions5c112,
        transactions5c112Props, 
        settransactions5c112Props,
        view_all_group49440, 
        setview_all_group49440,
        view_all_group49440Props, 
        setview_all_group49440Props,
        transction_lookup_tab_group50ba7, 
        settransction_lookup_tab_group50ba7,
        transction_lookup_tab_group50ba7Props, 
        settransction_lookup_tab_group50ba7Props,
        view_all88007, 
        setview_all88007,
        view_all88007Props, 
        setview_all88007Props,
        list_group0a42e, 
        setlist_group0a42e,
        list_group0a42eProps, 
        setlist_group0a42eProps,
        success_tab322ca, 
        setsuccess_tab322ca,
        success_tab322caProps, 
        setsuccess_tab322caProps,
        success_list_groupc4f8b, 
        setsuccess_list_groupc4f8b,
        success_list_groupc4f8bProps, 
        setsuccess_list_groupc4f8bProps,
        failure_tab7cf93, 
        setfailure_tab7cf93,
        failure_tab7cf93Props, 
        setfailure_tab7cf93Props,
        failure_list_group9531a, 
        setfailure_list_group9531a,
        failure_list_group9531aProps, 
        setfailure_list_group9531aProps,
        return_tab3302f, 
        setreturn_tab3302f,
        return_tab3302fProps, 
        setreturn_tab3302fProps,
        return_list_group8f2a3, 
        setreturn_list_group8f2a3,
        return_list_group8f2a3Props, 
        setreturn_list_group8f2a3Props,
        welcome_textc8edf,
        setwelcome_textc8edf, 
        welcome_textc8edfProps,
        setwelcome_textc8edfProps,
        welcome_user_name_text8c315,
        setwelcome_user_name_text8c315, 
        welcome_user_name_text8c315Props,
        setwelcome_user_name_text8c315Props,
        welcome_content_text363f7,
        setwelcome_content_text363f7, 
        welcome_content_text363f7Props,
        setwelcome_content_text363f7Props,
        welcome_date_textbcbff,
        setwelcome_date_textbcbff, 
        welcome_date_textbcbffProps,
        setwelcome_date_textbcbffProps,
        available_balance_text2b6a5,
        setavailable_balance_text2b6a5, 
        available_balance_text2b6a5Props,
        setavailable_balance_text2b6a5Props,
        available_balance_currency_value68aff,
        setavailable_balance_currency_value68aff, 
        available_balance_currency_value68affProps,
        setavailable_balance_currency_value68affProps,
        available_balance_amount_value65073,
        setavailable_balance_amount_value65073, 
        available_balance_amount_value65073Props,
        setavailable_balance_amount_value65073Props,
        send_text904d8,
        setsend_text904d8, 
        send_text904d8Props,
        setsend_text904d8Props,
        with_dralwel_text62de4,
        setwith_dralwel_text62de4, 
        with_dralwel_text62de4Props,
        setwith_dralwel_text62de4Props,
        transfer_text8a925,
        settransfer_text8a925, 
        transfer_text8a925Props,
        settransfer_text8a925Props,
        start_send_currency_value7cf1d,
        setstart_send_currency_value7cf1d, 
        start_send_currency_value7cf1dProps,
        setstart_send_currency_value7cf1dProps,
        start_send_amount_valueb1ba8,
        setstart_send_amount_valueb1ba8, 
        start_send_amount_valueb1ba8Props,
        setstart_send_amount_valueb1ba8Props,
        of_text4f07a,
        setof_text4f07a, 
        of_text4f07aProps,
        setof_text4f07aProps,
        end_send_currency_value5edb5,
        setend_send_currency_value5edb5, 
        end_send_currency_value5edb5Props,
        setend_send_currency_value5edb5Props,
        end_send_amount_valuef649a,
        setend_send_amount_valuef649a, 
        end_send_amount_valuef649aProps,
        setend_send_amount_valuef649aProps,
        up_to_withdrawal_text60c7d,
        setup_to_withdrawal_text60c7d, 
        up_to_withdrawal_text60c7dProps,
        setup_to_withdrawal_text60c7dProps,
        withdrawal_currency_value67c6d,
        setwithdrawal_currency_value67c6d, 
        withdrawal_currency_value67c6dProps,
        setwithdrawal_currency_value67c6dProps,
        withdrawal_amount_valueb3014,
        setwithdrawal_amount_valueb3014, 
        withdrawal_amount_valueb3014Props,
        setwithdrawal_amount_valueb3014Props,
        up_to_transfer_textb18f2,
        setup_to_transfer_textb18f2, 
        up_to_transfer_textb18f2Props,
        setup_to_transfer_textb18f2Props,
        transfer_currency_valuedb513,
        settransfer_currency_valuedb513, 
        transfer_currency_valuedb513Props,
        settransfer_currency_valuedb513Props,
        transfer_amount_value4c12b,
        settransfer_amount_value4c12b, 
        transfer_amount_value4c12bProps,
        settransfer_amount_value4c12bProps,
        withdraw_home_icon76845,
        setwithdraw_home_icon76845, 
        withdraw_home_icon76845Props,
        setwithdraw_home_icon76845Props,
        withdraw_cash_home_text5ce73,
        setwithdraw_cash_home_text5ce73, 
        withdraw_cash_home_text5ce73Props,
        setwithdraw_cash_home_text5ce73Props,
        at_an_agent_near_you_home_textc2996,
        setat_an_agent_near_you_home_textc2996, 
        at_an_agent_near_you_home_textc2996Props,
        setat_an_agent_near_you_home_textc2996Props,
        send_home_icon35db9,
        setsend_home_icon35db9, 
        send_home_icon35db9Props,
        setsend_home_icon35db9Props,
        send_money_home_textaeb2d,
        setsend_money_home_textaeb2d, 
        send_money_home_textaeb2dProps,
        setsend_money_home_textaeb2dProps,
        to_another_wallet_home_text590b5,
        setto_another_wallet_home_text590b5, 
        to_another_wallet_home_text590b5Props,
        setto_another_wallet_home_text590b5Props,
        approval_home_iconaab7b,
        setapproval_home_iconaab7b, 
        approval_home_iconaab7bProps,
        setapproval_home_iconaab7bProps,
        approval_requests_home_textd5448,
        setapproval_requests_home_textd5448, 
        approval_requests_home_textd5448Props,
        setapproval_requests_home_textd5448Props,
        waiting_home_text62b23,
        setwaiting_home_text62b23, 
        waiting_home_text62b23Props,
        setwaiting_home_text62b23Props,
        all_transaction_home_icon89251,
        setall_transaction_home_icon89251, 
        all_transaction_home_icon89251Props,
        setall_transaction_home_icon89251Props,
        all_transaction_home_text6fb02,
        setall_transaction_home_text6fb02, 
        all_transaction_home_text6fb02Props,
        setall_transaction_home_text6fb02Props,
        lookup_and_journeys_home_text67b59,
        setlookup_and_journeys_home_text67b59, 
        lookup_and_journeys_home_text67b59Props,
        setlookup_and_journeys_home_text67b59Props,
        date_range_text0fc73,
        setdate_range_text0fc73, 
        date_range_text0fc73Props,
        setdate_range_text0fc73Props,
        transaction_type_texta2655,
        settransaction_type_texta2655, 
        transaction_type_texta2655Props,
        settransaction_type_texta2655Props,
        status_text7a7bd,
        setstatus_text7a7bd, 
        status_text7a7bdProps,
        setstatus_text7a7bdProps,
        date_range_combobox94fcf,
        setdate_range_combobox94fcf, 
        date_range_combobox94fcfProps,
        setdate_range_combobox94fcfProps,
        transaction_type_combobox3ea1b,
        settransaction_type_combobox3ea1b, 
        transaction_type_combobox3ea1bProps,
        settransaction_type_combobox3ea1bProps,
        status_combobox46647,
        setstatus_combobox46647, 
        status_combobox46647Props,
        setstatus_combobox46647Props,
        reset_filters_button83147,
        setreset_filters_button83147, 
        reset_filters_button83147Props,
        setreset_filters_button83147Props,
        total_textb9702,
        settotal_textb9702, 
        total_textb9702Props,
        settotal_textb9702Props,
        total_count_valued4a0e,
        settotal_count_valued4a0e, 
        total_count_valued4a0eProps,
        settotal_count_valued4a0eProps,
        total_currency_text01323,
        settotal_currency_text01323, 
        total_currency_text01323Props,
        settotal_currency_text01323Props,
        total_amount_value94b4e,
        settotal_amount_value94b4e, 
        total_amount_value94b4eProps,
        settotal_amount_value94b4eProps,
        successful_texta83f0,
        setsuccessful_texta83f0, 
        successful_texta83f0Props,
        setsuccessful_texta83f0Props,
        successful_count_value40cb6,
        setsuccessful_count_value40cb6, 
        successful_count_value40cb6Props,
        setsuccessful_count_value40cb6Props,
        successful_currency_textffd88,
        setsuccessful_currency_textffd88, 
        successful_currency_textffd88Props,
        setsuccessful_currency_textffd88Props,
        successful_amount_value4bf25,
        setsuccessful_amount_value4bf25, 
        successful_amount_value4bf25Props,
        setsuccessful_amount_value4bf25Props,
        failed_text89941,
        setfailed_text89941, 
        failed_text89941Props,
        setfailed_text89941Props,
        failed_count_valuedea61,
        setfailed_count_valuedea61, 
        failed_count_valuedea61Props,
        setfailed_count_valuedea61Props,
        failed_currency_text31c95,
        setfailed_currency_text31c95, 
        failed_currency_text31c95Props,
        setfailed_currency_text31c95Props,
        failed_amont_value45f34,
        setfailed_amont_value45f34, 
        failed_amont_value45f34Props,
        setfailed_amont_value45f34Props,
        pending_text6510c,
        setpending_text6510c, 
        pending_text6510cProps,
        setpending_text6510cProps,
        pending_count_valuea92c7,
        setpending_count_valuea92c7, 
        pending_count_valuea92c7Props,
        setpending_count_valuea92c7Props,
        pending_currency_text8bb08,
        setpending_currency_text8bb08, 
        pending_currency_text8bb08Props,
        setpending_currency_text8bb08Props,
        pending_amount_value39f7d,
        setpending_amount_value39f7d, 
        pending_amount_value39f7dProps,
        setpending_amount_value39f7dProps,
        returned_text0e243,
        setreturned_text0e243, 
        returned_text0e243Props,
        setreturned_text0e243Props,
        returned_count_value44200,
        setreturned_count_value44200, 
        returned_count_value44200Props,
        setreturned_count_value44200Props,
        returned_currency_textf6e5b,
        setreturned_currency_textf6e5b, 
        returned_currency_textf6e5bProps,
        setreturned_currency_textf6e5bProps,
        returned_amount_value0715d,
        setreturned_amount_value0715d, 
        returned_amount_value0715dProps,
        setreturned_amount_value0715dProps,
        bar_chart_labela7e3e,
        setbar_chart_labela7e3e, 
        bar_chart_labela7e3eProps,
        setbar_chart_labela7e3eProps,
        transaction_barchartd2b5f,
        settransaction_barchartd2b5f, 
        transaction_barchartd2b5fProps,
        settransaction_barchartd2b5fProps,
        status_mix_label82d4d,
        setstatus_mix_label82d4d, 
        status_mix_label82d4dProps,
        setstatus_mix_label82d4dProps,
        piecharted4f6,
        setpiecharted4f6, 
        piecharted4f6Props,
        setpiecharted4f6Props,
        recent_transactions_label65728,
        setrecent_transactions_label65728, 
        recent_transactions_label65728Props,
        setrecent_transactions_label65728Props,
        recent_transactions_view_all_button9dad6,
        setrecent_transactions_view_all_button9dad6, 
        recent_transactions_view_all_button9dad6Props,
        setrecent_transactions_view_all_button9dad6Props,
        recent_tran_textb9c6a,
        setrecent_tran_textb9c6a, 
        recent_tran_textb9c6aProps,
        setrecent_tran_textb9c6aProps,
        recent_tran_amount_text4f7d8,
        setrecent_tran_amount_text4f7d8, 
        recent_tran_amount_text4f7d8Props,
        setrecent_tran_amount_text4f7d8Props,
        recent_tran_process_status_text45c2a,
        setrecent_tran_process_status_text45c2a, 
        recent_tran_process_status_text45c2aProps,
        setrecent_tran_process_status_text45c2aProps,
        recent_tran_id_textee6f8,
        setrecent_tran_id_textee6f8, 
        recent_tran_id_textee6f8Props,
        setrecent_tran_id_textee6f8Props,
        recent_tran_date_text114a9,
        setrecent_tran_date_text114a9, 
        recent_tran_date_text114a9Props,
        setrecent_tran_date_text114a9Props,
        withdraw_cash_textf17eb,
        setwithdraw_cash_textf17eb, 
        withdraw_cash_textf17ebProps,
        setwithdraw_cash_textf17ebProps,
        withdraw_cash_content_text194e8,
        setwithdraw_cash_content_text194e8, 
        withdraw_cash_content_text194e8Props,
        setwithdraw_cash_content_text194e8Props,
        withdraw_cash_at_anagent_text9ad0e,
        setwithdraw_cash_at_anagent_text9ad0e, 
        withdraw_cash_at_anagent_text9ad0eProps,
        setwithdraw_cash_at_anagent_text9ad0eProps,
        withdraw_cash_from_wallet_text28232,
        setwithdraw_cash_from_wallet_text28232, 
        withdraw_cash_from_wallet_text28232Props,
        setwithdraw_cash_from_wallet_text28232Props,
        withdraw_cash_from_wallet_name_value67c62,
        setwithdraw_cash_from_wallet_name_value67c62, 
        withdraw_cash_from_wallet_name_value67c62Props,
        setwithdraw_cash_from_wallet_name_value67c62Props,
        withdraw_cash_from_wallet_moblie_value30bb1,
        setwithdraw_cash_from_wallet_moblie_value30bb1, 
        withdraw_cash_from_wallet_moblie_value30bb1Props,
        setwithdraw_cash_from_wallet_moblie_value30bb1Props,
        withdraw_cash_from_wallet_balance_text49b24,
        setwithdraw_cash_from_wallet_balance_text49b24, 
        withdraw_cash_from_wallet_balance_text49b24Props,
        setwithdraw_cash_from_wallet_balance_text49b24Props,
        withdraw_cash_from_wallet_currency_texte53e2,
        setwithdraw_cash_from_wallet_currency_texte53e2, 
        withdraw_cash_from_wallet_currency_texte53e2Props,
        setwithdraw_cash_from_wallet_currency_texte53e2Props,
        withdraw_cash_from_wallet_amount_value524d1,
        setwithdraw_cash_from_wallet_amount_value524d1, 
        withdraw_cash_from_wallet_amount_value524d1Props,
        setwithdraw_cash_from_wallet_amount_value524d1Props,
        withdraw_cash_agent_till_code_text2cf97,
        setwithdraw_cash_agent_till_code_text2cf97, 
        withdraw_cash_agent_till_code_text2cf97Props,
        setwithdraw_cash_agent_till_code_text2cf97Props,
        withdraw_cash_agent_till_code_comboboxeb499,
        setwithdraw_cash_agent_till_code_comboboxeb499, 
        withdraw_cash_agent_till_code_comboboxeb499Props,
        setwithdraw_cash_agent_till_code_comboboxeb499Props,
        withdraw_cash_agent_till_code_content_textc508e,
        setwithdraw_cash_agent_till_code_content_textc508e, 
        withdraw_cash_agent_till_code_content_textc508eProps,
        setwithdraw_cash_agent_till_code_content_textc508eProps,
        withdraw_cash_amount_to_withdraw_texta4a36,
        setwithdraw_cash_amount_to_withdraw_texta4a36, 
        withdraw_cash_amount_to_withdraw_texta4a36Props,
        setwithdraw_cash_amount_to_withdraw_texta4a36Props,
        withdraw_cash_amount_to_withdraw_amount_value974c8,
        setwithdraw_cash_amount_to_withdraw_amount_value974c8, 
        withdraw_cash_amount_to_withdraw_amount_value974c8Props,
        setwithdraw_cash_amount_to_withdraw_amount_value974c8Props,
        withdraw_cash_amount_to_withdraw_currency_text019a7,
        setwithdraw_cash_amount_to_withdraw_currency_text019a7, 
        withdraw_cash_amount_to_withdraw_currency_text019a7Props,
        setwithdraw_cash_amount_to_withdraw_currency_text019a7Props,
        withdraw_cash_review_withdrawal_button2c40d,
        setwithdraw_cash_review_withdrawal_button2c40d, 
        withdraw_cash_review_withdrawal_button2c40dProps,
        setwithdraw_cash_review_withdrawal_button2c40dProps,
        customwidgetc5320,
        setcustomwidgetc5320, 
        customwidgetc5320Props,
        setcustomwidgetc5320Props,
        cust_customwidget949f2,
        setcust_customwidget949f2, 
        cust_customwidget949f2Props,
        setcust_customwidget949f2Props,
        withdraw_cash_review_withdraw_cash_textb12aa,
        setwithdraw_cash_review_withdraw_cash_textb12aa, 
        withdraw_cash_review_withdraw_cash_textb12aaProps,
        setwithdraw_cash_review_withdraw_cash_textb12aaProps,
        withdraw_cash_review_withdraw_at_text814dd,
        setwithdraw_cash_review_withdraw_at_text814dd, 
        withdraw_cash_review_withdraw_at_text814ddProps,
        setwithdraw_cash_review_withdraw_at_text814ddProps,
        withdraw_cash_review_legal_name_valuebcfd8,
        setwithdraw_cash_review_legal_name_valuebcfd8, 
        withdraw_cash_review_legal_name_valuebcfd8Props,
        setwithdraw_cash_review_legal_name_valuebcfd8Props,
        withdraw_cash_review_till_text17afc,
        setwithdraw_cash_review_till_text17afc, 
        withdraw_cash_review_till_text17afcProps,
        setwithdraw_cash_review_till_text17afcProps,
        withdraw_cash_review_agent_code_value15e3d,
        setwithdraw_cash_review_agent_code_value15e3d, 
        withdraw_cash_review_agent_code_value15e3dProps,
        setwithdraw_cash_review_agent_code_value15e3dProps,
        withdraw_cash_review_location_text52cc0,
        setwithdraw_cash_review_location_text52cc0, 
        withdraw_cash_review_location_text52cc0Props,
        setwithdraw_cash_review_location_text52cc0Props,
        withdraw_cash_review_physical_address_value4aa65,
        setwithdraw_cash_review_physical_address_value4aa65, 
        withdraw_cash_review_physical_address_value4aa65Props,
        setwithdraw_cash_review_physical_address_value4aa65Props,
        withdraw_cash_review_town_value5c30c,
        setwithdraw_cash_review_town_value5c30c, 
        withdraw_cash_review_town_value5c30cProps,
        setwithdraw_cash_review_town_value5c30cProps,
        withdraw_cash_review_amount_text056b8,
        setwithdraw_cash_review_amount_text056b8, 
        withdraw_cash_review_amount_text056b8Props,
        setwithdraw_cash_review_amount_text056b8Props,
        withdraw_cash_review_amount_currency_text6709b,
        setwithdraw_cash_review_amount_currency_text6709b, 
        withdraw_cash_review_amount_currency_text6709bProps,
        setwithdraw_cash_review_amount_currency_text6709bProps,
        withdraw_cash_review_amount_amount_valuee0bc7,
        setwithdraw_cash_review_amount_amount_valuee0bc7, 
        withdraw_cash_review_amount_amount_valuee0bc7Props,
        setwithdraw_cash_review_amount_amount_valuee0bc7Props,
        withdraw_cash_review_fee_text22e12,
        setwithdraw_cash_review_fee_text22e12, 
        withdraw_cash_review_fee_text22e12Props,
        setwithdraw_cash_review_fee_text22e12Props,
        withdraw_cash_review_fee_currency_text6032f,
        setwithdraw_cash_review_fee_currency_text6032f, 
        withdraw_cash_review_fee_currency_text6032fProps,
        setwithdraw_cash_review_fee_currency_text6032fProps,
        withdraw_cash_review_fee_amount_value9fef7,
        setwithdraw_cash_review_fee_amount_value9fef7, 
        withdraw_cash_review_fee_amount_value9fef7Props,
        setwithdraw_cash_review_fee_amount_value9fef7Props,
        withdraw_cash_review_tax_text2e07e,
        setwithdraw_cash_review_tax_text2e07e, 
        withdraw_cash_review_tax_text2e07eProps,
        setwithdraw_cash_review_tax_text2e07eProps,
        withdraw_cash_review_tax_currency_text2e507,
        setwithdraw_cash_review_tax_currency_text2e507, 
        withdraw_cash_review_tax_currency_text2e507Props,
        setwithdraw_cash_review_tax_currency_text2e507Props,
        withdraw_cash_review_tax_amount_value4cab5,
        setwithdraw_cash_review_tax_amount_value4cab5, 
        withdraw_cash_review_tax_amount_value4cab5Props,
        setwithdraw_cash_review_tax_amount_value4cab5Props,
        withdraw_cash_review_dividerb956b,
        setwithdraw_cash_review_dividerb956b, 
        withdraw_cash_review_dividerb956bProps,
        setwithdraw_cash_review_dividerb956bProps,
        withdraw_cash_review_total_you_pay_text90a7f,
        setwithdraw_cash_review_total_you_pay_text90a7f, 
        withdraw_cash_review_total_you_pay_text90a7fProps,
        setwithdraw_cash_review_total_you_pay_text90a7fProps,
        withdraw_cash_review_total_currency_text52364,
        setwithdraw_cash_review_total_currency_text52364, 
        withdraw_cash_review_total_currency_text52364Props,
        setwithdraw_cash_review_total_currency_text52364Props,
        withdraw_cash_review_total_amount_value06421,
        setwithdraw_cash_review_total_amount_value06421, 
        withdraw_cash_review_total_amount_value06421Props,
        setwithdraw_cash_review_total_amount_value06421Props,
        withdraw_cash_review_edit_details_button2c2b4,
        setwithdraw_cash_review_edit_details_button2c2b4, 
        withdraw_cash_review_edit_details_button2c2b4Props,
        setwithdraw_cash_review_edit_details_button2c2b4Props,
        withdraw_cash_review_confirm_buttoncbfd7,
        setwithdraw_cash_review_confirm_buttoncbfd7, 
        withdraw_cash_review_confirm_buttoncbfd7Props,
        setwithdraw_cash_review_confirm_buttoncbfd7Props,
        withdraw_cash_pin_enter_text77e64,
        setwithdraw_cash_pin_enter_text77e64, 
        withdraw_cash_pin_enter_text77e64Props,
        setwithdraw_cash_pin_enter_text77e64Props,
        withdraw_cash_pin_currency_textb5e36,
        setwithdraw_cash_pin_currency_textb5e36, 
        withdraw_cash_pin_currency_textb5e36Props,
        setwithdraw_cash_pin_currency_textb5e36Props,
        withdraw_cash_pin_amount_text96963,
        setwithdraw_cash_pin_amount_text96963, 
        withdraw_cash_pin_amount_text96963Props,
        setwithdraw_cash_pin_amount_text96963Props,
        withdraw_cash_your_pin_currency_textf0174,
        setwithdraw_cash_your_pin_currency_textf0174, 
        withdraw_cash_your_pin_currency_textf0174Props,
        setwithdraw_cash_your_pin_currency_textf0174Props,
        withdraw_cash_pin_digits_text8ee7d,
        setwithdraw_cash_pin_digits_text8ee7d, 
        withdraw_cash_pin_digits_text8ee7dProps,
        setwithdraw_cash_pin_digits_text8ee7dProps,
        withdraw_cash_pin_back_button7e640,
        setwithdraw_cash_pin_back_button7e640, 
        withdraw_cash_pin_back_button7e640Props,
        setwithdraw_cash_pin_back_button7e640Props,
        withdraw_cash_pin_confirm_payment_button810cb,
        setwithdraw_cash_pin_confirm_payment_button810cb, 
        withdraw_cash_pin_confirm_payment_button810cbProps,
        setwithdraw_cash_pin_confirm_payment_button810cbProps,
        transaction_look_up_texta95dd,
        settransaction_look_up_texta95dd, 
        transaction_look_up_texta95ddProps,
        settransaction_look_up_texta95ddProps,
        transaction_look_up_content_texteb346,
        settransaction_look_up_content_texteb346, 
        transaction_look_up_content_texteb346Props,
        settransaction_look_up_content_texteb346Props,
        view_all_referencecd9c4,
        setview_all_referencecd9c4, 
        view_all_referencecd9c4Props,
        setview_all_referencecd9c4Props,
        view_all_date_and_timed4eee,
        setview_all_date_and_timed4eee, 
        view_all_date_and_timed4eeeProps,
        setview_all_date_and_timed4eeeProps,
        view_all_type4a499,
        setview_all_type4a499, 
        view_all_type4a499Props,
        setview_all_type4a499Props,
        view_all_senderda0f2,
        setview_all_senderda0f2, 
        view_all_senderda0f2Props,
        setview_all_senderda0f2Props,
        view_all_beneficiaryb43cc,
        setview_all_beneficiaryb43cc, 
        view_all_beneficiaryb43ccProps,
        setview_all_beneficiaryb43ccProps,
        view_all_amount860a0,
        setview_all_amount860a0, 
        view_all_amount860a0Props,
        setview_all_amount860a0Props,
        view_all_process_status8407b,
        setview_all_process_status8407b, 
        view_all_process_status8407bProps,
        setview_all_process_status8407bProps,
        success_referenceb237b,
        setsuccess_referenceb237b, 
        success_referenceb237bProps,
        setsuccess_referenceb237bProps,
        success_date_and_timeac372,
        setsuccess_date_and_timeac372, 
        success_date_and_timeac372Props,
        setsuccess_date_and_timeac372Props,
        success_all_type473fd,
        setsuccess_all_type473fd, 
        success_all_type473fdProps,
        setsuccess_all_type473fdProps,
        success_sendere2987,
        setsuccess_sendere2987, 
        success_sendere2987Props,
        setsuccess_sendere2987Props,
        success_beneficiary9f5f5,
        setsuccess_beneficiary9f5f5, 
        success_beneficiary9f5f5Props,
        setsuccess_beneficiary9f5f5Props,
        success_amount87cec,
        setsuccess_amount87cec, 
        success_amount87cecProps,
        setsuccess_amount87cecProps,
        success_process_statusba406,
        setsuccess_process_statusba406, 
        success_process_statusba406Props,
        setsuccess_process_statusba406Props,
        failure_reference29370,
        setfailure_reference29370, 
        failure_reference29370Props,
        setfailure_reference29370Props,
        failure_date_and_time09c14,
        setfailure_date_and_time09c14, 
        failure_date_and_time09c14Props,
        setfailure_date_and_time09c14Props,
        failure_typec2c69,
        setfailure_typec2c69, 
        failure_typec2c69Props,
        setfailure_typec2c69Props,
        failure_sender8ed8a,
        setfailure_sender8ed8a, 
        failure_sender8ed8aProps,
        setfailure_sender8ed8aProps,
        failure_beneficiary58ef3,
        setfailure_beneficiary58ef3, 
        failure_beneficiary58ef3Props,
        setfailure_beneficiary58ef3Props,
        failure_amount49cc6,
        setfailure_amount49cc6, 
        failure_amount49cc6Props,
        setfailure_amount49cc6Props,
        failure_process_status4c1a2,
        setfailure_process_status4c1a2, 
        failure_process_status4c1a2Props,
        setfailure_process_status4c1a2Props,
        return_referencef5029,
        setreturn_referencef5029, 
        return_referencef5029Props,
        setreturn_referencef5029Props,
        return_date_and_time01e22,
        setreturn_date_and_time01e22, 
        return_date_and_time01e22Props,
        setreturn_date_and_time01e22Props,
        return_typee2b4a,
        setreturn_typee2b4a, 
        return_typee2b4aProps,
        setreturn_typee2b4aProps,
        return_sender14f3c,
        setreturn_sender14f3c, 
        return_sender14f3cProps,
        setreturn_sender14f3cProps,
        return_beneficiaryc0511,
        setreturn_beneficiaryc0511, 
        return_beneficiaryc0511Props,
        setreturn_beneficiaryc0511Props,
        return_amount16514,
        setreturn_amount16514, 
        return_amount16514Props,
        setreturn_amount16514Props,
        return_process_statusbed3e,
        setreturn_process_statusbed3e, 
        return_process_statusbed3eProps,
        setreturn_process_statusbed3eProps,
        agent_dashboard_text0c0ee,
        setagent_dashboard_text0c0ee, 
        agent_dashboard_text0c0eeProps,
        setagent_dashboard_text0c0eeProps,
        home_title_text96afa,
        sethome_title_text96afa, 
        home_title_text96afaProps,
        sethome_title_text96afaProps,
        current_date_text94ee4,
        setcurrent_date_text94ee4, 
        current_date_text94ee4Props,
        setcurrent_date_text94ee4Props,
        available_balance_text4b72d,
        setavailable_balance_text4b72d, 
        available_balance_text4b72dProps,
        setavailable_balance_text4b72dProps,
        till_value_bind_text30196,
        settill_value_bind_text30196, 
        till_value_bind_text30196Props,
        settill_value_bind_text30196Props,
        available_balance_currency_valued156d,
        setavailable_balance_currency_valued156d, 
        available_balance_currency_valued156dProps,
        setavailable_balance_currency_valued156dProps,
        available_balance_amount_value1714a,
        setavailable_balance_amount_value1714a, 
        available_balance_amount_value1714aProps,
        setavailable_balance_amount_value1714aProps,
        send_textb4952,
        setsend_textb4952, 
        send_textb4952Props,
        setsend_textb4952Props,
        with_dralwel_textd5abc,
        setwith_dralwel_textd5abc, 
        with_dralwel_textd5abcProps,
        setwith_dralwel_textd5abcProps,
        transfer_texte3ae6,
        settransfer_texte3ae6, 
        transfer_texte3ae6Props,
        settransfer_texte3ae6Props,
        start_send_currency_value69b6e,
        setstart_send_currency_value69b6e, 
        start_send_currency_value69b6eProps,
        setstart_send_currency_value69b6eProps,
        end_send_amount_value9bd67,
        setend_send_amount_value9bd67, 
        end_send_amount_value9bd67Props,
        setend_send_amount_value9bd67Props,
        withdrawal_currency_value557df,
        setwithdrawal_currency_value557df, 
        withdrawal_currency_value557dfProps,
        setwithdrawal_currency_value557dfProps,
        withdrawal_amount_valuef06d6,
        setwithdrawal_amount_valuef06d6, 
        withdrawal_amount_valuef06d6Props,
        setwithdrawal_amount_valuef06d6Props,
        up_to_transfer_text7eb60,
        setup_to_transfer_text7eb60, 
        up_to_transfer_text7eb60Props,
        setup_to_transfer_text7eb60Props,
        withdraw_icone9feb,
        setwithdraw_icone9feb, 
        withdraw_icone9febProps,
        setwithdraw_icone9febProps,
        withdraw_cash_text5dd9a,
        setwithdraw_cash_text5dd9a, 
        withdraw_cash_text5dd9aProps,
        setwithdraw_cash_text5dd9aProps,
        at_an_agent_near_you_text8509b,
        setat_an_agent_near_you_text8509b, 
        at_an_agent_near_you_text8509bProps,
        setat_an_agent_near_you_text8509bProps,
        send_iconaa0ba,
        setsend_iconaa0ba, 
        send_iconaa0baProps,
        setsend_iconaa0baProps,
        send_money_text4b2c5,
        setsend_money_text4b2c5, 
        send_money_text4b2c5Props,
        setsend_money_text4b2c5Props,
        to_another_wallet_textb54ec,
        setto_another_wallet_textb54ec, 
        to_another_wallet_textb54ecProps,
        setto_another_wallet_textb54ecProps,
        all_transaction_icon1df92,
        setall_transaction_icon1df92, 
        all_transaction_icon1df92Props,
        setall_transaction_icon1df92Props,
        all_transaction_text545f8,
        setall_transaction_text545f8, 
        all_transaction_text545f8Props,
        setall_transaction_text545f8Props,
        lookup_and_journeys_text3a42b,
        setlookup_and_journeys_text3a42b, 
        lookup_and_journeys_text3a42bProps,
        setlookup_and_journeys_text3a42bProps,
        approval_iconce8f5,
        setapproval_iconce8f5, 
        approval_iconce8f5Props,
        setapproval_iconce8f5Props,
        approval_requests_text14d9c,
        setapproval_requests_text14d9c, 
        approval_requests_text14d9cProps,
        setapproval_requests_text14d9cProps,
        waiting_text09d8b,
        setwaiting_text09d8b, 
        waiting_text09d8bProps,
        setwaiting_text09d8bProps,
        date_range_text43e85,
        setdate_range_text43e85, 
        date_range_text43e85Props,
        setdate_range_text43e85Props,
        transaction_type_textd1cd5,
        settransaction_type_textd1cd5, 
        transaction_type_textd1cd5Props,
        settransaction_type_textd1cd5Props,
        status_text9ed1f,
        setstatus_text9ed1f, 
        status_text9ed1fProps,
        setstatus_text9ed1fProps,
        date_range_combobox8bf80,
        setdate_range_combobox8bf80, 
        date_range_combobox8bf80Props,
        setdate_range_combobox8bf80Props,
        transaction_type_comboboxe7b4c,
        settransaction_type_comboboxe7b4c, 
        transaction_type_comboboxe7b4cProps,
        settransaction_type_comboboxe7b4cProps,
        status_combobox58de9,
        setstatus_combobox58de9, 
        status_combobox58de9Props,
        setstatus_combobox58de9Props,
        reset_filters_buttona7c25,
        setreset_filters_buttona7c25, 
        reset_filters_buttona7c25Props,
        setreset_filters_buttona7c25Props,
        total_text01d43,
        settotal_text01d43, 
        total_text01d43Props,
        settotal_text01d43Props,
        total_count_value774b0,
        settotal_count_value774b0, 
        total_count_value774b0Props,
        settotal_count_value774b0Props,
        total_currency_textc3655,
        settotal_currency_textc3655, 
        total_currency_textc3655Props,
        settotal_currency_textc3655Props,
        total_amount_value009aa,
        settotal_amount_value009aa, 
        total_amount_value009aaProps,
        settotal_amount_value009aaProps,
        successful_text62f5e,
        setsuccessful_text62f5e, 
        successful_text62f5eProps,
        setsuccessful_text62f5eProps,
        successful_count_value53b96,
        setsuccessful_count_value53b96, 
        successful_count_value53b96Props,
        setsuccessful_count_value53b96Props,
        successful_currency_text846ec,
        setsuccessful_currency_text846ec, 
        successful_currency_text846ecProps,
        setsuccessful_currency_text846ecProps,
        successful_amount_value5721e,
        setsuccessful_amount_value5721e, 
        successful_amount_value5721eProps,
        setsuccessful_amount_value5721eProps,
        failed_texta2d39,
        setfailed_texta2d39, 
        failed_texta2d39Props,
        setfailed_texta2d39Props,
        failed_count_valued27be,
        setfailed_count_valued27be, 
        failed_count_valued27beProps,
        setfailed_count_valued27beProps,
        failed_currency_textff4b9,
        setfailed_currency_textff4b9, 
        failed_currency_textff4b9Props,
        setfailed_currency_textff4b9Props,
        failed_amont_value33197,
        setfailed_amont_value33197, 
        failed_amont_value33197Props,
        setfailed_amont_value33197Props,
        pending_text9cde2,
        setpending_text9cde2, 
        pending_text9cde2Props,
        setpending_text9cde2Props,
        pending_count_value12136,
        setpending_count_value12136, 
        pending_count_value12136Props,
        setpending_count_value12136Props,
        pending_currency_text323d9,
        setpending_currency_text323d9, 
        pending_currency_text323d9Props,
        setpending_currency_text323d9Props,
        pending_amount_valuec24a3,
        setpending_amount_valuec24a3, 
        pending_amount_valuec24a3Props,
        setpending_amount_valuec24a3Props,
        returned_text51ea1,
        setreturned_text51ea1, 
        returned_text51ea1Props,
        setreturned_text51ea1Props,
        returned_count_value80eef,
        setreturned_count_value80eef, 
        returned_count_value80eefProps,
        setreturned_count_value80eefProps,
        returned_currency_textfe5da,
        setreturned_currency_textfe5da, 
        returned_currency_textfe5daProps,
        setreturned_currency_textfe5daProps,
        returned_amount_value45c0e,
        setreturned_amount_value45c0e, 
        returned_amount_value45c0eProps,
        setreturned_amount_value45c0eProps,
        bar_chart_label47b6d,
        setbar_chart_label47b6d, 
        bar_chart_label47b6dProps,
        setbar_chart_label47b6dProps,
        transaction_barchartf5611,
        settransaction_barchartf5611, 
        transaction_barchartf5611Props,
        settransaction_barchartf5611Props,
        status_mix_labele0179,
        setstatus_mix_labele0179, 
        status_mix_labele0179Props,
        setstatus_mix_labele0179Props,
        piechart25408,
        setpiechart25408, 
        piechart25408Props,
        setpiechart25408Props,
        recent_transactions_label0e49b,
        setrecent_transactions_label0e49b, 
        recent_transactions_label0e49bProps,
        setrecent_transactions_label0e49bProps,
        recent_transactions_view_all_button2d297,
        setrecent_transactions_view_all_button2d297, 
        recent_transactions_view_all_button2d297Props,
        setrecent_transactions_view_all_button2d297Props,
        tran_cr_amount_text2c45b,
        settran_cr_amount_text2c45b, 
        tran_cr_amount_text2c45bProps,
        settran_cr_amount_text2c45bProps,
        tran_category_text7101c,
        settran_category_text7101c, 
        tran_category_text7101cProps,
        settran_category_text7101cProps,
        tran_created_date_text6ba94,
        settran_created_date_text6ba94, 
        tran_created_date_text6ba94Props,
        settran_created_date_text6ba94Props,
        tran_id_text7e99e,
        settran_id_text7e99e, 
        tran_id_text7e99eProps,
        settran_id_text7e99eProps,
        tran_process_status_text8839e,
        settran_process_status_text8839e, 
        tran_process_status_text8839eProps,
        settran_process_status_text8839eProps,
        cash_in_text7cf81,
        setcash_in_text7cf81, 
        cash_in_text7cf81Props,
        setcash_in_text7cf81Props,
        cash_in_title_textc575e,
        setcash_in_title_textc575e, 
        cash_in_title_textc575eProps,
        setcash_in_title_textc575eProps,
        cash_in_cust_text0544a,
        setcash_in_cust_text0544a, 
        cash_in_cust_text0544aProps,
        setcash_in_cust_text0544aProps,
        legal_name_text7800e,
        setlegal_name_text7800e, 
        legal_name_text7800eProps,
        setlegal_name_text7800eProps,
        banda_enterprise2_text136ba,
        setbanda_enterprise2_text136ba, 
        banda_enterprise2_text136baProps,
        setbanda_enterprise2_text136baProps,
        trading_name_text3e48c,
        settrading_name_text3e48c, 
        trading_name_text3e48cProps,
        settrading_name_text3e48cProps,
        agent_float_name_text4520c,
        setagent_float_name_text4520c, 
        agent_float_name_text4520cProps,
        setagent_float_name_text4520cProps,
        available_balance1_amount_value59dee,
        setavailable_balance1_amount_value59dee, 
        available_balance1_amount_value59deeProps,
        setavailable_balance1_amount_value59deeProps,
        customer_number_dropdown98bdf,
        setcustomer_number_dropdown98bdf, 
        customer_number_dropdown98bdfProps,
        setcustomer_number_dropdown98bdfProps,
        check_cust_id_textb10fa,
        setcheck_cust_id_textb10fa, 
        check_cust_id_textb10faProps,
        setcheck_cust_id_textb10faProps,
        cash_recevide_from_cus_textf5dc8,
        setcash_recevide_from_cus_textf5dc8, 
        cash_recevide_from_cus_textf5dc8Props,
        setcash_recevide_from_cus_textf5dc8Props,
        cash_recevied_texteaa1b,
        setcash_recevied_texteaa1b, 
        cash_recevied_texteaa1bProps,
        setcash_recevied_texteaa1bProps,
        review_cash_in6701a,
        setreview_cash_in6701a, 
        review_cash_in6701aProps,
        setreview_cash_in6701aProps,
        customwidget8a23d,
        setcustomwidget8a23d, 
        customwidget8a23dProps,
        setcustomwidget8a23dProps,
        cust_customwidget62d70,
        setcust_customwidget62d70, 
        cust_customwidget62d70Props,
        setcust_customwidget62d70Props,
        review_name_texte9f94,
        setreview_name_texte9f94, 
        review_name_texte9f94Props,
        setreview_name_texte9f94Props,
        custome_label5cef3,
        setcustome_label5cef3, 
        custome_label5cef3Props,
        setcustome_label5cef3Props,
        customer_name_text73aa4,
        setcustomer_name_text73aa4, 
        customer_name_text73aa4Props,
        setcustomer_name_text73aa4Props,
        initiated_by_label5d92b,
        setinitiated_by_label5d92b, 
        initiated_by_label5d92bProps,
        setinitiated_by_label5d92bProps,
        trading_name_text658bf,
        settrading_name_text658bf, 
        trading_name_text658bfProps,
        settrading_name_text658bfProps,
        trading_name_agent_text521f2,
        settrading_name_agent_text521f2, 
        trading_name_agent_text521f2Props,
        settrading_name_agent_text521f2Props,
        amount_label7c085,
        setamount_label7c085, 
        amount_label7c085Props,
        setamount_label7c085Props,
        cr_amount_zmw_text1490d,
        setcr_amount_zmw_text1490d, 
        cr_amount_zmw_text1490dProps,
        setcr_amount_zmw_text1490dProps,
        cr_amount_textb63ff,
        setcr_amount_textb63ff, 
        cr_amount_textb63ffProps,
        setcr_amount_textb63ffProps,
        fee_labelcc927,
        setfee_labelcc927, 
        fee_labelcc927Props,
        setfee_labelcc927Props,
        zmw_fee_textbeaa2,
        setzmw_fee_textbeaa2, 
        zmw_fee_textbeaa2Props,
        setzmw_fee_textbeaa2Props,
        fee_text92f17,
        setfee_text92f17, 
        fee_text92f17Props,
        setfee_text92f17Props,
        vat_label7f1bf,
        setvat_label7f1bf, 
        vat_label7f1bfProps,
        setvat_label7f1bfProps,
        zmw_tax_text203c0,
        setzmw_tax_text203c0, 
        zmw_tax_text203c0Props,
        setzmw_tax_text203c0Props,
        vat_textde5ea,
        setvat_textde5ea, 
        vat_textde5eaProps,
        setvat_textde5eaProps,
        dividerf8b9c,
        setdividerf8b9c, 
        dividerf8b9cProps,
        setdividerf8b9cProps,
        customer_pays_labele5f0e,
        setcustomer_pays_labele5f0e, 
        customer_pays_labele5f0eProps,
        setcustomer_pays_labele5f0eProps,
        total_amount_zmw_text23518,
        settotal_amount_zmw_text23518, 
        total_amount_zmw_text23518Props,
        settotal_amount_zmw_text23518Props,
        total_amount_textc2886,
        settotal_amount_textc2886, 
        total_amount_textc2886Props,
        settotal_amount_textc2886Props,
        edit_details_btn7e37b,
        setedit_details_btn7e37b, 
        edit_details_btn7e37bProps,
        setedit_details_btn7e37bProps,
        confirm_btnd260a,
        setconfirm_btnd260a, 
        confirm_btnd260aProps,
        setconfirm_btnd260aProps,
        pn_to_submit_header_text0ab43,
        setpn_to_submit_header_text0ab43, 
        pn_to_submit_header_text0ab43Props,
        setpn_to_submit_header_text0ab43Props,
        cash_in_zmw_text00f88,
        setcash_in_zmw_text00f88, 
        cash_in_zmw_text00f88Props,
        setcash_in_zmw_text00f88Props,
        cash_in_value_bind_text045c1,
        setcash_in_value_bind_text045c1, 
        cash_in_value_bind_text045c1Props,
        setcash_in_value_bind_text045c1Props,
        agent_pin_textinputeeb3f,
        setagent_pin_textinputeeb3f, 
        agent_pin_textinputeeb3fProps,
        setagent_pin_textinputeeb3fProps,
        back_button1d407,
        setback_button1d407, 
        back_button1d407Props,
        setback_button1d407Props,
        confrim_payment_button731d2,
        setconfrim_payment_button731d2, 
        confrim_payment_button731d2Props,
        setconfrim_payment_button731d2Props,
        textfe51f,
        settextfe51f, 
        textfe51fProps,
        settextfe51fProps,
        process_value_text45ed8,
        setprocess_value_text45ed8, 
        process_value_text45ed8Props,
        setprocess_value_text45ed8Props,
        transaction_lookup_text0228b,
        settransaction_lookup_text0228b, 
        transaction_lookup_text0228bProps,
        settransaction_lookup_text0228bProps,
        transaction_lookup_content_text820dc,
        settransaction_lookup_content_text820dc, 
        transaction_lookup_content_text820dcProps,
        settransaction_lookup_content_text820dcProps,
        reference6a93e,
        setreference6a93e, 
        reference6a93eProps,
        setreference6a93eProps,
        dateandtime93b9f,
        setdateandtime93b9f, 
        dateandtime93b9fProps,
        setdateandtime93b9fProps,
        type214e0,
        settype214e0, 
        type214e0Props,
        settype214e0Props,
        senderd4249,
        setsenderd4249, 
        senderd4249Props,
        setsenderd4249Props,
        beneficiaryadb25,
        setbeneficiaryadb25, 
        beneficiaryadb25Props,
        setbeneficiaryadb25Props,
        amount29ec3,
        setamount29ec3, 
        amount29ec3Props,
        setamount29ec3Props,
        process_status6d79f,
        setprocess_status6d79f, 
        process_status6d79fProps,
        setprocess_status6d79fProps,
        success_reference3ce25,
        setsuccess_reference3ce25, 
        success_reference3ce25Props,
        setsuccess_reference3ce25Props,
        success_dateandtime1a272,
        setsuccess_dateandtime1a272, 
        success_dateandtime1a272Props,
        setsuccess_dateandtime1a272Props,
        success_type0d27b,
        setsuccess_type0d27b, 
        success_type0d27bProps,
        setsuccess_type0d27bProps,
        success_sender344be,
        setsuccess_sender344be, 
        success_sender344beProps,
        setsuccess_sender344beProps,
        success_beneficiaryddec4,
        setsuccess_beneficiaryddec4, 
        success_beneficiaryddec4Props,
        setsuccess_beneficiaryddec4Props,
        success_amount887be,
        setsuccess_amount887be, 
        success_amount887beProps,
        setsuccess_amount887beProps,
        success_process_status76b21,
        setsuccess_process_status76b21, 
        success_process_status76b21Props,
        setsuccess_process_status76b21Props,
        failure_referencef7ac2,
        setfailure_referencef7ac2, 
        failure_referencef7ac2Props,
        setfailure_referencef7ac2Props,
        failure__dateandtime35b9e,
        setfailure__dateandtime35b9e, 
        failure__dateandtime35b9eProps,
        setfailure__dateandtime35b9eProps,
        failure_type19aba,
        setfailure_type19aba, 
        failure_type19abaProps,
        setfailure_type19abaProps,
        failure_sender82af9,
        setfailure_sender82af9, 
        failure_sender82af9Props,
        setfailure_sender82af9Props,
        failure_beneficiary4b335,
        setfailure_beneficiary4b335, 
        failure_beneficiary4b335Props,
        setfailure_beneficiary4b335Props,
        failure_amount2cfae,
        setfailure_amount2cfae, 
        failure_amount2cfaeProps,
        setfailure_amount2cfaeProps,
        failure_process_statusc945f,
        setfailure_process_statusc945f, 
        failure_process_statusc945fProps,
        setfailure_process_statusc945fProps,
        return_referenceccc7a,
        setreturn_referenceccc7a, 
        return_referenceccc7aProps,
        setreturn_referenceccc7aProps,
        return_dateandtimee4bbf,
        setreturn_dateandtimee4bbf, 
        return_dateandtimee4bbfProps,
        setreturn_dateandtimee4bbfProps,
        return_typea7198,
        setreturn_typea7198, 
        return_typea7198Props,
        setreturn_typea7198Props,
        return_senderba872,
        setreturn_senderba872, 
        return_senderba872Props,
        setreturn_senderba872Props,
        return_beneficiaryeadc8,
        setreturn_beneficiaryeadc8, 
        return_beneficiaryeadc8Props,
        setreturn_beneficiaryeadc8Props,
        return_amount24825,
        setreturn_amount24825, 
        return_amount24825Props,
        setreturn_amount24825Props,
        return_process_status9bc91,
        setreturn_process_status9bc91, 
        return_process_status9bc91Props,
        setreturn_process_status9bc91Props,
        ////// screen states 
          customerportal_v1,
          setcustomerportal_v1,
          customerportal_v1Props,
          setcustomerportal_v1Props,
          agentportal_v1,
          setagentportal_v1,
          agentportal_v1Props,
          setagentportal_v1Props,
        //////////

        ///////// dfd
        dfd_availablebalanceamount_v1Props,
        setdfd_availablebalanceamount_v1Props,
        dfd_cardtotalquery_v1Props,
        setdfd_cardtotalquery_v1Props,
        dfd_cardsuccessquery_v1Props,
        setdfd_cardsuccessquery_v1Props,
        dfd_cardfailedquery_v1Props,
        setdfd_cardfailedquery_v1Props,
        dfd_cardpendingquery_v1Props,
        setdfd_cardpendingquery_v1Props,
        dfd_cardreturnedquery_v1Props,
        setdfd_cardreturnedquery_v1Props,
        dfd_daterangecomboquery_v1Props,
        setdfd_daterangecomboquery_v1Props,
        dfd_recenttransactionsquery_v1Props,
        setdfd_recenttransactionsquery_v1Props,
        dfd_transactiontypecomboquery_v1Props,
        setdfd_transactiontypecomboquery_v1Props,
        dfd_processstatuscomboquery_v1Props,
        setdfd_processstatuscomboquery_v1Props,
        dfd_currentdatetimequery_v1Props,
        setdfd_currentdatetimequery_v1Props,
        dfd_loginnamequery_v1Props,
        setdfd_loginnamequery_v1Props,
        dfd_fromwalletcustquery_v1Props,
        setdfd_fromwalletcustquery_v1Props,
        dfd_cptransactionpiechart_v1Props,
        setdfd_cptransactionpiechart_v1Props,
        dfd_cashinagentnamebindquery_v1Props,
        setdfd_cashinagentnamebindquery_v1Props,
        dfd_viewalltranquery_v1Props,
        setdfd_viewalltranquery_v1Props,
        dfd_custdetailgroupquery_v1Props,
        setdfd_custdetailgroupquery_v1Props,
        dfd_cptransactionbarchartquery_v1Props,
        setdfd_cptransactionbarchartquery_v1Props,
        dfd_cashfromcustbindfunction_v1Props,
        setdfd_cashfromcustbindfunction_v1Props,
        dfd_custmobilenocomboquery_v1Props,
        setdfd_custmobilenocomboquery_v1Props,
        refetch,
        setRefetch,
        searchParam,
        setSearchParam,
        disableParam,
        setDisableParam,
        globalState,
        setGlobalState,
        validate,
        setValidate,
        validateRefetch,
        setValidateRefetch,
        accessProfile,
        setAccessProfile,
        property,
        setProperty,
        setRefresh,
        refresh,
        memoryVariables,
        setMemoryVariables,
        lockedData,
        setLockedData,
        tableData,
        setTableData,
        paginationDetails,
        setpaginationDetails,
        eventEmitterData,
        setEventEmitterData,
        userDetails,
        setUserDetails,
        encAppFalg,
        setEncAppFalg
        }}
      >
      {children}
    </TotalContext.Provider>
  )
}

export default GlobalContext