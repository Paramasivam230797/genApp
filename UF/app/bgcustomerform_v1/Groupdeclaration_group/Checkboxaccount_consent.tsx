

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { Text } from '@/components/Text';
import { Checkbox } from '@/components/Checkbox';
import {Modal} from '@/components/Modal';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useGlobal } from '@/context/GlobalContext'
import UOmapperData from '@/context/dfdmapperContolnames.json';
import * as v from 'valibot';
import getErrorMessage from '@/app/utils/errorMessage';


const Checkboxaccount_consent = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, string>>({name:'account_consent',type:"text"});
  const toast:Function=useInfoMsg();
  const routes: AppRouterInstance = useRouter();
  let code:string='';
  const [allCode,setAllCode]=useState<any>("");

  // Validation
  const [error, setError] = useState<string>('');
  const [isRequiredData, setisRequiredData] = useState<boolean>(false);
  //showComponentAsPopup || showArtifactAsModal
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
  const {declaration_textc6334, setdeclaration_textc6334}= useContext(TotalContext) as TotalContextProps;  
  const {on_screen_r_texte488d, seton_screen_r_texte488d}= useContext(TotalContext) as TotalContextProps;  
  const {terms_accepted73d90, setterms_accepted73d90}= useContext(TotalContext) as TotalContextProps;  
  const {confirm_new_text82050, setconfirm_new_text82050}= useContext(TotalContext) as TotalContextProps;  
  const {confirm_text84250, setconfirm_text84250}= useContext(TotalContext) as TotalContextProps;  
  const {agree_text224b0, setagree_text224b0}= useContext(TotalContext) as TotalContextProps;  
  const {account_consentbe83f, setaccount_consentbe83f}= useContext(TotalContext) as TotalContextProps;  
  const {agree_new_textb09fb, setagree_new_textb09fb}= useContext(TotalContext) as TotalContextProps;  
  const {sign_txtd6bfd, setsign_txtd6bfd}= useContext(TotalContext) as TotalContextProps;  
  const {bt_cleard3623, setbt_cleard3623}= useContext(TotalContext) as TotalContextProps;  
  const {signature5d7ae, setsignature5d7ae}= useContext(TotalContext) as TotalContextProps;  
  //////////////

    const handleOnLoad=async()=>{
    const current = declaration_group74c14?.account_consent;
    if(current === undefined || current === null){
      setdeclaration_group74c14((prev: any) => {
        // re-check against the freshest state, not the closure
        if (prev?.account_consent !== undefined && prev?.account_consent !== null) return prev;
        return { ...prev, account_consent: false };
      });
    }
  }

  const handleMapperValue=async()=>{
    try{
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "3d056225c425426a9745a4cf95474c14",
        "893f612bbcf24e7abf757e260abbe83f"
      );
      if(orchestrationData?.data?.code)
      {
        setAllCode(orchestrationData?.data?.code);
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[account_consentbe83f?.refresh])

  useEffect(()=>{
    if (declaration_group74c14?.account_consent === undefined) {
      setdeclaration_group74c14((prev: any) => ({ ...prev, account_consent: false }));
    }
  },[])


  // Re-seed the default whenever the group object is replaced (reset to {},
  // wholesale overwrite, custom code), so the default can never be clobbered.
  useEffect(()=>{
    handleOnLoad();
  },[declaration_group74c14])

  const handleChange=async(checked:boolean)=>{
    
    try{
    setIsProcessing(true);
    setdeclaration_group74c14((prev: any) => ({ ...prev, account_consent: checked }));
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }
  
  const handleBlur=async(e:any)=>{
    try{
    setIsProcessing(true);
    code = allCode;
    if (code != '') {
      let codeStates: any = {};
            codeStates['overall_group']  = overall_groupaf7ea;
            codeStates['setoverall_group'] = setoverall_groupaf7ea;
            codeStates['your_details_overall_tab_group']  = your_details_overall_tab_group68f1c;
            codeStates['setyour_details_overall_tab_group'] = setyour_details_overall_tab_group68f1c;
            codeStates['your_details_group']  = your_details_group3132b;
            codeStates['setyour_details_group'] = setyour_details_group3132b;
            codeStates['about_the_guarentee_group']  = about_the_guarentee_groupea51f;
            codeStates['setabout_the_guarentee_group'] = setabout_the_guarentee_groupea51f;
            codeStates['guarantee_group']  = guarantee_group70efb;
            codeStates['setguarantee_group'] = setguarantee_group70efb;
            codeStates['who_its_for_overall_tab_group']  = who_its_for_overall_tab_group7daff;
            codeStates['setwho_its_for_overall_tab_group'] = setwho_its_for_overall_tab_group7daff;
            codeStates['beneficiary_group']  = beneficiary_group26db8;
            codeStates['setbeneficiary_group'] = setbeneficiary_group26db8;
            codeStates['bank_group']  = bank_groupcb2ee;
            codeStates['setbank_group'] = setbank_groupcb2ee;
            codeStates['dates_sec_overall_tab_group']  = dates_sec_overall_tab_group7305b;
            codeStates['setdates_sec_overall_tab_group'] = setdates_sec_overall_tab_group7305b;
            codeStates['how_long_group']  = how_long_group6cc74;
            codeStates['sethow_long_group'] = sethow_long_group6cc74;
            codeStates['security_sub_group']  = security_sub_group82dde;
            codeStates['setsecurity_sub_group'] = setsecurity_sub_group82dde;
            codeStates['security_group']  = security_groupaa8f9;
            codeStates['setsecurity_group'] = setsecurity_groupaa8f9;
            codeStates['deposit_group']  = deposit_group473e9;
            codeStates['setdeposit_group'] = setdeposit_group473e9;
            codeStates['fd_group']  = fd_group66329;
            codeStates['setfd_group'] = setfd_group66329;
            codeStates['working_doc_overall_tab_group']  = working_doc_overall_tab_groupaf67c;
            codeStates['setworking_doc_overall_tab_group'] = setworking_doc_overall_tab_groupaf67c;
            codeStates['guarantee_docx_group']  = guarantee_docx_group5c825;
            codeStates['setguarantee_docx_group'] = setguarantee_docx_group5c825;
            codeStates['wording']  = wordingd670b;
            codeStates['setwording'] = setwordingd670b;
            codeStates['proof_group']  = proof_group3fc79;
            codeStates['setproof_group'] = setproof_group3fc79;
            codeStates['original_group']  = original_group2e3d4;
            codeStates['setoriginal_group'] = setoriginal_group2e3d4;
            codeStates['guarantee_doc_group']  = guarantee_doc_group5b8e7;
            codeStates['setguarantee_doc_group'] = setguarantee_doc_group5b8e7;
            codeStates['confirm_signs_overall_tab_group']  = confirm_signs_overall_tab_groupf822f;
            codeStates['setconfirm_signs_overall_tab_group'] = setconfirm_signs_overall_tab_groupf822f;
            codeStates['amount_group']  = amount_groupcccc6;
            codeStates['setamount_group'] = setamount_groupcccc6;
            codeStates['further_group']  = further_group17691;
            codeStates['setfurther_group'] = setfurther_group17691;
            codeStates['application_no_group']  = application_no_groupe3457;
            codeStates['setapplication_no_group'] = setapplication_no_groupe3457;
            codeStates['credit_group']  = credit_group7e103;
            codeStates['setcredit_group'] = setcredit_group7e103;
            codeStates['account_group']  = account_group104ca;
            codeStates['setaccount_group'] = setaccount_group104ca;
            codeStates['fd_open_group']  = fd_open_groupb1133;
            codeStates['setfd_open_group'] = setfd_open_groupb1133;
            codeStates['declaration_group']  = declaration_group74c14;
            codeStates['setdeclaration_group'] = setdeclaration_group74c14;
    codeExecution(code,codeStates);
    }
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }

  if (account_consentbe83f?.isHidden) {
    return <></>;
  }
  return (
    <div 
       style={{gridColumn: `1 / 2`,gridRow: `23 / 29`, gap:``, height: `100%`, overflow: 'auto'}} >
    <Checkbox 
      className=""
      contentAlign={"left"}
      value={declaration_group74c14?.account_consent ?? false}
      checked={declaration_group74c14?.account_consent ?? false}
      disabled= {account_consentbe83f?.isDisabled ? true : false}
      onChange={handleChange}
      onBlur={handleBlur}
    />
    </div>
  )
}

export default Checkboxaccount_consent;
