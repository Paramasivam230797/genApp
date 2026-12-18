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
import Grouporiginal_group  from "../Grouporiginal_group/Grouporiginal_group";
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
import Textyour_id_text  from "./Textyour_id_text";
import Textid_doc_sub_text  from "./Textid_doc_sub_text";
import Textpan_new_text  from "./Textpan_new_text";
import Textpan_card_text  from "./Textpan_card_text";
import DocumentUploadPanelpan_doc_upload_panel  from "./DocumentUploadPanelpan_doc_upload_panel";
import Textmb_text  from "./Textmb_text";
import Textaadhar_new_text  from "./Textaadhar_new_text";
import Textaadhaar_text  from "./Textaadhaar_text";
import DocumentUploadPanelaadhaar_doc_upload_panel  from "./DocumentUploadPanelaadhaar_doc_upload_panel";
import Textaadhaar_mb_text  from "./Textaadhaar_mb_text";
import Textproof_text  from "./Textproof_text";
import Textphoto_text  from "./Textphoto_text";
import DocumentUploadPanelphoto_doc_upload_panel  from "./DocumentUploadPanelphoto_doc_upload_panel";
import Textphoto_mb_text  from "./Textphoto_mb_text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupproof_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
      "photo_mb_text"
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
  const {your_id_text5f993, setyour_id_text5f993}= useContext(TotalContext) as TotalContextProps;
  const {your_id_text5f993Props, setyour_id_text5f993Props}= useContext(TotalContext) as TotalContextProps;
  const {id_doc_sub_text9e637, setid_doc_sub_text9e637}= useContext(TotalContext) as TotalContextProps;
  const {id_doc_sub_text9e637Props, setid_doc_sub_text9e637Props}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4, setoriginal_group2e3d4}= useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4Props, setoriginal_group2e3d4Props}= useContext(TotalContext) as TotalContextProps;
  const {pan_new_text8b7fe, setpan_new_text8b7fe}= useContext(TotalContext) as TotalContextProps;
  const {pan_new_text8b7feProps, setpan_new_text8b7feProps}= useContext(TotalContext) as TotalContextProps;
  const {pan_card_text1ecbe, setpan_card_text1ecbe}= useContext(TotalContext) as TotalContextProps;
  const {pan_card_text1ecbeProps, setpan_card_text1ecbeProps}= useContext(TotalContext) as TotalContextProps;
  const {pan_doc_upload_panel4bb37, setpan_doc_upload_panel4bb37}= useContext(TotalContext) as TotalContextProps;
  const {pan_doc_upload_panel4bb37Props, setpan_doc_upload_panel4bb37Props}= useContext(TotalContext) as TotalContextProps;
  const {mb_textf4635, setmb_textf4635}= useContext(TotalContext) as TotalContextProps;
  const {mb_textf4635Props, setmb_textf4635Props}= useContext(TotalContext) as TotalContextProps;
  const {aadhar_new_text46e9e, setaadhar_new_text46e9e}= useContext(TotalContext) as TotalContextProps;
  const {aadhar_new_text46e9eProps, setaadhar_new_text46e9eProps}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_text53f1b, setaadhaar_text53f1b}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_text53f1bProps, setaadhaar_text53f1bProps}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_doc_upload_panel79c2b, setaadhaar_doc_upload_panel79c2b}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_doc_upload_panel79c2bProps, setaadhaar_doc_upload_panel79c2bProps}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_mb_text0224d, setaadhaar_mb_text0224d}= useContext(TotalContext) as TotalContextProps;
  const {aadhaar_mb_text0224dProps, setaadhaar_mb_text0224dProps}= useContext(TotalContext) as TotalContextProps;
  const {proof_textdd5ab, setproof_textdd5ab}= useContext(TotalContext) as TotalContextProps;
  const {proof_textdd5abProps, setproof_textdd5abProps}= useContext(TotalContext) as TotalContextProps;
  const {photo_textc07a6, setphoto_textc07a6}= useContext(TotalContext) as TotalContextProps;
  const {photo_textc07a6Props, setphoto_textc07a6Props}= useContext(TotalContext) as TotalContextProps;
  const {photo_doc_upload_paneld584d, setphoto_doc_upload_paneld584d}= useContext(TotalContext) as TotalContextProps;
  const {photo_doc_upload_paneld584dProps, setphoto_doc_upload_paneld584dProps}= useContext(TotalContext) as TotalContextProps;
  const {photo_mb_text37da8, setphoto_mb_text37da8}= useContext(TotalContext) as TotalContextProps;
  const {photo_mb_text37da8Props, setphoto_mb_text37da8Props}= useContext(TotalContext) as TotalContextProps;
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
    'GroupProofGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "bb836cd597854c3eb3fd226026c3fc79");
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
    setproof_group3fc79Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("your_id_text")){
        setyour_id_text5f993((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(your_id_text5f993?.isDisabled==null)
      {
        setyour_id_text5f993((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("id_doc_sub_text")){
        setid_doc_sub_text9e637((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(id_doc_sub_text9e637?.isDisabled==null)
      {
        setid_doc_sub_text9e637((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("original_group")){
        setoriginal_group2e3d4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(original_group2e3d4?.isDisabled==null)
      {
        setoriginal_group2e3d4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("pan_new_text")){
        setpan_new_text8b7fe((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(pan_new_text8b7fe?.isDisabled==null)
      {
        setpan_new_text8b7fe((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("pan_card_text")){
        setpan_card_text1ecbe((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(pan_card_text1ecbe?.isDisabled==null)
      {
        setpan_card_text1ecbe((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("pan_doc_upload_panel")){
        setpan_doc_upload_panel4bb37((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(pan_doc_upload_panel4bb37?.isDisabled==null)
      {
        setpan_doc_upload_panel4bb37((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("mb_text")){
        setmb_textf4635((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(mb_textf4635?.isDisabled==null)
      {
        setmb_textf4635((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("aadhar_new_text")){
        setaadhar_new_text46e9e((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(aadhar_new_text46e9e?.isDisabled==null)
      {
        setaadhar_new_text46e9e((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("aadhaar_text")){
        setaadhaar_text53f1b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(aadhaar_text53f1b?.isDisabled==null)
      {
        setaadhaar_text53f1b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("aadhaar_doc_upload_panel")){
        setaadhaar_doc_upload_panel79c2b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(aadhaar_doc_upload_panel79c2b?.isDisabled==null)
      {
        setaadhaar_doc_upload_panel79c2b((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("aadhaar_mb_text")){
        setaadhaar_mb_text0224d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(aadhaar_mb_text0224d?.isDisabled==null)
      {
        setaadhaar_mb_text0224d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("proof_text")){
        setproof_textdd5ab((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(proof_textdd5ab?.isDisabled==null)
      {
        setproof_textdd5ab((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("photo_text")){
        setphoto_textc07a6((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(photo_textc07a6?.isDisabled==null)
      {
        setphoto_textc07a6((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("photo_doc_upload_panel")){
        setphoto_doc_upload_paneld584d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(photo_doc_upload_paneld584d?.isDisabled==null)
      {
        setphoto_doc_upload_paneld584d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("photo_mb_text")){
        setphoto_mb_text37da8((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(photo_mb_text37da8?.isDisabled==null)
      {
        setphoto_mb_text37da8((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['your_id_text'] = your_id_text5f993,
        codeStates['setyour_id_text'] = setyour_id_text5f993,
        codeStates['your_id_text5f993'] = your_id_text5f993Props,
        codeStates['setyour_id_text5f993'] = setyour_id_text5f993Props,
        codeStates['id_doc_sub_text'] = id_doc_sub_text9e637,
        codeStates['setid_doc_sub_text'] = setid_doc_sub_text9e637,
        codeStates['id_doc_sub_text9e637'] = id_doc_sub_text9e637Props,
        codeStates['setid_doc_sub_text9e637'] = setid_doc_sub_text9e637Props,
        codeStates['original_group'] = original_group2e3d4,
        codeStates['setoriginal_group'] = setoriginal_group2e3d4,
        codeStates['original_group2e3d4'] = original_group2e3d4Props,
        codeStates['setoriginal_group2e3d4'] = setoriginal_group2e3d4Props,
        codeStates['pan_new_text'] = pan_new_text8b7fe,
        codeStates['setpan_new_text'] = setpan_new_text8b7fe,
        codeStates['pan_new_text8b7fe'] = pan_new_text8b7feProps,
        codeStates['setpan_new_text8b7fe'] = setpan_new_text8b7feProps,
        codeStates['pan_card_text'] = pan_card_text1ecbe,
        codeStates['setpan_card_text'] = setpan_card_text1ecbe,
        codeStates['pan_card_text1ecbe'] = pan_card_text1ecbeProps,
        codeStates['setpan_card_text1ecbe'] = setpan_card_text1ecbeProps,
        codeStates['pan_doc_upload_panel'] = pan_doc_upload_panel4bb37,
        codeStates['setpan_doc_upload_panel'] = setpan_doc_upload_panel4bb37,
        codeStates['pan_doc_upload_panel4bb37'] = pan_doc_upload_panel4bb37Props,
        codeStates['setpan_doc_upload_panel4bb37'] = setpan_doc_upload_panel4bb37Props,
        codeStates['mb_text'] = mb_textf4635,
        codeStates['setmb_text'] = setmb_textf4635,
        codeStates['mb_textf4635'] = mb_textf4635Props,
        codeStates['setmb_textf4635'] = setmb_textf4635Props,
        codeStates['aadhar_new_text'] = aadhar_new_text46e9e,
        codeStates['setaadhar_new_text'] = setaadhar_new_text46e9e,
        codeStates['aadhar_new_text46e9e'] = aadhar_new_text46e9eProps,
        codeStates['setaadhar_new_text46e9e'] = setaadhar_new_text46e9eProps,
        codeStates['aadhaar_text'] = aadhaar_text53f1b,
        codeStates['setaadhaar_text'] = setaadhaar_text53f1b,
        codeStates['aadhaar_text53f1b'] = aadhaar_text53f1bProps,
        codeStates['setaadhaar_text53f1b'] = setaadhaar_text53f1bProps,
        codeStates['aadhaar_doc_upload_panel'] = aadhaar_doc_upload_panel79c2b,
        codeStates['setaadhaar_doc_upload_panel'] = setaadhaar_doc_upload_panel79c2b,
        codeStates['aadhaar_doc_upload_panel79c2b'] = aadhaar_doc_upload_panel79c2bProps,
        codeStates['setaadhaar_doc_upload_panel79c2b'] = setaadhaar_doc_upload_panel79c2bProps,
        codeStates['aadhaar_mb_text'] = aadhaar_mb_text0224d,
        codeStates['setaadhaar_mb_text'] = setaadhaar_mb_text0224d,
        codeStates['aadhaar_mb_text0224d'] = aadhaar_mb_text0224dProps,
        codeStates['setaadhaar_mb_text0224d'] = setaadhaar_mb_text0224dProps,
        codeStates['proof_text'] = proof_textdd5ab,
        codeStates['setproof_text'] = setproof_textdd5ab,
        codeStates['proof_textdd5ab'] = proof_textdd5abProps,
        codeStates['setproof_textdd5ab'] = setproof_textdd5abProps,
        codeStates['photo_text'] = photo_textc07a6,
        codeStates['setphoto_text'] = setphoto_textc07a6,
        codeStates['photo_textc07a6'] = photo_textc07a6Props,
        codeStates['setphoto_textc07a6'] = setphoto_textc07a6Props,
        codeStates['photo_doc_upload_panel'] = photo_doc_upload_paneld584d,
        codeStates['setphoto_doc_upload_panel'] = setphoto_doc_upload_paneld584d,
        codeStates['photo_doc_upload_paneld584d'] = photo_doc_upload_paneld584dProps,
        codeStates['setphoto_doc_upload_paneld584d'] = setphoto_doc_upload_paneld584dProps,
        codeStates['photo_mb_text'] = photo_mb_text37da8,
        codeStates['setphoto_mb_text'] = setphoto_mb_text37da8,
        codeStates['photo_mb_text37da8'] = photo_mb_text37da8Props,
        codeStates['setphoto_mb_text37da8'] = setphoto_mb_text37da8Props,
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

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(proof_group3fc79Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setproof_group3fc79Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setyour_id_text5f993((pre:any)=>({...pre,isDisabled:null}));
      // setid_doc_sub_text9e637((pre:any)=>({...pre,isDisabled:null}));
      // setoriginal_group2e3d4((pre:any)=>({...pre,isDisabled:null}));
      // setpan_new_text8b7fe((pre:any)=>({...pre,isDisabled:null}));
      // setpan_card_text1ecbe((pre:any)=>({...pre,isDisabled:null}));
      // setpan_doc_upload_panel4bb37((pre:any)=>({...pre,isDisabled:null}));
      // setmb_textf4635((pre:any)=>({...pre,isDisabled:null}));
      // setaadhar_new_text46e9e((pre:any)=>({...pre,isDisabled:null}));
      // setaadhaar_text53f1b((pre:any)=>({...pre,isDisabled:null}));
      // setaadhaar_doc_upload_panel79c2b((pre:any)=>({...pre,isDisabled:null}));
      // setaadhaar_mb_text0224d((pre:any)=>({...pre,isDisabled:null}));
      // setproof_textdd5ab((pre:any)=>({...pre,isDisabled:null}));
      // setphoto_textc07a6((pre:any)=>({...pre,isDisabled:null}));
      // setphoto_doc_upload_paneld584d((pre:any)=>({...pre,isDisabled:null}));
      // setphoto_mb_text37da8((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = proof_group3fc79Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = proof_group3fc79Props?.isDisabled === true;
      setyour_id_text5f993((pre:any)=>({...pre,isDisabled:disabled}));
      setid_doc_sub_text9e637((pre:any)=>({...pre,isDisabled:disabled}));
      setoriginal_group2e3d4((pre:any)=>({...pre,isDisabled:disabled}));
      setpan_new_text8b7fe((pre:any)=>({...pre,isDisabled:disabled}));
      setpan_card_text1ecbe((pre:any)=>({...pre,isDisabled:disabled}));
      setpan_doc_upload_panel4bb37((pre:any)=>({...pre,isDisabled:disabled}));
      setmb_textf4635((pre:any)=>({...pre,isDisabled:disabled}));
      setaadhar_new_text46e9e((pre:any)=>({...pre,isDisabled:disabled}));
      setaadhaar_text53f1b((pre:any)=>({...pre,isDisabled:disabled}));
      setaadhaar_doc_upload_panel79c2b((pre:any)=>({...pre,isDisabled:disabled}));
      setaadhaar_mb_text0224d((pre:any)=>({...pre,isDisabled:disabled}));
      setproof_textdd5ab((pre:any)=>({...pre,isDisabled:disabled}));
      setphoto_textc07a6((pre:any)=>({...pre,isDisabled:disabled}));
      setphoto_doc_upload_paneld584d((pre:any)=>({...pre,isDisabled:disabled}));
      setphoto_mb_text37da8((pre:any)=>({...pre,isDisabled:disabled}));
},[proof_group3fc79Props?.isDisabled, proof_group3fc79Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "bb836cd597854c3eb3fd226026c3fc79");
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
        codeStates['your_id_text'] = your_id_text5f993,
        codeStates['setyour_id_text'] = setyour_id_text5f993,
        codeStates['your_id_text5f993'] = your_id_text5f993Props,
        codeStates['setyour_id_text5f993'] = setyour_id_text5f993Props,
        codeStates['id_doc_sub_text'] = id_doc_sub_text9e637,
        codeStates['setid_doc_sub_text'] = setid_doc_sub_text9e637,
        codeStates['id_doc_sub_text9e637'] = id_doc_sub_text9e637Props,
        codeStates['setid_doc_sub_text9e637'] = setid_doc_sub_text9e637Props,
        codeStates['original_group'] = original_group2e3d4,
        codeStates['setoriginal_group'] = setoriginal_group2e3d4,
        codeStates['original_group2e3d4'] = original_group2e3d4Props,
        codeStates['setoriginal_group2e3d4'] = setoriginal_group2e3d4Props,
        codeStates['pan_new_text'] = pan_new_text8b7fe,
        codeStates['setpan_new_text'] = setpan_new_text8b7fe,
        codeStates['pan_new_text8b7fe'] = pan_new_text8b7feProps,
        codeStates['setpan_new_text8b7fe'] = setpan_new_text8b7feProps,
        codeStates['pan_card_text'] = pan_card_text1ecbe,
        codeStates['setpan_card_text'] = setpan_card_text1ecbe,
        codeStates['pan_card_text1ecbe'] = pan_card_text1ecbeProps,
        codeStates['setpan_card_text1ecbe'] = setpan_card_text1ecbeProps,
        codeStates['pan_doc_upload_panel'] = pan_doc_upload_panel4bb37,
        codeStates['setpan_doc_upload_panel'] = setpan_doc_upload_panel4bb37,
        codeStates['pan_doc_upload_panel4bb37'] = pan_doc_upload_panel4bb37Props,
        codeStates['setpan_doc_upload_panel4bb37'] = setpan_doc_upload_panel4bb37Props,
        codeStates['mb_text'] = mb_textf4635,
        codeStates['setmb_text'] = setmb_textf4635,
        codeStates['mb_textf4635'] = mb_textf4635Props,
        codeStates['setmb_textf4635'] = setmb_textf4635Props,
        codeStates['aadhar_new_text'] = aadhar_new_text46e9e,
        codeStates['setaadhar_new_text'] = setaadhar_new_text46e9e,
        codeStates['aadhar_new_text46e9e'] = aadhar_new_text46e9eProps,
        codeStates['setaadhar_new_text46e9e'] = setaadhar_new_text46e9eProps,
        codeStates['aadhaar_text'] = aadhaar_text53f1b,
        codeStates['setaadhaar_text'] = setaadhaar_text53f1b,
        codeStates['aadhaar_text53f1b'] = aadhaar_text53f1bProps,
        codeStates['setaadhaar_text53f1b'] = setaadhaar_text53f1bProps,
        codeStates['aadhaar_doc_upload_panel'] = aadhaar_doc_upload_panel79c2b,
        codeStates['setaadhaar_doc_upload_panel'] = setaadhaar_doc_upload_panel79c2b,
        codeStates['aadhaar_doc_upload_panel79c2b'] = aadhaar_doc_upload_panel79c2bProps,
        codeStates['setaadhaar_doc_upload_panel79c2b'] = setaadhaar_doc_upload_panel79c2bProps,
        codeStates['aadhaar_mb_text'] = aadhaar_mb_text0224d,
        codeStates['setaadhaar_mb_text'] = setaadhaar_mb_text0224d,
        codeStates['aadhaar_mb_text0224d'] = aadhaar_mb_text0224dProps,
        codeStates['setaadhaar_mb_text0224d'] = setaadhaar_mb_text0224dProps,
        codeStates['proof_text'] = proof_textdd5ab,
        codeStates['setproof_text'] = setproof_textdd5ab,
        codeStates['proof_textdd5ab'] = proof_textdd5abProps,
        codeStates['setproof_textdd5ab'] = setproof_textdd5abProps,
        codeStates['photo_text'] = photo_textc07a6,
        codeStates['setphoto_text'] = setphoto_textc07a6,
        codeStates['photo_textc07a6'] = photo_textc07a6Props,
        codeStates['setphoto_textc07a6'] = setphoto_textc07a6Props,
        codeStates['photo_doc_upload_panel'] = photo_doc_upload_paneld584d,
        codeStates['setphoto_doc_upload_panel'] = setphoto_doc_upload_paneld584d,
        codeStates['photo_doc_upload_paneld584d'] = photo_doc_upload_paneld584dProps,
        codeStates['setphoto_doc_upload_paneld584d'] = setphoto_doc_upload_paneld584dProps,
        codeStates['photo_mb_text'] = photo_mb_text37da8,
        codeStates['setphoto_mb_text'] = setphoto_mb_text37da8,
        codeStates['photo_mb_text37da8'] = photo_mb_text37da8Props,
        codeStates['setphoto_mb_text37da8'] = setphoto_mb_text37da8Props,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const proof_group3fc79Ref = useRef<any>(null);
  const handleClearSearch = () => {
    proof_group3fc79Ref.current?.setSearchParams();
    proof_group3fc79Ref.current?.handleSearch({});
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
        !Array.isArray(proof_group3fc79) &&
        Object.keys(proof_group3fc79)?.length > 0
      ) {
        setproof_group3fc79({})
        setproof_group3fc79Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [proof_group3fc79Props?.refresh])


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
        gridRow: '130 / 362',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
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
          setbgcustomerform_v1((pre:any)=>({...pre,_selectedGroup_:"proof_group"}))
        }}
    >
        {allowedComponent.includes("original_group")  &&<Grouporiginal_group  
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
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          groupData={groupData}
          controlData={controlData}        />}
          {allowedControls.includes("your_id_text") ?<Textyour_id_text   /* 5f993 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("id_doc_sub_text") ?<Textid_doc_sub_text   /* 9e637 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("pan_new_text") ?<Textpan_new_text   /* 8b7fe */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("pan_card_text") ?<Textpan_card_text   /* 1ecbe */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("pan_doc_upload_panel") ?<DocumentUploadPanelpan_doc_upload_panel   /* 4bb37 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("mb_text") ?<Textmb_text   /* f4635 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("aadhar_new_text") ?<Textaadhar_new_text   /* 46e9e */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("aadhaar_text") ?<Textaadhaar_text   /* 53f1b */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("aadhaar_doc_upload_panel") ?<DocumentUploadPanelaadhaar_doc_upload_panel   /* 79c2b */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("aadhaar_mb_text") ?<Textaadhaar_mb_text   /* 0224d */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("proof_text") ?<Textproof_text   /* dd5ab */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("photo_text") ?<Textphoto_text   /* c07a6 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("photo_doc_upload_panel") ?<DocumentUploadPanelphoto_doc_upload_panel   /* d584d */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("photo_mb_text") ?<Textphoto_mb_text   /* 37da8 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupproof_group
