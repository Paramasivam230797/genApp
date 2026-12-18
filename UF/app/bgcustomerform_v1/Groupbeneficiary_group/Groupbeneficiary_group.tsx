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
import Textbeeficiary_header_text  from "./Textbeeficiary_header_text";
import Textguarantee_sub_header_text  from "./Textguarantee_sub_header_text";
import TextInputbeneficiary_name  from "./TextInputbeneficiary_name";
import TextInputbeneficiary_address  from "./TextInputbeneficiary_address";
import Dropdownbeneficiary_country  from "./Dropdownbeneficiary_country";
import TextInputbeneficiary_account_no  from "./TextInputbeneficiary_account_no";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupbeneficiary_group = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
      "beeficiary_header_text",
      "guarantee_sub_header_text",
      "beneficiary_name",
      "beneficiary_address",
      "beneficiary_country",
      "beneficiary_account_no"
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
  const {beeficiary_header_textd5f91, setbeeficiary_header_textd5f91}= useContext(TotalContext) as TotalContextProps;
  const {beeficiary_header_textd5f91Props, setbeeficiary_header_textd5f91Props}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_sub_header_text52db0, setguarantee_sub_header_text52db0}= useContext(TotalContext) as TotalContextProps;
  const {guarantee_sub_header_text52db0Props, setguarantee_sub_header_text52db0Props}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_name3d657, setbeneficiary_name3d657}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_name3d657Props, setbeneficiary_name3d657Props}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_address57279, setbeneficiary_address57279}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_address57279Props, setbeneficiary_address57279Props}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_country9f7f7, setbeneficiary_country9f7f7}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_country9f7f7Props, setbeneficiary_country9f7f7Props}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_account_no6932b, setbeneficiary_account_no6932b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_account_no6932bProps, setbeneficiary_account_no6932bProps}= useContext(TotalContext) as TotalContextProps;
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
    'GroupBeneficiaryGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "53b243cbd3fd5eac73973f888c726db8");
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
    setbeneficiary_group26db8Props((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("beeficiary_header_text")){
        setbeeficiary_header_textd5f91((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(beeficiary_header_textd5f91?.isDisabled==null)
      {
        setbeeficiary_header_textd5f91((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("guarantee_sub_header_text")){
        setguarantee_sub_header_text52db0((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(guarantee_sub_header_text52db0?.isDisabled==null)
      {
        setguarantee_sub_header_text52db0((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("beneficiary_name")){
        setbeneficiary_name3d657((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(beneficiary_name3d657?.isDisabled==null)
      {
        setbeneficiary_name3d657((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("beneficiary_address")){
        setbeneficiary_address57279((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(beneficiary_address57279?.isDisabled==null)
      {
        setbeneficiary_address57279((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("beneficiary_country")){
        setbeneficiary_country9f7f7((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(beneficiary_country9f7f7?.isDisabled==null)
      {
        setbeneficiary_country9f7f7((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("beneficiary_account_no")){
        setbeneficiary_account_no6932b((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(beneficiary_account_no6932b?.isDisabled==null)
      {
        setbeneficiary_account_no6932b((pre:any)=>({...pre,isDisabled:false}));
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
        codeStates['beeficiary_header_text'] = beeficiary_header_textd5f91,
        codeStates['setbeeficiary_header_text'] = setbeeficiary_header_textd5f91,
        codeStates['beeficiary_header_textd5f91'] = beeficiary_header_textd5f91Props,
        codeStates['setbeeficiary_header_textd5f91'] = setbeeficiary_header_textd5f91Props,
        codeStates['guarantee_sub_header_text'] = guarantee_sub_header_text52db0,
        codeStates['setguarantee_sub_header_text'] = setguarantee_sub_header_text52db0,
        codeStates['guarantee_sub_header_text52db0'] = guarantee_sub_header_text52db0Props,
        codeStates['setguarantee_sub_header_text52db0'] = setguarantee_sub_header_text52db0Props,
        codeStates['beneficiary_name'] = beneficiary_name3d657,
        codeStates['setbeneficiary_name'] = setbeneficiary_name3d657,
        codeStates['beneficiary_name3d657'] = beneficiary_name3d657Props,
        codeStates['setbeneficiary_name3d657'] = setbeneficiary_name3d657Props,
        codeStates['beneficiary_address'] = beneficiary_address57279,
        codeStates['setbeneficiary_address'] = setbeneficiary_address57279,
        codeStates['beneficiary_address57279'] = beneficiary_address57279Props,
        codeStates['setbeneficiary_address57279'] = setbeneficiary_address57279Props,
        codeStates['beneficiary_country'] = beneficiary_country9f7f7,
        codeStates['setbeneficiary_country'] = setbeneficiary_country9f7f7,
        codeStates['beneficiary_country9f7f7'] = beneficiary_country9f7f7Props,
        codeStates['setbeneficiary_country9f7f7'] = setbeneficiary_country9f7f7Props,
        codeStates['beneficiary_account_no'] = beneficiary_account_no6932b,
        codeStates['setbeneficiary_account_no'] = setbeneficiary_account_no6932b,
        codeStates['beneficiary_account_no6932b'] = beneficiary_account_no6932bProps,
        codeStates['setbeneficiary_account_no6932b'] = setbeneficiary_account_no6932bProps,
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

    codeExecution(code,codeStates);
    } 
  }

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(beneficiary_group26db8Props?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setbeneficiary_group26db8Props((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setbeeficiary_header_textd5f91((pre:any)=>({...pre,isDisabled:null}));
      // setguarantee_sub_header_text52db0((pre:any)=>({...pre,isDisabled:null}));
      // setbeneficiary_name3d657((pre:any)=>({...pre,isDisabled:null}));
      // setbeneficiary_address57279((pre:any)=>({...pre,isDisabled:null}));
      // setbeneficiary_country9f7f7((pre:any)=>({...pre,isDisabled:null}));
      // setbeneficiary_account_no6932b((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = beneficiary_group26db8Props?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = beneficiary_group26db8Props?.isDisabled === true;
      setbeeficiary_header_textd5f91((pre:any)=>({...pre,isDisabled:disabled}));
      setguarantee_sub_header_text52db0((pre:any)=>({...pre,isDisabled:disabled}));
      setbeneficiary_name3d657((pre:any)=>({...pre,isDisabled:disabled}));
      setbeneficiary_address57279((pre:any)=>({...pre,isDisabled:disabled}));
      setbeneficiary_country9f7f7((pre:any)=>({...pre,isDisabled:disabled}));
      setbeneficiary_account_no6932b((pre:any)=>({...pre,isDisabled:disabled}));
},[beneficiary_group26db8Props?.isDisabled, beneficiary_group26db8Props?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "53b243cbd3fd5eac73973f888c726db8");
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
        codeStates['beeficiary_header_text'] = beeficiary_header_textd5f91,
        codeStates['setbeeficiary_header_text'] = setbeeficiary_header_textd5f91,
        codeStates['beeficiary_header_textd5f91'] = beeficiary_header_textd5f91Props,
        codeStates['setbeeficiary_header_textd5f91'] = setbeeficiary_header_textd5f91Props,
        codeStates['guarantee_sub_header_text'] = guarantee_sub_header_text52db0,
        codeStates['setguarantee_sub_header_text'] = setguarantee_sub_header_text52db0,
        codeStates['guarantee_sub_header_text52db0'] = guarantee_sub_header_text52db0Props,
        codeStates['setguarantee_sub_header_text52db0'] = setguarantee_sub_header_text52db0Props,
        codeStates['beneficiary_name'] = beneficiary_name3d657,
        codeStates['setbeneficiary_name'] = setbeneficiary_name3d657,
        codeStates['beneficiary_name3d657'] = beneficiary_name3d657Props,
        codeStates['setbeneficiary_name3d657'] = setbeneficiary_name3d657Props,
        codeStates['beneficiary_address'] = beneficiary_address57279,
        codeStates['setbeneficiary_address'] = setbeneficiary_address57279,
        codeStates['beneficiary_address57279'] = beneficiary_address57279Props,
        codeStates['setbeneficiary_address57279'] = setbeneficiary_address57279Props,
        codeStates['beneficiary_country'] = beneficiary_country9f7f7,
        codeStates['setbeneficiary_country'] = setbeneficiary_country9f7f7,
        codeStates['beneficiary_country9f7f7'] = beneficiary_country9f7f7Props,
        codeStates['setbeneficiary_country9f7f7'] = setbeneficiary_country9f7f7Props,
        codeStates['beneficiary_account_no'] = beneficiary_account_no6932b,
        codeStates['setbeneficiary_account_no'] = setbeneficiary_account_no6932b,
        codeStates['beneficiary_account_no6932b'] = beneficiary_account_no6932bProps,
        codeStates['setbeneficiary_account_no6932b'] = setbeneficiary_account_no6932bProps,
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
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const beneficiary_group26db8Ref = useRef<any>(null);
  const handleClearSearch = () => {
    beneficiary_group26db8Ref.current?.setSearchParams();
    beneficiary_group26db8Ref.current?.handleSearch({});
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
        !Array.isArray(beneficiary_group26db8) &&
        Object.keys(beneficiary_group26db8)?.length > 0
      ) {
        setbeneficiary_group26db8({})
        setbeneficiary_group26db8Props((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [beneficiary_group26db8Props?.refresh])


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
        gridRow: '8 / 72',
      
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
          setbgcustomerform_v1((pre:any)=>({...pre,_selectedGroup_:"beneficiary_group"}))
        }}
    >
          {allowedControls.includes("beeficiary_header_text") ?<Textbeeficiary_header_text   /* d5f91 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("guarantee_sub_header_text") ?<Textguarantee_sub_header_text   /* 52db0 */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("beneficiary_name") ?<TextInputbeneficiary_name   /* 3d657 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("beneficiary_address") ?<TextInputbeneficiary_address   /* 57279 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("beneficiary_country") ?<Dropdownbeneficiary_country   /* 9f7f7 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("beneficiary_account_no") ?<TextInputbeneficiary_account_no   /* 6932b */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupbeneficiary_group
