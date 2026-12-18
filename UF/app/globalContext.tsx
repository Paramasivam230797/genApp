


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  create_new_group211a5: any 
  setcreate_new_group211a5: React.Dispatch<React.SetStateAction<any>>
  create_new_group211a5Props: any 
  setcreate_new_group211a5Props: React.Dispatch<React.SetStateAction<any>>
  group05eb6: any 
  setgroup05eb6: React.Dispatch<React.SetStateAction<any>>
  group05eb6Props: any 
  setgroup05eb6Props: React.Dispatch<React.SetStateAction<any>>
  overall_groupaf7ea: any 
  setoverall_groupaf7ea: React.Dispatch<React.SetStateAction<any>>
  overall_groupaf7eaProps: any 
  setoverall_groupaf7eaProps: React.Dispatch<React.SetStateAction<any>>
  overall_bgi_tab_group3c8b8: any 
  setoverall_bgi_tab_group3c8b8: React.Dispatch<React.SetStateAction<any>>
  overall_bgi_tab_group3c8b8Props: any 
  setoverall_bgi_tab_group3c8b8Props: React.Dispatch<React.SetStateAction<any>>
  your_details_tab_header7a800: any 
  setyour_details_tab_header7a800: React.Dispatch<React.SetStateAction<any>>
  your_details_tab_header7a800Props: any 
  setyour_details_tab_header7a800Props: React.Dispatch<React.SetStateAction<any>>
  your_details_overall_tab_group68f1c: any 
  setyour_details_overall_tab_group68f1c: React.Dispatch<React.SetStateAction<any>>
  your_details_overall_tab_group68f1cProps: any 
  setyour_details_overall_tab_group68f1cProps: React.Dispatch<React.SetStateAction<any>>
  your_details_group3132b: any 
  setyour_details_group3132b: React.Dispatch<React.SetStateAction<any>>
  your_details_group3132bProps: any 
  setyour_details_group3132bProps: React.Dispatch<React.SetStateAction<any>>
  about_the_guarentee_groupea51f: any 
  setabout_the_guarentee_groupea51f: React.Dispatch<React.SetStateAction<any>>
  about_the_guarentee_groupea51fProps: any 
  setabout_the_guarentee_groupea51fProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_group70efb: any 
  setguarantee_group70efb: React.Dispatch<React.SetStateAction<any>>
  guarantee_group70efbProps: any 
  setguarantee_group70efbProps: React.Dispatch<React.SetStateAction<any>>
  who_its_for_tab_headerceedd: any 
  setwho_its_for_tab_headerceedd: React.Dispatch<React.SetStateAction<any>>
  who_its_for_tab_headerceeddProps: any 
  setwho_its_for_tab_headerceeddProps: React.Dispatch<React.SetStateAction<any>>
  who_its_for_overall_tab_group7daff: any 
  setwho_its_for_overall_tab_group7daff: React.Dispatch<React.SetStateAction<any>>
  who_its_for_overall_tab_group7daffProps: any 
  setwho_its_for_overall_tab_group7daffProps: React.Dispatch<React.SetStateAction<any>>
  beneficiary_group26db8: any 
  setbeneficiary_group26db8: React.Dispatch<React.SetStateAction<any>>
  beneficiary_group26db8Props: any 
  setbeneficiary_group26db8Props: React.Dispatch<React.SetStateAction<any>>
  bank_groupcb2ee: any 
  setbank_groupcb2ee: React.Dispatch<React.SetStateAction<any>>
  bank_groupcb2eeProps: any 
  setbank_groupcb2eeProps: React.Dispatch<React.SetStateAction<any>>
  dates_and_security_tab_headerb3023: any 
  setdates_and_security_tab_headerb3023: React.Dispatch<React.SetStateAction<any>>
  dates_and_security_tab_headerb3023Props: any 
  setdates_and_security_tab_headerb3023Props: React.Dispatch<React.SetStateAction<any>>
  dates_sec_overall_tab_group7305b: any 
  setdates_sec_overall_tab_group7305b: React.Dispatch<React.SetStateAction<any>>
  dates_sec_overall_tab_group7305bProps: any 
  setdates_sec_overall_tab_group7305bProps: React.Dispatch<React.SetStateAction<any>>
  how_long_group6cc74: any 
  sethow_long_group6cc74: React.Dispatch<React.SetStateAction<any>>
  how_long_group6cc74Props: any 
  sethow_long_group6cc74Props: React.Dispatch<React.SetStateAction<any>>
  security_sub_group82dde: any 
  setsecurity_sub_group82dde: React.Dispatch<React.SetStateAction<any>>
  security_sub_group82ddeProps: any 
  setsecurity_sub_group82ddeProps: React.Dispatch<React.SetStateAction<any>>
  security_groupaa8f9: any 
  setsecurity_groupaa8f9: React.Dispatch<React.SetStateAction<any>>
  security_groupaa8f9Props: any 
  setsecurity_groupaa8f9Props: React.Dispatch<React.SetStateAction<any>>
  deposit_group473e9: any 
  setdeposit_group473e9: React.Dispatch<React.SetStateAction<any>>
  deposit_group473e9Props: any 
  setdeposit_group473e9Props: React.Dispatch<React.SetStateAction<any>>
  fd_group66329: any 
  setfd_group66329: React.Dispatch<React.SetStateAction<any>>
  fd_group66329Props: any 
  setfd_group66329Props: React.Dispatch<React.SetStateAction<any>>
  working_and_document_tab_header513ba: any 
  setworking_and_document_tab_header513ba: React.Dispatch<React.SetStateAction<any>>
  working_and_document_tab_header513baProps: any 
  setworking_and_document_tab_header513baProps: React.Dispatch<React.SetStateAction<any>>
  working_doc_overall_tab_groupaf67c: any 
  setworking_doc_overall_tab_groupaf67c: React.Dispatch<React.SetStateAction<any>>
  working_doc_overall_tab_groupaf67cProps: any 
  setworking_doc_overall_tab_groupaf67cProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_docx_group5c825: any 
  setguarantee_docx_group5c825: React.Dispatch<React.SetStateAction<any>>
  guarantee_docx_group5c825Props: any 
  setguarantee_docx_group5c825Props: React.Dispatch<React.SetStateAction<any>>
  wordingd670b: any 
  setwordingd670b: React.Dispatch<React.SetStateAction<any>>
  wordingd670bProps: any 
  setwordingd670bProps: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_0: any 
  setwordingd670b_0: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_0Props: any 
  setwordingd670b_0Props: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_1: any 
  setwordingd670b_1: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_1Props: any 
  setwordingd670b_1Props: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_2: any 
  setwordingd670b_2: React.Dispatch<React.SetStateAction<any>>
  wordingd670b_2Props: any 
  setwordingd670b_2Props: React.Dispatch<React.SetStateAction<any>>
  proof_group3fc79: any 
  setproof_group3fc79: React.Dispatch<React.SetStateAction<any>>
  proof_group3fc79Props: any 
  setproof_group3fc79Props: React.Dispatch<React.SetStateAction<any>>
  original_group2e3d4: any 
  setoriginal_group2e3d4: React.Dispatch<React.SetStateAction<any>>
  original_group2e3d4Props: any 
  setoriginal_group2e3d4Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_doc_group5b8e7: any 
  setguarantee_doc_group5b8e7: React.Dispatch<React.SetStateAction<any>>
  guarantee_doc_group5b8e7Props: any 
  setguarantee_doc_group5b8e7Props: React.Dispatch<React.SetStateAction<any>>
  confirm_and_signs_tab_headere9b32: any 
  setconfirm_and_signs_tab_headere9b32: React.Dispatch<React.SetStateAction<any>>
  confirm_and_signs_tab_headere9b32Props: any 
  setconfirm_and_signs_tab_headere9b32Props: React.Dispatch<React.SetStateAction<any>>
  confirm_signs_overall_tab_groupf822f: any 
  setconfirm_signs_overall_tab_groupf822f: React.Dispatch<React.SetStateAction<any>>
  confirm_signs_overall_tab_groupf822fProps: any 
  setconfirm_signs_overall_tab_groupf822fProps: React.Dispatch<React.SetStateAction<any>>
  amount_groupcccc6: any 
  setamount_groupcccc6: React.Dispatch<React.SetStateAction<any>>
  amount_groupcccc6Props: any 
  setamount_groupcccc6Props: React.Dispatch<React.SetStateAction<any>>
  further_group17691: any 
  setfurther_group17691: React.Dispatch<React.SetStateAction<any>>
  further_group17691Props: any 
  setfurther_group17691Props: React.Dispatch<React.SetStateAction<any>>
  application_no_groupe3457: any 
  setapplication_no_groupe3457: React.Dispatch<React.SetStateAction<any>>
  application_no_groupe3457Props: any 
  setapplication_no_groupe3457Props: React.Dispatch<React.SetStateAction<any>>
  credit_group7e103: any 
  setcredit_group7e103: React.Dispatch<React.SetStateAction<any>>
  credit_group7e103Props: any 
  setcredit_group7e103Props: React.Dispatch<React.SetStateAction<any>>
  account_group104ca: any 
  setaccount_group104ca: React.Dispatch<React.SetStateAction<any>>
  account_group104caProps: any 
  setaccount_group104caProps: React.Dispatch<React.SetStateAction<any>>
  fd_open_groupb1133: any 
  setfd_open_groupb1133: React.Dispatch<React.SetStateAction<any>>
  fd_open_groupb1133Props: any 
  setfd_open_groupb1133Props: React.Dispatch<React.SetStateAction<any>>
  declaration_group74c14: any 
  setdeclaration_group74c14: React.Dispatch<React.SetStateAction<any>>
  declaration_group74c14Props: any 
  setdeclaration_group74c14Props: React.Dispatch<React.SetStateAction<any>>
  overall_age_alert_groupf8d22: any 
  setoverall_age_alert_groupf8d22: React.Dispatch<React.SetStateAction<any>>
  overall_age_alert_groupf8d22Props: any 
  setoverall_age_alert_groupf8d22Props: React.Dispatch<React.SetStateAction<any>>
  age_group3d30d: any 
  setage_group3d30d: React.Dispatch<React.SetStateAction<any>>
  age_group3d30dProps: any 
  setage_group3d30dProps: React.Dispatch<React.SetStateAction<any>>
  condition_text_groupe8388: any 
  setcondition_text_groupe8388: React.Dispatch<React.SetStateAction<any>>
  condition_text_groupe8388Props: any 
  setcondition_text_groupe8388Props: React.Dispatch<React.SetStateAction<any>>
  overall_groupb4628: any 
  setoverall_groupb4628: React.Dispatch<React.SetStateAction<any>>
  overall_groupb4628Props: any 
  setoverall_groupb4628Props: React.Dispatch<React.SetStateAction<any>>
  hand_back_group2fa28: any 
  sethand_back_group2fa28: React.Dispatch<React.SetStateAction<any>>
  hand_back_group2fa28Props: any 
  sethand_back_group2fa28Props: React.Dispatch<React.SetStateAction<any>>
  new_bg_text46264: any,
  setnew_bg_text46264:React.Dispatch<React.SetStateAction<any>>
  new_bg_text46264Props: any 
  setnew_bg_text46264Props: React.Dispatch<React.SetStateAction<any>>
  create_btc9282: any,
  setcreate_btc9282:React.Dispatch<React.SetStateAction<any>>
  create_btc9282Props: any 
  setcreate_btc9282Props: React.Dispatch<React.SetStateAction<any>>
  about_header_textf963a: any,
  setabout_header_textf963a:React.Dispatch<React.SetStateAction<any>>
  about_header_textf963aProps: any 
  setabout_header_textf963aProps: React.Dispatch<React.SetStateAction<any>>
  about_sub_header_text969a8: any,
  setabout_sub_header_text969a8:React.Dispatch<React.SetStateAction<any>>
  about_sub_header_text969a8Props: any 
  setabout_sub_header_text969a8Props: React.Dispatch<React.SetStateAction<any>>
  about_header_texta6124: any,
  setabout_header_texta6124:React.Dispatch<React.SetStateAction<any>>
  about_header_texta6124Props: any 
  setabout_header_texta6124Props: React.Dispatch<React.SetStateAction<any>>
  agealert_customwidgeta07c1: any,
  setagealert_customwidgeta07c1:React.Dispatch<React.SetStateAction<any>>
  agealert_customwidgeta07c1Props: any 
  setagealert_customwidgeta07c1Props: React.Dispatch<React.SetStateAction<any>>
  details_sub_header_text16fcf: any,
  setdetails_sub_header_text16fcf:React.Dispatch<React.SetStateAction<any>>
  details_sub_header_text16fcfProps: any 
  setdetails_sub_header_text16fcfProps: React.Dispatch<React.SetStateAction<any>>
  full_name64e7a: any,
  setfull_name64e7a:React.Dispatch<React.SetStateAction<any>>
  full_name64e7aProps: any 
  setfull_name64e7aProps: React.Dispatch<React.SetStateAction<any>>
  new_texte614b: any,
  setnew_texte614b:React.Dispatch<React.SetStateAction<any>>
  new_texte614bProps: any 
  setnew_texte614bProps: React.Dispatch<React.SetStateAction<any>>
  date_of_birth6b515: any,
  setdate_of_birth6b515:React.Dispatch<React.SetStateAction<any>>
  date_of_birth6b515Props: any 
  setdate_of_birth6b515Props: React.Dispatch<React.SetStateAction<any>>
  pan_enc3d3ba: any,
  setpan_enc3d3ba:React.Dispatch<React.SetStateAction<any>>
  pan_enc3d3baProps: any 
  setpan_enc3d3baProps: React.Dispatch<React.SetStateAction<any>>
  apply_text99cc3: any,
  setapply_text99cc3:React.Dispatch<React.SetStateAction<any>>
  apply_text99cc3Props: any 
  setapply_text99cc3Props: React.Dispatch<React.SetStateAction<any>>
  mobile_noc9968: any,
  setmobile_noc9968:React.Dispatch<React.SetStateAction<any>>
  mobile_noc9968Props: any 
  setmobile_noc9968Props: React.Dispatch<React.SetStateAction<any>>
  email602f0: any,
  setemail602f0:React.Dispatch<React.SetStateAction<any>>
  email602f0Props: any 
  setemail602f0Props: React.Dispatch<React.SetStateAction<any>>
  sms_update_text52771: any,
  setsms_update_text52771:React.Dispatch<React.SetStateAction<any>>
  sms_update_text52771Props: any 
  setsms_update_text52771Props: React.Dispatch<React.SetStateAction<any>>
  email_update_textbac73: any,
  setemail_update_textbac73:React.Dispatch<React.SetStateAction<any>>
  email_update_textbac73Props: any 
  setemail_update_textbac73Props: React.Dispatch<React.SetStateAction<any>>
  address_dtl8a389: any,
  setaddress_dtl8a389:React.Dispatch<React.SetStateAction<any>>
  address_dtl8a389Props: any 
  setaddress_dtl8a389Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_text9372e: any,
  setguarantee_text9372e:React.Dispatch<React.SetStateAction<any>>
  guarantee_text9372eProps: any 
  setguarantee_text9372eProps: React.Dispatch<React.SetStateAction<any>>
  for_what_text20afe: any,
  setfor_what_text20afe:React.Dispatch<React.SetStateAction<any>>
  for_what_text20afeProps: any 
  setfor_what_text20afeProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_new_text797c9: any,
  setguarantee_new_text797c9:React.Dispatch<React.SetStateAction<any>>
  guarantee_new_text797c9Props: any 
  setguarantee_new_text797c9Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_type9a8ee: any,
  setguarantee_type9a8ee:React.Dispatch<React.SetStateAction<any>>
  guarantee_type9a8eeProps: any 
  setguarantee_type9a8eeProps: React.Dispatch<React.SetStateAction<any>>
  currency08044: any,
  setcurrency08044:React.Dispatch<React.SetStateAction<any>>
  currency08044Props: any 
  setcurrency08044Props: React.Dispatch<React.SetStateAction<any>>
  bg_amount5257e: any,
  setbg_amount5257e:React.Dispatch<React.SetStateAction<any>>
  bg_amount5257eProps: any 
  setbg_amount5257eProps: React.Dispatch<React.SetStateAction<any>>
  purpose9925b: any,
  setpurpose9925b:React.Dispatch<React.SetStateAction<any>>
  purpose9925bProps: any 
  setpurpose9925bProps: React.Dispatch<React.SetStateAction<any>>
  contract_no4120b: any,
  setcontract_no4120b:React.Dispatch<React.SetStateAction<any>>
  contract_no4120bProps: any 
  setcontract_no4120bProps: React.Dispatch<React.SetStateAction<any>>
  contract_date59c07: any,
  setcontract_date59c07:React.Dispatch<React.SetStateAction<any>>
  contract_date59c07Props: any 
  setcontract_date59c07Props: React.Dispatch<React.SetStateAction<any>>
  bt_back00ff8: any,
  setbt_back00ff8:React.Dispatch<React.SetStateAction<any>>
  bt_back00ff8Props: any 
  setbt_back00ff8Props: React.Dispatch<React.SetStateAction<any>>
  bt_next_who_its_for77fca: any,
  setbt_next_who_its_for77fca:React.Dispatch<React.SetStateAction<any>>
  bt_next_who_its_for77fcaProps: any 
  setbt_next_who_its_for77fcaProps: React.Dispatch<React.SetStateAction<any>>
  hand_back_text68b40: any,
  sethand_back_text68b40:React.Dispatch<React.SetStateAction<any>>
  hand_back_text68b40Props: any 
  sethand_back_text68b40Props: React.Dispatch<React.SetStateAction<any>>
  step_one_text03a4f: any,
  setstep_one_text03a4f:React.Dispatch<React.SetStateAction<any>>
  step_one_text03a4fProps: any 
  setstep_one_text03a4fProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_header_text5d136: any,
  setguarantee_header_text5d136:React.Dispatch<React.SetStateAction<any>>
  guarantee_header_text5d136Props: any 
  setguarantee_header_text5d136Props: React.Dispatch<React.SetStateAction<any>>
  beeficiary_header_textd5f91: any,
  setbeeficiary_header_textd5f91:React.Dispatch<React.SetStateAction<any>>
  beeficiary_header_textd5f91Props: any 
  setbeeficiary_header_textd5f91Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_sub_header_text52db0: any,
  setguarantee_sub_header_text52db0:React.Dispatch<React.SetStateAction<any>>
  guarantee_sub_header_text52db0Props: any 
  setguarantee_sub_header_text52db0Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_name3d657: any,
  setbeneficiary_name3d657:React.Dispatch<React.SetStateAction<any>>
  beneficiary_name3d657Props: any 
  setbeneficiary_name3d657Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_address57279: any,
  setbeneficiary_address57279:React.Dispatch<React.SetStateAction<any>>
  beneficiary_address57279Props: any 
  setbeneficiary_address57279Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_country9f7f7: any,
  setbeneficiary_country9f7f7:React.Dispatch<React.SetStateAction<any>>
  beneficiary_country9f7f7Props: any 
  setbeneficiary_country9f7f7Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_account_no6932b: any,
  setbeneficiary_account_no6932b:React.Dispatch<React.SetStateAction<any>>
  beneficiary_account_no6932bProps: any 
  setbeneficiary_account_no6932bProps: React.Dispatch<React.SetStateAction<any>>
  bank_header_texta8e02: any,
  setbank_header_texta8e02:React.Dispatch<React.SetStateAction<any>>
  bank_header_texta8e02Props: any 
  setbank_header_texta8e02Props: React.Dispatch<React.SetStateAction<any>>
  bank_sub_header_text47d44: any,
  setbank_sub_header_text47d44:React.Dispatch<React.SetStateAction<any>>
  bank_sub_header_text47d44Props: any 
  setbank_sub_header_text47d44Props: React.Dispatch<React.SetStateAction<any>>
  beneficiary_bank_name65462: any,
  setbeneficiary_bank_name65462:React.Dispatch<React.SetStateAction<any>>
  beneficiary_bank_name65462Props: any 
  setbeneficiary_bank_name65462Props: React.Dispatch<React.SetStateAction<any>>
  bank_code_typea6127: any,
  setbank_code_typea6127:React.Dispatch<React.SetStateAction<any>>
  bank_code_typea6127Props: any 
  setbank_code_typea6127Props: React.Dispatch<React.SetStateAction<any>>
  code_text008ff: any,
  setcode_text008ff:React.Dispatch<React.SetStateAction<any>>
  code_text008ffProps: any 
  setcode_text008ffProps: React.Dispatch<React.SetStateAction<any>>
  beneficiary_bank_address38b88: any,
  setbeneficiary_bank_address38b88:React.Dispatch<React.SetStateAction<any>>
  beneficiary_bank_address38b88Props: any 
  setbeneficiary_bank_address38b88Props: React.Dispatch<React.SetStateAction<any>>
  bt_back_yours_detailsd3e07: any,
  setbt_back_yours_detailsd3e07:React.Dispatch<React.SetStateAction<any>>
  bt_back_yours_detailsd3e07Props: any 
  setbt_back_yours_detailsd3e07Props: React.Dispatch<React.SetStateAction<any>>
  bt_next_dates_and_security7c51f: any,
  setbt_next_dates_and_security7c51f:React.Dispatch<React.SetStateAction<any>>
  bt_next_dates_and_security7c51fProps: any 
  setbt_next_dates_and_security7c51fProps: React.Dispatch<React.SetStateAction<any>>
  whos_hand_back_text4606e: any,
  setwhos_hand_back_text4606e:React.Dispatch<React.SetStateAction<any>>
  whos_hand_back_text4606eProps: any 
  setwhos_hand_back_text4606eProps: React.Dispatch<React.SetStateAction<any>>
  step_two_text27387: any,
  setstep_two_text27387:React.Dispatch<React.SetStateAction<any>>
  step_two_text27387Props: any 
  setstep_two_text27387Props: React.Dispatch<React.SetStateAction<any>>
  how_long_header_text607a8: any,
  sethow_long_header_text607a8:React.Dispatch<React.SetStateAction<any>>
  how_long_header_text607a8Props: any 
  sethow_long_header_text607a8Props: React.Dispatch<React.SetStateAction<any>>
  duration_header_textdbe14: any,
  setduration_header_textdbe14:React.Dispatch<React.SetStateAction<any>>
  duration_header_textdbe14Props: any 
  setduration_header_textdbe14Props: React.Dispatch<React.SetStateAction<any>>
  duration_sub_header_text8cd07: any,
  setduration_sub_header_text8cd07:React.Dispatch<React.SetStateAction<any>>
  duration_sub_header_text8cd07Props: any 
  setduration_sub_header_text8cd07Props: React.Dispatch<React.SetStateAction<any>>
  valid_new_text4d583: any,
  setvalid_new_text4d583:React.Dispatch<React.SetStateAction<any>>
  valid_new_text4d583Props: any 
  setvalid_new_text4d583Props: React.Dispatch<React.SetStateAction<any>>
  valid_until_date74033: any,
  setvalid_until_date74033:React.Dispatch<React.SetStateAction<any>>
  valid_until_date74033Props: any 
  setvalid_until_date74033Props: React.Dispatch<React.SetStateAction<any>>
  claim_date2e963: any,
  setclaim_date2e963:React.Dispatch<React.SetStateAction<any>>
  claim_date2e963Props: any 
  setclaim_date2e963Props: React.Dispatch<React.SetStateAction<any>>
  expiry_text405c5: any,
  setexpiry_text405c5:React.Dispatch<React.SetStateAction<any>>
  expiry_text405c5Props: any 
  setexpiry_text405c5Props: React.Dispatch<React.SetStateAction<any>>
  valid_text66db3: any,
  setvalid_text66db3:React.Dispatch<React.SetStateAction<any>>
  valid_text66db3Props: any 
  setvalid_text66db3Props: React.Dispatch<React.SetStateAction<any>>
  place_of_expiry927c8: any,
  setplace_of_expiry927c8:React.Dispatch<React.SetStateAction<any>>
  place_of_expiry927c8Props: any 
  setplace_of_expiry927c8Props: React.Dispatch<React.SetStateAction<any>>
  new_textb301a: any,
  setnew_textb301a:React.Dispatch<React.SetStateAction<any>>
  new_textb301aProps: any 
  setnew_textb301aProps: React.Dispatch<React.SetStateAction<any>>
  security_textadedb: any,
  setsecurity_textadedb:React.Dispatch<React.SetStateAction<any>>
  security_textadedbProps: any 
  setsecurity_textadedbProps: React.Dispatch<React.SetStateAction<any>>
  security_sub_header_textafe62: any,
  setsecurity_sub_header_textafe62:React.Dispatch<React.SetStateAction<any>>
  security_sub_header_textafe62Props: any 
  setsecurity_sub_header_textafe62Props: React.Dispatch<React.SetStateAction<any>>
  savings_current_text6c346: any,
  setsavings_current_text6c346:React.Dispatch<React.SetStateAction<any>>
  savings_current_text6c346Props: any 
  setsavings_current_text6c346Props: React.Dispatch<React.SetStateAction<any>>
  savings_current_sub_text519e5: any,
  setsavings_current_sub_text519e5:React.Dispatch<React.SetStateAction<any>>
  savings_current_sub_text519e5Props: any 
  setsavings_current_sub_text519e5Props: React.Dispatch<React.SetStateAction<any>>
  deposit_textec5d9: any,
  setdeposit_textec5d9:React.Dispatch<React.SetStateAction<any>>
  deposit_textec5d9Props: any 
  setdeposit_textec5d9Props: React.Dispatch<React.SetStateAction<any>>
  deposit_sub_text61ded: any,
  setdeposit_sub_text61ded:React.Dispatch<React.SetStateAction<any>>
  deposit_sub_text61dedProps: any 
  setdeposit_sub_text61dedProps: React.Dispatch<React.SetStateAction<any>>
  fd_text2317e: any,
  setfd_text2317e:React.Dispatch<React.SetStateAction<any>>
  fd_text2317eProps: any 
  setfd_text2317eProps: React.Dispatch<React.SetStateAction<any>>
  fd_sub_textd69c6: any,
  setfd_sub_textd69c6:React.Dispatch<React.SetStateAction<any>>
  fd_sub_textd69c6Props: any 
  setfd_sub_textd69c6Props: React.Dispatch<React.SetStateAction<any>>
  bt_back_dates_and_securitybb2c9: any,
  setbt_back_dates_and_securitybb2c9:React.Dispatch<React.SetStateAction<any>>
  bt_back_dates_and_securitybb2c9Props: any 
  setbt_back_dates_and_securitybb2c9Props: React.Dispatch<React.SetStateAction<any>>
  bt_next_working_and_documentsa5e88: any,
  setbt_next_working_and_documentsa5e88:React.Dispatch<React.SetStateAction<any>>
  bt_next_working_and_documentsa5e88Props: any 
  setbt_next_working_and_documentsa5e88Props: React.Dispatch<React.SetStateAction<any>>
  date_hand_back84a5e: any,
  setdate_hand_back84a5e:React.Dispatch<React.SetStateAction<any>>
  date_hand_back84a5eProps: any 
  setdate_hand_back84a5eProps: React.Dispatch<React.SetStateAction<any>>
  step_three_text0118b: any,
  setstep_three_text0118b:React.Dispatch<React.SetStateAction<any>>
  step_three_text0118bProps: any 
  setstep_three_text0118bProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_docx62c6e: any,
  setguarantee_docx62c6e:React.Dispatch<React.SetStateAction<any>>
  guarantee_docx62c6eProps: any 
  setguarantee_docx62c6eProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_wording782d6: any,
  setguarantee_wording782d6:React.Dispatch<React.SetStateAction<any>>
  guarantee_wording782d6Props: any 
  setguarantee_wording782d6Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_wordaba3e: any,
  setguarantee_wordaba3e:React.Dispatch<React.SetStateAction<any>>
  guarantee_wordaba3eProps: any 
  setguarantee_wordaba3eProps: React.Dispatch<React.SetStateAction<any>>
  guarantee_wordingf8f20: any,
  setguarantee_wordingf8f20:React.Dispatch<React.SetStateAction<any>>
  guarantee_wordingf8f20Props: any 
  setguarantee_wordingf8f20Props: React.Dispatch<React.SetStateAction<any>>
  additional_info65271: any,
  setadditional_info65271:React.Dispatch<React.SetStateAction<any>>
  additional_info65271Props: any 
  setadditional_info65271Props: React.Dispatch<React.SetStateAction<any>>
  your_id_text5f993: any,
  setyour_id_text5f993:React.Dispatch<React.SetStateAction<any>>
  your_id_text5f993Props: any 
  setyour_id_text5f993Props: React.Dispatch<React.SetStateAction<any>>
  id_doc_sub_text9e637: any,
  setid_doc_sub_text9e637:React.Dispatch<React.SetStateAction<any>>
  id_doc_sub_text9e637Props: any 
  setid_doc_sub_text9e637Props: React.Dispatch<React.SetStateAction<any>>
  original_text17869: any,
  setoriginal_text17869:React.Dispatch<React.SetStateAction<any>>
  original_text17869Props: any 
  setoriginal_text17869Props: React.Dispatch<React.SetStateAction<any>>
  original_sub_textc6c2b: any,
  setoriginal_sub_textc6c2b:React.Dispatch<React.SetStateAction<any>>
  original_sub_textc6c2bProps: any 
  setoriginal_sub_textc6c2bProps: React.Dispatch<React.SetStateAction<any>>
  pan_new_text8b7fe: any,
  setpan_new_text8b7fe:React.Dispatch<React.SetStateAction<any>>
  pan_new_text8b7feProps: any 
  setpan_new_text8b7feProps: React.Dispatch<React.SetStateAction<any>>
  pan_card_text1ecbe: any,
  setpan_card_text1ecbe:React.Dispatch<React.SetStateAction<any>>
  pan_card_text1ecbeProps: any 
  setpan_card_text1ecbeProps: React.Dispatch<React.SetStateAction<any>>
  pan_doc_upload_panel4bb37: any,
  setpan_doc_upload_panel4bb37:React.Dispatch<React.SetStateAction<any>>
  pan_doc_upload_panel4bb37Props: any 
  setpan_doc_upload_panel4bb37Props: React.Dispatch<React.SetStateAction<any>>
  mb_textf4635: any,
  setmb_textf4635:React.Dispatch<React.SetStateAction<any>>
  mb_textf4635Props: any 
  setmb_textf4635Props: React.Dispatch<React.SetStateAction<any>>
  aadhar_new_text46e9e: any,
  setaadhar_new_text46e9e:React.Dispatch<React.SetStateAction<any>>
  aadhar_new_text46e9eProps: any 
  setaadhar_new_text46e9eProps: React.Dispatch<React.SetStateAction<any>>
  aadhaar_text53f1b: any,
  setaadhaar_text53f1b:React.Dispatch<React.SetStateAction<any>>
  aadhaar_text53f1bProps: any 
  setaadhaar_text53f1bProps: React.Dispatch<React.SetStateAction<any>>
  aadhaar_doc_upload_panel79c2b: any,
  setaadhaar_doc_upload_panel79c2b:React.Dispatch<React.SetStateAction<any>>
  aadhaar_doc_upload_panel79c2bProps: any 
  setaadhaar_doc_upload_panel79c2bProps: React.Dispatch<React.SetStateAction<any>>
  aadhaar_mb_text0224d: any,
  setaadhaar_mb_text0224d:React.Dispatch<React.SetStateAction<any>>
  aadhaar_mb_text0224dProps: any 
  setaadhaar_mb_text0224dProps: React.Dispatch<React.SetStateAction<any>>
  proof_textdd5ab: any,
  setproof_textdd5ab:React.Dispatch<React.SetStateAction<any>>
  proof_textdd5abProps: any 
  setproof_textdd5abProps: React.Dispatch<React.SetStateAction<any>>
  photo_textc07a6: any,
  setphoto_textc07a6:React.Dispatch<React.SetStateAction<any>>
  photo_textc07a6Props: any 
  setphoto_textc07a6Props: React.Dispatch<React.SetStateAction<any>>
  photo_doc_upload_paneld584d: any,
  setphoto_doc_upload_paneld584d:React.Dispatch<React.SetStateAction<any>>
  photo_doc_upload_paneld584dProps: any 
  setphoto_doc_upload_paneld584dProps: React.Dispatch<React.SetStateAction<any>>
  photo_mb_text37da8: any,
  setphoto_mb_text37da8:React.Dispatch<React.SetStateAction<any>>
  photo_mb_text37da8Props: any 
  setphoto_mb_text37da8Props: React.Dispatch<React.SetStateAction<any>>
  guarantee_text661b0: any,
  setguarantee_text661b0:React.Dispatch<React.SetStateAction<any>>
  guarantee_text661b0Props: any 
  setguarantee_text661b0Props: React.Dispatch<React.SetStateAction<any>>
  contract_text5a8ce: any,
  setcontract_text5a8ce:React.Dispatch<React.SetStateAction<any>>
  contract_text5a8ceProps: any 
  setcontract_text5a8ceProps: React.Dispatch<React.SetStateAction<any>>
  tender_text444dc: any,
  settender_text444dc:React.Dispatch<React.SetStateAction<any>>
  tender_text444dcProps: any 
  settender_text444dcProps: React.Dispatch<React.SetStateAction<any>>
  contract_doc_upload_panela1735: any,
  setcontract_doc_upload_panela1735:React.Dispatch<React.SetStateAction<any>>
  contract_doc_upload_panela1735Props: any 
  setcontract_doc_upload_panela1735Props: React.Dispatch<React.SetStateAction<any>>
  tender_mb_textd5a36: any,
  settender_mb_textd5a36:React.Dispatch<React.SetStateAction<any>>
  tender_mb_textd5a36Props: any 
  settender_mb_textd5a36Props: React.Dispatch<React.SetStateAction<any>>
  format_textea68f: any,
  setformat_textea68f:React.Dispatch<React.SetStateAction<any>>
  format_textea68fProps: any 
  setformat_textea68fProps: React.Dispatch<React.SetStateAction<any>>
  beneficiary_doc_upload_panelb6feb: any,
  setbeneficiary_doc_upload_panelb6feb:React.Dispatch<React.SetStateAction<any>>
  beneficiary_doc_upload_panelb6febProps: any 
  setbeneficiary_doc_upload_panelb6febProps: React.Dispatch<React.SetStateAction<any>>
  format_mb_textbab22: any,
  setformat_mb_textbab22:React.Dispatch<React.SetStateAction<any>>
  format_mb_textbab22Props: any 
  setformat_mb_textbab22Props: React.Dispatch<React.SetStateAction<any>>
  bt_back_working_and_documents5f44a: any,
  setbt_back_working_and_documents5f44a:React.Dispatch<React.SetStateAction<any>>
  bt_back_working_and_documents5f44aProps: any 
  setbt_back_working_and_documents5f44aProps: React.Dispatch<React.SetStateAction<any>>
  bt_next_confirm_and_sign59038: any,
  setbt_next_confirm_and_sign59038:React.Dispatch<React.SetStateAction<any>>
  bt_next_confirm_and_sign59038Props: any 
  setbt_next_confirm_and_sign59038Props: React.Dispatch<React.SetStateAction<any>>
  step_four_textcb4ee: any,
  setstep_four_textcb4ee:React.Dispatch<React.SetStateAction<any>>
  step_four_textcb4eeProps: any 
  setstep_four_textcb4eeProps: React.Dispatch<React.SetStateAction<any>>
  work_hand_back_texte7135: any,
  setwork_hand_back_texte7135:React.Dispatch<React.SetStateAction<any>>
  work_hand_back_texte7135Props: any 
  setwork_hand_back_texte7135Props: React.Dispatch<React.SetStateAction<any>>
  check_text1b681: any,
  setcheck_text1b681:React.Dispatch<React.SetStateAction<any>>
  check_text1b681Props: any 
  setcheck_text1b681Props: React.Dispatch<React.SetStateAction<any>>
  amount_new_textcbd22: any,
  setamount_new_textcbd22:React.Dispatch<React.SetStateAction<any>>
  amount_new_textcbd22Props: any 
  setamount_new_textcbd22Props: React.Dispatch<React.SetStateAction<any>>
  amount_header_text824ab: any,
  setamount_header_text824ab:React.Dispatch<React.SetStateAction<any>>
  amount_header_text824abProps: any 
  setamount_header_text824abProps: React.Dispatch<React.SetStateAction<any>>
  amount_sub_text56a2d: any,
  setamount_sub_text56a2d:React.Dispatch<React.SetStateAction<any>>
  amount_sub_text56a2dProps: any 
  setamount_sub_text56a2dProps: React.Dispatch<React.SetStateAction<any>>
  margin_textfa614: any,
  setmargin_textfa614:React.Dispatch<React.SetStateAction<any>>
  margin_textfa614Props: any 
  setmargin_textfa614Props: React.Dispatch<React.SetStateAction<any>>
  margin_percentage2bca4: any,
  setmargin_percentage2bca4:React.Dispatch<React.SetStateAction<any>>
  margin_percentage2bca4Props: any 
  setmargin_percentage2bca4Props: React.Dispatch<React.SetStateAction<any>>
  margin_amount_inre4cee: any,
  setmargin_amount_inre4cee:React.Dispatch<React.SetStateAction<any>>
  margin_amount_inre4ceeProps: any 
  setmargin_amount_inre4ceeProps: React.Dispatch<React.SetStateAction<any>>
  divider669ed: any,
  setdivider669ed:React.Dispatch<React.SetStateAction<any>>
  divider669edProps: any 
  setdivider669edProps: React.Dispatch<React.SetStateAction<any>>
  bg_commission_text28096: any,
  setbg_commission_text28096:React.Dispatch<React.SetStateAction<any>>
  bg_commission_text28096Props: any 
  setbg_commission_text28096Props: React.Dispatch<React.SetStateAction<any>>
  bg_sub_text57e84: any,
  setbg_sub_text57e84:React.Dispatch<React.SetStateAction<any>>
  bg_sub_text57e84Props: any 
  setbg_sub_text57e84Props: React.Dispatch<React.SetStateAction<any>>
  est_commission_inra6d1e: any,
  setest_commission_inra6d1e:React.Dispatch<React.SetStateAction<any>>
  est_commission_inra6d1eProps: any 
  setest_commission_inra6d1eProps: React.Dispatch<React.SetStateAction<any>>
  sub_dividerc519f: any,
  setsub_dividerc519f:React.Dispatch<React.SetStateAction<any>>
  sub_dividerc519fProps: any 
  setsub_dividerc519fProps: React.Dispatch<React.SetStateAction<any>>
  total_deposit_text09f95: any,
  settotal_deposit_text09f95:React.Dispatch<React.SetStateAction<any>>
  total_deposit_text09f95Props: any 
  settotal_deposit_text09f95Props: React.Dispatch<React.SetStateAction<any>>
  example_textc44cf: any,
  setexample_textc44cf:React.Dispatch<React.SetStateAction<any>>
  example_textc44cfProps: any 
  setexample_textc44cfProps: React.Dispatch<React.SetStateAction<any>>
  est_total_deposit_inr84a00: any,
  setest_total_deposit_inr84a00:React.Dispatch<React.SetStateAction<any>>
  est_total_deposit_inr84a00Props: any 
  setest_total_deposit_inr84a00Props: React.Dispatch<React.SetStateAction<any>>
  confirmationb7194: any,
  setconfirmationb7194:React.Dispatch<React.SetStateAction<any>>
  confirmationb7194Props: any 
  setconfirmationb7194Props: React.Dispatch<React.SetStateAction<any>>
  what_happens_text62bdf: any,
  setwhat_happens_text62bdf:React.Dispatch<React.SetStateAction<any>>
  what_happens_text62bdfProps: any 
  setwhat_happens_text62bdfProps: React.Dispatch<React.SetStateAction<any>>
  what_happens_sub_header_text86b45: any,
  setwhat_happens_sub_header_text86b45:React.Dispatch<React.SetStateAction<any>>
  what_happens_sub_header_text86b45Props: any 
  setwhat_happens_sub_header_text86b45Props: React.Dispatch<React.SetStateAction<any>>
  application_no_text55453: any,
  setapplication_no_text55453:React.Dispatch<React.SetStateAction<any>>
  application_no_text55453Props: any 
  setapplication_no_text55453Props: React.Dispatch<React.SetStateAction<any>>
  application_no_sub_textb54c5: any,
  setapplication_no_sub_textb54c5:React.Dispatch<React.SetStateAction<any>>
  application_no_sub_textb54c5Props: any 
  setapplication_no_sub_textb54c5Props: React.Dispatch<React.SetStateAction<any>>
  credit_text3f805: any,
  setcredit_text3f805:React.Dispatch<React.SetStateAction<any>>
  credit_text3f805Props: any 
  setcredit_text3f805Props: React.Dispatch<React.SetStateAction<any>>
  credit_sub_text5f581: any,
  setcredit_sub_text5f581:React.Dispatch<React.SetStateAction<any>>
  credit_sub_text5f581Props: any 
  setcredit_sub_text5f581Props: React.Dispatch<React.SetStateAction<any>>
  accoun_texte6669: any,
  setaccoun_texte6669:React.Dispatch<React.SetStateAction<any>>
  accoun_texte6669Props: any 
  setaccoun_texte6669Props: React.Dispatch<React.SetStateAction<any>>
  account_sub_text81ca0: any,
  setaccount_sub_text81ca0:React.Dispatch<React.SetStateAction<any>>
  account_sub_text81ca0Props: any 
  setaccount_sub_text81ca0Props: React.Dispatch<React.SetStateAction<any>>
  fd_open_text8af86: any,
  setfd_open_text8af86:React.Dispatch<React.SetStateAction<any>>
  fd_open_text8af86Props: any 
  setfd_open_text8af86Props: React.Dispatch<React.SetStateAction<any>>
  fd_open_sub_textdb604: any,
  setfd_open_sub_textdb604:React.Dispatch<React.SetStateAction<any>>
  fd_open_sub_textdb604Props: any 
  setfd_open_sub_textdb604Props: React.Dispatch<React.SetStateAction<any>>
  declaration_textc6334: any,
  setdeclaration_textc6334:React.Dispatch<React.SetStateAction<any>>
  declaration_textc6334Props: any 
  setdeclaration_textc6334Props: React.Dispatch<React.SetStateAction<any>>
  on_screen_r_texte488d: any,
  seton_screen_r_texte488d:React.Dispatch<React.SetStateAction<any>>
  on_screen_r_texte488dProps: any 
  seton_screen_r_texte488dProps: React.Dispatch<React.SetStateAction<any>>
  terms_accepted73d90: any,
  setterms_accepted73d90:React.Dispatch<React.SetStateAction<any>>
  terms_accepted73d90Props: any 
  setterms_accepted73d90Props: React.Dispatch<React.SetStateAction<any>>
  confirm_new_text82050: any,
  setconfirm_new_text82050:React.Dispatch<React.SetStateAction<any>>
  confirm_new_text82050Props: any 
  setconfirm_new_text82050Props: React.Dispatch<React.SetStateAction<any>>
  confirm_text84250: any,
  setconfirm_text84250:React.Dispatch<React.SetStateAction<any>>
  confirm_text84250Props: any 
  setconfirm_text84250Props: React.Dispatch<React.SetStateAction<any>>
  agree_text224b0: any,
  setagree_text224b0:React.Dispatch<React.SetStateAction<any>>
  agree_text224b0Props: any 
  setagree_text224b0Props: React.Dispatch<React.SetStateAction<any>>
  account_consentbe83f: any,
  setaccount_consentbe83f:React.Dispatch<React.SetStateAction<any>>
  account_consentbe83fProps: any 
  setaccount_consentbe83fProps: React.Dispatch<React.SetStateAction<any>>
  agree_new_textb09fb: any,
  setagree_new_textb09fb:React.Dispatch<React.SetStateAction<any>>
  agree_new_textb09fbProps: any 
  setagree_new_textb09fbProps: React.Dispatch<React.SetStateAction<any>>
  sign_txtd6bfd: any,
  setsign_txtd6bfd:React.Dispatch<React.SetStateAction<any>>
  sign_txtd6bfdProps: any 
  setsign_txtd6bfdProps: React.Dispatch<React.SetStateAction<any>>
  signature5d7ae: any,
  setsignature5d7ae:React.Dispatch<React.SetStateAction<any>>
  signature5d7aeProps: any 
  setsignature5d7aeProps: React.Dispatch<React.SetStateAction<any>>
  bt_back_confirm_and_sign8d26d: any,
  setbt_back_confirm_and_sign8d26d:React.Dispatch<React.SetStateAction<any>>
  bt_back_confirm_and_sign8d26dProps: any 
  setbt_back_confirm_and_sign8d26dProps: React.Dispatch<React.SetStateAction<any>>
  bt_next_finish86151: any,
  setbt_next_finish86151:React.Dispatch<React.SetStateAction<any>>
  bt_next_finish86151Props: any 
  setbt_next_finish86151Props: React.Dispatch<React.SetStateAction<any>>
  hand_back_staff_texta31f5: any,
  sethand_back_staff_texta31f5:React.Dispatch<React.SetStateAction<any>>
  hand_back_staff_texta31f5Props: any 
  sethand_back_staff_texta31f5Props: React.Dispatch<React.SetStateAction<any>>
  step_five_five20a06: any,
  setstep_five_five20a06:React.Dispatch<React.SetStateAction<any>>
  step_five_five20a06Props: any 
  setstep_five_five20a06Props: React.Dispatch<React.SetStateAction<any>>
  new_text20b05: any,
  setnew_text20b05:React.Dispatch<React.SetStateAction<any>>
  new_text20b05Props: any 
  setnew_text20b05Props: React.Dispatch<React.SetStateAction<any>>
  age_condition_text4ba0d: any,
  setage_condition_text4ba0d:React.Dispatch<React.SetStateAction<any>>
  age_condition_text4ba0dProps: any 
  setage_condition_text4ba0dProps: React.Dispatch<React.SetStateAction<any>>
  age_limit_texte13dd: any,
  setage_limit_texte13dd:React.Dispatch<React.SetStateAction<any>>
  age_limit_texte13ddProps: any 
  setage_limit_texte13ddProps: React.Dispatch<React.SetStateAction<any>>
  dob_condition_textf5c3d: any,
  setdob_condition_textf5c3d:React.Dispatch<React.SetStateAction<any>>
  dob_condition_textf5c3dProps: any 
  setdob_condition_textf5c3dProps: React.Dispatch<React.SetStateAction<any>>
  text30518: any,
  settext30518:React.Dispatch<React.SetStateAction<any>>
  text30518Props: any 
  settext30518Props: React.Dispatch<React.SetStateAction<any>>
  app_pdf_text682da: any,
  setapp_pdf_text682da:React.Dispatch<React.SetStateAction<any>>
  app_pdf_text682daProps: any 
  setapp_pdf_text682daProps: React.Dispatch<React.SetStateAction<any>>
  application_nocea3d: any,
  setapplication_nocea3d:React.Dispatch<React.SetStateAction<any>>
  application_nocea3dProps: any 
  setapplication_nocea3dProps: React.Dispatch<React.SetStateAction<any>>
  sms_email_textb0195: any,
  setsms_email_textb0195:React.Dispatch<React.SetStateAction<any>>
  sms_email_textb0195Props: any 
  setsms_email_textb0195Props: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  bgcreatecusapp_v1: any 
  setbgcreatecusapp_v1: React.Dispatch<React.SetStateAction<any>>
  bgcreatecusapp_v1Props: any 
  setbgcreatecusapp_v1Props: React.Dispatch<React.SetStateAction<any>>
  bgcustomerform_v1: any 
  setbgcustomerform_v1: React.Dispatch<React.SetStateAction<any>>
  bgcustomerform_v1Props: any 
  setbgcustomerform_v1Props: React.Dispatch<React.SetStateAction<any>>
  agealert_v1: any 
  setagealert_v1: React.Dispatch<React.SetStateAction<any>>
  agealert_v1Props: any 
  setagealert_v1Props: React.Dispatch<React.SetStateAction<any>>
  bghandbackscreen_v1: any 
  setbghandbackscreen_v1: React.Dispatch<React.SetStateAction<any>>
  bghandbackscreen_v1Props: any 
  setbghandbackscreen_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_guaranteetypedfd_v1Props: any 
  setdfd_guaranteetypedfd_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_countrydfd_v1Props: any 
  setdfd_countrydfd_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_currencydfd_v1Props: any 
  setdfd_currencydfd_v1Props: React.Dispatch<React.SetStateAction<any>>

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
        const [create_new_group211a5, setcreate_new_group211a5 ] = React.useState<any>({}) 
    const [create_new_group211a5Props, setcreate_new_group211a5Props ] = React.useState<any>({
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
        const [group05eb6, setgroup05eb6 ] = React.useState<any>({}) 
    const [group05eb6Props, setgroup05eb6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_bg_text",
            "create_bt",
      ]
      }) 
        const [overall_groupaf7ea, setoverall_groupaf7ea ] = React.useState<any>({}) 
    const [overall_groupaf7eaProps, setoverall_groupaf7eaProps ] = React.useState<any>({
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
        const [overall_bgi_tab_group3c8b8, setoverall_bgi_tab_group3c8b8 ] = React.useState<any>({}) 
    const [overall_bgi_tab_group3c8b8Props, setoverall_bgi_tab_group3c8b8Props ] = React.useState<any>({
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
        const [your_details_tab_header7a800, setyour_details_tab_header7a800 ] = React.useState<any>({}) 
    const [your_details_tab_header7a800Props, setyour_details_tab_header7a800Props ] = React.useState<any>({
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
        const [your_details_overall_tab_group68f1c, setyour_details_overall_tab_group68f1c ] = React.useState<any>({}) 
    const [your_details_overall_tab_group68f1cProps, setyour_details_overall_tab_group68f1cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "about_header_text",
            "about_sub_header_text",
            "bt_back",
            "bt_next_who_its_for",
            "hand_back_text",
            "step_one_text",
      ]
      }) 
        const [your_details_group3132b, setyour_details_group3132b ] = React.useState<any>({}) 
    const [your_details_group3132bProps, setyour_details_group3132bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "about_header_text",
            "agealert_customwidget",
            "details_sub_header_text",
            "full_name",
            "new_text",
            "date_of_birth",
            "pan_enc",
            "apply_text",
            "mobile_no",
            "email",
            "sms_update_text",
            "email_update_text",
            "address_dtl",
      ]
      }) 
        const [about_the_guarentee_groupea51f, setabout_the_guarentee_groupea51f ] = React.useState<any>({}) 
    const [about_the_guarentee_groupea51fProps, setabout_the_guarentee_groupea51fProps ] = React.useState<any>({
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
        const [guarantee_group70efb, setguarantee_group70efb ] = React.useState<any>({}) 
    const [guarantee_group70efbProps, setguarantee_group70efbProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_text",
            "for_what_text",
            "guarantee_new_text",
            "guarantee_type",
            "guarantee_type",
            "currency",
            "currency",
            "bg_amount",
            "purpose",
            "contract_no",
            "contract_date",
      ]
      }) 
        const [who_its_for_tab_headerceedd, setwho_its_for_tab_headerceedd ] = React.useState<any>({}) 
    const [who_its_for_tab_headerceeddProps, setwho_its_for_tab_headerceeddProps ] = React.useState<any>({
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
        const [who_its_for_overall_tab_group7daff, setwho_its_for_overall_tab_group7daff ] = React.useState<any>({}) 
    const [who_its_for_overall_tab_group7daffProps, setwho_its_for_overall_tab_group7daffProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_header_text",
            "bt_back_yours_details",
            "bt_next_dates_and_security",
            "whos_hand_back_text",
            "step_two_text",
      ]
      }) 
        const [beneficiary_group26db8, setbeneficiary_group26db8 ] = React.useState<any>({}) 
    const [beneficiary_group26db8Props, setbeneficiary_group26db8Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "beeficiary_header_text",
            "guarantee_sub_header_text",
            "beneficiary_name",
            "beneficiary_address",
            "beneficiary_country",
            "beneficiary_country",
            "beneficiary_account_no",
      ]
      }) 
        const [bank_groupcb2ee, setbank_groupcb2ee ] = React.useState<any>({}) 
    const [bank_groupcb2eeProps, setbank_groupcb2eeProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bank_header_text",
            "bank_sub_header_text",
            "beneficiary_bank_name",
            "bank_code_type",
            "code_text",
            "beneficiary_bank_address",
      ]
      }) 
        const [dates_and_security_tab_headerb3023, setdates_and_security_tab_headerb3023 ] = React.useState<any>({}) 
    const [dates_and_security_tab_headerb3023Props, setdates_and_security_tab_headerb3023Props ] = React.useState<any>({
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
        const [dates_sec_overall_tab_group7305b, setdates_sec_overall_tab_group7305b ] = React.useState<any>({}) 
    const [dates_sec_overall_tab_group7305bProps, setdates_sec_overall_tab_group7305bProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "how_long_header_text",
            "bt_back_dates_and_security",
            "bt_next_working_and_documents",
            "date_hand_back",
            "step_three_text",
      ]
      }) 
        const [how_long_group6cc74, sethow_long_group6cc74 ] = React.useState<any>({}) 
    const [how_long_group6cc74Props, sethow_long_group6cc74Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "duration_header_text",
            "duration_sub_header_text",
            "valid_new_text",
            "valid_until_date",
            "claim_date",
            "expiry_text",
            "valid_text",
            "place_of_expiry",
      ]
      }) 
        const [security_sub_group82dde, setsecurity_sub_group82dde ] = React.useState<any>({}) 
    const [security_sub_group82ddeProps, setsecurity_sub_group82ddeProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_text",
            "security_text",
            "security_sub_header_text",
      ]
      }) 
        const [security_groupaa8f9, setsecurity_groupaa8f9 ] = React.useState<any>({}) 
    const [security_groupaa8f9Props, setsecurity_groupaa8f9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "savings_current_text",
            "savings_current_sub_text",
      ]
      }) 
        const [deposit_group473e9, setdeposit_group473e9 ] = React.useState<any>({}) 
    const [deposit_group473e9Props, setdeposit_group473e9Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "deposit_text",
            "deposit_sub_text",
      ]
      }) 
        const [fd_group66329, setfd_group66329 ] = React.useState<any>({}) 
    const [fd_group66329Props, setfd_group66329Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "fd_text",
            "fd_sub_text",
      ]
      }) 
        const [working_and_document_tab_header513ba, setworking_and_document_tab_header513ba ] = React.useState<any>({}) 
    const [working_and_document_tab_header513baProps, setworking_and_document_tab_header513baProps ] = React.useState<any>({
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
        const [working_doc_overall_tab_groupaf67c, setworking_doc_overall_tab_groupaf67c ] = React.useState<any>({}) 
    const [working_doc_overall_tab_groupaf67cProps, setworking_doc_overall_tab_groupaf67cProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_docx",
            "bt_back_working_and_documents",
            "bt_next_confirm_and_sign",
            "step_four_text",
            "work_hand_back_text",
      ]
      }) 
        const [guarantee_docx_group5c825, setguarantee_docx_group5c825 ] = React.useState<any>({}) 
    const [guarantee_docx_group5c825Props, setguarantee_docx_group5c825Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_wording",
            "guarantee_word",
            "additional_info",
      ]
      }) 
        const [wordingd670b, setwordingd670b ] = React.useState<any>({}) 
    const [wordingd670bProps, setwordingd670bProps ] = React.useState<any>({
      validation:false,

      length:3,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_wording",
      ]
      }) 
        const [wordingd670b_0, setwordingd670b_0 ] = React.useState<any>({}) 
    const [wordingd670b_0Props, setwordingd670b_0Props ] = React.useState<any>({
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
        const [wordingd670b_1, setwordingd670b_1 ] = React.useState<any>({}) 
    const [wordingd670b_1Props, setwordingd670b_1Props ] = React.useState<any>({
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
        const [wordingd670b_2, setwordingd670b_2 ] = React.useState<any>({}) 
    const [wordingd670b_2Props, setwordingd670b_2Props ] = React.useState<any>({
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
        const [proof_group3fc79, setproof_group3fc79 ] = React.useState<any>({}) 
    const [proof_group3fc79Props, setproof_group3fc79Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "your_id_text",
            "id_doc_sub_text",
            "pan_new_text",
            "pan_card_text",
            "pan_doc_upload_panel",
            "mb_text",
            "aadhar_new_text",
            "aadhaar_text",
            "aadhaar_doc_upload_panel",
            "aadhaar_mb_text",
            "proof_text",
            "photo_text",
            "photo_doc_upload_panel",
            "photo_mb_text",
      ]
      }) 
        const [original_group2e3d4, setoriginal_group2e3d4 ] = React.useState<any>({}) 
    const [original_group2e3d4Props, setoriginal_group2e3d4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "original_text",
            "original_sub_text",
      ]
      }) 
        const [guarantee_doc_group5b8e7, setguarantee_doc_group5b8e7 ] = React.useState<any>({}) 
    const [guarantee_doc_group5b8e7Props, setguarantee_doc_group5b8e7Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_text",
            "contract_text",
            "tender_text",
            "contract_doc_upload_panel",
            "tender_mb_text",
            "format_text",
            "beneficiary_doc_upload_panel",
            "format_mb_text",
      ]
      }) 
        const [confirm_and_signs_tab_headere9b32, setconfirm_and_signs_tab_headere9b32 ] = React.useState<any>({}) 
    const [confirm_and_signs_tab_headere9b32Props, setconfirm_and_signs_tab_headere9b32Props ] = React.useState<any>({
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
        const [confirm_signs_overall_tab_groupf822f, setconfirm_signs_overall_tab_groupf822f ] = React.useState<any>({}) 
    const [confirm_signs_overall_tab_groupf822fProps, setconfirm_signs_overall_tab_groupf822fProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "check_text",
            "bt_back_confirm_and_sign",
            "bt_next_finish",
            "hand_back_staff_text",
            "step_five_five",
      ]
      }) 
        const [amount_groupcccc6, setamount_groupcccc6 ] = React.useState<any>({}) 
    const [amount_groupcccc6Props, setamount_groupcccc6Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "amount_new_text",
            "amount_header_text",
            "amount_sub_text",
            "margin_text",
            "margin_percentage",
            "margin_amount_inr",
            "divider",
            "bg_commission_text",
            "bg_sub_text",
            "est_commission_inr",
            "sub_divider",
            "total_deposit_text",
            "example_text",
            "est_total_deposit_inr",
            "confirmation",
      ]
      }) 
        const [further_group17691, setfurther_group17691 ] = React.useState<any>({}) 
    const [further_group17691Props, setfurther_group17691Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "what_happens_text",
            "what_happens_sub_header_text",
      ]
      }) 
        const [application_no_groupe3457, setapplication_no_groupe3457 ] = React.useState<any>({}) 
    const [application_no_groupe3457Props, setapplication_no_groupe3457Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "application_no_text",
            "application_no_sub_text",
      ]
      }) 
        const [credit_group7e103, setcredit_group7e103 ] = React.useState<any>({}) 
    const [credit_group7e103Props, setcredit_group7e103Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "credit_text",
            "credit_sub_text",
      ]
      }) 
        const [account_group104ca, setaccount_group104ca ] = React.useState<any>({}) 
    const [account_group104caProps, setaccount_group104caProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "accoun_text",
            "account_sub_text",
      ]
      }) 
        const [fd_open_groupb1133, setfd_open_groupb1133 ] = React.useState<any>({}) 
    const [fd_open_groupb1133Props, setfd_open_groupb1133Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "fd_open_text",
            "fd_open_sub_text",
      ]
      }) 
        const [declaration_group74c14, setdeclaration_group74c14 ] = React.useState<any>({}) 
    const [declaration_group74c14Props, setdeclaration_group74c14Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "declaration_text",
            "on_screen_r_text",
            "terms_accepted",
            "confirm_new_text",
            "confirm_text",
            "agree_text",
            "account_consent",
            "agree_new_text",
            "sign_txt",
            "signature",
      ]
      }) 
        const [overall_age_alert_groupf8d22, setoverall_age_alert_groupf8d22 ] = React.useState<any>({}) 
    const [overall_age_alert_groupf8d22Props, setoverall_age_alert_groupf8d22Props ] = React.useState<any>({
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
        const [age_group3d30d, setage_group3d30d ] = React.useState<any>({}) 
    const [age_group3d30dProps, setage_group3d30dProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_text",
            "age_condition_text",
      ]
      }) 
        const [condition_text_groupe8388, setcondition_text_groupe8388 ] = React.useState<any>({}) 
    const [condition_text_groupe8388Props, setcondition_text_groupe8388Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "age_limit_text",
            "dob_condition_text",
      ]
      }) 
        const [overall_groupb4628, setoverall_groupb4628 ] = React.useState<any>({}) 
    const [overall_groupb4628Props, setoverall_groupb4628Props ] = React.useState<any>({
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
        const [hand_back_group2fa28, sethand_back_group2fa28 ] = React.useState<any>({}) 
    const [hand_back_group2fa28Props, sethand_back_group2fa28Props ] = React.useState<any>({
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
            "app_pdf_text",
            "application_no",
            "sms_email_text",
      ]
      }) 
   const [new_bg_text46264,setnew_bg_text46264] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [new_bg_text46264Props,setnew_bg_text46264Props] = React.useState<any>({}) 
   const [create_btc9282,setcreate_btc9282] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [create_btc9282Props,setcreate_btc9282Props] = React.useState<any>({}) 
   const [about_header_textf963a,setabout_header_textf963a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [about_header_textf963aProps,setabout_header_textf963aProps] = React.useState<any>({}) 
   const [about_sub_header_text969a8,setabout_sub_header_text969a8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [about_sub_header_text969a8Props,setabout_sub_header_text969a8Props] = React.useState<any>({}) 
   const [about_header_texta6124,setabout_header_texta6124] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [about_header_texta6124Props,setabout_header_texta6124Props] = React.useState<any>({}) 
   const [agealert_customwidgeta07c1,setagealert_customwidgeta07c1] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agealert_customwidgeta07c1Props,setagealert_customwidgeta07c1Props] = React.useState<any>({}) 
   const [details_sub_header_text16fcf,setdetails_sub_header_text16fcf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [details_sub_header_text16fcfProps,setdetails_sub_header_text16fcfProps] = React.useState<any>({}) 
   const [full_name64e7a,setfull_name64e7a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [full_name64e7aProps,setfull_name64e7aProps] = React.useState<any>({}) 
   const [new_texte614b,setnew_texte614b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [new_texte614bProps,setnew_texte614bProps] = React.useState<any>({}) 
   const [date_of_birth6b515,setdate_of_birth6b515] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_of_birth6b515Props,setdate_of_birth6b515Props] = React.useState<any>({}) 
   const [pan_enc3d3ba,setpan_enc3d3ba] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pan_enc3d3baProps,setpan_enc3d3baProps] = React.useState<any>({}) 
   const [apply_text99cc3,setapply_text99cc3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [apply_text99cc3Props,setapply_text99cc3Props] = React.useState<any>({}) 
   const [mobile_noc9968,setmobile_noc9968] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [mobile_noc9968Props,setmobile_noc9968Props] = React.useState<any>({}) 
   const [email602f0,setemail602f0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [email602f0Props,setemail602f0Props] = React.useState<any>({}) 
   const [sms_update_text52771,setsms_update_text52771] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sms_update_text52771Props,setsms_update_text52771Props] = React.useState<any>({}) 
   const [email_update_textbac73,setemail_update_textbac73] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [email_update_textbac73Props,setemail_update_textbac73Props] = React.useState<any>({}) 
   const [address_dtl8a389,setaddress_dtl8a389] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [address_dtl8a389Props,setaddress_dtl8a389Props] = React.useState<any>({}) 
   const [guarantee_text9372e,setguarantee_text9372e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_text9372eProps,setguarantee_text9372eProps] = React.useState<any>({}) 
   const [for_what_text20afe,setfor_what_text20afe] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [for_what_text20afeProps,setfor_what_text20afeProps] = React.useState<any>({}) 
   const [guarantee_new_text797c9,setguarantee_new_text797c9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_new_text797c9Props,setguarantee_new_text797c9Props] = React.useState<any>({}) 
   const [guarantee_type9a8ee,setguarantee_type9a8ee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_type9a8eeProps,setguarantee_type9a8eeProps] = React.useState<any>({}) 
   const [currency08044,setcurrency08044] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [currency08044Props,setcurrency08044Props] = React.useState<any>({}) 
   const [bg_amount5257e,setbg_amount5257e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bg_amount5257eProps,setbg_amount5257eProps] = React.useState<any>({}) 
   const [purpose9925b,setpurpose9925b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [purpose9925bProps,setpurpose9925bProps] = React.useState<any>({}) 
   const [contract_no4120b,setcontract_no4120b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [contract_no4120bProps,setcontract_no4120bProps] = React.useState<any>({}) 
   const [contract_date59c07,setcontract_date59c07] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [contract_date59c07Props,setcontract_date59c07Props] = React.useState<any>({}) 
   const [bt_back00ff8,setbt_back00ff8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_back00ff8Props,setbt_back00ff8Props] = React.useState<any>({}) 
   const [bt_next_who_its_for77fca,setbt_next_who_its_for77fca] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_next_who_its_for77fcaProps,setbt_next_who_its_for77fcaProps] = React.useState<any>({}) 
   const [hand_back_text68b40,sethand_back_text68b40] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [hand_back_text68b40Props,sethand_back_text68b40Props] = React.useState<any>({}) 
   const [step_one_text03a4f,setstep_one_text03a4f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [step_one_text03a4fProps,setstep_one_text03a4fProps] = React.useState<any>({}) 
   const [guarantee_header_text5d136,setguarantee_header_text5d136] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_header_text5d136Props,setguarantee_header_text5d136Props] = React.useState<any>({}) 
   const [beeficiary_header_textd5f91,setbeeficiary_header_textd5f91] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beeficiary_header_textd5f91Props,setbeeficiary_header_textd5f91Props] = React.useState<any>({}) 
   const [guarantee_sub_header_text52db0,setguarantee_sub_header_text52db0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_sub_header_text52db0Props,setguarantee_sub_header_text52db0Props] = React.useState<any>({}) 
   const [beneficiary_name3d657,setbeneficiary_name3d657] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_name3d657Props,setbeneficiary_name3d657Props] = React.useState<any>({}) 
   const [beneficiary_address57279,setbeneficiary_address57279] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_address57279Props,setbeneficiary_address57279Props] = React.useState<any>({}) 
   const [beneficiary_country9f7f7,setbeneficiary_country9f7f7] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_country9f7f7Props,setbeneficiary_country9f7f7Props] = React.useState<any>({}) 
   const [beneficiary_account_no6932b,setbeneficiary_account_no6932b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_account_no6932bProps,setbeneficiary_account_no6932bProps] = React.useState<any>({}) 
   const [bank_header_texta8e02,setbank_header_texta8e02] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bank_header_texta8e02Props,setbank_header_texta8e02Props] = React.useState<any>({}) 
   const [bank_sub_header_text47d44,setbank_sub_header_text47d44] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bank_sub_header_text47d44Props,setbank_sub_header_text47d44Props] = React.useState<any>({}) 
   const [beneficiary_bank_name65462,setbeneficiary_bank_name65462] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_bank_name65462Props,setbeneficiary_bank_name65462Props] = React.useState<any>({}) 
   const [bank_code_typea6127,setbank_code_typea6127] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bank_code_typea6127Props,setbank_code_typea6127Props] = React.useState<any>({}) 
   const [code_text008ff,setcode_text008ff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [code_text008ffProps,setcode_text008ffProps] = React.useState<any>({}) 
   const [beneficiary_bank_address38b88,setbeneficiary_bank_address38b88] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_bank_address38b88Props,setbeneficiary_bank_address38b88Props] = React.useState<any>({}) 
   const [bt_back_yours_detailsd3e07,setbt_back_yours_detailsd3e07] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_back_yours_detailsd3e07Props,setbt_back_yours_detailsd3e07Props] = React.useState<any>({}) 
   const [bt_next_dates_and_security7c51f,setbt_next_dates_and_security7c51f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_next_dates_and_security7c51fProps,setbt_next_dates_and_security7c51fProps] = React.useState<any>({}) 
   const [whos_hand_back_text4606e,setwhos_hand_back_text4606e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [whos_hand_back_text4606eProps,setwhos_hand_back_text4606eProps] = React.useState<any>({}) 
   const [step_two_text27387,setstep_two_text27387] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [step_two_text27387Props,setstep_two_text27387Props] = React.useState<any>({}) 
   const [how_long_header_text607a8,sethow_long_header_text607a8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [how_long_header_text607a8Props,sethow_long_header_text607a8Props] = React.useState<any>({}) 
   const [duration_header_textdbe14,setduration_header_textdbe14] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [duration_header_textdbe14Props,setduration_header_textdbe14Props] = React.useState<any>({}) 
   const [duration_sub_header_text8cd07,setduration_sub_header_text8cd07] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [duration_sub_header_text8cd07Props,setduration_sub_header_text8cd07Props] = React.useState<any>({}) 
   const [valid_new_text4d583,setvalid_new_text4d583] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [valid_new_text4d583Props,setvalid_new_text4d583Props] = React.useState<any>({}) 
   const [valid_until_date74033,setvalid_until_date74033] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [valid_until_date74033Props,setvalid_until_date74033Props] = React.useState<any>({}) 
   const [claim_date2e963,setclaim_date2e963] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [claim_date2e963Props,setclaim_date2e963Props] = React.useState<any>({}) 
   const [expiry_text405c5,setexpiry_text405c5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [expiry_text405c5Props,setexpiry_text405c5Props] = React.useState<any>({}) 
   const [valid_text66db3,setvalid_text66db3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [valid_text66db3Props,setvalid_text66db3Props] = React.useState<any>({}) 
   const [place_of_expiry927c8,setplace_of_expiry927c8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [place_of_expiry927c8Props,setplace_of_expiry927c8Props] = React.useState<any>({}) 
   const [new_textb301a,setnew_textb301a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [new_textb301aProps,setnew_textb301aProps] = React.useState<any>({}) 
   const [security_textadedb,setsecurity_textadedb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [security_textadedbProps,setsecurity_textadedbProps] = React.useState<any>({}) 
   const [security_sub_header_textafe62,setsecurity_sub_header_textafe62] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [security_sub_header_textafe62Props,setsecurity_sub_header_textafe62Props] = React.useState<any>({}) 
   const [savings_current_text6c346,setsavings_current_text6c346] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [savings_current_text6c346Props,setsavings_current_text6c346Props] = React.useState<any>({}) 
   const [savings_current_sub_text519e5,setsavings_current_sub_text519e5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [savings_current_sub_text519e5Props,setsavings_current_sub_text519e5Props] = React.useState<any>({}) 
   const [deposit_textec5d9,setdeposit_textec5d9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [deposit_textec5d9Props,setdeposit_textec5d9Props] = React.useState<any>({}) 
   const [deposit_sub_text61ded,setdeposit_sub_text61ded] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [deposit_sub_text61dedProps,setdeposit_sub_text61dedProps] = React.useState<any>({}) 
   const [fd_text2317e,setfd_text2317e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fd_text2317eProps,setfd_text2317eProps] = React.useState<any>({}) 
   const [fd_sub_textd69c6,setfd_sub_textd69c6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fd_sub_textd69c6Props,setfd_sub_textd69c6Props] = React.useState<any>({}) 
   const [bt_back_dates_and_securitybb2c9,setbt_back_dates_and_securitybb2c9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_back_dates_and_securitybb2c9Props,setbt_back_dates_and_securitybb2c9Props] = React.useState<any>({}) 
   const [bt_next_working_and_documentsa5e88,setbt_next_working_and_documentsa5e88] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_next_working_and_documentsa5e88Props,setbt_next_working_and_documentsa5e88Props] = React.useState<any>({}) 
   const [date_hand_back84a5e,setdate_hand_back84a5e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date_hand_back84a5eProps,setdate_hand_back84a5eProps] = React.useState<any>({}) 
   const [step_three_text0118b,setstep_three_text0118b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [step_three_text0118bProps,setstep_three_text0118bProps] = React.useState<any>({}) 
   const [guarantee_docx62c6e,setguarantee_docx62c6e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_docx62c6eProps,setguarantee_docx62c6eProps] = React.useState<any>({}) 
   const [guarantee_wording782d6,setguarantee_wording782d6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_wording782d6Props,setguarantee_wording782d6Props] = React.useState<any>({}) 
   const [guarantee_wordaba3e,setguarantee_wordaba3e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_wordaba3eProps,setguarantee_wordaba3eProps] = React.useState<any>({}) 
   const [guarantee_wordingf8f20,setguarantee_wordingf8f20] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_wordingf8f20Props,setguarantee_wordingf8f20Props] = React.useState<any>({}) 
   const [additional_info65271,setadditional_info65271] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [additional_info65271Props,setadditional_info65271Props] = React.useState<any>({}) 
   const [your_id_text5f993,setyour_id_text5f993] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [your_id_text5f993Props,setyour_id_text5f993Props] = React.useState<any>({}) 
   const [id_doc_sub_text9e637,setid_doc_sub_text9e637] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [id_doc_sub_text9e637Props,setid_doc_sub_text9e637Props] = React.useState<any>({}) 
   const [original_text17869,setoriginal_text17869] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [original_text17869Props,setoriginal_text17869Props] = React.useState<any>({}) 
   const [original_sub_textc6c2b,setoriginal_sub_textc6c2b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [original_sub_textc6c2bProps,setoriginal_sub_textc6c2bProps] = React.useState<any>({}) 
   const [pan_new_text8b7fe,setpan_new_text8b7fe] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pan_new_text8b7feProps,setpan_new_text8b7feProps] = React.useState<any>({}) 
   const [pan_card_text1ecbe,setpan_card_text1ecbe] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pan_card_text1ecbeProps,setpan_card_text1ecbeProps] = React.useState<any>({}) 
   const [pan_doc_upload_panel4bb37,setpan_doc_upload_panel4bb37] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [pan_doc_upload_panel4bb37Props,setpan_doc_upload_panel4bb37Props] = React.useState<any>({}) 
   const [mb_textf4635,setmb_textf4635] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [mb_textf4635Props,setmb_textf4635Props] = React.useState<any>({}) 
   const [aadhar_new_text46e9e,setaadhar_new_text46e9e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [aadhar_new_text46e9eProps,setaadhar_new_text46e9eProps] = React.useState<any>({}) 
   const [aadhaar_text53f1b,setaadhaar_text53f1b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [aadhaar_text53f1bProps,setaadhaar_text53f1bProps] = React.useState<any>({}) 
   const [aadhaar_doc_upload_panel79c2b,setaadhaar_doc_upload_panel79c2b] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [aadhaar_doc_upload_panel79c2bProps,setaadhaar_doc_upload_panel79c2bProps] = React.useState<any>({}) 
   const [aadhaar_mb_text0224d,setaadhaar_mb_text0224d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [aadhaar_mb_text0224dProps,setaadhaar_mb_text0224dProps] = React.useState<any>({}) 
   const [proof_textdd5ab,setproof_textdd5ab] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [proof_textdd5abProps,setproof_textdd5abProps] = React.useState<any>({}) 
   const [photo_textc07a6,setphoto_textc07a6] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [photo_textc07a6Props,setphoto_textc07a6Props] = React.useState<any>({}) 
   const [photo_doc_upload_paneld584d,setphoto_doc_upload_paneld584d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [photo_doc_upload_paneld584dProps,setphoto_doc_upload_paneld584dProps] = React.useState<any>({}) 
   const [photo_mb_text37da8,setphoto_mb_text37da8] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [photo_mb_text37da8Props,setphoto_mb_text37da8Props] = React.useState<any>({}) 
   const [guarantee_text661b0,setguarantee_text661b0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [guarantee_text661b0Props,setguarantee_text661b0Props] = React.useState<any>({}) 
   const [contract_text5a8ce,setcontract_text5a8ce] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [contract_text5a8ceProps,setcontract_text5a8ceProps] = React.useState<any>({}) 
   const [tender_text444dc,settender_text444dc] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tender_text444dcProps,settender_text444dcProps] = React.useState<any>({}) 
   const [contract_doc_upload_panela1735,setcontract_doc_upload_panela1735] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [contract_doc_upload_panela1735Props,setcontract_doc_upload_panela1735Props] = React.useState<any>({}) 
   const [tender_mb_textd5a36,settender_mb_textd5a36] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [tender_mb_textd5a36Props,settender_mb_textd5a36Props] = React.useState<any>({}) 
   const [format_textea68f,setformat_textea68f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [format_textea68fProps,setformat_textea68fProps] = React.useState<any>({}) 
   const [beneficiary_doc_upload_panelb6feb,setbeneficiary_doc_upload_panelb6feb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [beneficiary_doc_upload_panelb6febProps,setbeneficiary_doc_upload_panelb6febProps] = React.useState<any>({}) 
   const [format_mb_textbab22,setformat_mb_textbab22] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [format_mb_textbab22Props,setformat_mb_textbab22Props] = React.useState<any>({}) 
   const [bt_back_working_and_documents5f44a,setbt_back_working_and_documents5f44a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_back_working_and_documents5f44aProps,setbt_back_working_and_documents5f44aProps] = React.useState<any>({}) 
   const [bt_next_confirm_and_sign59038,setbt_next_confirm_and_sign59038] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_next_confirm_and_sign59038Props,setbt_next_confirm_and_sign59038Props] = React.useState<any>({}) 
   const [step_four_textcb4ee,setstep_four_textcb4ee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [step_four_textcb4eeProps,setstep_four_textcb4eeProps] = React.useState<any>({}) 
   const [work_hand_back_texte7135,setwork_hand_back_texte7135] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [work_hand_back_texte7135Props,setwork_hand_back_texte7135Props] = React.useState<any>({}) 
   const [check_text1b681,setcheck_text1b681] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [check_text1b681Props,setcheck_text1b681Props] = React.useState<any>({}) 
   const [amount_new_textcbd22,setamount_new_textcbd22] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount_new_textcbd22Props,setamount_new_textcbd22Props] = React.useState<any>({}) 
   const [amount_header_text824ab,setamount_header_text824ab] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount_header_text824abProps,setamount_header_text824abProps] = React.useState<any>({}) 
   const [amount_sub_text56a2d,setamount_sub_text56a2d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [amount_sub_text56a2dProps,setamount_sub_text56a2dProps] = React.useState<any>({}) 
   const [margin_textfa614,setmargin_textfa614] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [margin_textfa614Props,setmargin_textfa614Props] = React.useState<any>({}) 
   const [margin_percentage2bca4,setmargin_percentage2bca4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [margin_percentage2bca4Props,setmargin_percentage2bca4Props] = React.useState<any>({}) 
   const [margin_amount_inre4cee,setmargin_amount_inre4cee] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [margin_amount_inre4ceeProps,setmargin_amount_inre4ceeProps] = React.useState<any>({}) 
   const [divider669ed,setdivider669ed] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [divider669edProps,setdivider669edProps] = React.useState<any>({}) 
   const [bg_commission_text28096,setbg_commission_text28096] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bg_commission_text28096Props,setbg_commission_text28096Props] = React.useState<any>({}) 
   const [bg_sub_text57e84,setbg_sub_text57e84] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bg_sub_text57e84Props,setbg_sub_text57e84Props] = React.useState<any>({}) 
   const [est_commission_inra6d1e,setest_commission_inra6d1e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [est_commission_inra6d1eProps,setest_commission_inra6d1eProps] = React.useState<any>({}) 
   const [sub_dividerc519f,setsub_dividerc519f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sub_dividerc519fProps,setsub_dividerc519fProps] = React.useState<any>({}) 
   const [total_deposit_text09f95,settotal_deposit_text09f95] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [total_deposit_text09f95Props,settotal_deposit_text09f95Props] = React.useState<any>({}) 
   const [example_textc44cf,setexample_textc44cf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [example_textc44cfProps,setexample_textc44cfProps] = React.useState<any>({}) 
   const [est_total_deposit_inr84a00,setest_total_deposit_inr84a00] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [est_total_deposit_inr84a00Props,setest_total_deposit_inr84a00Props] = React.useState<any>({}) 
   const [confirmationb7194,setconfirmationb7194] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirmationb7194Props,setconfirmationb7194Props] = React.useState<any>({}) 
   const [what_happens_text62bdf,setwhat_happens_text62bdf] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [what_happens_text62bdfProps,setwhat_happens_text62bdfProps] = React.useState<any>({}) 
   const [what_happens_sub_header_text86b45,setwhat_happens_sub_header_text86b45] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [what_happens_sub_header_text86b45Props,setwhat_happens_sub_header_text86b45Props] = React.useState<any>({}) 
   const [application_no_text55453,setapplication_no_text55453] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [application_no_text55453Props,setapplication_no_text55453Props] = React.useState<any>({}) 
   const [application_no_sub_textb54c5,setapplication_no_sub_textb54c5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [application_no_sub_textb54c5Props,setapplication_no_sub_textb54c5Props] = React.useState<any>({}) 
   const [credit_text3f805,setcredit_text3f805] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [credit_text3f805Props,setcredit_text3f805Props] = React.useState<any>({}) 
   const [credit_sub_text5f581,setcredit_sub_text5f581] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [credit_sub_text5f581Props,setcredit_sub_text5f581Props] = React.useState<any>({}) 
   const [accoun_texte6669,setaccoun_texte6669] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [accoun_texte6669Props,setaccoun_texte6669Props] = React.useState<any>({}) 
   const [account_sub_text81ca0,setaccount_sub_text81ca0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_sub_text81ca0Props,setaccount_sub_text81ca0Props] = React.useState<any>({}) 
   const [fd_open_text8af86,setfd_open_text8af86] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fd_open_text8af86Props,setfd_open_text8af86Props] = React.useState<any>({}) 
   const [fd_open_sub_textdb604,setfd_open_sub_textdb604] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [fd_open_sub_textdb604Props,setfd_open_sub_textdb604Props] = React.useState<any>({}) 
   const [declaration_textc6334,setdeclaration_textc6334] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [declaration_textc6334Props,setdeclaration_textc6334Props] = React.useState<any>({}) 
   const [on_screen_r_texte488d,seton_screen_r_texte488d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [on_screen_r_texte488dProps,seton_screen_r_texte488dProps] = React.useState<any>({}) 
   const [terms_accepted73d90,setterms_accepted73d90] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [terms_accepted73d90Props,setterms_accepted73d90Props] = React.useState<any>({}) 
   const [confirm_new_text82050,setconfirm_new_text82050] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirm_new_text82050Props,setconfirm_new_text82050Props] = React.useState<any>({}) 
   const [confirm_text84250,setconfirm_text84250] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [confirm_text84250Props,setconfirm_text84250Props] = React.useState<any>({}) 
   const [agree_text224b0,setagree_text224b0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agree_text224b0Props,setagree_text224b0Props] = React.useState<any>({}) 
   const [account_consentbe83f,setaccount_consentbe83f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [account_consentbe83fProps,setaccount_consentbe83fProps] = React.useState<any>({}) 
   const [agree_new_textb09fb,setagree_new_textb09fb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [agree_new_textb09fbProps,setagree_new_textb09fbProps] = React.useState<any>({}) 
   const [sign_txtd6bfd,setsign_txtd6bfd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sign_txtd6bfdProps,setsign_txtd6bfdProps] = React.useState<any>({}) 
   const [signature5d7ae,setsignature5d7ae] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [signature5d7aeProps,setsignature5d7aeProps] = React.useState<any>({}) 
   const [bt_back_confirm_and_sign8d26d,setbt_back_confirm_and_sign8d26d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_back_confirm_and_sign8d26dProps,setbt_back_confirm_and_sign8d26dProps] = React.useState<any>({}) 
   const [bt_next_finish86151,setbt_next_finish86151] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [bt_next_finish86151Props,setbt_next_finish86151Props] = React.useState<any>({}) 
   const [hand_back_staff_texta31f5,sethand_back_staff_texta31f5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [hand_back_staff_texta31f5Props,sethand_back_staff_texta31f5Props] = React.useState<any>({}) 
   const [step_five_five20a06,setstep_five_five20a06] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [step_five_five20a06Props,setstep_five_five20a06Props] = React.useState<any>({}) 
   const [new_text20b05,setnew_text20b05] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [new_text20b05Props,setnew_text20b05Props] = React.useState<any>({}) 
   const [age_condition_text4ba0d,setage_condition_text4ba0d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [age_condition_text4ba0dProps,setage_condition_text4ba0dProps] = React.useState<any>({}) 
   const [age_limit_texte13dd,setage_limit_texte13dd] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [age_limit_texte13ddProps,setage_limit_texte13ddProps] = React.useState<any>({}) 
   const [dob_condition_textf5c3d,setdob_condition_textf5c3d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dob_condition_textf5c3dProps,setdob_condition_textf5c3dProps] = React.useState<any>({}) 
   const [text30518,settext30518] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [text30518Props,settext30518Props] = React.useState<any>({}) 
   const [app_pdf_text682da,setapp_pdf_text682da] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [app_pdf_text682daProps,setapp_pdf_text682daProps] = React.useState<any>({}) 
   const [application_nocea3d,setapplication_nocea3d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [application_nocea3dProps,setapplication_nocea3dProps] = React.useState<any>({}) 
   const [sms_email_textb0195,setsms_email_textb0195] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [sms_email_textb0195Props,setsms_email_textb0195Props] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       textnew_bg_text46264:false,
       buttoncreate_btc9282:false,
       textabout_header_textf963a:false,
       textabout_sub_header_text969a8:false,
       textabout_header_texta6124:false,
       customwidgetagealert_customwidgeta07c1:false,
       textdetails_sub_header_text16fcf:false,
       textinputfull_name64e7a:false,
       textnew_texte614b:false,
       datepickerdate_of_birth6b515:false,
       textinputpan_enc3d3ba:false,
       textapply_text99cc3:false,
       textinputmobile_noc9968:false,
       textinputemail602f0:false,
       textsms_update_text52771:false,
       textemail_update_textbac73:false,
       textinputaddress_dtl8a389:false,
       textguarantee_text9372e:false,
       textfor_what_text20afe:false,
       textguarantee_new_text797c9:false,
       dropdownguarantee_type9a8ee:false,
       dropdowncurrency08044:false,
       textinputbg_amount5257e:false,
       textinputpurpose9925b:false,
       textinputcontract_no4120b:false,
       datepickercontract_date59c07:false,
       buttonbt_back00ff8:false,
       buttonbt_next_who_its_for77fca:false,
       texthand_back_text68b40:false,
       textstep_one_text03a4f:false,
       textguarantee_header_text5d136:false,
       textbeeficiary_header_textd5f91:false,
       textguarantee_sub_header_text52db0:false,
       textinputbeneficiary_name3d657:false,
       textinputbeneficiary_address57279:false,
       dropdownbeneficiary_country9f7f7:false,
       textinputbeneficiary_account_no6932b:false,
       textbank_header_texta8e02:false,
       textbank_sub_header_text47d44:false,
       textinputbeneficiary_bank_name65462:false,
       textinputbank_code_typea6127:false,
       textcode_text008ff:false,
       textinputbeneficiary_bank_address38b88:false,
       buttonbt_back_yours_detailsd3e07:false,
       buttonbt_next_dates_and_security7c51f:false,
       textwhos_hand_back_text4606e:false,
       textstep_two_text27387:false,
       texthow_long_header_text607a8:false,
       textduration_header_textdbe14:false,
       textduration_sub_header_text8cd07:false,
       textvalid_new_text4d583:false,
       datepickervalid_until_date74033:false,
       datepickerclaim_date2e963:false,
       textexpiry_text405c5:false,
       textvalid_text66db3:false,
       textinputplace_of_expiry927c8:false,
       textnew_textb301a:false,
       textsecurity_textadedb:false,
       textsecurity_sub_header_textafe62:false,
       textsavings_current_text6c346:false,
       textsavings_current_sub_text519e5:false,
       textdeposit_textec5d9:false,
       textdeposit_sub_text61ded:false,
       textfd_text2317e:false,
       textfd_sub_textd69c6:false,
       buttonbt_back_dates_and_securitybb2c9:false,
       buttonbt_next_working_and_documentsa5e88:false,
       textdate_hand_back84a5e:false,
       textstep_three_text0118b:false,
       textguarantee_docx62c6e:false,
       textguarantee_wording782d6:false,
       textguarantee_wordaba3e:false,
       textinputguarantee_wordingf8f20:false,
       textinputadditional_info65271:false,
       textyour_id_text5f993:false,
       textid_doc_sub_text9e637:false,
       textoriginal_text17869:false,
       textoriginal_sub_textc6c2b:false,
       textpan_new_text8b7fe:false,
       textpan_card_text1ecbe:false,
       documentuploadpanelpan_doc_upload_panel4bb37:false,
       textmb_textf4635:false,
       textaadhar_new_text46e9e:false,
       textaadhaar_text53f1b:false,
       documentuploadpanelaadhaar_doc_upload_panel79c2b:false,
       textaadhaar_mb_text0224d:false,
       textproof_textdd5ab:false,
       textphoto_textc07a6:false,
       documentuploadpanelphoto_doc_upload_paneld584d:false,
       textphoto_mb_text37da8:false,
       textguarantee_text661b0:false,
       textcontract_text5a8ce:false,
       texttender_text444dc:false,
       documentuploadpanelcontract_doc_upload_panela1735:false,
       texttender_mb_textd5a36:false,
       textformat_textea68f:false,
       documentuploadpanelbeneficiary_doc_upload_panelb6feb:false,
       textformat_mb_textbab22:false,
       buttonbt_back_working_and_documents5f44a:false,
       buttonbt_next_confirm_and_sign59038:false,
       textstep_four_textcb4ee:false,
       textwork_hand_back_texte7135:false,
       textcheck_text1b681:false,
       textamount_new_textcbd22:false,
       textamount_header_text824ab:false,
       textamount_sub_text56a2d:false,
       textmargin_textfa614:false,
       textmargin_percentage2bca4:false,
       textinputmargin_amount_inre4cee:false,
       dividerdivider669ed:false,
       textbg_commission_text28096:false,
       textbg_sub_text57e84:false,
       textinputest_commission_inra6d1e:false,
       dividersub_dividerc519f:false,
       texttotal_deposit_text09f95:false,
       textexample_textc44cf:false,
       textinputest_total_deposit_inr84a00:false,
       textconfirmationb7194:false,
       textwhat_happens_text62bdf:false,
       textwhat_happens_sub_header_text86b45:false,
       textapplication_no_text55453:false,
       textapplication_no_sub_textb54c5:false,
       textcredit_text3f805:false,
       textcredit_sub_text5f581:false,
       textaccoun_texte6669:false,
       textaccount_sub_text81ca0:false,
       textfd_open_text8af86:false,
       textfd_open_sub_textdb604:false,
       textdeclaration_textc6334:false,
       texton_screen_r_texte488d:false,
       checkboxterms_accepted73d90:false,
       textconfirm_new_text82050:false,
       textconfirm_text84250:false,
       textagree_text224b0:false,
       checkboxaccount_consentbe83f:false,
       textagree_new_textb09fb:false,
       textsign_txtd6bfd:false,
       signaturesignature5d7ae:false,
       buttonbt_back_confirm_and_sign8d26d:false,
       buttonbt_next_finish86151:false,
       texthand_back_staff_texta31f5:false,
       textstep_five_five20a06:false,
       textnew_text20b05:false,
       textage_condition_text4ba0d:false,
       textage_limit_texte13dd:false,
       textdob_condition_textf5c3d:false,
       texttext30518:false,
       textapp_pdf_text682da:false,
       textapplication_nocea3d:false,
       textsms_email_textb0195:false,
       groupcreate_new_group211a5:false,
       groupgroup05eb6:false,
       groupoverall_groupaf7ea:false,
       groupoverall_bgi_tab_group3c8b8:false,
       groupyour_details_tab_header7a800:false,
       groupyour_details_overall_tab_group68f1c:false,
       groupyour_details_group3132b:false,
       groupabout_the_guarentee_groupea51f:false,
       groupguarantee_group70efb:false,
       groupwho_its_for_tab_headerceedd:false,
       groupwho_its_for_overall_tab_group7daff:false,
       groupbeneficiary_group26db8:false,
       groupbank_groupcb2ee:false,
       groupdates_and_security_tab_headerb3023:false,
       groupdates_sec_overall_tab_group7305b:false,
       grouphow_long_group6cc74:false,
       groupsecurity_sub_group82dde:false,
       groupsecurity_groupaa8f9:false,
       groupdeposit_group473e9:false,
       groupfd_group66329:false,
       groupworking_and_document_tab_header513ba:false,
       groupworking_doc_overall_tab_groupaf67c:false,
       groupguarantee_docx_group5c825:false,
       grouparraywordingd670b:false,
       grouparraywordingd670b_0:false,
       grouparraywordingd670b_1:false,
       grouparraywordingd670b_2:false,
       groupproof_group3fc79:false,
       grouporiginal_group2e3d4:false,
       groupguarantee_doc_group5b8e7:false,
       groupconfirm_and_signs_tab_headere9b32:false,
       groupconfirm_signs_overall_tab_groupf822f:false,
       groupamount_groupcccc6:false,
       groupfurther_group17691:false,
       groupapplication_no_groupe3457:false,
       groupcredit_group7e103:false,
       groupaccount_group104ca:false,
       groupfd_open_groupb1133:false,
       groupdeclaration_group74c14:false,
       groupoverall_age_alert_groupf8d22:false,
       groupage_group3d30d:false,
       groupcondition_text_groupe8388:false,
       groupoverall_groupb4628:false,
       grouphand_back_group2fa28:false,
      })

  ////// screen states 
  const [bgcreatecusapp_v1,setbgcreatecusapp_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [bgcreatecusapp_v1Props,setbgcreatecusapp_v1Props] = React.useState<any>({})
  const [bgcustomerform_v1,setbgcustomerform_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [bgcustomerform_v1Props,setbgcustomerform_v1Props] = React.useState<any>({})
  const [agealert_v1,setagealert_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [agealert_v1Props,setagealert_v1Props] = React.useState<any>({})
  const [bghandbackscreen_v1,setbghandbackscreen_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [bghandbackscreen_v1Props,setbghandbackscreen_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_guaranteetypedfd_v1Props,setdfd_guaranteetypedfd_v1Props] = React.useState<any>([])
  const [dfd_countrydfd_v1Props,setdfd_countrydfd_v1Props] = React.useState<any>([])
  const [dfd_currencydfd_v1Props,setdfd_currencydfd_v1Props] = React.useState<any>([])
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
    setnew_bg_text46264(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcreate_btc9282(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setabout_header_textf963a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setabout_sub_header_text969a8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setabout_header_texta6124(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagealert_customwidgeta07c1(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdetails_sub_header_text16fcf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfull_name64e7a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnew_texte614b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_of_birth6b515(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpan_enc3d3ba(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapply_text99cc3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmobile_noc9968(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setemail602f0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsms_update_text52771(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setemail_update_textbac73(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaddress_dtl8a389(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_text9372e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfor_what_text20afe(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_new_text797c9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_type9a8ee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcurrency08044(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbg_amount5257e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpurpose9925b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontract_no4120b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontract_date59c07(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_back00ff8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_next_who_its_for77fca(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethand_back_text68b40(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstep_one_text03a4f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_header_text5d136(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeeficiary_header_textd5f91(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_sub_header_text52db0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_name3d657(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_address57279(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_country9f7f7(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_account_no6932b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbank_header_texta8e02(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbank_sub_header_text47d44(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_bank_name65462(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbank_code_typea6127(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcode_text008ff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_bank_address38b88(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_back_yours_detailsd3e07(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_next_dates_and_security7c51f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwhos_hand_back_text4606e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstep_two_text27387(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethow_long_header_text607a8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setduration_header_textdbe14(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setduration_sub_header_text8cd07(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalid_new_text4d583(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalid_until_date74033(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setclaim_date2e963(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setexpiry_text405c5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setvalid_text66db3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setplace_of_expiry927c8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnew_textb301a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsecurity_textadedb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsecurity_sub_header_textafe62(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsavings_current_text6c346(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsavings_current_sub_text519e5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdeposit_textec5d9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdeposit_sub_text61ded(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfd_text2317e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfd_sub_textd69c6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_back_dates_and_securitybb2c9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_next_working_and_documentsa5e88(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate_hand_back84a5e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstep_three_text0118b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_docx62c6e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_wording782d6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_wordaba3e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_wordingf8f20(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setadditional_info65271(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setyour_id_text5f993(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setid_doc_sub_text9e637(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setoriginal_text17869(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setoriginal_sub_textc6c2b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpan_new_text8b7fe(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpan_card_text1ecbe(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setpan_doc_upload_panel4bb37(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmb_textf4635(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaadhar_new_text46e9e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaadhaar_text53f1b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaadhaar_doc_upload_panel79c2b(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaadhaar_mb_text0224d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setproof_textdd5ab(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setphoto_textc07a6(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setphoto_doc_upload_paneld584d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setphoto_mb_text37da8(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setguarantee_text661b0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontract_text5a8ce(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settender_text444dc(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcontract_doc_upload_panela1735(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settender_mb_textd5a36(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setformat_textea68f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbeneficiary_doc_upload_panelb6feb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setformat_mb_textbab22(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_back_working_and_documents5f44a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_next_confirm_and_sign59038(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstep_four_textcb4ee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwork_hand_back_texte7135(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheck_text1b681(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount_new_textcbd22(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount_header_text824ab(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setamount_sub_text56a2d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmargin_textfa614(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmargin_percentage2bca4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmargin_amount_inre4cee(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdivider669ed(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbg_commission_text28096(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbg_sub_text57e84(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setest_commission_inra6d1e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsub_dividerc519f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settotal_deposit_text09f95(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setexample_textc44cf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setest_total_deposit_inr84a00(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirmationb7194(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwhat_happens_text62bdf(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setwhat_happens_sub_header_text86b45(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapplication_no_text55453(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapplication_no_sub_textb54c5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcredit_text3f805(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcredit_sub_text5f581(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccoun_texte6669(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_sub_text81ca0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfd_open_text8af86(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setfd_open_sub_textdb604(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdeclaration_textc6334(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    seton_screen_r_texte488d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setterms_accepted73d90(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirm_new_text82050(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setconfirm_text84250(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagree_text224b0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setaccount_consentbe83f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setagree_new_textb09fb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsign_txtd6bfd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsignature5d7ae(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_back_confirm_and_sign8d26d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbt_next_finish86151(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    sethand_back_staff_texta31f5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setstep_five_five20a06(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnew_text20b05(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setage_condition_text4ba0d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setage_limit_texte13dd(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdob_condition_textf5c3d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settext30518(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapp_pdf_text682da(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setapplication_nocea3d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsms_email_textb0195(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        setcreate_new_group211a5({}) 
    setcreate_new_group211a5Props({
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
        setgroup05eb6({}) 
    setgroup05eb6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_bg_text",
            "create_bt",
      ]
      }) 
        setoverall_groupaf7ea({}) 
    setoverall_groupaf7eaProps({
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
        setoverall_bgi_tab_group3c8b8({}) 
    setoverall_bgi_tab_group3c8b8Props({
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
        setyour_details_tab_header7a800({}) 
    setyour_details_tab_header7a800Props({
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
        setyour_details_overall_tab_group68f1c({}) 
    setyour_details_overall_tab_group68f1cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "about_header_text",
            "about_sub_header_text",
            "bt_back",
            "bt_next_who_its_for",
            "hand_back_text",
            "step_one_text",
      ]
      }) 
        setyour_details_group3132b({}) 
    setyour_details_group3132bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "about_header_text",
            "agealert_customwidget",
            "details_sub_header_text",
            "full_name",
            "new_text",
            "date_of_birth",
            "pan_enc",
            "apply_text",
            "mobile_no",
            "email",
            "sms_update_text",
            "email_update_text",
            "address_dtl",
      ]
      }) 
        setabout_the_guarentee_groupea51f({}) 
    setabout_the_guarentee_groupea51fProps({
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
        setguarantee_group70efb({}) 
    setguarantee_group70efbProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_text",
            "for_what_text",
            "guarantee_new_text",
            "guarantee_type",
            "guarantee_type",
            "currency",
            "currency",
            "bg_amount",
            "purpose",
            "contract_no",
            "contract_date",
      ]
      }) 
        setwho_its_for_tab_headerceedd({}) 
    setwho_its_for_tab_headerceeddProps({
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
        setwho_its_for_overall_tab_group7daff({}) 
    setwho_its_for_overall_tab_group7daffProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_header_text",
            "bt_back_yours_details",
            "bt_next_dates_and_security",
            "whos_hand_back_text",
            "step_two_text",
      ]
      }) 
        setbeneficiary_group26db8({}) 
    setbeneficiary_group26db8Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "beeficiary_header_text",
            "guarantee_sub_header_text",
            "beneficiary_name",
            "beneficiary_address",
            "beneficiary_country",
            "beneficiary_country",
            "beneficiary_account_no",
      ]
      }) 
        setbank_groupcb2ee({}) 
    setbank_groupcb2eeProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "bank_header_text",
            "bank_sub_header_text",
            "beneficiary_bank_name",
            "bank_code_type",
            "code_text",
            "beneficiary_bank_address",
      ]
      }) 
        setdates_and_security_tab_headerb3023({}) 
    setdates_and_security_tab_headerb3023Props({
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
        setdates_sec_overall_tab_group7305b({}) 
    setdates_sec_overall_tab_group7305bProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "how_long_header_text",
            "bt_back_dates_and_security",
            "bt_next_working_and_documents",
            "date_hand_back",
            "step_three_text",
      ]
      }) 
        sethow_long_group6cc74({}) 
    sethow_long_group6cc74Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "duration_header_text",
            "duration_sub_header_text",
            "valid_new_text",
            "valid_until_date",
            "claim_date",
            "expiry_text",
            "valid_text",
            "place_of_expiry",
      ]
      }) 
        setsecurity_sub_group82dde({}) 
    setsecurity_sub_group82ddeProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_text",
            "security_text",
            "security_sub_header_text",
      ]
      }) 
        setsecurity_groupaa8f9({}) 
    setsecurity_groupaa8f9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "savings_current_text",
            "savings_current_sub_text",
      ]
      }) 
        setdeposit_group473e9({}) 
    setdeposit_group473e9Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "deposit_text",
            "deposit_sub_text",
      ]
      }) 
        setfd_group66329({}) 
    setfd_group66329Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "fd_text",
            "fd_sub_text",
      ]
      }) 
        setworking_and_document_tab_header513ba({}) 
    setworking_and_document_tab_header513baProps({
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
        setworking_doc_overall_tab_groupaf67c({}) 
    setworking_doc_overall_tab_groupaf67cProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_docx",
            "bt_back_working_and_documents",
            "bt_next_confirm_and_sign",
            "step_four_text",
            "work_hand_back_text",
      ]
      }) 
        setguarantee_docx_group5c825({}) 
    setguarantee_docx_group5c825Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_wording",
            "guarantee_word",
            "additional_info",
      ]
      }) 
        setwordingd670b({}) 
    setwordingd670bProps({
      validation:false,

      length:3,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_wording",
      ]
      }) 
        setwordingd670b_0({}) 
    setwordingd670b_0Props({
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
        setwordingd670b_1({}) 
    setwordingd670b_1Props({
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
        setwordingd670b_2({}) 
    setwordingd670b_2Props({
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
        setproof_group3fc79({}) 
    setproof_group3fc79Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "your_id_text",
            "id_doc_sub_text",
            "pan_new_text",
            "pan_card_text",
            "pan_doc_upload_panel",
            "mb_text",
            "aadhar_new_text",
            "aadhaar_text",
            "aadhaar_doc_upload_panel",
            "aadhaar_mb_text",
            "proof_text",
            "photo_text",
            "photo_doc_upload_panel",
            "photo_mb_text",
      ]
      }) 
        setoriginal_group2e3d4({}) 
    setoriginal_group2e3d4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "original_text",
            "original_sub_text",
      ]
      }) 
        setguarantee_doc_group5b8e7({}) 
    setguarantee_doc_group5b8e7Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "guarantee_text",
            "contract_text",
            "tender_text",
            "contract_doc_upload_panel",
            "tender_mb_text",
            "format_text",
            "beneficiary_doc_upload_panel",
            "format_mb_text",
      ]
      }) 
        setconfirm_and_signs_tab_headere9b32({}) 
    setconfirm_and_signs_tab_headere9b32Props({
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
        setconfirm_signs_overall_tab_groupf822f({}) 
    setconfirm_signs_overall_tab_groupf822fProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "check_text",
            "bt_back_confirm_and_sign",
            "bt_next_finish",
            "hand_back_staff_text",
            "step_five_five",
      ]
      }) 
        setamount_groupcccc6({}) 
    setamount_groupcccc6Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "amount_new_text",
            "amount_header_text",
            "amount_sub_text",
            "margin_text",
            "margin_percentage",
            "margin_amount_inr",
            "divider",
            "bg_commission_text",
            "bg_sub_text",
            "est_commission_inr",
            "sub_divider",
            "total_deposit_text",
            "example_text",
            "est_total_deposit_inr",
            "confirmation",
      ]
      }) 
        setfurther_group17691({}) 
    setfurther_group17691Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "what_happens_text",
            "what_happens_sub_header_text",
      ]
      }) 
        setapplication_no_groupe3457({}) 
    setapplication_no_groupe3457Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "application_no_text",
            "application_no_sub_text",
      ]
      }) 
        setcredit_group7e103({}) 
    setcredit_group7e103Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "credit_text",
            "credit_sub_text",
      ]
      }) 
        setaccount_group104ca({}) 
    setaccount_group104caProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "accoun_text",
            "account_sub_text",
      ]
      }) 
        setfd_open_groupb1133({}) 
    setfd_open_groupb1133Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "fd_open_text",
            "fd_open_sub_text",
      ]
      }) 
        setdeclaration_group74c14({}) 
    setdeclaration_group74c14Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "declaration_text",
            "on_screen_r_text",
            "terms_accepted",
            "confirm_new_text",
            "confirm_text",
            "agree_text",
            "account_consent",
            "agree_new_text",
            "sign_txt",
            "signature",
      ]
      }) 
        setoverall_age_alert_groupf8d22({}) 
    setoverall_age_alert_groupf8d22Props({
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
        setage_group3d30d({}) 
    setage_group3d30dProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "new_text",
            "age_condition_text",
      ]
      }) 
        setcondition_text_groupe8388({}) 
    setcondition_text_groupe8388Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "age_limit_text",
            "dob_condition_text",
      ]
      }) 
        setoverall_groupb4628({}) 
    setoverall_groupb4628Props({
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
        sethand_back_group2fa28({}) 
    sethand_back_group2fa28Props({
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
            "app_pdf_text",
            "application_no",
            "sms_email_text",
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
        create_new_group211a5, 
        setcreate_new_group211a5,
        create_new_group211a5Props, 
        setcreate_new_group211a5Props,
        group05eb6, 
        setgroup05eb6,
        group05eb6Props, 
        setgroup05eb6Props,
        overall_groupaf7ea, 
        setoverall_groupaf7ea,
        overall_groupaf7eaProps, 
        setoverall_groupaf7eaProps,
        overall_bgi_tab_group3c8b8, 
        setoverall_bgi_tab_group3c8b8,
        overall_bgi_tab_group3c8b8Props, 
        setoverall_bgi_tab_group3c8b8Props,
        your_details_tab_header7a800, 
        setyour_details_tab_header7a800,
        your_details_tab_header7a800Props, 
        setyour_details_tab_header7a800Props,
        your_details_overall_tab_group68f1c, 
        setyour_details_overall_tab_group68f1c,
        your_details_overall_tab_group68f1cProps, 
        setyour_details_overall_tab_group68f1cProps,
        your_details_group3132b, 
        setyour_details_group3132b,
        your_details_group3132bProps, 
        setyour_details_group3132bProps,
        about_the_guarentee_groupea51f, 
        setabout_the_guarentee_groupea51f,
        about_the_guarentee_groupea51fProps, 
        setabout_the_guarentee_groupea51fProps,
        guarantee_group70efb, 
        setguarantee_group70efb,
        guarantee_group70efbProps, 
        setguarantee_group70efbProps,
        who_its_for_tab_headerceedd, 
        setwho_its_for_tab_headerceedd,
        who_its_for_tab_headerceeddProps, 
        setwho_its_for_tab_headerceeddProps,
        who_its_for_overall_tab_group7daff, 
        setwho_its_for_overall_tab_group7daff,
        who_its_for_overall_tab_group7daffProps, 
        setwho_its_for_overall_tab_group7daffProps,
        beneficiary_group26db8, 
        setbeneficiary_group26db8,
        beneficiary_group26db8Props, 
        setbeneficiary_group26db8Props,
        bank_groupcb2ee, 
        setbank_groupcb2ee,
        bank_groupcb2eeProps, 
        setbank_groupcb2eeProps,
        dates_and_security_tab_headerb3023, 
        setdates_and_security_tab_headerb3023,
        dates_and_security_tab_headerb3023Props, 
        setdates_and_security_tab_headerb3023Props,
        dates_sec_overall_tab_group7305b, 
        setdates_sec_overall_tab_group7305b,
        dates_sec_overall_tab_group7305bProps, 
        setdates_sec_overall_tab_group7305bProps,
        how_long_group6cc74, 
        sethow_long_group6cc74,
        how_long_group6cc74Props, 
        sethow_long_group6cc74Props,
        security_sub_group82dde, 
        setsecurity_sub_group82dde,
        security_sub_group82ddeProps, 
        setsecurity_sub_group82ddeProps,
        security_groupaa8f9, 
        setsecurity_groupaa8f9,
        security_groupaa8f9Props, 
        setsecurity_groupaa8f9Props,
        deposit_group473e9, 
        setdeposit_group473e9,
        deposit_group473e9Props, 
        setdeposit_group473e9Props,
        fd_group66329, 
        setfd_group66329,
        fd_group66329Props, 
        setfd_group66329Props,
        working_and_document_tab_header513ba, 
        setworking_and_document_tab_header513ba,
        working_and_document_tab_header513baProps, 
        setworking_and_document_tab_header513baProps,
        working_doc_overall_tab_groupaf67c, 
        setworking_doc_overall_tab_groupaf67c,
        working_doc_overall_tab_groupaf67cProps, 
        setworking_doc_overall_tab_groupaf67cProps,
        guarantee_docx_group5c825, 
        setguarantee_docx_group5c825,
        guarantee_docx_group5c825Props, 
        setguarantee_docx_group5c825Props,
        wordingd670b, 
        setwordingd670b,
        wordingd670bProps, 
        setwordingd670bProps,
        wordingd670b_0, 
        setwordingd670b_0,
        wordingd670b_0Props, 
        setwordingd670b_0Props,
        wordingd670b_1, 
        setwordingd670b_1,
        wordingd670b_1Props, 
        setwordingd670b_1Props,
        wordingd670b_2, 
        setwordingd670b_2,
        wordingd670b_2Props, 
        setwordingd670b_2Props,
        proof_group3fc79, 
        setproof_group3fc79,
        proof_group3fc79Props, 
        setproof_group3fc79Props,
        original_group2e3d4, 
        setoriginal_group2e3d4,
        original_group2e3d4Props, 
        setoriginal_group2e3d4Props,
        guarantee_doc_group5b8e7, 
        setguarantee_doc_group5b8e7,
        guarantee_doc_group5b8e7Props, 
        setguarantee_doc_group5b8e7Props,
        confirm_and_signs_tab_headere9b32, 
        setconfirm_and_signs_tab_headere9b32,
        confirm_and_signs_tab_headere9b32Props, 
        setconfirm_and_signs_tab_headere9b32Props,
        confirm_signs_overall_tab_groupf822f, 
        setconfirm_signs_overall_tab_groupf822f,
        confirm_signs_overall_tab_groupf822fProps, 
        setconfirm_signs_overall_tab_groupf822fProps,
        amount_groupcccc6, 
        setamount_groupcccc6,
        amount_groupcccc6Props, 
        setamount_groupcccc6Props,
        further_group17691, 
        setfurther_group17691,
        further_group17691Props, 
        setfurther_group17691Props,
        application_no_groupe3457, 
        setapplication_no_groupe3457,
        application_no_groupe3457Props, 
        setapplication_no_groupe3457Props,
        credit_group7e103, 
        setcredit_group7e103,
        credit_group7e103Props, 
        setcredit_group7e103Props,
        account_group104ca, 
        setaccount_group104ca,
        account_group104caProps, 
        setaccount_group104caProps,
        fd_open_groupb1133, 
        setfd_open_groupb1133,
        fd_open_groupb1133Props, 
        setfd_open_groupb1133Props,
        declaration_group74c14, 
        setdeclaration_group74c14,
        declaration_group74c14Props, 
        setdeclaration_group74c14Props,
        overall_age_alert_groupf8d22, 
        setoverall_age_alert_groupf8d22,
        overall_age_alert_groupf8d22Props, 
        setoverall_age_alert_groupf8d22Props,
        age_group3d30d, 
        setage_group3d30d,
        age_group3d30dProps, 
        setage_group3d30dProps,
        condition_text_groupe8388, 
        setcondition_text_groupe8388,
        condition_text_groupe8388Props, 
        setcondition_text_groupe8388Props,
        overall_groupb4628, 
        setoverall_groupb4628,
        overall_groupb4628Props, 
        setoverall_groupb4628Props,
        hand_back_group2fa28, 
        sethand_back_group2fa28,
        hand_back_group2fa28Props, 
        sethand_back_group2fa28Props,
        new_bg_text46264,
        setnew_bg_text46264, 
        new_bg_text46264Props,
        setnew_bg_text46264Props,
        create_btc9282,
        setcreate_btc9282, 
        create_btc9282Props,
        setcreate_btc9282Props,
        about_header_textf963a,
        setabout_header_textf963a, 
        about_header_textf963aProps,
        setabout_header_textf963aProps,
        about_sub_header_text969a8,
        setabout_sub_header_text969a8, 
        about_sub_header_text969a8Props,
        setabout_sub_header_text969a8Props,
        about_header_texta6124,
        setabout_header_texta6124, 
        about_header_texta6124Props,
        setabout_header_texta6124Props,
        agealert_customwidgeta07c1,
        setagealert_customwidgeta07c1, 
        agealert_customwidgeta07c1Props,
        setagealert_customwidgeta07c1Props,
        details_sub_header_text16fcf,
        setdetails_sub_header_text16fcf, 
        details_sub_header_text16fcfProps,
        setdetails_sub_header_text16fcfProps,
        full_name64e7a,
        setfull_name64e7a, 
        full_name64e7aProps,
        setfull_name64e7aProps,
        new_texte614b,
        setnew_texte614b, 
        new_texte614bProps,
        setnew_texte614bProps,
        date_of_birth6b515,
        setdate_of_birth6b515, 
        date_of_birth6b515Props,
        setdate_of_birth6b515Props,
        pan_enc3d3ba,
        setpan_enc3d3ba, 
        pan_enc3d3baProps,
        setpan_enc3d3baProps,
        apply_text99cc3,
        setapply_text99cc3, 
        apply_text99cc3Props,
        setapply_text99cc3Props,
        mobile_noc9968,
        setmobile_noc9968, 
        mobile_noc9968Props,
        setmobile_noc9968Props,
        email602f0,
        setemail602f0, 
        email602f0Props,
        setemail602f0Props,
        sms_update_text52771,
        setsms_update_text52771, 
        sms_update_text52771Props,
        setsms_update_text52771Props,
        email_update_textbac73,
        setemail_update_textbac73, 
        email_update_textbac73Props,
        setemail_update_textbac73Props,
        address_dtl8a389,
        setaddress_dtl8a389, 
        address_dtl8a389Props,
        setaddress_dtl8a389Props,
        guarantee_text9372e,
        setguarantee_text9372e, 
        guarantee_text9372eProps,
        setguarantee_text9372eProps,
        for_what_text20afe,
        setfor_what_text20afe, 
        for_what_text20afeProps,
        setfor_what_text20afeProps,
        guarantee_new_text797c9,
        setguarantee_new_text797c9, 
        guarantee_new_text797c9Props,
        setguarantee_new_text797c9Props,
        guarantee_type9a8ee,
        setguarantee_type9a8ee, 
        guarantee_type9a8eeProps,
        setguarantee_type9a8eeProps,
        currency08044,
        setcurrency08044, 
        currency08044Props,
        setcurrency08044Props,
        bg_amount5257e,
        setbg_amount5257e, 
        bg_amount5257eProps,
        setbg_amount5257eProps,
        purpose9925b,
        setpurpose9925b, 
        purpose9925bProps,
        setpurpose9925bProps,
        contract_no4120b,
        setcontract_no4120b, 
        contract_no4120bProps,
        setcontract_no4120bProps,
        contract_date59c07,
        setcontract_date59c07, 
        contract_date59c07Props,
        setcontract_date59c07Props,
        bt_back00ff8,
        setbt_back00ff8, 
        bt_back00ff8Props,
        setbt_back00ff8Props,
        bt_next_who_its_for77fca,
        setbt_next_who_its_for77fca, 
        bt_next_who_its_for77fcaProps,
        setbt_next_who_its_for77fcaProps,
        hand_back_text68b40,
        sethand_back_text68b40, 
        hand_back_text68b40Props,
        sethand_back_text68b40Props,
        step_one_text03a4f,
        setstep_one_text03a4f, 
        step_one_text03a4fProps,
        setstep_one_text03a4fProps,
        guarantee_header_text5d136,
        setguarantee_header_text5d136, 
        guarantee_header_text5d136Props,
        setguarantee_header_text5d136Props,
        beeficiary_header_textd5f91,
        setbeeficiary_header_textd5f91, 
        beeficiary_header_textd5f91Props,
        setbeeficiary_header_textd5f91Props,
        guarantee_sub_header_text52db0,
        setguarantee_sub_header_text52db0, 
        guarantee_sub_header_text52db0Props,
        setguarantee_sub_header_text52db0Props,
        beneficiary_name3d657,
        setbeneficiary_name3d657, 
        beneficiary_name3d657Props,
        setbeneficiary_name3d657Props,
        beneficiary_address57279,
        setbeneficiary_address57279, 
        beneficiary_address57279Props,
        setbeneficiary_address57279Props,
        beneficiary_country9f7f7,
        setbeneficiary_country9f7f7, 
        beneficiary_country9f7f7Props,
        setbeneficiary_country9f7f7Props,
        beneficiary_account_no6932b,
        setbeneficiary_account_no6932b, 
        beneficiary_account_no6932bProps,
        setbeneficiary_account_no6932bProps,
        bank_header_texta8e02,
        setbank_header_texta8e02, 
        bank_header_texta8e02Props,
        setbank_header_texta8e02Props,
        bank_sub_header_text47d44,
        setbank_sub_header_text47d44, 
        bank_sub_header_text47d44Props,
        setbank_sub_header_text47d44Props,
        beneficiary_bank_name65462,
        setbeneficiary_bank_name65462, 
        beneficiary_bank_name65462Props,
        setbeneficiary_bank_name65462Props,
        bank_code_typea6127,
        setbank_code_typea6127, 
        bank_code_typea6127Props,
        setbank_code_typea6127Props,
        code_text008ff,
        setcode_text008ff, 
        code_text008ffProps,
        setcode_text008ffProps,
        beneficiary_bank_address38b88,
        setbeneficiary_bank_address38b88, 
        beneficiary_bank_address38b88Props,
        setbeneficiary_bank_address38b88Props,
        bt_back_yours_detailsd3e07,
        setbt_back_yours_detailsd3e07, 
        bt_back_yours_detailsd3e07Props,
        setbt_back_yours_detailsd3e07Props,
        bt_next_dates_and_security7c51f,
        setbt_next_dates_and_security7c51f, 
        bt_next_dates_and_security7c51fProps,
        setbt_next_dates_and_security7c51fProps,
        whos_hand_back_text4606e,
        setwhos_hand_back_text4606e, 
        whos_hand_back_text4606eProps,
        setwhos_hand_back_text4606eProps,
        step_two_text27387,
        setstep_two_text27387, 
        step_two_text27387Props,
        setstep_two_text27387Props,
        how_long_header_text607a8,
        sethow_long_header_text607a8, 
        how_long_header_text607a8Props,
        sethow_long_header_text607a8Props,
        duration_header_textdbe14,
        setduration_header_textdbe14, 
        duration_header_textdbe14Props,
        setduration_header_textdbe14Props,
        duration_sub_header_text8cd07,
        setduration_sub_header_text8cd07, 
        duration_sub_header_text8cd07Props,
        setduration_sub_header_text8cd07Props,
        valid_new_text4d583,
        setvalid_new_text4d583, 
        valid_new_text4d583Props,
        setvalid_new_text4d583Props,
        valid_until_date74033,
        setvalid_until_date74033, 
        valid_until_date74033Props,
        setvalid_until_date74033Props,
        claim_date2e963,
        setclaim_date2e963, 
        claim_date2e963Props,
        setclaim_date2e963Props,
        expiry_text405c5,
        setexpiry_text405c5, 
        expiry_text405c5Props,
        setexpiry_text405c5Props,
        valid_text66db3,
        setvalid_text66db3, 
        valid_text66db3Props,
        setvalid_text66db3Props,
        place_of_expiry927c8,
        setplace_of_expiry927c8, 
        place_of_expiry927c8Props,
        setplace_of_expiry927c8Props,
        new_textb301a,
        setnew_textb301a, 
        new_textb301aProps,
        setnew_textb301aProps,
        security_textadedb,
        setsecurity_textadedb, 
        security_textadedbProps,
        setsecurity_textadedbProps,
        security_sub_header_textafe62,
        setsecurity_sub_header_textafe62, 
        security_sub_header_textafe62Props,
        setsecurity_sub_header_textafe62Props,
        savings_current_text6c346,
        setsavings_current_text6c346, 
        savings_current_text6c346Props,
        setsavings_current_text6c346Props,
        savings_current_sub_text519e5,
        setsavings_current_sub_text519e5, 
        savings_current_sub_text519e5Props,
        setsavings_current_sub_text519e5Props,
        deposit_textec5d9,
        setdeposit_textec5d9, 
        deposit_textec5d9Props,
        setdeposit_textec5d9Props,
        deposit_sub_text61ded,
        setdeposit_sub_text61ded, 
        deposit_sub_text61dedProps,
        setdeposit_sub_text61dedProps,
        fd_text2317e,
        setfd_text2317e, 
        fd_text2317eProps,
        setfd_text2317eProps,
        fd_sub_textd69c6,
        setfd_sub_textd69c6, 
        fd_sub_textd69c6Props,
        setfd_sub_textd69c6Props,
        bt_back_dates_and_securitybb2c9,
        setbt_back_dates_and_securitybb2c9, 
        bt_back_dates_and_securitybb2c9Props,
        setbt_back_dates_and_securitybb2c9Props,
        bt_next_working_and_documentsa5e88,
        setbt_next_working_and_documentsa5e88, 
        bt_next_working_and_documentsa5e88Props,
        setbt_next_working_and_documentsa5e88Props,
        date_hand_back84a5e,
        setdate_hand_back84a5e, 
        date_hand_back84a5eProps,
        setdate_hand_back84a5eProps,
        step_three_text0118b,
        setstep_three_text0118b, 
        step_three_text0118bProps,
        setstep_three_text0118bProps,
        guarantee_docx62c6e,
        setguarantee_docx62c6e, 
        guarantee_docx62c6eProps,
        setguarantee_docx62c6eProps,
        guarantee_wording782d6,
        setguarantee_wording782d6, 
        guarantee_wording782d6Props,
        setguarantee_wording782d6Props,
        guarantee_wordaba3e,
        setguarantee_wordaba3e, 
        guarantee_wordaba3eProps,
        setguarantee_wordaba3eProps,
        guarantee_wordingf8f20,
        setguarantee_wordingf8f20, 
        guarantee_wordingf8f20Props,
        setguarantee_wordingf8f20Props,
        additional_info65271,
        setadditional_info65271, 
        additional_info65271Props,
        setadditional_info65271Props,
        your_id_text5f993,
        setyour_id_text5f993, 
        your_id_text5f993Props,
        setyour_id_text5f993Props,
        id_doc_sub_text9e637,
        setid_doc_sub_text9e637, 
        id_doc_sub_text9e637Props,
        setid_doc_sub_text9e637Props,
        original_text17869,
        setoriginal_text17869, 
        original_text17869Props,
        setoriginal_text17869Props,
        original_sub_textc6c2b,
        setoriginal_sub_textc6c2b, 
        original_sub_textc6c2bProps,
        setoriginal_sub_textc6c2bProps,
        pan_new_text8b7fe,
        setpan_new_text8b7fe, 
        pan_new_text8b7feProps,
        setpan_new_text8b7feProps,
        pan_card_text1ecbe,
        setpan_card_text1ecbe, 
        pan_card_text1ecbeProps,
        setpan_card_text1ecbeProps,
        pan_doc_upload_panel4bb37,
        setpan_doc_upload_panel4bb37, 
        pan_doc_upload_panel4bb37Props,
        setpan_doc_upload_panel4bb37Props,
        mb_textf4635,
        setmb_textf4635, 
        mb_textf4635Props,
        setmb_textf4635Props,
        aadhar_new_text46e9e,
        setaadhar_new_text46e9e, 
        aadhar_new_text46e9eProps,
        setaadhar_new_text46e9eProps,
        aadhaar_text53f1b,
        setaadhaar_text53f1b, 
        aadhaar_text53f1bProps,
        setaadhaar_text53f1bProps,
        aadhaar_doc_upload_panel79c2b,
        setaadhaar_doc_upload_panel79c2b, 
        aadhaar_doc_upload_panel79c2bProps,
        setaadhaar_doc_upload_panel79c2bProps,
        aadhaar_mb_text0224d,
        setaadhaar_mb_text0224d, 
        aadhaar_mb_text0224dProps,
        setaadhaar_mb_text0224dProps,
        proof_textdd5ab,
        setproof_textdd5ab, 
        proof_textdd5abProps,
        setproof_textdd5abProps,
        photo_textc07a6,
        setphoto_textc07a6, 
        photo_textc07a6Props,
        setphoto_textc07a6Props,
        photo_doc_upload_paneld584d,
        setphoto_doc_upload_paneld584d, 
        photo_doc_upload_paneld584dProps,
        setphoto_doc_upload_paneld584dProps,
        photo_mb_text37da8,
        setphoto_mb_text37da8, 
        photo_mb_text37da8Props,
        setphoto_mb_text37da8Props,
        guarantee_text661b0,
        setguarantee_text661b0, 
        guarantee_text661b0Props,
        setguarantee_text661b0Props,
        contract_text5a8ce,
        setcontract_text5a8ce, 
        contract_text5a8ceProps,
        setcontract_text5a8ceProps,
        tender_text444dc,
        settender_text444dc, 
        tender_text444dcProps,
        settender_text444dcProps,
        contract_doc_upload_panela1735,
        setcontract_doc_upload_panela1735, 
        contract_doc_upload_panela1735Props,
        setcontract_doc_upload_panela1735Props,
        tender_mb_textd5a36,
        settender_mb_textd5a36, 
        tender_mb_textd5a36Props,
        settender_mb_textd5a36Props,
        format_textea68f,
        setformat_textea68f, 
        format_textea68fProps,
        setformat_textea68fProps,
        beneficiary_doc_upload_panelb6feb,
        setbeneficiary_doc_upload_panelb6feb, 
        beneficiary_doc_upload_panelb6febProps,
        setbeneficiary_doc_upload_panelb6febProps,
        format_mb_textbab22,
        setformat_mb_textbab22, 
        format_mb_textbab22Props,
        setformat_mb_textbab22Props,
        bt_back_working_and_documents5f44a,
        setbt_back_working_and_documents5f44a, 
        bt_back_working_and_documents5f44aProps,
        setbt_back_working_and_documents5f44aProps,
        bt_next_confirm_and_sign59038,
        setbt_next_confirm_and_sign59038, 
        bt_next_confirm_and_sign59038Props,
        setbt_next_confirm_and_sign59038Props,
        step_four_textcb4ee,
        setstep_four_textcb4ee, 
        step_four_textcb4eeProps,
        setstep_four_textcb4eeProps,
        work_hand_back_texte7135,
        setwork_hand_back_texte7135, 
        work_hand_back_texte7135Props,
        setwork_hand_back_texte7135Props,
        check_text1b681,
        setcheck_text1b681, 
        check_text1b681Props,
        setcheck_text1b681Props,
        amount_new_textcbd22,
        setamount_new_textcbd22, 
        amount_new_textcbd22Props,
        setamount_new_textcbd22Props,
        amount_header_text824ab,
        setamount_header_text824ab, 
        amount_header_text824abProps,
        setamount_header_text824abProps,
        amount_sub_text56a2d,
        setamount_sub_text56a2d, 
        amount_sub_text56a2dProps,
        setamount_sub_text56a2dProps,
        margin_textfa614,
        setmargin_textfa614, 
        margin_textfa614Props,
        setmargin_textfa614Props,
        margin_percentage2bca4,
        setmargin_percentage2bca4, 
        margin_percentage2bca4Props,
        setmargin_percentage2bca4Props,
        margin_amount_inre4cee,
        setmargin_amount_inre4cee, 
        margin_amount_inre4ceeProps,
        setmargin_amount_inre4ceeProps,
        divider669ed,
        setdivider669ed, 
        divider669edProps,
        setdivider669edProps,
        bg_commission_text28096,
        setbg_commission_text28096, 
        bg_commission_text28096Props,
        setbg_commission_text28096Props,
        bg_sub_text57e84,
        setbg_sub_text57e84, 
        bg_sub_text57e84Props,
        setbg_sub_text57e84Props,
        est_commission_inra6d1e,
        setest_commission_inra6d1e, 
        est_commission_inra6d1eProps,
        setest_commission_inra6d1eProps,
        sub_dividerc519f,
        setsub_dividerc519f, 
        sub_dividerc519fProps,
        setsub_dividerc519fProps,
        total_deposit_text09f95,
        settotal_deposit_text09f95, 
        total_deposit_text09f95Props,
        settotal_deposit_text09f95Props,
        example_textc44cf,
        setexample_textc44cf, 
        example_textc44cfProps,
        setexample_textc44cfProps,
        est_total_deposit_inr84a00,
        setest_total_deposit_inr84a00, 
        est_total_deposit_inr84a00Props,
        setest_total_deposit_inr84a00Props,
        confirmationb7194,
        setconfirmationb7194, 
        confirmationb7194Props,
        setconfirmationb7194Props,
        what_happens_text62bdf,
        setwhat_happens_text62bdf, 
        what_happens_text62bdfProps,
        setwhat_happens_text62bdfProps,
        what_happens_sub_header_text86b45,
        setwhat_happens_sub_header_text86b45, 
        what_happens_sub_header_text86b45Props,
        setwhat_happens_sub_header_text86b45Props,
        application_no_text55453,
        setapplication_no_text55453, 
        application_no_text55453Props,
        setapplication_no_text55453Props,
        application_no_sub_textb54c5,
        setapplication_no_sub_textb54c5, 
        application_no_sub_textb54c5Props,
        setapplication_no_sub_textb54c5Props,
        credit_text3f805,
        setcredit_text3f805, 
        credit_text3f805Props,
        setcredit_text3f805Props,
        credit_sub_text5f581,
        setcredit_sub_text5f581, 
        credit_sub_text5f581Props,
        setcredit_sub_text5f581Props,
        accoun_texte6669,
        setaccoun_texte6669, 
        accoun_texte6669Props,
        setaccoun_texte6669Props,
        account_sub_text81ca0,
        setaccount_sub_text81ca0, 
        account_sub_text81ca0Props,
        setaccount_sub_text81ca0Props,
        fd_open_text8af86,
        setfd_open_text8af86, 
        fd_open_text8af86Props,
        setfd_open_text8af86Props,
        fd_open_sub_textdb604,
        setfd_open_sub_textdb604, 
        fd_open_sub_textdb604Props,
        setfd_open_sub_textdb604Props,
        declaration_textc6334,
        setdeclaration_textc6334, 
        declaration_textc6334Props,
        setdeclaration_textc6334Props,
        on_screen_r_texte488d,
        seton_screen_r_texte488d, 
        on_screen_r_texte488dProps,
        seton_screen_r_texte488dProps,
        terms_accepted73d90,
        setterms_accepted73d90, 
        terms_accepted73d90Props,
        setterms_accepted73d90Props,
        confirm_new_text82050,
        setconfirm_new_text82050, 
        confirm_new_text82050Props,
        setconfirm_new_text82050Props,
        confirm_text84250,
        setconfirm_text84250, 
        confirm_text84250Props,
        setconfirm_text84250Props,
        agree_text224b0,
        setagree_text224b0, 
        agree_text224b0Props,
        setagree_text224b0Props,
        account_consentbe83f,
        setaccount_consentbe83f, 
        account_consentbe83fProps,
        setaccount_consentbe83fProps,
        agree_new_textb09fb,
        setagree_new_textb09fb, 
        agree_new_textb09fbProps,
        setagree_new_textb09fbProps,
        sign_txtd6bfd,
        setsign_txtd6bfd, 
        sign_txtd6bfdProps,
        setsign_txtd6bfdProps,
        signature5d7ae,
        setsignature5d7ae, 
        signature5d7aeProps,
        setsignature5d7aeProps,
        bt_back_confirm_and_sign8d26d,
        setbt_back_confirm_and_sign8d26d, 
        bt_back_confirm_and_sign8d26dProps,
        setbt_back_confirm_and_sign8d26dProps,
        bt_next_finish86151,
        setbt_next_finish86151, 
        bt_next_finish86151Props,
        setbt_next_finish86151Props,
        hand_back_staff_texta31f5,
        sethand_back_staff_texta31f5, 
        hand_back_staff_texta31f5Props,
        sethand_back_staff_texta31f5Props,
        step_five_five20a06,
        setstep_five_five20a06, 
        step_five_five20a06Props,
        setstep_five_five20a06Props,
        new_text20b05,
        setnew_text20b05, 
        new_text20b05Props,
        setnew_text20b05Props,
        age_condition_text4ba0d,
        setage_condition_text4ba0d, 
        age_condition_text4ba0dProps,
        setage_condition_text4ba0dProps,
        age_limit_texte13dd,
        setage_limit_texte13dd, 
        age_limit_texte13ddProps,
        setage_limit_texte13ddProps,
        dob_condition_textf5c3d,
        setdob_condition_textf5c3d, 
        dob_condition_textf5c3dProps,
        setdob_condition_textf5c3dProps,
        text30518,
        settext30518, 
        text30518Props,
        settext30518Props,
        app_pdf_text682da,
        setapp_pdf_text682da, 
        app_pdf_text682daProps,
        setapp_pdf_text682daProps,
        application_nocea3d,
        setapplication_nocea3d, 
        application_nocea3dProps,
        setapplication_nocea3dProps,
        sms_email_textb0195,
        setsms_email_textb0195, 
        sms_email_textb0195Props,
        setsms_email_textb0195Props,
        ////// screen states 
          bgcreatecusapp_v1,
          setbgcreatecusapp_v1,
          bgcreatecusapp_v1Props,
          setbgcreatecusapp_v1Props,
          bgcustomerform_v1,
          setbgcustomerform_v1,
          bgcustomerform_v1Props,
          setbgcustomerform_v1Props,
          agealert_v1,
          setagealert_v1,
          agealert_v1Props,
          setagealert_v1Props,
          bghandbackscreen_v1,
          setbghandbackscreen_v1,
          bghandbackscreen_v1Props,
          setbghandbackscreen_v1Props,
        //////////

        ///////// dfd
        dfd_guaranteetypedfd_v1Props,
        setdfd_guaranteetypedfd_v1Props,
        dfd_countrydfd_v1Props,
        setdfd_countrydfd_v1Props,
        dfd_currencydfd_v1Props,
        setdfd_currencydfd_v1Props,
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