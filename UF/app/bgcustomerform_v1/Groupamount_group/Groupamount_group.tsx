'use client'
import React,{ useEffect, useState,useContext, useRef } from 'react';
import { getGroupOrchestrationData, getControlOrchestrationData, fetchBatchData } from '@/app/utils/Orchestration';
import { AxiosService } from '@/app/components/axiosService';
import { api_paginationDto, uf_authorizationCheckDto } from '@/app/interfaces/interfaces';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { useRouter } from 'next/navigation';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleGroupArrayCopyFormData } from '@/app/utils/commonfunctions'; 
import { CommonHeaderAndTooltip } from '@/components/CommonHeaderAndTooltip';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import clsx from "clsx";
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable,{ evaluateDecisionForDynamicActions,eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import uoMapperData from '@/context/dfdmapperContolnames.json';
import Textamount_new_text  from "./Textamount_new_text";
import Textamount_header_text  from "./Textamount_header_text";
import Textamount_sub_text  from "./Textamount_sub_text";
import Textmargin_text  from "./Textmargin_text";
import Textmargin_percentage  from "./Textmargin_percentage";
import TextInputmargin_amount_inr  from "./TextInputmargin_amount_inr";
import Dividerdivider  from "./Dividerdivider";
import Textbg_commission_text  from "./Textbg_commission_text";
import Textbg_sub_text  from "./Textbg_sub_text";
import TextInputest_commission_inr  from "./TextInputest_commission_inr";
import Dividersub_divider  from "./Dividersub_divider";
import Texttotal_deposit_text  from "./Texttotal_deposit_text";
import Textexample_text  from "./Textexample_text";
import TextInputest_total_deposit_inr  from "./TextInputest_total_deposit_inr";
import Textconfirmation  from "./Textconfirmation";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupamount_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const copyFormData=useHandleGroupArrayCopyFormData()
  const [groupData, setGroupData] = useState<any>(groupDataProp);
  const [controlData, setControlData] = useState<any>(controlDataProp);
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  let code:any = ``;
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
  const [showFlag, setShowFlag] = React.useState<string>("");
  const securityData:any={
  "Administrator": {
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
    "allowedControls": [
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
      "confirmation"
    ],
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
  const handleOnloadCalledRef = useRef(false);
  const securityCheckPromiseRef = useRef<Promise<any> | null>(null);
  const [allowedComponent,setAllowedComponent]=useState<any>("");
  const [allowedControls,setAllowedControls]=useState<any>("");
  const toast=useInfoMsg();
  const confirmMsgFlag: boolean = false;
  const [allCode,setAllCode]=useState<any>("");
  const routes = useRouter();
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState(false);
  const [ButtonGoRuleData,setButtonGoRuleData]=useState<any>({});
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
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
  const {amount_new_textcbd22Props, setamount_new_textcbd22Props}= useContext(TotalContext) as TotalContextProps;
  const {amount_header_text824ab, setamount_header_text824ab}= useContext(TotalContext) as TotalContextProps;
  const {amount_header_text824abProps, setamount_header_text824abProps}= useContext(TotalContext) as TotalContextProps;
  const {amount_sub_text56a2d, setamount_sub_text56a2d}= useContext(TotalContext) as TotalContextProps;
  const {amount_sub_text56a2dProps, setamount_sub_text56a2dProps}= useContext(TotalContext) as TotalContextProps;
  const {margin_textfa614, setmargin_textfa614}= useContext(TotalContext) as TotalContextProps;
  const {margin_textfa614Props, setmargin_textfa614Props}= useContext(TotalContext) as TotalContextProps;
  const {margin_percentage2bca4, setmargin_percentage2bca4}= useContext(TotalContext) as TotalContextProps;
  const {margin_percentage2bca4Props, setmargin_percentage2bca4Props}= useContext(TotalContext) as TotalContextProps;
  const {margin_amount_inre4cee, setmargin_amount_inre4cee}= useContext(TotalContext) as TotalContextProps;
  const {margin_amount_inre4ceeProps, setmargin_amount_inre4ceeProps}= useContext(TotalContext) as TotalContextProps;
  const {divider669ed, setdivider669ed}= useContext(TotalContext) as TotalContextProps;
  const {divider669edProps, setdivider669edProps}= useContext(TotalContext) as TotalContextProps;
  const {bg_commission_text28096, setbg_commission_text28096}= useContext(TotalContext) as TotalContextProps;
  const {bg_commission_text28096Props, setbg_commission_text28096Props}= useContext(TotalContext) as TotalContextProps;
  const {bg_sub_text57e84, setbg_sub_text57e84}= useContext(TotalContext) as TotalContextProps;
  const {bg_sub_text57e84Props, setbg_sub_text57e84Props}= useContext(TotalContext) as TotalContextProps;
  const {est_commission_inra6d1e, setest_commission_inra6d1e}= useContext(TotalContext) as TotalContextProps;
  const {est_commission_inra6d1eProps, setest_commission_inra6d1eProps}= useContext(TotalContext) as TotalContextProps;
  const {sub_dividerc519f, setsub_dividerc519f}= useContext(TotalContext) as TotalContextProps;
  const {sub_dividerc519fProps, setsub_dividerc519fProps}= useContext(TotalContext) as TotalContextProps;
  const {total_deposit_text09f95, settotal_deposit_text09f95}= useContext(TotalContext) as TotalContextProps;
  const {total_deposit_text09f95Props, settotal_deposit_text09f95Props}= useContext(TotalContext) as TotalContextProps;
  const {example_textc44cf, setexample_textc44cf}= useContext(TotalContext) as TotalContextProps;
  const {example_textc44cfProps, setexample_textc44cfProps}= useContext(TotalContext) as TotalContextProps;
  const {est_total_deposit_inr84a00, setest_total_deposit_inr84a00}= useContext(TotalContext) as TotalContextProps;
  const {est_total_deposit_inr84a00Props, setest_total_deposit_inr84a00Props}= useContext(TotalContext) as TotalContextProps;
  const {confirmationb7194, setconfirmationb7194}= useContext(TotalContext) as TotalContextProps;
  const {confirmationb7194Props, setconfirmationb7194Props}= useContext(TotalContext) as TotalContextProps;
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
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {bgcustomerform_v1, setbgcustomerform_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCustomerForm:AFVK:v1',
    [user],
    'GroupAmountGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "640e9700fed2d58aaf52543ad31cccc6");
  code = orchestrationData?.data?.code;
  setAllCode(code)
  const security:any[] = orchestrationData?.data?.security;
  const allowedGroups:any[] = orchestrationData?.data?.allowedGroups;
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  setAllowedControls(security) 
  setAllowedComponent(allowedGroups) 
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    setRuleData(orchestrationData?.data?.rule?.nodes)
    setamount_groupcccc6Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("amount_new_text")){
        setamount_new_textcbd22((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount_new_textcbd22?.isDisabled==null)
      {
        setamount_new_textcbd22((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount_header_text")){
        setamount_header_text824ab((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount_header_text824ab?.isDisabled==null)
      {
        setamount_header_text824ab((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("amount_sub_text")){
        setamount_sub_text56a2d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(amount_sub_text56a2d?.isDisabled==null)
      {
        setamount_sub_text56a2d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("margin_text")){
        setmargin_textfa614((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(margin_textfa614?.isDisabled==null)
      {
        setmargin_textfa614((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("margin_percentage")){
        setmargin_percentage2bca4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(margin_percentage2bca4?.isDisabled==null)
      {
        setmargin_percentage2bca4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("margin_amount_inr")){
        setmargin_amount_inre4cee((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(margin_amount_inre4cee?.isDisabled==null)
      {
        setmargin_amount_inre4cee((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("divider")){
        setdivider669ed((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(divider669ed?.isDisabled==null)
      {
        setdivider669ed((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("bg_commission_text")){
        setbg_commission_text28096((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(bg_commission_text28096?.isDisabled==null)
      {
        setbg_commission_text28096((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("bg_sub_text")){
        setbg_sub_text57e84((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(bg_sub_text57e84?.isDisabled==null)
      {
        setbg_sub_text57e84((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("est_commission_inr")){
        setest_commission_inra6d1e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(est_commission_inra6d1e?.isDisabled==null)
      {
        setest_commission_inra6d1e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("sub_divider")){
        setsub_dividerc519f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(sub_dividerc519f?.isDisabled==null)
      {
        setsub_dividerc519f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("total_deposit_text")){
        settotal_deposit_text09f95((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(total_deposit_text09f95?.isDisabled==null)
      {
        settotal_deposit_text09f95((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("example_text")){
        setexample_textc44cf((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(example_textc44cf?.isDisabled==null)
      {
        setexample_textc44cf((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("est_total_deposit_inr")){
        setest_total_deposit_inr84a00((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(est_total_deposit_inr84a00?.isDisabled==null)
      {
        setest_total_deposit_inr84a00((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("confirmation")){
        setconfirmationb7194((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(confirmationb7194?.isDisabled==null)
      {
        setconfirmationb7194((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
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
        codeStates['amount_new_text'] = amount_new_textcbd22,
        codeStates['setamount_new_text'] = setamount_new_textcbd22,
        codeStates['amount_new_textcbd22'] = amount_new_textcbd22Props,
        codeStates['setamount_new_textcbd22'] = setamount_new_textcbd22Props,
        codeStates['amount_header_text'] = amount_header_text824ab,
        codeStates['setamount_header_text'] = setamount_header_text824ab,
        codeStates['amount_header_text824ab'] = amount_header_text824abProps,
        codeStates['setamount_header_text824ab'] = setamount_header_text824abProps,
        codeStates['amount_sub_text'] = amount_sub_text56a2d,
        codeStates['setamount_sub_text'] = setamount_sub_text56a2d,
        codeStates['amount_sub_text56a2d'] = amount_sub_text56a2dProps,
        codeStates['setamount_sub_text56a2d'] = setamount_sub_text56a2dProps,
        codeStates['margin_text'] = margin_textfa614,
        codeStates['setmargin_text'] = setmargin_textfa614,
        codeStates['margin_textfa614'] = margin_textfa614Props,
        codeStates['setmargin_textfa614'] = setmargin_textfa614Props,
        codeStates['margin_percentage'] = margin_percentage2bca4,
        codeStates['setmargin_percentage'] = setmargin_percentage2bca4,
        codeStates['margin_percentage2bca4'] = margin_percentage2bca4Props,
        codeStates['setmargin_percentage2bca4'] = setmargin_percentage2bca4Props,
        codeStates['margin_amount_inr'] = margin_amount_inre4cee,
        codeStates['setmargin_amount_inr'] = setmargin_amount_inre4cee,
        codeStates['margin_amount_inre4cee'] = margin_amount_inre4ceeProps,
        codeStates['setmargin_amount_inre4cee'] = setmargin_amount_inre4ceeProps,
        codeStates['divider'] = divider669ed,
        codeStates['setdivider'] = setdivider669ed,
        codeStates['divider669ed'] = divider669edProps,
        codeStates['setdivider669ed'] = setdivider669edProps,
        codeStates['bg_commission_text'] = bg_commission_text28096,
        codeStates['setbg_commission_text'] = setbg_commission_text28096,
        codeStates['bg_commission_text28096'] = bg_commission_text28096Props,
        codeStates['setbg_commission_text28096'] = setbg_commission_text28096Props,
        codeStates['bg_sub_text'] = bg_sub_text57e84,
        codeStates['setbg_sub_text'] = setbg_sub_text57e84,
        codeStates['bg_sub_text57e84'] = bg_sub_text57e84Props,
        codeStates['setbg_sub_text57e84'] = setbg_sub_text57e84Props,
        codeStates['est_commission_inr'] = est_commission_inra6d1e,
        codeStates['setest_commission_inr'] = setest_commission_inra6d1e,
        codeStates['est_commission_inra6d1e'] = est_commission_inra6d1eProps,
        codeStates['setest_commission_inra6d1e'] = setest_commission_inra6d1eProps,
        codeStates['sub_divider'] = sub_dividerc519f,
        codeStates['setsub_divider'] = setsub_dividerc519f,
        codeStates['sub_dividerc519f'] = sub_dividerc519fProps,
        codeStates['setsub_dividerc519f'] = setsub_dividerc519fProps,
        codeStates['total_deposit_text'] = total_deposit_text09f95,
        codeStates['settotal_deposit_text'] = settotal_deposit_text09f95,
        codeStates['total_deposit_text09f95'] = total_deposit_text09f95Props,
        codeStates['settotal_deposit_text09f95'] = settotal_deposit_text09f95Props,
        codeStates['example_text'] = example_textc44cf,
        codeStates['setexample_text'] = setexample_textc44cf,
        codeStates['example_textc44cf'] = example_textc44cfProps,
        codeStates['setexample_textc44cf'] = setexample_textc44cfProps,
        codeStates['est_total_deposit_inr'] = est_total_deposit_inr84a00,
        codeStates['setest_total_deposit_inr'] = setest_total_deposit_inr84a00,
        codeStates['est_total_deposit_inr84a00'] = est_total_deposit_inr84a00Props,
        codeStates['setest_total_deposit_inr84a00'] = setest_total_deposit_inr84a00Props,
        codeStates['confirmation'] = confirmationb7194,
        codeStates['setconfirmation'] = setconfirmationb7194,
        codeStates['confirmationb7194'] = confirmationb7194Props,
        codeStates['setconfirmationb7194'] = setconfirmationb7194Props,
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

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(amount_groupcccc6Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setamount_groupcccc6Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setamount_new_textcbd22((pre:any)=>({...pre,isDisabled:null}));
      // setamount_header_text824ab((pre:any)=>({...pre,isDisabled:null}));
      // setamount_sub_text56a2d((pre:any)=>({...pre,isDisabled:null}));
      // setmargin_textfa614((pre:any)=>({...pre,isDisabled:null}));
      // setmargin_percentage2bca4((pre:any)=>({...pre,isDisabled:null}));
      // setmargin_amount_inre4cee((pre:any)=>({...pre,isDisabled:null}));
      // setdivider669ed((pre:any)=>({...pre,isDisabled:null}));
      // setbg_commission_text28096((pre:any)=>({...pre,isDisabled:null}));
      // setbg_sub_text57e84((pre:any)=>({...pre,isDisabled:null}));
      // setest_commission_inra6d1e((pre:any)=>({...pre,isDisabled:null}));
      // setsub_dividerc519f((pre:any)=>({...pre,isDisabled:null}));
      // settotal_deposit_text09f95((pre:any)=>({...pre,isDisabled:null}));
      // setexample_textc44cf((pre:any)=>({...pre,isDisabled:null}));
      // setest_total_deposit_inr84a00((pre:any)=>({...pre,isDisabled:null}));
      // setconfirmationb7194((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = amount_groupcccc6Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = amount_groupcccc6Props?.isDisabled === true;
      setamount_new_textcbd22((pre:any)=>({...pre,isDisabled:disabled}));
      setamount_header_text824ab((pre:any)=>({...pre,isDisabled:disabled}));
      setamount_sub_text56a2d((pre:any)=>({...pre,isDisabled:disabled}));
      setmargin_textfa614((pre:any)=>({...pre,isDisabled:disabled}));
      setmargin_percentage2bca4((pre:any)=>({...pre,isDisabled:disabled}));
      setmargin_amount_inre4cee((pre:any)=>({...pre,isDisabled:disabled}));
      setdivider669ed((pre:any)=>({...pre,isDisabled:disabled}));
      setbg_commission_text28096((pre:any)=>({...pre,isDisabled:disabled}));
      setbg_sub_text57e84((pre:any)=>({...pre,isDisabled:disabled}));
      setest_commission_inra6d1e((pre:any)=>({...pre,isDisabled:disabled}));
      setsub_dividerc519f((pre:any)=>({...pre,isDisabled:disabled}));
      settotal_deposit_text09f95((pre:any)=>({...pre,isDisabled:disabled}));
      setexample_textc44cf((pre:any)=>({...pre,isDisabled:disabled}));
      setest_total_deposit_inr84a00((pre:any)=>({...pre,isDisabled:disabled}));
      setconfirmationb7194((pre:any)=>({...pre,isDisabled:disabled}));
},[amount_groupcccc6Props?.isDisabled, amount_groupcccc6Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "640e9700fed2d58aaf52543ad31cccc6");
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
  }


    const handleOnload=()=>{
  }
  const handleOnChange=async ()=>{

  }

  const handleOnClick= async (selectedItem:any, selectedIndex?: number)=>{
    handleCustomCode()
    
  }
  const handleCustomCode=async () => {
    let customCode:any=""
    if (allCode != '') {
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
        codeStates['amount_new_text'] = amount_new_textcbd22,
        codeStates['setamount_new_text'] = setamount_new_textcbd22,
        codeStates['amount_new_textcbd22'] = amount_new_textcbd22Props,
        codeStates['setamount_new_textcbd22'] = setamount_new_textcbd22Props,
        codeStates['amount_header_text'] = amount_header_text824ab,
        codeStates['setamount_header_text'] = setamount_header_text824ab,
        codeStates['amount_header_text824ab'] = amount_header_text824abProps,
        codeStates['setamount_header_text824ab'] = setamount_header_text824abProps,
        codeStates['amount_sub_text'] = amount_sub_text56a2d,
        codeStates['setamount_sub_text'] = setamount_sub_text56a2d,
        codeStates['amount_sub_text56a2d'] = amount_sub_text56a2dProps,
        codeStates['setamount_sub_text56a2d'] = setamount_sub_text56a2dProps,
        codeStates['margin_text'] = margin_textfa614,
        codeStates['setmargin_text'] = setmargin_textfa614,
        codeStates['margin_textfa614'] = margin_textfa614Props,
        codeStates['setmargin_textfa614'] = setmargin_textfa614Props,
        codeStates['margin_percentage'] = margin_percentage2bca4,
        codeStates['setmargin_percentage'] = setmargin_percentage2bca4,
        codeStates['margin_percentage2bca4'] = margin_percentage2bca4Props,
        codeStates['setmargin_percentage2bca4'] = setmargin_percentage2bca4Props,
        codeStates['margin_amount_inr'] = margin_amount_inre4cee,
        codeStates['setmargin_amount_inr'] = setmargin_amount_inre4cee,
        codeStates['margin_amount_inre4cee'] = margin_amount_inre4ceeProps,
        codeStates['setmargin_amount_inre4cee'] = setmargin_amount_inre4ceeProps,
        codeStates['divider'] = divider669ed,
        codeStates['setdivider'] = setdivider669ed,
        codeStates['divider669ed'] = divider669edProps,
        codeStates['setdivider669ed'] = setdivider669edProps,
        codeStates['bg_commission_text'] = bg_commission_text28096,
        codeStates['setbg_commission_text'] = setbg_commission_text28096,
        codeStates['bg_commission_text28096'] = bg_commission_text28096Props,
        codeStates['setbg_commission_text28096'] = setbg_commission_text28096Props,
        codeStates['bg_sub_text'] = bg_sub_text57e84,
        codeStates['setbg_sub_text'] = setbg_sub_text57e84,
        codeStates['bg_sub_text57e84'] = bg_sub_text57e84Props,
        codeStates['setbg_sub_text57e84'] = setbg_sub_text57e84Props,
        codeStates['est_commission_inr'] = est_commission_inra6d1e,
        codeStates['setest_commission_inr'] = setest_commission_inra6d1e,
        codeStates['est_commission_inra6d1e'] = est_commission_inra6d1eProps,
        codeStates['setest_commission_inra6d1e'] = setest_commission_inra6d1eProps,
        codeStates['sub_divider'] = sub_dividerc519f,
        codeStates['setsub_divider'] = setsub_dividerc519f,
        codeStates['sub_dividerc519f'] = sub_dividerc519fProps,
        codeStates['setsub_dividerc519f'] = setsub_dividerc519fProps,
        codeStates['total_deposit_text'] = total_deposit_text09f95,
        codeStates['settotal_deposit_text'] = settotal_deposit_text09f95,
        codeStates['total_deposit_text09f95'] = total_deposit_text09f95Props,
        codeStates['settotal_deposit_text09f95'] = settotal_deposit_text09f95Props,
        codeStates['example_text'] = example_textc44cf,
        codeStates['setexample_text'] = setexample_textc44cf,
        codeStates['example_textc44cf'] = example_textc44cfProps,
        codeStates['setexample_textc44cf'] = setexample_textc44cfProps,
        codeStates['est_total_deposit_inr'] = est_total_deposit_inr84a00,
        codeStates['setest_total_deposit_inr'] = setest_total_deposit_inr84a00,
        codeStates['est_total_deposit_inr84a00'] = est_total_deposit_inr84a00Props,
        codeStates['setest_total_deposit_inr84a00'] = setest_total_deposit_inr84a00Props,
        codeStates['confirmation'] = confirmationb7194,
        codeStates['setconfirmation'] = setconfirmationb7194,
        codeStates['confirmationb7194'] = confirmationb7194Props,
        codeStates['setconfirmationb7194'] = setconfirmationb7194Props,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const amount_groupcccc6Ref = useRef<any>(null);
  const handleClearSearch = () => {
    amount_groupcccc6Ref.current?.setSearchParams();
    amount_groupcccc6Ref.current?.handleSearch({});
  };

  useEffect(() => {
    securityCheckPromiseRef.current = securityCheck()
  }, [token])

  useEffect(() => {
    if (!handleOnloadCalledRef.current) {
      handleOnloadCalledRef.current = true;
      (async () => {
        await securityCheckPromiseRef.current
        handleOnload()
      })()
    }
    if (prevRefreshRef.current) {
      if (
        !Array.isArray(amount_groupcccc6) &&
        Object.keys(amount_groupcccc6)?.length > 0
      ) {
        setamount_groupcccc6({})
        setamount_groupcccc6Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [amount_groupcccc6Props?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])


  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '1 / 25',
        gridRow: '14 / 81',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '14px',
        backgroundColor:'',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md !p-3 !rounded-xl !border !border-[#4B5563] ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setbgcustomerform_v1((pre:any)=>({...pre,_selectedGroup_:"amount_group"}))
        }}
    >
          {allowedControls.includes("amount_new_text") ?<Textamount_new_text   /* cbd22 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("amount_header_text") ?<Textamount_header_text   /* 824ab */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("amount_sub_text") ?<Textamount_sub_text   /* 56a2d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("margin_text") ?<Textmargin_text   /* fa614 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("margin_percentage") ?<Textmargin_percentage   /* 2bca4 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("margin_amount_inr") ?<TextInputmargin_amount_inr   /* e4cee */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("divider") ?<Dividerdivider   /* 669ed */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("bg_commission_text") ?<Textbg_commission_text   /* 28096 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("bg_sub_text") ?<Textbg_sub_text   /* 57e84 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("est_commission_inr") ?<TextInputest_commission_inr   /* a6d1e */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("sub_divider") ?<Dividersub_divider   /* c519f */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("total_deposit_text") ?<Texttotal_deposit_text   /* 09f95 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("example_text") ?<Textexample_text   /* c44cf */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("est_total_deposit_inr") ?<TextInputest_total_deposit_inr   /* 84a00 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("confirmation") ?<Textconfirmation   /* b7194 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupamount_group
