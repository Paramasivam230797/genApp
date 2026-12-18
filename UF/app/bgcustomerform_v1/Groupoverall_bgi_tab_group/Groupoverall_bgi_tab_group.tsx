'use client'
import React,{ useEffect, useState,useContext, useRef } from 'react';
import { AxiosService } from '@/app/components/axiosService';
import { uf_authorizationCheckDto } from '@/app/interfaces/interfaces';
import { codeExecution } from '@/app/utils/codeExecution';
import { useRouter } from 'next/navigation';
import { Tabs } from '@/components/Tabs'
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

import Groupyour_details_tab_header  from "../Groupyour_details_tab_header/Groupyour_details_tab_header";

import Groupwho_its_for_tab_header  from "../Groupwho_its_for_tab_header/Groupwho_its_for_tab_header";

import Groupdates_and_security_tab_header  from "../Groupdates_and_security_tab_header/Groupdates_and_security_tab_header";

import Groupworking_and_document_tab_header  from "../Groupworking_and_document_tab_header/Groupworking_and_document_tab_header";

import Groupconfirm_and_signs_tab_header  from "../Groupconfirm_and_signs_tab_header/Groupconfirm_and_signs_tab_header";
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import clsx from "clsx";
import decodeToken from '@/app/components/decodeToken';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { CommonHeaderAndTooltip } from '@/components/CommonHeaderAndTooltip';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';
import UOmapperData from '@/context/dfdmapperContolnames.json';


