

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import i18n from '@/app/components/i18n';
import { useGlobal } from '@/context/GlobalContext'
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation'
import { DatePicker } from '@/components/DatePicker';
import { Text } from '@/components/Text';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import { getFilterProps, getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import getErrorMessage from '@/app/utils/errorMessage';
import * as v from 'valibot';


const DatePickercontract_date = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const [isRequiredData,setIsRequiredData]=useState<boolean>(false)
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
 
  const keyset:any=i18n.keyset("language");
  const toast:any=useInfoMsg();
  const routes = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  //showComponentAsPopup || showArtifactAsModal
    
  /////////////
   //another screen
  const {overall_groupaf7ea, setoverall_groupaf7ea}= useContext(TotalContext) as TotalContextProps  
  const {overall_groupaf7eaProps, setoverall_groupaf7eaProps}= useContext(TotalContext) as TotalContextProps  
  const {overall_bgi_tab_group3c8b8, setoverall_bgi_tab_group3c8b8}= useContext(TotalContext) as TotalContextProps  
  const {overall_bgi_tab_group3c8b8Props, setoverall_bgi_tab_group3c8b8Props}= useContext(TotalContext) as TotalContextProps  
  const {your_details_tab_header7a800, setyour_details_tab_header7a800}= useContext(TotalContext) as TotalContextProps  
  const {your_details_tab_header7a800Props, setyour_details_tab_header7a800Props}= useContext(TotalContext) as TotalContextProps  
  const {your_details_overall_tab_group68f1c, setyour_details_overall_tab_group68f1c}= useContext(TotalContext) as TotalContextProps  
  const {your_details_overall_tab_group68f1cProps, setyour_details_overall_tab_group68f1cProps}= useContext(TotalContext) as TotalContextProps  
  const {your_details_group3132b, setyour_details_group3132b}= useContext(TotalContext) as TotalContextProps  
  const {your_details_group3132bProps, setyour_details_group3132bProps}= useContext(TotalContext) as TotalContextProps  
  const {about_the_guarentee_groupea51f, setabout_the_guarentee_groupea51f}= useContext(TotalContext) as TotalContextProps  
  const {about_the_guarentee_groupea51fProps, setabout_the_guarentee_groupea51fProps}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_group70efb, setguarantee_group70efb}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_group70efbProps, setguarantee_group70efbProps}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_text9372e, setguarantee_text9372e}= useContext(TotalContext) as TotalContextProps  
  const {for_what_text20afe, setfor_what_text20afe}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_new_text797c9, setguarantee_new_text797c9}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_type9a8ee, setguarantee_type9a8ee}= useContext(TotalContext) as TotalContextProps  
  const {currency08044, setcurrency08044}= useContext(TotalContext) as TotalContextProps  
  const {bg_amount5257e, setbg_amount5257e}= useContext(TotalContext) as TotalContextProps  
  const {purpose9925b, setpurpose9925b}= useContext(TotalContext) as TotalContextProps  
  const {contract_no4120b, setcontract_no4120b}= useContext(TotalContext) as TotalContextProps  
  const {contract_date59c07, setcontract_date59c07}= useContext(TotalContext) as TotalContextProps  
  const {who_its_for_tab_headerceedd, setwho_its_for_tab_headerceedd}= useContext(TotalContext) as TotalContextProps  
  const {who_its_for_tab_headerceeddProps, setwho_its_for_tab_headerceeddProps}= useContext(TotalContext) as TotalContextProps  
  const {who_its_for_overall_tab_group7daff, setwho_its_for_overall_tab_group7daff}= useContext(TotalContext) as TotalContextProps  
  const {who_its_for_overall_tab_group7daffProps, setwho_its_for_overall_tab_group7daffProps}= useContext(TotalContext) as TotalContextProps  
  const {beneficiary_group26db8, setbeneficiary_group26db8}= useContext(TotalContext) as TotalContextProps  
  const {beneficiary_group26db8Props, setbeneficiary_group26db8Props}= useContext(TotalContext) as TotalContextProps  
  const {bank_groupcb2ee, setbank_groupcb2ee}= useContext(TotalContext) as TotalContextProps  
  const {bank_groupcb2eeProps, setbank_groupcb2eeProps}= useContext(TotalContext) as TotalContextProps  
  const {dates_and_security_tab_headerb3023, setdates_and_security_tab_headerb3023}= useContext(TotalContext) as TotalContextProps  
  const {dates_and_security_tab_headerb3023Props, setdates_and_security_tab_headerb3023Props}= useContext(TotalContext) as TotalContextProps  
  const {dates_sec_overall_tab_group7305b, setdates_sec_overall_tab_group7305b}= useContext(TotalContext) as TotalContextProps  
  const {dates_sec_overall_tab_group7305bProps, setdates_sec_overall_tab_group7305bProps}= useContext(TotalContext) as TotalContextProps  
  const {how_long_group6cc74, sethow_long_group6cc74}= useContext(TotalContext) as TotalContextProps  
  const {how_long_group6cc74Props, sethow_long_group6cc74Props}= useContext(TotalContext) as TotalContextProps  
  const {security_sub_group82dde, setsecurity_sub_group82dde}= useContext(TotalContext) as TotalContextProps  
  const {security_sub_group82ddeProps, setsecurity_sub_group82ddeProps}= useContext(TotalContext) as TotalContextProps  
  const {security_groupaa8f9, setsecurity_groupaa8f9}= useContext(TotalContext) as TotalContextProps  
  const {security_groupaa8f9Props, setsecurity_groupaa8f9Props}= useContext(TotalContext) as TotalContextProps  
  const {deposit_group473e9, setdeposit_group473e9}= useContext(TotalContext) as TotalContextProps  
  const {deposit_group473e9Props, setdeposit_group473e9Props}= useContext(TotalContext) as TotalContextProps  
  const {fd_group66329, setfd_group66329}= useContext(TotalContext) as TotalContextProps  
  const {fd_group66329Props, setfd_group66329Props}= useContext(TotalContext) as TotalContextProps  
  const {working_and_document_tab_header513ba, setworking_and_document_tab_header513ba}= useContext(TotalContext) as TotalContextProps  
  const {working_and_document_tab_header513baProps, setworking_and_document_tab_header513baProps}= useContext(TotalContext) as TotalContextProps  
  const {working_doc_overall_tab_groupaf67c, setworking_doc_overall_tab_groupaf67c}= useContext(TotalContext) as TotalContextProps  
  const {working_doc_overall_tab_groupaf67cProps, setworking_doc_overall_tab_groupaf67cProps}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_docx_group5c825, setguarantee_docx_group5c825}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_docx_group5c825Props, setguarantee_docx_group5c825Props}= useContext(TotalContext) as TotalContextProps  
  const {wordingd670b, setwordingd670b}= useContext(TotalContext) as TotalContextProps  
  const {wordingd670bProps, setwordingd670bProps}= useContext(TotalContext) as TotalContextProps  
  const {proof_group3fc79, setproof_group3fc79}= useContext(TotalContext) as TotalContextProps  
  const {proof_group3fc79Props, setproof_group3fc79Props}= useContext(TotalContext) as TotalContextProps  
  const {original_group2e3d4, setoriginal_group2e3d4}= useContext(TotalContext) as TotalContextProps  
  const {original_group2e3d4Props, setoriginal_group2e3d4Props}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_doc_group5b8e7, setguarantee_doc_group5b8e7}= useContext(TotalContext) as TotalContextProps  
  const {guarantee_doc_group5b8e7Props, setguarantee_doc_group5b8e7Props}= useContext(TotalContext) as TotalContextProps  
  const {confirm_and_signs_tab_headere9b32, setconfirm_and_signs_tab_headere9b32}= useContext(TotalContext) as TotalContextProps  
  const {confirm_and_signs_tab_headere9b32Props, setconfirm_and_signs_tab_headere9b32Props}= useContext(TotalContext) as TotalContextProps  
  const {confirm_signs_overall_tab_groupf822f, setconfirm_signs_overall_tab_groupf822f}= useContext(TotalContext) as TotalContextProps  
  const {confirm_signs_overall_tab_groupf822fProps, setconfirm_signs_overall_tab_groupf822fProps}= useContext(TotalContext) as TotalContextProps  
  const {amount_groupcccc6, setamount_groupcccc6}= useContext(TotalContext) as TotalContextProps  
  const {amount_groupcccc6Props, setamount_groupcccc6Props}= useContext(TotalContext) as TotalContextProps  
  const {further_group17691, setfurther_group17691}= useContext(TotalContext) as TotalContextProps  
  const {further_group17691Props, setfurther_group17691Props}= useContext(TotalContext) as TotalContextProps  
  const {application_no_groupe3457, setapplication_no_groupe3457}= useContext(TotalContext) as TotalContextProps  
  const {application_no_groupe3457Props, setapplication_no_groupe3457Props}= useContext(TotalContext) as TotalContextProps  
  const {credit_group7e103, setcredit_group7e103}= useContext(TotalContext) as TotalContextProps  
  const {credit_group7e103Props, setcredit_group7e103Props}= useContext(TotalContext) as TotalContextProps  
  const {account_group104ca, setaccount_group104ca}= useContext(TotalContext) as TotalContextProps  
  const {account_group104caProps, setaccount_group104caProps}= useContext(TotalContext) as TotalContextProps  
  const {fd_open_groupb1133, setfd_open_groupb1133}= useContext(TotalContext) as TotalContextProps  
  const {fd_open_groupb1133Props, setfd_open_groupb1133Props}= useContext(TotalContext) as TotalContextProps  
  const {declaration_group74c14, setdeclaration_group74c14}= useContext(TotalContext) as TotalContextProps  
  const {declaration_group74c14Props, setdeclaration_group74c14Props}= useContext(TotalContext) as TotalContextProps  
  //////////////


  // Validation
  const [error, setError] = useState<string>('');
  let schemaArray :any =[];


