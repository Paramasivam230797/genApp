'use client'







import React, { useState,useEffect,useContext, useRef } from 'react';
import axios from 'axios';
import i18n from '@/app/components/i18n';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution'; 
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import { nullFilter } from '@/app/utils/nullDataFilter';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import { useRouter } from 'next/navigation';
import { eventBus } from '@/app/eventBus';
import {Modal} from '@/components/Modal';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable  from '@/app/utils/evaluateDecisionTable';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGridPositionFromOrder } from '@/app/utils/getGridPositionFromOrder';
import { Rangerscan, Scan } from '@/app/utils/scanService';
import ExportOptionsModal from '../../utils/ExportOptionsModal';
import { exportJsonToExcel } from '@/app/utils/jsonToExcel';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { v4 as uuidv4 } from 'uuid';
import { clampTransactionIndex, getTransactionAt, getTransactionNames, removeTransaction } from '@/app/utils/scanQueue';
import { getPublicEnv } from "@/app/components/public-env";
import { XMLParser } from 'fast-xml-parser'

    

function objectToQueryString(obj: any) {
  return Object.keys(obj)
    .map(key => {
      // Determine the modifier based on the type of the value
      const value = obj[key];
      let modifiedKey = key;

      if (typeof value === 'string') {
        modifiedKey += '-contains';  // Append '-contains' if value is a string
      } else if (typeof value === 'number') {
        modifiedKey += '-equals';    // Append '-equals' if value is a number
      }

      // Return the key-value pair with the modified key
      return `${encodeURIComponent(modifiedKey)}=${encodeURIComponent(value)}`;
    })
    .join('&');
}
 

