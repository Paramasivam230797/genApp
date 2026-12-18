'use client'
import React,{ useContext,useEffect,useState,useRef } from "react";
import { AxiosService } from '@/app/components/axiosService';
import { te_refreshDto,api_paginationDto } from '@/app/interfaces/interfaces';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { TotalContext, TotalContextProps } from "../globalContext";
import decodeToken from "../components/decodeToken";
import { useRouter } from 'next/navigation';
import { useTheme } from '@/hooks/useTheme';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode } from "@/types/global";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import clsx from "clsx";
import dynamic from 'next/dynamic';
import { useGlobal } from '@/context/GlobalContext'
import { logout } from "@/app/components/utils";  
import { getPublicEnv } from "@/app/components/public-env";

const Groupoverall_group = dynamic(() => import("./Groupoverall_group/Groupoverall_group"), { ssr: false });

export default function PageBgcustomerformV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Administrator": {
    "blockedGroups": []
  },
  "Auditor": {
    "blockedGroups": []
  },
  "Branch Officer": {
    "blockedGroups": []
  },
  "CASA Officer": {
    "blockedGroups": []
  },
  "CIF Officer": {
    "blockedGroups": []
  },
  "Credit Officer": {
    "blockedGroups": []
  },
  "FD Officer": {
    "blockedGroups": []
  },
  "KYC Officer": {
    "blockedGroups": []
  },
  "Relationship Manager": {
    "blockedGroups": []
  },
  "Trade Operation": {
    "blockedGroups": []
  }
};
  let code : string = "";
  const routes : AppRouterInstance = useRouter();
  const toast : Function = useInfoMsg();
  const [primaryTableData, setPrimaryTableData] = useState<PrimaryTableData>({primaryKey:"",value:"",compName:""});
  const [checkToAdd, setCheckToAdd] = useState<Record<string, any>>({});
  const allRuleData:any={
  "overall_group": {},
  "overall_bgi_tab_group": {},
  "your_details_tab_header": {},
  "your_details_overall_tab_group": {
    "about_header_text": {
      "show": false
    },
    "about_sub_header_text": {
      "show": false
    },
    "bt_back": {
      "show": false
    },
    "bt_next_who_its_for": {
      "show": false
    },
    "hand_back_text": {
      "show": false
    },
    "step_one_text": {
      "show": false
    }
  },
  "your_details_group": {
    "about_header_text": {
      "show": false
    },
    "agealert_customwidget": {
      "show": false
    },
    "details_sub_header_text": {
      "show": false
    },
    "full_name": {
      "show": false
    },
    "new_text": {
      "show": false
    },
    "date_of_birth": {
      "show": false
    },
    "pan_enc": {
      "show": false
    },
    "apply_text": {
      "show": false
    },
    "mobile_no": {
      "show": false
    },
    "email": {
      "show": false
    },
    "sms_update_text": {
      "show": false
    },
    "email_update_text": {
      "show": false
    },
    "address_dtl": {
      "show": false
    }
  },
  "about_the_guarentee_group": {},
  "guarantee_group": {
    "guarantee_text": {
      "show": false
    },
    "for_what_text": {
      "show": false
    },
    "guarantee_new_text": {
      "show": false
    },
    "guarantee_type": {
      "show": false
    },
    "currency": {
      "show": false
    },
    "bg_amount": {
      "show": false
    },
    "purpose": {
      "show": false
    },
    "contract_no": {
      "show": false
    },
    "contract_date": {
      "show": false
    }
  },
  "who_its_for_tab_header": {},
  "who_its_for_overall_tab_group": {
    "guarantee_header_text": {
      "show": false
    },
    "bt_back_yours_details": {
      "show": false
    },
    "bt_next_dates_and_security": {
      "show": false
    },
    "whos_hand_back_text": {
      "show": false
    },
    "step_two_text": {
      "show": false
    }
  },
  "beneficiary_group": {
    "beeficiary_header_text": {
      "show": false
    },
    "guarantee_sub_header_text": {
      "show": false
    },
    "beneficiary_name": {
      "show": false
    },
    "beneficiary_address": {
      "show": false
    },
    "beneficiary_country": {
      "show": false
    },
    "beneficiary_account_no": {
      "show": false
    }
  },
  "bank_group": {
    "bank_header_text": {
      "show": false
    },
    "bank_sub_header_text": {
      "show": false
    },
    "beneficiary_bank_name": {
      "show": false
    },
    "bank_code_type": {
      "show": false
    },
    "code_text": {
      "show": false
    },
    "beneficiary_bank_address": {
      "show": false
    }
  },
  "dates_and_security_tab_header": {},
  "dates_sec_overall_tab_group": {
    "how_long_header_text": {
      "show": false
    },
    "bt_back_dates_and_security": {
      "show": false
    },
    "bt_next_working_and_documents": {
      "show": false
    },
    "date_hand_back": {
      "show": false
    },
    "step_three_text": {
      "show": false
    }
  },
  "how_long_group": {
    "duration_header_text": {
      "show": false
    },
    "duration_sub_header_text": {
      "show": false
    },
    "valid_new_text": {
      "show": false
    },
    "valid_until_date": {
      "show": false
    },
    "claim_date": {
      "show": false
    },
    "expiry_text": {
      "show": false
    },
    "valid_text": {
      "show": false
    },
    "place_of_expiry": {
      "show": false
    }
  },
  "security_sub_group": {
    "new_text": {
      "show": false
    },
    "security_text": {
      "show": false
    },
    "security_sub_header_text": {
      "show": false
    }
  },
  "security_group": {
    "savings_current_text": {
      "show": false
    },
    "savings_current_sub_text": {
      "show": false
    }
  },
  "deposit_group": {
    "deposit_text": {
      "show": false
    },
    "deposit_sub_text": {
      "show": false
    }
  },
  "fd_group": {
    "fd_text": {
      "show": false
    },
    "fd_sub_text": {
      "show": false
    }
  },
  "working_and_document_tab_header": {},
  "working_doc_overall_tab_group": {
    "guarantee_docx": {
      "show": false
    },
    "bt_back_working_and_documents": {
      "show": false
    },
    "bt_next_confirm_and_sign": {
      "show": false
    },
    "step_four_text": {
      "show": false
    },
    "work_hand_back_text": {
      "show": false
    }
  },
  "guarantee_docx_group": {
    "guarantee_wording": {
      "show": false
    },
    "guarantee_word": {
      "show": false
    },
    "additional_info": {
      "show": false
    }
  },
  "wording": {
    "guarantee_wording": {
      "show": false
    }
  },
  "proof_group": {
    "your_id_text": {
      "show": false
    },
    "id_doc_sub_text": {
      "show": false
    },
    "pan_new_text": {
      "show": false
    },
    "pan_card_text": {
      "show": false
    },
    "pan_doc_upload_panel": {
      "show": false
    },
    "mb_text": {
      "show": false
    },
    "aadhar_new_text": {
      "show": false
    },
    "aadhaar_text": {
      "show": false
    },
    "aadhaar_doc_upload_panel": {
      "show": false
    },
    "aadhaar_mb_text": {
      "show": false
    },
    "proof_text": {
      "show": false
    },
    "photo_text": {
      "show": false
    },
    "photo_doc_upload_panel": {
      "show": false
    },
    "photo_mb_text": {
      "show": false
    }
  },
  "original_group": {
    "original_text": {
      "show": false
    },
    "original_sub_text": {
      "show": false
    }
  },
  "guarantee_doc_group": {
    "guarantee_text": {
      "show": false
    },
    "contract_text": {
      "show": false
    },
    "tender_text": {
      "show": false
    },
    "contract_doc_upload_panel": {
      "show": false
    },
    "tender_mb_text": {
      "show": false
    },
    "format_text": {
      "show": false
    },
    "beneficiary_doc_upload_panel": {
      "show": false
    },
    "format_mb_text": {
      "show": false
    }
  },
  "confirm_and_signs_tab_header": {},
  "confirm_signs_overall_tab_group": {
    "check_text": {
      "show": false
    },
    "bt_back_confirm_and_sign": {
      "show": false
    },
    "bt_next_finish": {
      "show": false
    },
    "hand_back_staff_text": {
      "show": false
    },
    "step_five_five": {
      "show": false
    }
  },
  "amount_group": {
    "amount_new_text": {
      "show": false
    },
    "amount_header_text": {
      "show": false
    },
    "amount_sub_text": {
      "show": false
    },
    "margin_text": {
      "show": false
    },
    "margin_percentage": {
      "show": false
    },
    "margin_amount_inr": {
      "show": false
    },
    "divider": {
      "show": false
    },
    "bg_commission_text": {
      "show": false
    },
    "bg_sub_text": {
      "show": false
    },
    "est_commission_inr": {
      "show": false
    },
    "sub_divider": {
      "show": false
    },
    "total_deposit_text": {
      "show": false
    },
    "example_text": {
      "show": false
    },
    "est_total_deposit_inr": {
      "show": false
    },
    "confirmation": {
      "show": false
    }
  },
  "further_group": {
    "what_happens_text": {
      "show": false
    },
    "what_happens_sub_header_text": {
      "show": false
    }
  },
  "application_no_group": {
    "application_no_text": {
      "show": false
    },
    "application_no_sub_text": {
      "show": false
    }
  },
  "credit_group": {
    "credit_text": {
      "show": false
    },
    "credit_sub_text": {
      "show": false
    }
  },
  "account_group": {
    "accoun_text": {
      "show": false
    },
    "account_sub_text": {
      "show": false
    }
  },
  "fd_open_group": {
    "fd_open_text": {
      "show": false
    },
    "fd_open_sub_text": {
      "show": false
    }
  },
  "declaration_group": {
    "declaration_text": {
      "show": false
    },
    "on_screen_r_text": {
      "show": false
    },
    "terms_accepted": {
      "show": false
    },
    "confirm_new_text": {
      "show": false
    },
    "confirm_text": {
      "show": false
    },
    "agree_text": {
      "show": false
    },
    "account_consent": {
      "show": false
    },
    "agree_new_text": {
      "show": false
    },
    "sign_txt": {
      "show": false
    },
    "bt_clear": {
      "show": false
    },
    "signature": {
      "show": false
    }
  }
}
  const { token } = useGlobal();
  const decodedTokenObj: DecodedToken = decodeToken(token);
  const screenName:string = "customer form";
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refetch, setRefetch} = useContext(TotalContext) as TotalContextProps;
  const { encAppFalg,setEncAppFalg}= useContext(TotalContext) as TotalContextProps;
  const {lockedData, setLockedData} = useContext(TotalContext) as TotalContextProps;
  const [tableData, setTableData] = useState<any[]>([]);  
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const {bgcustomerform_v1, setbgcustomerform_v1} = useContext(TotalContext) as TotalContextProps;
  const {bgcustomerform_v1Props, setbgcustomerform_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkoverall_group,setCheckoverall_group,]=useState<boolean>(false);
  const [checkyour_details_overall_tab_group,setCheckyour_details_overall_tab_group,]=useState<boolean>(false);
  const [checkyour_details_group,setCheckyour_details_group,]=useState<boolean>(false);
  const [checkabout_the_guarentee_group,setCheckabout_the_guarentee_group,]=useState<boolean>(false);
  const [checkguarantee_group,setCheckguarantee_group,]=useState<boolean>(false);
  const [checkwho_its_for_overall_tab_group,setCheckwho_its_for_overall_tab_group,]=useState<boolean>(false);
  const [checkbeneficiary_group,setCheckbeneficiary_group,]=useState<boolean>(false);
  const [checkbank_group,setCheckbank_group,]=useState<boolean>(false);
  const [checkdates_sec_overall_tab_group,setCheckdates_sec_overall_tab_group,]=useState<boolean>(false);
  const [checkhow_long_group,setCheckhow_long_group,]=useState<boolean>(false);
  const [checksecurity_sub_group,setChecksecurity_sub_group,]=useState<boolean>(false);
  const [checksecurity_group,setChecksecurity_group,]=useState<boolean>(false);
  const [checkdeposit_group,setCheckdeposit_group,]=useState<boolean>(false);
  const [checkfd_group,setCheckfd_group,]=useState<boolean>(false);
  const [checkworking_doc_overall_tab_group,setCheckworking_doc_overall_tab_group,]=useState<boolean>(false);
  const [checkguarantee_docx_group,setCheckguarantee_docx_group,]=useState<boolean>(false);
  const [checkwording,setCheckwording,]=useState<boolean>(false);
  const [checkproof_group,setCheckproof_group,]=useState<boolean>(false);
  const [checkoriginal_group,setCheckoriginal_group,]=useState<boolean>(false);
  const [checkguarantee_doc_group,setCheckguarantee_doc_group,]=useState<boolean>(false);
  const [checkconfirm_signs_overall_tab_group,setCheckconfirm_signs_overall_tab_group,]=useState<boolean>(false);
  const [checkamount_group,setCheckamount_group,]=useState<boolean>(false);
  const [checkfurther_group,setCheckfurther_group,]=useState<boolean>(false);
  const [checkapplication_no_group,setCheckapplication_no_group,]=useState<boolean>(false);
  const [checkcredit_group,setCheckcredit_group,]=useState<boolean>(false);
  const [checkaccount_group,setCheckaccount_group,]=useState<boolean>(false);
  const [checkfd_open_group,setCheckfd_open_group,]=useState<boolean>(false);
  const [checkdeclaration_group,setCheckdeclaration_group,]=useState<boolean>(false);
  const {overall_groupaf7ea, setoverall_groupaf7ea} = useContext(TotalContext) as TotalContextProps;
  const {your_details_overall_tab_group68f1c, setyour_details_overall_tab_group68f1c} = useContext(TotalContext) as TotalContextProps;
  const {your_details_group3132b, setyour_details_group3132b} = useContext(TotalContext) as TotalContextProps;
  const {about_the_guarentee_groupea51f, setabout_the_guarentee_groupea51f} = useContext(TotalContext) as TotalContextProps;
  const {guarantee_group70efb, setguarantee_group70efb} = useContext(TotalContext) as TotalContextProps;
  const {who_its_for_overall_tab_group7daff, setwho_its_for_overall_tab_group7daff} = useContext(TotalContext) as TotalContextProps;
  const {beneficiary_group26db8, setbeneficiary_group26db8} = useContext(TotalContext) as TotalContextProps;
  const {bank_groupcb2ee, setbank_groupcb2ee} = useContext(TotalContext) as TotalContextProps;
  const {dates_sec_overall_tab_group7305b, setdates_sec_overall_tab_group7305b} = useContext(TotalContext) as TotalContextProps;
  const {how_long_group6cc74, sethow_long_group6cc74} = useContext(TotalContext) as TotalContextProps;
  const {security_sub_group82dde, setsecurity_sub_group82dde} = useContext(TotalContext) as TotalContextProps;
  const {security_groupaa8f9, setsecurity_groupaa8f9} = useContext(TotalContext) as TotalContextProps;
  const {deposit_group473e9, setdeposit_group473e9} = useContext(TotalContext) as TotalContextProps;
  const {fd_group66329, setfd_group66329} = useContext(TotalContext) as TotalContextProps;
  const {working_doc_overall_tab_groupaf67c, setworking_doc_overall_tab_groupaf67c} = useContext(TotalContext) as TotalContextProps;
  const {guarantee_docx_group5c825, setguarantee_docx_group5c825} = useContext(TotalContext) as TotalContextProps;
  const {wordingd670b, setwordingd670b} = useContext(TotalContext) as TotalContextProps;
  const {proof_group3fc79, setproof_group3fc79} = useContext(TotalContext) as TotalContextProps;
  const {original_group2e3d4, setoriginal_group2e3d4} = useContext(TotalContext) as TotalContextProps;
  const {guarantee_doc_group5b8e7, setguarantee_doc_group5b8e7} = useContext(TotalContext) as TotalContextProps;
  const {confirm_signs_overall_tab_groupf822f, setconfirm_signs_overall_tab_groupf822f} = useContext(TotalContext) as TotalContextProps;
  const {amount_groupcccc6, setamount_groupcccc6} = useContext(TotalContext) as TotalContextProps;
  const {further_group17691, setfurther_group17691} = useContext(TotalContext) as TotalContextProps;
  const {application_no_groupe3457, setapplication_no_groupe3457} = useContext(TotalContext) as TotalContextProps;
  const {credit_group7e103, setcredit_group7e103} = useContext(TotalContext) as TotalContextProps;
  const {account_group104ca, setaccount_group104ca} = useContext(TotalContext) as TotalContextProps;
  const {fd_open_groupb1133, setfd_open_groupb1133} = useContext(TotalContext) as TotalContextProps;
  const {declaration_group74c14, setdeclaration_group74c14} = useContext(TotalContext) as TotalContextProps;
  const {overall_bgi_tab_group3c8b8, setoverall_bgi_tab_group3c8b8} = useContext(TotalContext) as TotalContextProps;
  const {dfd_guaranteetypedfd_v1Props, setdfd_guaranteetypedfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_countrydfd_v1Props, setdfd_countrydfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_currencydfd_v1Props, setdfd_currencydfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [controlData, setControlData] = useState<any>({});
  const [groupData, setGroupData] = useState<any>({});
  const encryptionFlagPage: boolean = false|| encAppFalg.flag;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encAppFalg.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encAppFalg.method;
  let encryptionFlagPageData : EncryptionFlagPageData ={
    "flag":encryptionFlagPage,
    "dpd":encryptionDpd,
    "method":encryptionMethod
  }
  const [paginationDetails, setpaginationDetails] = useState<Record<string, any>>({});
  const [paginationData,setPaginationData]=useState<PaginationData>({count:10,page:1})
    const prevRefreshRef = useRef<any>({
      guaranteetypedfd_v1:false,
      countrydfd_v1:false,
      currencydfd_v1:false,
    });
    async function guaranteetypedfd_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let guaranteetypedfd_v1Body:te_refreshDto={
          key: "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:guaranteeTypeDfd:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          guaranteetypedfd_v1Body["dpdKey"] = encryptionDpd;
          guaranteetypedfd_v1Body["method"] = encryptionMethod;
        }
        if(bgcustomerform_v1Props.length > 0){
          for(let i=0;i< bgcustomerform_v1Props.length;i++){
            if(bgcustomerform_v1Props[i].DFDkey == "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:guaranteeTypeDfd:AFVK:v1"){
              // delete bgcustomerform_v1Props[i].DFDkey;
              let temp=structuredClone(bgcustomerform_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          guaranteetypedfd_v1Body['filterData'] = filterData;
        }
        const guaranteetypedfd_v1Data:any=await AxiosService.post("/te/eventEmitter",guaranteetypedfd_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=guaranteetypedfd_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(guaranteetypedfd_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_guaranteetypedfd_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_guaranteetypedfd_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (guaranteetypedfd_v1Data?.data?.dataset) {
           setdfd_guaranteetypedfd_v1Props(
              Array.isArray(guaranteetypedfd_v1Data?.data?.dataset?.data)
                 ? guaranteetypedfd_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_guaranteetypedfd_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.guaranteetypedfd_v1) {
      guaranteetypedfd_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.guaranteetypedfd_v1= true
  },[refetch?.guaranteetypedfd_v1])
    async function countrydfd_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let countrydfd_v1Body:te_refreshDto={
          key: "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:countryDfd:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          countrydfd_v1Body["dpdKey"] = encryptionDpd;
          countrydfd_v1Body["method"] = encryptionMethod;
        }
        if(bgcustomerform_v1Props.length > 0){
          for(let i=0;i< bgcustomerform_v1Props.length;i++){
            if(bgcustomerform_v1Props[i].DFDkey == "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:countryDfd:AFVK:v1"){
              // delete bgcustomerform_v1Props[i].DFDkey;
              let temp=structuredClone(bgcustomerform_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          countrydfd_v1Body['filterData'] = filterData;
        }
        const countrydfd_v1Data:any=await AxiosService.post("/te/eventEmitter",countrydfd_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=countrydfd_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(countrydfd_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_countrydfd_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_countrydfd_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (countrydfd_v1Data?.data?.dataset) {
           setdfd_countrydfd_v1Props(
              Array.isArray(countrydfd_v1Data?.data?.dataset?.data)
                 ? countrydfd_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_countrydfd_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.countrydfd_v1) {
      countrydfd_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.countrydfd_v1= true
  },[refetch?.countrydfd_v1])
    async function currencydfd_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let currencydfd_v1Body:te_refreshDto={
          key: "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:currencyDfd:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          currencydfd_v1Body["dpdKey"] = encryptionDpd;
          currencydfd_v1Body["method"] = encryptionMethod;
        }
        if(bgcustomerform_v1Props.length > 0){
          for(let i=0;i< bgcustomerform_v1Props.length;i++){
            if(bgcustomerform_v1Props[i].DFDkey == "CK:CT003:FNGK:AF:FNK:DF-DFD:CATK:BG:AFGK:BG:AFK:currencyDfd:AFVK:v1"){
              // delete bgcustomerform_v1Props[i].DFDkey;
              let temp=structuredClone(bgcustomerform_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          currencydfd_v1Body['filterData'] = filterData;
        }
        const currencydfd_v1Data:any=await AxiosService.post("/te/eventEmitter",currencydfd_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=currencydfd_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(currencydfd_v1Data?.data?.dataset === 'Bulk Data Processing'){
          if(filterData.length>0){
            const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1,
          filterData:filterData
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_currencydfd_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_currencydfd_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (currencydfd_v1Data?.data?.dataset) {
           setdfd_currencydfd_v1Props(
              Array.isArray(currencydfd_v1Data?.data?.dataset?.data)
                 ? currencydfd_v1Data?.data.dataset.data.map((obj: any) =>
                  Object.fromEntries(
                    Object.entries(obj || {}).map(([key, value]) => [
                      key.toLowerCase(),
                      value
                    ])
                  )
                )
              : []
          );   
        }else{
         //////////////
        

        const api_paginationBody: api_paginationDto = {
          key: dstKey,
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        // if(encryptionFlagCont) {
        // api_paginationBody["dpdKey"] = encryptionDpd
        // api_paginationBody["method"] = encryptionMethod
        // }
        const api_paginationData:any = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_paginationData?.data?.error == true) {
          toast(api_paginationData?.data?.errorDetails?.message, 'danger')
          return
        }
        setdfd_currencydfd_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.currencydfd_v1) {
      currencydfd_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.currencydfd_v1= true
  },[refetch?.currencydfd_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    setbgcustomerform_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCustomerForm:AFVK:v1"
        }
      : { key: "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCustomerForm:AFVK:v1" }
    const encryptionFlagPageData: EncryptionFlagPageData = {
      flag: encryptionFlagPage,
      dpd: encryptionDpd,
      method: encryptionMethod
    }
    // fetchBatchData, introspect and myAccount-for-client don't depend on one
    // another's results — only programmain_v1DFD (below) needs the pagination
    // value that comes out of fetchBatchData. Run all three concurrently
    // instead of one after another. Each call is caught locally so one
    // failure doesn't swallow the other two responses (Promise.all rejects
    // on the first rejection otherwise).
    const [data, myAccountRes]: [any, any] = await Promise.all([
      fetchBatchData(
        'CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCustomerForm:AFVK:v1',
        [user],
        'pageBgcustomerformV1',
        token,
        encryptionFlagPageData
      ),
      token
        ? AxiosService.get("/UF/myAccount-for-client", {
            headers: { Authorization: `Bearer ${token}` },
            params: introspectParams
          }).catch((err: any) => ({ __error: err }))
        : Promise.resolve(null)
    ])
    const orchestrationData: any = data.pageData
    setGroupData(data.groupData || {});
    setControlData(data.controlData || {});
    const security:string = orchestrationData?.security;
    const allowedGroup: AllowedGroupNode[] = orchestrationData?.allowedGroup||[];
    code = orchestrationData?.code;
    const pagination:any = orchestrationData?.action?.pagination;
    setpaginationDetails({
      page: +orchestrationData?.action?.pagination?.page || 0,
      pageSize: +orchestrationData?.action?.pagination?.count || 0
    })
    if("artfactPFRule" in orchestrationData && orchestrationData?.artfactPFRule?.nodes?.length>0){
      await handleArtfactRule(orchestrationData?.artfactPFRule,{...decodedTokenObj},allRuleData)  
    }
    if (token) {
      const basePath = getPublicEnv('NEXT_PUBLIC_BASE_PATH');
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:BG:AFGK:BG:AFK:bgCustomerForm:AFVK:v1`)
      if (!res.ok) {
        logout(token)
        return
      }
      //routes.refresh()

      try {
        if (myAccountRes?.__error) throw myAccountRes.__error;
        if( user != "" && user != null){
          setAccessProfile([user]);
        }
        try{
    await guaranteetypedfd_v1DFD(pagination)
    await countrydfd_v1DFD(pagination)
    await currencydfd_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'overall_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckoverall_group(true)
            }
            if(nodes?.groupName == 'your_details_overall_tab_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckyour_details_overall_tab_group(true)
            }
            if(nodes?.groupName == 'your_details_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckyour_details_group(true)
            }
            if(nodes?.groupName == 'about_the_guarentee_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckabout_the_guarentee_group(true)
            }
            if(nodes?.groupName == 'guarantee_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckguarantee_group(true)
            }
            if(nodes?.groupName == 'who_its_for_overall_tab_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwho_its_for_overall_tab_group(true)
            }
            if(nodes?.groupName == 'beneficiary_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckbeneficiary_group(true)
            }
            if(nodes?.groupName == 'bank_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckbank_group(true)
            }
            if(nodes?.groupName == 'dates_sec_overall_tab_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdates_sec_overall_tab_group(true)
            }
            if(nodes?.groupName == 'how_long_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckhow_long_group(true)
            }
            if(nodes?.groupName == 'security_sub_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecksecurity_sub_group(true)
            }
            if(nodes?.groupName == 'security_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecksecurity_group(true)
            }
            if(nodes?.groupName == 'deposit_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdeposit_group(true)
            }
            if(nodes?.groupName == 'fd_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfd_group(true)
            }
            if(nodes?.groupName == 'working_doc_overall_tab_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckworking_doc_overall_tab_group(true)
            }
            if(nodes?.groupName == 'guarantee_docx_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckguarantee_docx_group(true)
            }
            if(nodes?.groupName == 'wording' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckwording(true)
            }
            if(nodes?.groupName == 'proof_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckproof_group(true)
            }
            if(nodes?.groupName == 'original_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckoriginal_group(true)
            }
            if(nodes?.groupName == 'guarantee_doc_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckguarantee_doc_group(true)
            }
            if(nodes?.groupName == 'confirm_signs_overall_tab_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckconfirm_signs_overall_tab_group(true)
            }
            if(nodes?.groupName == 'amount_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckamount_group(true)
            }
            if(nodes?.groupName == 'further_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfurther_group(true)
            }
            if(nodes?.groupName == 'application_no_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckapplication_no_group(true)
            }
            if(nodes?.groupName == 'credit_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcredit_group(true)
            }
            if(nodes?.groupName == 'account_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckaccount_group(true)
            }
            if(nodes?.groupName == 'fd_open_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfd_open_group(true)
            }
            if(nodes?.groupName == 'declaration_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdeclaration_group(true)
            }
          })
          }
           }catch(err:any)
          {
            if( typeof err =='string')
              toast(err, 'danger');
            else
              toast(err?.response?.data?.message, 'danger');
          }
        /////////
        //Code Execution
        if (code !="" ) {
          let codeStates: Record<string, any> = {}
          codeStates['overall_group'] = overall_groupaf7ea;
          codeStates['setoverall_group'] = setoverall_groupaf7ea;
          codeStates['your_details_overall_tab_group'] = your_details_overall_tab_group68f1c;
          codeStates['setyour_details_overall_tab_group'] = setyour_details_overall_tab_group68f1c;
          codeStates['your_details_group'] = your_details_group3132b;
          codeStates['setyour_details_group'] = setyour_details_group3132b;
          codeStates['about_the_guarentee_group'] = about_the_guarentee_groupea51f;
          codeStates['setabout_the_guarentee_group'] = setabout_the_guarentee_groupea51f;
          codeStates['guarantee_group'] = guarantee_group70efb;
          codeStates['setguarantee_group'] = setguarantee_group70efb;
          codeStates['who_its_for_overall_tab_group'] = who_its_for_overall_tab_group7daff;
          codeStates['setwho_its_for_overall_tab_group'] = setwho_its_for_overall_tab_group7daff;
          codeStates['beneficiary_group'] = beneficiary_group26db8;
          codeStates['setbeneficiary_group'] = setbeneficiary_group26db8;
          codeStates['bank_group'] = bank_groupcb2ee;
          codeStates['setbank_group'] = setbank_groupcb2ee;
          codeStates['dates_sec_overall_tab_group'] = dates_sec_overall_tab_group7305b;
          codeStates['setdates_sec_overall_tab_group'] = setdates_sec_overall_tab_group7305b;
          codeStates['how_long_group'] = how_long_group6cc74;
          codeStates['sethow_long_group'] = sethow_long_group6cc74;
          codeStates['security_sub_group'] = security_sub_group82dde;
          codeStates['setsecurity_sub_group'] = setsecurity_sub_group82dde;
          codeStates['security_group'] = security_groupaa8f9;
          codeStates['setsecurity_group'] = setsecurity_groupaa8f9;
          codeStates['deposit_group'] = deposit_group473e9;
          codeStates['setdeposit_group'] = setdeposit_group473e9;
          codeStates['fd_group'] = fd_group66329;
          codeStates['setfd_group'] = setfd_group66329;
          codeStates['working_doc_overall_tab_group'] = working_doc_overall_tab_groupaf67c;
          codeStates['setworking_doc_overall_tab_group'] = setworking_doc_overall_tab_groupaf67c;
          codeStates['guarantee_docx_group'] = guarantee_docx_group5c825;
          codeStates['setguarantee_docx_group'] = setguarantee_docx_group5c825;
          codeStates['wording'] = wordingd670b;
          codeStates['setwording'] = setwordingd670b;
          codeStates['proof_group'] = proof_group3fc79;
          codeStates['setproof_group'] = setproof_group3fc79;
          codeStates['original_group'] = original_group2e3d4;
          codeStates['setoriginal_group'] = setoriginal_group2e3d4;
          codeStates['guarantee_doc_group'] = guarantee_doc_group5b8e7;
          codeStates['setguarantee_doc_group'] = setguarantee_doc_group5b8e7;
          codeStates['confirm_signs_overall_tab_group'] = confirm_signs_overall_tab_groupf822f;
          codeStates['setconfirm_signs_overall_tab_group'] = setconfirm_signs_overall_tab_groupf822f;
          codeStates['amount_group'] = amount_groupcccc6;
          codeStates['setamount_group'] = setamount_groupcccc6;
          codeStates['further_group'] = further_group17691;
          codeStates['setfurther_group'] = setfurther_group17691;
          codeStates['application_no_group'] = application_no_groupe3457;
          codeStates['setapplication_no_group'] = setapplication_no_groupe3457;
          codeStates['credit_group'] = credit_group7e103;
          codeStates['setcredit_group'] = setcredit_group7e103;
          codeStates['account_group'] = account_group104ca;
          codeStates['setaccount_group'] = setaccount_group104ca;
          codeStates['fd_open_group'] = fd_open_groupb1133;
          codeStates['setfd_open_group'] = setfd_open_groupb1133;
          codeStates['declaration_group'] = declaration_group74c14;
          codeStates['setdeclaration_group'] = setdeclaration_group74c14;
          const { codeExecution } = await import("../utils/codeExecution");
          codeExecution(code,codeStates);
        }   
        setInitialLoad(true);        
      } catch (err: any) {
        toast(err?.message, 'danger');
      }
    
    }else{
      toast('token not found','danger');
    }    
  }
  const handleClick = (): void => {
    routes.push("/customer_form_v1");
  }
  const handleOnload = (): void => {
  }

  useEffect(() => {    
    setMemoryVariables((prev: Record<string, string>) => ({
      ...prev,
      screenName: screenName,    
    }))
    securityCheck().finally(() => onReady?.());
    handleOnload();
    setbgcustomerform_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(bgcustomerform_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
overall_bgi_tab_group:overall_bgi_tab_group3c8b8.overall_bgi_tab_group,      }
      handleArtfactRule(bgcustomerform_v1?._artfactPFRule_,data,allRuleData)
    }
  },[overall_bgi_tab_group3c8b8.overall_bgi_tab_group,])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setbgcustomerform_v1((pre:any)=>({...pre,_selectedGroup_:""}))
      }
    };
      document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>

     <div className={clsx("",
        "w-full",
        isDark ? 'text-white' : 'text-black',
        isProcessing && "pointer-events-none select-none"
      )}

      ref={parentRef}
     style={{
        gridColumn: '',
        gridRow: '',
        gridAutoRows: '4px',
        columnGap: '0px',
        rowGap: '0px',
        display: "grid",
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: '',
        height: '',
        overflow: '',
        backgroundColor:bgStyle,
        backgroundImage:'',
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: '',
        color: textStyle,
       // minHeight: '100vh',
        ...(isHighContrast && {
          fontWeight: '500',
          borderWidth: '2px'
      })
      }}>
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="flex items-center gap-3 rounded-xl bg-neutral-900/80 px-6 py-4 text-sm text-white shadow-lg backdrop-blur">
            {/* Spinner */}
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

            {/* Text */}
            <span className="font-medium tracking-wide">
              Processing, please wait…
            </span>
          </div>
        </div>
      )}
        {checkoverall_group && initialLoad &&<Groupoverall_group
          lockedData={lockedData} 
          setLockedData={setLockedData} 
          primaryTableData={primaryTableData}
          setPrimaryTableData={setPrimaryTableData}
          tableData={tableData}
          setTableData={setTableData}
          checkToAdd={checkToAdd} 
          setCheckToAdd={setCheckToAdd}  
          refetch={refetch}
          setRefetch={setRefetch}
          encryptionFlagPageData={encryptionFlagPageData}
          paginationDetails={paginationDetails}
          setIsProcessing={setIsProcessing}
          controlData={controlData} 
          groupData={groupData}        />}
        
      </div> 
    </>
  )
}
    