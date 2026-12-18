'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';

const CustomWidgetagealert_customwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {overall_groupaf7ea:overall_group, setoverall_groupaf7ea:setoverall_group}= useContext(TotalContext) as TotalContextProps;
  const {overall_groupaf7eaProps:overall_groupProps, setoverall_groupaf7eaProps:setoverall_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8:overall_bgi_tab_group, setoverall_bgi_tab_group3c8b8:setoverall_bgi_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8Props:overall_bgi_tab_groupProps, setoverall_bgi_tab_group3c8b8Props:setoverall_bgi_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {your_details_tab_header7a800:your_details_tab_header, setyour_details_tab_header7a800:setyour_details_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {your_details_tab_header7a800Props:your_details_tab_headerProps, setyour_details_tab_header7a800Props:setyour_details_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1c:your_details_overall_tab_group, setyour_details_overall_tab_group68f1c:setyour_details_overall_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1cProps:your_details_overall_tab_groupProps, setyour_details_overall_tab_group68f1cProps:setyour_details_overall_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132b:your_details_group, setyour_details_group3132b:setyour_details_group}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132bProps:your_details_groupProps, setyour_details_group3132bProps:setyour_details_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {about_header_texta6124:about_header_text, setabout_header_texta6124:setabout_header_text}= useContext(TotalContext) as TotalContextProps;
  const {agealert_customwidgeta07c1:agealert_customwidget, setagealert_customwidgeta07c1:setagealert_customwidget}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_header_text16fcf:details_sub_header_text, setdetails_sub_header_text16fcf:setdetails_sub_header_text}= useContext(TotalContext) as TotalContextProps;
  const {full_name64e7a:full_name, setfull_name64e7a:setfull_name}= useContext(TotalContext) as TotalContextProps;
  const {new_texte614b:new_text, setnew_texte614b:setnew_text}= useContext(TotalContext) as TotalContextProps;
  const {date_of_birth6b515:date_of_birth, setdate_of_birth6b515:setdate_of_birth}= useContext(TotalContext) as TotalContextProps;
  const {pan_enc3d3ba:pan_enc, setpan_enc3d3ba:setpan_enc}= useContext(TotalContext) as TotalContextProps;
  const {apply_text99cc3:apply_text, setapply_text99cc3:setapply_text}= useContext(TotalContext) as TotalContextProps;
  const {mobile_noc9968:mobile_no, setmobile_noc9968:setmobile_no}= useContext(TotalContext) as TotalContextProps;
  const {email602f0:email, setemail602f0:setemail}= useContext(TotalContext) as TotalContextProps;
  const {sms_update_text52771:sms_update_text, setsms_update_text52771:setsms_update_text}= useContext(TotalContext) as TotalContextProps;
  const {email_update_textbac73:email_update_text, setemail_update_textbac73:setemail_update_text}= useContext(TotalContext) as TotalContextProps;
  const {address_dtl8a389:address_dtl, setaddress_dtl8a389:setaddress_dtl}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51f:about_the_guarentee_group, setabout_the_guarentee_groupea51f:setabout_the_guarentee_group}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51fProps:about_the_guarentee_groupProps, setabout_the_guarentee_groupea51fProps:setabout_the_guarentee_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efb:guarantee_group, setguarantee_group70efb:setguarantee_group}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efbProps:guarantee_groupProps, setguarantee_group70efbProps:setguarantee_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_tab_headerceedd:who_its_for_tab_header, setwho_its_for_tab_headerceedd:setwho_its_for_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_tab_headerceeddProps:who_its_for_tab_headerProps, setwho_its_for_tab_headerceeddProps:setwho_its_for_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daff:who_its_for_overall_tab_group, setwho_its_for_overall_tab_group7daff:setwho_its_for_overall_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daffProps:who_its_for_overall_tab_groupProps, setwho_its_for_overall_tab_group7daffProps:setwho_its_for_overall_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8:beneficiary_group, setbeneficiary_group26db8:setbeneficiary_group}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8Props:beneficiary_groupProps, setbeneficiary_group26db8Props:setbeneficiary_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2ee:bank_group, setbank_groupcb2ee:setbank_group}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2eeProps:bank_groupProps, setbank_groupcb2eeProps:setbank_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {dates_and_security_tab_headerb3023:dates_and_security_tab_header, setdates_and_security_tab_headerb3023:setdates_and_security_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {dates_and_security_tab_headerb3023Props:dates_and_security_tab_headerProps, setdates_and_security_tab_headerb3023Props:setdates_and_security_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {dates_sec_overall_tab_group7305b:dates_sec_overall_tab_group, setdates_sec_overall_tab_group7305b:setdates_sec_overall_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {dates_sec_overall_tab_group7305bProps:dates_sec_overall_tab_groupProps, setdates_sec_overall_tab_group7305bProps:setdates_sec_overall_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {how_long_group6cc74:how_long_group, sethow_long_group6cc74:sethow_long_group}= useContext(TotalContext) as TotalContextProps;
  const {how_long_group6cc74Props:how_long_groupProps, sethow_long_group6cc74Props:sethow_long_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {security_sub_group82dde:security_sub_group, setsecurity_sub_group82dde:setsecurity_sub_group}= useContext(TotalContext) as TotalContextProps;
  const {security_sub_group82ddeProps:security_sub_groupProps, setsecurity_sub_group82ddeProps:setsecurity_sub_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {security_groupaa8f9:security_group, setsecurity_groupaa8f9:setsecurity_group}= useContext(TotalContext) as TotalContextProps;
  const {security_groupaa8f9Props:security_groupProps, setsecurity_groupaa8f9Props:setsecurity_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {deposit_group473e9:deposit_group, setdeposit_group473e9:setdeposit_group}= useContext(TotalContext) as TotalContextProps;
  const {deposit_group473e9Props:deposit_groupProps, setdeposit_group473e9Props:setdeposit_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {fd_group66329:fd_group, setfd_group66329:setfd_group}= useContext(TotalContext) as TotalContextProps;
  const {fd_group66329Props:fd_groupProps, setfd_group66329Props:setfd_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {working_and_document_tab_header513ba:working_and_document_tab_header, setworking_and_document_tab_header513ba:setworking_and_document_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {working_and_document_tab_header513baProps:working_and_document_tab_headerProps, setworking_and_document_tab_header513baProps:setworking_and_document_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {working_doc_overall_tab_groupaf67c:working_doc_overall_tab_group, setworking_doc_overall_tab_groupaf67c:setworking_doc_overall_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {working_doc_overall_tab_groupaf67cProps:working_doc_overall_tab_groupProps, setworking_doc_overall_tab_groupaf67cProps:setworking_doc_overall_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_docx_group5c825:guarantee_docx_group, setguarantee_docx_group5c825:setguarantee_docx_group}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_docx_group5c825Props:guarantee_docx_groupProps, setguarantee_docx_group5c825Props:setguarantee_docx_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {wordingd670b:wording, setwordingd670b:setwording}= useContext(TotalContext) as TotalContextProps;
  const {wordingd670bProps:wordingProps, setwordingd670bProps:setwordingProps}= useContext(TotalContext) as TotalContextProps;
  const {proof_group3fc79:proof_group, setproof_group3fc79:setproof_group}= useContext(TotalContext) as TotalContextProps;
  const {proof_group3fc79Props:proof_groupProps, setproof_group3fc79Props:setproof_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4:original_group, setoriginal_group2e3d4:setoriginal_group}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4Props:original_groupProps, setoriginal_group2e3d4Props:setoriginal_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_doc_group5b8e7:guarantee_doc_group, setguarantee_doc_group5b8e7:setguarantee_doc_group}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_doc_group5b8e7Props:guarantee_doc_groupProps, setguarantee_doc_group5b8e7Props:setguarantee_doc_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {confirm_and_signs_tab_headere9b32:confirm_and_signs_tab_header, setconfirm_and_signs_tab_headere9b32:setconfirm_and_signs_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {confirm_and_signs_tab_headere9b32Props:confirm_and_signs_tab_headerProps, setconfirm_and_signs_tab_headere9b32Props:setconfirm_and_signs_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {confirm_signs_overall_tab_groupf822f:confirm_signs_overall_tab_group, setconfirm_signs_overall_tab_groupf822f:setconfirm_signs_overall_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {confirm_signs_overall_tab_groupf822fProps:confirm_signs_overall_tab_groupProps, setconfirm_signs_overall_tab_groupf822fProps:setconfirm_signs_overall_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {amount_groupcccc6:amount_group, setamount_groupcccc6:setamount_group}= useContext(TotalContext) as TotalContextProps;
  const {amount_groupcccc6Props:amount_groupProps, setamount_groupcccc6Props:setamount_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {further_group17691:further_group, setfurther_group17691:setfurther_group}= useContext(TotalContext) as TotalContextProps;
  const {further_group17691Props:further_groupProps, setfurther_group17691Props:setfurther_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {application_no_groupe3457:application_no_group, setapplication_no_groupe3457:setapplication_no_group}= useContext(TotalContext) as TotalContextProps;
  const {application_no_groupe3457Props:application_no_groupProps, setapplication_no_groupe3457Props:setapplication_no_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {credit_group7e103:credit_group, setcredit_group7e103:setcredit_group}= useContext(TotalContext) as TotalContextProps;
  const {credit_group7e103Props:credit_groupProps, setcredit_group7e103Props:setcredit_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {account_group104ca:account_group, setaccount_group104ca:setaccount_group}= useContext(TotalContext) as TotalContextProps;
  const {account_group104caProps:account_groupProps, setaccount_group104caProps:setaccount_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {fd_open_groupb1133:fd_open_group, setfd_open_groupb1133:setfd_open_group}= useContext(TotalContext) as TotalContextProps;
  const {fd_open_groupb1133Props:fd_open_groupProps, setfd_open_groupb1133Props:setfd_open_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {declaration_group74c14:declaration_group, setdeclaration_group74c14:setdeclaration_group}= useContext(TotalContext) as TotalContextProps;
  const {declaration_group74c14Props:declaration_groupProps, setdeclaration_group74c14Props:setdeclaration_groupProps}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `17 / 19`,gridRow: `1 / 11`, gap:``, height: `100%`, overflow: 'auto'}} >
      <div className='text-center text-2xl font-bold text-gray-900'>
          No custom fileName Found
      </div>
        
    </div>
  )
}

export default CustomWidgetagealert_customwidget ;
