


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  oald_groupa89e9: any 
  setoald_groupa89e9: React.Dispatch<React.SetStateAction<any>>
  oald_groupa89e9Props: any 
  setoald_groupa89e9Props: React.Dispatch<React.SetStateAction<any>>
  oald_card_groupbf18c: any 
  setoald_card_groupbf18c: React.Dispatch<React.SetStateAction<any>>
  oald_card_groupbf18cProps: any 
  setoald_card_groupbf18cProps: React.Dispatch<React.SetStateAction<any>>
  dynamicactions942d2: any 
  setdynamicactions942d2: React.Dispatch<React.SetStateAction<any>>
  dynamicactions942d2Props: any 
  setdynamicactions942d2Props: React.Dispatch<React.SetStateAction<any>>
  main_groupa2429: any 
  setmain_groupa2429: React.Dispatch<React.SetStateAction<any>>
  main_groupa2429Props: any 
  setmain_groupa2429Props: React.Dispatch<React.SetStateAction<any>>
  leap_transaction_list678d4: any 
  setleap_transaction_list678d4: React.Dispatch<React.SetStateAction<any>>
  leap_transaction_list678d4Props: any 
  setleap_transaction_list678d4Props: React.Dispatch<React.SetStateAction<any>>
  file_upload_main_group69914: any 
  setfile_upload_main_group69914: React.Dispatch<React.SetStateAction<any>>
  file_upload_main_group69914Props: any 
  setfile_upload_main_group69914Props: React.Dispatch<React.SetStateAction<any>>
  review_mani_group5c4b1: any 
  setreview_mani_group5c4b1: React.Dispatch<React.SetStateAction<any>>
  review_mani_group5c4b1Props: any 
  setreview_mani_group5c4b1Props: React.Dispatch<React.SetStateAction<any>>
  account_detail_group5d91d: any 
  setaccount_detail_group5d91d: React.Dispatch<React.SetStateAction<any>>
  account_detail_group5d91dProps: any 
  setaccount_detail_group5d91dProps: React.Dispatch<React.SetStateAction<any>>
  view_account_details_maingroupee853: any 
  setview_account_details_maingroupee853: React.Dispatch<React.SetStateAction<any>>
  view_account_details_maingroupee853Props: any 
  setview_account_details_maingroupee853Props: React.Dispatch<React.SetStateAction<any>>
  account_batch_identification_groupab61d: any 
  setaccount_batch_identification_groupab61d: React.Dispatch<React.SetStateAction<any>>
  account_batch_identification_groupab61dProps: any 
  setaccount_batch_identification_groupab61dProps: React.Dispatch<React.SetStateAction<any>>
  validation_group43a27: any 
  setvalidation_group43a27: React.Dispatch<React.SetStateAction<any>>
  validation_group43a27Props: any 
  setvalidation_group43a27Props: React.Dispatch<React.SetStateAction<any>>
  dynamic_groupc1319: any 
  setdynamic_groupc1319: React.Dispatch<React.SetStateAction<any>>
  dynamic_groupc1319Props: any 
  setdynamic_groupc1319Props: React.Dispatch<React.SetStateAction<any>>
  timeline_compliance_dates_group8109b: any 
  settimeline_compliance_dates_group8109b: React.Dispatch<React.SetStateAction<any>>
  timeline_compliance_dates_group8109bProps: any 
  settimeline_compliance_dates_group8109bProps: React.Dispatch<React.SetStateAction<any>>
  financial_ledger_balances_group3ab6e: any 
  setfinancial_ledger_balances_group3ab6e: React.Dispatch<React.SetStateAction<any>>
  financial_ledger_balances_group3ab6eProps: any 
  setfinancial_ledger_balances_group3ab6eProps: React.Dispatch<React.SetStateAction<any>>
  legal_jurisdiction_venue_group9cf8a: any 
  setlegal_jurisdiction_venue_group9cf8a: React.Dispatch<React.SetStateAction<any>>
  legal_jurisdiction_venue_group9cf8aProps: any 
  setlegal_jurisdiction_venue_group9cf8aProps: React.Dispatch<React.SetStateAction<any>>
  comments_group105ef: any 
  setcomments_group105ef: React.Dispatch<React.SetStateAction<any>>
  comments_group105efProps: any 
  setcomments_group105efProps: React.Dispatch<React.SetStateAction<any>>
  dynamicactionsf109a: any 
  setdynamicactionsf109a: React.Dispatch<React.SetStateAction<any>>
  dynamicactionsf109aProps: any 
  setdynamicactionsf109aProps: React.Dispatch<React.SetStateAction<any>>
  file_upload_main_group7f67b: any 
  setfile_upload_main_group7f67b: React.Dispatch<React.SetStateAction<any>>
  file_upload_main_group7f67bProps: any 
  setfile_upload_main_group7f67bProps: React.Dispatch<React.SetStateAction<any>>
  oald_textaadd5: any,
  setoald_textaadd5:React.Dispatch<React.SetStateAction<any>>
  oald_textaadd5Props: any 
  setoald_textaadd5Props: React.Dispatch<React.SetStateAction<any>>
  account_total_count4c2b7: any,
  setaccount_total_count4c2b7:React.Dispatch<React.SetStateAction<any>>
  account_total_count4c2b7Props: any 
  setaccount_total_count4c2b7Props: React.Dispatch<React.SetStateAction<any>>
  account_content23f93: any,
  setaccount_content23f93:React.Dispatch<React.SetStateAction<any>>
  account_content23f93Props: any 
  setaccount_content23f93Props: React.Dispatch<React.SetStateAction<any>>
  export_btn82047: any,
  setexport_btn82047:React.Dispatch<React.SetStateAction<any>>
  export_btn82047Props: any 
  setexport_btn82047Props: React.Dispatch<React.SetStateAction<any>>
  upload_files_btn02faf: any,
  setupload_files_btn02faf:React.Dispatch<React.SetStateAction<any>>
  upload_files_btn02fafProps: any 
  setupload_files_btn02fafProps: React.Dispatch<React.SetStateAction<any>>
  state_combo84583: any,
  setstate_combo84583:React.Dispatch<React.SetStateAction<any>>
  state_combo84583Props: any 
  setstate_combo84583Props: React.Dispatch<React.SetStateAction<any>>
  country_comboc9ba3: any,
  setcountry_comboc9ba3:React.Dispatch<React.SetStateAction<any>>
  country_comboc9ba3Props: any 
  setcountry_comboc9ba3Props: React.Dispatch<React.SetStateAction<any>>
  venues_combo7938b: any,
  setvenues_combo7938b:React.Dispatch<React.SetStateAction<any>>
  venues_combo7938bProps: any 
  setvenues_combo7938bProps: React.Dispatch<React.SetStateAction<any>>
  balance_combo92d15: any,
  setbalance_combo92d15:React.Dispatch<React.SetStateAction<any>>
  balance_combo92d15Props: any 
  setbalance_combo92d15Props: React.Dispatch<React.SetStateAction<any>>
  files_combo88b71: any,
  setfiles_combo88b71:React.Dispatch<React.SetStateAction<any>>
  files_combo88b71Props: any 
  setfiles_combo88b71Props: React.Dispatch<React.SetStateAction<any>>
  account_no_search212ea: any,
  setaccount_no_search212ea:React.Dispatch<React.SetStateAction<any>>
  account_no_search212eaProps: any 
  setaccount_no_search212eaProps: React.Dispatch<React.SetStateAction<any>>
  search_btnd8f9a: any,
  setsearch_btnd8f9a:React.Dispatch<React.SetStateAction<any>>
  search_btnd8f9aProps: any 
  setsearch_btnd8f9aProps: React.Dispatch<React.SetStateAction<any>>
  accounte4329: any,
  setaccounte4329:React.Dispatch<React.SetStateAction<any>>
  accounte4329Props: any 
  setaccounte4329Props: React.Dispatch<React.SetStateAction<any>>
  state4f128: any,
  setstate4f128:React.Dispatch<React.SetStateAction<any>>
  state4f128Props: any 
  setstate4f128Props: React.Dispatch<React.SetStateAction<any>>
  country58ea0: any,
  setcountry58ea0:React.Dispatch<React.SetStateAction<any>>
  country58ea0Props: any 
  setcountry58ea0Props: React.Dispatch<React.SetStateAction<any>>
  venue54507: any,
  setvenue54507:React.Dispatch<React.SetStateAction<any>>
  venue54507Props: any 
  setvenue54507Props: React.Dispatch<React.SetStateAction<any>>
  sellerb6a27: any,
  setsellerb6a27:React.Dispatch<React.SetStateAction<any>>
  sellerb6a27Props: any 
  setsellerb6a27Props: React.Dispatch<React.SetStateAction<any>>
  placed04252: any,
  setplaced04252:React.Dispatch<React.SetStateAction<any>>
  placed04252Props: any 
  setplaced04252Props: React.Dispatch<React.SetStateAction<any>>
  task_duece6f9: any,
  settask_duece6f9:React.Dispatch<React.SetStateAction<any>>
  task_duece6f9Props: any 
  settask_duece6f9Props: React.Dispatch<React.SetStateAction<any>>
  sol2a240: any,
  setsol2a240:React.Dispatch<React.SetStateAction<any>>
  sol2a240Props: any 
  setsol2a240Props: React.Dispatch<React.SetStateAction<any>>
  balance7ece0: any,
  setbalance7ece0:React.Dispatch<React.SetStateAction<any>>
  balance7ece0Props: any 
  setbalance7ece0Props: React.Dispatch<React.SetStateAction<any>>
  notesffa9b: any,
  setnotesffa9b:React.Dispatch<React.SetStateAction<any>>
  notesffa9bProps: any 
  setnotesffa9bProps: React.Dispatch<React.SetStateAction<any>>
  validate_btn2daba: any,
  setvalidate_btn2daba:React.Dispatch<React.SetStateAction<any>>
  validate_btn2dabaProps: any 
  setvalidate_btn2dabaProps: React.Dispatch<React.SetStateAction<any>>
  action_btn17b7e: any,
  setaction_btn17b7e:React.Dispatch<React.SetStateAction<any>>
  action_btn17b7eProps: any 
  setaction_btn17b7eProps: React.Dispatch<React.SetStateAction<any>>
  doc_upload_btn2095e: any,
  setdoc_upload_btn2095e:React.Dispatch<React.SetStateAction<any>>
  doc_upload_btn2095eProps: any 
  setdoc_upload_btn2095eProps: React.Dispatch<React.SetStateAction<any>>
  divider_topc6b0a: any,
  setdivider_topc6b0a:React.Dispatch<React.SetStateAction<any>>
  divider_topc6b0aProps: any 
  setdivider_topc6b0aProps: React.Dispatch<React.SetStateAction<any>>
  documentuploader7c7b2: any,
  setdocumentuploader7c7b2:React.Dispatch<React.SetStateAction<any>>
  documentuploader7c7b2Props: any 
  setdocumentuploader7c7b2Props: React.Dispatch<React.SetStateAction<any>>
  divider7e940: any,
  setdivider7e940:React.Dispatch<React.SetStateAction<any>>
  divider7e940Props: any 
  setdivider7e940Props: React.Dispatch<React.SetStateAction<any>>
  cancel_btn8f797: any,
  setcancel_btn8f797:React.Dispatch<React.SetStateAction<any>>
  cancel_btn8f797Props: any 
  setcancel_btn8f797Props: React.Dispatch<React.SetStateAction<any>>
  submit_btnedd0d: any,
  setsubmit_btnedd0d:React.Dispatch<React.SetStateAction<any>>
  submit_btnedd0dProps: any 
  setsubmit_btnedd0dProps: React.Dispatch<React.SetStateAction<any>>
  account_text5b1a1: any,
  setaccount_text5b1a1:React.Dispatch<React.SetStateAction<any>>
  account_text5b1a1Props: any 
  setaccount_text5b1a1Props: React.Dispatch<React.SetStateAction<any>>
  account_nodf7f1: any,
  setaccount_nodf7f1:React.Dispatch<React.SetStateAction<any>>
  account_nodf7f1Props: any 
  setaccount_nodf7f1Props: React.Dispatch<React.SetStateAction<any>>
  cust_name6acd2: any,
  setcust_name6acd2:React.Dispatch<React.SetStateAction<any>>
  cust_name6acd2Props: any 
  setcust_name6acd2Props: React.Dispatch<React.SetStateAction<any>>
  divider42bd0: any,
  setdivider42bd0:React.Dispatch<React.SetStateAction<any>>
  divider42bd0Props: any 
  setdivider42bd0Props: React.Dispatch<React.SetStateAction<any>>
  state_code0774d: any,
  setstate_code0774d:React.Dispatch<React.SetStateAction<any>>
  state_code0774dProps: any 
  setstate_code0774dProps: React.Dispatch<React.SetStateAction<any>>
  venue_namea8b91: any,
  setvenue_namea8b91:React.Dispatch<React.SetStateAction<any>>
  venue_namea8b91Props: any 
  setvenue_namea8b91Props: React.Dispatch<React.SetStateAction<any>>
  status_checks_customwidget645d2: any,
  setstatus_checks_customwidget645d2:React.Dispatch<React.SetStateAction<any>>
  status_checks_customwidget645d2Props: any 
  setstatus_checks_customwidget645d2Props: React.Dispatch<React.SetStateAction<any>>
  ready_for_attorney_review_text9b85d: any,
  setready_for_attorney_review_text9b85d:React.Dispatch<React.SetStateAction<any>>
  ready_for_attorney_review_text9b85dProps: any 
  setready_for_attorney_review_text9b85dProps: React.Dispatch<React.SetStateAction<any>>
  view_customwidget59e45: any,
  setview_customwidget59e45:React.Dispatch<React.SetStateAction<any>>
  view_customwidget59e45Props: any 
  setview_customwidget59e45Props: React.Dispatch<React.SetStateAction<any>>
  divider_topdab38: any,
  setdivider_topdab38:React.Dispatch<React.SetStateAction<any>>
  divider_topdab38Props: any 
  setdivider_topdab38Props: React.Dispatch<React.SetStateAction<any>>
  account_batch_identification_text562c1: any,
  setaccount_batch_identification_text562c1:React.Dispatch<React.SetStateAction<any>>
  account_batch_identification_text562c1Props: any 
  setaccount_batch_identification_text562c1Props: React.Dispatch<React.SetStateAction<any>>
  batch_id_btnb4d70: any,
  setbatch_id_btnb4d70:React.Dispatch<React.SetStateAction<any>>
  batch_id_btnb4d70Props: any 
  setbatch_id_btnb4d70Props: React.Dispatch<React.SetStateAction<any>>
  batch_idf1f0a: any,
  setbatch_idf1f0a:React.Dispatch<React.SetStateAction<any>>
  batch_idf1f0aProps: any 
  setbatch_idf1f0aProps: React.Dispatch<React.SetStateAction<any>>
  account_no272dc: any,
  setaccount_no272dc:React.Dispatch<React.SetStateAction<any>>
  account_no272dcProps: any 
  setaccount_no272dcProps: React.Dispatch<React.SetStateAction<any>>
  batch_name5dc61: any,
  setbatch_name5dc61:React.Dispatch<React.SetStateAction<any>>
  batch_name5dc61Props: any 
  setbatch_name5dc61Props: React.Dispatch<React.SetStateAction<any>>
  cust_ssn73570: any,
  setcust_ssn73570:React.Dispatch<React.SetStateAction<any>>
  cust_ssn73570Props: any 
  setcust_ssn73570Props: React.Dispatch<React.SetStateAction<any>>
  seller_named7055: any,
  setseller_named7055:React.Dispatch<React.SetStateAction<any>>
  seller_named7055Props: any 
  setseller_named7055Props: React.Dispatch<React.SetStateAction<any>>
  iconaec29: any,
  seticonaec29:React.Dispatch<React.SetStateAction<any>>
  iconaec29Props: any 
  seticonaec29Props: React.Dispatch<React.SetStateAction<any>>
  action_type_textfebbe: any,
  setaction_type_textfebbe:React.Dispatch<React.SetStateAction<any>>
  action_type_textfebbeProps: any 
  setaction_type_textfebbeProps: React.Dispatch<React.SetStateAction<any>>
  action_typeb8025: any,
  setaction_typeb8025:React.Dispatch<React.SetStateAction<any>>
  action_typeb8025Props: any 
  setaction_typeb8025Props: React.Dispatch<React.SetStateAction<any>>
  action_code_text541f8: any,
  setaction_code_text541f8:React.Dispatch<React.SetStateAction<any>>
  action_code_text541f8Props: any 
  setaction_code_text541f8Props: React.Dispatch<React.SetStateAction<any>>
  action_code19c80: any,
  setaction_code19c80:React.Dispatch<React.SetStateAction<any>>
  action_code19c80Props: any 
  setaction_code19c80Props: React.Dispatch<React.SetStateAction<any>>
  commentsce9ff: any,
  setcommentsce9ff:React.Dispatch<React.SetStateAction<any>>
  commentsce9ffProps: any 
  setcommentsce9ffProps: React.Dispatch<React.SetStateAction<any>>
  timeline_compliance_dates_textcd651: any,
  settimeline_compliance_dates_textcd651:React.Dispatch<React.SetStateAction<any>>
  timeline_compliance_dates_textcd651Props: any 
  settimeline_compliance_dates_textcd651Props: React.Dispatch<React.SetStateAction<any>>
  open_datedf731: any,
  setopen_datedf731:React.Dispatch<React.SetStateAction<any>>
  open_datedf731Props: any 
  setopen_datedf731Props: React.Dispatch<React.SetStateAction<any>>
  placement_date6ad03: any,
  setplacement_date6ad03:React.Dispatch<React.SetStateAction<any>>
  placement_date6ad03Props: any 
  setplacement_date6ad03Props: React.Dispatch<React.SetStateAction<any>>
  last_pay_date19171: any,
  setlast_pay_date19171:React.Dispatch<React.SetStateAction<any>>
  last_pay_date19171Props: any 
  setlast_pay_date19171Props: React.Dispatch<React.SetStateAction<any>>
  sol_date68049: any,
  setsol_date68049:React.Dispatch<React.SetStateAction<any>>
  sol_date68049Props: any 
  setsol_date68049Props: React.Dispatch<React.SetStateAction<any>>
  financial_ledger_balances_texta9aff: any,
  setfinancial_ledger_balances_texta9aff:React.Dispatch<React.SetStateAction<any>>
  financial_ledger_balances_texta9affProps: any 
  setfinancial_ledger_balances_texta9affProps: React.Dispatch<React.SetStateAction<any>>
  original_balance8c568: any,
  setoriginal_balance8c568:React.Dispatch<React.SetStateAction<any>>
  original_balance8c568Props: any 
  setoriginal_balance8c568Props: React.Dispatch<React.SetStateAction<any>>
  current_balfe72d: any,
  setcurrent_balfe72d:React.Dispatch<React.SetStateAction<any>>
  current_balfe72dProps: any 
  setcurrent_balfe72dProps: React.Dispatch<React.SetStateAction<any>>
  legal_jurisdiction_venue_textb57ee: any,
  setlegal_jurisdiction_venue_textb57ee:React.Dispatch<React.SetStateAction<any>>
  legal_jurisdiction_venue_textb57eeProps: any 
  setlegal_jurisdiction_venue_textb57eeProps: React.Dispatch<React.SetStateAction<any>>
  legal_state15786: any,
  setlegal_state15786:React.Dispatch<React.SetStateAction<any>>
  legal_state15786Props: any 
  setlegal_state15786Props: React.Dispatch<React.SetStateAction<any>>
  court_code02ae6: any,
  setcourt_code02ae6:React.Dispatch<React.SetStateAction<any>>
  court_code02ae6Props: any 
  setcourt_code02ae6Props: React.Dispatch<React.SetStateAction<any>>
  comments47d53: any,
  setcomments47d53:React.Dispatch<React.SetStateAction<any>>
  comments47d53Props: any 
  setcomments47d53Props: React.Dispatch<React.SetStateAction<any>>
  divider394d5: any,
  setdivider394d5:React.Dispatch<React.SetStateAction<any>>
  divider394d5Props: any 
  setdivider394d5Props: React.Dispatch<React.SetStateAction<any>>
  cancel_btnf451f: any,
  setcancel_btnf451f:React.Dispatch<React.SetStateAction<any>>
  cancel_btnf451fProps: any 
  setcancel_btnf451fProps: React.Dispatch<React.SetStateAction<any>>
  update_account_numberd20e3: any,
  setupdate_account_numberd20e3:React.Dispatch<React.SetStateAction<any>>
  update_account_numberd20e3Props: any 
  setupdate_account_numberd20e3Props: React.Dispatch<React.SetStateAction<any>>
  submit_btn703a5: any,
  setsubmit_btn703a5:React.Dispatch<React.SetStateAction<any>>
  submit_btn703a5Props: any 
  setsubmit_btn703a5Props: React.Dispatch<React.SetStateAction<any>>
  divider_top04ea6: any,
  setdivider_top04ea6:React.Dispatch<React.SetStateAction<any>>
  divider_top04ea6Props: any 
  setdivider_top04ea6Props: React.Dispatch<React.SetStateAction<any>>
  documentuploadpaneldeb05: any,
  setdocumentuploadpaneldeb05:React.Dispatch<React.SetStateAction<any>>
  documentuploadpaneldeb05Props: any 
  setdocumentuploadpaneldeb05Props: React.Dispatch<React.SetStateAction<any>>
  dividerbfe2d: any,
  setdividerbfe2d:React.Dispatch<React.SetStateAction<any>>
  dividerbfe2dProps: any 
  setdividerbfe2dProps: React.Dispatch<React.SetStateAction<any>>
  cancel_btn01d0f: any,
  setcancel_btn01d0f:React.Dispatch<React.SetStateAction<any>>
  cancel_btn01d0fProps: any 
  setcancel_btn01d0fProps: React.Dispatch<React.SetStateAction<any>>
  submit_btn63ec5: any,
  setsubmit_btn63ec5:React.Dispatch<React.SetStateAction<any>>
  submit_btn63ec5Props: any 
  setsubmit_btn63ec5Props: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  dashboard_v1: any 
  setdashboard_v1: React.Dispatch<React.SetStateAction<any>>
  dashboard_v1Props: any 
  setdashboard_v1Props: React.Dispatch<React.SetStateAction<any>>
  fileupload_v1: any 
  setfileupload_v1: React.Dispatch<React.SetStateAction<any>>
  fileupload_v1Props: any 
  setfileupload_v1Props: React.Dispatch<React.SetStateAction<any>>
  review_v1: any 
  setreview_v1: React.Dispatch<React.SetStateAction<any>>
  review_v1Props: any 
  setreview_v1Props: React.Dispatch<React.SetStateAction<any>>
  viewaccountdetails_v1: any 
  setviewaccountdetails_v1: React.Dispatch<React.SetStateAction<any>>
  viewaccountdetails_v1Props: any 
  setviewaccountdetails_v1Props: React.Dispatch<React.SetStateAction<any>>
  docupload_v1: any 
  setdocupload_v1: React.Dispatch<React.SetStateAction<any>>
  docupload_v1Props: any 
  setdocupload_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_attachment_v1Props: any 
  setdfd_attachment_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_activitychecklistitem_v1Props: any 
  setdfd_activitychecklistitem_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_statecodecombo_v1Props: any 
  setdfd_statecodecombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_dashboardlist_v1Props: any 
  setdfd_dashboardlist_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_validation_v1Props: any 
  setdfd_validation_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_countycodecombo_v1Props: any 
  setdfd_countycodecombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_filescombo_v1Props: any 
  setdfd_filescombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_originalbalancecombo_v1Props: any 
  setdfd_originalbalancecombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_venuenamecombo_v1Props: any 
  setdfd_venuenamecombo_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_accounttotalcount_v1Props: any 
  setdfd_accounttotalcount_v1Props: React.Dispatch<React.SetStateAction<any>>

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
        const [oald_groupa89e9, setoald_groupa89e9 ] = React.useState<any>({}) 
    const [oald_groupa89e9Props, setoald_groupa89e9Props ] = React.useState<any>({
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
        const [oald_card_groupbf18c, setoald_card_groupbf18c ] = React.useState<any>({}) 
    const [oald_card_groupbf18cProps, setoald_card_groupbf18cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "oald_text",
            "total_count",
            "account_content",
      ]
      }) 
        const [dynamicactions942d2, setdynamicactions942d2 ] = React.useState<any>({}) 
    const [dynamicactions942d2Props, setdynamicactions942d2Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "export_btn",
            "upload_files_btn",
      ]
      }) 
        const [main_groupa2429, setmain_groupa2429 ] = React.useState<any>({}) 
    const [main_groupa2429Props, setmain_groupa2429Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "state_combo",
            "state_combo",
            "country_combo",
            "country_combo",
            "venues_combo",
            "venues_combo",
            "balance_combo",
            "balance_combo",
            "files_combo",
            "files_combo",
            "account_no_search",
            "search_btn",
      ]
      }) 
    
    const [leap_transaction_list678d4, setleap_transaction_list678d4 ] = React.useState<any>([]) 
    const [leap_transaction_list678d4Props, setleap_transaction_list678d4Props ] = React.useState<any>({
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
        const [file_upload_main_group69914, setfile_upload_main_group69914 ] = React.useState<any>({}) 
    const [file_upload_main_group69914Props, setfile_upload_main_group69914Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "documentuploader",
            "divider",
            "cancel_btn",
            "submit_btn",
      ]
      }) 
        const [review_mani_group5c4b1, setreview_mani_group5c4b1 ] = React.useState<any>({}) 
    const [review_mani_group5c4b1Props, setreview_mani_group5c4b1Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "doc_url",
      ]
      }) 
        const [account_detail_group5d91d, setaccount_detail_group5d91d ] = React.useState<any>({}) 
    const [account_detail_group5d91dProps, setaccount_detail_group5d91dProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "account_text",
            "account_no",
            "cust_name",
            "divider",
            "state_code",
            "venue_name",
            "status_checks_customwidget",
            "ready_for_attorney_review_text",
      ]
      }) 
        const [view_account_details_maingroupee853, setview_account_details_maingroupee853 ] = React.useState<any>({}) 
    const [view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "divider",
      ]
      }) 
        const [account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d ] = React.useState<any>({}) 
    const [account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "account_batch_identification_text",
            "batch_id_btn",
            "batch_id",
            "account_no",
            "batch_name",
            "cust_ssn",
            "seller_name",
      ]
      }) 
        const [validation_group43a27, setvalidation_group43a27 ] = React.useState<any>({}) 
    const [validation_group43a27Props, setvalidation_group43a27Props ] = React.useState<any>({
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
        const [dynamic_groupc1319, setdynamic_groupc1319 ] = React.useState<any>({}) 
    const [dynamic_groupc1319Props, setdynamic_groupc1319Props ] = React.useState<any>({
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
            "action_type_text",
            "action_type",
            "action_code_text",
            "action_code",
            "comments",
      ]
      }) 
        const [timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b ] = React.useState<any>({}) 
    const [timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "timeline_compliance_dates_text",
            "original_balance_date",
            "placement_date",
            "last_pay_date",
            "sol_date",
      ]
      }) 
        const [financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e ] = React.useState<any>({}) 
    const [financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "financial_ledger_balances_text",
            "original_balance",
            "current_date_balance",
      ]
      }) 
        const [legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a ] = React.useState<any>({}) 
    const [legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "legal_jurisdiction_venue_text",
            "legal_state",
            "legal_state",
            "state_code",
            "venue_name",
      ]
      }) 
        const [comments_group105ef, setcomments_group105ef ] = React.useState<any>({}) 
    const [comments_group105efProps, setcomments_group105efProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "comments",
      ]
      }) 
        const [dynamicactionsf109a, setdynamicactionsf109a ] = React.useState<any>({}) 
    const [dynamicactionsf109aProps, setdynamicactionsf109aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cancel_btn",
            "update_account_number",
            "submit_btn",
      ]
      }) 
        const [file_upload_main_group7f67b, setfile_upload_main_group7f67b ] = React.useState<any>({}) 
    const [file_upload_main_group7f67bProps, setfile_upload_main_group7f67bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "documentuploadpanel",
            "divider",
            "cancel_btn",
            "submit_btn",
      ]
      }) 
   const [oald_textaadd5,setoald_textaadd5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [oald_textaadd5Props,setoald_textaadd5Props] = React.useState<any>({}) 
   const [account_total_count4c2b7,setaccount_total_count4c2b7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_total_count4c2b7Props,setaccount_total_count4c2b7Props] = React.useState<any>({}) 
   const [account_content23f93,setaccount_content23f93] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_content23f93Props,setaccount_content23f93Props] = React.useState<any>({}) 
   const [export_btn82047,setexport_btn82047] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [export_btn82047Props,setexport_btn82047Props] = React.useState<any>({}) 
   const [upload_files_btn02faf,setupload_files_btn02faf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [upload_files_btn02fafProps,setupload_files_btn02fafProps] = React.useState<any>({}) 
   const [state_combo84583,setstate_combo84583] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [state_combo84583Props,setstate_combo84583Props] = React.useState<any>({}) 
   const [country_comboc9ba3,setcountry_comboc9ba3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [country_comboc9ba3Props,setcountry_comboc9ba3Props] = React.useState<any>({}) 
   const [venues_combo7938b,setvenues_combo7938b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [venues_combo7938bProps,setvenues_combo7938bProps] = React.useState<any>({}) 
   const [balance_combo92d15,setbalance_combo92d15] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [balance_combo92d15Props,setbalance_combo92d15Props] = React.useState<any>({}) 
   const [files_combo88b71,setfiles_combo88b71] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [files_combo88b71Props,setfiles_combo88b71Props] = React.useState<any>({}) 
   const [account_no_search212ea,setaccount_no_search212ea] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_no_search212eaProps,setaccount_no_search212eaProps] = React.useState<any>({}) 
   const [search_btnd8f9a,setsearch_btnd8f9a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [search_btnd8f9aProps,setsearch_btnd8f9aProps] = React.useState<any>({}) 
   const [accounte4329,setaccounte4329] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [accounte4329Props,setaccounte4329Props] = React.useState<any>({}) 
   const [state4f128,setstate4f128] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [state4f128Props,setstate4f128Props] = React.useState<any>({}) 
   const [country58ea0,setcountry58ea0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [country58ea0Props,setcountry58ea0Props] = React.useState<any>({}) 
   const [venue54507,setvenue54507] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [venue54507Props,setvenue54507Props] = React.useState<any>({}) 
   const [sellerb6a27,setsellerb6a27] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sellerb6a27Props,setsellerb6a27Props] = React.useState<any>({}) 
   const [placed04252,setplaced04252] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [placed04252Props,setplaced04252Props] = React.useState<any>({}) 
   const [task_duece6f9,settask_duece6f9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [task_duece6f9Props,settask_duece6f9Props] = React.useState<any>({}) 
   const [sol2a240,setsol2a240] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sol2a240Props,setsol2a240Props] = React.useState<any>({}) 
   const [balance7ece0,setbalance7ece0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [balance7ece0Props,setbalance7ece0Props] = React.useState<any>({}) 
   const [notesffa9b,setnotesffa9b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [notesffa9bProps,setnotesffa9bProps] = React.useState<any>({}) 
   const [validate_btn2daba,setvalidate_btn2daba] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [validate_btn2dabaProps,setvalidate_btn2dabaProps] = React.useState<any>({}) 
   const [action_btn17b7e,setaction_btn17b7e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [action_btn17b7eProps,setaction_btn17b7eProps] = React.useState<any>({}) 
   const [doc_upload_btn2095e,setdoc_upload_btn2095e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [doc_upload_btn2095eProps,setdoc_upload_btn2095eProps] = React.useState<any>({}) 
   const [divider_topc6b0a,setdivider_topc6b0a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider_topc6b0aProps,setdivider_topc6b0aProps] = React.useState<any>({}) 
   const [documentuploader7c7b2,setdocumentuploader7c7b2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentuploader7c7b2Props,setdocumentuploader7c7b2Props] = React.useState<any>({}) 
   const [divider7e940,setdivider7e940] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider7e940Props,setdivider7e940Props] = React.useState<any>({}) 
   const [cancel_btn8f797,setcancel_btn8f797] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel_btn8f797Props,setcancel_btn8f797Props] = React.useState<any>({}) 
   const [submit_btnedd0d,setsubmit_btnedd0d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [submit_btnedd0dProps,setsubmit_btnedd0dProps] = React.useState<any>({}) 
   const [account_text5b1a1,setaccount_text5b1a1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_text5b1a1Props,setaccount_text5b1a1Props] = React.useState<any>({}) 
   const [account_nodf7f1,setaccount_nodf7f1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_nodf7f1Props,setaccount_nodf7f1Props] = React.useState<any>({}) 
   const [cust_name6acd2,setcust_name6acd2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cust_name6acd2Props,setcust_name6acd2Props] = React.useState<any>({}) 
   const [divider42bd0,setdivider42bd0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider42bd0Props,setdivider42bd0Props] = React.useState<any>({}) 
   const [state_code0774d,setstate_code0774d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [state_code0774dProps,setstate_code0774dProps] = React.useState<any>({}) 
   const [venue_namea8b91,setvenue_namea8b91] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [venue_namea8b91Props,setvenue_namea8b91Props] = React.useState<any>({}) 
   const [status_checks_customwidget645d2,setstatus_checks_customwidget645d2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [status_checks_customwidget645d2Props,setstatus_checks_customwidget645d2Props] = React.useState<any>({}) 
   const [ready_for_attorney_review_text9b85d,setready_for_attorney_review_text9b85d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [ready_for_attorney_review_text9b85dProps,setready_for_attorney_review_text9b85dProps] = React.useState<any>({}) 
   const [view_customwidget59e45,setview_customwidget59e45] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [view_customwidget59e45Props,setview_customwidget59e45Props] = React.useState<any>({}) 
   const [divider_topdab38,setdivider_topdab38] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider_topdab38Props,setdivider_topdab38Props] = React.useState<any>({}) 
   const [account_batch_identification_text562c1,setaccount_batch_identification_text562c1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_batch_identification_text562c1Props,setaccount_batch_identification_text562c1Props] = React.useState<any>({}) 
   const [batch_id_btnb4d70,setbatch_id_btnb4d70] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [batch_id_btnb4d70Props,setbatch_id_btnb4d70Props] = React.useState<any>({}) 
   const [batch_idf1f0a,setbatch_idf1f0a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [batch_idf1f0aProps,setbatch_idf1f0aProps] = React.useState<any>({}) 
   const [account_no272dc,setaccount_no272dc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_no272dcProps,setaccount_no272dcProps] = React.useState<any>({}) 
   const [batch_name5dc61,setbatch_name5dc61] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [batch_name5dc61Props,setbatch_name5dc61Props] = React.useState<any>({}) 
   const [cust_ssn73570,setcust_ssn73570] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cust_ssn73570Props,setcust_ssn73570Props] = React.useState<any>({}) 
   const [seller_named7055,setseller_named7055] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [seller_named7055Props,setseller_named7055Props] = React.useState<any>({}) 
   const [iconaec29,seticonaec29] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [iconaec29Props,seticonaec29Props] = React.useState<any>({}) 
   const [action_type_textfebbe,setaction_type_textfebbe] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [action_type_textfebbeProps,setaction_type_textfebbeProps] = React.useState<any>({}) 
   const [action_typeb8025,setaction_typeb8025] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [action_typeb8025Props,setaction_typeb8025Props] = React.useState<any>({}) 
   const [action_code_text541f8,setaction_code_text541f8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [action_code_text541f8Props,setaction_code_text541f8Props] = React.useState<any>({}) 
   const [action_code19c80,setaction_code19c80] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [action_code19c80Props,setaction_code19c80Props] = React.useState<any>({}) 
   const [commentsce9ff,setcommentsce9ff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [commentsce9ffProps,setcommentsce9ffProps] = React.useState<any>({}) 
   const [timeline_compliance_dates_textcd651,settimeline_compliance_dates_textcd651] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [timeline_compliance_dates_textcd651Props,settimeline_compliance_dates_textcd651Props] = React.useState<any>({}) 
   const [open_datedf731,setopen_datedf731] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [open_datedf731Props,setopen_datedf731Props] = React.useState<any>({}) 
   const [placement_date6ad03,setplacement_date6ad03] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [placement_date6ad03Props,setplacement_date6ad03Props] = React.useState<any>({}) 
   const [last_pay_date19171,setlast_pay_date19171] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [last_pay_date19171Props,setlast_pay_date19171Props] = React.useState<any>({}) 
   const [sol_date68049,setsol_date68049] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sol_date68049Props,setsol_date68049Props] = React.useState<any>({}) 
   const [financial_ledger_balances_texta9aff,setfinancial_ledger_balances_texta9aff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [financial_ledger_balances_texta9affProps,setfinancial_ledger_balances_texta9affProps] = React.useState<any>({}) 
   const [original_balance8c568,setoriginal_balance8c568] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [original_balance8c568Props,setoriginal_balance8c568Props] = React.useState<any>({}) 
   const [current_balfe72d,setcurrent_balfe72d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [current_balfe72dProps,setcurrent_balfe72dProps] = React.useState<any>({}) 
   const [legal_jurisdiction_venue_textb57ee,setlegal_jurisdiction_venue_textb57ee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [legal_jurisdiction_venue_textb57eeProps,setlegal_jurisdiction_venue_textb57eeProps] = React.useState<any>({}) 
   const [legal_state15786,setlegal_state15786] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [legal_state15786Props,setlegal_state15786Props] = React.useState<any>({}) 
   const [court_code02ae6,setcourt_code02ae6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [court_code02ae6Props,setcourt_code02ae6Props] = React.useState<any>({}) 
   const [comments47d53,setcomments47d53] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [comments47d53Props,setcomments47d53Props] = React.useState<any>({}) 
   const [divider394d5,setdivider394d5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider394d5Props,setdivider394d5Props] = React.useState<any>({}) 
   const [cancel_btnf451f,setcancel_btnf451f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel_btnf451fProps,setcancel_btnf451fProps] = React.useState<any>({}) 
   const [update_account_numberd20e3,setupdate_account_numberd20e3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [update_account_numberd20e3Props,setupdate_account_numberd20e3Props] = React.useState<any>({}) 
   const [submit_btn703a5,setsubmit_btn703a5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [submit_btn703a5Props,setsubmit_btn703a5Props] = React.useState<any>({}) 
   const [divider_top04ea6,setdivider_top04ea6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider_top04ea6Props,setdivider_top04ea6Props] = React.useState<any>({}) 
   const [documentuploadpaneldeb05,setdocumentuploadpaneldeb05] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentuploadpaneldeb05Props,setdocumentuploadpaneldeb05Props] = React.useState<any>({}) 
   const [dividerbfe2d,setdividerbfe2d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dividerbfe2dProps,setdividerbfe2dProps] = React.useState<any>({}) 
   const [cancel_btn01d0f,setcancel_btn01d0f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cancel_btn01d0fProps,setcancel_btn01d0fProps] = React.useState<any>({}) 
   const [submit_btn63ec5,setsubmit_btn63ec5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [submit_btn63ec5Props,setsubmit_btn63ec5Props] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       textoald_textaadd5:false,
       textaccount_total_count4c2b7:false,
       textaccount_content23f93:false,
       buttonexport_btn82047:false,
       buttonupload_files_btn02faf:false,
       comboboxstate_combo84583:false,
       comboboxcountry_comboc9ba3:false,
       comboboxvenues_combo7938b:false,
       comboboxbalance_combo92d15:false,
       comboboxfiles_combo88b71:false,
       textinputaccount_no_search212ea:false,
       buttonsearch_btnd8f9a:false,
       columnaccounte4329:false,
       columnstate4f128:false,
       columncountry58ea0:false,
       columnvenue54507:false,
       columnsellerb6a27:false,
       columnplaced04252:false,
       columntask_duece6f9:false,
       columnsol2a240:false,
       columnbalance7ece0:false,
       columnnotesffa9b:false,
       buttonvalidate_btn2daba:false,
       buttonaction_btn17b7e:false,
       buttondoc_upload_btn2095e:false,
       dividerdivider_topc6b0a:false,
       documentuploaderdocumentuploader7c7b2:false,
       dividerdivider7e940:false,
       buttoncancel_btn8f797:false,
       buttonsubmit_btnedd0d:false,
       textaccount_text5b1a1:false,
       textaccount_nodf7f1:false,
       textcust_name6acd2:false,
       dividerdivider42bd0:false,
       textstate_code0774d:false,
       textvenue_namea8b91:false,
       customwidgetstatus_checks_customwidget645d2:false,
       textready_for_attorney_review_text9b85d:false,
       customwidgetview_customwidget59e45:false,
       dividerdivider_topdab38:false,
       textaccount_batch_identification_text562c1:false,
       buttonbatch_id_btnb4d70:false,
       textinputbatch_idf1f0a:false,
       textinputaccount_no272dc:false,
       textinputbatch_name5dc61:false,
       textinputcust_ssn73570:false,
       textinputseller_named7055:false,
       iconiconaec29:false,
       textaction_type_textfebbe:false,
       textaction_typeb8025:false,
       textaction_code_text541f8:false,
       textaction_code19c80:false,
       textcommentsce9ff:false,
       texttimeline_compliance_dates_textcd651:false,
       datepickeropen_datedf731:false,
       datepickerplacement_date6ad03:false,
       datepickerlast_pay_date19171:false,
       datepickersol_date68049:false,
       textfinancial_ledger_balances_texta9aff:false,
       textinputoriginal_balance8c568:false,
       textinputcurrent_balfe72d:false,
       textlegal_jurisdiction_venue_textb57ee:false,
       dropdownlegal_state15786:false,
       textinputcourt_code02ae6:false,
       textareacomments47d53:false,
       dividerdivider394d5:false,
       buttoncancel_btnf451f:false,
       buttonupdate_account_numberd20e3:false,
       buttonsubmit_btn703a5:false,
       dividerdivider_top04ea6:false,
       documentuploadpaneldocumentuploadpaneldeb05:false,
       dividerdividerbfe2d:false,
       buttoncancel_btn01d0f:false,
       buttonsubmit_btn63ec5:false,
       groupoald_groupa89e9:false,
       groupoald_card_groupbf18c:false,
       groupdynamicactions942d2:false,
       groupmain_groupa2429:false,
       tableleap_transaction_list678d4:false,
       groupfile_upload_main_group69914:false,
       groupreview_mani_group5c4b1:false,
       groupaccount_detail_group5d91d:false,
       groupview_account_details_maingroupee853:false,
       groupaccount_batch_identification_groupab61d:false,
       groupvalidation_group43a27:false,
       groupdynamic_groupc1319:false,
       grouptimeline_compliance_dates_group8109b:false,
       groupfinancial_ledger_balances_group3ab6e:false,
       grouplegal_jurisdiction_venue_group9cf8a:false,
       groupcomments_group105ef:false,
       groupdynamicactionsf109a:false,
       groupfile_upload_main_group7f67b:false,
      })

  ////// screen states 
  const [dashboard_v1,setdashboard_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [dashboard_v1Props,setdashboard_v1Props] = React.useState<any>({})
  const [fileupload_v1,setfileupload_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [fileupload_v1Props,setfileupload_v1Props] = React.useState<any>({})
  const [review_v1,setreview_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [review_v1Props,setreview_v1Props] = React.useState<any>({})
  const [viewaccountdetails_v1,setviewaccountdetails_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [viewaccountdetails_v1Props,setviewaccountdetails_v1Props] = React.useState<any>({})
  const [docupload_v1,setdocupload_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [docupload_v1Props,setdocupload_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_attachment_v1Props,setdfd_attachment_v1Props] = React.useState<any>([])
  const [dfd_activitychecklistitem_v1Props,setdfd_activitychecklistitem_v1Props] = React.useState<any>([])
  const [dfd_statecodecombo_v1Props,setdfd_statecodecombo_v1Props] = React.useState<any>([])
  const [dfd_dashboardlist_v1Props,setdfd_dashboardlist_v1Props] = React.useState<any>([])
  const [dfd_validation_v1Props,setdfd_validation_v1Props] = React.useState<any>([])
  const [dfd_countycodecombo_v1Props,setdfd_countycodecombo_v1Props] = React.useState<any>([])
  const [dfd_filescombo_v1Props,setdfd_filescombo_v1Props] = React.useState<any>([])
  const [dfd_originalbalancecombo_v1Props,setdfd_originalbalancecombo_v1Props] = React.useState<any>([])
  const [dfd_venuenamecombo_v1Props,setdfd_venuenamecombo_v1Props] = React.useState<any>([])
  const [dfd_accounttotalcount_v1Props,setdfd_accounttotalcount_v1Props] = React.useState<any>([])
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
    setoald_textaadd5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_total_count4c2b7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_content23f93(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setexport_btn82047(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setupload_files_btn02faf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstate_combo84583(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcountry_comboc9ba3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvenues_combo7938b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbalance_combo92d15(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfiles_combo88b71(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_no_search212ea(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsearch_btnd8f9a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccounte4329(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstate4f128(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcountry58ea0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvenue54507(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsellerb6a27(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setplaced04252(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settask_duece6f9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsol2a240(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbalance7ece0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnotesffa9b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalidate_btn2daba(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaction_btn17b7e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdoc_upload_btn2095e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider_topc6b0a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentuploader7c7b2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider7e940(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel_btn8f797(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsubmit_btnedd0d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_text5b1a1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_nodf7f1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcust_name6acd2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider42bd0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstate_code0774d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvenue_namea8b91(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstatus_checks_customwidget645d2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setready_for_attorney_review_text9b85d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setview_customwidget59e45(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider_topdab38(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_batch_identification_text562c1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbatch_id_btnb4d70(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbatch_idf1f0a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_no272dc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbatch_name5dc61(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcust_ssn73570(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setseller_named7055(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    seticonaec29(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaction_type_textfebbe(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaction_typeb8025(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaction_code_text541f8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaction_code19c80(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcommentsce9ff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settimeline_compliance_dates_textcd651(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setopen_datedf731(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setplacement_date6ad03(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlast_pay_date19171(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsol_date68049(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfinancial_ledger_balances_texta9aff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setoriginal_balance8c568(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrent_balfe72d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlegal_jurisdiction_venue_textb57ee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlegal_state15786(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcourt_code02ae6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcomments47d53(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider394d5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel_btnf451f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setupdate_account_numberd20e3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsubmit_btn703a5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider_top04ea6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentuploadpaneldeb05(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdividerbfe2d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcancel_btn01d0f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsubmit_btn63ec5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        setoald_groupa89e9({}) 
    setoald_groupa89e9Props({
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
        setoald_card_groupbf18c({}) 
    setoald_card_groupbf18cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "oald_text",
            "total_count",
            "account_content",
      ]
      }) 
        setdynamicactions942d2({}) 
    setdynamicactions942d2Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "export_btn",
            "upload_files_btn",
      ]
      }) 
        setmain_groupa2429({}) 
    setmain_groupa2429Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "state_combo",
            "state_combo",
            "country_combo",
            "country_combo",
            "venues_combo",
            "venues_combo",
            "balance_combo",
            "balance_combo",
            "files_combo",
            "files_combo",
            "account_no_search",
            "search_btn",
      ]
      }) 
    
    setleap_transaction_list678d4([]) 
    setleap_transaction_list678d4Props({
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
        setfile_upload_main_group69914({}) 
    setfile_upload_main_group69914Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "documentuploader",
            "divider",
            "cancel_btn",
            "submit_btn",
      ]
      }) 
        setreview_mani_group5c4b1({}) 
    setreview_mani_group5c4b1Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "doc_url",
      ]
      }) 
        setaccount_detail_group5d91d({}) 
    setaccount_detail_group5d91dProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "account_text",
            "account_no",
            "cust_name",
            "divider",
            "state_code",
            "venue_name",
            "status_checks_customwidget",
            "ready_for_attorney_review_text",
      ]
      }) 
        setview_account_details_maingroupee853({}) 
    setview_account_details_maingroupee853Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "divider",
      ]
      }) 
        setaccount_batch_identification_groupab61d({}) 
    setaccount_batch_identification_groupab61dProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "account_batch_identification_text",
            "batch_id_btn",
            "batch_id",
            "account_no",
            "batch_name",
            "cust_ssn",
            "seller_name",
      ]
      }) 
        setvalidation_group43a27({}) 
    setvalidation_group43a27Props({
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
        setdynamic_groupc1319({}) 
    setdynamic_groupc1319Props({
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
            "action_type_text",
            "action_type",
            "action_code_text",
            "action_code",
            "comments",
      ]
      }) 
        settimeline_compliance_dates_group8109b({}) 
    settimeline_compliance_dates_group8109bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "timeline_compliance_dates_text",
            "original_balance_date",
            "placement_date",
            "last_pay_date",
            "sol_date",
      ]
      }) 
        setfinancial_ledger_balances_group3ab6e({}) 
    setfinancial_ledger_balances_group3ab6eProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "financial_ledger_balances_text",
            "original_balance",
            "current_date_balance",
      ]
      }) 
        setlegal_jurisdiction_venue_group9cf8a({}) 
    setlegal_jurisdiction_venue_group9cf8aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "legal_jurisdiction_venue_text",
            "legal_state",
            "legal_state",
            "state_code",
            "venue_name",
      ]
      }) 
        setcomments_group105ef({}) 
    setcomments_group105efProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "comments",
      ]
      }) 
        setdynamicactionsf109a({}) 
    setdynamicactionsf109aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "cancel_btn",
            "update_account_number",
            "submit_btn",
      ]
      }) 
        setfile_upload_main_group7f67b({}) 
    setfile_upload_main_group7f67bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "divider_top",
            "documentuploadpanel",
            "divider",
            "cancel_btn",
            "submit_btn",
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
        oald_groupa89e9, 
        setoald_groupa89e9,
        oald_groupa89e9Props, 
        setoald_groupa89e9Props,
        oald_card_groupbf18c, 
        setoald_card_groupbf18c,
        oald_card_groupbf18cProps, 
        setoald_card_groupbf18cProps,
        dynamicactions942d2, 
        setdynamicactions942d2,
        dynamicactions942d2Props, 
        setdynamicactions942d2Props,
        main_groupa2429, 
        setmain_groupa2429,
        main_groupa2429Props, 
        setmain_groupa2429Props,
        leap_transaction_list678d4, 
        setleap_transaction_list678d4,
        leap_transaction_list678d4Props, 
        setleap_transaction_list678d4Props,
        file_upload_main_group69914, 
        setfile_upload_main_group69914,
        file_upload_main_group69914Props, 
        setfile_upload_main_group69914Props,
        review_mani_group5c4b1, 
        setreview_mani_group5c4b1,
        review_mani_group5c4b1Props, 
        setreview_mani_group5c4b1Props,
        account_detail_group5d91d, 
        setaccount_detail_group5d91d,
        account_detail_group5d91dProps, 
        setaccount_detail_group5d91dProps,
        view_account_details_maingroupee853, 
        setview_account_details_maingroupee853,
        view_account_details_maingroupee853Props, 
        setview_account_details_maingroupee853Props,
        account_batch_identification_groupab61d, 
        setaccount_batch_identification_groupab61d,
        account_batch_identification_groupab61dProps, 
        setaccount_batch_identification_groupab61dProps,
        validation_group43a27, 
        setvalidation_group43a27,
        validation_group43a27Props, 
        setvalidation_group43a27Props,
        dynamic_groupc1319, 
        setdynamic_groupc1319,
        dynamic_groupc1319Props, 
        setdynamic_groupc1319Props,
        timeline_compliance_dates_group8109b, 
        settimeline_compliance_dates_group8109b,
        timeline_compliance_dates_group8109bProps, 
        settimeline_compliance_dates_group8109bProps,
        financial_ledger_balances_group3ab6e, 
        setfinancial_ledger_balances_group3ab6e,
        financial_ledger_balances_group3ab6eProps, 
        setfinancial_ledger_balances_group3ab6eProps,
        legal_jurisdiction_venue_group9cf8a, 
        setlegal_jurisdiction_venue_group9cf8a,
        legal_jurisdiction_venue_group9cf8aProps, 
        setlegal_jurisdiction_venue_group9cf8aProps,
        comments_group105ef, 
        setcomments_group105ef,
        comments_group105efProps, 
        setcomments_group105efProps,
        dynamicactionsf109a, 
        setdynamicactionsf109a,
        dynamicactionsf109aProps, 
        setdynamicactionsf109aProps,
        file_upload_main_group7f67b, 
        setfile_upload_main_group7f67b,
        file_upload_main_group7f67bProps, 
        setfile_upload_main_group7f67bProps,
        oald_textaadd5,
        setoald_textaadd5, 
        oald_textaadd5Props,
        setoald_textaadd5Props,
        account_total_count4c2b7,
        setaccount_total_count4c2b7, 
        account_total_count4c2b7Props,
        setaccount_total_count4c2b7Props,
        account_content23f93,
        setaccount_content23f93, 
        account_content23f93Props,
        setaccount_content23f93Props,
        export_btn82047,
        setexport_btn82047, 
        export_btn82047Props,
        setexport_btn82047Props,
        upload_files_btn02faf,
        setupload_files_btn02faf, 
        upload_files_btn02fafProps,
        setupload_files_btn02fafProps,
        state_combo84583,
        setstate_combo84583, 
        state_combo84583Props,
        setstate_combo84583Props,
        country_comboc9ba3,
        setcountry_comboc9ba3, 
        country_comboc9ba3Props,
        setcountry_comboc9ba3Props,
        venues_combo7938b,
        setvenues_combo7938b, 
        venues_combo7938bProps,
        setvenues_combo7938bProps,
        balance_combo92d15,
        setbalance_combo92d15, 
        balance_combo92d15Props,
        setbalance_combo92d15Props,
        files_combo88b71,
        setfiles_combo88b71, 
        files_combo88b71Props,
        setfiles_combo88b71Props,
        account_no_search212ea,
        setaccount_no_search212ea, 
        account_no_search212eaProps,
        setaccount_no_search212eaProps,
        search_btnd8f9a,
        setsearch_btnd8f9a, 
        search_btnd8f9aProps,
        setsearch_btnd8f9aProps,
        accounte4329,
        setaccounte4329, 
        accounte4329Props,
        setaccounte4329Props,
        state4f128,
        setstate4f128, 
        state4f128Props,
        setstate4f128Props,
        country58ea0,
        setcountry58ea0, 
        country58ea0Props,
        setcountry58ea0Props,
        venue54507,
        setvenue54507, 
        venue54507Props,
        setvenue54507Props,
        sellerb6a27,
        setsellerb6a27, 
        sellerb6a27Props,
        setsellerb6a27Props,
        placed04252,
        setplaced04252, 
        placed04252Props,
        setplaced04252Props,
        task_duece6f9,
        settask_duece6f9, 
        task_duece6f9Props,
        settask_duece6f9Props,
        sol2a240,
        setsol2a240, 
        sol2a240Props,
        setsol2a240Props,
        balance7ece0,
        setbalance7ece0, 
        balance7ece0Props,
        setbalance7ece0Props,
        notesffa9b,
        setnotesffa9b, 
        notesffa9bProps,
        setnotesffa9bProps,
        validate_btn2daba,
        setvalidate_btn2daba, 
        validate_btn2dabaProps,
        setvalidate_btn2dabaProps,
        action_btn17b7e,
        setaction_btn17b7e, 
        action_btn17b7eProps,
        setaction_btn17b7eProps,
        doc_upload_btn2095e,
        setdoc_upload_btn2095e, 
        doc_upload_btn2095eProps,
        setdoc_upload_btn2095eProps,
        divider_topc6b0a,
        setdivider_topc6b0a, 
        divider_topc6b0aProps,
        setdivider_topc6b0aProps,
        documentuploader7c7b2,
        setdocumentuploader7c7b2, 
        documentuploader7c7b2Props,
        setdocumentuploader7c7b2Props,
        divider7e940,
        setdivider7e940, 
        divider7e940Props,
        setdivider7e940Props,
        cancel_btn8f797,
        setcancel_btn8f797, 
        cancel_btn8f797Props,
        setcancel_btn8f797Props,
        submit_btnedd0d,
        setsubmit_btnedd0d, 
        submit_btnedd0dProps,
        setsubmit_btnedd0dProps,
        account_text5b1a1,
        setaccount_text5b1a1, 
        account_text5b1a1Props,
        setaccount_text5b1a1Props,
        account_nodf7f1,
        setaccount_nodf7f1, 
        account_nodf7f1Props,
        setaccount_nodf7f1Props,
        cust_name6acd2,
        setcust_name6acd2, 
        cust_name6acd2Props,
        setcust_name6acd2Props,
        divider42bd0,
        setdivider42bd0, 
        divider42bd0Props,
        setdivider42bd0Props,
        state_code0774d,
        setstate_code0774d, 
        state_code0774dProps,
        setstate_code0774dProps,
        venue_namea8b91,
        setvenue_namea8b91, 
        venue_namea8b91Props,
        setvenue_namea8b91Props,
        status_checks_customwidget645d2,
        setstatus_checks_customwidget645d2, 
        status_checks_customwidget645d2Props,
        setstatus_checks_customwidget645d2Props,
        ready_for_attorney_review_text9b85d,
        setready_for_attorney_review_text9b85d, 
        ready_for_attorney_review_text9b85dProps,
        setready_for_attorney_review_text9b85dProps,
        view_customwidget59e45,
        setview_customwidget59e45, 
        view_customwidget59e45Props,
        setview_customwidget59e45Props,
        divider_topdab38,
        setdivider_topdab38, 
        divider_topdab38Props,
        setdivider_topdab38Props,
        account_batch_identification_text562c1,
        setaccount_batch_identification_text562c1, 
        account_batch_identification_text562c1Props,
        setaccount_batch_identification_text562c1Props,
        batch_id_btnb4d70,
        setbatch_id_btnb4d70, 
        batch_id_btnb4d70Props,
        setbatch_id_btnb4d70Props,
        batch_idf1f0a,
        setbatch_idf1f0a, 
        batch_idf1f0aProps,
        setbatch_idf1f0aProps,
        account_no272dc,
        setaccount_no272dc, 
        account_no272dcProps,
        setaccount_no272dcProps,
        batch_name5dc61,
        setbatch_name5dc61, 
        batch_name5dc61Props,
        setbatch_name5dc61Props,
        cust_ssn73570,
        setcust_ssn73570, 
        cust_ssn73570Props,
        setcust_ssn73570Props,
        seller_named7055,
        setseller_named7055, 
        seller_named7055Props,
        setseller_named7055Props,
        iconaec29,
        seticonaec29, 
        iconaec29Props,
        seticonaec29Props,
        action_type_textfebbe,
        setaction_type_textfebbe, 
        action_type_textfebbeProps,
        setaction_type_textfebbeProps,
        action_typeb8025,
        setaction_typeb8025, 
        action_typeb8025Props,
        setaction_typeb8025Props,
        action_code_text541f8,
        setaction_code_text541f8, 
        action_code_text541f8Props,
        setaction_code_text541f8Props,
        action_code19c80,
        setaction_code19c80, 
        action_code19c80Props,
        setaction_code19c80Props,
        commentsce9ff,
        setcommentsce9ff, 
        commentsce9ffProps,
        setcommentsce9ffProps,
        timeline_compliance_dates_textcd651,
        settimeline_compliance_dates_textcd651, 
        timeline_compliance_dates_textcd651Props,
        settimeline_compliance_dates_textcd651Props,
        open_datedf731,
        setopen_datedf731, 
        open_datedf731Props,
        setopen_datedf731Props,
        placement_date6ad03,
        setplacement_date6ad03, 
        placement_date6ad03Props,
        setplacement_date6ad03Props,
        last_pay_date19171,
        setlast_pay_date19171, 
        last_pay_date19171Props,
        setlast_pay_date19171Props,
        sol_date68049,
        setsol_date68049, 
        sol_date68049Props,
        setsol_date68049Props,
        financial_ledger_balances_texta9aff,
        setfinancial_ledger_balances_texta9aff, 
        financial_ledger_balances_texta9affProps,
        setfinancial_ledger_balances_texta9affProps,
        original_balance8c568,
        setoriginal_balance8c568, 
        original_balance8c568Props,
        setoriginal_balance8c568Props,
        current_balfe72d,
        setcurrent_balfe72d, 
        current_balfe72dProps,
        setcurrent_balfe72dProps,
        legal_jurisdiction_venue_textb57ee,
        setlegal_jurisdiction_venue_textb57ee, 
        legal_jurisdiction_venue_textb57eeProps,
        setlegal_jurisdiction_venue_textb57eeProps,
        legal_state15786,
        setlegal_state15786, 
        legal_state15786Props,
        setlegal_state15786Props,
        court_code02ae6,
        setcourt_code02ae6, 
        court_code02ae6Props,
        setcourt_code02ae6Props,
        comments47d53,
        setcomments47d53, 
        comments47d53Props,
        setcomments47d53Props,
        divider394d5,
        setdivider394d5, 
        divider394d5Props,
        setdivider394d5Props,
        cancel_btnf451f,
        setcancel_btnf451f, 
        cancel_btnf451fProps,
        setcancel_btnf451fProps,
        update_account_numberd20e3,
        setupdate_account_numberd20e3, 
        update_account_numberd20e3Props,
        setupdate_account_numberd20e3Props,
        submit_btn703a5,
        setsubmit_btn703a5, 
        submit_btn703a5Props,
        setsubmit_btn703a5Props,
        divider_top04ea6,
        setdivider_top04ea6, 
        divider_top04ea6Props,
        setdivider_top04ea6Props,
        documentuploadpaneldeb05,
        setdocumentuploadpaneldeb05, 
        documentuploadpaneldeb05Props,
        setdocumentuploadpaneldeb05Props,
        dividerbfe2d,
        setdividerbfe2d, 
        dividerbfe2dProps,
        setdividerbfe2dProps,
        cancel_btn01d0f,
        setcancel_btn01d0f, 
        cancel_btn01d0fProps,
        setcancel_btn01d0fProps,
        submit_btn63ec5,
        setsubmit_btn63ec5, 
        submit_btn63ec5Props,
        setsubmit_btn63ec5Props,
        ////// screen states 
          dashboard_v1,
          setdashboard_v1,
          dashboard_v1Props,
          setdashboard_v1Props,
          fileupload_v1,
          setfileupload_v1,
          fileupload_v1Props,
          setfileupload_v1Props,
          review_v1,
          setreview_v1,
          review_v1Props,
          setreview_v1Props,
          viewaccountdetails_v1,
          setviewaccountdetails_v1,
          viewaccountdetails_v1Props,
          setviewaccountdetails_v1Props,
          docupload_v1,
          setdocupload_v1,
          docupload_v1Props,
          setdocupload_v1Props,
        //////////

        ///////// dfd
        dfd_attachment_v1Props,
        setdfd_attachment_v1Props,
        dfd_activitychecklistitem_v1Props,
        setdfd_activitychecklistitem_v1Props,
        dfd_statecodecombo_v1Props,
        setdfd_statecodecombo_v1Props,
        dfd_dashboardlist_v1Props,
        setdfd_dashboardlist_v1Props,
        dfd_validation_v1Props,
        setdfd_validation_v1Props,
        dfd_countycodecombo_v1Props,
        setdfd_countycodecombo_v1Props,
        dfd_filescombo_v1Props,
        setdfd_filescombo_v1Props,
        dfd_originalbalancecombo_v1Props,
        setdfd_originalbalancecombo_v1Props,
        dfd_venuenamecombo_v1Props,
        setdfd_venuenamecombo_v1Props,
        dfd_accounttotalcount_v1Props,
        setdfd_accounttotalcount_v1Props,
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