const handleUpdate = async(date: any) => {
  try{
  //setIsProcessing(true);
  setError('')
  setValidate((pre:any)=>({...pre,bgCustomerForm_v1:{...pre?.bgCustomerForm_v1,contract_date:undefined}}));
  if (!date) {
    setguarantee_group70efb((prev: any) => ({ ...prev, contract_date: null }));
    return;
  }
  const now = new Date();
  const [year, month, day] = date.split('-').map(Number);
  const combined = new Date(Date.UTC(year, month - 1, day, now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), now.getUTCMilliseconds()));
  const isoDate = combined.toISOString();
  setguarantee_group70efb((prev: any) => ({ ...prev, contract_date: isoDate }))
  }catch (err: any) {
    //setIsProcessing(false);
    if(typeof err == 'string')
      toast(getErrorMessage(err), 'danger');
    else
      toast(getErrorMessage(err), 'danger');
  }finally{
    //setIsProcessing(false);
  }
}



const handleBlur=async () => {
    //validation
    let code:any;
    const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "123dfdf939f54742490fa642c7b70efb",
        "23b8d195225bfa164e84600225f59c07"
      );
    code=orchestrationData?.data?.code
    if (code != '') {
    let codeStates: any = {};
    codeStates['overall_group'] = overall_groupaf7ea,
    codeStates['setoverall_group'] = setoverall_groupaf7ea,
    codeStates['overall_groupaf7ea'] = overall_groupaf7eaProps,
    codeStates['setoverall_groupaf7ea'] = setoverall_groupaf7eaProps,
    codeStates['overall_bgi_tab_group'] = overall_bgi_tab_group3c8b8,
    codeStates['setoverall_bgi_tab_group'] = setoverall_bgi_tab_group3c8b8,
    codeStates['overall_bgi_tab_group3c8b8'] = overall_bgi_tab_group3c8b8Props,
    codeStates['setoverall_bgi_tab_group3c8b8'] = setoverall_bgi_tab_group3c8b8Props,
    codeStates['your_details_tab_header'] = your_details_tab_header7a800,
    codeStates['setyour_details_tab_header'] = setyour_details_tab_header7a800,
    codeStates['your_details_tab_header7a800'] = your_details_tab_header7a800Props,
    codeStates['setyour_details_tab_header7a800'] = setyour_details_tab_header7a800Props,
    codeStates['your_details_overall_tab_group'] = your_details_overall_tab_group68f1c,
    codeStates['setyour_details_overall_tab_group'] = setyour_details_overall_tab_group68f1c,
    codeStates['your_details_overall_tab_group68f1c'] = your_details_overall_tab_group68f1cProps,
    codeStates['setyour_details_overall_tab_group68f1c'] = setyour_details_overall_tab_group68f1cProps,
    codeStates['your_details_group'] = your_details_group3132b,
    codeStates['setyour_details_group'] = setyour_details_group3132b,
    codeStates['your_details_group3132b'] = your_details_group3132bProps,
    codeStates['setyour_details_group3132b'] = setyour_details_group3132bProps,
    codeStates['about_the_guarentee_group'] = about_the_guarentee_groupea51f,
    codeStates['setabout_the_guarentee_group'] = setabout_the_guarentee_groupea51f,
    codeStates['about_the_guarentee_groupea51f'] = about_the_guarentee_groupea51fProps,
    codeStates['setabout_the_guarentee_groupea51f'] = setabout_the_guarentee_groupea51fProps,
    codeStates['guarantee_group'] = guarantee_group70efb,
    codeStates['setguarantee_group'] = setguarantee_group70efb,
    codeStates['guarantee_group70efb'] = guarantee_group70efbProps,
    codeStates['setguarantee_group70efb'] = setguarantee_group70efbProps,
    codeStates['guarantee_text'] = guarantee_text9372e,
    codeStates['setguarantee_text'] = setguarantee_text9372e,
    codeStates['for_what_text'] = for_what_text20afe,
    codeStates['setfor_what_text'] = setfor_what_text20afe,
    codeStates['guarantee_new_text'] = guarantee_new_text797c9,
    codeStates['setguarantee_new_text'] = setguarantee_new_text797c9,
    codeStates['guarantee_type'] = guarantee_type9a8ee,
    codeStates['setguarantee_type'] = setguarantee_type9a8ee,
    codeStates['currency'] = currency08044,
    codeStates['setcurrency'] = setcurrency08044,
    codeStates['bg_amount'] = bg_amount5257e,
    codeStates['setbg_amount'] = setbg_amount5257e,
    codeStates['purpose'] = purpose9925b,
    codeStates['setpurpose'] = setpurpose9925b,
    codeStates['contract_no'] = contract_no4120b,
    codeStates['setcontract_no'] = setcontract_no4120b,
    codeStates['contract_date'] = contract_date59c07,
    codeStates['setcontract_date'] = setcontract_date59c07,
    codeStates['who_its_for_tab_header'] = who_its_for_tab_headerceedd,
    codeStates['setwho_its_for_tab_header'] = setwho_its_for_tab_headerceedd,
    codeStates['who_its_for_tab_headerceedd'] = who_its_for_tab_headerceeddProps,
    codeStates['setwho_its_for_tab_headerceedd'] = setwho_its_for_tab_headerceeddProps,
    codeStates['who_its_for_overall_tab_group'] = who_its_for_overall_tab_group7daff,
    codeStates['setwho_its_for_overall_tab_group'] = setwho_its_for_overall_tab_group7daff,
    codeStates['who_its_for_overall_tab_group7daff'] = who_its_for_overall_tab_group7daffProps,
    codeStates['setwho_its_for_overall_tab_group7daff'] = setwho_its_for_overall_tab_group7daffProps,
    codeStates['beneficiary_group'] = beneficiary_group26db8,
    codeStates['setbeneficiary_group'] = setbeneficiary_group26db8,
    codeStates['beneficiary_group26db8'] = beneficiary_group26db8Props,
    codeStates['setbeneficiary_group26db8'] = setbeneficiary_group26db8Props,
    codeStates['bank_group'] = bank_groupcb2ee,
    codeStates['setbank_group'] = setbank_groupcb2ee,
    codeStates['bank_groupcb2ee'] = bank_groupcb2eeProps,
    codeStates['setbank_groupcb2ee'] = setbank_groupcb2eeProps,
    codeStates['dates_and_security_tab_header'] = dates_and_security_tab_headerb3023,
    codeStates['setdates_and_security_tab_header'] = setdates_and_security_tab_headerb3023,
    codeStates['dates_and_security_tab_headerb3023'] = dates_and_security_tab_headerb3023Props,
    codeStates['setdates_and_security_tab_headerb3023'] = setdates_and_security_tab_headerb3023Props,
    codeStates['dates_sec_overall_tab_group'] = dates_sec_overall_tab_group7305b,
    codeStates['setdates_sec_overall_tab_group'] = setdates_sec_overall_tab_group7305b,
    codeStates['dates_sec_overall_tab_group7305b'] = dates_sec_overall_tab_group7305bProps,
    codeStates['setdates_sec_overall_tab_group7305b'] = setdates_sec_overall_tab_group7305bProps,
    codeStates['how_long_group'] = how_long_group6cc74,
    codeStates['sethow_long_group'] = sethow_long_group6cc74,
    codeStates['how_long_group6cc74'] = how_long_group6cc74Props,
    codeStates['sethow_long_group6cc74'] = sethow_long_group6cc74Props,
    codeStates['security_sub_group'] = security_sub_group82dde,
    codeStates['setsecurity_sub_group'] = setsecurity_sub_group82dde,
    codeStates['security_sub_group82dde'] = security_sub_group82ddeProps,
    codeStates['setsecurity_sub_group82dde'] = setsecurity_sub_group82ddeProps,
    codeStates['security_group'] = security_groupaa8f9,
    codeStates['setsecurity_group'] = setsecurity_groupaa8f9,
    codeStates['security_groupaa8f9'] = security_groupaa8f9Props,
    codeStates['setsecurity_groupaa8f9'] = setsecurity_groupaa8f9Props,
    codeStates['deposit_group'] = deposit_group473e9,
    codeStates['setdeposit_group'] = setdeposit_group473e9,
    codeStates['deposit_group473e9'] = deposit_group473e9Props,
    codeStates['setdeposit_group473e9'] = setdeposit_group473e9Props,
    codeStates['fd_group'] = fd_group66329,
    codeStates['setfd_group'] = setfd_group66329,
    codeStates['fd_group66329'] = fd_group66329Props,
    codeStates['setfd_group66329'] = setfd_group66329Props,
    codeStates['working_and_document_tab_header'] = working_and_document_tab_header513ba,
    codeStates['setworking_and_document_tab_header'] = setworking_and_document_tab_header513ba,
    codeStates['working_and_document_tab_header513ba'] = working_and_document_tab_header513baProps,
    codeStates['setworking_and_document_tab_header513ba'] = setworking_and_document_tab_header513baProps,
    codeStates['working_doc_overall_tab_group'] = working_doc_overall_tab_groupaf67c,
    codeStates['setworking_doc_overall_tab_group'] = setworking_doc_overall_tab_groupaf67c,
    codeStates['working_doc_overall_tab_groupaf67c'] = working_doc_overall_tab_groupaf67cProps,
    codeStates['setworking_doc_overall_tab_groupaf67c'] = setworking_doc_overall_tab_groupaf67cProps,
    codeStates['guarantee_docx_group'] = guarantee_docx_group5c825,
    codeStates['setguarantee_docx_group'] = setguarantee_docx_group5c825,
    codeStates['guarantee_docx_group5c825'] = guarantee_docx_group5c825Props,
    codeStates['setguarantee_docx_group5c825'] = setguarantee_docx_group5c825Props,
    codeStates['wording'] = wordingd670b,
    codeStates['setwording'] = setwordingd670b,
    codeStates['wordingd670b'] = wordingd670bProps,
    codeStates['setwordingd670b'] = setwordingd670bProps,
    codeStates['proof_group'] = proof_group3fc79,
    codeStates['setproof_group'] = setproof_group3fc79,
    codeStates['proof_group3fc79'] = proof_group3fc79Props,
    codeStates['setproof_group3fc79'] = setproof_group3fc79Props,
    codeStates['original_group'] = original_group2e3d4,
    codeStates['setoriginal_group'] = setoriginal_group2e3d4,
    codeStates['original_group2e3d4'] = original_group2e3d4Props,
    codeStates['setoriginal_group2e3d4'] = setoriginal_group2e3d4Props,
    codeStates['guarantee_doc_group'] = guarantee_doc_group5b8e7,
    codeStates['setguarantee_doc_group'] = setguarantee_doc_group5b8e7,
    codeStates['guarantee_doc_group5b8e7'] = guarantee_doc_group5b8e7Props,
    codeStates['setguarantee_doc_group5b8e7'] = setguarantee_doc_group5b8e7Props,
    codeStates['confirm_and_signs_tab_header'] = confirm_and_signs_tab_headere9b32,
    codeStates['setconfirm_and_signs_tab_header'] = setconfirm_and_signs_tab_headere9b32,
    codeStates['confirm_and_signs_tab_headere9b32'] = confirm_and_signs_tab_headere9b32Props,
    codeStates['setconfirm_and_signs_tab_headere9b32'] = setconfirm_and_signs_tab_headere9b32Props,
    codeStates['confirm_signs_overall_tab_group'] = confirm_signs_overall_tab_groupf822f,
    codeStates['setconfirm_signs_overall_tab_group'] = setconfirm_signs_overall_tab_groupf822f,
    codeStates['confirm_signs_overall_tab_groupf822f'] = confirm_signs_overall_tab_groupf822fProps,
    codeStates['setconfirm_signs_overall_tab_groupf822f'] = setconfirm_signs_overall_tab_groupf822fProps,
    codeStates['amount_group'] = amount_groupcccc6,
    codeStates['setamount_group'] = setamount_groupcccc6,
    codeStates['amount_groupcccc6'] = amount_groupcccc6Props,
    codeStates['setamount_groupcccc6'] = setamount_groupcccc6Props,
    codeStates['further_group'] = further_group17691,
    codeStates['setfurther_group'] = setfurther_group17691,
    codeStates['further_group17691'] = further_group17691Props,
    codeStates['setfurther_group17691'] = setfurther_group17691Props,
    codeStates['application_no_group'] = application_no_groupe3457,
    codeStates['setapplication_no_group'] = setapplication_no_groupe3457,
    codeStates['application_no_groupe3457'] = application_no_groupe3457Props,
    codeStates['setapplication_no_groupe3457'] = setapplication_no_groupe3457Props,
    codeStates['credit_group'] = credit_group7e103,
    codeStates['setcredit_group'] = setcredit_group7e103,
    codeStates['credit_group7e103'] = credit_group7e103Props,
    codeStates['setcredit_group7e103'] = setcredit_group7e103Props,
    codeStates['account_group'] = account_group104ca,
    codeStates['setaccount_group'] = setaccount_group104ca,
    codeStates['account_group104ca'] = account_group104caProps,
    codeStates['setaccount_group104ca'] = setaccount_group104caProps,
    codeStates['fd_open_group'] = fd_open_groupb1133,
    codeStates['setfd_open_group'] = setfd_open_groupb1133,
    codeStates['fd_open_groupb1133'] = fd_open_groupb1133Props,
    codeStates['setfd_open_groupb1133'] = setfd_open_groupb1133Props,
    codeStates['declaration_group'] = declaration_group74c14,
    codeStates['setdeclaration_group'] = setdeclaration_group74c14,
    codeStates['declaration_group74c14'] = declaration_group74c14Props,
    codeStates['setdeclaration_group74c14'] = setdeclaration_group74c14Props,
    codeStates['toast'] = toast;
    codeExecution(code,codeStates);
  }
}

useEffect(()=>{
  setguarantee_group70efbProps((pre:any)=>({...pre,validation:true}))
 },[contract_date59c07?.refresh])

useEffect(()=>{
  handleBlur();
},[validateRefetch.value])


if (contract_date59c07?.isHidden) {
  return <></>
}
return (
  <div 
  style={{gridColumn: `14 / 25`,gridRow: `44 / 58`, gap:``, height: `100%`, overflow: 'auto'}} >
    <DatePicker
      className=""
      //label={keyset("")}
      value={guarantee_group70efb?.contract_date}
      onUpdate= {handleUpdate}
      onBlur= {()=>handleBlur()} 
      required={ false }
      readOnly=  {contract_date59c07?.isDisabled ? true : false}
      disabled= {contract_date59c07?.isDisabled ? true : false}
      contentAlign={"left"}
      headerPosition='top'
      headerText="Contract date (Optional)"
      dateValidation=""
      validationState={validate?.bgCustomerForm_v1?.contract_date ? "invalid" : undefined}
      errorMessage={error}
      />
  </div>
  )
}

export default DatePickercontract_date
