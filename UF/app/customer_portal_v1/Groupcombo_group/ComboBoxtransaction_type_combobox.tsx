

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import i18n from '@/app/components/i18n';
import { AxiosService } from "@/app/components/axiosService";
import { useInfoMsg } from '@/app/components/infoMsgHandler';
import { useRouter } from 'next/navigation';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useGlobal } from '@/context/GlobalContext'
import { getDropdownDetailsNew } from '@/app/utils/getMapperDetails';
import { codeExecution } from '@/app/utils/codeExecution';
import { eventBus } from '@/app/eventBus';
import { Combobox } from '@/components/ComboBox';
import { Text } from '@/components/Text';
import {Modal} from '@/components/Modal';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { Icon } from '@/components/Icon';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { getMapperDetailsDto,uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import * as v from 'valibot';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import evaluateDecisionTable from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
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

export default function ComboBoxtransaction_type_combobox({lockedData,setLockedData,encryptionFlagCompData,setIsProcessing,controlData}:any) { 
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  let dfData:any;
  let dfdFlag:boolean = false;
  const toast:Function=useInfoMsg();
  const routes: AppRouterInstance = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const { validate, setValidate } = useContext(TotalContext) as TotalContextProps
  const { validateRefetch, setValidateRefetch } = useContext(TotalContext) as TotalContextProps
  const {customerportal_v1, setcustomerportal_v1} = useContext(TotalContext) as TotalContextProps;
    //validation
  let schemaArray = [] ;
    //showComponentAsPopup || showArtifactAsModal
 /////////////
   //another screen
  const {total_count_valued4a0eProps, settotal_count_valued4a0eProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_count_value40cb6Props, setsuccessful_count_value40cb6Props}= useContext(TotalContext) as TotalContextProps;
  const {failed_count_valuedea61Props, setfailed_count_valuedea61Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_count_valuea92c7Props, setpending_count_valuea92c7Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_count_value44200Props, setreturned_count_value44200Props}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_value94b4eProps, settotal_amount_value94b4eProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_amount_value4bf25Props, setsuccessful_amount_value4bf25Props}= useContext(TotalContext) as TotalContextProps;
  const {failed_amont_value45f34Props, setfailed_amont_value45f34Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_amount_value39f7dProps, setpending_amount_value39f7dProps}= useContext(TotalContext) as TotalContextProps;
  const {returned_amount_value0715dProps, setreturned_amount_value0715dProps}= useContext(TotalContext) as TotalContextProps;
  const {piecharted4f6Props, setpiecharted4f6Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_barchartd2b5fProps, settransaction_barchartd2b5fProps}= useContext(TotalContext) as TotalContextProps;
  const {over_all_group68d1c, setover_all_group68d1c}= useContext(TotalContext) as TotalContextProps;
  const {over_all_group68d1cProps, setover_all_group68d1cProps}= useContext(TotalContext) as TotalContextProps;
  const {tab_group6509e, settab_group6509e}= useContext(TotalContext) as TotalContextProps;
  const {tab_group6509eProps, settab_group6509eProps}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header05a8f, sethome_tab_header05a8f}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header05a8fProps, sethome_tab_header05a8fProps}= useContext(TotalContext) as TotalContextProps;
  const {welcome_header_groupcfa79, setwelcome_header_groupcfa79}= useContext(TotalContext) as TotalContextProps;
  const {welcome_header_groupcfa79Props, setwelcome_header_groupcfa79Props}= useContext(TotalContext) as TotalContextProps;
  const {cust_home_group04bcd, setcust_home_group04bcd}= useContext(TotalContext) as TotalContextProps;
  const {cust_home_group04bcdProps, setcust_home_group04bcdProps}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_groupad6c4, setavailable_balance_groupad6c4}= useContext(TotalContext) as TotalContextProps;
  const {available_balance_groupad6c4Props, setavailable_balance_groupad6c4Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_home_groupc88a7, setwithdraw_cash_home_groupc88a7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_home_groupc88a7Props, setwithdraw_cash_home_groupc88a7Props}= useContext(TotalContext) as TotalContextProps;
  const {send_money_home_groupb053a, setsend_money_home_groupb053a}= useContext(TotalContext) as TotalContextProps;
  const {send_money_home_groupb053aProps, setsend_money_home_groupb053aProps}= useContext(TotalContext) as TotalContextProps;
  const {approval_requests_home_group69bb3, setapproval_requests_home_group69bb3}= useContext(TotalContext) as TotalContextProps;
  const {approval_requests_home_group69bb3Props, setapproval_requests_home_group69bb3Props}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_home_group51b3c, setall_transaction_home_group51b3c}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_home_group51b3cProps, setall_transaction_home_group51b3cProps}= useContext(TotalContext) as TotalContextProps;
  const {combo_group35eed, setcombo_group35eed}= useContext(TotalContext) as TotalContextProps;
  const {combo_group35eedProps, setcombo_group35eedProps}= useContext(TotalContext) as TotalContextProps;
  const {date_range_text0fc73, setdate_range_text0fc73}= useContext(TotalContext) as TotalContextProps;
  const {transaction_type_texta2655, settransaction_type_texta2655}= useContext(TotalContext) as TotalContextProps;
  const {status_text7a7bd, setstatus_text7a7bd}= useContext(TotalContext) as TotalContextProps;
  const {date_range_combobox94fcf, setdate_range_combobox94fcf}= useContext(TotalContext) as TotalContextProps;
  const {transaction_type_combobox3ea1b, settransaction_type_combobox3ea1b}= useContext(TotalContext) as TotalContextProps;
  const {status_combobox46647, setstatus_combobox46647}= useContext(TotalContext) as TotalContextProps;
  const {reset_filters_button83147, setreset_filters_button83147}= useContext(TotalContext) as TotalContextProps;
  const {card_group5d85c, setcard_group5d85c}= useContext(TotalContext) as TotalContextProps;
  const {card_group5d85cProps, setcard_group5d85cProps}= useContext(TotalContext) as TotalContextProps;
  const {total_group193ba, settotal_group193ba}= useContext(TotalContext) as TotalContextProps;
  const {total_group193baProps, settotal_group193baProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_groupf688b, setsuccessful_groupf688b}= useContext(TotalContext) as TotalContextProps;
  const {successful_groupf688bProps, setsuccessful_groupf688bProps}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupa8ec6, setfailed_groupa8ec6}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupa8ec6Props, setfailed_groupa8ec6Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_groupeaca2, setpending_groupeaca2}= useContext(TotalContext) as TotalContextProps;
  const {pending_groupeaca2Props, setpending_groupeaca2Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_group532f9, setreturned_group532f9}= useContext(TotalContext) as TotalContextProps;
  const {returned_group532f9Props, setreturned_group532f9Props}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group74614, setbar_chart_group74614}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group74614Props, setbar_chart_group74614Props}= useContext(TotalContext) as TotalContextProps;
  const {pie_chart_groupb6484, setpie_chart_groupb6484}= useContext(TotalContext) as TotalContextProps;
  const {pie_chart_groupb6484Props, setpie_chart_groupb6484Props}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf7d0c, setrecent_transactions_groupf7d0c}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf7d0cProps, setrecent_transactions_groupf7d0cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_recent_groupb02d3, setdynamic_recent_groupb02d3}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_recent_groupb02d3Props, setdynamic_recent_groupb02d3Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_header712c4, setwithdraw_cash_tab_header712c4}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_header712c4Props, setwithdraw_cash_tab_header712c4Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_group4099a, setwithdraw_cash_group4099a}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_group4099aProps, setwithdraw_cash_group4099aProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_sub_group8bf8e, setwithdraw_cash_sub_group8bf8e}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_sub_group8bf8eProps, setwithdraw_cash_sub_group8bf8eProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_group76b4f, setwithdraw_cash_tab_group76b4f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_tab_group76b4fProps, setwithdraw_cash_tab_group76b4fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_detail_tabs_header0e6b3, setwithdraw_cash_detail_tabs_header0e6b3}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_detail_tabs_header0e6b3Props, setwithdraw_cash_detail_tabs_header0e6b3Props}= useContext(TotalContext) as TotalContextProps;
  const {details_groupcdb2c, setdetails_groupcdb2c}= useContext(TotalContext) as TotalContextProps;
  const {details_groupcdb2cProps, setdetails_groupcdb2cProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_details_sub_groupde580, setwithdraw_cash_details_sub_groupde580}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_details_sub_groupde580Props, setwithdraw_cash_details_sub_groupde580Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_from_wallet_group8753aProps, setwithdraw_cash_from_wallet_group8753aProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_amount_to_withdraw_grouped730Props, setwithdraw_cash_amount_to_withdraw_grouped730Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tab_header7d83f, setwithdraw_cash_review_tab_header7d83f}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_tab_header7d83fProps, setwithdraw_cash_review_tab_header7d83fProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_groupa92ad, setwithdraw_cash_review_groupa92ad}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_review_groupa92adProps, setwithdraw_cash_review_groupa92adProps}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_tab_header622c7, setwithdraw_cash_pin_tab_header622c7}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_tab_header622c7Props, setwithdraw_cash_pin_tab_header622c7Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_group9bed5, setwithdraw_cash_pin_group9bed5}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_group9bed5Props, setwithdraw_cash_pin_group9bed5Props}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_sub_group4c557, setwithdraw_cash_pin_sub_group4c557}= useContext(TotalContext) as TotalContextProps;
  const {withdraw_cash_pin_sub_group4c557Props, setwithdraw_cash_pin_sub_group4c557Props}= useContext(TotalContext) as TotalContextProps;
  const {transactions_tab_headerf3cf2, settransactions_tab_headerf3cf2}= useContext(TotalContext) as TotalContextProps;
  const {transactions_tab_headerf3cf2Props, settransactions_tab_headerf3cf2Props}= useContext(TotalContext) as TotalContextProps;
  const {transactions_header_groupdaf43, settransactions_header_groupdaf43}= useContext(TotalContext) as TotalContextProps;
  const {transactions_header_groupdaf43Props, settransactions_header_groupdaf43Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_sub_group74d13, settransaction_sub_group74d13}= useContext(TotalContext) as TotalContextProps;
  const {transaction_sub_group74d13Props, settransaction_sub_group74d13Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group83b46, settransaction_tab_group83b46}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group83b46Props, settransaction_tab_group83b46Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_tab_header56057, settransaction_view_all_tab_header56057}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_tab_header56057Props, settransaction_view_all_tab_header56057Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_list_groupdf554, settransaction_view_all_list_groupdf554}= useContext(TotalContext) as TotalContextProps;
  const {transaction_view_all_list_groupdf554Props, settransaction_view_all_list_groupdf554Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_tab_header018ca, settransaction_success_tab_header018ca}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_tab_header018caProps, settransaction_success_tab_header018caProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_list_group6f30e, settransaction_success_list_group6f30e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_success_list_group6f30eProps, settransaction_success_list_group6f30eProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_tab_header2fd18, settransaction_failure_tab_header2fd18}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_tab_header2fd18Props, settransaction_failure_tab_header2fd18Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_list_groupa6a9e, settransaction_failure_list_groupa6a9e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_failure_list_groupa6a9eProps, settransaction_failure_list_groupa6a9eProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_tab_header7afb9, settransaction_return_tab_header7afb9}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_tab_header7afb9Props, settransaction_return_tab_header7afb9Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_list_group4ab36, settransaction_return_list_group4ab36}= useContext(TotalContext) as TotalContextProps;
  const {transaction_return_list_group4ab36Props, settransaction_return_list_group4ab36Props}= useContext(TotalContext) as TotalContextProps;
  const {total_count_valued4a0e, settotal_count_valued4a0e}= useContext(TotalContext) as TotalContextProps;
  const {successful_count_value40cb6, setsuccessful_count_value40cb6}= useContext(TotalContext) as TotalContextProps;
  const {failed_count_valuedea61, setfailed_count_valuedea61}= useContext(TotalContext) as TotalContextProps;
  const {pending_count_valuea92c7, setpending_count_valuea92c7}= useContext(TotalContext) as TotalContextProps;
  const {returned_count_value44200, setreturned_count_value44200}= useContext(TotalContext) as TotalContextProps;
  const {total_amount_value94b4e, settotal_amount_value94b4e}= useContext(TotalContext) as TotalContextProps;
  const {successful_amount_value4bf25, setsuccessful_amount_value4bf25}= useContext(TotalContext) as TotalContextProps;
  const {failed_amont_value45f34, setfailed_amont_value45f34}= useContext(TotalContext) as TotalContextProps;
  const {pending_amount_value39f7d, setpending_amount_value39f7d}= useContext(TotalContext) as TotalContextProps;
  const {returned_amount_value0715d, setreturned_amount_value0715d}= useContext(TotalContext) as TotalContextProps;
  const {piecharted4f6, setpiecharted4f6}= useContext(TotalContext) as TotalContextProps;
  const {transaction_barchartd2b5f, settransaction_barchartd2b5f}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const PAGE_SIZE = 10;
  const [allCode, setAllCode] = React.useState<string>("");
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const paginationDataRef = useRef(paginationData);
  useEffect(() => { paginationDataRef.current = paginationData; }, [paginationData]);
  const handleCustomCode=async () => {
    let customCode:any=""
    if (allCode != '') {
      let codeStates: any = {};
        codeStates['over_all_group'] = over_all_group68d1c,
        codeStates['setover_all_group'] = setover_all_group68d1c,
        codeStates['over_all_group68d1c'] = over_all_group68d1cProps,
        codeStates['setover_all_group68d1c'] = setover_all_group68d1cProps,
        codeStates['tab_group'] = tab_group6509e,
        codeStates['settab_group'] = settab_group6509e,
        codeStates['tab_group6509e'] = tab_group6509eProps,
        codeStates['settab_group6509e'] = settab_group6509eProps,
        codeStates['home_tab_header'] = home_tab_header05a8f,
        codeStates['sethome_tab_header'] = sethome_tab_header05a8f,
        codeStates['home_tab_header05a8f'] = home_tab_header05a8fProps,
        codeStates['sethome_tab_header05a8f'] = sethome_tab_header05a8fProps,
        codeStates['welcome_header_group'] = welcome_header_groupcfa79,
        codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79,
        codeStates['welcome_header_groupcfa79'] = welcome_header_groupcfa79Props,
        codeStates['setwelcome_header_groupcfa79'] = setwelcome_header_groupcfa79Props,
        codeStates['cust_home_group'] = cust_home_group04bcd,
        codeStates['setcust_home_group'] = setcust_home_group04bcd,
        codeStates['cust_home_group04bcd'] = cust_home_group04bcdProps,
        codeStates['setcust_home_group04bcd'] = setcust_home_group04bcdProps,
        codeStates['available_balance_group'] = available_balance_groupad6c4,
        codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4,
        codeStates['available_balance_groupad6c4'] = available_balance_groupad6c4Props,
        codeStates['setavailable_balance_groupad6c4'] = setavailable_balance_groupad6c4Props,
        codeStates['withdraw_cash_home_group'] = withdraw_cash_home_groupc88a7,
        codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7,
        codeStates['withdraw_cash_home_groupc88a7'] = withdraw_cash_home_groupc88a7Props,
        codeStates['setwithdraw_cash_home_groupc88a7'] = setwithdraw_cash_home_groupc88a7Props,
        codeStates['send_money_home_group'] = send_money_home_groupb053a,
        codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a,
        codeStates['send_money_home_groupb053a'] = send_money_home_groupb053aProps,
        codeStates['setsend_money_home_groupb053a'] = setsend_money_home_groupb053aProps,
        codeStates['approval_requests_home_group'] = approval_requests_home_group69bb3,
        codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3,
        codeStates['approval_requests_home_group69bb3'] = approval_requests_home_group69bb3Props,
        codeStates['setapproval_requests_home_group69bb3'] = setapproval_requests_home_group69bb3Props,
        codeStates['all_transaction_home_group'] = all_transaction_home_group51b3c,
        codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c,
        codeStates['all_transaction_home_group51b3c'] = all_transaction_home_group51b3cProps,
        codeStates['setall_transaction_home_group51b3c'] = setall_transaction_home_group51b3cProps,
        codeStates['combo_group'] = combo_group35eed,
        codeStates['setcombo_group'] = setcombo_group35eed,
        codeStates['combo_group35eed'] = combo_group35eedProps,
        codeStates['setcombo_group35eed'] = setcombo_group35eedProps,
        codeStates['date_range_text'] = date_range_text0fc73,
        codeStates['setdate_range_text'] = setdate_range_text0fc73,
        codeStates['transaction_type_text'] = transaction_type_texta2655,
        codeStates['settransaction_type_text'] = settransaction_type_texta2655,
        codeStates['status_text'] = status_text7a7bd,
        codeStates['setstatus_text'] = setstatus_text7a7bd,
        codeStates['date_range_combobox'] = date_range_combobox94fcf,
        codeStates['setdate_range_combobox'] = setdate_range_combobox94fcf,
        codeStates['transaction_type_combobox'] = transaction_type_combobox3ea1b,
        codeStates['settransaction_type_combobox'] = settransaction_type_combobox3ea1b,
        codeStates['status_combobox'] = status_combobox46647,
        codeStates['setstatus_combobox'] = setstatus_combobox46647,
        codeStates['reset_filters_button'] = reset_filters_button83147,
        codeStates['setreset_filters_button'] = setreset_filters_button83147,
        codeStates['card_group'] = card_group5d85c,
        codeStates['setcard_group'] = setcard_group5d85c,
        codeStates['card_group5d85c'] = card_group5d85cProps,
        codeStates['setcard_group5d85c'] = setcard_group5d85cProps,
        codeStates['total_group'] = total_group193ba,
        codeStates['settotal_group'] = settotal_group193ba,
        codeStates['total_group193ba'] = total_group193baProps,
        codeStates['settotal_group193ba'] = settotal_group193baProps,
        codeStates['successful_group'] = successful_groupf688b,
        codeStates['setsuccessful_group'] = setsuccessful_groupf688b,
        codeStates['successful_groupf688b'] = successful_groupf688bProps,
        codeStates['setsuccessful_groupf688b'] = setsuccessful_groupf688bProps,
        codeStates['failed_group'] = failed_groupa8ec6,
        codeStates['setfailed_group'] = setfailed_groupa8ec6,
        codeStates['failed_groupa8ec6'] = failed_groupa8ec6Props,
        codeStates['setfailed_groupa8ec6'] = setfailed_groupa8ec6Props,
        codeStates['pending_group'] = pending_groupeaca2,
        codeStates['setpending_group'] = setpending_groupeaca2,
        codeStates['pending_groupeaca2'] = pending_groupeaca2Props,
        codeStates['setpending_groupeaca2'] = setpending_groupeaca2Props,
        codeStates['returned_group'] = returned_group532f9,
        codeStates['setreturned_group'] = setreturned_group532f9,
        codeStates['returned_group532f9'] = returned_group532f9Props,
        codeStates['setreturned_group532f9'] = setreturned_group532f9Props,
        codeStates['bar_chart_group'] = bar_chart_group74614,
        codeStates['setbar_chart_group'] = setbar_chart_group74614,
        codeStates['bar_chart_group74614'] = bar_chart_group74614Props,
        codeStates['setbar_chart_group74614'] = setbar_chart_group74614Props,
        codeStates['pie_chart_group'] = pie_chart_groupb6484,
        codeStates['setpie_chart_group'] = setpie_chart_groupb6484,
        codeStates['pie_chart_groupb6484'] = pie_chart_groupb6484Props,
        codeStates['setpie_chart_groupb6484'] = setpie_chart_groupb6484Props,
        codeStates['recent_transactions_group'] = recent_transactions_groupf7d0c,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c,
        codeStates['recent_transactions_groupf7d0c'] = recent_transactions_groupf7d0cProps,
        codeStates['setrecent_transactions_groupf7d0c'] = setrecent_transactions_groupf7d0cProps,
        codeStates['dynamic_recent_group'] = dynamic_recent_groupb02d3,
        codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3,
        codeStates['dynamic_recent_groupb02d3'] = dynamic_recent_groupb02d3Props,
        codeStates['setdynamic_recent_groupb02d3'] = setdynamic_recent_groupb02d3Props,
        codeStates['withdraw_cash_tab_header'] = withdraw_cash_tab_header712c4,
        codeStates['setwithdraw_cash_tab_header'] = setwithdraw_cash_tab_header712c4,
        codeStates['withdraw_cash_tab_header712c4'] = withdraw_cash_tab_header712c4Props,
        codeStates['setwithdraw_cash_tab_header712c4'] = setwithdraw_cash_tab_header712c4Props,
        codeStates['withdraw_cash_group'] = withdraw_cash_group4099a,
        codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a,
        codeStates['withdraw_cash_group4099a'] = withdraw_cash_group4099aProps,
        codeStates['setwithdraw_cash_group4099a'] = setwithdraw_cash_group4099aProps,
        codeStates['withdraw_cash_sub_group'] = withdraw_cash_sub_group8bf8e,
        codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e,
        codeStates['withdraw_cash_sub_group8bf8e'] = withdraw_cash_sub_group8bf8eProps,
        codeStates['setwithdraw_cash_sub_group8bf8e'] = setwithdraw_cash_sub_group8bf8eProps,
        codeStates['withdraw_cash_tab_group'] = withdraw_cash_tab_group76b4f,
        codeStates['setwithdraw_cash_tab_group'] = setwithdraw_cash_tab_group76b4f,
        codeStates['withdraw_cash_tab_group76b4f'] = withdraw_cash_tab_group76b4fProps,
        codeStates['setwithdraw_cash_tab_group76b4f'] = setwithdraw_cash_tab_group76b4fProps,
        codeStates['withdraw_cash_detail_tabs_header'] = withdraw_cash_detail_tabs_header0e6b3,
        codeStates['setwithdraw_cash_detail_tabs_header'] = setwithdraw_cash_detail_tabs_header0e6b3,
        codeStates['withdraw_cash_detail_tabs_header0e6b3'] = withdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['setwithdraw_cash_detail_tabs_header0e6b3'] = setwithdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['details_group'] = details_groupcdb2c,
        codeStates['setdetails_group'] = setdetails_groupcdb2c,
        codeStates['details_groupcdb2c'] = details_groupcdb2cProps,
        codeStates['setdetails_groupcdb2c'] = setdetails_groupcdb2cProps,
        codeStates['withdraw_cash_details_sub_group'] = withdraw_cash_details_sub_groupde580,
        codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580,
        codeStates['withdraw_cash_details_sub_groupde580'] = withdraw_cash_details_sub_groupde580Props,
        codeStates['setwithdraw_cash_details_sub_groupde580'] = setwithdraw_cash_details_sub_groupde580Props,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_tab_header'] = withdraw_cash_review_tab_header7d83f,
        codeStates['setwithdraw_cash_review_tab_header'] = setwithdraw_cash_review_tab_header7d83f,
        codeStates['withdraw_cash_review_tab_header7d83f'] = withdraw_cash_review_tab_header7d83fProps,
        codeStates['setwithdraw_cash_review_tab_header7d83f'] = setwithdraw_cash_review_tab_header7d83fProps,
        codeStates['withdraw_cash_review_group'] = withdraw_cash_review_groupa92ad,
        codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad,
        codeStates['withdraw_cash_review_groupa92ad'] = withdraw_cash_review_groupa92adProps,
        codeStates['setwithdraw_cash_review_groupa92ad'] = setwithdraw_cash_review_groupa92adProps,
        codeStates['withdraw_cash_pin_tab_header'] = withdraw_cash_pin_tab_header622c7,
        codeStates['setwithdraw_cash_pin_tab_header'] = setwithdraw_cash_pin_tab_header622c7,
        codeStates['withdraw_cash_pin_tab_header622c7'] = withdraw_cash_pin_tab_header622c7Props,
        codeStates['setwithdraw_cash_pin_tab_header622c7'] = setwithdraw_cash_pin_tab_header622c7Props,
        codeStates['withdraw_cash_pin_group'] = withdraw_cash_pin_group9bed5,
        codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5,
        codeStates['withdraw_cash_pin_group9bed5'] = withdraw_cash_pin_group9bed5Props,
        codeStates['setwithdraw_cash_pin_group9bed5'] = setwithdraw_cash_pin_group9bed5Props,
        codeStates['withdraw_cash_pin_sub_group'] = withdraw_cash_pin_sub_group4c557,
        codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557,
        codeStates['withdraw_cash_pin_sub_group4c557'] = withdraw_cash_pin_sub_group4c557Props,
        codeStates['setwithdraw_cash_pin_sub_group4c557'] = setwithdraw_cash_pin_sub_group4c557Props,
        codeStates['transactions_tab_header'] = transactions_tab_headerf3cf2,
        codeStates['settransactions_tab_header'] = settransactions_tab_headerf3cf2,
        codeStates['transactions_tab_headerf3cf2'] = transactions_tab_headerf3cf2Props,
        codeStates['settransactions_tab_headerf3cf2'] = settransactions_tab_headerf3cf2Props,
        codeStates['transactions_header_group'] = transactions_header_groupdaf43,
        codeStates['settransactions_header_group'] = settransactions_header_groupdaf43,
        codeStates['transactions_header_groupdaf43'] = transactions_header_groupdaf43Props,
        codeStates['settransactions_header_groupdaf43'] = settransactions_header_groupdaf43Props,
        codeStates['transaction_sub_group'] = transaction_sub_group74d13,
        codeStates['settransaction_sub_group'] = settransaction_sub_group74d13,
        codeStates['transaction_sub_group74d13'] = transaction_sub_group74d13Props,
        codeStates['settransaction_sub_group74d13'] = settransaction_sub_group74d13Props,
        codeStates['transaction_tab_group'] = transaction_tab_group83b46,
        codeStates['settransaction_tab_group'] = settransaction_tab_group83b46,
        codeStates['transaction_tab_group83b46'] = transaction_tab_group83b46Props,
        codeStates['settransaction_tab_group83b46'] = settransaction_tab_group83b46Props,
        codeStates['transaction_view_all_tab_header'] = transaction_view_all_tab_header56057,
        codeStates['settransaction_view_all_tab_header'] = settransaction_view_all_tab_header56057,
        codeStates['transaction_view_all_tab_header56057'] = transaction_view_all_tab_header56057Props,
        codeStates['settransaction_view_all_tab_header56057'] = settransaction_view_all_tab_header56057Props,
        codeStates['transaction_view_all_list_group'] = transaction_view_all_list_groupdf554,
        codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554,
        codeStates['transaction_view_all_list_groupdf554'] = transaction_view_all_list_groupdf554Props,
        codeStates['settransaction_view_all_list_groupdf554'] = settransaction_view_all_list_groupdf554Props,
        codeStates['transaction_success_tab_header'] = transaction_success_tab_header018ca,
        codeStates['settransaction_success_tab_header'] = settransaction_success_tab_header018ca,
        codeStates['transaction_success_tab_header018ca'] = transaction_success_tab_header018caProps,
        codeStates['settransaction_success_tab_header018ca'] = settransaction_success_tab_header018caProps,
        codeStates['transaction_success_list_group'] = transaction_success_list_group6f30e,
        codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e,
        codeStates['transaction_success_list_group6f30e'] = transaction_success_list_group6f30eProps,
        codeStates['settransaction_success_list_group6f30e'] = settransaction_success_list_group6f30eProps,
        codeStates['transaction_failure_tab_header'] = transaction_failure_tab_header2fd18,
        codeStates['settransaction_failure_tab_header'] = settransaction_failure_tab_header2fd18,
        codeStates['transaction_failure_tab_header2fd18'] = transaction_failure_tab_header2fd18Props,
        codeStates['settransaction_failure_tab_header2fd18'] = settransaction_failure_tab_header2fd18Props,
        codeStates['transaction_failure_list_group'] = transaction_failure_list_groupa6a9e,
        codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e,
        codeStates['transaction_failure_list_groupa6a9e'] = transaction_failure_list_groupa6a9eProps,
        codeStates['settransaction_failure_list_groupa6a9e'] = settransaction_failure_list_groupa6a9eProps,
        codeStates['transaction_return_tab_header'] = transaction_return_tab_header7afb9,
        codeStates['settransaction_return_tab_header'] = settransaction_return_tab_header7afb9,
        codeStates['transaction_return_tab_header7afb9'] = transaction_return_tab_header7afb9Props,
        codeStates['settransaction_return_tab_header7afb9'] = settransaction_return_tab_header7afb9Props,
        codeStates['transaction_return_list_group'] = transaction_return_list_group4ab36,
        codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36,
        codeStates['transaction_return_list_group4ab36'] = transaction_return_list_group4ab36Props,
        codeStates['settransaction_return_list_group4ab36'] = settransaction_return_list_group4ab36Props,
        codeStates['total_count_value'] = total_count_valued4a0e,
        codeStates['settotal_count_value'] = settotal_count_valued4a0e,
        codeStates['successful_count_value'] = successful_count_value40cb6,
        codeStates['setsuccessful_count_value'] = setsuccessful_count_value40cb6,
        codeStates['failed_count_value'] = failed_count_valuedea61,
        codeStates['setfailed_count_value'] = setfailed_count_valuedea61,
        codeStates['pending_count_value'] = pending_count_valuea92c7,
        codeStates['setpending_count_value'] = setpending_count_valuea92c7,
        codeStates['returned_count_value'] = returned_count_value44200,
        codeStates['setreturned_count_value'] = setreturned_count_value44200,
        codeStates['total_amount_value'] = total_amount_value94b4e,
        codeStates['settotal_amount_value'] = settotal_amount_value94b4e,
        codeStates['successful_amount_value'] = successful_amount_value4bf25,
        codeStates['setsuccessful_amount_value'] = setsuccessful_amount_value4bf25,
        codeStates['failed_amont_value'] = failed_amont_value45f34,
        codeStates['setfailed_amont_value'] = setfailed_amont_value45f34,
        codeStates['pending_amount_value'] = pending_amount_value39f7d,
        codeStates['setpending_amount_value'] = setpending_amount_value39f7d,
        codeStates['returned_amount_value'] = returned_amount_value0715d,
        codeStates['setreturned_amount_value'] = setreturned_amount_value0715d,
        codeStates['piechart'] = piecharted4f6,
        codeStates['setpiechart'] = setpiecharted4f6,
        codeStates['transaction_barchart'] = transaction_barchartd2b5f,
        codeStates['settransaction_barchart'] = settransaction_barchartd2b5f,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }
  }
  const handleOrchestration=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "623d546889bd442abe2f6e9834e35eed",
        "4c08a16a5e3646d5b09265ab6373ea1b"
      );
      if(orchestrationData?.data?.error == true){      
        return
      }
      if (orchestrationData?.data) {
        setAllCode(orchestrationData?.data?.code)
        const nextPaginationData = {
          ...paginationDataRef.current,
          page: +orchestrationData?.data?.action?.pagination?.page || 0,
          pageSize: +orchestrationData?.data?.action?.pagination?.count || 0
        };
        paginationDataRef.current = nextPaginationData;
        setPaginationData(nextPaginationData); 
      }
    }
    catch(err)
    {
      console.log(err);
    }
  }
  useEffect(()=>{
    handleOrchestration()
  },[])
  async function handleConfirmonClick(){
  }
  const [eventFilterData,seteventFilterData]=useState({})
  const [dynamicDFDData,setDynamicDFDData]=useState<any>([])
  const prevRefreshRef = useRef(false);

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  const {dfd_transactiontypecomboquery_v1Props, setdfd_transactiontypecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const getDropdownData = async(count?:any, page: number = 1,searchValue?:string,isFromEvent?:boolean,fromWhere?:string,eventFilterDataParam? : any)=>{
    let dstKey0:string = dfd_transactiontypecomboquery_v1Props.dstKey;
    if (isFromEvent) {
      let paginationBody={}
      if(isFromEvent)
      {
        let temp="CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1:"
        dstKey0=temp.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
      }
      if(searchValue!=""||isFromEvent)
      {
        let getFromDataFilter = eventFilterDataParam ? eventFilterDataParam : eventFilterData
        let tempSearchFilter=nullFilter({tran_category:searchValue,...getFromDataFilter})
        paginationBody= {key:dstKey0,
            page: page,
            count: paginationDataRef.current.pageSize||count||PAGE_SIZE,
            searchFilter:tempSearchFilter
          }
      }else
      {
          paginationBody= {key:dstKey0,
            page: page,
            count: paginationDataRef.current.pageSize||count||PAGE_SIZE,
          }
      }

      const api_paginationData:any = await AxiosService.post(
        '/UF/pagination',
        paginationBody,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      )
      const records:any = api_paginationData?.data?.records || [];
      if(fromWhere=="onScroll"&&records?.length==0)
        return
      else if(fromWhere=="onScroll")
      {
        let temp:any = page > 1 ? [...dynamicDFDData,...records] : records
        const unique = Array.from(
          new Map(temp.map((item:any) => [item.tran_category + '|' + item.tran_category, item])).values()
        );
        setDynamicDFDData(unique)
        return
      }
      if(searchValue!=""||isFromEvent)
      {
        let temp:any = records
        const unique = Array.from(
          new Map(temp.map((item:any) => [item.tran_category + '|' + item.tran_category, item])).values()
        );
        setDynamicDFDData(unique)
      }else
      {
        let temp:any = [...dynamicDFDData,...records]
        const unique = Array.from(
          new Map(temp.map((item:any) => [item.tran_category + '|' + item.tran_category, item])).values()
        );
        setDynamicDFDData(unique)
      }
    } else {
      if(prevRefreshRef.current==false) // prevent onload data get
        setDynamicDFDData(dfd_transactiontypecomboquery_v1Props );
    }
  }
//setSearchFilters
async function handleSearch0(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"3ece9c920e8a4c53a1055f13d574f79c",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "3ece9c920e8a4c53a1055f13d574f79c",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (total_count_valued4a0eProps?.filterProps?.length) {
    total_count_valued4a0eProps.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet0:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet0)
  settotal_count_valued4a0eProps((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch1(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"8c52992212132d2379b3b5806aca9f29",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "8c52992212132d2379b3b5806aca9f29",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (successful_count_value40cb6Props?.filterProps?.length) {
    successful_count_value40cb6Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet1:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet1)
  setsuccessful_count_value40cb6Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch2(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"546f9fb76be0ef10dd50d1824882a34f",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "546f9fb76be0ef10dd50d1824882a34f",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (failed_count_valuedea61Props?.filterProps?.length) {
    failed_count_valuedea61Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet2:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet2)
  setfailed_count_valuedea61Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch3(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"5498bdee3937b9b3e5602abb2ecdb4b0",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "5498bdee3937b9b3e5602abb2ecdb4b0",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (pending_count_valuea92c7Props?.filterProps?.length) {
    pending_count_valuea92c7Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet3:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet3)
  setpending_count_valuea92c7Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch4(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"e82e9b5ccd282864244ca6c08f167701",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "e82e9b5ccd282864244ca6c08f167701",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (returned_count_value44200Props?.filterProps?.length) {
    returned_count_value44200Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet4:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet4)
  setreturned_count_value44200Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch5(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"3ece9c920e8a4c53a1055f13d574f79c",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "3ece9c920e8a4c53a1055f13d574f79c",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (total_amount_value94b4eProps?.filterProps?.length) {
    total_amount_value94b4eProps.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet5:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet5)
  settotal_amount_value94b4eProps((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch6(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"8c52992212132d2379b3b5806aca9f29",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "8c52992212132d2379b3b5806aca9f29",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (successful_amount_value4bf25Props?.filterProps?.length) {
    successful_amount_value4bf25Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet6:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet6)
  setsuccessful_amount_value4bf25Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch7(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"546f9fb76be0ef10dd50d1824882a34f",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "546f9fb76be0ef10dd50d1824882a34f",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (failed_amont_value45f34Props?.filterProps?.length) {
    failed_amont_value45f34Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet7:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet7)
  setfailed_amont_value45f34Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch8(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"5498bdee3937b9b3e5602abb2ecdb4b0",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "5498bdee3937b9b3e5602abb2ecdb4b0",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (pending_amount_value39f7dProps?.filterProps?.length) {
    pending_amount_value39f7dProps.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet8:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet8)
  setpending_amount_value39f7dProps((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch9(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"e82e9b5ccd282864244ca6c08f167701",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "e82e9b5ccd282864244ca6c08f167701",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (returned_amount_value0715dProps?.filterProps?.length) {
    returned_amount_value0715dProps.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet9:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet9)
  setreturned_amount_value0715dProps((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch10(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"a8e71b51479040f48518e9e075c1f57d",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "a8e71b51479040f48518e9e075c1f57d",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (piecharted4f6Props?.filterProps?.length) {
    piecharted4f6Props.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet10:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet10)
  setpiecharted4f6Props((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
//setSearchFilters
async function handleSearch11(value:any) {
  let mainData: any =  nullFilter({...structuredClone(combo_group35eed), transaction_type_combobox: value})
  let temp: any = {}, filteredData: any = [], filterFlag = true;
  combo_group35eedProps?.needToSpread?.map((keys:any)=>{
    delete mainData?.[keys]
  })
  Object.keys(mainData)?.forEach(key => {
    temp[key] = key
  })
  let filterProps:any=[]
   let spreadedValues:any = [
      {
        "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1",
        nodeBasedData: [                          {
                            "nodeId":"8e458cd7bb544fe7848a7cc646dd5159",
                            "object":{
                              ...temp
                            }
                          },
                    ]
      },
  ]
  let originalFiltervalues:any = [
  {
    "key": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1",
    "nodeBasedData": [
      {
        "nodeId": "8e458cd7bb544fe7848a7cc646dd5159",
        "object": {
          "properties.tran_category": "4c08a16a5e3646d5b09265ab6373ea1b"
        }
      }
    ]
  }
];

  const filterColumn = Object.keys(originalFiltervalues[0]?.nodeBasedData?.[0]?.object ?? {})[0];
  filterProps = combo_group35eedProps?.needToSpread?.length ? spreadedValues : originalFiltervalues;
  let filterData = (await getFilterProps(filterProps, mainData)).map(({ DFDkey, ...rest }: any) => rest);

  filterData=nullFilter(filterData);
  if (transaction_barchartd2b5fProps?.filterProps?.length) {
    transaction_barchartd2b5fProps.filterProps.forEach((existingItem: any) => {
      const matchIndex = filterData.findIndex(
        (f: any) => f.nodeId === existingItem.nodeId
      );
      if (matchIndex >= 0) {
        filterData[matchIndex] = {
          ...existingItem,
          ...filterData[matchIndex]
        };
      } else {
        filterData.push(existingItem);
      }
    });
  }
  if (!value) {
    filterData = filterData.map((f: any) => {
      const filtered = { ...f };
      delete filtered[filterColumn];
      return filtered;
    });
  }
  let te_refreshBody: te_refreshDto = {
    key: filterProps[0].key + ":",
    upId: '',
    refreshFlag: 'Y',
    filterData: filterData,
    count:paginationDataRef.current?.pageSize,
    page:paginationDataRef.current?.page
  }
  if (encryptionFlagCont) {
    te_refreshBody['dpdKey'] = encryptionDpd
    te_refreshBody['method'] = encryptionMethod
  }
  const te_refresh: any = await AxiosService.post(
    '/te/eventEmitter',
    te_refreshBody,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )
if(te_refresh.data.dataset=== "Bulk Data Processing"){
      const paginationFilterData = filterData.reduce((acc: any, item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== 'nodeId' && item[key] !== undefined) {
          acc[key] = item[key]
        }
      })
      return acc
    }, {})

    const { filterData: _, key, ...restBody } = te_refreshBody
    const paginationKey = key?.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:');
    const hasPropertiesKey = Object.keys(paginationFilterData).some(key => key.startsWith("properties."));
    const paginationBody = hasPropertiesKey
      ? { ...restBody, key: paginationKey, filterData: [paginationFilterData] }
      : { ...restBody, key: paginationKey, searchFilter: paginationFilterData };

    // const pagination = await AxiosService.post(
    //   '/UF/pagination',
    //   paginationBody,
    //   {
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // )
  }else{
    if(te_refresh.data.dataset.data)
    filteredData = te_refresh.data.dataset.data
  }
  let neglet11:any=[]
  filterData = await clearSetSarchFilterData(filterData,neglet11)
  settransaction_barchartd2b5fProps((prev: any) => {
  let mergedData: any;

  mergedData = [...filterData];
  return {
    ...prev,
    filterProps: mergedData,
    filteredData:filteredData,
    filterFlag:filterFlag,
    filterControllers: {
      ...prev.filterControllers,
      transaction_type_combobox3ea1b: true
    }
  };
  });
  }
  ///////////////
  const [selectedData,setselectedData]=useState("")
  const selectedDataRef = useRef(selectedData);
  useEffect(() => { selectedDataRef.current = selectedData; }, [selectedData]);
  const handleOnUpdate=async(data:any)=>{

    setcombo_group35eed((pre:any)=>({...pre,transaction_type_combobox:data?.tran_category}))
    setselectedData(data?.tran_category)
  ///////////

    let selectedObj=dynamicDFDData?.find((items:any)=>(items?.tran_category == data?.tran_category && items?.tran_category == data?.tran_category)) || {};  
    try{
    setIsProcessing(true);
    let filterValue = data?.tran_category;

    await  handleSearch0(filterValue);
    await  handleSearch1(filterValue);
    await  handleSearch2(filterValue);
    await  handleSearch3(filterValue);
    await  handleSearch4(filterValue);
    await  handleSearch5(filterValue);
    await  handleSearch6(filterValue);
    await  handleSearch7(filterValue);
    await  handleSearch8(filterValue);
    await  handleSearch9(filterValue);
    await  handleSearch10(filterValue);
    await  handleSearch11(filterValue);
    let copyFormhandlerData :any = {}
    // if(Object.keys(selectedObj).length){
  // }
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
    }finally{
      setIsProcessing(false);
    }
  }
  const handleBlur = async (data:any="") => {
    //validation
    handleCustomCode()
  }

  const combo_group35eedRef = useRef<any>(combo_group35eed);
  useEffect(() => { combo_group35eedRef.current = combo_group35eed; }, [combo_group35eed]);
    useEffect(()=>{
        handleBlur()
    const handler = (id:any) => {
      if (id === "4c08a16a5e3646d5b09265ab6373ea1b") {
        handleOnUpdate({
          value:selectedData,
          text:combo_group35eedRef?.current?.transaction_type_combobox||""
        });
      }
    };
    eventBus.on("triggerElement|onChange", handler);
    return () => {
      eventBus.off("triggerElement|onChange", handler);
    };
    },[])
    useEffect(()=>{
    if(transaction_type_combobox3ea1b?.trigger===undefined || !transaction_type_combobox3ea1b?.trigger) return;
    handleOnUpdate({transaction_type_combobox:combo_group35eedRef?.current?.transaction_type_combobox||""});
  },[transaction_type_combobox3ea1b?.trigger])

  useEffect(()=>{
    if(!combo_group35eed?.transaction_type_combobox)
    {
      setselectedData('')
    }else
    {

      if(customerportal_v1?.__sessionGroups?.includes("combo_group35eed")){
        let formBindedData:any=dynamicDFDData?.find((item:any)=>(item?.tran_category==(combo_group35eed?.transaction_type_combobox || selectedData)))?.tran_category || combo_group35eed?.transaction_type_combobox;
        setselectedData(formBindedData)
      }else{
        let formBindedData:any=dynamicDFDData?.find((item:any)=>(item?.tran_category==(selectedData || combo_group35eed?.transaction_type_combobox)))?.tran_category || combo_group35eed?.transaction_type_combobox;
        setselectedData(formBindedData)
      }
    }
  },[combo_group35eed?.transaction_type_combobox])

  const [search, setSearch] = useState("");
return (
  <div 
    style={{
      gridColumn: `7 / 12`,
      gridRow: `9 / 19`, 
      gap:``,
      height: `100%`, 
      overflow: 'visible',
      display: 'flex',
      flexDirection: 'column'
 }} >
      <Combobox
      //style props
        className="!rounded-xl"
        search={search}
        setSearch={setSearch}
        disabled= {transaction_type_combobox3ea1b?.isDisabled ? true : false}
        contentAlign={"center"}
        validationState={validate?.customerPortal_v1?.transaction_type_combobox ? "invalid" : undefined}
        onBlur={handleBlur}
        isStatic={false}
        placeholder={ "Select"}
        value={selectedData}
        onChange={handleOnUpdate}

        toSave="tran_category"
        toDisplay="tran_category"
        isArray={false}
        isMultiple={false}
        dynamicData={dynamicDFDData||[]}
        getPaginationData={getDropdownData}
        initialPage ={paginationData.page || 1}
        pageCount ={paginationData.pageSize || PAGE_SIZE}
      />
    
  </div>
  )
}