const Buttonedit_details_btn = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
  const { token } = useGlobal();
  const {currentToken, setCurrentToken} = useContext(TotalContext) as TotalContextProps;
  const decodedTokenObj:any = decodeToken(token);
  const createdBy : string = decodedTokenObj.users;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const [exportModalOpen, setExportModalOpen] = React.useState<boolean>(false);
  const handleDfdRefresh = useHandleDfdRefresh();

  let code:string = "";
  const prevRefreshRef = useRef(false);
  const [ruleData,setRulseData]=useState<any>([])
  const allState:any= useContext(TotalContext) as TotalContextProps;
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const savedData=useRef<Record<string, any>>({})
  const validateRef = useRef<any>(null);
  const keyset:any=i18n.keyset("language");
  const confirmMsgFlag: boolean = false; 
  const toast : Function=useInfoMsg();
  let dfKey: string | any;
  const [showFlag, setShowFlag] = React.useState<boolean>(true);
  const [styleSate, setStyleSate] = useState<any>({})
  const lockMode:any = lockedData.lockMode;
  const [loading, setLoading] = useState<boolean>(false);
  const routes : AppRouterInstance = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  let actionLockData : any = {"lockMode":"","name":"","ttl":""}
  const [allCode,setAllCode]=useState<string>("");
  const [gridPosition, setGridPosition] = useState<any>({ gridColumn: '1 / 3', gridRow: '1 / 12' });
    const [hiddenModalForTrigger, setHiddenModalForTrigger] = React.useState<boolean>(false);  
  ////showComponentAsPopup || showArtifactAsModal
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
    
 /////////////
   //another screen

  const {over_all_agent_groupd5815, setover_all_agent_groupd5815}= useContext(TotalContext) as TotalContextProps;
  const {over_all_agent_groupd5815Props, setover_all_agent_groupd5815Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeeb, setcash_in_tab_groupdbeeb}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeebProps, setcash_in_tab_groupdbeebProps}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33, sethome_tab_header30b33}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33Props, sethome_tab_header30b33Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253e, setagent_home_header_group4253e}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253eProps, setagent_home_header_group4253eProps}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21, setagent_home_group9fa21}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21Props, setagent_home_group9fa21Props}= useContext(TotalContext) as TotalContextProps;
  const {group333bb, setgroup333bb}= useContext(TotalContext) as TotalContextProps;
  const {group333bbProps, setgroup333bbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4, setcash_in_group0c9f4}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4Props, setcash_in_group0c9f4Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cd, setcash_out_group794cd}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cdProps, setcash_out_group794cdProps}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126, setall_transaction_groupf1126}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126Props, setall_transaction_groupf1126Props}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9, setauthorizations_groupebbd9}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9Props, setauthorizations_groupebbd9Props}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49, setcombo_groupfbe49}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49Props, setcombo_groupfbe49Props}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5, setcard_groupd8ab5}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5Props, setcard_groupd8ab5Props}= useContext(TotalContext) as TotalContextProps;
  const {total_group865ac, settotal_group865ac}= useContext(TotalContext) as TotalContextProps;
  const {total_group865acProps, settotal_group865acProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4a, setsuccessful_group6db4a}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4aProps, setsuccessful_group6db4aProps}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486, setfailed_groupad486}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486Props, setfailed_groupad486Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3, setpending_group712e3}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3Props, setpending_group712e3Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcf, setreturned_groupdcfcf}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcfProps, setreturned_groupdcfcfProps}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10, setbar_chart_group43f10}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10Props, setbar_chart_group43f10Props}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9e, setpiea_chart_groupb5c9e}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9eProps, setpiea_chart_groupb5c9eProps}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36, setrecent_transactions_groupf5c36}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36Props, setrecent_transactions_groupf5c36Props}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fb, setrecent_tran_value_group8d7fb}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fbProps, setrecent_tran_value_group8d7fbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92, setcash_in_tab08d92}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92Props, setcash_in_tab08d92Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047a, setagent_cash_in_header_group0047a}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047aProps, setagent_cash_in_header_group0047aProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6, setcash_in_sub_group517b6}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6Props, setcash_in_sub_group517b6Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2, setcash_in_details_tab_group830e2}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2Props, setcash_in_details_tab_group830e2Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3d, setcash_in_details_tab_header8ba3d}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3dProps, setcash_in_details_tab_header8ba3dProps}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccae, setdetails_group2ccae}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccaeProps, setdetails_group2ccaeProps}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92, setdetails_sub_group1cc92}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92Props, setdetails_sub_group1cc92Props}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123adProps, setbanda_enterprise_group123adProps}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92e, setreview_tab_header7f92e}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92eProps, setreview_tab_header7f92eProps}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047, setreview_groupe9047}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047Props, setreview_groupe9047Props}= useContext(TotalContext) as TotalContextProps;
  const {review_name_texte9f94, setreview_name_texte9f94}= useContext(TotalContext) as TotalContextProps;
  const {custome_label5cef3, setcustome_label5cef3}= useContext(TotalContext) as TotalContextProps;
  const {customer_name_text73aa4, setcustomer_name_text73aa4}= useContext(TotalContext) as TotalContextProps;
  const {initiated_by_label5d92b, setinitiated_by_label5d92b}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_text658bf, settrading_name_text658bf}= useContext(TotalContext) as TotalContextProps;
  const {trading_name_agent_text521f2, settrading_name_agent_text521f2}= useContext(TotalContext) as TotalContextProps;
  const {amount_label7c085, setamount_label7c085}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_zmw_text1490d, setcr_amount_zmw_text1490d}= useContext(TotalContext) as TotalContextProps;
  const {cr_amount_textb63ff, setcr_amount_textb63ff}= useContext(TotalContext) as TotalContextProps;
  const {fee_labelcc927, setfee_labelcc927}= useContext(TotalContext) as TotalContextProps;
  const {zmw_fee_textbeaa2, setzmw_fee_textbeaa2}= useContext(TotalContext) as TotalContextProps;
  const {fee_text92f17, setfee_text92f17}= useContext(TotalContext) as TotalContextProps;
  const {vat_label7f1bf, setvat_label7f1bf}= useContext(TotalContext) as TotalContextProps;
  const {zmw_tax_text203c0, setzmw_tax_text203c0}= useContext(TotalContext) as TotalContextProps;
  const {vat_textde5ea, setvat_textde5ea}= useContext(TotalContext) as TotalContextProps;
  const {dividerf8b9c, setdividerf8b9c}= useContext(TotalContext) as TotalContextProps;
  const {customer_pays_labele5f0e, setcustomer_pays_labele5f0e}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_zmw_text23518, settotal_amount_zmw_text23518}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_textc2886, settotal_amount_textc2886}= useContext(TotalContext) as TotalContextProps;
  const {edit_details_btn7e37b, setedit_details_btn7e37b}= useContext(TotalContext) as TotalContextProps;
  const {confirm_btnd260a, setconfirm_btnd260a}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfab, setpin_header2dfab}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfabProps, setpin_header2dfabProps}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3, setpin_group6b7b3}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3Props, setpin_group6b7b3Props}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179, setpin_value_groupa4179}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179Props, setpin_value_groupa4179Props}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005, setprocessing_tab_header65005}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005Props, setprocessing_tab_header65005Props}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32d, setprocessing_groupcf32d}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32dProps, setprocessing_groupcf32dProps}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112, settransactions5c112}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112Props, settransactions5c112Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440, setview_all_group49440}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440Props, setview_all_group49440Props}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7, settransction_lookup_tab_group50ba7}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7Props, settransction_lookup_tab_group50ba7Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007, setview_all88007}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007Props, setview_all88007Props}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42e, setlist_group0a42e}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42eProps, setlist_group0a42eProps}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322ca, setsuccess_tab322ca}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322caProps, setsuccess_tab322caProps}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8b, setsuccess_list_groupc4f8b}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8bProps, setsuccess_list_groupc4f8bProps}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93, setfailure_tab7cf93}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93Props, setfailure_tab7cf93Props}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531a, setfailure_list_group9531a}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531aProps, setfailure_list_group9531aProps}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302f, setreturn_tab3302f}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302fProps, setreturn_tab3302fProps}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3, setreturn_list_group8f2a3}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3Props, setreturn_list_group8f2a3Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const review_groupe9047Ref = useRef(review_groupe9047);
  useEffect(() => {
    review_groupe9047Ref.current = review_groupe9047;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [review_groupe9047]);
  
  //group props in ref to access latest props value
  const review_groupe9047PropsRef = useRef(review_groupe9047Props);
  useEffect(() => {
    review_groupe9047PropsRef.current = review_groupe9047Props;
  }, [review_groupe9047Props]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['over_all_agent_group'] = over_all_agent_groupd5815,
        codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815,
        codeStates['over_all_agent_groupd5815'] = over_all_agent_groupd5815Props,
        codeStates['setover_all_agent_groupd5815'] = setover_all_agent_groupd5815Props,
        codeStates['cash_in_tab_group'] = cash_in_tab_groupdbeeb,
        codeStates['setcash_in_tab_group'] = setcash_in_tab_groupdbeeb,
        codeStates['cash_in_tab_groupdbeeb'] = cash_in_tab_groupdbeebProps,
        codeStates['setcash_in_tab_groupdbeeb'] = setcash_in_tab_groupdbeebProps,
        codeStates['home_tab_header'] = home_tab_header30b33,
        codeStates['sethome_tab_header'] = sethome_tab_header30b33,
        codeStates['home_tab_header30b33'] = home_tab_header30b33Props,
        codeStates['sethome_tab_header30b33'] = sethome_tab_header30b33Props,
        codeStates['agent_home_header_group'] = agent_home_header_group4253e,
        codeStates['setagent_home_header_group'] = setagent_home_header_group4253e,
        codeStates['agent_home_header_group4253e'] = agent_home_header_group4253eProps,
        codeStates['setagent_home_header_group4253e'] = setagent_home_header_group4253eProps,
        codeStates['agent_home_group'] = agent_home_group9fa21,
        codeStates['setagent_home_group'] = setagent_home_group9fa21,
        codeStates['agent_home_group9fa21'] = agent_home_group9fa21Props,
        codeStates['setagent_home_group9fa21'] = setagent_home_group9fa21Props,
        codeStates['group'] = group333bb,
        codeStates['setgroup'] = setgroup333bb,
        codeStates['group333bb'] = group333bbProps,
        codeStates['setgroup333bb'] = setgroup333bbProps,
        codeStates['cash_in_group'] = cash_in_group0c9f4,
        codeStates['setcash_in_group'] = setcash_in_group0c9f4,
        codeStates['cash_in_group0c9f4'] = cash_in_group0c9f4Props,
        codeStates['setcash_in_group0c9f4'] = setcash_in_group0c9f4Props,
        codeStates['cash_out_group'] = cash_out_group794cd,
        codeStates['setcash_out_group'] = setcash_out_group794cd,
        codeStates['cash_out_group794cd'] = cash_out_group794cdProps,
        codeStates['setcash_out_group794cd'] = setcash_out_group794cdProps,
        codeStates['all_transaction_group'] = all_transaction_groupf1126,
        codeStates['setall_transaction_group'] = setall_transaction_groupf1126,
        codeStates['all_transaction_groupf1126'] = all_transaction_groupf1126Props,
        codeStates['setall_transaction_groupf1126'] = setall_transaction_groupf1126Props,
        codeStates['authorizations_group'] = authorizations_groupebbd9,
        codeStates['setauthorizations_group'] = setauthorizations_groupebbd9,
        codeStates['authorizations_groupebbd9'] = authorizations_groupebbd9Props,
        codeStates['setauthorizations_groupebbd9'] = setauthorizations_groupebbd9Props,
        codeStates['combo_group'] = combo_groupfbe49,
        codeStates['setcombo_group'] = setcombo_groupfbe49,
        codeStates['combo_groupfbe49'] = combo_groupfbe49Props,
        codeStates['setcombo_groupfbe49'] = setcombo_groupfbe49Props,
        codeStates['card_group'] = card_groupd8ab5,
        codeStates['setcard_group'] = setcard_groupd8ab5,
        codeStates['card_groupd8ab5'] = card_groupd8ab5Props,
        codeStates['setcard_groupd8ab5'] = setcard_groupd8ab5Props,
        codeStates['total_group'] = total_group865ac,
        codeStates['settotal_group'] = settotal_group865ac,
        codeStates['total_group865ac'] = total_group865acProps,
        codeStates['settotal_group865ac'] = settotal_group865acProps,
        codeStates['successful_group'] = successful_group6db4a,
        codeStates['setsuccessful_group'] = setsuccessful_group6db4a,
        codeStates['successful_group6db4a'] = successful_group6db4aProps,
        codeStates['setsuccessful_group6db4a'] = setsuccessful_group6db4aProps,
        codeStates['failed_group'] = failed_groupad486,
        codeStates['setfailed_group'] = setfailed_groupad486,
        codeStates['failed_groupad486'] = failed_groupad486Props,
        codeStates['setfailed_groupad486'] = setfailed_groupad486Props,
        codeStates['pending_group'] = pending_group712e3,
        codeStates['setpending_group'] = setpending_group712e3,
        codeStates['pending_group712e3'] = pending_group712e3Props,
        codeStates['setpending_group712e3'] = setpending_group712e3Props,
        codeStates['returned_group'] = returned_groupdcfcf,
        codeStates['setreturned_group'] = setreturned_groupdcfcf,
        codeStates['returned_groupdcfcf'] = returned_groupdcfcfProps,
        codeStates['setreturned_groupdcfcf'] = setreturned_groupdcfcfProps,
        codeStates['bar_chart_group'] = bar_chart_group43f10,
        codeStates['setbar_chart_group'] = setbar_chart_group43f10,
        codeStates['bar_chart_group43f10'] = bar_chart_group43f10Props,
        codeStates['setbar_chart_group43f10'] = setbar_chart_group43f10Props,
        codeStates['piea_chart_group'] = piea_chart_groupb5c9e,
        codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e,
        codeStates['piea_chart_groupb5c9e'] = piea_chart_groupb5c9eProps,
        codeStates['setpiea_chart_groupb5c9e'] = setpiea_chart_groupb5c9eProps,
        codeStates['recent_transactions_group'] = recent_transactions_groupf5c36,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36,
        codeStates['recent_transactions_groupf5c36'] = recent_transactions_groupf5c36Props,
        codeStates['setrecent_transactions_groupf5c36'] = setrecent_transactions_groupf5c36Props,
        codeStates['recent_tran_value_group'] = recent_tran_value_group8d7fb,
        codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb,
        codeStates['recent_tran_value_group8d7fb'] = recent_tran_value_group8d7fbProps,
        codeStates['setrecent_tran_value_group8d7fb'] = setrecent_tran_value_group8d7fbProps,
        codeStates['cash_in_tab'] = cash_in_tab08d92,
        codeStates['setcash_in_tab'] = setcash_in_tab08d92,
        codeStates['cash_in_tab08d92'] = cash_in_tab08d92Props,
        codeStates['setcash_in_tab08d92'] = setcash_in_tab08d92Props,
        codeStates['agent_cash_in_header_group'] = agent_cash_in_header_group0047a,
        codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a,
        codeStates['agent_cash_in_header_group0047a'] = agent_cash_in_header_group0047aProps,
        codeStates['setagent_cash_in_header_group0047a'] = setagent_cash_in_header_group0047aProps,
        codeStates['cash_in_sub_group'] = cash_in_sub_group517b6,
        codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6,
        codeStates['cash_in_sub_group517b6'] = cash_in_sub_group517b6Props,
        codeStates['setcash_in_sub_group517b6'] = setcash_in_sub_group517b6Props,
        codeStates['cash_in_details_tab_group'] = cash_in_details_tab_group830e2,
        codeStates['setcash_in_details_tab_group'] = setcash_in_details_tab_group830e2,
        codeStates['cash_in_details_tab_group830e2'] = cash_in_details_tab_group830e2Props,
        codeStates['setcash_in_details_tab_group830e2'] = setcash_in_details_tab_group830e2Props,
        codeStates['cash_in_details_tab_header'] = cash_in_details_tab_header8ba3d,
        codeStates['setcash_in_details_tab_header'] = setcash_in_details_tab_header8ba3d,
        codeStates['cash_in_details_tab_header8ba3d'] = cash_in_details_tab_header8ba3dProps,
        codeStates['setcash_in_details_tab_header8ba3d'] = setcash_in_details_tab_header8ba3dProps,
        codeStates['details_group'] = details_group2ccae,
        codeStates['setdetails_group'] = setdetails_group2ccae,
        codeStates['details_group2ccae'] = details_group2ccaeProps,
        codeStates['setdetails_group2ccae'] = setdetails_group2ccaeProps,
        codeStates['details_sub_group'] = details_sub_group1cc92,
        codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92,
        codeStates['details_sub_group1cc92'] = details_sub_group1cc92Props,
        codeStates['setdetails_sub_group1cc92'] = setdetails_sub_group1cc92Props,
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
        codeStates['review_tab_header'] = review_tab_header7f92e,
        codeStates['setreview_tab_header'] = setreview_tab_header7f92e,
        codeStates['review_tab_header7f92e'] = review_tab_header7f92eProps,
        codeStates['setreview_tab_header7f92e'] = setreview_tab_header7f92eProps,
        codeStates['review_group'] = review_groupe9047,
        codeStates['setreview_group'] = setreview_groupe9047,
        codeStates['review_groupe9047'] = review_groupe9047Props,
        codeStates['setreview_groupe9047'] = setreview_groupe9047Props,
        codeStates['review_name_text'] = review_name_texte9f94,
        codeStates['setreview_name_text'] = setreview_name_texte9f94,
        codeStates['custome_label'] = custome_label5cef3,
        codeStates['setcustome_label'] = setcustome_label5cef3,
        codeStates['customer_name_text'] = customer_name_text73aa4,
        codeStates['setcustomer_name_text'] = setcustomer_name_text73aa4,
        codeStates['initiated_by_label'] = initiated_by_label5d92b,
        codeStates['setinitiated_by_label'] = setinitiated_by_label5d92b,
        codeStates['trading_name_text'] = trading_name_text658bf,
        codeStates['settrading_name_text'] = settrading_name_text658bf,
        codeStates['trading_name_agent_text'] = trading_name_agent_text521f2,
        codeStates['settrading_name_agent_text'] = settrading_name_agent_text521f2,
        codeStates['amount_label'] = amount_label7c085,
        codeStates['setamount_label'] = setamount_label7c085,
        codeStates['cr_amount_zmw_text'] = cr_amount_zmw_text1490d,
        codeStates['setcr_amount_zmw_text'] = setcr_amount_zmw_text1490d,
        codeStates['cr_amount_text'] = cr_amount_textb63ff,
        codeStates['setcr_amount_text'] = setcr_amount_textb63ff,
        codeStates['fee_label'] = fee_labelcc927,
        codeStates['setfee_label'] = setfee_labelcc927,
        codeStates['zmw_fee_text'] = zmw_fee_textbeaa2,
        codeStates['setzmw_fee_text'] = setzmw_fee_textbeaa2,
        codeStates['fee_text'] = fee_text92f17,
        codeStates['setfee_text'] = setfee_text92f17,
        codeStates['vat_label'] = vat_label7f1bf,
        codeStates['setvat_label'] = setvat_label7f1bf,
        codeStates['zmw_tax_text'] = zmw_tax_text203c0,
        codeStates['setzmw_tax_text'] = setzmw_tax_text203c0,
        codeStates['vat_text'] = vat_textde5ea,
        codeStates['setvat_text'] = setvat_textde5ea,
        codeStates['divider'] = dividerf8b9c,
        codeStates['setdivider'] = setdividerf8b9c,
        codeStates['customer_pays_label'] = customer_pays_labele5f0e,
        codeStates['setcustomer_pays_label'] = setcustomer_pays_labele5f0e,
        codeStates['total_amount_zmw_text'] = total_amount_zmw_text23518,
        codeStates['settotal_amount_zmw_text'] = settotal_amount_zmw_text23518,
        codeStates['total_amount_text'] = total_amount_textc2886,
        codeStates['settotal_amount_text'] = settotal_amount_textc2886,
        codeStates['edit_details_btn'] = edit_details_btn7e37b,
        codeStates['setedit_details_btn'] = setedit_details_btn7e37b,
        codeStates['confirm_btn'] = confirm_btnd260a,
        codeStates['setconfirm_btn'] = setconfirm_btnd260a,
        codeStates['pin_header'] = pin_header2dfab,
        codeStates['setpin_header'] = setpin_header2dfab,
        codeStates['pin_header2dfab'] = pin_header2dfabProps,
        codeStates['setpin_header2dfab'] = setpin_header2dfabProps,
        codeStates['pin_group'] = pin_group6b7b3,
        codeStates['setpin_group'] = setpin_group6b7b3,
        codeStates['pin_group6b7b3'] = pin_group6b7b3Props,
        codeStates['setpin_group6b7b3'] = setpin_group6b7b3Props,
        codeStates['pin_value_group'] = pin_value_groupa4179,
        codeStates['setpin_value_group'] = setpin_value_groupa4179,
        codeStates['pin_value_groupa4179'] = pin_value_groupa4179Props,
        codeStates['setpin_value_groupa4179'] = setpin_value_groupa4179Props,
        codeStates['processing_tab_header'] = processing_tab_header65005,
        codeStates['setprocessing_tab_header'] = setprocessing_tab_header65005,
        codeStates['processing_tab_header65005'] = processing_tab_header65005Props,
        codeStates['setprocessing_tab_header65005'] = setprocessing_tab_header65005Props,
        codeStates['processing_group'] = processing_groupcf32d,
        codeStates['setprocessing_group'] = setprocessing_groupcf32d,
        codeStates['processing_groupcf32d'] = processing_groupcf32dProps,
        codeStates['setprocessing_groupcf32d'] = setprocessing_groupcf32dProps,
        codeStates['transactions'] = transactions5c112,
        codeStates['settransactions'] = settransactions5c112,
        codeStates['transactions5c112'] = transactions5c112Props,
        codeStates['settransactions5c112'] = settransactions5c112Props,
        codeStates['view_all_group'] = view_all_group49440,
        codeStates['setview_all_group'] = setview_all_group49440,
        codeStates['view_all_group49440'] = view_all_group49440Props,
        codeStates['setview_all_group49440'] = setview_all_group49440Props,
        codeStates['transction_lookup_tab_group'] = transction_lookup_tab_group50ba7,
        codeStates['settransction_lookup_tab_group'] = settransction_lookup_tab_group50ba7,
        codeStates['transction_lookup_tab_group50ba7'] = transction_lookup_tab_group50ba7Props,
        codeStates['settransction_lookup_tab_group50ba7'] = settransction_lookup_tab_group50ba7Props,
        codeStates['view_all'] = view_all88007,
        codeStates['setview_all'] = setview_all88007,
        codeStates['view_all88007'] = view_all88007Props,
        codeStates['setview_all88007'] = setview_all88007Props,
        codeStates['list_group'] = list_group0a42e,
        codeStates['setlist_group'] = setlist_group0a42e,
        codeStates['list_group0a42e'] = list_group0a42eProps,
        codeStates['setlist_group0a42e'] = setlist_group0a42eProps,
        codeStates['success_tab'] = success_tab322ca,
        codeStates['setsuccess_tab'] = setsuccess_tab322ca,
        codeStates['success_tab322ca'] = success_tab322caProps,
        codeStates['setsuccess_tab322ca'] = setsuccess_tab322caProps,
        codeStates['success_list_group'] = success_list_groupc4f8b,
        codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b,
        codeStates['success_list_groupc4f8b'] = success_list_groupc4f8bProps,
        codeStates['setsuccess_list_groupc4f8b'] = setsuccess_list_groupc4f8bProps,
        codeStates['failure_tab'] = failure_tab7cf93,
        codeStates['setfailure_tab'] = setfailure_tab7cf93,
        codeStates['failure_tab7cf93'] = failure_tab7cf93Props,
        codeStates['setfailure_tab7cf93'] = setfailure_tab7cf93Props,
        codeStates['failure_list_group'] = failure_list_group9531a,
        codeStates['setfailure_list_group'] = setfailure_list_group9531a,
        codeStates['failure_list_group9531a'] = failure_list_group9531aProps,
        codeStates['setfailure_list_group9531a'] = setfailure_list_group9531aProps,
        codeStates['return_tab'] = return_tab3302f,
        codeStates['setreturn_tab'] = setreturn_tab3302f,
        codeStates['return_tab3302f'] = return_tab3302fProps,
        codeStates['setreturn_tab3302f'] = setreturn_tab3302fProps,
        codeStates['return_list_group'] = return_list_group8f2a3,
        codeStates['setreturn_list_group'] = setreturn_list_group8f2a3,
        codeStates['return_list_group8f2a3'] = return_list_group8f2a3Props,
        codeStates['setreturn_list_group8f2a3'] = setreturn_list_group8f2a3Props,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {agentportal_v1, setagentportal_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...review_groupe9047Ref.current,...data};
      let parentRowSpan = 83;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "28e73d1b0ea241b483cff2e9fc1e9047",
        "29444b6aafac469d9189194eb5a7e37b"
      );
      if(orchestrationData?.data?.error == true){
        return
      }
      setAllCode(orchestrationData?.data?.code);
      setPaginationData((pre: any) => ({
      ...pre,
          page: +orchestrationData?.data?.action?.pagination?.page || 1,
          pageSize: +orchestrationData?.data?.action?.pagination?.count || 1000
    }))

    /////////
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = async (id:any) => {
      if (id === "edit_details_btn7e37b") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "29444b6aafac469d9189194eb5a7e37b") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "edit_details_btn7e37b");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!edit_details_btn7e37b?.trigger) return;
      if(edit_details_btn7e37b?.trigger){
      setedit_details_btn7e37b((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();
        await handleClick()
        pendingAutoSearch.current = true;
      })();
    }
  },[edit_details_btn7e37b?.trigger])

  useEffect(()=>{
    if(edit_details_btn7e37b?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[edit_details_btn7e37b?.refresh])
  

  function SourceIdFilter(eventProperty:any,matchingSequence?:string){
    let ans : any[] = [];
    let id : string = "";
    if(eventProperty.name=='saveHandler' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    if(eventProperty.name=='eventEmitter' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    for(let i=0;i<eventProperty?.children?.length;i++)
    {
      let temp:any=SourceIdFilter(eventProperty?.children[i],matchingSequence)
      if(temp.length)
      {
        ans.push(eventProperty?.children[i].id)
        id=id+"|"+eventProperty?.children[i].id
        ans.push(...temp)
      }
    }
    return ans
  }

  useEffect(() => {
    return () => {
      // Leaving the screen → wipe validation results and the Save counter
      setValidate((pre: any) => ({ ...pre, agentPortal_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
  const handleClick=async(showModal: boolean = true)=>{
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setreview_groupe9047((prev: any) => ({ ...prev, edit_details_btn: true }));
        //onClick

    // activateTab 
    setcash_in_details_tab_group830e2((pre:any)=>({...pre,cash_in_details_tab_group:"cash_in_details_tab_header"}))
   // setcash_in_details_tab_group830e2Props((pre:any)=>({...pre,tabHistory: { ...pre.tabHistory,"cash_in_details_tab_header":false}}))
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setreview_groupe9047((prev: any) => ({ ...prev, edit_details_btn: false }));
      if(typeof err == 'string')
        toast(err, 'danger');
      else if(err instanceof Error)
        toast(err.message, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setreview_groupe9047((prev: any) => ({ ...prev, edit_details_btn: false }));
    }
  }
   const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
   let itsHaveSaveSessionData:any= false
    async function handleConfirmOnClick(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    } 


    async function handleConfirmOnCancel(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    }

  if (edit_details_btn7e37b?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `13 / 17`,gridRow: `62 / 72`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="rounded-xl !bg-[#A16207] !text-white font-bold hover:!bg-[#854D0E]"
          onClick={handleClick}
          view='flat-warning'
          disabled= {edit_details_btn7e37b?.isDisabled ? true : false}
          pin='clear-clear'
          contentAlign={"center"}
        >
          {keyset("Edit Details")}
        </Button>}
      </div>
    
  )
}

export default Buttonedit_details_btn

