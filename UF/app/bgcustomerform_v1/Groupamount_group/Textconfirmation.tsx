'use client'


import React, { useContext,useEffect } from 'react';
import { Text } from '@/components/Text';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import i18n from '@/app/components/i18n';

const Textconfirmation = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {overall_groupaf7ea, setoverall_groupaf7ea}= useContext(TotalContext) as TotalContextProps;
  const {overall_groupaf7eaProps, setoverall_groupaf7eaProps}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8, setoverall_bgi_tab_group3c8b8}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8Props, setoverall_bgi_tab_group3c8b8Props}= useContext(TotalContext) as TotalContextProps;
  const {your_details_tab_header7a800, setyour_details_tab_header7a800}= useContext(TotalContext) as TotalContextProps;
  const {your_details_tab_header7a800Props, setyour_details_tab_header7a800Props}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1c, setyour_details_overall_tab_group68f1c}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1cProps, setyour_details_overall_tab_group68f1cProps}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132b, setyour_details_group3132b}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132bProps, setyour_details_group3132bProps}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51f, setabout_the_guarentee_groupea51f}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51fProps, setabout_the_guarentee_groupea51fProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efb, setguarantee_group70efb}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efbProps, setguarantee_group70efbProps}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_tab_headerceedd, setwho_its_for_tab_headerceedd}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_tab_headerceeddProps, setwho_its_for_tab_headerceeddProps}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daff, setwho_its_for_overall_tab_group7daff}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daffProps, setwho_its_for_overall_tab_group7daffProps}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8, setbeneficiary_group26db8}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8Props, setbeneficiary_group26db8Props}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2ee, setbank_groupcb2ee}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2eeProps, setbank_groupcb2eeProps}= useContext(TotalContext) as TotalContextProps;
  const {dates_and_security_tab_headerb3023, setdates_and_security_tab_headerb3023}= useContext(TotalContext) as TotalContextProps;
  const {dates_and_security_tab_headerb3023Props, setdates_and_security_tab_headerb3023Props}= useContext(TotalContext) as TotalContextProps;
  const {dates_sec_overall_tab_group7305b, setdates_sec_overall_tab_group7305b}= useContext(TotalContext) as TotalContextProps;
  const {dates_sec_overall_tab_group7305bProps, setdates_sec_overall_tab_group7305bProps}= useContext(TotalContext) as TotalContextProps;
  const {how_long_group6cc74, sethow_long_group6cc74}= useContext(TotalContext) as TotalContextProps;
  const {how_long_group6cc74Props, sethow_long_group6cc74Props}= useContext(TotalContext) as TotalContextProps;
  const {security_sub_group82dde, setsecurity_sub_group82dde}= useContext(TotalContext) as TotalContextProps;
  const {security_sub_group82ddeProps, setsecurity_sub_group82ddeProps}= useContext(TotalContext) as TotalContextProps;
  const {security_groupaa8f9, setsecurity_groupaa8f9}= useContext(TotalContext) as TotalContextProps;
  const {security_groupaa8f9Props, setsecurity_groupaa8f9Props}= useContext(TotalContext) as TotalContextProps;
  const {deposit_group473e9, setdeposit_group473e9}= useContext(TotalContext) as TotalContextProps;
  const {deposit_group473e9Props, setdeposit_group473e9Props}= useContext(TotalContext) as TotalContextProps;
  const {fd_group66329, setfd_group66329}= useContext(TotalContext) as TotalContextProps;
  const {fd_group66329Props, setfd_group66329Props}= useContext(TotalContext) as TotalContextProps;
  const {working_and_document_tab_header513ba, setworking_and_document_tab_header513ba}= useContext(TotalContext) as TotalContextProps;
  const {working_and_document_tab_header513baProps, setworking_and_document_tab_header513baProps}= useContext(TotalContext) as TotalContextProps;
  const {working_doc_overall_tab_groupaf67c, setworking_doc_overall_tab_groupaf67c}= useContext(TotalContext) as TotalContextProps;
  const {working_doc_overall_tab_groupaf67cProps, setworking_doc_overall_tab_groupaf67cProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_docx_group5c825, setguarantee_docx_group5c825}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_docx_group5c825Props, setguarantee_docx_group5c825Props}= useContext(TotalContext) as TotalContextProps;
  const {wordingd670b, setwordingd670b}= useContext(TotalContext) as TotalContextProps;
  const {wordingd670bProps, setwordingd670bProps}= useContext(TotalContext) as TotalContextProps;
  const {proof_group3fc79, setproof_group3fc79}= useContext(TotalContext) as TotalContextProps;
  const {proof_group3fc79Props, setproof_group3fc79Props}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4, setoriginal_group2e3d4}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4Props, setoriginal_group2e3d4Props}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_doc_group5b8e7, setguarantee_doc_group5b8e7}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_doc_group5b8e7Props, setguarantee_doc_group5b8e7Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_and_signs_tab_headere9b32, setconfirm_and_signs_tab_headere9b32}= useContext(TotalContext) as TotalContextProps;
  const {confirm_and_signs_tab_headere9b32Props, setconfirm_and_signs_tab_headere9b32Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_signs_overall_tab_groupf822f, setconfirm_signs_overall_tab_groupf822f}= useContext(TotalContext) as TotalContextProps;
  const {confirm_signs_overall_tab_groupf822fProps, setconfirm_signs_overall_tab_groupf822fProps}= useContext(TotalContext) as TotalContextProps;
  const {amount_groupcccc6, setamount_groupcccc6}= useContext(TotalContext) as TotalContextProps;
  const {amount_groupcccc6Props, setamount_groupcccc6Props}= useContext(TotalContext) as TotalContextProps;
  const {amount_new_textcbd22, setamount_new_textcbd22}= useContext(TotalContext) as TotalContextProps;
  const {amount_header_text824ab, setamount_header_text824ab}= useContext(TotalContext) as TotalContextProps;
  const {amount_sub_text56a2d, setamount_sub_text56a2d}= useContext(TotalContext) as TotalContextProps;
  const {margin_textfa614, setmargin_textfa614}= useContext(TotalContext) as TotalContextProps;
  const {margin_percentage2bca4, setmargin_percentage2bca4}= useContext(TotalContext) as TotalContextProps;
  const {margin_amount_inre4cee, setmargin_amount_inre4cee}= useContext(TotalContext) as TotalContextProps;
  const {divider669ed, setdivider669ed}= useContext(TotalContext) as TotalContextProps;
  const {bg_commission_text28096, setbg_commission_text28096}= useContext(TotalContext) as TotalContextProps;
  const {bg_sub_text57e84, setbg_sub_text57e84}= useContext(TotalContext) as TotalContextProps;
  const {est_commission_inra6d1e, setest_commission_inra6d1e}= useContext(TotalContext) as TotalContextProps;
  const {sub_dividerc519f, setsub_dividerc519f}= useContext(TotalContext) as TotalContextProps;
  const {total_deposit_text09f95, settotal_deposit_text09f95}= useContext(TotalContext) as TotalContextProps;
  const {example_textc44cf, setexample_textc44cf}= useContext(TotalContext) as TotalContextProps;
  const {est_total_deposit_inr84a00, setest_total_deposit_inr84a00}= useContext(TotalContext) as TotalContextProps;
  const {confirmationb7194, setconfirmationb7194}= useContext(TotalContext) as TotalContextProps;
  const {further_group17691, setfurther_group17691}= useContext(TotalContext) as TotalContextProps;
  const {further_group17691Props, setfurther_group17691Props}= useContext(TotalContext) as TotalContextProps;
  const {application_no_groupe3457, setapplication_no_groupe3457}= useContext(TotalContext) as TotalContextProps;
  const {application_no_groupe3457Props, setapplication_no_groupe3457Props}= useContext(TotalContext) as TotalContextProps;
  const {credit_group7e103, setcredit_group7e103}= useContext(TotalContext) as TotalContextProps;
  const {credit_group7e103Props, setcredit_group7e103Props}= useContext(TotalContext) as TotalContextProps;
  const {account_group104ca, setaccount_group104ca}= useContext(TotalContext) as TotalContextProps;
  const {account_group104caProps, setaccount_group104caProps}= useContext(TotalContext) as TotalContextProps;
  const {fd_open_groupb1133, setfd_open_groupb1133}= useContext(TotalContext) as TotalContextProps;
  const {fd_open_groupb1133Props, setfd_open_groupb1133Props}= useContext(TotalContext) as TotalContextProps;
  const {declaration_group74c14, setdeclaration_group74c14}= useContext(TotalContext) as TotalContextProps;
  const {declaration_group74c14Props, setdeclaration_group74c14Props}= useContext(TotalContext) as TotalContextProps;
  const {confirmationb7194Props, setconfirmationb7194Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[confirmationb7194?.refresh])

  if (confirmationb7194?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 25`,gridRow: `56 / 61`, gap:``, height: `100%`}} >
<Text
  contentAlign={"left"}
  className=""
  variant="subheader-1"
  color="primary"
>
      {keyset("The exact amount is confirmed in the SMS and email asking you to deposit. The commission is taken from your account when the guarantee is issued.")}
</Text>
  </div>
  )
}

export default Textconfirmation
