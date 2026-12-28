


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  tran_main_group1dc7f: any 
  settran_main_group1dc7f: React.Dispatch<React.SetStateAction<any>>
  tran_main_group1dc7fProps: any 
  settran_main_group1dc7fProps: React.Dispatch<React.SetStateAction<any>>
  tran_tab_group08b64: any 
  settran_tab_group08b64: React.Dispatch<React.SetStateAction<any>>
  tran_tab_group08b64Props: any 
  settran_tab_group08b64Props: React.Dispatch<React.SetStateAction<any>>
  view_all_tab4a963: any 
  setview_all_tab4a963: React.Dispatch<React.SetStateAction<any>>
  view_all_tab4a963Props: any 
  setview_all_tab4a963Props: React.Dispatch<React.SetStateAction<any>>
  view_all_tablec9e87: any 
  setview_all_tablec9e87: React.Dispatch<React.SetStateAction<any>>
  view_all_tablec9e87Props: any 
  setview_all_tablec9e87Props: React.Dispatch<React.SetStateAction<any>>
  view_all_journey_group67ce4: any 
  setview_all_journey_group67ce4: React.Dispatch<React.SetStateAction<any>>
  view_all_journey_group67ce4Props: any 
  setview_all_journey_group67ce4Props: React.Dispatch<React.SetStateAction<any>>
  failure_queue_tab69f01: any 
  setfailure_queue_tab69f01: React.Dispatch<React.SetStateAction<any>>
  failure_queue_tab69f01Props: any 
  setfailure_queue_tab69f01Props: React.Dispatch<React.SetStateAction<any>>
  failure_queue_tablea476f: any 
  setfailure_queue_tablea476f: React.Dispatch<React.SetStateAction<any>>
  failure_queue_tablea476fProps: any 
  setfailure_queue_tablea476fProps: React.Dispatch<React.SetStateAction<any>>
  failure_queue_journey_group36aba: any 
  setfailure_queue_journey_group36aba: React.Dispatch<React.SetStateAction<any>>
  failure_queue_journey_group36abaProps: any 
  setfailure_queue_journey_group36abaProps: React.Dispatch<React.SetStateAction<any>>
  success_queue_tabef582: any 
  setsuccess_queue_tabef582: React.Dispatch<React.SetStateAction<any>>
  success_queue_tabef582Props: any 
  setsuccess_queue_tabef582Props: React.Dispatch<React.SetStateAction<any>>
  success_queue_table63aae: any 
  setsuccess_queue_table63aae: React.Dispatch<React.SetStateAction<any>>
  success_queue_table63aaeProps: any 
  setsuccess_queue_table63aaeProps: React.Dispatch<React.SetStateAction<any>>
  success_queue_journey_group755eb: any 
  setsuccess_queue_journey_group755eb: React.Dispatch<React.SetStateAction<any>>
  success_queue_journey_group755ebProps: any 
  setsuccess_queue_journey_group755ebProps: React.Dispatch<React.SetStateAction<any>>
  return_queue_tab5611e: any 
  setreturn_queue_tab5611e: React.Dispatch<React.SetStateAction<any>>
  return_queue_tab5611eProps: any 
  setreturn_queue_tab5611eProps: React.Dispatch<React.SetStateAction<any>>
  return_queue_table267f0: any 
  setreturn_queue_table267f0: React.Dispatch<React.SetStateAction<any>>
  return_queue_table267f0Props: any 
  setreturn_queue_table267f0Props: React.Dispatch<React.SetStateAction<any>>
  return_queue_journey_group92c55: any 
  setreturn_queue_journey_group92c55: React.Dispatch<React.SetStateAction<any>>
  return_queue_journey_group92c55Props: any 
  setreturn_queue_journey_group92c55Props: React.Dispatch<React.SetStateAction<any>>
  operational_pending_tab67331: any 
  setoperational_pending_tab67331: React.Dispatch<React.SetStateAction<any>>
  operational_pending_tab67331Props: any 
  setoperational_pending_tab67331Props: React.Dispatch<React.SetStateAction<any>>
  tran_tablebf33f: any 
  settran_tablebf33f: React.Dispatch<React.SetStateAction<any>>
  tran_tablebf33fProps: any 
  settran_tablebf33fProps: React.Dispatch<React.SetStateAction<any>>
  vgph_source_main4eeb1: any 
  setvgph_source_main4eeb1: React.Dispatch<React.SetStateAction<any>>
  vgph_source_main4eeb1Props: any 
  setvgph_source_main4eeb1Props: React.Dispatch<React.SetStateAction<any>>
  operational_pending_journey_group63667: any 
  setoperational_pending_journey_group63667: React.Dispatch<React.SetStateAction<any>>
  operational_pending_journey_group63667Props: any 
  setoperational_pending_journey_group63667Props: React.Dispatch<React.SetStateAction<any>>
  prepare_btn_groupc141e: any 
  setprepare_btn_groupc141e: React.Dispatch<React.SetStateAction<any>>
  prepare_btn_groupc141eProps: any 
  setprepare_btn_groupc141eProps: React.Dispatch<React.SetStateAction<any>>
  dynamicactionseb6b1: any 
  setdynamicactionseb6b1: React.Dispatch<React.SetStateAction<any>>
  dynamicactionseb6b1Props: any 
  setdynamicactionseb6b1Props: React.Dispatch<React.SetStateAction<any>>
  operational_pending_table0a253: any 
  setoperational_pending_table0a253: React.Dispatch<React.SetStateAction<any>>
  operational_pending_table0a253Props: any 
  setoperational_pending_table0a253Props: React.Dispatch<React.SetStateAction<any>>
  technical_pending_tab0b23f: any 
  settechnical_pending_tab0b23f: React.Dispatch<React.SetStateAction<any>>
  technical_pending_tab0b23fProps: any 
  settechnical_pending_tab0b23fProps: React.Dispatch<React.SetStateAction<any>>
  technical_pending_table84f30: any 
  settechnical_pending_table84f30: React.Dispatch<React.SetStateAction<any>>
  technical_pending_table84f30Props: any 
  settechnical_pending_table84f30Props: React.Dispatch<React.SetStateAction<any>>
  technical_pending_journey_groupe4f03: any 
  settechnical_pending_journey_groupe4f03: React.Dispatch<React.SetStateAction<any>>
  technical_pending_journey_groupe4f03Props: any 
  settechnical_pending_journey_groupe4f03Props: React.Dispatch<React.SetStateAction<any>>
  notification_pending_tabac197: any 
  setnotification_pending_tabac197: React.Dispatch<React.SetStateAction<any>>
  notification_pending_tabac197Props: any 
  setnotification_pending_tabac197Props: React.Dispatch<React.SetStateAction<any>>
  notification_pending_tablebf98e: any 
  setnotification_pending_tablebf98e: React.Dispatch<React.SetStateAction<any>>
  notification_pending_tablebf98eProps: any 
  setnotification_pending_tablebf98eProps: React.Dispatch<React.SetStateAction<any>>
  notification_pending_journey_group85aa9: any 
  setnotification_pending_journey_group85aa9: React.Dispatch<React.SetStateAction<any>>
  notification_pending_journey_group85aa9Props: any 
  setnotification_pending_journey_group85aa9Props: React.Dispatch<React.SetStateAction<any>>
  main_group2004e: any 
  setmain_group2004e: React.Dispatch<React.SetStateAction<any>>
  main_group2004eProps: any 
  setmain_group2004eProps: React.Dispatch<React.SetStateAction<any>>
  retrieval_req_admi006_maingroupb3001: any 
  setretrieval_req_admi006_maingroupb3001: React.Dispatch<React.SetStateAction<any>>
  retrieval_req_admi006_maingroupb3001Props: any 
  setretrieval_req_admi006_maingroupb3001Props: React.Dispatch<React.SetStateAction<any>>
  retrievalrequestsubgroup93f48: any 
  setretrievalrequestsubgroup93f48: React.Dispatch<React.SetStateAction<any>>
  retrievalrequestsubgroup93f48Props: any 
  setretrievalrequestsubgroup93f48Props: React.Dispatch<React.SetStateAction<any>>
  dynamicactions3e91b: any 
  setdynamicactions3e91b: React.Dispatch<React.SetStateAction<any>>
  dynamicactions3e91bProps: any 
  setdynamicactions3e91bProps: React.Dispatch<React.SetStateAction<any>>
  groupb130a: any 
  setgroupb130a: React.Dispatch<React.SetStateAction<any>>
  groupb130aProps: any 
  setgroupb130aProps: React.Dispatch<React.SetStateAction<any>>
  header_group6dfa8: any 
  setheader_group6dfa8: React.Dispatch<React.SetStateAction<any>>
  header_group6dfa8Props: any 
  setheader_group6dfa8Props: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group0425e: any 
  settransaction_tab_group0425e: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group0425eProps: any 
  settransaction_tab_group0425eProps: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group6b08b: any 
  setdynamic_button_group6b08b: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group6b08bProps: any 
  setdynamic_button_group6b08bProps: React.Dispatch<React.SetStateAction<any>>
  cheque_infof6f5d: any 
  setcheque_infof6f5d: React.Dispatch<React.SetStateAction<any>>
  cheque_infof6f5dProps: any 
  setcheque_infof6f5dProps: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grp7d02f: any 
  setcheque_info_grp7d02f: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grp7d02fProps: any 
  setcheque_info_grp7d02fProps: React.Dispatch<React.SetStateAction<any>>
  check_scan_group32fc0: any 
  setcheck_scan_group32fc0: React.Dispatch<React.SetStateAction<any>>
  check_scan_group32fc0Props: any 
  setcheck_scan_group32fc0Props: React.Dispatch<React.SetStateAction<any>>
  details_groupbe5be: any 
  setdetails_groupbe5be: React.Dispatch<React.SetStateAction<any>>
  details_groupbe5beProps: any 
  setdetails_groupbe5beProps: React.Dispatch<React.SetStateAction<any>>
  details_info325a6: any 
  setdetails_info325a6: React.Dispatch<React.SetStateAction<any>>
  details_info325a6Props: any 
  setdetails_info325a6Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_groupf9709: any 
  setcheque_info_groupf9709: React.Dispatch<React.SetStateAction<any>>
  cheque_info_groupf9709Props: any 
  setcheque_info_groupf9709Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_groupe95c3: any 
  setcheque_info_tab_groupe95c3: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_groupe95c3Props: any 
  setcheque_info_tab_groupe95c3Props: React.Dispatch<React.SetStateAction<any>>
  failuers_tab_headerc581d: any 
  setfailuers_tab_headerc581d: React.Dispatch<React.SetStateAction<any>>
  failuers_tab_headerc581dProps: any 
  setfailuers_tab_headerc581dProps: React.Dispatch<React.SetStateAction<any>>
  failuers_tableeb197: any 
  setfailuers_tableeb197: React.Dispatch<React.SetStateAction<any>>
  failuers_tableeb197Props: any 
  setfailuers_tableeb197Props: React.Dispatch<React.SetStateAction<any>>
  vaildation_list64677: any 
  setvaildation_list64677: React.Dispatch<React.SetStateAction<any>>
  vaildation_list64677Props: any 
  setvaildation_list64677Props: React.Dispatch<React.SetStateAction<any>>
  vaildation_table6a149: any 
  setvaildation_table6a149: React.Dispatch<React.SetStateAction<any>>
  vaildation_table6a149Props: any 
  setvaildation_table6a149Props: React.Dispatch<React.SetStateAction<any>>
  comment_ist501b2: any 
  setcomment_ist501b2: React.Dispatch<React.SetStateAction<any>>
  comment_ist501b2Props: any 
  setcomment_ist501b2Props: React.Dispatch<React.SetStateAction<any>>
  comment_table9febb: any 
  setcomment_table9febb: React.Dispatch<React.SetStateAction<any>>
  comment_table9febbProps: any 
  setcomment_table9febbProps: React.Dispatch<React.SetStateAction<any>>
  tran_info0d144: any 
  settran_info0d144: React.Dispatch<React.SetStateAction<any>>
  tran_info0d144Props: any 
  settran_info0d144Props: React.Dispatch<React.SetStateAction<any>>
  tran_info_group8208b: any 
  settran_info_group8208b: React.Dispatch<React.SetStateAction<any>>
  tran_info_group8208bProps: any 
  settran_info_group8208bProps: React.Dispatch<React.SetStateAction<any>>
  tran_info_tablefb8c4: any 
  settran_info_tablefb8c4: React.Dispatch<React.SetStateAction<any>>
  tran_info_tablefb8c4Props: any 
  settran_info_tablefb8c4Props: React.Dispatch<React.SetStateAction<any>>
  rejected_info2a86d: any 
  setrejected_info2a86d: React.Dispatch<React.SetStateAction<any>>
  rejected_info2a86dProps: any 
  setrejected_info2a86dProps: React.Dispatch<React.SetStateAction<any>>
  reject_info31645: any 
  setreject_info31645: React.Dispatch<React.SetStateAction<any>>
  reject_info31645Props: any 
  setreject_info31645Props: React.Dispatch<React.SetStateAction<any>>
  rejected_info_listbfa34: any 
  setrejected_info_listbfa34: React.Dispatch<React.SetStateAction<any>>
  rejected_info_listbfa34Props: any 
  setrejected_info_listbfa34Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_list_group01b7b: any 
  setbeneficiary_list_group01b7b: React.Dispatch<React.SetStateAction<any>>
  beneficiary_list_group01b7bProps: any 
  setbeneficiary_list_group01b7bProps: React.Dispatch<React.SetStateAction<any>>
  ben_list_groupeba87: any 
  setben_list_groupeba87: React.Dispatch<React.SetStateAction<any>>
  ben_list_groupeba87Props: any 
  setben_list_groupeba87Props: React.Dispatch<React.SetStateAction<any>>
  benc_group01484: any 
  setbenc_group01484: React.Dispatch<React.SetStateAction<any>>
  benc_group01484Props: any 
  setbenc_group01484Props: React.Dispatch<React.SetStateAction<any>>
  group56f6c: any 
  setgroup56f6c: React.Dispatch<React.SetStateAction<any>>
  group56f6cProps: any 
  setgroup56f6cProps: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group281e7: any 
  settransaction_tab_group281e7: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group281e7Props: any 
  settransaction_tab_group281e7Props: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group08eab: any 
  setdynamic_button_group08eab: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group08eabProps: any 
  setdynamic_button_group08eabProps: React.Dispatch<React.SetStateAction<any>>
  cheque_infoa32be: any 
  setcheque_infoa32be: React.Dispatch<React.SetStateAction<any>>
  cheque_infoa32beProps: any 
  setcheque_infoa32beProps: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grp6197e: any 
  setcheque_info_grp6197e: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grp6197eProps: any 
  setcheque_info_grp6197eProps: React.Dispatch<React.SetStateAction<any>>
  check_scan_groupfd764: any 
  setcheck_scan_groupfd764: React.Dispatch<React.SetStateAction<any>>
  check_scan_groupfd764Props: any 
  setcheck_scan_groupfd764Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_group81049: any 
  setcheque_info_group81049: React.Dispatch<React.SetStateAction<any>>
  cheque_info_group81049Props: any 
  setcheque_info_group81049Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_group0db8b: any 
  setcheque_info_tab_group0db8b: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_group0db8bProps: any 
  setcheque_info_tab_group0db8bProps: React.Dispatch<React.SetStateAction<any>>
  tran_ist1bee3: any 
  settran_ist1bee3: React.Dispatch<React.SetStateAction<any>>
  tran_ist1bee3Props: any 
  settran_ist1bee3Props: React.Dispatch<React.SetStateAction<any>>
  tran_table31382: any 
  settran_table31382: React.Dispatch<React.SetStateAction<any>>
  tran_table31382Props: any 
  settran_table31382Props: React.Dispatch<React.SetStateAction<any>>
  comment_list0c406: any 
  setcomment_list0c406: React.Dispatch<React.SetStateAction<any>>
  comment_list0c406Props: any 
  setcomment_list0c406Props: React.Dispatch<React.SetStateAction<any>>
  comment_table44dab: any 
  setcomment_table44dab: React.Dispatch<React.SetStateAction<any>>
  comment_table44dabProps: any 
  setcomment_table44dabProps: React.Dispatch<React.SetStateAction<any>>
  validation_list36586: any 
  setvalidation_list36586: React.Dispatch<React.SetStateAction<any>>
  validation_list36586Props: any 
  setvalidation_list36586Props: React.Dispatch<React.SetStateAction<any>>
  validation_tablea1518: any 
  setvalidation_tablea1518: React.Dispatch<React.SetStateAction<any>>
  validation_tablea1518Props: any 
  setvalidation_tablea1518Props: React.Dispatch<React.SetStateAction<any>>
  tran_infoc1a60: any 
  settran_infoc1a60: React.Dispatch<React.SetStateAction<any>>
  tran_infoc1a60Props: any 
  settran_infoc1a60Props: React.Dispatch<React.SetStateAction<any>>
  tran_info_group1842f: any 
  settran_info_group1842f: React.Dispatch<React.SetStateAction<any>>
  tran_info_group1842fProps: any 
  settran_info_group1842fProps: React.Dispatch<React.SetStateAction<any>>
  tran_info_table1bad5: any 
  settran_info_table1bad5: React.Dispatch<React.SetStateAction<any>>
  tran_info_table1bad5Props: any 
  settran_info_table1bad5Props: React.Dispatch<React.SetStateAction<any>>
  comment_info3a34a: any 
  setcomment_info3a34a: React.Dispatch<React.SetStateAction<any>>
  comment_info3a34aProps: any 
  setcomment_info3a34aProps: React.Dispatch<React.SetStateAction<any>>
  cmt_info_group83d20: any 
  setcmt_info_group83d20: React.Dispatch<React.SetStateAction<any>>
  cmt_info_group83d20Props: any 
  setcmt_info_group83d20Props: React.Dispatch<React.SetStateAction<any>>
  cmt_info_table23e1f: any 
  setcmt_info_table23e1f: React.Dispatch<React.SetStateAction<any>>
  cmt_info_table23e1fProps: any 
  setcmt_info_table23e1fProps: React.Dispatch<React.SetStateAction<any>>
  rejected_info005b2: any 
  setrejected_info005b2: React.Dispatch<React.SetStateAction<any>>
  rejected_info005b2Props: any 
  setrejected_info005b2Props: React.Dispatch<React.SetStateAction<any>>
  reject_info89772: any 
  setreject_info89772: React.Dispatch<React.SetStateAction<any>>
  reject_info89772Props: any 
  setreject_info89772Props: React.Dispatch<React.SetStateAction<any>>
  rejected_info_list54c06: any 
  setrejected_info_list54c06: React.Dispatch<React.SetStateAction<any>>
  rejected_info_list54c06Props: any 
  setrejected_info_list54c06Props: React.Dispatch<React.SetStateAction<any>>
  group0a16c: any 
  setgroup0a16c: React.Dispatch<React.SetStateAction<any>>
  group0a16cProps: any 
  setgroup0a16cProps: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group55713: any 
  settransaction_tab_group55713: React.Dispatch<React.SetStateAction<any>>
  transaction_tab_group55713Props: any 
  settransaction_tab_group55713Props: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group023b8: any 
  setdynamic_button_group023b8: React.Dispatch<React.SetStateAction<any>>
  dynamic_button_group023b8Props: any 
  setdynamic_button_group023b8Props: React.Dispatch<React.SetStateAction<any>>
  cheque_infof37da: any 
  setcheque_infof37da: React.Dispatch<React.SetStateAction<any>>
  cheque_infof37daProps: any 
  setcheque_infof37daProps: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grpaf3b6: any 
  setcheque_info_grpaf3b6: React.Dispatch<React.SetStateAction<any>>
  cheque_info_grpaf3b6Props: any 
  setcheque_info_grpaf3b6Props: React.Dispatch<React.SetStateAction<any>>
  check_scan_groupb3bc5: any 
  setcheck_scan_groupb3bc5: React.Dispatch<React.SetStateAction<any>>
  check_scan_groupb3bc5Props: any 
  setcheck_scan_groupb3bc5Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_group6a981: any 
  setcheque_info_group6a981: React.Dispatch<React.SetStateAction<any>>
  cheque_info_group6a981Props: any 
  setcheque_info_group6a981Props: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_groupb732b: any 
  setcheque_info_tab_groupb732b: React.Dispatch<React.SetStateAction<any>>
  cheque_info_tab_groupb732bProps: any 
  setcheque_info_tab_groupb732bProps: React.Dispatch<React.SetStateAction<any>>
  tran_tabdce41: any 
  settran_tabdce41: React.Dispatch<React.SetStateAction<any>>
  tran_tabdce41Props: any 
  settran_tabdce41Props: React.Dispatch<React.SetStateAction<any>>
  tran_table1e1a3: any 
  settran_table1e1a3: React.Dispatch<React.SetStateAction<any>>
  tran_table1e1a3Props: any 
  settran_table1e1a3Props: React.Dispatch<React.SetStateAction<any>>
  comment_ist49399: any 
  setcomment_ist49399: React.Dispatch<React.SetStateAction<any>>
  comment_ist49399Props: any 
  setcomment_ist49399Props: React.Dispatch<React.SetStateAction<any>>
  vaildation_table15c4a: any 
  setvaildation_table15c4a: React.Dispatch<React.SetStateAction<any>>
  vaildation_table15c4aProps: any 
  setvaildation_table15c4aProps: React.Dispatch<React.SetStateAction<any>>
  tran_infobe732: any 
  settran_infobe732: React.Dispatch<React.SetStateAction<any>>
  tran_infobe732Props: any 
  settran_infobe732Props: React.Dispatch<React.SetStateAction<any>>
  tran_info_groupf89c3: any 
  settran_info_groupf89c3: React.Dispatch<React.SetStateAction<any>>
  tran_info_groupf89c3Props: any 
  settran_info_groupf89c3Props: React.Dispatch<React.SetStateAction<any>>
  tran_info_tablea99c0: any 
  settran_info_tablea99c0: React.Dispatch<React.SetStateAction<any>>
  tran_info_tablea99c0Props: any 
  settran_info_tablea99c0Props: React.Dispatch<React.SetStateAction<any>>
  rejected_infode532: any 
  setrejected_infode532: React.Dispatch<React.SetStateAction<any>>
  rejected_infode532Props: any 
  setrejected_infode532Props: React.Dispatch<React.SetStateAction<any>>
  reject_infoefea4: any 
  setreject_infoefea4: React.Dispatch<React.SetStateAction<any>>
  reject_infoefea4Props: any 
  setreject_infoefea4Props: React.Dispatch<React.SetStateAction<any>>
  rejected_info_list2143b: any 
  setrejected_info_list2143b: React.Dispatch<React.SetStateAction<any>>
  rejected_info_list2143bProps: any 
  setrejected_info_list2143bProps: React.Dispatch<React.SetStateAction<any>>
  comment_groupdc9af: any 
  setcomment_groupdc9af: React.Dispatch<React.SetStateAction<any>>
  comment_groupdc9afProps: any 
  setcomment_groupdc9afProps: React.Dispatch<React.SetStateAction<any>>
  dynamicactionsaac7b: any 
  setdynamicactionsaac7b: React.Dispatch<React.SetStateAction<any>>
  dynamicactionsaac7bProps: any 
  setdynamicactionsaac7bProps: React.Dispatch<React.SetStateAction<any>>
  outbound_or_inbound5e076: any,
  setoutbound_or_inbound5e076:React.Dispatch<React.SetStateAction<any>>
  outbound_or_inbound5e076Props: any 
  setoutbound_or_inbound5e076Props: React.Dispatch<React.SetStateAction<any>>
  search14cf0: any,
  setsearch14cf0:React.Dispatch<React.SetStateAction<any>>
  search14cf0Props: any 
  setsearch14cf0Props: React.Dispatch<React.SetStateAction<any>>
  refresh313d0: any,
  setrefresh313d0:React.Dispatch<React.SetStateAction<any>>
  refresh313d0Props: any 
  setrefresh313d0Props: React.Dispatch<React.SetStateAction<any>>
  downloadcb505: any,
  setdownloadcb505:React.Dispatch<React.SetStateAction<any>>
  downloadcb505Props: any 
  setdownloadcb505Props: React.Dispatch<React.SetStateAction<any>>
  new_payment7f5db: any,
  setnew_payment7f5db:React.Dispatch<React.SetStateAction<any>>
  new_payment7f5dbProps: any 
  setnew_payment7f5dbProps: React.Dispatch<React.SetStateAction<any>>
  value_date_view_all3cde3: any,
  setvalue_date_view_all3cde3:React.Dispatch<React.SetStateAction<any>>
  value_date_view_all3cde3Props: any 
  setvalue_date_view_all3cde3Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_view_all54da6: any,
  setdr_account_view_all54da6:React.Dispatch<React.SetStateAction<any>>
  dr_account_view_all54da6Props: any 
  setdr_account_view_all54da6Props: React.Dispatch<React.SetStateAction<any>>
  dr_name_view_all4fb9e: any,
  setdr_name_view_all4fb9e:React.Dispatch<React.SetStateAction<any>>
  dr_name_view_all4fb9eProps: any 
  setdr_name_view_all4fb9eProps: React.Dispatch<React.SetStateAction<any>>
  dr_currency_view_all25d70: any,
  setdr_currency_view_all25d70:React.Dispatch<React.SetStateAction<any>>
  dr_currency_view_all25d70Props: any 
  setdr_currency_view_all25d70Props: React.Dispatch<React.SetStateAction<any>>
  dr_amount_view_all88d6b: any,
  setdr_amount_view_all88d6b:React.Dispatch<React.SetStateAction<any>>
  dr_amount_view_all88d6bProps: any 
  setdr_amount_view_all88d6bProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_view_all19d14: any,
  setcr_account_view_all19d14:React.Dispatch<React.SetStateAction<any>>
  cr_account_view_all19d14Props: any 
  setcr_account_view_all19d14Props: React.Dispatch<React.SetStateAction<any>>
  cr_name_view_all4c6e6: any,
  setcr_name_view_all4c6e6:React.Dispatch<React.SetStateAction<any>>
  cr_name_view_all4c6e6Props: any 
  setcr_name_view_all4c6e6Props: React.Dispatch<React.SetStateAction<any>>
  cr_currency_view_allf383c: any,
  setcr_currency_view_allf383c:React.Dispatch<React.SetStateAction<any>>
  cr_currency_view_allf383cProps: any 
  setcr_currency_view_allf383cProps: React.Dispatch<React.SetStateAction<any>>
  cr_amount_view_allf1723: any,
  setcr_amount_view_allf1723:React.Dispatch<React.SetStateAction<any>>
  cr_amount_view_allf1723Props: any 
  setcr_amount_view_allf1723Props: React.Dispatch<React.SetStateAction<any>>
  uuid_view_allc0a46: any,
  setuuid_view_allc0a46:React.Dispatch<React.SetStateAction<any>>
  uuid_view_allc0a46Props: any 
  setuuid_view_allc0a46Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_view_all33724: any,
  setchannel_name_view_all33724:React.Dispatch<React.SetStateAction<any>>
  channel_name_view_all33724Props: any 
  setchannel_name_view_all33724Props: React.Dispatch<React.SetStateAction<any>>
  remittance_info_view_all82afd: any,
  setremittance_info_view_all82afd:React.Dispatch<React.SetStateAction<any>>
  remittance_info_view_all82afdProps: any 
  setremittance_info_view_all82afdProps: React.Dispatch<React.SetStateAction<any>>
  status_view_all47e6b: any,
  setstatus_view_all47e6b:React.Dispatch<React.SetStateAction<any>>
  status_view_all47e6bProps: any 
  setstatus_view_all47e6bProps: React.Dispatch<React.SetStateAction<any>>
  product_code_view_allb0df6: any,
  setproduct_code_view_allb0df6:React.Dispatch<React.SetStateAction<any>>
  product_code_view_allb0df6Props: any 
  setproduct_code_view_allb0df6Props: React.Dispatch<React.SetStateAction<any>>
  view_all_journeyd3ae9: any,
  setview_all_journeyd3ae9:React.Dispatch<React.SetStateAction<any>>
  view_all_journeyd3ae9Props: any 
  setview_all_journeyd3ae9Props: React.Dispatch<React.SetStateAction<any>>
  value_date_failure_queue97022: any,
  setvalue_date_failure_queue97022:React.Dispatch<React.SetStateAction<any>>
  value_date_failure_queue97022Props: any 
  setvalue_date_failure_queue97022Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_failure_queuef9d2d: any,
  setdr_account_failure_queuef9d2d:React.Dispatch<React.SetStateAction<any>>
  dr_account_failure_queuef9d2dProps: any 
  setdr_account_failure_queuef9d2dProps: React.Dispatch<React.SetStateAction<any>>
  dr_name_failure_queue0af07: any,
  setdr_name_failure_queue0af07:React.Dispatch<React.SetStateAction<any>>
  dr_name_failure_queue0af07Props: any 
  setdr_name_failure_queue0af07Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_failure_queue1f621: any,
  setdr_currency_failure_queue1f621:React.Dispatch<React.SetStateAction<any>>
  dr_currency_failure_queue1f621Props: any 
  setdr_currency_failure_queue1f621Props: React.Dispatch<React.SetStateAction<any>>
  dr_amount_failure_queue95d4e: any,
  setdr_amount_failure_queue95d4e:React.Dispatch<React.SetStateAction<any>>
  dr_amount_failure_queue95d4eProps: any 
  setdr_amount_failure_queue95d4eProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_failure_queuea7246: any,
  setcr_account_failure_queuea7246:React.Dispatch<React.SetStateAction<any>>
  cr_account_failure_queuea7246Props: any 
  setcr_account_failure_queuea7246Props: React.Dispatch<React.SetStateAction<any>>
  cr_name_failure_queued2c9d: any,
  setcr_name_failure_queued2c9d:React.Dispatch<React.SetStateAction<any>>
  cr_name_failure_queued2c9dProps: any 
  setcr_name_failure_queued2c9dProps: React.Dispatch<React.SetStateAction<any>>
  cr_currency_failure_queue2bbd0: any,
  setcr_currency_failure_queue2bbd0:React.Dispatch<React.SetStateAction<any>>
  cr_currency_failure_queue2bbd0Props: any 
  setcr_currency_failure_queue2bbd0Props: React.Dispatch<React.SetStateAction<any>>
  cr_amount_failure_queue57c4d: any,
  setcr_amount_failure_queue57c4d:React.Dispatch<React.SetStateAction<any>>
  cr_amount_failure_queue57c4dProps: any 
  setcr_amount_failure_queue57c4dProps: React.Dispatch<React.SetStateAction<any>>
  uuid_failure_queue03c86: any,
  setuuid_failure_queue03c86:React.Dispatch<React.SetStateAction<any>>
  uuid_failure_queue03c86Props: any 
  setuuid_failure_queue03c86Props: React.Dispatch<React.SetStateAction<any>>
  product_code_failure_queue12297: any,
  setproduct_code_failure_queue12297:React.Dispatch<React.SetStateAction<any>>
  product_code_failure_queue12297Props: any 
  setproduct_code_failure_queue12297Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_failure_queue42953: any,
  setchannel_name_failure_queue42953:React.Dispatch<React.SetStateAction<any>>
  channel_name_failure_queue42953Props: any 
  setchannel_name_failure_queue42953Props: React.Dispatch<React.SetStateAction<any>>
  remittance_info_failure_queue09d7a: any,
  setremittance_info_failure_queue09d7a:React.Dispatch<React.SetStateAction<any>>
  remittance_info_failure_queue09d7aProps: any 
  setremittance_info_failure_queue09d7aProps: React.Dispatch<React.SetStateAction<any>>
  status_failure_queue0aef8: any,
  setstatus_failure_queue0aef8:React.Dispatch<React.SetStateAction<any>>
  status_failure_queue0aef8Props: any 
  setstatus_failure_queue0aef8Props: React.Dispatch<React.SetStateAction<any>>
  failure_queue_journeyc8638: any,
  setfailure_queue_journeyc8638:React.Dispatch<React.SetStateAction<any>>
  failure_queue_journeyc8638Props: any 
  setfailure_queue_journeyc8638Props: React.Dispatch<React.SetStateAction<any>>
  value_date_success_queue7b672: any,
  setvalue_date_success_queue7b672:React.Dispatch<React.SetStateAction<any>>
  value_date_success_queue7b672Props: any 
  setvalue_date_success_queue7b672Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_operational_pending10a49: any,
  setdr_account_operational_pending10a49:React.Dispatch<React.SetStateAction<any>>
  dr_account_operational_pending10a49Props: any 
  setdr_account_operational_pending10a49Props: React.Dispatch<React.SetStateAction<any>>
  dr_name_success_queue867c6: any,
  setdr_name_success_queue867c6:React.Dispatch<React.SetStateAction<any>>
  dr_name_success_queue867c6Props: any 
  setdr_name_success_queue867c6Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_success_queuebed59: any,
  setdr_currency_success_queuebed59:React.Dispatch<React.SetStateAction<any>>
  dr_currency_success_queuebed59Props: any 
  setdr_currency_success_queuebed59Props: React.Dispatch<React.SetStateAction<any>>
  dr_amount_success_queueda254: any,
  setdr_amount_success_queueda254:React.Dispatch<React.SetStateAction<any>>
  dr_amount_success_queueda254Props: any 
  setdr_amount_success_queueda254Props: React.Dispatch<React.SetStateAction<any>>
  cr_account_success_queue60480: any,
  setcr_account_success_queue60480:React.Dispatch<React.SetStateAction<any>>
  cr_account_success_queue60480Props: any 
  setcr_account_success_queue60480Props: React.Dispatch<React.SetStateAction<any>>
  cr_name_success_queueaaeca: any,
  setcr_name_success_queueaaeca:React.Dispatch<React.SetStateAction<any>>
  cr_name_success_queueaaecaProps: any 
  setcr_name_success_queueaaecaProps: React.Dispatch<React.SetStateAction<any>>
  cr_currency_success_queuef8e88: any,
  setcr_currency_success_queuef8e88:React.Dispatch<React.SetStateAction<any>>
  cr_currency_success_queuef8e88Props: any 
  setcr_currency_success_queuef8e88Props: React.Dispatch<React.SetStateAction<any>>
  cr_amount_success_queueb80d4: any,
  setcr_amount_success_queueb80d4:React.Dispatch<React.SetStateAction<any>>
  cr_amount_success_queueb80d4Props: any 
  setcr_amount_success_queueb80d4Props: React.Dispatch<React.SetStateAction<any>>
  uuid_success_queuec805b: any,
  setuuid_success_queuec805b:React.Dispatch<React.SetStateAction<any>>
  uuid_success_queuec805bProps: any 
  setuuid_success_queuec805bProps: React.Dispatch<React.SetStateAction<any>>
  product_code_success_queue7c209: any,
  setproduct_code_success_queue7c209:React.Dispatch<React.SetStateAction<any>>
  product_code_success_queue7c209Props: any 
  setproduct_code_success_queue7c209Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_success_queueeddaf: any,
  setchannel_name_success_queueeddaf:React.Dispatch<React.SetStateAction<any>>
  channel_name_success_queueeddafProps: any 
  setchannel_name_success_queueeddafProps: React.Dispatch<React.SetStateAction<any>>
  remittance_info_success_queue2f950: any,
  setremittance_info_success_queue2f950:React.Dispatch<React.SetStateAction<any>>
  remittance_info_success_queue2f950Props: any 
  setremittance_info_success_queue2f950Props: React.Dispatch<React.SetStateAction<any>>
  status_success_queue019a2: any,
  setstatus_success_queue019a2:React.Dispatch<React.SetStateAction<any>>
  status_success_queue019a2Props: any 
  setstatus_success_queue019a2Props: React.Dispatch<React.SetStateAction<any>>
  success_queue_journey68ac9: any,
  setsuccess_queue_journey68ac9:React.Dispatch<React.SetStateAction<any>>
  success_queue_journey68ac9Props: any 
  setsuccess_queue_journey68ac9Props: React.Dispatch<React.SetStateAction<any>>
  value_date_return_queued2ef4: any,
  setvalue_date_return_queued2ef4:React.Dispatch<React.SetStateAction<any>>
  value_date_return_queued2ef4Props: any 
  setvalue_date_return_queued2ef4Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_return_queue49935: any,
  setdr_account_return_queue49935:React.Dispatch<React.SetStateAction<any>>
  dr_account_return_queue49935Props: any 
  setdr_account_return_queue49935Props: React.Dispatch<React.SetStateAction<any>>
  dr_name_return_queue9bc38: any,
  setdr_name_return_queue9bc38:React.Dispatch<React.SetStateAction<any>>
  dr_name_return_queue9bc38Props: any 
  setdr_name_return_queue9bc38Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_return_queue13566: any,
  setdr_currency_return_queue13566:React.Dispatch<React.SetStateAction<any>>
  dr_currency_return_queue13566Props: any 
  setdr_currency_return_queue13566Props: React.Dispatch<React.SetStateAction<any>>
  dr_amount_return_queue2f324: any,
  setdr_amount_return_queue2f324:React.Dispatch<React.SetStateAction<any>>
  dr_amount_return_queue2f324Props: any 
  setdr_amount_return_queue2f324Props: React.Dispatch<React.SetStateAction<any>>
  cr_account_return_queue21a57: any,
  setcr_account_return_queue21a57:React.Dispatch<React.SetStateAction<any>>
  cr_account_return_queue21a57Props: any 
  setcr_account_return_queue21a57Props: React.Dispatch<React.SetStateAction<any>>
  cr_name_return_queuec8b2c: any,
  setcr_name_return_queuec8b2c:React.Dispatch<React.SetStateAction<any>>
  cr_name_return_queuec8b2cProps: any 
  setcr_name_return_queuec8b2cProps: React.Dispatch<React.SetStateAction<any>>
  cr_currency_return_queue238cd: any,
  setcr_currency_return_queue238cd:React.Dispatch<React.SetStateAction<any>>
  cr_currency_return_queue238cdProps: any 
  setcr_currency_return_queue238cdProps: React.Dispatch<React.SetStateAction<any>>
  cr_amount_return_queue13fec: any,
  setcr_amount_return_queue13fec:React.Dispatch<React.SetStateAction<any>>
  cr_amount_return_queue13fecProps: any 
  setcr_amount_return_queue13fecProps: React.Dispatch<React.SetStateAction<any>>
  uuid_return_queue958c9: any,
  setuuid_return_queue958c9:React.Dispatch<React.SetStateAction<any>>
  uuid_return_queue958c9Props: any 
  setuuid_return_queue958c9Props: React.Dispatch<React.SetStateAction<any>>
  product_code_return_queuee5e11: any,
  setproduct_code_return_queuee5e11:React.Dispatch<React.SetStateAction<any>>
  product_code_return_queuee5e11Props: any 
  setproduct_code_return_queuee5e11Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_return_queuebdabb: any,
  setchannel_name_return_queuebdabb:React.Dispatch<React.SetStateAction<any>>
  channel_name_return_queuebdabbProps: any 
  setchannel_name_return_queuebdabbProps: React.Dispatch<React.SetStateAction<any>>
  remittance_info_return_queuef37f7: any,
  setremittance_info_return_queuef37f7:React.Dispatch<React.SetStateAction<any>>
  remittance_info_return_queuef37f7Props: any 
  setremittance_info_return_queuef37f7Props: React.Dispatch<React.SetStateAction<any>>
  status_return_queue95903: any,
  setstatus_return_queue95903:React.Dispatch<React.SetStateAction<any>>
  status_return_queue95903Props: any 
  setstatus_return_queue95903Props: React.Dispatch<React.SetStateAction<any>>
  return_queue_journeycc9d3: any,
  setreturn_queue_journeycc9d3:React.Dispatch<React.SetStateAction<any>>
  return_queue_journeycc9d3Props: any 
  setreturn_queue_journeycc9d3Props: React.Dispatch<React.SetStateAction<any>>
  batch_name4ab83: any,
  setbatch_name4ab83:React.Dispatch<React.SetStateAction<any>>
  batch_name4ab83Props: any 
  setbatch_name4ab83Props: React.Dispatch<React.SetStateAction<any>>
  uuid11477: any,
  setuuid11477:React.Dispatch<React.SetStateAction<any>>
  uuid11477Props: any 
  setuuid11477Props: React.Dispatch<React.SetStateAction<any>>
  trs_status26fe6: any,
  settrs_status26fe6:React.Dispatch<React.SetStateAction<any>>
  trs_status26fe6Props: any 
  settrs_status26fe6Props: React.Dispatch<React.SetStateAction<any>>
  count59dc8: any,
  setcount59dc8:React.Dispatch<React.SetStateAction<any>>
  count59dc8Props: any 
  setcount59dc8Props: React.Dispatch<React.SetStateAction<any>>
  validate1f480: any,
  setvalidate1f480:React.Dispatch<React.SetStateAction<any>>
  validate1f480Props: any 
  setvalidate1f480Props: React.Dispatch<React.SetStateAction<any>>
  operational_pending_journey1a1a5: any,
  setoperational_pending_journey1a1a5:React.Dispatch<React.SetStateAction<any>>
  operational_pending_journey1a1a5Props: any 
  setoperational_pending_journey1a1a5Props: React.Dispatch<React.SetStateAction<any>>
  repair_button2845b: any,
  setrepair_button2845b:React.Dispatch<React.SetStateAction<any>>
  repair_button2845bProps: any 
  setrepair_button2845bProps: React.Dispatch<React.SetStateAction<any>>
  verify_button78aaf: any,
  setverify_button78aaf:React.Dispatch<React.SetStateAction<any>>
  verify_button78aafProps: any 
  setverify_button78aafProps: React.Dispatch<React.SetStateAction<any>>
  prepare_button7760e: any,
  setprepare_button7760e:React.Dispatch<React.SetStateAction<any>>
  prepare_button7760eProps: any 
  setprepare_button7760eProps: React.Dispatch<React.SetStateAction<any>>
  hold_all_button5cbf0: any,
  sethold_all_button5cbf0:React.Dispatch<React.SetStateAction<any>>
  hold_all_button5cbf0Props: any 
  sethold_all_button5cbf0Props: React.Dispatch<React.SetStateAction<any>>
  value_date_operational_pendingc6e1e: any,
  setvalue_date_operational_pendingc6e1e:React.Dispatch<React.SetStateAction<any>>
  value_date_operational_pendingc6e1eProps: any 
  setvalue_date_operational_pendingc6e1eProps: React.Dispatch<React.SetStateAction<any>>
  dr_account_operational_pending5146b: any,
  setdr_account_operational_pending5146b:React.Dispatch<React.SetStateAction<any>>
  dr_account_operational_pending5146bProps: any 
  setdr_account_operational_pending5146bProps: React.Dispatch<React.SetStateAction<any>>
  dr_name_operational_pendingcd5d0: any,
  setdr_name_operational_pendingcd5d0:React.Dispatch<React.SetStateAction<any>>
  dr_name_operational_pendingcd5d0Props: any 
  setdr_name_operational_pendingcd5d0Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_operational_pending34b99: any,
  setdr_currency_operational_pending34b99:React.Dispatch<React.SetStateAction<any>>
  dr_currency_operational_pending34b99Props: any 
  setdr_currency_operational_pending34b99Props: React.Dispatch<React.SetStateAction<any>>
  dr_amount_operational_pending70e3f: any,
  setdr_amount_operational_pending70e3f:React.Dispatch<React.SetStateAction<any>>
  dr_amount_operational_pending70e3fProps: any 
  setdr_amount_operational_pending70e3fProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_operational_pendingf9a9c: any,
  setcr_account_operational_pendingf9a9c:React.Dispatch<React.SetStateAction<any>>
  cr_account_operational_pendingf9a9cProps: any 
  setcr_account_operational_pendingf9a9cProps: React.Dispatch<React.SetStateAction<any>>
  cr_name_operational_pending108f5: any,
  setcr_name_operational_pending108f5:React.Dispatch<React.SetStateAction<any>>
  cr_name_operational_pending108f5Props: any 
  setcr_name_operational_pending108f5Props: React.Dispatch<React.SetStateAction<any>>
  cr_currency_operational_pending2726a: any,
  setcr_currency_operational_pending2726a:React.Dispatch<React.SetStateAction<any>>
  cr_currency_operational_pending2726aProps: any 
  setcr_currency_operational_pending2726aProps: React.Dispatch<React.SetStateAction<any>>
  cr_amount_operational_pendingbce21: any,
  setcr_amount_operational_pendingbce21:React.Dispatch<React.SetStateAction<any>>
  cr_amount_operational_pendingbce21Props: any 
  setcr_amount_operational_pendingbce21Props: React.Dispatch<React.SetStateAction<any>>
  uuid_operational_pendinga8ff6: any,
  setuuid_operational_pendinga8ff6:React.Dispatch<React.SetStateAction<any>>
  uuid_operational_pendinga8ff6Props: any 
  setuuid_operational_pendinga8ff6Props: React.Dispatch<React.SetStateAction<any>>
  product_code_operational_pending6ecd4: any,
  setproduct_code_operational_pending6ecd4:React.Dispatch<React.SetStateAction<any>>
  product_code_operational_pending6ecd4Props: any 
  setproduct_code_operational_pending6ecd4Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_operational_pending2ab87: any,
  setchannel_name_operational_pending2ab87:React.Dispatch<React.SetStateAction<any>>
  channel_name_operational_pending2ab87Props: any 
  setchannel_name_operational_pending2ab87Props: React.Dispatch<React.SetStateAction<any>>
  remittance_info_operational_pending282bc: any,
  setremittance_info_operational_pending282bc:React.Dispatch<React.SetStateAction<any>>
  remittance_info_operational_pending282bcProps: any 
  setremittance_info_operational_pending282bcProps: React.Dispatch<React.SetStateAction<any>>
  status_operational_pending0df81: any,
  setstatus_operational_pending0df81:React.Dispatch<React.SetStateAction<any>>
  status_operational_pending0df81Props: any 
  setstatus_operational_pending0df81Props: React.Dispatch<React.SetStateAction<any>>
  process_typee99d4: any,
  setprocess_typee99d4:React.Dispatch<React.SetStateAction<any>>
  process_typee99d4Props: any 
  setprocess_typee99d4Props: React.Dispatch<React.SetStateAction<any>>
  trs_process_statusc050f: any,
  settrs_process_statusc050f:React.Dispatch<React.SetStateAction<any>>
  trs_process_statusc050fProps: any 
  settrs_process_statusc050fProps: React.Dispatch<React.SetStateAction<any>>
  value_date_technical_pendinge0800: any,
  setvalue_date_technical_pendinge0800:React.Dispatch<React.SetStateAction<any>>
  value_date_technical_pendinge0800Props: any 
  setvalue_date_technical_pendinge0800Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_technical_pendingbc856: any,
  setdr_account_technical_pendingbc856:React.Dispatch<React.SetStateAction<any>>
  dr_account_technical_pendingbc856Props: any 
  setdr_account_technical_pendingbc856Props: React.Dispatch<React.SetStateAction<any>>
  dr_name_failure_queuec1013: any,
  setdr_name_failure_queuec1013:React.Dispatch<React.SetStateAction<any>>
  dr_name_failure_queuec1013Props: any 
  setdr_name_failure_queuec1013Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_failure_queue6e6de: any,
  setdr_currency_failure_queue6e6de:React.Dispatch<React.SetStateAction<any>>
  dr_currency_failure_queue6e6deProps: any 
  setdr_currency_failure_queue6e6deProps: React.Dispatch<React.SetStateAction<any>>
  dr_amount_technical_pending5e6cc: any,
  setdr_amount_technical_pending5e6cc:React.Dispatch<React.SetStateAction<any>>
  dr_amount_technical_pending5e6ccProps: any 
  setdr_amount_technical_pending5e6ccProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_technical_pending3c4aa: any,
  setcr_account_technical_pending3c4aa:React.Dispatch<React.SetStateAction<any>>
  cr_account_technical_pending3c4aaProps: any 
  setcr_account_technical_pending3c4aaProps: React.Dispatch<React.SetStateAction<any>>
  cr_name_technical_pending3e2c9: any,
  setcr_name_technical_pending3e2c9:React.Dispatch<React.SetStateAction<any>>
  cr_name_technical_pending3e2c9Props: any 
  setcr_name_technical_pending3e2c9Props: React.Dispatch<React.SetStateAction<any>>
  cr_currency_failure_queuec41e5: any,
  setcr_currency_failure_queuec41e5:React.Dispatch<React.SetStateAction<any>>
  cr_currency_failure_queuec41e5Props: any 
  setcr_currency_failure_queuec41e5Props: React.Dispatch<React.SetStateAction<any>>
  cr_amount_technical_pending1bc34: any,
  setcr_amount_technical_pending1bc34:React.Dispatch<React.SetStateAction<any>>
  cr_amount_technical_pending1bc34Props: any 
  setcr_amount_technical_pending1bc34Props: React.Dispatch<React.SetStateAction<any>>
  uuid_technical_pendingbc6bb: any,
  setuuid_technical_pendingbc6bb:React.Dispatch<React.SetStateAction<any>>
  uuid_technical_pendingbc6bbProps: any 
  setuuid_technical_pendingbc6bbProps: React.Dispatch<React.SetStateAction<any>>
  product_code_technical_pending11fe0: any,
  setproduct_code_technical_pending11fe0:React.Dispatch<React.SetStateAction<any>>
  product_code_technical_pending11fe0Props: any 
  setproduct_code_technical_pending11fe0Props: React.Dispatch<React.SetStateAction<any>>
  channel_name_technical_pendinge182f: any,
  setchannel_name_technical_pendinge182f:React.Dispatch<React.SetStateAction<any>>
  channel_name_technical_pendinge182fProps: any 
  setchannel_name_technical_pendinge182fProps: React.Dispatch<React.SetStateAction<any>>
  remittance_info_technical_pending78349: any,
  setremittance_info_technical_pending78349:React.Dispatch<React.SetStateAction<any>>
  remittance_info_technical_pending78349Props: any 
  setremittance_info_technical_pending78349Props: React.Dispatch<React.SetStateAction<any>>
  status_technical_pending738a2: any,
  setstatus_technical_pending738a2:React.Dispatch<React.SetStateAction<any>>
  status_technical_pending738a2Props: any 
  setstatus_technical_pending738a2Props: React.Dispatch<React.SetStateAction<any>>
  tech_pending_mk_retry_btn0fd3e: any,
  settech_pending_mk_retry_btn0fd3e:React.Dispatch<React.SetStateAction<any>>
  tech_pending_mk_retry_btn0fd3eProps: any 
  settech_pending_mk_retry_btn0fd3eProps: React.Dispatch<React.SetStateAction<any>>
  tech_pending_mk_chk_reject_btndfd7b: any,
  settech_pending_mk_chk_reject_btndfd7b:React.Dispatch<React.SetStateAction<any>>
  tech_pending_mk_chk_reject_btndfd7bProps: any 
  settech_pending_mk_chk_reject_btndfd7bProps: React.Dispatch<React.SetStateAction<any>>
  tech_pending_chk_approve_btn5d178: any,
  settech_pending_chk_approve_btn5d178:React.Dispatch<React.SetStateAction<any>>
  tech_pending_chk_approve_btn5d178Props: any 
  settech_pending_chk_approve_btn5d178Props: React.Dispatch<React.SetStateAction<any>>
  technical_pending_journey6601c: any,
  settechnical_pending_journey6601c:React.Dispatch<React.SetStateAction<any>>
  technical_pending_journey6601cProps: any 
  settechnical_pending_journey6601cProps: React.Dispatch<React.SetStateAction<any>>
  value_date_notification_pending59020: any,
  setvalue_date_notification_pending59020:React.Dispatch<React.SetStateAction<any>>
  value_date_notification_pending59020Props: any 
  setvalue_date_notification_pending59020Props: React.Dispatch<React.SetStateAction<any>>
  dr_account_notification_pendinga96df: any,
  setdr_account_notification_pendinga96df:React.Dispatch<React.SetStateAction<any>>
  dr_account_notification_pendinga96dfProps: any 
  setdr_account_notification_pendinga96dfProps: React.Dispatch<React.SetStateAction<any>>
  dr_name_notification_pendingee481: any,
  setdr_name_notification_pendingee481:React.Dispatch<React.SetStateAction<any>>
  dr_name_notification_pendingee481Props: any 
  setdr_name_notification_pendingee481Props: React.Dispatch<React.SetStateAction<any>>
  dr_currency_notification_pendingb069d: any,
  setdr_currency_notification_pendingb069d:React.Dispatch<React.SetStateAction<any>>
  dr_currency_notification_pendingb069dProps: any 
  setdr_currency_notification_pendingb069dProps: React.Dispatch<React.SetStateAction<any>>
  dr_amount_notification_pendingbeff7: any,
  setdr_amount_notification_pendingbeff7:React.Dispatch<React.SetStateAction<any>>
  dr_amount_notification_pendingbeff7Props: any 
  setdr_amount_notification_pendingbeff7Props: React.Dispatch<React.SetStateAction<any>>
  cr_account_notification_pendingfcb3d: any,
  setcr_account_notification_pendingfcb3d:React.Dispatch<React.SetStateAction<any>>
  cr_account_notification_pendingfcb3dProps: any 
  setcr_account_notification_pendingfcb3dProps: React.Dispatch<React.SetStateAction<any>>
  cr_name_notification_pending68687: any,
  setcr_name_notification_pending68687:React.Dispatch<React.SetStateAction<any>>
  cr_name_notification_pending68687Props: any 
  setcr_name_notification_pending68687Props: React.Dispatch<React.SetStateAction<any>>
  cr_currency_notification_pending636bf: any,
  setcr_currency_notification_pending636bf:React.Dispatch<React.SetStateAction<any>>
  cr_currency_notification_pending636bfProps: any 
  setcr_currency_notification_pending636bfProps: React.Dispatch<React.SetStateAction<any>>
  cr_amount_notification_pendingdbc46: any,
  setcr_amount_notification_pendingdbc46:React.Dispatch<React.SetStateAction<any>>
  cr_amount_notification_pendingdbc46Props: any 
  setcr_amount_notification_pendingdbc46Props: React.Dispatch<React.SetStateAction<any>>
  uuid_notification_pending3d655: any,
  setuuid_notification_pending3d655:React.Dispatch<React.SetStateAction<any>>
  uuid_notification_pending3d655Props: any 
  setuuid_notification_pending3d655Props: React.Dispatch<React.SetStateAction<any>>
  product_code_notification_pending704ca: any,
  setproduct_code_notification_pending704ca:React.Dispatch<React.SetStateAction<any>>
  product_code_notification_pending704caProps: any 
  setproduct_code_notification_pending704caProps: React.Dispatch<React.SetStateAction<any>>
  channel_name_notification_pending80056: any,
  setchannel_name_notification_pending80056:React.Dispatch<React.SetStateAction<any>>
  channel_name_notification_pending80056Props: any 
  setchannel_name_notification_pending80056Props: React.Dispatch<React.SetStateAction<any>>
  remittance_info_notification_pendinge8129: any,
  setremittance_info_notification_pendinge8129:React.Dispatch<React.SetStateAction<any>>
  remittance_info_notification_pendinge8129Props: any 
  setremittance_info_notification_pendinge8129Props: React.Dispatch<React.SetStateAction<any>>
  status_notification_pending3a57f: any,
  setstatus_notification_pending3a57f:React.Dispatch<React.SetStateAction<any>>
  status_notification_pending3a57fProps: any 
  setstatus_notification_pending3a57fProps: React.Dispatch<React.SetStateAction<any>>
  notify_pending_mk_retry_btnddf2c: any,
  setnotify_pending_mk_retry_btnddf2c:React.Dispatch<React.SetStateAction<any>>
  notify_pending_mk_retry_btnddf2cProps: any 
  setnotify_pending_mk_retry_btnddf2cProps: React.Dispatch<React.SetStateAction<any>>
  notify_pending_chk_reject_btn2e87a: any,
  setnotify_pending_chk_reject_btn2e87a:React.Dispatch<React.SetStateAction<any>>
  notify_pending_chk_reject_btn2e87aProps: any 
  setnotify_pending_chk_reject_btn2e87aProps: React.Dispatch<React.SetStateAction<any>>
  notify_pending_chk_approve_btnc7900: any,
  setnotify_pending_chk_approve_btnc7900:React.Dispatch<React.SetStateAction<any>>
  notify_pending_chk_approve_btnc7900Props: any 
  setnotify_pending_chk_approve_btnc7900Props: React.Dispatch<React.SetStateAction<any>>
  notification_pending_journey33880: any,
  setnotification_pending_journey33880:React.Dispatch<React.SetStateAction<any>>
  notification_pending_journey33880Props: any 
  setnotification_pending_journey33880Props: React.Dispatch<React.SetStateAction<any>>
  top_dividercf423: any,
  settop_dividercf423:React.Dispatch<React.SetStateAction<any>>
  top_dividercf423Props: any 
  settop_dividercf423Props: React.Dispatch<React.SetStateAction<any>>
  trs_created_date787a1: any,
  settrs_created_date787a1:React.Dispatch<React.SetStateAction<any>>
  trs_created_date787a1Props: any 
  settrs_created_date787a1Props: React.Dispatch<React.SetStateAction<any>>
  debtor_account_no4d280: any,
  setdebtor_account_no4d280:React.Dispatch<React.SetStateAction<any>>
  debtor_account_no4d280Props: any 
  setdebtor_account_no4d280Props: React.Dispatch<React.SetStateAction<any>>
  debtor_name2a095: any,
  setdebtor_name2a095:React.Dispatch<React.SetStateAction<any>>
  debtor_name2a095Props: any 
  setdebtor_name2a095Props: React.Dispatch<React.SetStateAction<any>>
  creditor_account_no2a769: any,
  setcreditor_account_no2a769:React.Dispatch<React.SetStateAction<any>>
  creditor_account_no2a769Props: any 
  setcreditor_account_no2a769Props: React.Dispatch<React.SetStateAction<any>>
  payment_currency76f22: any,
  setpayment_currency76f22:React.Dispatch<React.SetStateAction<any>>
  payment_currency76f22Props: any 
  setpayment_currency76f22Props: React.Dispatch<React.SetStateAction<any>>
  payment_amount71057: any,
  setpayment_amount71057:React.Dispatch<React.SetStateAction<any>>
  payment_amount71057Props: any 
  setpayment_amount71057Props: React.Dispatch<React.SetStateAction<any>>
  uuid99c55: any,
  setuuid99c55:React.Dispatch<React.SetStateAction<any>>
  uuid99c55Props: any 
  setuuid99c55Props: React.Dispatch<React.SetStateAction<any>>
  statusb4c12: any,
  setstatusb4c12:React.Dispatch<React.SetStateAction<any>>
  statusb4c12Props: any 
  setstatusb4c12Props: React.Dispatch<React.SetStateAction<any>>
  bottom_dividerd100e: any,
  setbottom_dividerd100e:React.Dispatch<React.SetStateAction<any>>
  bottom_dividerd100eProps: any 
  setbottom_dividerd100eProps: React.Dispatch<React.SetStateAction<any>>
  search26ced: any,
  setsearch26ced:React.Dispatch<React.SetStateAction<any>>
  search26cedProps: any 
  setsearch26cedProps: React.Dispatch<React.SetStateAction<any>>
  clearf5757: any,
  setclearf5757:React.Dispatch<React.SetStateAction<any>>
  clearf5757Props: any 
  setclearf5757Props: React.Dispatch<React.SetStateAction<any>>
  currencyd650f: any,
  setcurrencyd650f:React.Dispatch<React.SetStateAction<any>>
  currencyd650fProps: any 
  setcurrencyd650fProps: React.Dispatch<React.SetStateAction<any>>
  control_amount_vale28be5: any,
  setcontrol_amount_vale28be5:React.Dispatch<React.SetStateAction<any>>
  control_amount_vale28be5Props: any 
  setcontrol_amount_vale28be5Props: React.Dispatch<React.SetStateAction<any>>
  ok23cf0: any,
  setok23cf0:React.Dispatch<React.SetStateAction<any>>
  ok23cf0Props: any 
  setok23cf0Props: React.Dispatch<React.SetStateAction<any>>
  cancel42401: any,
  setcancel42401:React.Dispatch<React.SetStateAction<any>>
  cancel42401Props: any 
  setcancel42401Props: React.Dispatch<React.SetStateAction<any>>
  texta4f90: any,
  settexta4f90:React.Dispatch<React.SetStateAction<any>>
  texta4f90Props: any 
  settexta4f90Props: React.Dispatch<React.SetStateAction<any>>
  corporate_name_textdf674: any,
  setcorporate_name_textdf674:React.Dispatch<React.SetStateAction<any>>
  corporate_name_textdf674Props: any 
  setcorporate_name_textdf674Props: React.Dispatch<React.SetStateAction<any>>
  user_name_textd5038: any,
  setuser_name_textd5038:React.Dispatch<React.SetStateAction<any>>
  user_name_textd5038Props: any 
  setuser_name_textd5038Props: React.Dispatch<React.SetStateAction<any>>
  bussines_date_text921d1: any,
  setbussines_date_text921d1:React.Dispatch<React.SetStateAction<any>>
  bussines_date_text921d1Props: any 
  setbussines_date_text921d1Props: React.Dispatch<React.SetStateAction<any>>
  source_name438dc: any,
  setsource_name438dc:React.Dispatch<React.SetStateAction<any>>
  source_name438dcProps: any 
  setsource_name438dcProps: React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_codeb4906: any,
  settrs_sub_org_codeb4906:React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_codeb4906Props: any 
  settrs_sub_org_codeb4906Props: React.Dispatch<React.SetStateAction<any>>
  trs_created_by98283: any,
  settrs_created_by98283:React.Dispatch<React.SetStateAction<any>>
  trs_created_by98283Props: any 
  settrs_created_by98283Props: React.Dispatch<React.SetStateAction<any>>
  business_date9f2cf: any,
  setbusiness_date9f2cf:React.Dispatch<React.SetStateAction<any>>
  business_date9f2cfProps: any 
  setbusiness_date9f2cfProps: React.Dispatch<React.SetStateAction<any>>
  scan5d893: any,
  setscan5d893:React.Dispatch<React.SetStateAction<any>>
  scan5d893Props: any 
  setscan5d893Props: React.Dispatch<React.SetStateAction<any>>
  save34941: any,
  setsave34941:React.Dispatch<React.SetStateAction<any>>
  save34941Props: any 
  setsave34941Props: React.Dispatch<React.SetStateAction<any>>
  back7821f: any,
  setback7821f:React.Dispatch<React.SetStateAction<any>>
  back7821fProps: any 
  setback7821fProps: React.Dispatch<React.SetStateAction<any>>
  cr_account9248c: any,
  setcr_account9248c:React.Dispatch<React.SetStateAction<any>>
  cr_account9248cProps: any 
  setcr_account9248cProps: React.Dispatch<React.SetStateAction<any>>
  cr_named4c8f: any,
  setcr_named4c8f:React.Dispatch<React.SetStateAction<any>>
  cr_named4c8fProps: any 
  setcr_named4c8fProps: React.Dispatch<React.SetStateAction<any>>
  dr_amount05946: any,
  setdr_amount05946:React.Dispatch<React.SetStateAction<any>>
  dr_amount05946Props: any 
  setdr_amount05946Props: React.Dispatch<React.SetStateAction<any>>
  acc_no_details2ad9b: any,
  setacc_no_details2ad9b:React.Dispatch<React.SetStateAction<any>>
  acc_no_details2ad9bProps: any 
  setacc_no_details2ad9bProps: React.Dispatch<React.SetStateAction<any>>
  checknocf964: any,
  setchecknocf964:React.Dispatch<React.SetStateAction<any>>
  checknocf964Props: any 
  setchecknocf964Props: React.Dispatch<React.SetStateAction<any>>
  routingno28bd8: any,
  setroutingno28bd8:React.Dispatch<React.SetStateAction<any>>
  routingno28bd8Props: any 
  setroutingno28bd8Props: React.Dispatch<React.SetStateAction<any>>
  checkdigit98f9f: any,
  setcheckdigit98f9f:React.Dispatch<React.SetStateAction<any>>
  checkdigit98f9fProps: any 
  setcheckdigit98f9fProps: React.Dispatch<React.SetStateAction<any>>
  tran_code5948f: any,
  settran_code5948f:React.Dispatch<React.SetStateAction<any>>
  tran_code5948fProps: any 
  settran_code5948fProps: React.Dispatch<React.SetStateAction<any>>
  accountnoa8be7: any,
  setaccountnoa8be7:React.Dispatch<React.SetStateAction<any>>
  accountnoa8be7Props: any 
  setaccountnoa8be7Props: React.Dispatch<React.SetStateAction<any>>
  dr_customer_namee5472: any,
  setdr_customer_namee5472:React.Dispatch<React.SetStateAction<any>>
  dr_customer_namee5472Props: any 
  setdr_customer_namee5472Props: React.Dispatch<React.SetStateAction<any>>
  clr_house_type_combobox5385e: any,
  setclr_house_type_combobox5385e:React.Dispatch<React.SetStateAction<any>>
  clr_house_type_combobox5385eProps: any 
  setclr_house_type_combobox5385eProps: React.Dispatch<React.SetStateAction<any>>
  customwidgetdd6c2: any,
  setcustomwidgetdd6c2:React.Dispatch<React.SetStateAction<any>>
  customwidgetdd6c2Props: any 
  setcustomwidgetdd6c2Props: React.Dispatch<React.SetStateAction<any>>
  checkbox07cf6: any,
  setcheckbox07cf6:React.Dispatch<React.SetStateAction<any>>
  checkbox07cf6Props: any 
  setcheckbox07cf6Props: React.Dispatch<React.SetStateAction<any>>
  pre_btnb6bbc: any,
  setpre_btnb6bbc:React.Dispatch<React.SetStateAction<any>>
  pre_btnb6bbcProps: any 
  setpre_btnb6bbcProps: React.Dispatch<React.SetStateAction<any>>
  next_btn97503: any,
  setnext_btn97503:React.Dispatch<React.SetStateAction<any>>
  next_btn97503Props: any 
  setnext_btn97503Props: React.Dispatch<React.SetStateAction<any>>
  documentviewer83cd1: any,
  setdocumentviewer83cd1:React.Dispatch<React.SetStateAction<any>>
  documentviewer83cd1Props: any 
  setdocumentviewer83cd1Props: React.Dispatch<React.SetStateAction<any>>
  details_text07dd0: any,
  setdetails_text07dd0:React.Dispatch<React.SetStateAction<any>>
  details_text07dd0Props: any 
  setdetails_text07dd0Props: React.Dispatch<React.SetStateAction<any>>
  control_amount_text9a06a: any,
  setcontrol_amount_text9a06a:React.Dispatch<React.SetStateAction<any>>
  control_amount_text9a06aProps: any 
  setcontrol_amount_text9a06aProps: React.Dispatch<React.SetStateAction<any>>
  total_amount_texta1784: any,
  settotal_amount_texta1784:React.Dispatch<React.SetStateAction<any>>
  total_amount_texta1784Props: any 
  settotal_amount_texta1784Props: React.Dispatch<React.SetStateAction<any>>
  currecy_text16cae: any,
  setcurrecy_text16cae:React.Dispatch<React.SetStateAction<any>>
  currecy_text16caeProps: any 
  setcurrecy_text16caeProps: React.Dispatch<React.SetStateAction<any>>
  chequ_numer_textc543f: any,
  setchequ_numer_textc543f:React.Dispatch<React.SetStateAction<any>>
  chequ_numer_textc543fProps: any 
  setchequ_numer_textc543fProps: React.Dispatch<React.SetStateAction<any>>
  control_amount_valec2643: any,
  setcontrol_amount_valec2643:React.Dispatch<React.SetStateAction<any>>
  control_amount_valec2643Props: any 
  setcontrol_amount_valec2643Props: React.Dispatch<React.SetStateAction<any>>
  taotal_aount7ee8f: any,
  settaotal_aount7ee8f:React.Dispatch<React.SetStateAction<any>>
  taotal_aount7ee8fProps: any 
  settaotal_aount7ee8fProps: React.Dispatch<React.SetStateAction<any>>
  currency3c67c: any,
  setcurrency3c67c:React.Dispatch<React.SetStateAction<any>>
  currency3c67cProps: any 
  setcurrency3c67cProps: React.Dispatch<React.SetStateAction<any>>
  number_chequeff887: any,
  setnumber_chequeff887:React.Dispatch<React.SetStateAction<any>>
  number_chequeff887Props: any 
  setnumber_chequeff887Props: React.Dispatch<React.SetStateAction<any>>
  file_name12a23: any,
  setfile_name12a23:React.Dispatch<React.SetStateAction<any>>
  file_name12a23Props: any 
  setfile_name12a23Props: React.Dispatch<React.SetStateAction<any>>
  vldode25618: any,
  setvldode25618:React.Dispatch<React.SetStateAction<any>>
  vldode25618Props: any 
  setvldode25618Props: React.Dispatch<React.SetStateAction<any>>
  vldeasona2c45: any,
  setvldeasona2c45:React.Dispatch<React.SetStateAction<any>>
  vldeasona2c45Props: any 
  setvldeasona2c45Props: React.Dispatch<React.SetStateAction<any>>
  cmnts634f4: any,
  setcmnts634f4:React.Dispatch<React.SetStateAction<any>>
  cmnts634f4Props: any 
  setcmnts634f4Props: React.Dispatch<React.SetStateAction<any>>
  is_valid6953a: any,
  setis_valid6953a:React.Dispatch<React.SetStateAction<any>>
  is_valid6953aProps: any 
  setis_valid6953aProps: React.Dispatch<React.SetStateAction<any>>
  check_no85254: any,
  setcheck_no85254:React.Dispatch<React.SetStateAction<any>>
  check_no85254Props: any 
  setcheck_no85254Props: React.Dispatch<React.SetStateAction<any>>
  dr_sort_code9f806: any,
  setdr_sort_code9f806:React.Dispatch<React.SetStateAction<any>>
  dr_sort_code9f806Props: any 
  setdr_sort_code9f806Props: React.Dispatch<React.SetStateAction<any>>
  tran_code96bbf: any,
  settran_code96bbf:React.Dispatch<React.SetStateAction<any>>
  tran_code96bbfProps: any 
  settran_code96bbfProps: React.Dispatch<React.SetStateAction<any>>
  account_no870f5: any,
  setaccount_no870f5:React.Dispatch<React.SetStateAction<any>>
  account_no870f5Props: any 
  setaccount_no870f5Props: React.Dispatch<React.SetStateAction<any>>
  id00758: any,
  setid00758:React.Dispatch<React.SetStateAction<any>>
  id00758Props: any 
  setid00758Props: React.Dispatch<React.SetStateAction<any>>
  cr_account_numberb9f13: any,
  setcr_account_numberb9f13:React.Dispatch<React.SetStateAction<any>>
  cr_account_numberb9f13Props: any 
  setcr_account_numberb9f13Props: React.Dispatch<React.SetStateAction<any>>
  amountae891: any,
  setamountae891:React.Dispatch<React.SetStateAction<any>>
  amountae891Props: any 
  setamountae891Props: React.Dispatch<React.SetStateAction<any>>
  created_date2b901: any,
  setcreated_date2b901:React.Dispatch<React.SetStateAction<any>>
  created_date2b901Props: any 
  setcreated_date2b901Props: React.Dispatch<React.SetStateAction<any>>
  statusb5faf: any,
  setstatusb5faf:React.Dispatch<React.SetStateAction<any>>
  statusb5fafProps: any 
  setstatusb5fafProps: React.Dispatch<React.SetStateAction<any>>
  created_byd9391: any,
  setcreated_byd9391:React.Dispatch<React.SetStateAction<any>>
  created_byd9391Props: any 
  setcreated_byd9391Props: React.Dispatch<React.SetStateAction<any>>
  modified_by80122: any,
  setmodified_by80122:React.Dispatch<React.SetStateAction<any>>
  modified_by80122Props: any 
  setmodified_by80122Props: React.Dispatch<React.SetStateAction<any>>
  benificiary_text9d96a: any,
  setbenificiary_text9d96a:React.Dispatch<React.SetStateAction<any>>
  benificiary_text9d96aProps: any 
  setbenificiary_text9d96aProps: React.Dispatch<React.SetStateAction<any>>
  crnamesearch3e52f: any,
  setcrnamesearch3e52f:React.Dispatch<React.SetStateAction<any>>
  crnamesearch3e52fProps: any 
  setcrnamesearch3e52fProps: React.Dispatch<React.SetStateAction<any>>
  searchc8758: any,
  setsearchc8758:React.Dispatch<React.SetStateAction<any>>
  searchc8758Props: any 
  setsearchc8758Props: React.Dispatch<React.SetStateAction<any>>
  ben_divider33ac0: any,
  setben_divider33ac0:React.Dispatch<React.SetStateAction<any>>
  ben_divider33ac0Props: any 
  setben_divider33ac0Props: React.Dispatch<React.SetStateAction<any>>
  icon9216f: any,
  seticon9216f:React.Dispatch<React.SetStateAction<any>>
  icon9216fProps: any 
  seticon9216fProps: React.Dispatch<React.SetStateAction<any>>
  account_holder_name50d62: any,
  setaccount_holder_name50d62:React.Dispatch<React.SetStateAction<any>>
  account_holder_name50d62Props: any 
  setaccount_holder_name50d62Props: React.Dispatch<React.SetStateAction<any>>
  account_numberf0394: any,
  setaccount_numberf0394:React.Dispatch<React.SetStateAction<any>>
  account_numberf0394Props: any 
  setaccount_numberf0394Props: React.Dispatch<React.SetStateAction<any>>
  confirm_dividerc881f: any,
  setconfirm_dividerc881f:React.Dispatch<React.SetStateAction<any>>
  confirm_dividerc881fProps: any 
  setconfirm_dividerc881fProps: React.Dispatch<React.SetStateAction<any>>
  cancel_button690e6: any,
  setcancel_button690e6:React.Dispatch<React.SetStateAction<any>>
  cancel_button690e6Props: any 
  setcancel_button690e6Props: React.Dispatch<React.SetStateAction<any>>
  confirm_button32510: any,
  setconfirm_button32510:React.Dispatch<React.SetStateAction<any>>
  confirm_button32510Props: any 
  setconfirm_button32510Props: React.Dispatch<React.SetStateAction<any>>
  text38778: any,
  settext38778:React.Dispatch<React.SetStateAction<any>>
  text38778Props: any 
  settext38778Props: React.Dispatch<React.SetStateAction<any>>
  corporate_name_textcfb53: any,
  setcorporate_name_textcfb53:React.Dispatch<React.SetStateAction<any>>
  corporate_name_textcfb53Props: any 
  setcorporate_name_textcfb53Props: React.Dispatch<React.SetStateAction<any>>
  user_name_text93dfd: any,
  setuser_name_text93dfd:React.Dispatch<React.SetStateAction<any>>
  user_name_text93dfdProps: any 
  setuser_name_text93dfdProps: React.Dispatch<React.SetStateAction<any>>
  bussines_date_textdc688: any,
  setbussines_date_textdc688:React.Dispatch<React.SetStateAction<any>>
  bussines_date_textdc688Props: any 
  setbussines_date_textdc688Props: React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_code702ea: any,
  settrs_sub_org_code702ea:React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_code702eaProps: any 
  settrs_sub_org_code702eaProps: React.Dispatch<React.SetStateAction<any>>
  source_namebd0ff: any,
  setsource_namebd0ff:React.Dispatch<React.SetStateAction<any>>
  source_namebd0ffProps: any 
  setsource_namebd0ffProps: React.Dispatch<React.SetStateAction<any>>
  trs_created_bybc54e: any,
  settrs_created_bybc54e:React.Dispatch<React.SetStateAction<any>>
  trs_created_bybc54eProps: any 
  settrs_created_bybc54eProps: React.Dispatch<React.SetStateAction<any>>
  business_datea1572: any,
  setbusiness_datea1572:React.Dispatch<React.SetStateAction<any>>
  business_datea1572Props: any 
  setbusiness_datea1572Props: React.Dispatch<React.SetStateAction<any>>
  back15d50: any,
  setback15d50:React.Dispatch<React.SetStateAction<any>>
  back15d50Props: any 
  setback15d50Props: React.Dispatch<React.SetStateAction<any>>
  save910d5: any,
  setsave910d5:React.Dispatch<React.SetStateAction<any>>
  save910d5Props: any 
  setsave910d5Props: React.Dispatch<React.SetStateAction<any>>
  signature6b574: any,
  setsignature6b574:React.Dispatch<React.SetStateAction<any>>
  signature6b574Props: any 
  setsignature6b574Props: React.Dispatch<React.SetStateAction<any>>
  digitalstamp95fc5: any,
  setdigitalstamp95fc5:React.Dispatch<React.SetStateAction<any>>
  digitalstamp95fc5Props: any 
  setdigitalstamp95fc5Props: React.Dispatch<React.SetStateAction<any>>
  cr_accountcfde3: any,
  setcr_accountcfde3:React.Dispatch<React.SetStateAction<any>>
  cr_accountcfde3Props: any 
  setcr_accountcfde3Props: React.Dispatch<React.SetStateAction<any>>
  cr_name5b716: any,
  setcr_name5b716:React.Dispatch<React.SetStateAction<any>>
  cr_name5b716Props: any 
  setcr_name5b716Props: React.Dispatch<React.SetStateAction<any>>
  amount611e0: any,
  setamount611e0:React.Dispatch<React.SetStateAction<any>>
  amount611e0Props: any 
  setamount611e0Props: React.Dispatch<React.SetStateAction<any>>
  acc_no_details625b1: any,
  setacc_no_details625b1:React.Dispatch<React.SetStateAction<any>>
  acc_no_details625b1Props: any 
  setacc_no_details625b1Props: React.Dispatch<React.SetStateAction<any>>
  checknob551c: any,
  setchecknob551c:React.Dispatch<React.SetStateAction<any>>
  checknob551cProps: any 
  setchecknob551cProps: React.Dispatch<React.SetStateAction<any>>
  routingnoe9033: any,
  setroutingnoe9033:React.Dispatch<React.SetStateAction<any>>
  routingnoe9033Props: any 
  setroutingnoe9033Props: React.Dispatch<React.SetStateAction<any>>
  checkdigit35901: any,
  setcheckdigit35901:React.Dispatch<React.SetStateAction<any>>
  checkdigit35901Props: any 
  setcheckdigit35901Props: React.Dispatch<React.SetStateAction<any>>
  tran_code01360: any,
  settran_code01360:React.Dispatch<React.SetStateAction<any>>
  tran_code01360Props: any 
  settran_code01360Props: React.Dispatch<React.SetStateAction<any>>
  dr_account955c6: any,
  setdr_account955c6:React.Dispatch<React.SetStateAction<any>>
  dr_account955c6Props: any 
  setdr_account955c6Props: React.Dispatch<React.SetStateAction<any>>
  dr_name3871c: any,
  setdr_name3871c:React.Dispatch<React.SetStateAction<any>>
  dr_name3871cProps: any 
  setdr_name3871cProps: React.Dispatch<React.SetStateAction<any>>
  checkboxa7be4: any,
  setcheckboxa7be4:React.Dispatch<React.SetStateAction<any>>
  checkboxa7be4Props: any 
  setcheckboxa7be4Props: React.Dispatch<React.SetStateAction<any>>
  signature_screen8ed0c: any,
  setsignature_screen8ed0c:React.Dispatch<React.SetStateAction<any>>
  signature_screen8ed0cProps: any 
  setsignature_screen8ed0cProps: React.Dispatch<React.SetStateAction<any>>
  uuidd922b: any,
  setuuidd922b:React.Dispatch<React.SetStateAction<any>>
  uuidd922bProps: any 
  setuuidd922bProps: React.Dispatch<React.SetStateAction<any>>
  documentviewer19291: any,
  setdocumentviewer19291:React.Dispatch<React.SetStateAction<any>>
  documentviewer19291Props: any 
  setdocumentviewer19291Props: React.Dispatch<React.SetStateAction<any>>
  uuid8a8fc: any,
  setuuid8a8fc:React.Dispatch<React.SetStateAction<any>>
  uuid8a8fcProps: any 
  setuuid8a8fcProps: React.Dispatch<React.SetStateAction<any>>
  tran_idc5928: any,
  settran_idc5928:React.Dispatch<React.SetStateAction<any>>
  tran_idc5928Props: any 
  settran_idc5928Props: React.Dispatch<React.SetStateAction<any>>
  check_number0b1ae: any,
  setcheck_number0b1ae:React.Dispatch<React.SetStateAction<any>>
  check_number0b1aeProps: any 
  setcheck_number0b1aeProps: React.Dispatch<React.SetStateAction<any>>
  status022d4: any,
  setstatus022d4:React.Dispatch<React.SetStateAction<any>>
  status022d4Props: any 
  setstatus022d4Props: React.Dispatch<React.SetStateAction<any>>
  clr_house_type_combobox677a8: any,
  setclr_house_type_combobox677a8:React.Dispatch<React.SetStateAction<any>>
  clr_house_type_combobox677a8Props: any 
  setclr_house_type_combobox677a8Props: React.Dispatch<React.SetStateAction<any>>
  cmta3d92: any,
  setcmta3d92:React.Dispatch<React.SetStateAction<any>>
  cmta3d92Props: any 
  setcmta3d92Props: React.Dispatch<React.SetStateAction<any>>
  validation6828e: any,
  setvalidation6828e:React.Dispatch<React.SetStateAction<any>>
  validation6828eProps: any 
  setvalidation6828eProps: React.Dispatch<React.SetStateAction<any>>
  is_valid368eb: any,
  setis_valid368eb:React.Dispatch<React.SetStateAction<any>>
  is_valid368ebProps: any 
  setis_valid368ebProps: React.Dispatch<React.SetStateAction<any>>
  check_no61ab1: any,
  setcheck_no61ab1:React.Dispatch<React.SetStateAction<any>>
  check_no61ab1Props: any 
  setcheck_no61ab1Props: React.Dispatch<React.SetStateAction<any>>
  dr_bank_code6dfe3: any,
  setdr_bank_code6dfe3:React.Dispatch<React.SetStateAction<any>>
  dr_bank_code6dfe3Props: any 
  setdr_bank_code6dfe3Props: React.Dispatch<React.SetStateAction<any>>
  tran_code97c6d: any,
  settran_code97c6d:React.Dispatch<React.SetStateAction<any>>
  tran_code97c6dProps: any 
  settran_code97c6dProps: React.Dispatch<React.SetStateAction<any>>
  dr_account2caac: any,
  setdr_account2caac:React.Dispatch<React.SetStateAction<any>>
  dr_account2caacProps: any 
  setdr_account2caacProps: React.Dispatch<React.SetStateAction<any>>
  comments06784: any,
  setcomments06784:React.Dispatch<React.SetStateAction<any>>
  comments06784Props: any 
  setcomments06784Props: React.Dispatch<React.SetStateAction<any>>
  id827fc: any,
  setid827fc:React.Dispatch<React.SetStateAction<any>>
  id827fcProps: any 
  setid827fcProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_numberc49df: any,
  setcr_account_numberc49df:React.Dispatch<React.SetStateAction<any>>
  cr_account_numberc49dfProps: any 
  setcr_account_numberc49dfProps: React.Dispatch<React.SetStateAction<any>>
  amountb0c9f: any,
  setamountb0c9f:React.Dispatch<React.SetStateAction<any>>
  amountb0c9fProps: any 
  setamountb0c9fProps: React.Dispatch<React.SetStateAction<any>>
  created_date2669c: any,
  setcreated_date2669c:React.Dispatch<React.SetStateAction<any>>
  created_date2669cProps: any 
  setcreated_date2669cProps: React.Dispatch<React.SetStateAction<any>>
  statusc4547: any,
  setstatusc4547:React.Dispatch<React.SetStateAction<any>>
  statusc4547Props: any 
  setstatusc4547Props: React.Dispatch<React.SetStateAction<any>>
  created_bya8f33: any,
  setcreated_bya8f33:React.Dispatch<React.SetStateAction<any>>
  created_bya8f33Props: any 
  setcreated_bya8f33Props: React.Dispatch<React.SetStateAction<any>>
  modified_by89e5b: any,
  setmodified_by89e5b:React.Dispatch<React.SetStateAction<any>>
  modified_by89e5bProps: any 
  setmodified_by89e5bProps: React.Dispatch<React.SetStateAction<any>>
  text5dc9a: any,
  settext5dc9a:React.Dispatch<React.SetStateAction<any>>
  text5dc9aProps: any 
  settext5dc9aProps: React.Dispatch<React.SetStateAction<any>>
  corporate_name_text98ae2: any,
  setcorporate_name_text98ae2:React.Dispatch<React.SetStateAction<any>>
  corporate_name_text98ae2Props: any 
  setcorporate_name_text98ae2Props: React.Dispatch<React.SetStateAction<any>>
  user_name_textfed90: any,
  setuser_name_textfed90:React.Dispatch<React.SetStateAction<any>>
  user_name_textfed90Props: any 
  setuser_name_textfed90Props: React.Dispatch<React.SetStateAction<any>>
  bussines_date_textfefcb: any,
  setbussines_date_textfefcb:React.Dispatch<React.SetStateAction<any>>
  bussines_date_textfefcbProps: any 
  setbussines_date_textfefcbProps: React.Dispatch<React.SetStateAction<any>>
  source_namec5b09: any,
  setsource_namec5b09:React.Dispatch<React.SetStateAction<any>>
  source_namec5b09Props: any 
  setsource_namec5b09Props: React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_codec1ce0: any,
  settrs_sub_org_codec1ce0:React.Dispatch<React.SetStateAction<any>>
  trs_sub_org_codec1ce0Props: any 
  settrs_sub_org_codec1ce0Props: React.Dispatch<React.SetStateAction<any>>
  trs_created_by0d20a: any,
  settrs_created_by0d20a:React.Dispatch<React.SetStateAction<any>>
  trs_created_by0d20aProps: any 
  settrs_created_by0d20aProps: React.Dispatch<React.SetStateAction<any>>
  business_date35b62: any,
  setbusiness_date35b62:React.Dispatch<React.SetStateAction<any>>
  business_date35b62Props: any 
  setbusiness_date35b62Props: React.Dispatch<React.SetStateAction<any>>
  approve0be00: any,
  setapprove0be00:React.Dispatch<React.SetStateAction<any>>
  approve0be00Props: any 
  setapprove0be00Props: React.Dispatch<React.SetStateAction<any>>
  rejecta5f53: any,
  setrejecta5f53:React.Dispatch<React.SetStateAction<any>>
  rejecta5f53Props: any 
  setrejecta5f53Props: React.Dispatch<React.SetStateAction<any>>
  send_to_maker0e22f: any,
  setsend_to_maker0e22f:React.Dispatch<React.SetStateAction<any>>
  send_to_maker0e22fProps: any 
  setsend_to_maker0e22fProps: React.Dispatch<React.SetStateAction<any>>
  hold_brn4f9c1: any,
  sethold_brn4f9c1:React.Dispatch<React.SetStateAction<any>>
  hold_brn4f9c1Props: any 
  sethold_brn4f9c1Props: React.Dispatch<React.SetStateAction<any>>
  cancel63f5d: any,
  setcancel63f5d:React.Dispatch<React.SetStateAction<any>>
  cancel63f5dProps: any 
  setcancel63f5dProps: React.Dispatch<React.SetStateAction<any>>
  cr_account22ad9: any,
  setcr_account22ad9:React.Dispatch<React.SetStateAction<any>>
  cr_account22ad9Props: any 
  setcr_account22ad9Props: React.Dispatch<React.SetStateAction<any>>
  cr_name211e1: any,
  setcr_name211e1:React.Dispatch<React.SetStateAction<any>>
  cr_name211e1Props: any 
  setcr_name211e1Props: React.Dispatch<React.SetStateAction<any>>
  amountadcb0: any,
  setamountadcb0:React.Dispatch<React.SetStateAction<any>>
  amountadcb0Props: any 
  setamountadcb0Props: React.Dispatch<React.SetStateAction<any>>
  acc_no_details15a83: any,
  setacc_no_details15a83:React.Dispatch<React.SetStateAction<any>>
  acc_no_details15a83Props: any 
  setacc_no_details15a83Props: React.Dispatch<React.SetStateAction<any>>
  check_no409c3: any,
  setcheck_no409c3:React.Dispatch<React.SetStateAction<any>>
  check_no409c3Props: any 
  setcheck_no409c3Props: React.Dispatch<React.SetStateAction<any>>
  dr_bank_codecc791: any,
  setdr_bank_codecc791:React.Dispatch<React.SetStateAction<any>>
  dr_bank_codecc791Props: any 
  setdr_bank_codecc791Props: React.Dispatch<React.SetStateAction<any>>
  check_digit405e7: any,
  setcheck_digit405e7:React.Dispatch<React.SetStateAction<any>>
  check_digit405e7Props: any 
  setcheck_digit405e7Props: React.Dispatch<React.SetStateAction<any>>
  tran_code7b520: any,
  settran_code7b520:React.Dispatch<React.SetStateAction<any>>
  tran_code7b520Props: any 
  settran_code7b520Props: React.Dispatch<React.SetStateAction<any>>
  dr_account482d0: any,
  setdr_account482d0:React.Dispatch<React.SetStateAction<any>>
  dr_account482d0Props: any 
  setdr_account482d0Props: React.Dispatch<React.SetStateAction<any>>
  dr_name77e0c: any,
  setdr_name77e0c:React.Dispatch<React.SetStateAction<any>>
  dr_name77e0cProps: any 
  setdr_name77e0cProps: React.Dispatch<React.SetStateAction<any>>
  checkbox0002d: any,
  setcheckbox0002d:React.Dispatch<React.SetStateAction<any>>
  checkbox0002dProps: any 
  setcheckbox0002dProps: React.Dispatch<React.SetStateAction<any>>
  uuidc486a: any,
  setuuidc486a:React.Dispatch<React.SetStateAction<any>>
  uuidc486aProps: any 
  setuuidc486aProps: React.Dispatch<React.SetStateAction<any>>
  documentviewer4b522: any,
  setdocumentviewer4b522:React.Dispatch<React.SetStateAction<any>>
  documentviewer4b522Props: any 
  setdocumentviewer4b522Props: React.Dispatch<React.SetStateAction<any>>
  uuid362d3: any,
  setuuid362d3:React.Dispatch<React.SetStateAction<any>>
  uuid362d3Props: any 
  setuuid362d3Props: React.Dispatch<React.SetStateAction<any>>
  tran_id3d41f: any,
  settran_id3d41f:React.Dispatch<React.SetStateAction<any>>
  tran_id3d41fProps: any 
  settran_id3d41fProps: React.Dispatch<React.SetStateAction<any>>
  check_number81cb2: any,
  setcheck_number81cb2:React.Dispatch<React.SetStateAction<any>>
  check_number81cb2Props: any 
  setcheck_number81cb2Props: React.Dispatch<React.SetStateAction<any>>
  statuscc5a1: any,
  setstatuscc5a1:React.Dispatch<React.SetStateAction<any>>
  statuscc5a1Props: any 
  setstatuscc5a1Props: React.Dispatch<React.SetStateAction<any>>
  cmnts554b7: any,
  setcmnts554b7:React.Dispatch<React.SetStateAction<any>>
  cmnts554b7Props: any 
  setcmnts554b7Props: React.Dispatch<React.SetStateAction<any>>
  is_valid363b1: any,
  setis_valid363b1:React.Dispatch<React.SetStateAction<any>>
  is_valid363b1Props: any 
  setis_valid363b1Props: React.Dispatch<React.SetStateAction<any>>
  check_no00aea: any,
  setcheck_no00aea:React.Dispatch<React.SetStateAction<any>>
  check_no00aeaProps: any 
  setcheck_no00aeaProps: React.Dispatch<React.SetStateAction<any>>
  dr_sort_codef02d2: any,
  setdr_sort_codef02d2:React.Dispatch<React.SetStateAction<any>>
  dr_sort_codef02d2Props: any 
  setdr_sort_codef02d2Props: React.Dispatch<React.SetStateAction<any>>
  tran_code04441: any,
  settran_code04441:React.Dispatch<React.SetStateAction<any>>
  tran_code04441Props: any 
  settran_code04441Props: React.Dispatch<React.SetStateAction<any>>
  account_no4713b: any,
  setaccount_no4713b:React.Dispatch<React.SetStateAction<any>>
  account_no4713bProps: any 
  setaccount_no4713bProps: React.Dispatch<React.SetStateAction<any>>
  id9d96f: any,
  setid9d96f:React.Dispatch<React.SetStateAction<any>>
  id9d96fProps: any 
  setid9d96fProps: React.Dispatch<React.SetStateAction<any>>
  cr_account_number94997: any,
  setcr_account_number94997:React.Dispatch<React.SetStateAction<any>>
  cr_account_number94997Props: any 
  setcr_account_number94997Props: React.Dispatch<React.SetStateAction<any>>
  amount35017: any,
  setamount35017:React.Dispatch<React.SetStateAction<any>>
  amount35017Props: any 
  setamount35017Props: React.Dispatch<React.SetStateAction<any>>
  created_date305a4: any,
  setcreated_date305a4:React.Dispatch<React.SetStateAction<any>>
  created_date305a4Props: any 
  setcreated_date305a4Props: React.Dispatch<React.SetStateAction<any>>
  status170a2: any,
  setstatus170a2:React.Dispatch<React.SetStateAction<any>>
  status170a2Props: any 
  setstatus170a2Props: React.Dispatch<React.SetStateAction<any>>
  created_by8507a: any,
  setcreated_by8507a:React.Dispatch<React.SetStateAction<any>>
  created_by8507aProps: any 
  setcreated_by8507aProps: React.Dispatch<React.SetStateAction<any>>
  modified_by4ae13: any,
  setmodified_by4ae13:React.Dispatch<React.SetStateAction<any>>
  modified_by4ae13Props: any 
  setmodified_by4ae13Props: React.Dispatch<React.SetStateAction<any>>
  textarea8373f: any,
  settextarea8373f:React.Dispatch<React.SetStateAction<any>>
  textarea8373fProps: any 
  settextarea8373fProps: React.Dispatch<React.SetStateAction<any>>
  comment_cancel47b4b: any,
  setcomment_cancel47b4b:React.Dispatch<React.SetStateAction<any>>
  comment_cancel47b4bProps: any 
  setcomment_cancel47b4bProps: React.Dispatch<React.SetStateAction<any>>
  send_to_maker_save0372f: any,
  setsend_to_maker_save0372f:React.Dispatch<React.SetStateAction<any>>
  send_to_maker_save0372fProps: any 
  setsend_to_maker_save0372fProps: React.Dispatch<React.SetStateAction<any>>
  customwidget8d825: any,
  setcustomwidget8d825:React.Dispatch<React.SetStateAction<any>>
  customwidget8d825Props: any 
  setcustomwidget8d825Props: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  transactionproduct_v1: any 
  settransactionproduct_v1: React.Dispatch<React.SetStateAction<any>>
  transactionproduct_v1Props: any 
  settransactionproduct_v1Props: React.Dispatch<React.SetStateAction<any>>
  transactionsearch_v1: any 
  settransactionsearch_v1: React.Dispatch<React.SetStateAction<any>>
  transactionsearch_v1Props: any 
  settransactionsearch_v1Props: React.Dispatch<React.SetStateAction<any>>
  scaninformation_v1: any 
  setscaninformation_v1: React.Dispatch<React.SetStateAction<any>>
  scaninformation_v1Props: any 
  setscaninformation_v1Props: React.Dispatch<React.SetStateAction<any>>
  batchscreenprocess_v1: any 
  setbatchscreenprocess_v1: React.Dispatch<React.SetStateAction<any>>
  batchscreenprocess_v1Props: any 
  setbatchscreenprocess_v1Props: React.Dispatch<React.SetStateAction<any>>
  corporateaccountnumberdetailpop_v1: any 
  setcorporateaccountnumberdetailpop_v1: React.Dispatch<React.SetStateAction<any>>
  corporateaccountnumberdetailpop_v1Props: any 
  setcorporateaccountnumberdetailpop_v1Props: React.Dispatch<React.SetStateAction<any>>
  transactionrepairscreen_v1: any 
  settransactionrepairscreen_v1: React.Dispatch<React.SetStateAction<any>>
  transactionrepairscreen_v1Props: any 
  settransactionrepairscreen_v1Props: React.Dispatch<React.SetStateAction<any>>
  transactionmanagement_v1: any 
  settransactionmanagement_v1: React.Dispatch<React.SetStateAction<any>>
  transactionmanagement_v1Props: any 
  settransactionmanagement_v1Props: React.Dispatch<React.SetStateAction<any>>
  commentscreen_v1: any 
  setcommentscreen_v1: React.Dispatch<React.SetStateAction<any>>
  commentscreen_v1Props: any 
  setcommentscreen_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_combocurrencysearch_v1Props: any 
  setdfd_combocurrencysearch_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_transaction_v1Props: any 
  setdfd_transaction_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_beneficiarylistquery_v1Props: any 
  setdfd_beneficiarylistquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_transaction_transactionproduct_v1Props: any 
  setdfd_transaction_transactionproduct_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_trancodecombo_v1Props: any 
  setdfd_trancodecombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_sourcebatchtran_v1Props: any 
  setdfd_sourcebatchtran_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_chequescanquery_v1Props: any 
  setdfd_chequescanquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_currencycombo_v1Props: any 
  setdfd_currencycombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_commentlist_v1Props: any 
  setdfd_commentlist_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_chequebindquery_v1Props: any 
  setdfd_chequebindquery_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_transactionproductstatuscount_v1Props: any 
  setdfd_transactionproductstatuscount_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_journey_v1Props: any 
  setdfd_journey_v1Props: React.Dispatch<React.SetStateAction<any>>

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
        const [tran_main_group1dc7f, settran_main_group1dc7f ] = React.useState<any>({}) 
    const [tran_main_group1dc7fProps, settran_main_group1dc7fProps ] = React.useState<any>({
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
        const [tran_tab_group08b64, settran_tab_group08b64 ] = React.useState<any>({}) 
    const [tran_tab_group08b64Props, settran_tab_group08b64Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "outbound_or_inbound",
            "search",
            "refresh",
            "download",
            "new_payment",
      ]
      }) 
        const [view_all_tab4a963, setview_all_tab4a963 ] = React.useState<any>({}) 
    const [view_all_tab4a963Props, setview_all_tab4a963Props ] = React.useState<any>({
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
    
    const [view_all_tablec9e87, setview_all_tablec9e87 ] = React.useState<any>([]) 
    const [view_all_tablec9e87Props, setview_all_tablec9e87Props ] = React.useState<any>({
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
        const [view_all_journey_group67ce4, setview_all_journey_group67ce4 ] = React.useState<any>({}) 
    const [view_all_journey_group67ce4Props, setview_all_journey_group67ce4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "view_all_journey",
      ]
      }) 
        const [failure_queue_tab69f01, setfailure_queue_tab69f01 ] = React.useState<any>({}) 
    const [failure_queue_tab69f01Props, setfailure_queue_tab69f01Props ] = React.useState<any>({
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
    
    const [failure_queue_tablea476f, setfailure_queue_tablea476f ] = React.useState<any>([]) 
    const [failure_queue_tablea476fProps, setfailure_queue_tablea476fProps ] = React.useState<any>({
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
        const [failure_queue_journey_group36aba, setfailure_queue_journey_group36aba ] = React.useState<any>({}) 
    const [failure_queue_journey_group36abaProps, setfailure_queue_journey_group36abaProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failure_queue_journey",
      ]
      }) 
        const [success_queue_tabef582, setsuccess_queue_tabef582 ] = React.useState<any>({}) 
    const [success_queue_tabef582Props, setsuccess_queue_tabef582Props ] = React.useState<any>({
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
    
    const [success_queue_table63aae, setsuccess_queue_table63aae ] = React.useState<any>([]) 
    const [success_queue_table63aaeProps, setsuccess_queue_table63aaeProps ] = React.useState<any>({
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
        const [success_queue_journey_group755eb, setsuccess_queue_journey_group755eb ] = React.useState<any>({}) 
    const [success_queue_journey_group755ebProps, setsuccess_queue_journey_group755ebProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "success_queue_journey",
      ]
      }) 
        const [return_queue_tab5611e, setreturn_queue_tab5611e ] = React.useState<any>({}) 
    const [return_queue_tab5611eProps, setreturn_queue_tab5611eProps ] = React.useState<any>({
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
    
    const [return_queue_table267f0, setreturn_queue_table267f0 ] = React.useState<any>([]) 
    const [return_queue_table267f0Props, setreturn_queue_table267f0Props ] = React.useState<any>({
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
        const [return_queue_journey_group92c55, setreturn_queue_journey_group92c55 ] = React.useState<any>({}) 
    const [return_queue_journey_group92c55Props, setreturn_queue_journey_group92c55Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "return_queue_journey",
      ]
      }) 
        const [operational_pending_tab67331, setoperational_pending_tab67331 ] = React.useState<any>({}) 
    const [operational_pending_tab67331Props, setoperational_pending_tab67331Props ] = React.useState<any>({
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
        const [tran_tablebf33f, settran_tablebf33f ] = React.useState<any>({}) 
    const [tran_tablebf33fProps, settran_tablebf33fProps ] = React.useState<any>({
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
    
    const [vgph_source_main4eeb1, setvgph_source_main4eeb1 ] = React.useState<any>([]) 
    const [vgph_source_main4eeb1Props, setvgph_source_main4eeb1Props ] = React.useState<any>({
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
        const [operational_pending_journey_group63667, setoperational_pending_journey_group63667 ] = React.useState<any>({}) 
    const [operational_pending_journey_group63667Props, setoperational_pending_journey_group63667Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "vgphstm_uuid",
      ]
      }) 
        const [prepare_btn_groupc141e, setprepare_btn_groupc141e ] = React.useState<any>({}) 
    const [prepare_btn_groupc141eProps, setprepare_btn_groupc141eProps ] = React.useState<any>({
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
        const [dynamicactionseb6b1, setdynamicactionseb6b1 ] = React.useState<any>({}) 
    const [dynamicactionseb6b1Props, setdynamicactionseb6b1Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "repair_button",
            "verify_button",
            "prepare_button",
            "hold_all_button",
      ]
      }) 
    
    const [operational_pending_table0a253, setoperational_pending_table0a253 ] = React.useState<any>([]) 
    const [operational_pending_table0a253Props, setoperational_pending_table0a253Props ] = React.useState<any>({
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
        const [technical_pending_tab0b23f, settechnical_pending_tab0b23f ] = React.useState<any>({}) 
    const [technical_pending_tab0b23fProps, settechnical_pending_tab0b23fProps ] = React.useState<any>({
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
    
    const [technical_pending_table84f30, settechnical_pending_table84f30 ] = React.useState<any>([]) 
    const [technical_pending_table84f30Props, settechnical_pending_table84f30Props ] = React.useState<any>({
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
        const [technical_pending_journey_groupe4f03, settechnical_pending_journey_groupe4f03 ] = React.useState<any>({}) 
    const [technical_pending_journey_groupe4f03Props, settechnical_pending_journey_groupe4f03Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "technical_pending_journey",
      ]
      }) 
        const [notification_pending_tabac197, setnotification_pending_tabac197 ] = React.useState<any>({}) 
    const [notification_pending_tabac197Props, setnotification_pending_tabac197Props ] = React.useState<any>({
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
    
    const [notification_pending_tablebf98e, setnotification_pending_tablebf98e ] = React.useState<any>([]) 
    const [notification_pending_tablebf98eProps, setnotification_pending_tablebf98eProps ] = React.useState<any>({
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
        const [notification_pending_journey_group85aa9, setnotification_pending_journey_group85aa9 ] = React.useState<any>({}) 
    const [notification_pending_journey_group85aa9Props, setnotification_pending_journey_group85aa9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "notification_pending_journey",
      ]
      }) 
        const [main_group2004e, setmain_group2004e ] = React.useState<any>({}) 
    const [main_group2004eProps, setmain_group2004eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "top_divider",
            "trs_created_date",
            "dr_account",
            "dr_name",
            "cr_account",
            "payment_currency",
            "payment_currency",
            "dr_amount",
            "uuid",
            "status",
            "bottom_divider",
            "search",
            "clear",
      ]
      }) 
        const [retrieval_req_admi006_maingroupb3001, setretrieval_req_admi006_maingroupb3001 ] = React.useState<any>({}) 
    const [retrieval_req_admi006_maingroupb3001Props, setretrieval_req_admi006_maingroupb3001Props ] = React.useState<any>({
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
        const [retrievalrequestsubgroup93f48, setretrievalrequestsubgroup93f48 ] = React.useState<any>({}) 
    const [retrievalrequestsubgroup93f48Props, setretrievalrequestsubgroup93f48Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "currency",
            "currency",
            "control_amount_vale",
      ]
      }) 
        const [dynamicactions3e91b, setdynamicactions3e91b ] = React.useState<any>({}) 
    const [dynamicactions3e91bProps, setdynamicactions3e91bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "ok",
            "cancel",
      ]
      }) 
        const [groupb130a, setgroupb130a ] = React.useState<any>({}) 
    const [groupb130aProps, setgroupb130aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "source_name",
            "trs_sub_org_code",
            "trs_created_by",
            "business_date",
      ]
      }) 
        const [header_group6dfa8, setheader_group6dfa8 ] = React.useState<any>({}) 
    const [header_group6dfa8Props, setheader_group6dfa8Props ] = React.useState<any>({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
      ]
      }) 
        const [transaction_tab_group0425e, settransaction_tab_group0425e ] = React.useState<any>({}) 
    const [transaction_tab_group0425eProps, settransaction_tab_group0425eProps ] = React.useState<any>({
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
        const [dynamic_button_group6b08b, setdynamic_button_group6b08b ] = React.useState<any>({}) 
    const [dynamic_button_group6b08bProps, setdynamic_button_group6b08bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "scan",
            "save",
            "back",
      ]
      }) 
        const [cheque_infof6f5d, setcheque_infof6f5d ] = React.useState<any>({}) 
    const [cheque_infof6f5dProps, setcheque_infof6f5dProps ] = React.useState<any>({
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
        const [cheque_info_grp7d02f, setcheque_info_grp7d02f ] = React.useState<any>({}) 
    const [cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "dr_amount",
            "acc_no_details",
            "checkno",
            "routingno",
            "checkdigit",
            "tran_code",
            "tran_code",
            "accountno",
            "dr_name",
            "clr_house_type_combobox",
            "customwidget",
            "endorse",
      ]
      }) 
        const [check_scan_group32fc0, setcheck_scan_group32fc0 ] = React.useState<any>({}) 
    const [check_scan_group32fc0Props, setcheck_scan_group32fc0Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pre_btn",
            "next_btn",
            "documentviewer",
      ]
      }) 
        const [details_groupbe5be, setdetails_groupbe5be ] = React.useState<any>({}) 
    const [details_groupbe5beProps, setdetails_groupbe5beProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "details_text",
      ]
      }) 
        const [details_info325a6, setdetails_info325a6 ] = React.useState<any>({}) 
    const [details_info325a6Props, setdetails_info325a6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "control_amount_text",
            "total_amount_text",
            "currecy_text",
            "chequ_numer_text",
            "settlement_date",
            "dr_account",
            "dr_bank_code",
            "dr_name",
      ]
      }) 
        const [cheque_info_groupf9709, setcheque_info_groupf9709 ] = React.useState<any>({}) 
    const [cheque_info_groupf9709Props, setcheque_info_groupf9709Props ] = React.useState<any>({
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
        const [cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3 ] = React.useState<any>({}) 
    const [cheque_info_tab_groupe95c3Props, setcheque_info_tab_groupe95c3Props ] = React.useState<any>({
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
        const [failuers_tab_headerc581d, setfailuers_tab_headerc581d ] = React.useState<any>({}) 
    const [failuers_tab_headerc581dProps, setfailuers_tab_headerc581dProps ] = React.useState<any>({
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
    
    const [failuers_tableeb197, setfailuers_tableeb197 ] = React.useState<any>([]) 
    const [failuers_tableeb197Props, setfailuers_tableeb197Props ] = React.useState<any>({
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
        const [vaildation_list64677, setvaildation_list64677 ] = React.useState<any>({}) 
    const [vaildation_list64677Props, setvaildation_list64677Props ] = React.useState<any>({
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
    
    const [vaildation_table6a149, setvaildation_table6a149 ] = React.useState<any>([]) 
    const [vaildation_table6a149Props, setvaildation_table6a149Props ] = React.useState<any>({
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
        const [comment_ist501b2, setcomment_ist501b2 ] = React.useState<any>({}) 
    const [comment_ist501b2Props, setcomment_ist501b2Props ] = React.useState<any>({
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
    
    const [comment_table9febb, setcomment_table9febb ] = React.useState<any>([]) 
    const [comment_table9febbProps, setcomment_table9febbProps ] = React.useState<any>({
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
        const [tran_info0d144, settran_info0d144 ] = React.useState<any>({}) 
    const [tran_info0d144Props, settran_info0d144Props ] = React.useState<any>({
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
        const [tran_info_group8208b, settran_info_group8208b ] = React.useState<any>({}) 
    const [tran_info_group8208bProps, settran_info_group8208bProps ] = React.useState<any>({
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
    
    const [tran_info_tablefb8c4, settran_info_tablefb8c4 ] = React.useState<any>([]) 
    const [tran_info_tablefb8c4Props, settran_info_tablefb8c4Props ] = React.useState<any>({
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
        const [rejected_info2a86d, setrejected_info2a86d ] = React.useState<any>({}) 
    const [rejected_info2a86dProps, setrejected_info2a86dProps ] = React.useState<any>({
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
        const [reject_info31645, setreject_info31645 ] = React.useState<any>({}) 
    const [reject_info31645Props, setreject_info31645Props ] = React.useState<any>({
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
    
    const [rejected_info_listbfa34, setrejected_info_listbfa34 ] = React.useState<any>([]) 
    const [rejected_info_listbfa34Props, setrejected_info_listbfa34Props ] = React.useState<any>({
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
        const [beneficiary_list_group01b7b, setbeneficiary_list_group01b7b ] = React.useState<any>({}) 
    const [beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "benificiary_text",
            "cr_name",
            "search",
            "ben_divider",
            "confirm_divider",
            "cancel_button",
            "confirm_button",
      ]
      }) 
        const [ben_list_groupeba87, setben_list_groupeba87 ] = React.useState<any>({}) 
    const [ben_list_groupeba87Props, setben_list_groupeba87Props ] = React.useState<any>({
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
        const [benc_group01484, setbenc_group01484 ] = React.useState<any>({}) 
    const [benc_group01484Props, setbenc_group01484Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "icon",
            "cr_name",
            "cr_account",
      ]
      }) 
        const [group56f6c, setgroup56f6c ] = React.useState<any>({}) 
    const [group56f6cProps, setgroup56f6cProps ] = React.useState<any>({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
            "trs_sub_org_code",
            "source_name",
            "trs_created_by",
            "business_date",
      ]
      }) 
        const [transaction_tab_group281e7, settransaction_tab_group281e7 ] = React.useState<any>({}) 
    const [transaction_tab_group281e7Props, settransaction_tab_group281e7Props ] = React.useState<any>({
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
        const [dynamic_button_group08eab, setdynamic_button_group08eab ] = React.useState<any>({}) 
    const [dynamic_button_group08eabProps, setdynamic_button_group08eabProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "back",
            "save",
            "signature",
            "digitalstamp",
      ]
      }) 
        const [cheque_infoa32be, setcheque_infoa32be ] = React.useState<any>({}) 
    const [cheque_infoa32beProps, setcheque_infoa32beProps ] = React.useState<any>({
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
        const [cheque_info_grp6197e, setcheque_info_grp6197e ] = React.useState<any>({}) 
    const [cheque_info_grp6197eProps, setcheque_info_grp6197eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "dr_amount",
            "acc_no_details",
            "checkno",
            "dr_bank_code",
            "checkdigit",
            "tran_code",
            "tran_code",
            "tran_code",
            "dr_account",
            "dr_name",
            "checkbox",
            "signature_screen",
            "uuid",
      ]
      }) 
        const [check_scan_groupfd764, setcheck_scan_groupfd764 ] = React.useState<any>({}) 
    const [check_scan_groupfd764Props, setcheck_scan_groupfd764Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "arrayurl",
      ]
      }) 
        const [cheque_info_group81049, setcheque_info_group81049 ] = React.useState<any>({}) 
    const [cheque_info_group81049Props, setcheque_info_group81049Props ] = React.useState<any>({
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
        const [cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b ] = React.useState<any>({}) 
    const [cheque_info_tab_group0db8bProps, setcheque_info_tab_group0db8bProps ] = React.useState<any>({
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
        const [tran_ist1bee3, settran_ist1bee3 ] = React.useState<any>({}) 
    const [tran_ist1bee3Props, settran_ist1bee3Props ] = React.useState<any>({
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
    
    const [tran_table31382, settran_table31382 ] = React.useState<any>([]) 
    const [tran_table31382Props, settran_table31382Props ] = React.useState<any>({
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
        const [comment_list0c406, setcomment_list0c406 ] = React.useState<any>({}) 
    const [comment_list0c406Props, setcomment_list0c406Props ] = React.useState<any>({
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
    
    const [comment_table44dab, setcomment_table44dab ] = React.useState<any>([]) 
    const [comment_table44dabProps, setcomment_table44dabProps ] = React.useState<any>({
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
        const [validation_list36586, setvalidation_list36586 ] = React.useState<any>({}) 
    const [validation_list36586Props, setvalidation_list36586Props ] = React.useState<any>({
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
    
    const [validation_tablea1518, setvalidation_tablea1518 ] = React.useState<any>([]) 
    const [validation_tablea1518Props, setvalidation_tablea1518Props ] = React.useState<any>({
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
        const [tran_infoc1a60, settran_infoc1a60 ] = React.useState<any>({}) 
    const [tran_infoc1a60Props, settran_infoc1a60Props ] = React.useState<any>({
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
        const [tran_info_group1842f, settran_info_group1842f ] = React.useState<any>({}) 
    const [tran_info_group1842fProps, settran_info_group1842fProps ] = React.useState<any>({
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
    
    const [tran_info_table1bad5, settran_info_table1bad5 ] = React.useState<any>([]) 
    const [tran_info_table1bad5Props, settran_info_table1bad5Props ] = React.useState<any>({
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
        const [comment_info3a34a, setcomment_info3a34a ] = React.useState<any>({}) 
    const [comment_info3a34aProps, setcomment_info3a34aProps ] = React.useState<any>({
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
        const [cmt_info_group83d20, setcmt_info_group83d20 ] = React.useState<any>({}) 
    const [cmt_info_group83d20Props, setcmt_info_group83d20Props ] = React.useState<any>({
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
    
    const [cmt_info_table23e1f, setcmt_info_table23e1f ] = React.useState<any>([]) 
    const [cmt_info_table23e1fProps, setcmt_info_table23e1fProps ] = React.useState<any>({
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
        const [rejected_info005b2, setrejected_info005b2 ] = React.useState<any>({}) 
    const [rejected_info005b2Props, setrejected_info005b2Props ] = React.useState<any>({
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
        const [reject_info89772, setreject_info89772 ] = React.useState<any>({}) 
    const [reject_info89772Props, setreject_info89772Props ] = React.useState<any>({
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
    
    const [rejected_info_list54c06, setrejected_info_list54c06 ] = React.useState<any>([]) 
    const [rejected_info_list54c06Props, setrejected_info_list54c06Props ] = React.useState<any>({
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
        const [group0a16c, setgroup0a16c ] = React.useState<any>({}) 
    const [group0a16cProps, setgroup0a16cProps ] = React.useState<any>({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
            "source_name",
            "trs_sub_org_code",
            "trs_created_by",
            "business_date",
      ]
      }) 
        const [transaction_tab_group55713, settransaction_tab_group55713 ] = React.useState<any>({}) 
    const [transaction_tab_group55713Props, settransaction_tab_group55713Props ] = React.useState<any>({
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
        const [dynamic_button_group023b8, setdynamic_button_group023b8 ] = React.useState<any>({}) 
    const [dynamic_button_group023b8Props, setdynamic_button_group023b8Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approve",
            "reject",
            "send_to_maker",
            "hold_brn",
            "cancel",
      ]
      }) 
        const [cheque_infof37da, setcheque_infof37da ] = React.useState<any>({}) 
    const [cheque_infof37daProps, setcheque_infof37daProps ] = React.useState<any>({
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
        const [cheque_info_grpaf3b6, setcheque_info_grpaf3b6 ] = React.useState<any>({}) 
    const [cheque_info_grpaf3b6Props, setcheque_info_grpaf3b6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "cr_amount",
            "acc_no_details",
            "check_no",
            "dr_bank_code",
            "check_digit",
            "tran_code",
            "tran_code",
            "tran_code",
            "dr_account",
            "dr_name",
            "checkbox",
            "uuid",
      ]
      }) 
        const [check_scan_groupb3bc5, setcheck_scan_groupb3bc5 ] = React.useState<any>({}) 
    const [check_scan_groupb3bc5Props, setcheck_scan_groupb3bc5Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "arrayurl",
      ]
      }) 
        const [cheque_info_group6a981, setcheque_info_group6a981 ] = React.useState<any>({}) 
    const [cheque_info_group6a981Props, setcheque_info_group6a981Props ] = React.useState<any>({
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
        const [cheque_info_tab_groupb732b, setcheque_info_tab_groupb732b ] = React.useState<any>({}) 
    const [cheque_info_tab_groupb732bProps, setcheque_info_tab_groupb732bProps ] = React.useState<any>({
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
        const [tran_tabdce41, settran_tabdce41 ] = React.useState<any>({}) 
    const [tran_tabdce41Props, settran_tabdce41Props ] = React.useState<any>({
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
    
    const [tran_table1e1a3, settran_table1e1a3 ] = React.useState<any>([]) 
    const [tran_table1e1a3Props, settran_table1e1a3Props ] = React.useState<any>({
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
        const [comment_ist49399, setcomment_ist49399 ] = React.useState<any>({}) 
    const [comment_ist49399Props, setcomment_ist49399Props ] = React.useState<any>({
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
    
    const [vaildation_table15c4a, setvaildation_table15c4a ] = React.useState<any>([]) 
    const [vaildation_table15c4aProps, setvaildation_table15c4aProps ] = React.useState<any>({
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
        const [tran_infobe732, settran_infobe732 ] = React.useState<any>({}) 
    const [tran_infobe732Props, settran_infobe732Props ] = React.useState<any>({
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
        const [tran_info_groupf89c3, settran_info_groupf89c3 ] = React.useState<any>({}) 
    const [tran_info_groupf89c3Props, settran_info_groupf89c3Props ] = React.useState<any>({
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
    
    const [tran_info_tablea99c0, settran_info_tablea99c0 ] = React.useState<any>([]) 
    const [tran_info_tablea99c0Props, settran_info_tablea99c0Props ] = React.useState<any>({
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
        const [rejected_infode532, setrejected_infode532 ] = React.useState<any>({}) 
    const [rejected_infode532Props, setrejected_infode532Props ] = React.useState<any>({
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
        const [reject_infoefea4, setreject_infoefea4 ] = React.useState<any>({}) 
    const [reject_infoefea4Props, setreject_infoefea4Props ] = React.useState<any>({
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
    
    const [rejected_info_list2143b, setrejected_info_list2143b ] = React.useState<any>([]) 
    const [rejected_info_list2143bProps, setrejected_info_list2143bProps ] = React.useState<any>({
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
        const [comment_groupdc9af, setcomment_groupdc9af ] = React.useState<any>({}) 
    const [comment_groupdc9afProps, setcomment_groupdc9afProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "textarea",
            "customwidget",
      ]
      }) 
        const [dynamicactionsaac7b, setdynamicactionsaac7b ] = React.useState<any>({}) 
    const [dynamicactionsaac7bProps, setdynamicactionsaac7bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "comment_cancel",
            "send_to_maker_save",
      ]
      }) 
   const [outbound_or_inbound5e076,setoutbound_or_inbound5e076] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [outbound_or_inbound5e076Props,setoutbound_or_inbound5e076Props] = React.useState<any>({}) 
   const [search14cf0,setsearch14cf0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [search14cf0Props,setsearch14cf0Props] = React.useState<any>({}) 
   const [refresh313d0,setrefresh313d0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [refresh313d0Props,setrefresh313d0Props] = React.useState<any>({}) 
   const [downloadcb505,setdownloadcb505] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [downloadcb505Props,setdownloadcb505Props] = React.useState<any>({}) 
   const [new_payment7f5db,setnew_payment7f5db] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [new_payment7f5dbProps,setnew_payment7f5dbProps] = React.useState<any>({}) 
   const [value_date_view_all3cde3,setvalue_date_view_all3cde3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_view_all3cde3Props,setvalue_date_view_all3cde3Props] = React.useState<any>({}) 
   const [dr_account_view_all54da6,setdr_account_view_all54da6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_view_all54da6Props,setdr_account_view_all54da6Props] = React.useState<any>({}) 
   const [dr_name_view_all4fb9e,setdr_name_view_all4fb9e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_view_all4fb9eProps,setdr_name_view_all4fb9eProps] = React.useState<any>({}) 
   const [dr_currency_view_all25d70,setdr_currency_view_all25d70] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_view_all25d70Props,setdr_currency_view_all25d70Props] = React.useState<any>({}) 
   const [dr_amount_view_all88d6b,setdr_amount_view_all88d6b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_view_all88d6bProps,setdr_amount_view_all88d6bProps] = React.useState<any>({}) 
   const [cr_account_view_all19d14,setcr_account_view_all19d14] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_view_all19d14Props,setcr_account_view_all19d14Props] = React.useState<any>({}) 
   const [cr_name_view_all4c6e6,setcr_name_view_all4c6e6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_view_all4c6e6Props,setcr_name_view_all4c6e6Props] = React.useState<any>({}) 
   const [cr_currency_view_allf383c,setcr_currency_view_allf383c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_view_allf383cProps,setcr_currency_view_allf383cProps] = React.useState<any>({}) 
   const [cr_amount_view_allf1723,setcr_amount_view_allf1723] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_view_allf1723Props,setcr_amount_view_allf1723Props] = React.useState<any>({}) 
   const [uuid_view_allc0a46,setuuid_view_allc0a46] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_view_allc0a46Props,setuuid_view_allc0a46Props] = React.useState<any>({}) 
   const [channel_name_view_all33724,setchannel_name_view_all33724] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_view_all33724Props,setchannel_name_view_all33724Props] = React.useState<any>({}) 
   const [remittance_info_view_all82afd,setremittance_info_view_all82afd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_view_all82afdProps,setremittance_info_view_all82afdProps] = React.useState<any>({}) 
   const [status_view_all47e6b,setstatus_view_all47e6b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_view_all47e6bProps,setstatus_view_all47e6bProps] = React.useState<any>({}) 
   const [product_code_view_allb0df6,setproduct_code_view_allb0df6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_view_allb0df6Props,setproduct_code_view_allb0df6Props] = React.useState<any>({}) 
   const [view_all_journeyd3ae9,setview_all_journeyd3ae9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_all_journeyd3ae9Props,setview_all_journeyd3ae9Props] = React.useState<any>({}) 
   const [value_date_failure_queue97022,setvalue_date_failure_queue97022] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_failure_queue97022Props,setvalue_date_failure_queue97022Props] = React.useState<any>({}) 
   const [dr_account_failure_queuef9d2d,setdr_account_failure_queuef9d2d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_failure_queuef9d2dProps,setdr_account_failure_queuef9d2dProps] = React.useState<any>({}) 
   const [dr_name_failure_queue0af07,setdr_name_failure_queue0af07] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_failure_queue0af07Props,setdr_name_failure_queue0af07Props] = React.useState<any>({}) 
   const [dr_currency_failure_queue1f621,setdr_currency_failure_queue1f621] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_failure_queue1f621Props,setdr_currency_failure_queue1f621Props] = React.useState<any>({}) 
   const [dr_amount_failure_queue95d4e,setdr_amount_failure_queue95d4e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_failure_queue95d4eProps,setdr_amount_failure_queue95d4eProps] = React.useState<any>({}) 
   const [cr_account_failure_queuea7246,setcr_account_failure_queuea7246] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_failure_queuea7246Props,setcr_account_failure_queuea7246Props] = React.useState<any>({}) 
   const [cr_name_failure_queued2c9d,setcr_name_failure_queued2c9d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_failure_queued2c9dProps,setcr_name_failure_queued2c9dProps] = React.useState<any>({}) 
   const [cr_currency_failure_queue2bbd0,setcr_currency_failure_queue2bbd0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_failure_queue2bbd0Props,setcr_currency_failure_queue2bbd0Props] = React.useState<any>({}) 
   const [cr_amount_failure_queue57c4d,setcr_amount_failure_queue57c4d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_failure_queue57c4dProps,setcr_amount_failure_queue57c4dProps] = React.useState<any>({}) 
   const [uuid_failure_queue03c86,setuuid_failure_queue03c86] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_failure_queue03c86Props,setuuid_failure_queue03c86Props] = React.useState<any>({}) 
   const [product_code_failure_queue12297,setproduct_code_failure_queue12297] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_failure_queue12297Props,setproduct_code_failure_queue12297Props] = React.useState<any>({}) 
   const [channel_name_failure_queue42953,setchannel_name_failure_queue42953] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_failure_queue42953Props,setchannel_name_failure_queue42953Props] = React.useState<any>({}) 
   const [remittance_info_failure_queue09d7a,setremittance_info_failure_queue09d7a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_failure_queue09d7aProps,setremittance_info_failure_queue09d7aProps] = React.useState<any>({}) 
   const [status_failure_queue0aef8,setstatus_failure_queue0aef8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_failure_queue0aef8Props,setstatus_failure_queue0aef8Props] = React.useState<any>({}) 
   const [failure_queue_journeyc8638,setfailure_queue_journeyc8638] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [failure_queue_journeyc8638Props,setfailure_queue_journeyc8638Props] = React.useState<any>({}) 
   const [value_date_success_queue7b672,setvalue_date_success_queue7b672] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_success_queue7b672Props,setvalue_date_success_queue7b672Props] = React.useState<any>({}) 
   const [dr_account_operational_pending10a49,setdr_account_operational_pending10a49] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_operational_pending10a49Props,setdr_account_operational_pending10a49Props] = React.useState<any>({}) 
   const [dr_name_success_queue867c6,setdr_name_success_queue867c6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_success_queue867c6Props,setdr_name_success_queue867c6Props] = React.useState<any>({}) 
   const [dr_currency_success_queuebed59,setdr_currency_success_queuebed59] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_success_queuebed59Props,setdr_currency_success_queuebed59Props] = React.useState<any>({}) 
   const [dr_amount_success_queueda254,setdr_amount_success_queueda254] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_success_queueda254Props,setdr_amount_success_queueda254Props] = React.useState<any>({}) 
   const [cr_account_success_queue60480,setcr_account_success_queue60480] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_success_queue60480Props,setcr_account_success_queue60480Props] = React.useState<any>({}) 
   const [cr_name_success_queueaaeca,setcr_name_success_queueaaeca] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_success_queueaaecaProps,setcr_name_success_queueaaecaProps] = React.useState<any>({}) 
   const [cr_currency_success_queuef8e88,setcr_currency_success_queuef8e88] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_success_queuef8e88Props,setcr_currency_success_queuef8e88Props] = React.useState<any>({}) 
   const [cr_amount_success_queueb80d4,setcr_amount_success_queueb80d4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_success_queueb80d4Props,setcr_amount_success_queueb80d4Props] = React.useState<any>({}) 
   const [uuid_success_queuec805b,setuuid_success_queuec805b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_success_queuec805bProps,setuuid_success_queuec805bProps] = React.useState<any>({}) 
   const [product_code_success_queue7c209,setproduct_code_success_queue7c209] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_success_queue7c209Props,setproduct_code_success_queue7c209Props] = React.useState<any>({}) 
   const [channel_name_success_queueeddaf,setchannel_name_success_queueeddaf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_success_queueeddafProps,setchannel_name_success_queueeddafProps] = React.useState<any>({}) 
   const [remittance_info_success_queue2f950,setremittance_info_success_queue2f950] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_success_queue2f950Props,setremittance_info_success_queue2f950Props] = React.useState<any>({}) 
   const [status_success_queue019a2,setstatus_success_queue019a2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_success_queue019a2Props,setstatus_success_queue019a2Props] = React.useState<any>({}) 
   const [success_queue_journey68ac9,setsuccess_queue_journey68ac9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [success_queue_journey68ac9Props,setsuccess_queue_journey68ac9Props] = React.useState<any>({}) 
   const [value_date_return_queued2ef4,setvalue_date_return_queued2ef4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_return_queued2ef4Props,setvalue_date_return_queued2ef4Props] = React.useState<any>({}) 
   const [dr_account_return_queue49935,setdr_account_return_queue49935] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_return_queue49935Props,setdr_account_return_queue49935Props] = React.useState<any>({}) 
   const [dr_name_return_queue9bc38,setdr_name_return_queue9bc38] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_return_queue9bc38Props,setdr_name_return_queue9bc38Props] = React.useState<any>({}) 
   const [dr_currency_return_queue13566,setdr_currency_return_queue13566] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_return_queue13566Props,setdr_currency_return_queue13566Props] = React.useState<any>({}) 
   const [dr_amount_return_queue2f324,setdr_amount_return_queue2f324] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_return_queue2f324Props,setdr_amount_return_queue2f324Props] = React.useState<any>({}) 
   const [cr_account_return_queue21a57,setcr_account_return_queue21a57] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_return_queue21a57Props,setcr_account_return_queue21a57Props] = React.useState<any>({}) 
   const [cr_name_return_queuec8b2c,setcr_name_return_queuec8b2c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_return_queuec8b2cProps,setcr_name_return_queuec8b2cProps] = React.useState<any>({}) 
   const [cr_currency_return_queue238cd,setcr_currency_return_queue238cd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_return_queue238cdProps,setcr_currency_return_queue238cdProps] = React.useState<any>({}) 
   const [cr_amount_return_queue13fec,setcr_amount_return_queue13fec] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_return_queue13fecProps,setcr_amount_return_queue13fecProps] = React.useState<any>({}) 
   const [uuid_return_queue958c9,setuuid_return_queue958c9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_return_queue958c9Props,setuuid_return_queue958c9Props] = React.useState<any>({}) 
   const [product_code_return_queuee5e11,setproduct_code_return_queuee5e11] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_return_queuee5e11Props,setproduct_code_return_queuee5e11Props] = React.useState<any>({}) 
   const [channel_name_return_queuebdabb,setchannel_name_return_queuebdabb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_return_queuebdabbProps,setchannel_name_return_queuebdabbProps] = React.useState<any>({}) 
   const [remittance_info_return_queuef37f7,setremittance_info_return_queuef37f7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_return_queuef37f7Props,setremittance_info_return_queuef37f7Props] = React.useState<any>({}) 
   const [status_return_queue95903,setstatus_return_queue95903] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_return_queue95903Props,setstatus_return_queue95903Props] = React.useState<any>({}) 
   const [return_queue_journeycc9d3,setreturn_queue_journeycc9d3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [return_queue_journeycc9d3Props,setreturn_queue_journeycc9d3Props] = React.useState<any>({}) 
   const [batch_name4ab83,setbatch_name4ab83] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [batch_name4ab83Props,setbatch_name4ab83Props] = React.useState<any>({}) 
   const [uuid11477,setuuid11477] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid11477Props,setuuid11477Props] = React.useState<any>({}) 
   const [trs_status26fe6,settrs_status26fe6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_status26fe6Props,settrs_status26fe6Props] = React.useState<any>({}) 
   const [count59dc8,setcount59dc8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [count59dc8Props,setcount59dc8Props] = React.useState<any>({}) 
   const [validate1f480,setvalidate1f480] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [validate1f480Props,setvalidate1f480Props] = React.useState<any>({}) 
   const [operational_pending_journey1a1a5,setoperational_pending_journey1a1a5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [operational_pending_journey1a1a5Props,setoperational_pending_journey1a1a5Props] = React.useState<any>({}) 
   const [repair_button2845b,setrepair_button2845b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [repair_button2845bProps,setrepair_button2845bProps] = React.useState<any>({}) 
   const [verify_button78aaf,setverify_button78aaf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [verify_button78aafProps,setverify_button78aafProps] = React.useState<any>({}) 
   const [prepare_button7760e,setprepare_button7760e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [prepare_button7760eProps,setprepare_button7760eProps] = React.useState<any>({}) 
   const [hold_all_button5cbf0,sethold_all_button5cbf0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [hold_all_button5cbf0Props,sethold_all_button5cbf0Props] = React.useState<any>({}) 
   const [value_date_operational_pendingc6e1e,setvalue_date_operational_pendingc6e1e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_operational_pendingc6e1eProps,setvalue_date_operational_pendingc6e1eProps] = React.useState<any>({}) 
   const [dr_account_operational_pending5146b,setdr_account_operational_pending5146b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_operational_pending5146bProps,setdr_account_operational_pending5146bProps] = React.useState<any>({}) 
   const [dr_name_operational_pendingcd5d0,setdr_name_operational_pendingcd5d0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_operational_pendingcd5d0Props,setdr_name_operational_pendingcd5d0Props] = React.useState<any>({}) 
   const [dr_currency_operational_pending34b99,setdr_currency_operational_pending34b99] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_operational_pending34b99Props,setdr_currency_operational_pending34b99Props] = React.useState<any>({}) 
   const [dr_amount_operational_pending70e3f,setdr_amount_operational_pending70e3f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_operational_pending70e3fProps,setdr_amount_operational_pending70e3fProps] = React.useState<any>({}) 
   const [cr_account_operational_pendingf9a9c,setcr_account_operational_pendingf9a9c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_operational_pendingf9a9cProps,setcr_account_operational_pendingf9a9cProps] = React.useState<any>({}) 
   const [cr_name_operational_pending108f5,setcr_name_operational_pending108f5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_operational_pending108f5Props,setcr_name_operational_pending108f5Props] = React.useState<any>({}) 
   const [cr_currency_operational_pending2726a,setcr_currency_operational_pending2726a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_operational_pending2726aProps,setcr_currency_operational_pending2726aProps] = React.useState<any>({}) 
   const [cr_amount_operational_pendingbce21,setcr_amount_operational_pendingbce21] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_operational_pendingbce21Props,setcr_amount_operational_pendingbce21Props] = React.useState<any>({}) 
   const [uuid_operational_pendinga8ff6,setuuid_operational_pendinga8ff6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_operational_pendinga8ff6Props,setuuid_operational_pendinga8ff6Props] = React.useState<any>({}) 
   const [product_code_operational_pending6ecd4,setproduct_code_operational_pending6ecd4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_operational_pending6ecd4Props,setproduct_code_operational_pending6ecd4Props] = React.useState<any>({}) 
   const [channel_name_operational_pending2ab87,setchannel_name_operational_pending2ab87] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_operational_pending2ab87Props,setchannel_name_operational_pending2ab87Props] = React.useState<any>({}) 
   const [remittance_info_operational_pending282bc,setremittance_info_operational_pending282bc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_operational_pending282bcProps,setremittance_info_operational_pending282bcProps] = React.useState<any>({}) 
   const [status_operational_pending0df81,setstatus_operational_pending0df81] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_operational_pending0df81Props,setstatus_operational_pending0df81Props] = React.useState<any>({}) 
   const [process_typee99d4,setprocess_typee99d4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [process_typee99d4Props,setprocess_typee99d4Props] = React.useState<any>({}) 
   const [trs_process_statusc050f,settrs_process_statusc050f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_process_statusc050fProps,settrs_process_statusc050fProps] = React.useState<any>({}) 
   const [value_date_technical_pendinge0800,setvalue_date_technical_pendinge0800] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_technical_pendinge0800Props,setvalue_date_technical_pendinge0800Props] = React.useState<any>({}) 
   const [dr_account_technical_pendingbc856,setdr_account_technical_pendingbc856] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_technical_pendingbc856Props,setdr_account_technical_pendingbc856Props] = React.useState<any>({}) 
   const [dr_name_failure_queuec1013,setdr_name_failure_queuec1013] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_failure_queuec1013Props,setdr_name_failure_queuec1013Props] = React.useState<any>({}) 
   const [dr_currency_failure_queue6e6de,setdr_currency_failure_queue6e6de] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_failure_queue6e6deProps,setdr_currency_failure_queue6e6deProps] = React.useState<any>({}) 
   const [dr_amount_technical_pending5e6cc,setdr_amount_technical_pending5e6cc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_technical_pending5e6ccProps,setdr_amount_technical_pending5e6ccProps] = React.useState<any>({}) 
   const [cr_account_technical_pending3c4aa,setcr_account_technical_pending3c4aa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_technical_pending3c4aaProps,setcr_account_technical_pending3c4aaProps] = React.useState<any>({}) 
   const [cr_name_technical_pending3e2c9,setcr_name_technical_pending3e2c9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_technical_pending3e2c9Props,setcr_name_technical_pending3e2c9Props] = React.useState<any>({}) 
   const [cr_currency_failure_queuec41e5,setcr_currency_failure_queuec41e5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_failure_queuec41e5Props,setcr_currency_failure_queuec41e5Props] = React.useState<any>({}) 
   const [cr_amount_technical_pending1bc34,setcr_amount_technical_pending1bc34] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_technical_pending1bc34Props,setcr_amount_technical_pending1bc34Props] = React.useState<any>({}) 
   const [uuid_technical_pendingbc6bb,setuuid_technical_pendingbc6bb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_technical_pendingbc6bbProps,setuuid_technical_pendingbc6bbProps] = React.useState<any>({}) 
   const [product_code_technical_pending11fe0,setproduct_code_technical_pending11fe0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_technical_pending11fe0Props,setproduct_code_technical_pending11fe0Props] = React.useState<any>({}) 
   const [channel_name_technical_pendinge182f,setchannel_name_technical_pendinge182f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_technical_pendinge182fProps,setchannel_name_technical_pendinge182fProps] = React.useState<any>({}) 
   const [remittance_info_technical_pending78349,setremittance_info_technical_pending78349] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_technical_pending78349Props,setremittance_info_technical_pending78349Props] = React.useState<any>({}) 
   const [status_technical_pending738a2,setstatus_technical_pending738a2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_technical_pending738a2Props,setstatus_technical_pending738a2Props] = React.useState<any>({}) 
   const [tech_pending_mk_retry_btn0fd3e,settech_pending_mk_retry_btn0fd3e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tech_pending_mk_retry_btn0fd3eProps,settech_pending_mk_retry_btn0fd3eProps] = React.useState<any>({}) 
   const [tech_pending_mk_chk_reject_btndfd7b,settech_pending_mk_chk_reject_btndfd7b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tech_pending_mk_chk_reject_btndfd7bProps,settech_pending_mk_chk_reject_btndfd7bProps] = React.useState<any>({}) 
   const [tech_pending_chk_approve_btn5d178,settech_pending_chk_approve_btn5d178] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tech_pending_chk_approve_btn5d178Props,settech_pending_chk_approve_btn5d178Props] = React.useState<any>({}) 
   const [technical_pending_journey6601c,settechnical_pending_journey6601c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [technical_pending_journey6601cProps,settechnical_pending_journey6601cProps] = React.useState<any>({}) 
   const [value_date_notification_pending59020,setvalue_date_notification_pending59020] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [value_date_notification_pending59020Props,setvalue_date_notification_pending59020Props] = React.useState<any>({}) 
   const [dr_account_notification_pendinga96df,setdr_account_notification_pendinga96df] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account_notification_pendinga96dfProps,setdr_account_notification_pendinga96dfProps] = React.useState<any>({}) 
   const [dr_name_notification_pendingee481,setdr_name_notification_pendingee481] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name_notification_pendingee481Props,setdr_name_notification_pendingee481Props] = React.useState<any>({}) 
   const [dr_currency_notification_pendingb069d,setdr_currency_notification_pendingb069d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_currency_notification_pendingb069dProps,setdr_currency_notification_pendingb069dProps] = React.useState<any>({}) 
   const [dr_amount_notification_pendingbeff7,setdr_amount_notification_pendingbeff7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount_notification_pendingbeff7Props,setdr_amount_notification_pendingbeff7Props] = React.useState<any>({}) 
   const [cr_account_notification_pendingfcb3d,setcr_account_notification_pendingfcb3d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_notification_pendingfcb3dProps,setcr_account_notification_pendingfcb3dProps] = React.useState<any>({}) 
   const [cr_name_notification_pending68687,setcr_name_notification_pending68687] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name_notification_pending68687Props,setcr_name_notification_pending68687Props] = React.useState<any>({}) 
   const [cr_currency_notification_pending636bf,setcr_currency_notification_pending636bf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_currency_notification_pending636bfProps,setcr_currency_notification_pending636bfProps] = React.useState<any>({}) 
   const [cr_amount_notification_pendingdbc46,setcr_amount_notification_pendingdbc46] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_amount_notification_pendingdbc46Props,setcr_amount_notification_pendingdbc46Props] = React.useState<any>({}) 
   const [uuid_notification_pending3d655,setuuid_notification_pending3d655] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid_notification_pending3d655Props,setuuid_notification_pending3d655Props] = React.useState<any>({}) 
   const [product_code_notification_pending704ca,setproduct_code_notification_pending704ca] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [product_code_notification_pending704caProps,setproduct_code_notification_pending704caProps] = React.useState<any>({}) 
   const [channel_name_notification_pending80056,setchannel_name_notification_pending80056] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [channel_name_notification_pending80056Props,setchannel_name_notification_pending80056Props] = React.useState<any>({}) 
   const [remittance_info_notification_pendinge8129,setremittance_info_notification_pendinge8129] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [remittance_info_notification_pendinge8129Props,setremittance_info_notification_pendinge8129Props] = React.useState<any>({}) 
   const [status_notification_pending3a57f,setstatus_notification_pending3a57f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_notification_pending3a57fProps,setstatus_notification_pending3a57fProps] = React.useState<any>({}) 
   const [notify_pending_mk_retry_btnddf2c,setnotify_pending_mk_retry_btnddf2c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [notify_pending_mk_retry_btnddf2cProps,setnotify_pending_mk_retry_btnddf2cProps] = React.useState<any>({}) 
   const [notify_pending_chk_reject_btn2e87a,setnotify_pending_chk_reject_btn2e87a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [notify_pending_chk_reject_btn2e87aProps,setnotify_pending_chk_reject_btn2e87aProps] = React.useState<any>({}) 
   const [notify_pending_chk_approve_btnc7900,setnotify_pending_chk_approve_btnc7900] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [notify_pending_chk_approve_btnc7900Props,setnotify_pending_chk_approve_btnc7900Props] = React.useState<any>({}) 
   const [notification_pending_journey33880,setnotification_pending_journey33880] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [notification_pending_journey33880Props,setnotification_pending_journey33880Props] = React.useState<any>({}) 
   const [top_dividercf423,settop_dividercf423] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [top_dividercf423Props,settop_dividercf423Props] = React.useState<any>({}) 
   const [trs_created_date787a1,settrs_created_date787a1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_date787a1Props,settrs_created_date787a1Props] = React.useState<any>({}) 
   const [debtor_account_no4d280,setdebtor_account_no4d280] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [debtor_account_no4d280Props,setdebtor_account_no4d280Props] = React.useState<any>({}) 
   const [debtor_name2a095,setdebtor_name2a095] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [debtor_name2a095Props,setdebtor_name2a095Props] = React.useState<any>({}) 
   const [creditor_account_no2a769,setcreditor_account_no2a769] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [creditor_account_no2a769Props,setcreditor_account_no2a769Props] = React.useState<any>({}) 
   const [payment_currency76f22,setpayment_currency76f22] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [payment_currency76f22Props,setpayment_currency76f22Props] = React.useState<any>({}) 
   const [payment_amount71057,setpayment_amount71057] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [payment_amount71057Props,setpayment_amount71057Props] = React.useState<any>({}) 
   const [uuid99c55,setuuid99c55] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid99c55Props,setuuid99c55Props] = React.useState<any>({}) 
   const [statusb4c12,setstatusb4c12] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [statusb4c12Props,setstatusb4c12Props] = React.useState<any>({}) 
   const [bottom_dividerd100e,setbottom_dividerd100e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bottom_dividerd100eProps,setbottom_dividerd100eProps] = React.useState<any>({}) 
   const [search26ced,setsearch26ced] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [search26cedProps,setsearch26cedProps] = React.useState<any>({}) 
   const [clearf5757,setclearf5757] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [clearf5757Props,setclearf5757Props] = React.useState<any>({}) 
   const [currencyd650f,setcurrencyd650f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [currencyd650fProps,setcurrencyd650fProps] = React.useState<any>({}) 
   const [control_amount_vale28be5,setcontrol_amount_vale28be5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [control_amount_vale28be5Props,setcontrol_amount_vale28be5Props] = React.useState<any>({}) 
   const [ok23cf0,setok23cf0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [ok23cf0Props,setok23cf0Props] = React.useState<any>({}) 
   const [cancel42401,setcancel42401] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel42401Props,setcancel42401Props] = React.useState<any>({}) 
   const [texta4f90,settexta4f90] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [texta4f90Props,settexta4f90Props] = React.useState<any>({}) 
   const [corporate_name_textdf674,setcorporate_name_textdf674] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [corporate_name_textdf674Props,setcorporate_name_textdf674Props] = React.useState<any>({}) 
   const [user_name_textd5038,setuser_name_textd5038] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [user_name_textd5038Props,setuser_name_textd5038Props] = React.useState<any>({}) 
   const [bussines_date_text921d1,setbussines_date_text921d1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bussines_date_text921d1Props,setbussines_date_text921d1Props] = React.useState<any>({}) 
   const [source_name438dc,setsource_name438dc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [source_name438dcProps,setsource_name438dcProps] = React.useState<any>({}) 
   const [trs_sub_org_codeb4906,settrs_sub_org_codeb4906] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_sub_org_codeb4906Props,settrs_sub_org_codeb4906Props] = React.useState<any>({}) 
   const [trs_created_by98283,settrs_created_by98283] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_by98283Props,settrs_created_by98283Props] = React.useState<any>({}) 
   const [business_date9f2cf,setbusiness_date9f2cf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [business_date9f2cfProps,setbusiness_date9f2cfProps] = React.useState<any>({}) 
   const [scan5d893,setscan5d893] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [scan5d893Props,setscan5d893Props] = React.useState<any>({}) 
   const [save34941,setsave34941] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [save34941Props,setsave34941Props] = React.useState<any>({}) 
   const [back7821f,setback7821f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [back7821fProps,setback7821fProps] = React.useState<any>({}) 
   const [cr_account9248c,setcr_account9248c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account9248cProps,setcr_account9248cProps] = React.useState<any>({}) 
   const [cr_named4c8f,setcr_named4c8f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_named4c8fProps,setcr_named4c8fProps] = React.useState<any>({}) 
   const [dr_amount05946,setdr_amount05946] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_amount05946Props,setdr_amount05946Props] = React.useState<any>({}) 
   const [acc_no_details2ad9b,setacc_no_details2ad9b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [acc_no_details2ad9bProps,setacc_no_details2ad9bProps] = React.useState<any>({}) 
   const [checknocf964,setchecknocf964] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checknocf964Props,setchecknocf964Props] = React.useState<any>({}) 
   const [routingno28bd8,setroutingno28bd8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [routingno28bd8Props,setroutingno28bd8Props] = React.useState<any>({}) 
   const [checkdigit98f9f,setcheckdigit98f9f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkdigit98f9fProps,setcheckdigit98f9fProps] = React.useState<any>({}) 
   const [tran_code5948f,settran_code5948f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code5948fProps,settran_code5948fProps] = React.useState<any>({}) 
   const [accountnoa8be7,setaccountnoa8be7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [accountnoa8be7Props,setaccountnoa8be7Props] = React.useState<any>({}) 
   const [dr_customer_namee5472,setdr_customer_namee5472] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_customer_namee5472Props,setdr_customer_namee5472Props] = React.useState<any>({}) 
   const [clr_house_type_combobox5385e,setclr_house_type_combobox5385e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [clr_house_type_combobox5385eProps,setclr_house_type_combobox5385eProps] = React.useState<any>({}) 
   const [customwidgetdd6c2,setcustomwidgetdd6c2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidgetdd6c2Props,setcustomwidgetdd6c2Props] = React.useState<any>({}) 
   const [checkbox07cf6,setcheckbox07cf6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkbox07cf6Props,setcheckbox07cf6Props] = React.useState<any>({}) 
   const [pre_btnb6bbc,setpre_btnb6bbc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pre_btnb6bbcProps,setpre_btnb6bbcProps] = React.useState<any>({}) 
   const [next_btn97503,setnext_btn97503] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [next_btn97503Props,setnext_btn97503Props] = React.useState<any>({}) 
   const [documentviewer83cd1,setdocumentviewer83cd1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentviewer83cd1Props,setdocumentviewer83cd1Props] = React.useState<any>({}) 
   const [details_text07dd0,setdetails_text07dd0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [details_text07dd0Props,setdetails_text07dd0Props] = React.useState<any>({}) 
   const [control_amount_text9a06a,setcontrol_amount_text9a06a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [control_amount_text9a06aProps,setcontrol_amount_text9a06aProps] = React.useState<any>({}) 
   const [total_amount_texta1784,settotal_amount_texta1784] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_amount_texta1784Props,settotal_amount_texta1784Props] = React.useState<any>({}) 
   const [currecy_text16cae,setcurrecy_text16cae] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [currecy_text16caeProps,setcurrecy_text16caeProps] = React.useState<any>({}) 
   const [chequ_numer_textc543f,setchequ_numer_textc543f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [chequ_numer_textc543fProps,setchequ_numer_textc543fProps] = React.useState<any>({}) 
   const [control_amount_valec2643,setcontrol_amount_valec2643] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [control_amount_valec2643Props,setcontrol_amount_valec2643Props] = React.useState<any>({}) 
   const [taotal_aount7ee8f,settaotal_aount7ee8f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [taotal_aount7ee8fProps,settaotal_aount7ee8fProps] = React.useState<any>({}) 
   const [currency3c67c,setcurrency3c67c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [currency3c67cProps,setcurrency3c67cProps] = React.useState<any>({}) 
   const [number_chequeff887,setnumber_chequeff887] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [number_chequeff887Props,setnumber_chequeff887Props] = React.useState<any>({}) 
   const [file_name12a23,setfile_name12a23] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [file_name12a23Props,setfile_name12a23Props] = React.useState<any>({}) 
   const [vldode25618,setvldode25618] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [vldode25618Props,setvldode25618Props] = React.useState<any>({}) 
   const [vldeasona2c45,setvldeasona2c45] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [vldeasona2c45Props,setvldeasona2c45Props] = React.useState<any>({}) 
   const [cmnts634f4,setcmnts634f4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cmnts634f4Props,setcmnts634f4Props] = React.useState<any>({}) 
   const [is_valid6953a,setis_valid6953a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [is_valid6953aProps,setis_valid6953aProps] = React.useState<any>({}) 
   const [check_no85254,setcheck_no85254] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_no85254Props,setcheck_no85254Props] = React.useState<any>({}) 
   const [dr_sort_code9f806,setdr_sort_code9f806] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_sort_code9f806Props,setdr_sort_code9f806Props] = React.useState<any>({}) 
   const [tran_code96bbf,settran_code96bbf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code96bbfProps,settran_code96bbfProps] = React.useState<any>({}) 
   const [account_no870f5,setaccount_no870f5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_no870f5Props,setaccount_no870f5Props] = React.useState<any>({}) 
   const [id00758,setid00758] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [id00758Props,setid00758Props] = React.useState<any>({}) 
   const [cr_account_numberb9f13,setcr_account_numberb9f13] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_numberb9f13Props,setcr_account_numberb9f13Props] = React.useState<any>({}) 
   const [amountae891,setamountae891] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amountae891Props,setamountae891Props] = React.useState<any>({}) 
   const [created_date2b901,setcreated_date2b901] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_date2b901Props,setcreated_date2b901Props] = React.useState<any>({}) 
   const [statusb5faf,setstatusb5faf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [statusb5fafProps,setstatusb5fafProps] = React.useState<any>({}) 
   const [created_byd9391,setcreated_byd9391] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_byd9391Props,setcreated_byd9391Props] = React.useState<any>({}) 
   const [modified_by80122,setmodified_by80122] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [modified_by80122Props,setmodified_by80122Props] = React.useState<any>({}) 
   const [benificiary_text9d96a,setbenificiary_text9d96a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [benificiary_text9d96aProps,setbenificiary_text9d96aProps] = React.useState<any>({}) 
   const [crnamesearch3e52f,setcrnamesearch3e52f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [crnamesearch3e52fProps,setcrnamesearch3e52fProps] = React.useState<any>({}) 
   const [searchc8758,setsearchc8758] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [searchc8758Props,setsearchc8758Props] = React.useState<any>({}) 
   const [ben_divider33ac0,setben_divider33ac0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [ben_divider33ac0Props,setben_divider33ac0Props] = React.useState<any>({}) 
   const [icon9216f,seticon9216f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [icon9216fProps,seticon9216fProps] = React.useState<any>({}) 
   const [account_holder_name50d62,setaccount_holder_name50d62] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_holder_name50d62Props,setaccount_holder_name50d62Props] = React.useState<any>({}) 
   const [account_numberf0394,setaccount_numberf0394] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_numberf0394Props,setaccount_numberf0394Props] = React.useState<any>({}) 
   const [confirm_dividerc881f,setconfirm_dividerc881f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirm_dividerc881fProps,setconfirm_dividerc881fProps] = React.useState<any>({}) 
   const [cancel_button690e6,setcancel_button690e6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel_button690e6Props,setcancel_button690e6Props] = React.useState<any>({}) 
   const [confirm_button32510,setconfirm_button32510] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirm_button32510Props,setconfirm_button32510Props] = React.useState<any>({}) 
   const [text38778,settext38778] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [text38778Props,settext38778Props] = React.useState<any>({}) 
   const [corporate_name_textcfb53,setcorporate_name_textcfb53] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [corporate_name_textcfb53Props,setcorporate_name_textcfb53Props] = React.useState<any>({}) 
   const [user_name_text93dfd,setuser_name_text93dfd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [user_name_text93dfdProps,setuser_name_text93dfdProps] = React.useState<any>({}) 
   const [bussines_date_textdc688,setbussines_date_textdc688] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bussines_date_textdc688Props,setbussines_date_textdc688Props] = React.useState<any>({}) 
   const [trs_sub_org_code702ea,settrs_sub_org_code702ea] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_sub_org_code702eaProps,settrs_sub_org_code702eaProps] = React.useState<any>({}) 
   const [source_namebd0ff,setsource_namebd0ff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [source_namebd0ffProps,setsource_namebd0ffProps] = React.useState<any>({}) 
   const [trs_created_bybc54e,settrs_created_bybc54e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_bybc54eProps,settrs_created_bybc54eProps] = React.useState<any>({}) 
   const [business_datea1572,setbusiness_datea1572] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [business_datea1572Props,setbusiness_datea1572Props] = React.useState<any>({}) 
   const [back15d50,setback15d50] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [back15d50Props,setback15d50Props] = React.useState<any>({}) 
   const [save910d5,setsave910d5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [save910d5Props,setsave910d5Props] = React.useState<any>({}) 
   const [signature6b574,setsignature6b574] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [signature6b574Props,setsignature6b574Props] = React.useState<any>({}) 
   const [digitalstamp95fc5,setdigitalstamp95fc5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [digitalstamp95fc5Props,setdigitalstamp95fc5Props] = React.useState<any>({}) 
   const [cr_accountcfde3,setcr_accountcfde3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_accountcfde3Props,setcr_accountcfde3Props] = React.useState<any>({}) 
   const [cr_name5b716,setcr_name5b716] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name5b716Props,setcr_name5b716Props] = React.useState<any>({}) 
   const [amount611e0,setamount611e0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount611e0Props,setamount611e0Props] = React.useState<any>({}) 
   const [acc_no_details625b1,setacc_no_details625b1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [acc_no_details625b1Props,setacc_no_details625b1Props] = React.useState<any>({}) 
   const [checknob551c,setchecknob551c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checknob551cProps,setchecknob551cProps] = React.useState<any>({}) 
   const [routingnoe9033,setroutingnoe9033] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [routingnoe9033Props,setroutingnoe9033Props] = React.useState<any>({}) 
   const [checkdigit35901,setcheckdigit35901] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkdigit35901Props,setcheckdigit35901Props] = React.useState<any>({}) 
   const [tran_code01360,settran_code01360] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code01360Props,settran_code01360Props] = React.useState<any>({}) 
   const [dr_account955c6,setdr_account955c6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account955c6Props,setdr_account955c6Props] = React.useState<any>({}) 
   const [dr_name3871c,setdr_name3871c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name3871cProps,setdr_name3871cProps] = React.useState<any>({}) 
   const [checkboxa7be4,setcheckboxa7be4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkboxa7be4Props,setcheckboxa7be4Props] = React.useState<any>({}) 
   const [signature_screen8ed0c,setsignature_screen8ed0c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [signature_screen8ed0cProps,setsignature_screen8ed0cProps] = React.useState<any>({}) 
   const [uuidd922b,setuuidd922b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuidd922bProps,setuuidd922bProps] = React.useState<any>({}) 
   const [documentviewer19291,setdocumentviewer19291] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentviewer19291Props,setdocumentviewer19291Props] = React.useState<any>({}) 
   const [uuid8a8fc,setuuid8a8fc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid8a8fcProps,setuuid8a8fcProps] = React.useState<any>({}) 
   const [tran_idc5928,settran_idc5928] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_idc5928Props,settran_idc5928Props] = React.useState<any>({}) 
   const [check_number0b1ae,setcheck_number0b1ae] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_number0b1aeProps,setcheck_number0b1aeProps] = React.useState<any>({}) 
   const [status022d4,setstatus022d4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status022d4Props,setstatus022d4Props] = React.useState<any>({}) 
   const [clr_house_type_combobox677a8,setclr_house_type_combobox677a8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [clr_house_type_combobox677a8Props,setclr_house_type_combobox677a8Props] = React.useState<any>({}) 
   const [cmta3d92,setcmta3d92] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cmta3d92Props,setcmta3d92Props] = React.useState<any>({}) 
   const [validation6828e,setvalidation6828e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [validation6828eProps,setvalidation6828eProps] = React.useState<any>({}) 
   const [is_valid368eb,setis_valid368eb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [is_valid368ebProps,setis_valid368ebProps] = React.useState<any>({}) 
   const [check_no61ab1,setcheck_no61ab1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_no61ab1Props,setcheck_no61ab1Props] = React.useState<any>({}) 
   const [dr_bank_code6dfe3,setdr_bank_code6dfe3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_bank_code6dfe3Props,setdr_bank_code6dfe3Props] = React.useState<any>({}) 
   const [tran_code97c6d,settran_code97c6d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code97c6dProps,settran_code97c6dProps] = React.useState<any>({}) 
   const [dr_account2caac,setdr_account2caac] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account2caacProps,setdr_account2caacProps] = React.useState<any>({}) 
   const [comments06784,setcomments06784] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [comments06784Props,setcomments06784Props] = React.useState<any>({}) 
   const [id827fc,setid827fc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [id827fcProps,setid827fcProps] = React.useState<any>({}) 
   const [cr_account_numberc49df,setcr_account_numberc49df] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_numberc49dfProps,setcr_account_numberc49dfProps] = React.useState<any>({}) 
   const [amountb0c9f,setamountb0c9f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amountb0c9fProps,setamountb0c9fProps] = React.useState<any>({}) 
   const [created_date2669c,setcreated_date2669c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_date2669cProps,setcreated_date2669cProps] = React.useState<any>({}) 
   const [statusc4547,setstatusc4547] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [statusc4547Props,setstatusc4547Props] = React.useState<any>({}) 
   const [created_bya8f33,setcreated_bya8f33] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_bya8f33Props,setcreated_bya8f33Props] = React.useState<any>({}) 
   const [modified_by89e5b,setmodified_by89e5b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [modified_by89e5bProps,setmodified_by89e5bProps] = React.useState<any>({}) 
   const [text5dc9a,settext5dc9a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [text5dc9aProps,settext5dc9aProps] = React.useState<any>({}) 
   const [corporate_name_text98ae2,setcorporate_name_text98ae2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [corporate_name_text98ae2Props,setcorporate_name_text98ae2Props] = React.useState<any>({}) 
   const [user_name_textfed90,setuser_name_textfed90] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [user_name_textfed90Props,setuser_name_textfed90Props] = React.useState<any>({}) 
   const [bussines_date_textfefcb,setbussines_date_textfefcb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bussines_date_textfefcbProps,setbussines_date_textfefcbProps] = React.useState<any>({}) 
   const [source_namec5b09,setsource_namec5b09] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [source_namec5b09Props,setsource_namec5b09Props] = React.useState<any>({}) 
   const [trs_sub_org_codec1ce0,settrs_sub_org_codec1ce0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_sub_org_codec1ce0Props,settrs_sub_org_codec1ce0Props] = React.useState<any>({}) 
   const [trs_created_by0d20a,settrs_created_by0d20a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_by0d20aProps,settrs_created_by0d20aProps] = React.useState<any>({}) 
   const [business_date35b62,setbusiness_date35b62] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [business_date35b62Props,setbusiness_date35b62Props] = React.useState<any>({}) 
   const [approve0be00,setapprove0be00] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [approve0be00Props,setapprove0be00Props] = React.useState<any>({}) 
   const [rejecta5f53,setrejecta5f53] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [rejecta5f53Props,setrejecta5f53Props] = React.useState<any>({}) 
   const [send_to_maker0e22f,setsend_to_maker0e22f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_to_maker0e22fProps,setsend_to_maker0e22fProps] = React.useState<any>({}) 
   const [hold_brn4f9c1,sethold_brn4f9c1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [hold_brn4f9c1Props,sethold_brn4f9c1Props] = React.useState<any>({}) 
   const [cancel63f5d,setcancel63f5d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel63f5dProps,setcancel63f5dProps] = React.useState<any>({}) 
   const [cr_account22ad9,setcr_account22ad9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account22ad9Props,setcr_account22ad9Props] = React.useState<any>({}) 
   const [cr_name211e1,setcr_name211e1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_name211e1Props,setcr_name211e1Props] = React.useState<any>({}) 
   const [amountadcb0,setamountadcb0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amountadcb0Props,setamountadcb0Props] = React.useState<any>({}) 
   const [acc_no_details15a83,setacc_no_details15a83] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [acc_no_details15a83Props,setacc_no_details15a83Props] = React.useState<any>({}) 
   const [check_no409c3,setcheck_no409c3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_no409c3Props,setcheck_no409c3Props] = React.useState<any>({}) 
   const [dr_bank_codecc791,setdr_bank_codecc791] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_bank_codecc791Props,setdr_bank_codecc791Props] = React.useState<any>({}) 
   const [check_digit405e7,setcheck_digit405e7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_digit405e7Props,setcheck_digit405e7Props] = React.useState<any>({}) 
   const [tran_code7b520,settran_code7b520] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code7b520Props,settran_code7b520Props] = React.useState<any>({}) 
   const [dr_account482d0,setdr_account482d0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_account482d0Props,setdr_account482d0Props] = React.useState<any>({}) 
   const [dr_name77e0c,setdr_name77e0c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_name77e0cProps,setdr_name77e0cProps] = React.useState<any>({}) 
   const [checkbox0002d,setcheckbox0002d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkbox0002dProps,setcheckbox0002dProps] = React.useState<any>({}) 
   const [uuidc486a,setuuidc486a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuidc486aProps,setuuidc486aProps] = React.useState<any>({}) 
   const [documentviewer4b522,setdocumentviewer4b522] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentviewer4b522Props,setdocumentviewer4b522Props] = React.useState<any>({}) 
   const [uuid362d3,setuuid362d3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [uuid362d3Props,setuuid362d3Props] = React.useState<any>({}) 
   const [tran_id3d41f,settran_id3d41f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_id3d41fProps,settran_id3d41fProps] = React.useState<any>({}) 
   const [check_number81cb2,setcheck_number81cb2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_number81cb2Props,setcheck_number81cb2Props] = React.useState<any>({}) 
   const [statuscc5a1,setstatuscc5a1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [statuscc5a1Props,setstatuscc5a1Props] = React.useState<any>({}) 
   const [cmnts554b7,setcmnts554b7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cmnts554b7Props,setcmnts554b7Props] = React.useState<any>({}) 
   const [is_valid363b1,setis_valid363b1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [is_valid363b1Props,setis_valid363b1Props] = React.useState<any>({}) 
   const [check_no00aea,setcheck_no00aea] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_no00aeaProps,setcheck_no00aeaProps] = React.useState<any>({}) 
   const [dr_sort_codef02d2,setdr_sort_codef02d2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dr_sort_codef02d2Props,setdr_sort_codef02d2Props] = React.useState<any>({}) 
   const [tran_code04441,settran_code04441] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tran_code04441Props,settran_code04441Props] = React.useState<any>({}) 
   const [account_no4713b,setaccount_no4713b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_no4713bProps,setaccount_no4713bProps] = React.useState<any>({}) 
   const [id9d96f,setid9d96f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [id9d96fProps,setid9d96fProps] = React.useState<any>({}) 
   const [cr_account_number94997,setcr_account_number94997] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cr_account_number94997Props,setcr_account_number94997Props] = React.useState<any>({}) 
   const [amount35017,setamount35017] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount35017Props,setamount35017Props] = React.useState<any>({}) 
   const [created_date305a4,setcreated_date305a4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_date305a4Props,setcreated_date305a4Props] = React.useState<any>({}) 
   const [status170a2,setstatus170a2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status170a2Props,setstatus170a2Props] = React.useState<any>({}) 
   const [created_by8507a,setcreated_by8507a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [created_by8507aProps,setcreated_by8507aProps] = React.useState<any>({}) 
   const [modified_by4ae13,setmodified_by4ae13] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [modified_by4ae13Props,setmodified_by4ae13Props] = React.useState<any>({}) 
   const [textarea8373f,settextarea8373f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textarea8373fProps,settextarea8373fProps] = React.useState<any>({}) 
   const [comment_cancel47b4b,setcomment_cancel47b4b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [comment_cancel47b4bProps,setcomment_cancel47b4bProps] = React.useState<any>({}) 
   const [send_to_maker_save0372f,setsend_to_maker_save0372f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [send_to_maker_save0372fProps,setsend_to_maker_save0372fProps] = React.useState<any>({}) 
   const [customwidget8d825,setcustomwidget8d825] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidget8d825Props,setcustomwidget8d825Props] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       switchoutbound_or_inbound5e076:false,
       buttonsearch14cf0:false,
       buttonrefresh313d0:false,
       buttondownloadcb505:false,
       buttonnew_payment7f5db:false,
       columnvalue_date_view_all3cde3:false,
       columndr_account_view_all54da6:false,
       columndr_name_view_all4fb9e:false,
       columndr_currency_view_all25d70:false,
       columndr_amount_view_all88d6b:false,
       columncr_account_view_all19d14:false,
       columncr_name_view_all4c6e6:false,
       columncr_currency_view_allf383c:false,
       columncr_amount_view_allf1723:false,
       columnuuid_view_allc0a46:false,
       columnchannel_name_view_all33724:false,
       columnremittance_info_view_all82afd:false,
       columnstatus_view_all47e6b:false,
       columnproduct_code_view_allb0df6:false,
       timelineview_all_journeyd3ae9:false,
       columnvalue_date_failure_queue97022:false,
       columndr_account_failure_queuef9d2d:false,
       columndr_name_failure_queue0af07:false,
       columndr_currency_failure_queue1f621:false,
       columndr_amount_failure_queue95d4e:false,
       columncr_account_failure_queuea7246:false,
       columncr_name_failure_queued2c9d:false,
       columncr_currency_failure_queue2bbd0:false,
       columncr_amount_failure_queue57c4d:false,
       columnuuid_failure_queue03c86:false,
       columnproduct_code_failure_queue12297:false,
       columnchannel_name_failure_queue42953:false,
       columnremittance_info_failure_queue09d7a:false,
       columnstatus_failure_queue0aef8:false,
       timelinefailure_queue_journeyc8638:false,
       columnvalue_date_success_queue7b672:false,
       columndr_account_operational_pending10a49:false,
       columndr_name_success_queue867c6:false,
       columndr_currency_success_queuebed59:false,
       columndr_amount_success_queueda254:false,
       columncr_account_success_queue60480:false,
       columncr_name_success_queueaaeca:false,
       columncr_currency_success_queuef8e88:false,
       columncr_amount_success_queueb80d4:false,
       columnuuid_success_queuec805b:false,
       columnproduct_code_success_queue7c209:false,
       columnchannel_name_success_queueeddaf:false,
       columnremittance_info_success_queue2f950:false,
       columnstatus_success_queue019a2:false,
       timelinesuccess_queue_journey68ac9:false,
       columnvalue_date_return_queued2ef4:false,
       columndr_account_return_queue49935:false,
       columndr_name_return_queue9bc38:false,
       columndr_currency_return_queue13566:false,
       columndr_amount_return_queue2f324:false,
       columncr_account_return_queue21a57:false,
       columncr_name_return_queuec8b2c:false,
       columncr_currency_return_queue238cd:false,
       columncr_amount_return_queue13fec:false,
       columnuuid_return_queue958c9:false,
       columnproduct_code_return_queuee5e11:false,
       columnchannel_name_return_queuebdabb:false,
       columnremittance_info_return_queuef37f7:false,
       columnstatus_return_queue95903:false,
       timelinereturn_queue_journeycc9d3:false,
       columnbatch_name4ab83:false,
       columnuuid11477:false,
       columntrs_status26fe6:false,
       columncount59dc8:false,
       buttonvalidate1f480:false,
       timelineoperational_pending_journey1a1a5:false,
       buttonrepair_button2845b:false,
       buttonverify_button78aaf:false,
       buttonprepare_button7760e:false,
       buttonhold_all_button5cbf0:false,
       columnvalue_date_operational_pendingc6e1e:false,
       columndr_account_operational_pending5146b:false,
       columndr_name_operational_pendingcd5d0:false,
       columndr_currency_operational_pending34b99:false,
       columndr_amount_operational_pending70e3f:false,
       columncr_account_operational_pendingf9a9c:false,
       columncr_name_operational_pending108f5:false,
       columncr_currency_operational_pending2726a:false,
       columncr_amount_operational_pendingbce21:false,
       columnuuid_operational_pendinga8ff6:false,
       columnproduct_code_operational_pending6ecd4:false,
       columnchannel_name_operational_pending2ab87:false,
       columnremittance_info_operational_pending282bc:false,
       columnstatus_operational_pending0df81:false,
       columnprocess_typee99d4:false,
       columntrs_process_statusc050f:false,
       columnvalue_date_technical_pendinge0800:false,
       columndr_account_technical_pendingbc856:false,
       columndr_name_failure_queuec1013:false,
       columndr_currency_failure_queue6e6de:false,
       columndr_amount_technical_pending5e6cc:false,
       columncr_account_technical_pending3c4aa:false,
       columncr_name_technical_pending3e2c9:false,
       columncr_currency_failure_queuec41e5:false,
       columncr_amount_technical_pending1bc34:false,
       columnuuid_technical_pendingbc6bb:false,
       columnproduct_code_technical_pending11fe0:false,
       columnchannel_name_technical_pendinge182f:false,
       columnremittance_info_technical_pending78349:false,
       columnstatus_technical_pending738a2:false,
       buttontech_pending_mk_retry_btn0fd3e:false,
       buttontech_pending_mk_chk_reject_btndfd7b:false,
       buttontech_pending_chk_approve_btn5d178:false,
       timelinetechnical_pending_journey6601c:false,
       columnvalue_date_notification_pending59020:false,
       columndr_account_notification_pendinga96df:false,
       columndr_name_notification_pendingee481:false,
       columndr_currency_notification_pendingb069d:false,
       columndr_amount_notification_pendingbeff7:false,
       columncr_account_notification_pendingfcb3d:false,
       columncr_name_notification_pending68687:false,
       columncr_currency_notification_pending636bf:false,
       columncr_amount_notification_pendingdbc46:false,
       columnuuid_notification_pending3d655:false,
       columnproduct_code_notification_pending704ca:false,
       columnchannel_name_notification_pending80056:false,
       columnremittance_info_notification_pendinge8129:false,
       columnstatus_notification_pending3a57f:false,
       buttonnotify_pending_mk_retry_btnddf2c:false,
       buttonnotify_pending_chk_reject_btn2e87a:false,
       buttonnotify_pending_chk_approve_btnc7900:false,
       timelinenotification_pending_journey33880:false,
       dividertop_dividercf423:false,
       datepickertrs_created_date787a1:false,
       textinputdebtor_account_no4d280:false,
       textinputdebtor_name2a095:false,
       textinputcreditor_account_no2a769:false,
       dropdownpayment_currency76f22:false,
       textinputpayment_amount71057:false,
       textinputuuid99c55:false,
       textinputstatusb4c12:false,
       dividerbottom_dividerd100e:false,
       buttonsearch26ced:false,
       buttonclearf5757:false,
       dropdowncurrencyd650f:false,
       textinputcontrol_amount_vale28be5:false,
       buttonok23cf0:false,
       buttoncancel42401:false,
       texttexta4f90:false,
       textcorporate_name_textdf674:false,
       textuser_name_textd5038:false,
       textbussines_date_text921d1:false,
       textsource_name438dc:false,
       texttrs_sub_org_codeb4906:false,
       texttrs_created_by98283:false,
       textbusiness_date9f2cf:false,
       buttonscan5d893:false,
       buttonsave34941:false,
       buttonback7821f:false,
       textinputcr_account9248c:false,
       textinputcr_named4c8f:false,
       textinputdr_amount05946:false,
       buttonacc_no_details2ad9b:false,
       textinputchecknocf964:false,
       textinputroutingno28bd8:false,
       textinputcheckdigit98f9f:false,
       dropdowntran_code5948f:false,
       textinputaccountnoa8be7:false,
       textinputdr_customer_namee5472:false,
       dropdownclr_house_type_combobox5385e:false,
       customwidgetcustomwidgetdd6c2:false,
       checkboxcheckbox07cf6:false,
       buttonpre_btnb6bbc:false,
       buttonnext_btn97503:false,
       documentviewerdocumentviewer83cd1:false,
       textdetails_text07dd0:false,
       textcontrol_amount_text9a06a:false,
       texttotal_amount_texta1784:false,
       textcurrecy_text16cae:false,
       textchequ_numer_textc543f:false,
       textcontrol_amount_valec2643:false,
       texttaotal_aount7ee8f:false,
       textcurrency3c67c:false,
       textnumber_chequeff887:false,
       columnfile_name12a23:false,
       columnvldode25618:false,
       columnvldeasona2c45:false,
       columncmnts634f4:false,
       columnis_valid6953a:false,
       columncheck_no85254:false,
       columndr_sort_code9f806:false,
       columntran_code96bbf:false,
       columnaccount_no870f5:false,
       columnid00758:false,
       columncr_account_numberb9f13:false,
       columnamountae891:false,
       columncreated_date2b901:false,
       columnstatusb5faf:false,
       columncreated_byd9391:false,
       columnmodified_by80122:false,
       textbenificiary_text9d96a:false,
       textinputcrnamesearch3e52f:false,
       buttonsearchc8758:false,
       dividerben_divider33ac0:false,
       iconicon9216f:false,
       textaccount_holder_name50d62:false,
       textaccount_numberf0394:false,
       dividerconfirm_dividerc881f:false,
       buttoncancel_button690e6:false,
       buttonconfirm_button32510:false,
       texttext38778:false,
       textcorporate_name_textcfb53:false,
       textuser_name_text93dfd:false,
       textbussines_date_textdc688:false,
       texttrs_sub_org_code702ea:false,
       textsource_namebd0ff:false,
       texttrs_created_bybc54e:false,
       textbusiness_datea1572:false,
       buttonback15d50:false,
       buttonsave910d5:false,
       buttonsignature6b574:false,
       buttondigitalstamp95fc5:false,
       textinputcr_accountcfde3:false,
       textinputcr_name5b716:false,
       textinputamount611e0:false,
       buttonacc_no_details625b1:false,
       textinputchecknob551c:false,
       textinputroutingnoe9033:false,
       textinputcheckdigit35901:false,
       dropdowntran_code01360:false,
       textinputdr_account955c6:false,
       textinputdr_name3871c:false,
       checkboxcheckboxa7be4:false,
       customwidgetsignature_screen8ed0c:false,
       textinputuuidd922b:false,
       documentviewerdocumentviewer19291:false,
       columnuuid8a8fc:false,
       columntran_idc5928:false,
       columncheck_number0b1ae:false,
       columnstatus022d4:false,
       columnclr_house_type_combobox677a8:false,
       columncmta3d92:false,
       columnvalidation6828e:false,
       columnis_valid368eb:false,
       columncheck_no61ab1:false,
       columndr_bank_code6dfe3:false,
       columntran_code97c6d:false,
       columndr_account2caac:false,
       columncomments06784:false,
       columnid827fc:false,
       columncr_account_numberc49df:false,
       columnamountb0c9f:false,
       columncreated_date2669c:false,
       columnstatusc4547:false,
       columncreated_bya8f33:false,
       columnmodified_by89e5b:false,
       texttext5dc9a:false,
       textcorporate_name_text98ae2:false,
       textuser_name_textfed90:false,
       textbussines_date_textfefcb:false,
       textsource_namec5b09:false,
       texttrs_sub_org_codec1ce0:false,
       texttrs_created_by0d20a:false,
       textbusiness_date35b62:false,
       buttonapprove0be00:false,
       buttonrejecta5f53:false,
       buttonsend_to_maker0e22f:false,
       buttonhold_brn4f9c1:false,
       buttoncancel63f5d:false,
       textinputcr_account22ad9:false,
       textinputcr_name211e1:false,
       textinputamountadcb0:false,
       buttonacc_no_details15a83:false,
       textinputcheck_no409c3:false,
       textinputdr_bank_codecc791:false,
       textinputcheck_digit405e7:false,
       dropdowntran_code7b520:false,
       textinputdr_account482d0:false,
       textinputdr_name77e0c:false,
       checkboxcheckbox0002d:false,
       textinputuuidc486a:false,
       documentviewerdocumentviewer4b522:false,
       columnuuid362d3:false,
       columntran_id3d41f:false,
       columncheck_number81cb2:false,
       columnstatuscc5a1:false,
       columncmnts554b7:false,
       columnis_valid363b1:false,
       columncheck_no00aea:false,
       columndr_sort_codef02d2:false,
       columntran_code04441:false,
       columnaccount_no4713b:false,
       columnid9d96f:false,
       columncr_account_number94997:false,
       columnamount35017:false,
       columncreated_date305a4:false,
       columnstatus170a2:false,
       columncreated_by8507a:false,
       columnmodified_by4ae13:false,
       textareatextarea8373f:false,
       buttoncomment_cancel47b4b:false,
       buttonsend_to_maker_save0372f:false,
       customwidgetcustomwidget8d825:false,
       grouptran_main_group1dc7f:false,
       grouptran_tab_group08b64:false,
       groupview_all_tab4a963:false,
       tableview_all_tablec9e87:false,
       groupview_all_journey_group67ce4:false,
       groupfailure_queue_tab69f01:false,
       tablefailure_queue_tablea476f:false,
       groupfailure_queue_journey_group36aba:false,
       groupsuccess_queue_tabef582:false,
       tablesuccess_queue_table63aae:false,
       groupsuccess_queue_journey_group755eb:false,
       groupreturn_queue_tab5611e:false,
       tablereturn_queue_table267f0:false,
       groupreturn_queue_journey_group92c55:false,
       groupoperational_pending_tab67331:false,
       grouptran_tablebf33f:false,
       tablevgph_source_main4eeb1:false,
       groupoperational_pending_journey_group63667:false,
       groupprepare_btn_groupc141e:false,
       groupdynamicactionseb6b1:false,
       tableoperational_pending_table0a253:false,
       grouptechnical_pending_tab0b23f:false,
       tabletechnical_pending_table84f30:false,
       grouptechnical_pending_journey_groupe4f03:false,
       groupnotification_pending_tabac197:false,
       tablenotification_pending_tablebf98e:false,
       groupnotification_pending_journey_group85aa9:false,
       groupmain_group2004e:false,
       groupretrieval_req_admi006_maingroupb3001:false,
       groupretrievalrequestsubgroup93f48:false,
       groupdynamicactions3e91b:false,
       groupgroupb130a:false,
       groupheader_group6dfa8:false,
       grouptransaction_tab_group0425e:false,
       groupdynamic_button_group6b08b:false,
       groupcheque_infof6f5d:false,
       groupcheque_info_grp7d02f:false,
       groupcheck_scan_group32fc0:false,
       groupdetails_groupbe5be:false,
       groupdetails_info325a6:false,
       groupcheque_info_groupf9709:false,
       groupcheque_info_tab_groupe95c3:false,
       groupfailuers_tab_headerc581d:false,
       tablefailuers_tableeb197:false,
       groupvaildation_list64677:false,
       tablevaildation_table6a149:false,
       groupcomment_ist501b2:false,
       tablecomment_table9febb:false,
       grouptran_info0d144:false,
       grouptran_info_group8208b:false,
       tabletran_info_tablefb8c4:false,
       grouprejected_info2a86d:false,
       groupreject_info31645:false,
       tablerejected_info_listbfa34:false,
       groupbeneficiary_list_group01b7b:false,
       groupben_list_groupeba87:false,
       groupbenc_group01484:false,
       groupgroup56f6c:false,
       grouptransaction_tab_group281e7:false,
       groupdynamic_button_group08eab:false,
       groupcheque_infoa32be:false,
       groupcheque_info_grp6197e:false,
       groupcheck_scan_groupfd764:false,
       groupcheque_info_group81049:false,
       groupcheque_info_tab_group0db8b:false,
       grouptran_ist1bee3:false,
       tabletran_table31382:false,
       groupcomment_list0c406:false,
       tablecomment_table44dab:false,
       groupvalidation_list36586:false,
       tablevalidation_tablea1518:false,
       grouptran_infoc1a60:false,
       grouptran_info_group1842f:false,
       tabletran_info_table1bad5:false,
       groupcomment_info3a34a:false,
       groupcmt_info_group83d20:false,
       tablecmt_info_table23e1f:false,
       grouprejected_info005b2:false,
       groupreject_info89772:false,
       tablerejected_info_list54c06:false,
       groupgroup0a16c:false,
       grouptransaction_tab_group55713:false,
       groupdynamic_button_group023b8:false,
       groupcheque_infof37da:false,
       groupcheque_info_grpaf3b6:false,
       groupcheck_scan_groupb3bc5:false,
       groupcheque_info_group6a981:false,
       groupcheque_info_tab_groupb732b:false,
       grouptran_tabdce41:false,
       tabletran_table1e1a3:false,
       groupcomment_ist49399:false,
       tablevaildation_table15c4a:false,
       grouptran_infobe732:false,
       grouptran_info_groupf89c3:false,
       tabletran_info_tablea99c0:false,
       grouprejected_infode532:false,
       groupreject_infoefea4:false,
       tablerejected_info_list2143b:false,
       groupcomment_groupdc9af:false,
       groupdynamicactionsaac7b:false,
      })

  ////// screen states 
  const [transactionproduct_v1,settransactionproduct_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [transactionproduct_v1Props,settransactionproduct_v1Props] = React.useState<any>({})
  const [transactionsearch_v1,settransactionsearch_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [transactionsearch_v1Props,settransactionsearch_v1Props] = React.useState<any>({})
  const [scaninformation_v1,setscaninformation_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [scaninformation_v1Props,setscaninformation_v1Props] = React.useState<any>({})
  const [batchscreenprocess_v1,setbatchscreenprocess_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [batchscreenprocess_v1Props,setbatchscreenprocess_v1Props] = React.useState<any>({})
  const [corporateaccountnumberdetailpop_v1,setcorporateaccountnumberdetailpop_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [corporateaccountnumberdetailpop_v1Props,setcorporateaccountnumberdetailpop_v1Props] = React.useState<any>({})
  const [transactionrepairscreen_v1,settransactionrepairscreen_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [transactionrepairscreen_v1Props,settransactionrepairscreen_v1Props] = React.useState<any>({})
  const [transactionmanagement_v1,settransactionmanagement_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [transactionmanagement_v1Props,settransactionmanagement_v1Props] = React.useState<any>({})
  const [commentscreen_v1,setcommentscreen_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [commentscreen_v1Props,setcommentscreen_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_combocurrencysearch_v1Props,setdfd_combocurrencysearch_v1Props] = React.useState<any>([])
  const [dfd_transaction_v1Props,setdfd_transaction_v1Props] = React.useState<any>([])
  const [dfd_beneficiarylistquery_v1Props,setdfd_beneficiarylistquery_v1Props] = React.useState<any>([])
  const [dfd_transaction_transactionproduct_v1Props,setdfd_transaction_transactionproduct_v1Props] = React.useState<any>([])
  const [dfd_trancodecombo_v1Props,setdfd_trancodecombo_v1Props] = React.useState<any>([])
  const [dfd_sourcebatchtran_v1Props,setdfd_sourcebatchtran_v1Props] = React.useState<any>([])
  const [dfd_chequescanquery_v1Props,setdfd_chequescanquery_v1Props] = React.useState<any>([])
  const [dfd_currencycombo_v1Props,setdfd_currencycombo_v1Props] = React.useState<any>([])
  const [dfd_commentlist_v1Props,setdfd_commentlist_v1Props] = React.useState<any>([])
  const [dfd_chequebindquery_v1Props,setdfd_chequebindquery_v1Props] = React.useState<any>([])
  const [dfd_transactionproductstatuscount_v1Props,setdfd_transactionproductstatuscount_v1Props] = React.useState<any>([])
  const [dfd_journey_v1Props,setdfd_journey_v1Props] = React.useState<any>([])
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
    setoutbound_or_inbound5e076(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsearch14cf0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrefresh313d0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdownloadcb505(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnew_payment7f5db(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_view_all3cde3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_view_all54da6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_view_all4fb9e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_view_all25d70(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_view_all88d6b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_view_all19d14(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_view_all4c6e6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_view_allf383c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_view_allf1723(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_view_allc0a46(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_view_all33724(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_view_all82afd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_view_all47e6b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_view_allb0df6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_all_journeyd3ae9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_failure_queue97022(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_failure_queuef9d2d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_failure_queue0af07(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_failure_queue1f621(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_failure_queue95d4e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_failure_queuea7246(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_failure_queued2c9d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_failure_queue2bbd0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_failure_queue57c4d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_failure_queue03c86(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_failure_queue12297(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_failure_queue42953(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_failure_queue09d7a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_failure_queue0aef8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfailure_queue_journeyc8638(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_success_queue7b672(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_operational_pending10a49(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_success_queue867c6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_success_queuebed59(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_success_queueda254(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_success_queue60480(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_success_queueaaeca(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_success_queuef8e88(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_success_queueb80d4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_success_queuec805b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_success_queue7c209(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_success_queueeddaf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_success_queue2f950(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_success_queue019a2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsuccess_queue_journey68ac9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_return_queued2ef4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_return_queue49935(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_return_queue9bc38(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_return_queue13566(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_return_queue2f324(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_return_queue21a57(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_return_queuec8b2c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_return_queue238cd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_return_queue13fec(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_return_queue958c9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_return_queuee5e11(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_return_queuebdabb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_return_queuef37f7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_return_queue95903(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setreturn_queue_journeycc9d3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbatch_name4ab83(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid11477(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_status26fe6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcount59dc8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalidate1f480(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setoperational_pending_journey1a1a5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrepair_button2845b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setverify_button78aaf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setprepare_button7760e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethold_all_button5cbf0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_operational_pendingc6e1e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_operational_pending5146b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_operational_pendingcd5d0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_operational_pending34b99(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_operational_pending70e3f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_operational_pendingf9a9c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_operational_pending108f5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_operational_pending2726a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_operational_pendingbce21(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_operational_pendinga8ff6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_operational_pending6ecd4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_operational_pending2ab87(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_operational_pending282bc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_operational_pending0df81(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setprocess_typee99d4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_process_statusc050f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_technical_pendinge0800(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_technical_pendingbc856(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_failure_queuec1013(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_failure_queue6e6de(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_technical_pending5e6cc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_technical_pending3c4aa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_technical_pending3e2c9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_failure_queuec41e5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_technical_pending1bc34(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_technical_pendingbc6bb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_technical_pending11fe0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_technical_pendinge182f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_technical_pending78349(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_technical_pending738a2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settech_pending_mk_retry_btn0fd3e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settech_pending_mk_chk_reject_btndfd7b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settech_pending_chk_approve_btn5d178(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settechnical_pending_journey6601c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalue_date_notification_pending59020(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account_notification_pendinga96df(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name_notification_pendingee481(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_currency_notification_pendingb069d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount_notification_pendingbeff7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_notification_pendingfcb3d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name_notification_pending68687(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_currency_notification_pending636bf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_amount_notification_pendingdbc46(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid_notification_pending3d655(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproduct_code_notification_pending704ca(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchannel_name_notification_pending80056(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setremittance_info_notification_pendinge8129(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_notification_pending3a57f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnotify_pending_mk_retry_btnddf2c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnotify_pending_chk_reject_btn2e87a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnotify_pending_chk_approve_btnc7900(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnotification_pending_journey33880(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settop_dividercf423(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_date787a1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdebtor_account_no4d280(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdebtor_name2a095(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreditor_account_no2a769(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpayment_currency76f22(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpayment_amount71057(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid99c55(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatusb4c12(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbottom_dividerd100e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsearch26ced(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setclearf5757(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrencyd650f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontrol_amount_vale28be5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setok23cf0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel42401(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settexta4f90(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcorporate_name_textdf674(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuser_name_textd5038(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbussines_date_text921d1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsource_name438dc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_sub_org_codeb4906(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_by98283(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbusiness_date9f2cf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setscan5d893(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsave34941(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setback7821f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account9248c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_named4c8f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_amount05946(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setacc_no_details2ad9b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchecknocf964(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setroutingno28bd8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckdigit98f9f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code5948f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccountnoa8be7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_customer_namee5472(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setclr_house_type_combobox5385e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidgetdd6c2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckbox07cf6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpre_btnb6bbc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnext_btn97503(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentviewer83cd1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdetails_text07dd0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontrol_amount_text9a06a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_amount_texta1784(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrecy_text16cae(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchequ_numer_textc543f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontrol_amount_valec2643(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settaotal_aount7ee8f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrency3c67c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnumber_chequeff887(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfile_name12a23(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvldode25618(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvldeasona2c45(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcmnts634f4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setis_valid6953a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_no85254(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_sort_code9f806(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code96bbf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_no870f5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setid00758(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_numberb9f13(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamountae891(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_date2b901(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatusb5faf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_byd9391(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmodified_by80122(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbenificiary_text9d96a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcrnamesearch3e52f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsearchc8758(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setben_divider33ac0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    seticon9216f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_holder_name50d62(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_numberf0394(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirm_dividerc881f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel_button690e6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirm_button32510(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settext38778(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcorporate_name_textcfb53(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuser_name_text93dfd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbussines_date_textdc688(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_sub_org_code702ea(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsource_namebd0ff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_bybc54e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbusiness_datea1572(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setback15d50(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsave910d5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsignature6b574(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdigitalstamp95fc5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_accountcfde3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name5b716(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount611e0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setacc_no_details625b1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setchecknob551c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setroutingnoe9033(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckdigit35901(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code01360(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account955c6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name3871c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckboxa7be4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsignature_screen8ed0c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuidd922b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentviewer19291(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid8a8fc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_idc5928(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_number0b1ae(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus022d4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setclr_house_type_combobox677a8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcmta3d92(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalidation6828e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setis_valid368eb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_no61ab1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_bank_code6dfe3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code97c6d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account2caac(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcomments06784(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setid827fc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_numberc49df(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamountb0c9f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_date2669c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatusc4547(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_bya8f33(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmodified_by89e5b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settext5dc9a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcorporate_name_text98ae2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuser_name_textfed90(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbussines_date_textfefcb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsource_namec5b09(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_sub_org_codec1ce0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_by0d20a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbusiness_date35b62(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapprove0be00(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setrejecta5f53(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_to_maker0e22f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethold_brn4f9c1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel63f5d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account22ad9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_name211e1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamountadcb0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setacc_no_details15a83(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_no409c3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_bank_codecc791(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_digit405e7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code7b520(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_account482d0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_name77e0c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckbox0002d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuidc486a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentviewer4b522(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setuuid362d3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_id3d41f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_number81cb2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatuscc5a1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcmnts554b7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setis_valid363b1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_no00aea(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdr_sort_codef02d2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settran_code04441(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_no4713b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setid9d96f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcr_account_number94997(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount35017(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_date305a4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus170a2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreated_by8507a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmodified_by4ae13(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextarea8373f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcomment_cancel47b4b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsend_to_maker_save0372f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidget8d825(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        settran_main_group1dc7f({}) 
    settran_main_group1dc7fProps({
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
        settran_tab_group08b64({}) 
    settran_tab_group08b64Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "outbound_or_inbound",
            "search",
            "refresh",
            "download",
            "new_payment",
      ]
      }) 
        setview_all_tab4a963({}) 
    setview_all_tab4a963Props({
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
    
    setview_all_tablec9e87([]) 
    setview_all_tablec9e87Props({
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
        setview_all_journey_group67ce4({}) 
    setview_all_journey_group67ce4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "view_all_journey",
      ]
      }) 
        setfailure_queue_tab69f01({}) 
    setfailure_queue_tab69f01Props({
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
    
    setfailure_queue_tablea476f([]) 
    setfailure_queue_tablea476fProps({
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
        setfailure_queue_journey_group36aba({}) 
    setfailure_queue_journey_group36abaProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "failure_queue_journey",
      ]
      }) 
        setsuccess_queue_tabef582({}) 
    setsuccess_queue_tabef582Props({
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
    
    setsuccess_queue_table63aae([]) 
    setsuccess_queue_table63aaeProps({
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
        setsuccess_queue_journey_group755eb({}) 
    setsuccess_queue_journey_group755ebProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "success_queue_journey",
      ]
      }) 
        setreturn_queue_tab5611e({}) 
    setreturn_queue_tab5611eProps({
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
    
    setreturn_queue_table267f0([]) 
    setreturn_queue_table267f0Props({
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
        setreturn_queue_journey_group92c55({}) 
    setreturn_queue_journey_group92c55Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "return_queue_journey",
      ]
      }) 
        setoperational_pending_tab67331({}) 
    setoperational_pending_tab67331Props({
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
        settran_tablebf33f({}) 
    settran_tablebf33fProps({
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
    
    setvgph_source_main4eeb1([]) 
    setvgph_source_main4eeb1Props({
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
        setoperational_pending_journey_group63667({}) 
    setoperational_pending_journey_group63667Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "vgphstm_uuid",
      ]
      }) 
        setprepare_btn_groupc141e({}) 
    setprepare_btn_groupc141eProps({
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
        setdynamicactionseb6b1({}) 
    setdynamicactionseb6b1Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "repair_button",
            "verify_button",
            "prepare_button",
            "hold_all_button",
      ]
      }) 
    
    setoperational_pending_table0a253([]) 
    setoperational_pending_table0a253Props({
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
        settechnical_pending_tab0b23f({}) 
    settechnical_pending_tab0b23fProps({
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
    
    settechnical_pending_table84f30([]) 
    settechnical_pending_table84f30Props({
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
        settechnical_pending_journey_groupe4f03({}) 
    settechnical_pending_journey_groupe4f03Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "technical_pending_journey",
      ]
      }) 
        setnotification_pending_tabac197({}) 
    setnotification_pending_tabac197Props({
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
    
    setnotification_pending_tablebf98e([]) 
    setnotification_pending_tablebf98eProps({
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
        setnotification_pending_journey_group85aa9({}) 
    setnotification_pending_journey_group85aa9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "notification_pending_journey",
      ]
      }) 
        setmain_group2004e({}) 
    setmain_group2004eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "top_divider",
            "trs_created_date",
            "dr_account",
            "dr_name",
            "cr_account",
            "payment_currency",
            "payment_currency",
            "dr_amount",
            "uuid",
            "status",
            "bottom_divider",
            "search",
            "clear",
      ]
      }) 
        setretrieval_req_admi006_maingroupb3001({}) 
    setretrieval_req_admi006_maingroupb3001Props({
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
        setretrievalrequestsubgroup93f48({}) 
    setretrievalrequestsubgroup93f48Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "currency",
            "currency",
            "control_amount_vale",
      ]
      }) 
        setdynamicactions3e91b({}) 
    setdynamicactions3e91bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "ok",
            "cancel",
      ]
      }) 
        setgroupb130a({}) 
    setgroupb130aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "source_name",
            "trs_sub_org_code",
            "trs_created_by",
            "business_date",
      ]
      }) 
        setheader_group6dfa8({}) 
    setheader_group6dfa8Props({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
      ]
      }) 
        settransaction_tab_group0425e({}) 
    settransaction_tab_group0425eProps({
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
        setdynamic_button_group6b08b({}) 
    setdynamic_button_group6b08bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "scan",
            "save",
            "back",
      ]
      }) 
        setcheque_infof6f5d({}) 
    setcheque_infof6f5dProps({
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
        setcheque_info_grp7d02f({}) 
    setcheque_info_grp7d02fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "dr_amount",
            "acc_no_details",
            "checkno",
            "routingno",
            "checkdigit",
            "tran_code",
            "tran_code",
            "accountno",
            "dr_name",
            "clr_house_type_combobox",
            "customwidget",
            "endorse",
      ]
      }) 
        setcheck_scan_group32fc0({}) 
    setcheck_scan_group32fc0Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "pre_btn",
            "next_btn",
            "documentviewer",
      ]
      }) 
        setdetails_groupbe5be({}) 
    setdetails_groupbe5beProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "details_text",
      ]
      }) 
        setdetails_info325a6({}) 
    setdetails_info325a6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "control_amount_text",
            "total_amount_text",
            "currecy_text",
            "chequ_numer_text",
            "settlement_date",
            "dr_account",
            "dr_bank_code",
            "dr_name",
      ]
      }) 
        setcheque_info_groupf9709({}) 
    setcheque_info_groupf9709Props({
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
        setcheque_info_tab_groupe95c3({}) 
    setcheque_info_tab_groupe95c3Props({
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
        setfailuers_tab_headerc581d({}) 
    setfailuers_tab_headerc581dProps({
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
    
    setfailuers_tableeb197([]) 
    setfailuers_tableeb197Props({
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
        setvaildation_list64677({}) 
    setvaildation_list64677Props({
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
    
    setvaildation_table6a149([]) 
    setvaildation_table6a149Props({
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
        setcomment_ist501b2({}) 
    setcomment_ist501b2Props({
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
    
    setcomment_table9febb([]) 
    setcomment_table9febbProps({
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
        settran_info0d144({}) 
    settran_info0d144Props({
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
        settran_info_group8208b({}) 
    settran_info_group8208bProps({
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
    
    settran_info_tablefb8c4([]) 
    settran_info_tablefb8c4Props({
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
        setrejected_info2a86d({}) 
    setrejected_info2a86dProps({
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
        setreject_info31645({}) 
    setreject_info31645Props({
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
    
    setrejected_info_listbfa34([]) 
    setrejected_info_listbfa34Props({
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
        setbeneficiary_list_group01b7b({}) 
    setbeneficiary_list_group01b7bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "benificiary_text",
            "cr_name",
            "search",
            "ben_divider",
            "confirm_divider",
            "cancel_button",
            "confirm_button",
      ]
      }) 
        setben_list_groupeba87({}) 
    setben_list_groupeba87Props({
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
        setbenc_group01484({}) 
    setbenc_group01484Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "icon",
            "cr_name",
            "cr_account",
      ]
      }) 
        setgroup56f6c({}) 
    setgroup56f6cProps({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
            "trs_sub_org_code",
            "source_name",
            "trs_created_by",
            "business_date",
      ]
      }) 
        settransaction_tab_group281e7({}) 
    settransaction_tab_group281e7Props({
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
        setdynamic_button_group08eab({}) 
    setdynamic_button_group08eabProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "back",
            "save",
            "signature",
            "digitalstamp",
      ]
      }) 
        setcheque_infoa32be({}) 
    setcheque_infoa32beProps({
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
        setcheque_info_grp6197e({}) 
    setcheque_info_grp6197eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "dr_amount",
            "acc_no_details",
            "checkno",
            "dr_bank_code",
            "checkdigit",
            "tran_code",
            "tran_code",
            "tran_code",
            "dr_account",
            "dr_name",
            "checkbox",
            "signature_screen",
            "uuid",
      ]
      }) 
        setcheck_scan_groupfd764({}) 
    setcheck_scan_groupfd764Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "arrayurl",
      ]
      }) 
        setcheque_info_group81049({}) 
    setcheque_info_group81049Props({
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
        setcheque_info_tab_group0db8b({}) 
    setcheque_info_tab_group0db8bProps({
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
        settran_ist1bee3({}) 
    settran_ist1bee3Props({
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
    
    settran_table31382([]) 
    settran_table31382Props({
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
        setcomment_list0c406({}) 
    setcomment_list0c406Props({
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
    
    setcomment_table44dab([]) 
    setcomment_table44dabProps({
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
        setvalidation_list36586({}) 
    setvalidation_list36586Props({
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
    
    setvalidation_tablea1518([]) 
    setvalidation_tablea1518Props({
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
        settran_infoc1a60({}) 
    settran_infoc1a60Props({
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
        settran_info_group1842f({}) 
    settran_info_group1842fProps({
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
    
    settran_info_table1bad5([]) 
    settran_info_table1bad5Props({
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
        setcomment_info3a34a({}) 
    setcomment_info3a34aProps({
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
        setcmt_info_group83d20({}) 
    setcmt_info_group83d20Props({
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
    
    setcmt_info_table23e1f([]) 
    setcmt_info_table23e1fProps({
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
        setrejected_info005b2({}) 
    setrejected_info005b2Props({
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
        setreject_info89772({}) 
    setreject_info89772Props({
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
    
    setrejected_info_list54c06([]) 
    setrejected_info_list54c06Props({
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
        setgroup0a16c({}) 
    setgroup0a16cProps({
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
            "corporate_name_text",
            "user_name_text",
            "bussines_date_text",
            "source_name",
            "trs_sub_org_code",
            "trs_created_by",
            "business_date",
      ]
      }) 
        settransaction_tab_group55713({}) 
    settransaction_tab_group55713Props({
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
        setdynamic_button_group023b8({}) 
    setdynamic_button_group023b8Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "approve",
            "reject",
            "send_to_maker",
            "hold_brn",
            "cancel",
      ]
      }) 
        setcheque_infof37da({}) 
    setcheque_infof37daProps({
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
        setcheque_info_grpaf3b6({}) 
    setcheque_info_grpaf3b6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cr_account",
            "cr_name",
            "cr_amount",
            "acc_no_details",
            "check_no",
            "dr_bank_code",
            "check_digit",
            "tran_code",
            "tran_code",
            "tran_code",
            "dr_account",
            "dr_name",
            "checkbox",
            "uuid",
      ]
      }) 
        setcheck_scan_groupb3bc5({}) 
    setcheck_scan_groupb3bc5Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "arrayurl",
      ]
      }) 
        setcheque_info_group6a981({}) 
    setcheque_info_group6a981Props({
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
        setcheque_info_tab_groupb732b({}) 
    setcheque_info_tab_groupb732bProps({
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
        settran_tabdce41({}) 
    settran_tabdce41Props({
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
    
    settran_table1e1a3([]) 
    settran_table1e1a3Props({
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
        setcomment_ist49399({}) 
    setcomment_ist49399Props({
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
    
    setvaildation_table15c4a([]) 
    setvaildation_table15c4aProps({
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
        settran_infobe732({}) 
    settran_infobe732Props({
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
        settran_info_groupf89c3({}) 
    settran_info_groupf89c3Props({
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
    
    settran_info_tablea99c0([]) 
    settran_info_tablea99c0Props({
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
        setrejected_infode532({}) 
    setrejected_infode532Props({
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
        setreject_infoefea4({}) 
    setreject_infoefea4Props({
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
    
    setrejected_info_list2143b([]) 
    setrejected_info_list2143bProps({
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
        setcomment_groupdc9af({}) 
    setcomment_groupdc9afProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "textarea",
            "customwidget",
      ]
      }) 
        setdynamicactionsaac7b({}) 
    setdynamicactionsaac7bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "comment_cancel",
            "send_to_maker_save",
      ]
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
        tran_main_group1dc7f, 
        settran_main_group1dc7f,
        tran_main_group1dc7fProps, 
        settran_main_group1dc7fProps,
        tran_tab_group08b64, 
        settran_tab_group08b64,
        tran_tab_group08b64Props, 
        settran_tab_group08b64Props,
        view_all_tab4a963, 
        setview_all_tab4a963,
        view_all_tab4a963Props, 
        setview_all_tab4a963Props,
        view_all_tablec9e87, 
        setview_all_tablec9e87,
        view_all_tablec9e87Props, 
        setview_all_tablec9e87Props,
        view_all_journey_group67ce4, 
        setview_all_journey_group67ce4,
        view_all_journey_group67ce4Props, 
        setview_all_journey_group67ce4Props,
        failure_queue_tab69f01, 
        setfailure_queue_tab69f01,
        failure_queue_tab69f01Props, 
        setfailure_queue_tab69f01Props,
        failure_queue_tablea476f, 
        setfailure_queue_tablea476f,
        failure_queue_tablea476fProps, 
        setfailure_queue_tablea476fProps,
        failure_queue_journey_group36aba, 
        setfailure_queue_journey_group36aba,
        failure_queue_journey_group36abaProps, 
        setfailure_queue_journey_group36abaProps,
        success_queue_tabef582, 
        setsuccess_queue_tabef582,
        success_queue_tabef582Props, 
        setsuccess_queue_tabef582Props,
        success_queue_table63aae, 
        setsuccess_queue_table63aae,
        success_queue_table63aaeProps, 
        setsuccess_queue_table63aaeProps,
        success_queue_journey_group755eb, 
        setsuccess_queue_journey_group755eb,
        success_queue_journey_group755ebProps, 
        setsuccess_queue_journey_group755ebProps,
        return_queue_tab5611e, 
        setreturn_queue_tab5611e,
        return_queue_tab5611eProps, 
        setreturn_queue_tab5611eProps,
        return_queue_table267f0, 
        setreturn_queue_table267f0,
        return_queue_table267f0Props, 
        setreturn_queue_table267f0Props,
        return_queue_journey_group92c55, 
        setreturn_queue_journey_group92c55,
        return_queue_journey_group92c55Props, 
        setreturn_queue_journey_group92c55Props,
        operational_pending_tab67331, 
        setoperational_pending_tab67331,
        operational_pending_tab67331Props, 
        setoperational_pending_tab67331Props,
        tran_tablebf33f, 
        settran_tablebf33f,
        tran_tablebf33fProps, 
        settran_tablebf33fProps,
        vgph_source_main4eeb1, 
        setvgph_source_main4eeb1,
        vgph_source_main4eeb1Props, 
        setvgph_source_main4eeb1Props,
        operational_pending_journey_group63667, 
        setoperational_pending_journey_group63667,
        operational_pending_journey_group63667Props, 
        setoperational_pending_journey_group63667Props,
        prepare_btn_groupc141e, 
        setprepare_btn_groupc141e,
        prepare_btn_groupc141eProps, 
        setprepare_btn_groupc141eProps,
        dynamicactionseb6b1, 
        setdynamicactionseb6b1,
        dynamicactionseb6b1Props, 
        setdynamicactionseb6b1Props,
        operational_pending_table0a253, 
        setoperational_pending_table0a253,
        operational_pending_table0a253Props, 
        setoperational_pending_table0a253Props,
        technical_pending_tab0b23f, 
        settechnical_pending_tab0b23f,
        technical_pending_tab0b23fProps, 
        settechnical_pending_tab0b23fProps,
        technical_pending_table84f30, 
        settechnical_pending_table84f30,
        technical_pending_table84f30Props, 
        settechnical_pending_table84f30Props,
        technical_pending_journey_groupe4f03, 
        settechnical_pending_journey_groupe4f03,
        technical_pending_journey_groupe4f03Props, 
        settechnical_pending_journey_groupe4f03Props,
        notification_pending_tabac197, 
        setnotification_pending_tabac197,
        notification_pending_tabac197Props, 
        setnotification_pending_tabac197Props,
        notification_pending_tablebf98e, 
        setnotification_pending_tablebf98e,
        notification_pending_tablebf98eProps, 
        setnotification_pending_tablebf98eProps,
        notification_pending_journey_group85aa9, 
        setnotification_pending_journey_group85aa9,
        notification_pending_journey_group85aa9Props, 
        setnotification_pending_journey_group85aa9Props,
        main_group2004e, 
        setmain_group2004e,
        main_group2004eProps, 
        setmain_group2004eProps,
        retrieval_req_admi006_maingroupb3001, 
        setretrieval_req_admi006_maingroupb3001,
        retrieval_req_admi006_maingroupb3001Props, 
        setretrieval_req_admi006_maingroupb3001Props,
        retrievalrequestsubgroup93f48, 
        setretrievalrequestsubgroup93f48,
        retrievalrequestsubgroup93f48Props, 
        setretrievalrequestsubgroup93f48Props,
        dynamicactions3e91b, 
        setdynamicactions3e91b,
        dynamicactions3e91bProps, 
        setdynamicactions3e91bProps,
        groupb130a, 
        setgroupb130a,
        groupb130aProps, 
        setgroupb130aProps,
        header_group6dfa8, 
        setheader_group6dfa8,
        header_group6dfa8Props, 
        setheader_group6dfa8Props,
        transaction_tab_group0425e, 
        settransaction_tab_group0425e,
        transaction_tab_group0425eProps, 
        settransaction_tab_group0425eProps,
        dynamic_button_group6b08b, 
        setdynamic_button_group6b08b,
        dynamic_button_group6b08bProps, 
        setdynamic_button_group6b08bProps,
        cheque_infof6f5d, 
        setcheque_infof6f5d,
        cheque_infof6f5dProps, 
        setcheque_infof6f5dProps,
        cheque_info_grp7d02f, 
        setcheque_info_grp7d02f,
        cheque_info_grp7d02fProps, 
        setcheque_info_grp7d02fProps,
        check_scan_group32fc0, 
        setcheck_scan_group32fc0,
        check_scan_group32fc0Props, 
        setcheck_scan_group32fc0Props,
        details_groupbe5be, 
        setdetails_groupbe5be,
        details_groupbe5beProps, 
        setdetails_groupbe5beProps,
        details_info325a6, 
        setdetails_info325a6,
        details_info325a6Props, 
        setdetails_info325a6Props,
        cheque_info_groupf9709, 
        setcheque_info_groupf9709,
        cheque_info_groupf9709Props, 
        setcheque_info_groupf9709Props,
        cheque_info_tab_groupe95c3, 
        setcheque_info_tab_groupe95c3,
        cheque_info_tab_groupe95c3Props, 
        setcheque_info_tab_groupe95c3Props,
        failuers_tab_headerc581d, 
        setfailuers_tab_headerc581d,
        failuers_tab_headerc581dProps, 
        setfailuers_tab_headerc581dProps,
        failuers_tableeb197, 
        setfailuers_tableeb197,
        failuers_tableeb197Props, 
        setfailuers_tableeb197Props,
        vaildation_list64677, 
        setvaildation_list64677,
        vaildation_list64677Props, 
        setvaildation_list64677Props,
        vaildation_table6a149, 
        setvaildation_table6a149,
        vaildation_table6a149Props, 
        setvaildation_table6a149Props,
        comment_ist501b2, 
        setcomment_ist501b2,
        comment_ist501b2Props, 
        setcomment_ist501b2Props,
        comment_table9febb, 
        setcomment_table9febb,
        comment_table9febbProps, 
        setcomment_table9febbProps,
        tran_info0d144, 
        settran_info0d144,
        tran_info0d144Props, 
        settran_info0d144Props,
        tran_info_group8208b, 
        settran_info_group8208b,
        tran_info_group8208bProps, 
        settran_info_group8208bProps,
        tran_info_tablefb8c4, 
        settran_info_tablefb8c4,
        tran_info_tablefb8c4Props, 
        settran_info_tablefb8c4Props,
        rejected_info2a86d, 
        setrejected_info2a86d,
        rejected_info2a86dProps, 
        setrejected_info2a86dProps,
        reject_info31645, 
        setreject_info31645,
        reject_info31645Props, 
        setreject_info31645Props,
        rejected_info_listbfa34, 
        setrejected_info_listbfa34,
        rejected_info_listbfa34Props, 
        setrejected_info_listbfa34Props,
        beneficiary_list_group01b7b, 
        setbeneficiary_list_group01b7b,
        beneficiary_list_group01b7bProps, 
        setbeneficiary_list_group01b7bProps,
        ben_list_groupeba87, 
        setben_list_groupeba87,
        ben_list_groupeba87Props, 
        setben_list_groupeba87Props,
        benc_group01484, 
        setbenc_group01484,
        benc_group01484Props, 
        setbenc_group01484Props,
        group56f6c, 
        setgroup56f6c,
        group56f6cProps, 
        setgroup56f6cProps,
        transaction_tab_group281e7, 
        settransaction_tab_group281e7,
        transaction_tab_group281e7Props, 
        settransaction_tab_group281e7Props,
        dynamic_button_group08eab, 
        setdynamic_button_group08eab,
        dynamic_button_group08eabProps, 
        setdynamic_button_group08eabProps,
        cheque_infoa32be, 
        setcheque_infoa32be,
        cheque_infoa32beProps, 
        setcheque_infoa32beProps,
        cheque_info_grp6197e, 
        setcheque_info_grp6197e,
        cheque_info_grp6197eProps, 
        setcheque_info_grp6197eProps,
        check_scan_groupfd764, 
        setcheck_scan_groupfd764,
        check_scan_groupfd764Props, 
        setcheck_scan_groupfd764Props,
        cheque_info_group81049, 
        setcheque_info_group81049,
        cheque_info_group81049Props, 
        setcheque_info_group81049Props,
        cheque_info_tab_group0db8b, 
        setcheque_info_tab_group0db8b,
        cheque_info_tab_group0db8bProps, 
        setcheque_info_tab_group0db8bProps,
        tran_ist1bee3, 
        settran_ist1bee3,
        tran_ist1bee3Props, 
        settran_ist1bee3Props,
        tran_table31382, 
        settran_table31382,
        tran_table31382Props, 
        settran_table31382Props,
        comment_list0c406, 
        setcomment_list0c406,
        comment_list0c406Props, 
        setcomment_list0c406Props,
        comment_table44dab, 
        setcomment_table44dab,
        comment_table44dabProps, 
        setcomment_table44dabProps,
        validation_list36586, 
        setvalidation_list36586,
        validation_list36586Props, 
        setvalidation_list36586Props,
        validation_tablea1518, 
        setvalidation_tablea1518,
        validation_tablea1518Props, 
        setvalidation_tablea1518Props,
        tran_infoc1a60, 
        settran_infoc1a60,
        tran_infoc1a60Props, 
        settran_infoc1a60Props,
        tran_info_group1842f, 
        settran_info_group1842f,
        tran_info_group1842fProps, 
        settran_info_group1842fProps,
        tran_info_table1bad5, 
        settran_info_table1bad5,
        tran_info_table1bad5Props, 
        settran_info_table1bad5Props,
        comment_info3a34a, 
        setcomment_info3a34a,
        comment_info3a34aProps, 
        setcomment_info3a34aProps,
        cmt_info_group83d20, 
        setcmt_info_group83d20,
        cmt_info_group83d20Props, 
        setcmt_info_group83d20Props,
        cmt_info_table23e1f, 
        setcmt_info_table23e1f,
        cmt_info_table23e1fProps, 
        setcmt_info_table23e1fProps,
        rejected_info005b2, 
        setrejected_info005b2,
        rejected_info005b2Props, 
        setrejected_info005b2Props,
        reject_info89772, 
        setreject_info89772,
        reject_info89772Props, 
        setreject_info89772Props,
        rejected_info_list54c06, 
        setrejected_info_list54c06,
        rejected_info_list54c06Props, 
        setrejected_info_list54c06Props,
        group0a16c, 
        setgroup0a16c,
        group0a16cProps, 
        setgroup0a16cProps,
        transaction_tab_group55713, 
        settransaction_tab_group55713,
        transaction_tab_group55713Props, 
        settransaction_tab_group55713Props,
        dynamic_button_group023b8, 
        setdynamic_button_group023b8,
        dynamic_button_group023b8Props, 
        setdynamic_button_group023b8Props,
        cheque_infof37da, 
        setcheque_infof37da,
        cheque_infof37daProps, 
        setcheque_infof37daProps,
        cheque_info_grpaf3b6, 
        setcheque_info_grpaf3b6,
        cheque_info_grpaf3b6Props, 
        setcheque_info_grpaf3b6Props,
        check_scan_groupb3bc5, 
        setcheck_scan_groupb3bc5,
        check_scan_groupb3bc5Props, 
        setcheck_scan_groupb3bc5Props,
        cheque_info_group6a981, 
        setcheque_info_group6a981,
        cheque_info_group6a981Props, 
        setcheque_info_group6a981Props,
        cheque_info_tab_groupb732b, 
        setcheque_info_tab_groupb732b,
        cheque_info_tab_groupb732bProps, 
        setcheque_info_tab_groupb732bProps,
        tran_tabdce41, 
        settran_tabdce41,
        tran_tabdce41Props, 
        settran_tabdce41Props,
        tran_table1e1a3, 
        settran_table1e1a3,
        tran_table1e1a3Props, 
        settran_table1e1a3Props,
        comment_ist49399, 
        setcomment_ist49399,
        comment_ist49399Props, 
        setcomment_ist49399Props,
        vaildation_table15c4a, 
        setvaildation_table15c4a,
        vaildation_table15c4aProps, 
        setvaildation_table15c4aProps,
        tran_infobe732, 
        settran_infobe732,
        tran_infobe732Props, 
        settran_infobe732Props,
        tran_info_groupf89c3, 
        settran_info_groupf89c3,
        tran_info_groupf89c3Props, 
        settran_info_groupf89c3Props,
        tran_info_tablea99c0, 
        settran_info_tablea99c0,
        tran_info_tablea99c0Props, 
        settran_info_tablea99c0Props,
        rejected_infode532, 
        setrejected_infode532,
        rejected_infode532Props, 
        setrejected_infode532Props,
        reject_infoefea4, 
        setreject_infoefea4,
        reject_infoefea4Props, 
        setreject_infoefea4Props,
        rejected_info_list2143b, 
        setrejected_info_list2143b,
        rejected_info_list2143bProps, 
        setrejected_info_list2143bProps,
        comment_groupdc9af, 
        setcomment_groupdc9af,
        comment_groupdc9afProps, 
        setcomment_groupdc9afProps,
        dynamicactionsaac7b, 
        setdynamicactionsaac7b,
        dynamicactionsaac7bProps, 
        setdynamicactionsaac7bProps,
        outbound_or_inbound5e076,
        setoutbound_or_inbound5e076, 
        outbound_or_inbound5e076Props,
        setoutbound_or_inbound5e076Props,
        search14cf0,
        setsearch14cf0, 
        search14cf0Props,
        setsearch14cf0Props,
        refresh313d0,
        setrefresh313d0, 
        refresh313d0Props,
        setrefresh313d0Props,
        downloadcb505,
        setdownloadcb505, 
        downloadcb505Props,
        setdownloadcb505Props,
        new_payment7f5db,
        setnew_payment7f5db, 
        new_payment7f5dbProps,
        setnew_payment7f5dbProps,
        value_date_view_all3cde3,
        setvalue_date_view_all3cde3, 
        value_date_view_all3cde3Props,
        setvalue_date_view_all3cde3Props,
        dr_account_view_all54da6,
        setdr_account_view_all54da6, 
        dr_account_view_all54da6Props,
        setdr_account_view_all54da6Props,
        dr_name_view_all4fb9e,
        setdr_name_view_all4fb9e, 
        dr_name_view_all4fb9eProps,
        setdr_name_view_all4fb9eProps,
        dr_currency_view_all25d70,
        setdr_currency_view_all25d70, 
        dr_currency_view_all25d70Props,
        setdr_currency_view_all25d70Props,
        dr_amount_view_all88d6b,
        setdr_amount_view_all88d6b, 
        dr_amount_view_all88d6bProps,
        setdr_amount_view_all88d6bProps,
        cr_account_view_all19d14,
        setcr_account_view_all19d14, 
        cr_account_view_all19d14Props,
        setcr_account_view_all19d14Props,
        cr_name_view_all4c6e6,
        setcr_name_view_all4c6e6, 
        cr_name_view_all4c6e6Props,
        setcr_name_view_all4c6e6Props,
        cr_currency_view_allf383c,
        setcr_currency_view_allf383c, 
        cr_currency_view_allf383cProps,
        setcr_currency_view_allf383cProps,
        cr_amount_view_allf1723,
        setcr_amount_view_allf1723, 
        cr_amount_view_allf1723Props,
        setcr_amount_view_allf1723Props,
        uuid_view_allc0a46,
        setuuid_view_allc0a46, 
        uuid_view_allc0a46Props,
        setuuid_view_allc0a46Props,
        channel_name_view_all33724,
        setchannel_name_view_all33724, 
        channel_name_view_all33724Props,
        setchannel_name_view_all33724Props,
        remittance_info_view_all82afd,
        setremittance_info_view_all82afd, 
        remittance_info_view_all82afdProps,
        setremittance_info_view_all82afdProps,
        status_view_all47e6b,
        setstatus_view_all47e6b, 
        status_view_all47e6bProps,
        setstatus_view_all47e6bProps,
        product_code_view_allb0df6,
        setproduct_code_view_allb0df6, 
        product_code_view_allb0df6Props,
        setproduct_code_view_allb0df6Props,
        view_all_journeyd3ae9,
        setview_all_journeyd3ae9, 
        view_all_journeyd3ae9Props,
        setview_all_journeyd3ae9Props,
        value_date_failure_queue97022,
        setvalue_date_failure_queue97022, 
        value_date_failure_queue97022Props,
        setvalue_date_failure_queue97022Props,
        dr_account_failure_queuef9d2d,
        setdr_account_failure_queuef9d2d, 
        dr_account_failure_queuef9d2dProps,
        setdr_account_failure_queuef9d2dProps,
        dr_name_failure_queue0af07,
        setdr_name_failure_queue0af07, 
        dr_name_failure_queue0af07Props,
        setdr_name_failure_queue0af07Props,
        dr_currency_failure_queue1f621,
        setdr_currency_failure_queue1f621, 
        dr_currency_failure_queue1f621Props,
        setdr_currency_failure_queue1f621Props,
        dr_amount_failure_queue95d4e,
        setdr_amount_failure_queue95d4e, 
        dr_amount_failure_queue95d4eProps,
        setdr_amount_failure_queue95d4eProps,
        cr_account_failure_queuea7246,
        setcr_account_failure_queuea7246, 
        cr_account_failure_queuea7246Props,
        setcr_account_failure_queuea7246Props,
        cr_name_failure_queued2c9d,
        setcr_name_failure_queued2c9d, 
        cr_name_failure_queued2c9dProps,
        setcr_name_failure_queued2c9dProps,
        cr_currency_failure_queue2bbd0,
        setcr_currency_failure_queue2bbd0, 
        cr_currency_failure_queue2bbd0Props,
        setcr_currency_failure_queue2bbd0Props,
        cr_amount_failure_queue57c4d,
        setcr_amount_failure_queue57c4d, 
        cr_amount_failure_queue57c4dProps,
        setcr_amount_failure_queue57c4dProps,
        uuid_failure_queue03c86,
        setuuid_failure_queue03c86, 
        uuid_failure_queue03c86Props,
        setuuid_failure_queue03c86Props,
        product_code_failure_queue12297,
        setproduct_code_failure_queue12297, 
        product_code_failure_queue12297Props,
        setproduct_code_failure_queue12297Props,
        channel_name_failure_queue42953,
        setchannel_name_failure_queue42953, 
        channel_name_failure_queue42953Props,
        setchannel_name_failure_queue42953Props,
        remittance_info_failure_queue09d7a,
        setremittance_info_failure_queue09d7a, 
        remittance_info_failure_queue09d7aProps,
        setremittance_info_failure_queue09d7aProps,
        status_failure_queue0aef8,
        setstatus_failure_queue0aef8, 
        status_failure_queue0aef8Props,
        setstatus_failure_queue0aef8Props,
        failure_queue_journeyc8638,
        setfailure_queue_journeyc8638, 
        failure_queue_journeyc8638Props,
        setfailure_queue_journeyc8638Props,
        value_date_success_queue7b672,
        setvalue_date_success_queue7b672, 
        value_date_success_queue7b672Props,
        setvalue_date_success_queue7b672Props,
        dr_account_operational_pending10a49,
        setdr_account_operational_pending10a49, 
        dr_account_operational_pending10a49Props,
        setdr_account_operational_pending10a49Props,
        dr_name_success_queue867c6,
        setdr_name_success_queue867c6, 
        dr_name_success_queue867c6Props,
        setdr_name_success_queue867c6Props,
        dr_currency_success_queuebed59,
        setdr_currency_success_queuebed59, 
        dr_currency_success_queuebed59Props,
        setdr_currency_success_queuebed59Props,
        dr_amount_success_queueda254,
        setdr_amount_success_queueda254, 
        dr_amount_success_queueda254Props,
        setdr_amount_success_queueda254Props,
        cr_account_success_queue60480,
        setcr_account_success_queue60480, 
        cr_account_success_queue60480Props,
        setcr_account_success_queue60480Props,
        cr_name_success_queueaaeca,
        setcr_name_success_queueaaeca, 
        cr_name_success_queueaaecaProps,
        setcr_name_success_queueaaecaProps,
        cr_currency_success_queuef8e88,
        setcr_currency_success_queuef8e88, 
        cr_currency_success_queuef8e88Props,
        setcr_currency_success_queuef8e88Props,
        cr_amount_success_queueb80d4,
        setcr_amount_success_queueb80d4, 
        cr_amount_success_queueb80d4Props,
        setcr_amount_success_queueb80d4Props,
        uuid_success_queuec805b,
        setuuid_success_queuec805b, 
        uuid_success_queuec805bProps,
        setuuid_success_queuec805bProps,
        product_code_success_queue7c209,
        setproduct_code_success_queue7c209, 
        product_code_success_queue7c209Props,
        setproduct_code_success_queue7c209Props,
        channel_name_success_queueeddaf,
        setchannel_name_success_queueeddaf, 
        channel_name_success_queueeddafProps,
        setchannel_name_success_queueeddafProps,
        remittance_info_success_queue2f950,
        setremittance_info_success_queue2f950, 
        remittance_info_success_queue2f950Props,
        setremittance_info_success_queue2f950Props,
        status_success_queue019a2,
        setstatus_success_queue019a2, 
        status_success_queue019a2Props,
        setstatus_success_queue019a2Props,
        success_queue_journey68ac9,
        setsuccess_queue_journey68ac9, 
        success_queue_journey68ac9Props,
        setsuccess_queue_journey68ac9Props,
        value_date_return_queued2ef4,
        setvalue_date_return_queued2ef4, 
        value_date_return_queued2ef4Props,
        setvalue_date_return_queued2ef4Props,
        dr_account_return_queue49935,
        setdr_account_return_queue49935, 
        dr_account_return_queue49935Props,
        setdr_account_return_queue49935Props,
        dr_name_return_queue9bc38,
        setdr_name_return_queue9bc38, 
        dr_name_return_queue9bc38Props,
        setdr_name_return_queue9bc38Props,
        dr_currency_return_queue13566,
        setdr_currency_return_queue13566, 
        dr_currency_return_queue13566Props,
        setdr_currency_return_queue13566Props,
        dr_amount_return_queue2f324,
        setdr_amount_return_queue2f324, 
        dr_amount_return_queue2f324Props,
        setdr_amount_return_queue2f324Props,
        cr_account_return_queue21a57,
        setcr_account_return_queue21a57, 
        cr_account_return_queue21a57Props,
        setcr_account_return_queue21a57Props,
        cr_name_return_queuec8b2c,
        setcr_name_return_queuec8b2c, 
        cr_name_return_queuec8b2cProps,
        setcr_name_return_queuec8b2cProps,
        cr_currency_return_queue238cd,
        setcr_currency_return_queue238cd, 
        cr_currency_return_queue238cdProps,
        setcr_currency_return_queue238cdProps,
        cr_amount_return_queue13fec,
        setcr_amount_return_queue13fec, 
        cr_amount_return_queue13fecProps,
        setcr_amount_return_queue13fecProps,
        uuid_return_queue958c9,
        setuuid_return_queue958c9, 
        uuid_return_queue958c9Props,
        setuuid_return_queue958c9Props,
        product_code_return_queuee5e11,
        setproduct_code_return_queuee5e11, 
        product_code_return_queuee5e11Props,
        setproduct_code_return_queuee5e11Props,
        channel_name_return_queuebdabb,
        setchannel_name_return_queuebdabb, 
        channel_name_return_queuebdabbProps,
        setchannel_name_return_queuebdabbProps,
        remittance_info_return_queuef37f7,
        setremittance_info_return_queuef37f7, 
        remittance_info_return_queuef37f7Props,
        setremittance_info_return_queuef37f7Props,
        status_return_queue95903,
        setstatus_return_queue95903, 
        status_return_queue95903Props,
        setstatus_return_queue95903Props,
        return_queue_journeycc9d3,
        setreturn_queue_journeycc9d3, 
        return_queue_journeycc9d3Props,
        setreturn_queue_journeycc9d3Props,
        batch_name4ab83,
        setbatch_name4ab83, 
        batch_name4ab83Props,
        setbatch_name4ab83Props,
        uuid11477,
        setuuid11477, 
        uuid11477Props,
        setuuid11477Props,
        trs_status26fe6,
        settrs_status26fe6, 
        trs_status26fe6Props,
        settrs_status26fe6Props,
        count59dc8,
        setcount59dc8, 
        count59dc8Props,
        setcount59dc8Props,
        validate1f480,
        setvalidate1f480, 
        validate1f480Props,
        setvalidate1f480Props,
        operational_pending_journey1a1a5,
        setoperational_pending_journey1a1a5, 
        operational_pending_journey1a1a5Props,
        setoperational_pending_journey1a1a5Props,
        repair_button2845b,
        setrepair_button2845b, 
        repair_button2845bProps,
        setrepair_button2845bProps,
        verify_button78aaf,
        setverify_button78aaf, 
        verify_button78aafProps,
        setverify_button78aafProps,
        prepare_button7760e,
        setprepare_button7760e, 
        prepare_button7760eProps,
        setprepare_button7760eProps,
        hold_all_button5cbf0,
        sethold_all_button5cbf0, 
        hold_all_button5cbf0Props,
        sethold_all_button5cbf0Props,
        value_date_operational_pendingc6e1e,
        setvalue_date_operational_pendingc6e1e, 
        value_date_operational_pendingc6e1eProps,
        setvalue_date_operational_pendingc6e1eProps,
        dr_account_operational_pending5146b,
        setdr_account_operational_pending5146b, 
        dr_account_operational_pending5146bProps,
        setdr_account_operational_pending5146bProps,
        dr_name_operational_pendingcd5d0,
        setdr_name_operational_pendingcd5d0, 
        dr_name_operational_pendingcd5d0Props,
        setdr_name_operational_pendingcd5d0Props,
        dr_currency_operational_pending34b99,
        setdr_currency_operational_pending34b99, 
        dr_currency_operational_pending34b99Props,
        setdr_currency_operational_pending34b99Props,
        dr_amount_operational_pending70e3f,
        setdr_amount_operational_pending70e3f, 
        dr_amount_operational_pending70e3fProps,
        setdr_amount_operational_pending70e3fProps,
        cr_account_operational_pendingf9a9c,
        setcr_account_operational_pendingf9a9c, 
        cr_account_operational_pendingf9a9cProps,
        setcr_account_operational_pendingf9a9cProps,
        cr_name_operational_pending108f5,
        setcr_name_operational_pending108f5, 
        cr_name_operational_pending108f5Props,
        setcr_name_operational_pending108f5Props,
        cr_currency_operational_pending2726a,
        setcr_currency_operational_pending2726a, 
        cr_currency_operational_pending2726aProps,
        setcr_currency_operational_pending2726aProps,
        cr_amount_operational_pendingbce21,
        setcr_amount_operational_pendingbce21, 
        cr_amount_operational_pendingbce21Props,
        setcr_amount_operational_pendingbce21Props,
        uuid_operational_pendinga8ff6,
        setuuid_operational_pendinga8ff6, 
        uuid_operational_pendinga8ff6Props,
        setuuid_operational_pendinga8ff6Props,
        product_code_operational_pending6ecd4,
        setproduct_code_operational_pending6ecd4, 
        product_code_operational_pending6ecd4Props,
        setproduct_code_operational_pending6ecd4Props,
        channel_name_operational_pending2ab87,
        setchannel_name_operational_pending2ab87, 
        channel_name_operational_pending2ab87Props,
        setchannel_name_operational_pending2ab87Props,
        remittance_info_operational_pending282bc,
        setremittance_info_operational_pending282bc, 
        remittance_info_operational_pending282bcProps,
        setremittance_info_operational_pending282bcProps,
        status_operational_pending0df81,
        setstatus_operational_pending0df81, 
        status_operational_pending0df81Props,
        setstatus_operational_pending0df81Props,
        process_typee99d4,
        setprocess_typee99d4, 
        process_typee99d4Props,
        setprocess_typee99d4Props,
        trs_process_statusc050f,
        settrs_process_statusc050f, 
        trs_process_statusc050fProps,
        settrs_process_statusc050fProps,
        value_date_technical_pendinge0800,
        setvalue_date_technical_pendinge0800, 
        value_date_technical_pendinge0800Props,
        setvalue_date_technical_pendinge0800Props,
        dr_account_technical_pendingbc856,
        setdr_account_technical_pendingbc856, 
        dr_account_technical_pendingbc856Props,
        setdr_account_technical_pendingbc856Props,
        dr_name_failure_queuec1013,
        setdr_name_failure_queuec1013, 
        dr_name_failure_queuec1013Props,
        setdr_name_failure_queuec1013Props,
        dr_currency_failure_queue6e6de,
        setdr_currency_failure_queue6e6de, 
        dr_currency_failure_queue6e6deProps,
        setdr_currency_failure_queue6e6deProps,
        dr_amount_technical_pending5e6cc,
        setdr_amount_technical_pending5e6cc, 
        dr_amount_technical_pending5e6ccProps,
        setdr_amount_technical_pending5e6ccProps,
        cr_account_technical_pending3c4aa,
        setcr_account_technical_pending3c4aa, 
        cr_account_technical_pending3c4aaProps,
        setcr_account_technical_pending3c4aaProps,
        cr_name_technical_pending3e2c9,
        setcr_name_technical_pending3e2c9, 
        cr_name_technical_pending3e2c9Props,
        setcr_name_technical_pending3e2c9Props,
        cr_currency_failure_queuec41e5,
        setcr_currency_failure_queuec41e5, 
        cr_currency_failure_queuec41e5Props,
        setcr_currency_failure_queuec41e5Props,
        cr_amount_technical_pending1bc34,
        setcr_amount_technical_pending1bc34, 
        cr_amount_technical_pending1bc34Props,
        setcr_amount_technical_pending1bc34Props,
        uuid_technical_pendingbc6bb,
        setuuid_technical_pendingbc6bb, 
        uuid_technical_pendingbc6bbProps,
        setuuid_technical_pendingbc6bbProps,
        product_code_technical_pending11fe0,
        setproduct_code_technical_pending11fe0, 
        product_code_technical_pending11fe0Props,
        setproduct_code_technical_pending11fe0Props,
        channel_name_technical_pendinge182f,
        setchannel_name_technical_pendinge182f, 
        channel_name_technical_pendinge182fProps,
        setchannel_name_technical_pendinge182fProps,
        remittance_info_technical_pending78349,
        setremittance_info_technical_pending78349, 
        remittance_info_technical_pending78349Props,
        setremittance_info_technical_pending78349Props,
        status_technical_pending738a2,
        setstatus_technical_pending738a2, 
        status_technical_pending738a2Props,
        setstatus_technical_pending738a2Props,
        tech_pending_mk_retry_btn0fd3e,
        settech_pending_mk_retry_btn0fd3e, 
        tech_pending_mk_retry_btn0fd3eProps,
        settech_pending_mk_retry_btn0fd3eProps,
        tech_pending_mk_chk_reject_btndfd7b,
        settech_pending_mk_chk_reject_btndfd7b, 
        tech_pending_mk_chk_reject_btndfd7bProps,
        settech_pending_mk_chk_reject_btndfd7bProps,
        tech_pending_chk_approve_btn5d178,
        settech_pending_chk_approve_btn5d178, 
        tech_pending_chk_approve_btn5d178Props,
        settech_pending_chk_approve_btn5d178Props,
        technical_pending_journey6601c,
        settechnical_pending_journey6601c, 
        technical_pending_journey6601cProps,
        settechnical_pending_journey6601cProps,
        value_date_notification_pending59020,
        setvalue_date_notification_pending59020, 
        value_date_notification_pending59020Props,
        setvalue_date_notification_pending59020Props,
        dr_account_notification_pendinga96df,
        setdr_account_notification_pendinga96df, 
        dr_account_notification_pendinga96dfProps,
        setdr_account_notification_pendinga96dfProps,
        dr_name_notification_pendingee481,
        setdr_name_notification_pendingee481, 
        dr_name_notification_pendingee481Props,
        setdr_name_notification_pendingee481Props,
        dr_currency_notification_pendingb069d,
        setdr_currency_notification_pendingb069d, 
        dr_currency_notification_pendingb069dProps,
        setdr_currency_notification_pendingb069dProps,
        dr_amount_notification_pendingbeff7,
        setdr_amount_notification_pendingbeff7, 
        dr_amount_notification_pendingbeff7Props,
        setdr_amount_notification_pendingbeff7Props,
        cr_account_notification_pendingfcb3d,
        setcr_account_notification_pendingfcb3d, 
        cr_account_notification_pendingfcb3dProps,
        setcr_account_notification_pendingfcb3dProps,
        cr_name_notification_pending68687,
        setcr_name_notification_pending68687, 
        cr_name_notification_pending68687Props,
        setcr_name_notification_pending68687Props,
        cr_currency_notification_pending636bf,
        setcr_currency_notification_pending636bf, 
        cr_currency_notification_pending636bfProps,
        setcr_currency_notification_pending636bfProps,
        cr_amount_notification_pendingdbc46,
        setcr_amount_notification_pendingdbc46, 
        cr_amount_notification_pendingdbc46Props,
        setcr_amount_notification_pendingdbc46Props,
        uuid_notification_pending3d655,
        setuuid_notification_pending3d655, 
        uuid_notification_pending3d655Props,
        setuuid_notification_pending3d655Props,
        product_code_notification_pending704ca,
        setproduct_code_notification_pending704ca, 
        product_code_notification_pending704caProps,
        setproduct_code_notification_pending704caProps,
        channel_name_notification_pending80056,
        setchannel_name_notification_pending80056, 
        channel_name_notification_pending80056Props,
        setchannel_name_notification_pending80056Props,
        remittance_info_notification_pendinge8129,
        setremittance_info_notification_pendinge8129, 
        remittance_info_notification_pendinge8129Props,
        setremittance_info_notification_pendinge8129Props,
        status_notification_pending3a57f,
        setstatus_notification_pending3a57f, 
        status_notification_pending3a57fProps,
        setstatus_notification_pending3a57fProps,
        notify_pending_mk_retry_btnddf2c,
        setnotify_pending_mk_retry_btnddf2c, 
        notify_pending_mk_retry_btnddf2cProps,
        setnotify_pending_mk_retry_btnddf2cProps,
        notify_pending_chk_reject_btn2e87a,
        setnotify_pending_chk_reject_btn2e87a, 
        notify_pending_chk_reject_btn2e87aProps,
        setnotify_pending_chk_reject_btn2e87aProps,
        notify_pending_chk_approve_btnc7900,
        setnotify_pending_chk_approve_btnc7900, 
        notify_pending_chk_approve_btnc7900Props,
        setnotify_pending_chk_approve_btnc7900Props,
        notification_pending_journey33880,
        setnotification_pending_journey33880, 
        notification_pending_journey33880Props,
        setnotification_pending_journey33880Props,
        top_dividercf423,
        settop_dividercf423, 
        top_dividercf423Props,
        settop_dividercf423Props,
        trs_created_date787a1,
        settrs_created_date787a1, 
        trs_created_date787a1Props,
        settrs_created_date787a1Props,
        debtor_account_no4d280,
        setdebtor_account_no4d280, 
        debtor_account_no4d280Props,
        setdebtor_account_no4d280Props,
        debtor_name2a095,
        setdebtor_name2a095, 
        debtor_name2a095Props,
        setdebtor_name2a095Props,
        creditor_account_no2a769,
        setcreditor_account_no2a769, 
        creditor_account_no2a769Props,
        setcreditor_account_no2a769Props,
        payment_currency76f22,
        setpayment_currency76f22, 
        payment_currency76f22Props,
        setpayment_currency76f22Props,
        payment_amount71057,
        setpayment_amount71057, 
        payment_amount71057Props,
        setpayment_amount71057Props,
        uuid99c55,
        setuuid99c55, 
        uuid99c55Props,
        setuuid99c55Props,
        statusb4c12,
        setstatusb4c12, 
        statusb4c12Props,
        setstatusb4c12Props,
        bottom_dividerd100e,
        setbottom_dividerd100e, 
        bottom_dividerd100eProps,
        setbottom_dividerd100eProps,
        search26ced,
        setsearch26ced, 
        search26cedProps,
        setsearch26cedProps,
        clearf5757,
        setclearf5757, 
        clearf5757Props,
        setclearf5757Props,
        currencyd650f,
        setcurrencyd650f, 
        currencyd650fProps,
        setcurrencyd650fProps,
        control_amount_vale28be5,
        setcontrol_amount_vale28be5, 
        control_amount_vale28be5Props,
        setcontrol_amount_vale28be5Props,
        ok23cf0,
        setok23cf0, 
        ok23cf0Props,
        setok23cf0Props,
        cancel42401,
        setcancel42401, 
        cancel42401Props,
        setcancel42401Props,
        texta4f90,
        settexta4f90, 
        texta4f90Props,
        settexta4f90Props,
        corporate_name_textdf674,
        setcorporate_name_textdf674, 
        corporate_name_textdf674Props,
        setcorporate_name_textdf674Props,
        user_name_textd5038,
        setuser_name_textd5038, 
        user_name_textd5038Props,
        setuser_name_textd5038Props,
        bussines_date_text921d1,
        setbussines_date_text921d1, 
        bussines_date_text921d1Props,
        setbussines_date_text921d1Props,
        source_name438dc,
        setsource_name438dc, 
        source_name438dcProps,
        setsource_name438dcProps,
        trs_sub_org_codeb4906,
        settrs_sub_org_codeb4906, 
        trs_sub_org_codeb4906Props,
        settrs_sub_org_codeb4906Props,
        trs_created_by98283,
        settrs_created_by98283, 
        trs_created_by98283Props,
        settrs_created_by98283Props,
        business_date9f2cf,
        setbusiness_date9f2cf, 
        business_date9f2cfProps,
        setbusiness_date9f2cfProps,
        scan5d893,
        setscan5d893, 
        scan5d893Props,
        setscan5d893Props,
        save34941,
        setsave34941, 
        save34941Props,
        setsave34941Props,
        back7821f,
        setback7821f, 
        back7821fProps,
        setback7821fProps,
        cr_account9248c,
        setcr_account9248c, 
        cr_account9248cProps,
        setcr_account9248cProps,
        cr_named4c8f,
        setcr_named4c8f, 
        cr_named4c8fProps,
        setcr_named4c8fProps,
        dr_amount05946,
        setdr_amount05946, 
        dr_amount05946Props,
        setdr_amount05946Props,
        acc_no_details2ad9b,
        setacc_no_details2ad9b, 
        acc_no_details2ad9bProps,
        setacc_no_details2ad9bProps,
        checknocf964,
        setchecknocf964, 
        checknocf964Props,
        setchecknocf964Props,
        routingno28bd8,
        setroutingno28bd8, 
        routingno28bd8Props,
        setroutingno28bd8Props,
        checkdigit98f9f,
        setcheckdigit98f9f, 
        checkdigit98f9fProps,
        setcheckdigit98f9fProps,
        tran_code5948f,
        settran_code5948f, 
        tran_code5948fProps,
        settran_code5948fProps,
        accountnoa8be7,
        setaccountnoa8be7, 
        accountnoa8be7Props,
        setaccountnoa8be7Props,
        dr_customer_namee5472,
        setdr_customer_namee5472, 
        dr_customer_namee5472Props,
        setdr_customer_namee5472Props,
        clr_house_type_combobox5385e,
        setclr_house_type_combobox5385e, 
        clr_house_type_combobox5385eProps,
        setclr_house_type_combobox5385eProps,
        customwidgetdd6c2,
        setcustomwidgetdd6c2, 
        customwidgetdd6c2Props,
        setcustomwidgetdd6c2Props,
        checkbox07cf6,
        setcheckbox07cf6, 
        checkbox07cf6Props,
        setcheckbox07cf6Props,
        pre_btnb6bbc,
        setpre_btnb6bbc, 
        pre_btnb6bbcProps,
        setpre_btnb6bbcProps,
        next_btn97503,
        setnext_btn97503, 
        next_btn97503Props,
        setnext_btn97503Props,
        documentviewer83cd1,
        setdocumentviewer83cd1, 
        documentviewer83cd1Props,
        setdocumentviewer83cd1Props,
        details_text07dd0,
        setdetails_text07dd0, 
        details_text07dd0Props,
        setdetails_text07dd0Props,
        control_amount_text9a06a,
        setcontrol_amount_text9a06a, 
        control_amount_text9a06aProps,
        setcontrol_amount_text9a06aProps,
        total_amount_texta1784,
        settotal_amount_texta1784, 
        total_amount_texta1784Props,
        settotal_amount_texta1784Props,
        currecy_text16cae,
        setcurrecy_text16cae, 
        currecy_text16caeProps,
        setcurrecy_text16caeProps,
        chequ_numer_textc543f,
        setchequ_numer_textc543f, 
        chequ_numer_textc543fProps,
        setchequ_numer_textc543fProps,
        control_amount_valec2643,
        setcontrol_amount_valec2643, 
        control_amount_valec2643Props,
        setcontrol_amount_valec2643Props,
        taotal_aount7ee8f,
        settaotal_aount7ee8f, 
        taotal_aount7ee8fProps,
        settaotal_aount7ee8fProps,
        currency3c67c,
        setcurrency3c67c, 
        currency3c67cProps,
        setcurrency3c67cProps,
        number_chequeff887,
        setnumber_chequeff887, 
        number_chequeff887Props,
        setnumber_chequeff887Props,
        file_name12a23,
        setfile_name12a23, 
        file_name12a23Props,
        setfile_name12a23Props,
        vldode25618,
        setvldode25618, 
        vldode25618Props,
        setvldode25618Props,
        vldeasona2c45,
        setvldeasona2c45, 
        vldeasona2c45Props,
        setvldeasona2c45Props,
        cmnts634f4,
        setcmnts634f4, 
        cmnts634f4Props,
        setcmnts634f4Props,
        is_valid6953a,
        setis_valid6953a, 
        is_valid6953aProps,
        setis_valid6953aProps,
        check_no85254,
        setcheck_no85254, 
        check_no85254Props,
        setcheck_no85254Props,
        dr_sort_code9f806,
        setdr_sort_code9f806, 
        dr_sort_code9f806Props,
        setdr_sort_code9f806Props,
        tran_code96bbf,
        settran_code96bbf, 
        tran_code96bbfProps,
        settran_code96bbfProps,
        account_no870f5,
        setaccount_no870f5, 
        account_no870f5Props,
        setaccount_no870f5Props,
        id00758,
        setid00758, 
        id00758Props,
        setid00758Props,
        cr_account_numberb9f13,
        setcr_account_numberb9f13, 
        cr_account_numberb9f13Props,
        setcr_account_numberb9f13Props,
        amountae891,
        setamountae891, 
        amountae891Props,
        setamountae891Props,
        created_date2b901,
        setcreated_date2b901, 
        created_date2b901Props,
        setcreated_date2b901Props,
        statusb5faf,
        setstatusb5faf, 
        statusb5fafProps,
        setstatusb5fafProps,
        created_byd9391,
        setcreated_byd9391, 
        created_byd9391Props,
        setcreated_byd9391Props,
        modified_by80122,
        setmodified_by80122, 
        modified_by80122Props,
        setmodified_by80122Props,
        benificiary_text9d96a,
        setbenificiary_text9d96a, 
        benificiary_text9d96aProps,
        setbenificiary_text9d96aProps,
        crnamesearch3e52f,
        setcrnamesearch3e52f, 
        crnamesearch3e52fProps,
        setcrnamesearch3e52fProps,
        searchc8758,
        setsearchc8758, 
        searchc8758Props,
        setsearchc8758Props,
        ben_divider33ac0,
        setben_divider33ac0, 
        ben_divider33ac0Props,
        setben_divider33ac0Props,
        icon9216f,
        seticon9216f, 
        icon9216fProps,
        seticon9216fProps,
        account_holder_name50d62,
        setaccount_holder_name50d62, 
        account_holder_name50d62Props,
        setaccount_holder_name50d62Props,
        account_numberf0394,
        setaccount_numberf0394, 
        account_numberf0394Props,
        setaccount_numberf0394Props,
        confirm_dividerc881f,
        setconfirm_dividerc881f, 
        confirm_dividerc881fProps,
        setconfirm_dividerc881fProps,
        cancel_button690e6,
        setcancel_button690e6, 
        cancel_button690e6Props,
        setcancel_button690e6Props,
        confirm_button32510,
        setconfirm_button32510, 
        confirm_button32510Props,
        setconfirm_button32510Props,
        text38778,
        settext38778, 
        text38778Props,
        settext38778Props,
        corporate_name_textcfb53,
        setcorporate_name_textcfb53, 
        corporate_name_textcfb53Props,
        setcorporate_name_textcfb53Props,
        user_name_text93dfd,
        setuser_name_text93dfd, 
        user_name_text93dfdProps,
        setuser_name_text93dfdProps,
        bussines_date_textdc688,
        setbussines_date_textdc688, 
        bussines_date_textdc688Props,
        setbussines_date_textdc688Props,
        trs_sub_org_code702ea,
        settrs_sub_org_code702ea, 
        trs_sub_org_code702eaProps,
        settrs_sub_org_code702eaProps,
        source_namebd0ff,
        setsource_namebd0ff, 
        source_namebd0ffProps,
        setsource_namebd0ffProps,
        trs_created_bybc54e,
        settrs_created_bybc54e, 
        trs_created_bybc54eProps,
        settrs_created_bybc54eProps,
        business_datea1572,
        setbusiness_datea1572, 
        business_datea1572Props,
        setbusiness_datea1572Props,
        back15d50,
        setback15d50, 
        back15d50Props,
        setback15d50Props,
        save910d5,
        setsave910d5, 
        save910d5Props,
        setsave910d5Props,
        signature6b574,
        setsignature6b574, 
        signature6b574Props,
        setsignature6b574Props,
        digitalstamp95fc5,
        setdigitalstamp95fc5, 
        digitalstamp95fc5Props,
        setdigitalstamp95fc5Props,
        cr_accountcfde3,
        setcr_accountcfde3, 
        cr_accountcfde3Props,
        setcr_accountcfde3Props,
        cr_name5b716,
        setcr_name5b716, 
        cr_name5b716Props,
        setcr_name5b716Props,
        amount611e0,
        setamount611e0, 
        amount611e0Props,
        setamount611e0Props,
        acc_no_details625b1,
        setacc_no_details625b1, 
        acc_no_details625b1Props,
        setacc_no_details625b1Props,
        checknob551c,
        setchecknob551c, 
        checknob551cProps,
        setchecknob551cProps,
        routingnoe9033,
        setroutingnoe9033, 
        routingnoe9033Props,
        setroutingnoe9033Props,
        checkdigit35901,
        setcheckdigit35901, 
        checkdigit35901Props,
        setcheckdigit35901Props,
        tran_code01360,
        settran_code01360, 
        tran_code01360Props,
        settran_code01360Props,
        dr_account955c6,
        setdr_account955c6, 
        dr_account955c6Props,
        setdr_account955c6Props,
        dr_name3871c,
        setdr_name3871c, 
        dr_name3871cProps,
        setdr_name3871cProps,
        checkboxa7be4,
        setcheckboxa7be4, 
        checkboxa7be4Props,
        setcheckboxa7be4Props,
        signature_screen8ed0c,
        setsignature_screen8ed0c, 
        signature_screen8ed0cProps,
        setsignature_screen8ed0cProps,
        uuidd922b,
        setuuidd922b, 
        uuidd922bProps,
        setuuidd922bProps,
        documentviewer19291,
        setdocumentviewer19291, 
        documentviewer19291Props,
        setdocumentviewer19291Props,
        uuid8a8fc,
        setuuid8a8fc, 
        uuid8a8fcProps,
        setuuid8a8fcProps,
        tran_idc5928,
        settran_idc5928, 
        tran_idc5928Props,
        settran_idc5928Props,
        check_number0b1ae,
        setcheck_number0b1ae, 
        check_number0b1aeProps,
        setcheck_number0b1aeProps,
        status022d4,
        setstatus022d4, 
        status022d4Props,
        setstatus022d4Props,
        clr_house_type_combobox677a8,
        setclr_house_type_combobox677a8, 
        clr_house_type_combobox677a8Props,
        setclr_house_type_combobox677a8Props,
        cmta3d92,
        setcmta3d92, 
        cmta3d92Props,
        setcmta3d92Props,
        validation6828e,
        setvalidation6828e, 
        validation6828eProps,
        setvalidation6828eProps,
        is_valid368eb,
        setis_valid368eb, 
        is_valid368ebProps,
        setis_valid368ebProps,
        check_no61ab1,
        setcheck_no61ab1, 
        check_no61ab1Props,
        setcheck_no61ab1Props,
        dr_bank_code6dfe3,
        setdr_bank_code6dfe3, 
        dr_bank_code6dfe3Props,
        setdr_bank_code6dfe3Props,
        tran_code97c6d,
        settran_code97c6d, 
        tran_code97c6dProps,
        settran_code97c6dProps,
        dr_account2caac,
        setdr_account2caac, 
        dr_account2caacProps,
        setdr_account2caacProps,
        comments06784,
        setcomments06784, 
        comments06784Props,
        setcomments06784Props,
        id827fc,
        setid827fc, 
        id827fcProps,
        setid827fcProps,
        cr_account_numberc49df,
        setcr_account_numberc49df, 
        cr_account_numberc49dfProps,
        setcr_account_numberc49dfProps,
        amountb0c9f,
        setamountb0c9f, 
        amountb0c9fProps,
        setamountb0c9fProps,
        created_date2669c,
        setcreated_date2669c, 
        created_date2669cProps,
        setcreated_date2669cProps,
        statusc4547,
        setstatusc4547, 
        statusc4547Props,
        setstatusc4547Props,
        created_bya8f33,
        setcreated_bya8f33, 
        created_bya8f33Props,
        setcreated_bya8f33Props,
        modified_by89e5b,
        setmodified_by89e5b, 
        modified_by89e5bProps,
        setmodified_by89e5bProps,
        text5dc9a,
        settext5dc9a, 
        text5dc9aProps,
        settext5dc9aProps,
        corporate_name_text98ae2,
        setcorporate_name_text98ae2, 
        corporate_name_text98ae2Props,
        setcorporate_name_text98ae2Props,
        user_name_textfed90,
        setuser_name_textfed90, 
        user_name_textfed90Props,
        setuser_name_textfed90Props,
        bussines_date_textfefcb,
        setbussines_date_textfefcb, 
        bussines_date_textfefcbProps,
        setbussines_date_textfefcbProps,
        source_namec5b09,
        setsource_namec5b09, 
        source_namec5b09Props,
        setsource_namec5b09Props,
        trs_sub_org_codec1ce0,
        settrs_sub_org_codec1ce0, 
        trs_sub_org_codec1ce0Props,
        settrs_sub_org_codec1ce0Props,
        trs_created_by0d20a,
        settrs_created_by0d20a, 
        trs_created_by0d20aProps,
        settrs_created_by0d20aProps,
        business_date35b62,
        setbusiness_date35b62, 
        business_date35b62Props,
        setbusiness_date35b62Props,
        approve0be00,
        setapprove0be00, 
        approve0be00Props,
        setapprove0be00Props,
        rejecta5f53,
        setrejecta5f53, 
        rejecta5f53Props,
        setrejecta5f53Props,
        send_to_maker0e22f,
        setsend_to_maker0e22f, 
        send_to_maker0e22fProps,
        setsend_to_maker0e22fProps,
        hold_brn4f9c1,
        sethold_brn4f9c1, 
        hold_brn4f9c1Props,
        sethold_brn4f9c1Props,
        cancel63f5d,
        setcancel63f5d, 
        cancel63f5dProps,
        setcancel63f5dProps,
        cr_account22ad9,
        setcr_account22ad9, 
        cr_account22ad9Props,
        setcr_account22ad9Props,
        cr_name211e1,
        setcr_name211e1, 
        cr_name211e1Props,
        setcr_name211e1Props,
        amountadcb0,
        setamountadcb0, 
        amountadcb0Props,
        setamountadcb0Props,
        acc_no_details15a83,
        setacc_no_details15a83, 
        acc_no_details15a83Props,
        setacc_no_details15a83Props,
        check_no409c3,
        setcheck_no409c3, 
        check_no409c3Props,
        setcheck_no409c3Props,
        dr_bank_codecc791,
        setdr_bank_codecc791, 
        dr_bank_codecc791Props,
        setdr_bank_codecc791Props,
        check_digit405e7,
        setcheck_digit405e7, 
        check_digit405e7Props,
        setcheck_digit405e7Props,
        tran_code7b520,
        settran_code7b520, 
        tran_code7b520Props,
        settran_code7b520Props,
        dr_account482d0,
        setdr_account482d0, 
        dr_account482d0Props,
        setdr_account482d0Props,
        dr_name77e0c,
        setdr_name77e0c, 
        dr_name77e0cProps,
        setdr_name77e0cProps,
        checkbox0002d,
        setcheckbox0002d, 
        checkbox0002dProps,
        setcheckbox0002dProps,
        uuidc486a,
        setuuidc486a, 
        uuidc486aProps,
        setuuidc486aProps,
        documentviewer4b522,
        setdocumentviewer4b522, 
        documentviewer4b522Props,
        setdocumentviewer4b522Props,
        uuid362d3,
        setuuid362d3, 
        uuid362d3Props,
        setuuid362d3Props,
        tran_id3d41f,
        settran_id3d41f, 
        tran_id3d41fProps,
        settran_id3d41fProps,
        check_number81cb2,
        setcheck_number81cb2, 
        check_number81cb2Props,
        setcheck_number81cb2Props,
        statuscc5a1,
        setstatuscc5a1, 
        statuscc5a1Props,
        setstatuscc5a1Props,
        cmnts554b7,
        setcmnts554b7, 
        cmnts554b7Props,
        setcmnts554b7Props,
        is_valid363b1,
        setis_valid363b1, 
        is_valid363b1Props,
        setis_valid363b1Props,
        check_no00aea,
        setcheck_no00aea, 
        check_no00aeaProps,
        setcheck_no00aeaProps,
        dr_sort_codef02d2,
        setdr_sort_codef02d2, 
        dr_sort_codef02d2Props,
        setdr_sort_codef02d2Props,
        tran_code04441,
        settran_code04441, 
        tran_code04441Props,
        settran_code04441Props,
        account_no4713b,
        setaccount_no4713b, 
        account_no4713bProps,
        setaccount_no4713bProps,
        id9d96f,
        setid9d96f, 
        id9d96fProps,
        setid9d96fProps,
        cr_account_number94997,
        setcr_account_number94997, 
        cr_account_number94997Props,
        setcr_account_number94997Props,
        amount35017,
        setamount35017, 
        amount35017Props,
        setamount35017Props,
        created_date305a4,
        setcreated_date305a4, 
        created_date305a4Props,
        setcreated_date305a4Props,
        status170a2,
        setstatus170a2, 
        status170a2Props,
        setstatus170a2Props,
        created_by8507a,
        setcreated_by8507a, 
        created_by8507aProps,
        setcreated_by8507aProps,
        modified_by4ae13,
        setmodified_by4ae13, 
        modified_by4ae13Props,
        setmodified_by4ae13Props,
        textarea8373f,
        settextarea8373f, 
        textarea8373fProps,
        settextarea8373fProps,
        comment_cancel47b4b,
        setcomment_cancel47b4b, 
        comment_cancel47b4bProps,
        setcomment_cancel47b4bProps,
        send_to_maker_save0372f,
        setsend_to_maker_save0372f, 
        send_to_maker_save0372fProps,
        setsend_to_maker_save0372fProps,
        customwidget8d825,
        setcustomwidget8d825, 
        customwidget8d825Props,
        setcustomwidget8d825Props,
        ////// screen states 
          transactionproduct_v1,
          settransactionproduct_v1,
          transactionproduct_v1Props,
          settransactionproduct_v1Props,
          transactionsearch_v1,
          settransactionsearch_v1,
          transactionsearch_v1Props,
          settransactionsearch_v1Props,
          scaninformation_v1,
          setscaninformation_v1,
          scaninformation_v1Props,
          setscaninformation_v1Props,
          batchscreenprocess_v1,
          setbatchscreenprocess_v1,
          batchscreenprocess_v1Props,
          setbatchscreenprocess_v1Props,
          corporateaccountnumberdetailpop_v1,
          setcorporateaccountnumberdetailpop_v1,
          corporateaccountnumberdetailpop_v1Props,
          setcorporateaccountnumberdetailpop_v1Props,
          transactionrepairscreen_v1,
          settransactionrepairscreen_v1,
          transactionrepairscreen_v1Props,
          settransactionrepairscreen_v1Props,
          transactionmanagement_v1,
          settransactionmanagement_v1,
          transactionmanagement_v1Props,
          settransactionmanagement_v1Props,
          commentscreen_v1,
          setcommentscreen_v1,
          commentscreen_v1Props,
          setcommentscreen_v1Props,
        //////////

        ///////// dfd
        dfd_combocurrencysearch_v1Props,
        setdfd_combocurrencysearch_v1Props,
        dfd_transaction_v1Props,
        setdfd_transaction_v1Props,
        dfd_beneficiarylistquery_v1Props,
        setdfd_beneficiarylistquery_v1Props,
        dfd_transaction_transactionproduct_v1Props,
        setdfd_transaction_transactionproduct_v1Props,
        dfd_trancodecombo_v1Props,
        setdfd_trancodecombo_v1Props,
        dfd_sourcebatchtran_v1Props,
        setdfd_sourcebatchtran_v1Props,
        dfd_chequescanquery_v1Props,
        setdfd_chequescanquery_v1Props,
        dfd_currencycombo_v1Props,
        setdfd_currencycombo_v1Props,
        dfd_commentlist_v1Props,
        setdfd_commentlist_v1Props,
        dfd_chequebindquery_v1Props,
        setdfd_chequebindquery_v1Props,
        dfd_transactionproductstatuscount_v1Props,
        setdfd_transactionproductstatuscount_v1Props,
        dfd_journey_v1Props,
        setdfd_journey_v1Props,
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