const Groupoverall_bgi_tab_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[], setTableData ,setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,dropdownData,setDropdownData,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData={}, controlData={}}:any)=> {
  const { token } = useGlobal();
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { setValidate, setValidateRefetch } = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const allStates:any=useContext(TotalContext) as TotalContextProps;
  let code:any = ``;
    const decodedTokenObj:any = decodeToken(token);

  let idx = "";
  let item = "";
  const { isDark, isHighContrast, bgStyle, textStyle } = useTheme();
  const {dfd_guaranteetypedfd_v1Props, setdfd_guaranteetypedfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_countrydfd_v1Props, setdfd_countrydfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_currencydfd_v1Props, setdfd_currencydfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagComp: boolean = encryptionFlagPageData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagPageData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagPageData?.method;
  let encryptionFlagCompData :any ={
    "flag":encryptionFlagComp,
    "dpd":encryptionDpd,
    "method":encryptionMethod
  };
  const securityData:any={
  "Administrator": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Auditor": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Branch Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CASA Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "CIF Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Credit Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "FD Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "KYC Officer": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Relationship Manager": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Trade Operation": {
    "allowedControls": [],
    "allowedGroups": [
      "canvas",
      "overall_group",
      "overall_bgi_tab_group",
      "your_details_tab_header",
      "your_details_overall_tab_group",
      "your_details_group",
      "about_the_guarentee_group",
      "guarantee_group",
      "who_its_for_tab_header",
      "who_its_for_overall_tab_group",
      "beneficiary_group",
      "bank_group",
      "dates_and_security_tab_header",
      "dates_sec_overall_tab_group",
      "how_long_group",
      "security_sub_group",
      "security_group",
      "deposit_group",
      "fd_group",
      "working_and_document_tab_header",
      "working_doc_overall_tab_group",
      "guarantee_docx_group",
      "wording",
      "proof_group",
      "original_group",
      "guarantee_doc_group",
      "confirm_and_signs_tab_header",
      "confirm_signs_overall_tab_group",
      "amount_group",
      "further_group",
      "application_no_group",
      "credit_group",
      "account_group",
      "fd_open_group",
      "declaration_group"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  }
};
  const prevRefreshRef = useRef(false);
  const [allowedComponent,setAllowedComponent]=useState<any>("");
  const [allowedControls,setAllowedControls]=useState<any>("");
  const toast=useInfoMsg();
  const confirmMsgFlag: boolean = false;
  const [allCode,setAllCode]=useState<any>("");
  const routes = useRouter();
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState(false);
  const [ButtonGoRuleData,setButtonGoRuleData]=useState<any>({})
 /////////////
   //another screen
  const {overall_groupaf7ea, setoverall_groupaf7ea}= useContext(TotalContext) as TotalContextProps;
  const {overall_groupaf7eaProps, setoverall_groupaf7eaProps}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8, setoverall_bgi_tab_group3c8b8}= useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8Props, setoverall_bgi_tab_group3c8b8Props}= useContext(TotalContext) as TotalContextProps;
  const {your_details_tab_header7a800, setyour_details_tab_header7a800}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1c, setyour_details_overall_tab_group68f1c}= useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1cProps, setyour_details_overall_tab_group68f1cProps}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132b, setyour_details_group3132b}= useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132bProps, setyour_details_group3132bProps}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51f, setabout_the_guarentee_groupea51f}= useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51fProps, setabout_the_guarentee_groupea51fProps}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efb, setguarantee_group70efb}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efbProps, setguarantee_group70efbProps}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_tab_headerceedd, setwho_its_for_tab_headerceedd}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daff, setwho_its_for_overall_tab_group7daff}= useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daffProps, setwho_its_for_overall_tab_group7daffProps}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8, setbeneficiary_group26db8}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8Props, setbeneficiary_group26db8Props}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2ee, setbank_groupcb2ee}= useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2eeProps, setbank_groupcb2eeProps}= useContext(TotalContext) as TotalContextProps;
  const {dates_and_security_tab_headerb3023, setdates_and_security_tab_headerb3023}= useContext(TotalContext) as TotalContextProps;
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
  //////////////
  // Active tab id
  const activeTabId = overall_bgi_tab_group3c8b8?.overall_bgi_tab_group || "your_details_tab_header";
  const prevActiveTabRef = useRef(activeTabId);
  const [open, setOpen] = React.useState(false);
  async function securityCheck() {
  const orchestrationData:any = getGroupOrchestrationData(
        groupData,
        "b9cb49098c618d8a8571ccab7073c8b8"
      );
  code = orchestrationData?.data?.code;
  setAllCode(orchestrationData?.data?.code||"");
  const security:any[] = orchestrationData?.data?.security;
  const allowedGroups:any[] = orchestrationData?.data?.allowedGroups;
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  setAllowedControls(security) 
  setAllowedComponent(allowedGroups) 
  for(let i=0;i<tabOptions?.length;i++){
    if(allowedGroups?.find((group)=>(group==tabOptions[i]?.id)))
    {
      if(!overall_bgi_tab_group3c8b8?.overall_bgi_tab_group || overall_bgi_tab_group3c8b8?.overall_bgi_tab_group === ""){
      setoverall_bgi_tab_group3c8b8((pre:any)=>({...pre,overall_bgi_tab_group:tabOptions[i]?.id}));
      break;
      }
    }
  }   
  /////////////
        setyour_details_tab_header7a800({...your_details_tab_header7a800,isDisabled:orchestrationData?.data?.readableControls.includes("your_details_tab_header")});
        setwho_its_for_tab_headerceedd({...who_its_for_tab_headerceedd,isDisabled:orchestrationData?.data?.readableControls.includes("who_its_for_tab_header")});
        setdates_and_security_tab_headerb3023({...dates_and_security_tab_headerb3023,isDisabled:orchestrationData?.data?.readableControls.includes("dates_and_security_tab_header")});
        setworking_and_document_tab_header513ba({...working_and_document_tab_header513ba,isDisabled:orchestrationData?.data?.readableControls.includes("working_and_document_tab_header")});
        setconfirm_and_signs_tab_headere9b32({...confirm_and_signs_tab_headere9b32,isDisabled:orchestrationData?.data?.readableControls.includes("confirm_and_signs_tab_header")});
  //////////////
    if (code != '') {
      let codeStates: any = {};
        codeStates['selected']  = "your_details_tab_header",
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
        codeStates['who_its_for_tab_header'] = who_its_for_tab_headerceedd,
        codeStates['setwho_its_for_tab_header'] = setwho_its_for_tab_headerceedd,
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
      codeExecution(code,codeStates);
    } 
  }


  const handleOnload=()=>{
    for(let i=0;i<tabOptions?.length;i++){
      if(allowedComponent && allowedComponent !== "" && allowedComponent?.find((group:any)=>(group==tabOptions[i]?.id)))
      {
        setoverall_bgi_tab_group3c8b8((pre:any)=>({...pre,overall_bgi_tab_group:tabOptions[i]?.id}));
        break;
      }
    }   
  }
  const handleOnChange=async(id?:string)=>{
    // Tab switched → wipe stale validation results and the Save counter
    setValidate((pre: any) => ({ ...pre, bgCustomerForm_v1: {} }));
    setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));

     code = allCode
    if (code != '') {
      let codeStates: Record<string, any> = {};
      codeStates['selected']  = id,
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
        codeStates['who_its_for_tab_header'] = who_its_for_tab_headerceedd,
        codeStates['setwho_its_for_tab_header'] = setwho_its_for_tab_headerceedd,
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
      codeExecution(code,codeStates);
    }
    setoverall_bgi_tab_group3c8b8((pre:any)=>({...pre,overall_bgi_tab_group:id}));

  }
  // Second layer: clear validation on tab change (also catches tab changes made from code)
  useEffect(() => {
    if (prevActiveTabRef.current === activeTabId) return; // first render → skip
    prevActiveTabRef.current = activeTabId;
    // Tab switched → wipe stale validation results and the Save counter
    setValidate((pre: any) => ({ ...pre, bgCustomerForm_v1: {} }));
    setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
  }, [activeTabId]);
  const overall_bgi_tab_group3c8b8Ref = useRef<any>(null);
  const handleClearSearch = () => {
    overall_bgi_tab_group3c8b8Ref.current?.setSearchParams();
    overall_bgi_tab_group3c8b8Ref.current?.handleSearch({});
  };

  useEffect(() => {    
    securityCheck()   
    handleOnload()
    if (prevRefreshRef.current) {
      if(!Array.isArray(overall_bgi_tab_group3c8b8) && Object.keys(overall_bgi_tab_group3c8b8)?.length>0)
      {
        setoverall_bgi_tab_group3c8b8({})
      }
    }else 
      prevRefreshRef.current= true
  }, [overall_bgi_tab_group3c8b8Props?.refresh])

let tabHeaderItems : any =[
];
  let tabOptions:any=[
    {
      "id": "your_details_tab_header",
      "title": "Your Details",
      "renderOnLoad": false,
      "content": <Groupyour_details_tab_header
        lockedData={lockedData} 
        setLockedData={setLockedData} 
        tableData={tableData}
        setTableData={setTableData}
        primaryTableData={primaryTableData}
        setPrimaryTableData={setPrimaryTableData}
        checkToAdd={checkToAdd} 
        setCheckToAdd={setCheckToAdd}  
        refetch={refetch}
        setRefetch={setRefetch}
        dropdownData={dropdownData} 
        setDropdownData={setDropdownData}
        encryptionFlagPageData={encryptionFlagPageData}
        paginationDetails={paginationDetails}
        setIsProcessing={setIsProcessing}
        groupData={groupData}
        controlData={controlData}
      />,
    },
    {
      "id": "who_its_for_tab_header",
      "title": "Who Its for",
      "renderOnLoad": false,
      "content": <Groupwho_its_for_tab_header
        lockedData={lockedData} 
        setLockedData={setLockedData} 
        tableData={tableData}
        setTableData={setTableData}
        primaryTableData={primaryTableData}
        setPrimaryTableData={setPrimaryTableData}
        checkToAdd={checkToAdd} 
        setCheckToAdd={setCheckToAdd}  
        refetch={refetch}
        setRefetch={setRefetch}
        dropdownData={dropdownData} 
        setDropdownData={setDropdownData}
        encryptionFlagPageData={encryptionFlagPageData}
        paginationDetails={paginationDetails}
        setIsProcessing={setIsProcessing}
        groupData={groupData}
        controlData={controlData}
      />,
    },
    {
      "id": "dates_and_security_tab_header",
      "title": "Dates and Security",
      "renderOnLoad": false,
      "content": <Groupdates_and_security_tab_header
        lockedData={lockedData} 
        setLockedData={setLockedData} 
        tableData={tableData}
        setTableData={setTableData}
        primaryTableData={primaryTableData}
        setPrimaryTableData={setPrimaryTableData}
        checkToAdd={checkToAdd} 
        setCheckToAdd={setCheckToAdd}  
        refetch={refetch}
        setRefetch={setRefetch}
        dropdownData={dropdownData} 
        setDropdownData={setDropdownData}
        encryptionFlagPageData={encryptionFlagPageData}
        paginationDetails={paginationDetails}
        setIsProcessing={setIsProcessing}
        groupData={groupData}
        controlData={controlData}
      />,
    },
    {
      "id": "working_and_document_tab_header",
      "title": "Working and Documents",
      "renderOnLoad": false,
      "content": <Groupworking_and_document_tab_header
        lockedData={lockedData} 
        setLockedData={setLockedData} 
        tableData={tableData}
        setTableData={setTableData}
        primaryTableData={primaryTableData}
        setPrimaryTableData={setPrimaryTableData}
        checkToAdd={checkToAdd} 
        setCheckToAdd={setCheckToAdd}  
        refetch={refetch}
        setRefetch={setRefetch}
        dropdownData={dropdownData} 
        setDropdownData={setDropdownData}
        encryptionFlagPageData={encryptionFlagPageData}
        paginationDetails={paginationDetails}
        setIsProcessing={setIsProcessing}
        groupData={groupData}
        controlData={controlData}
      />,
    },
    {
      "id": "confirm_and_signs_tab_header",
      "title": "Confirm and Signs",
      "renderOnLoad": false,
      "content": <Groupconfirm_and_signs_tab_header
        lockedData={lockedData} 
        setLockedData={setLockedData} 
        tableData={tableData}
        setTableData={setTableData}
        primaryTableData={primaryTableData}
        setPrimaryTableData={setPrimaryTableData}
        checkToAdd={checkToAdd} 
        setCheckToAdd={setCheckToAdd}  
        refetch={refetch}
        setRefetch={setRefetch}
        dropdownData={dropdownData} 
        setDropdownData={setDropdownData}
        encryptionFlagPageData={encryptionFlagPageData}
        paginationDetails={paginationDetails}
        setIsProcessing={setIsProcessing}
        groupData={groupData}
        controlData={controlData}
      />,
    },
  ]
  return (
    <div 
      style={{          
        gridColumn: '1 / 25',
        gridRow: '1 / 548',
        display: 'grid',
        height: '100%',
        overflow: 'hidden',
        gridAutoRows: '',
        columnGap: '',
        backgroundImage:"url('')",
        backgroundColor:'',
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md`}
    >
    <Tabs
      headerClassName="!rounded-xl !border-2 !border-[#4B5563]"
      items={tabOptions}
      security={allowedComponent}
      direction='horizontal'
      onChange={handleOnChange}
      defaultActiveId={overall_bgi_tab_group3c8b8?.overall_bgi_tab_group || "your_details_tab_header"}
      activeTab={overall_bgi_tab_group3c8b8?.overall_bgi_tab_group || "your_details_tab_header"}
      headerAlignment='left'
          />
        </div>
 )
}

export default Groupoverall_bgi_tab_group
