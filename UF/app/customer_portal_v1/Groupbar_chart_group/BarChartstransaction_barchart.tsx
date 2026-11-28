

'use client'
import { useContext, useEffect, useState, useRef } from 'react';
import { codeExecution } from '@/app/utils/codeExecution';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from '@/app/components/axiosService';
import { te_refreshDto } from "@/app/interfaces/interfaces";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext';
import { Tooltip } from '@/components/Tooltip';
import {BarChart} from '@/components/BarChart';
import { Text } from "@/components/Text";
import { HeaderPosition, TooltipProps as TooltipPropsType } from "@/types/global";
import { Card } from '@/components/Card';
import i18n from '@/app/components/i18n';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { getFilterProps } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import filterData from '@/context/filterdata.json';

type ContentAlign = "left" | "center" | "right";

interface BarChartsbarChartCompProps {
  lockedData:any;
  setLockedData:any;
  encryptionFlagCompData: any;
  setIsProcessing: any;
  controlData: any;
}

export default function BarChartstransaction_barchart({ 
  lockedData,
  setLockedData,
  encryptionFlagCompData,
  setIsProcessing,
  controlData
}: BarChartsbarChartCompProps) {
  const { token } = useGlobal();
  const { globalState, setGlobalState } = useContext(TotalContext) as TotalContextProps;
  const { accessProfile, setAccessProfile } = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const [data,setData] = useState<any[]>([]);
  const {dfd_cptransactionbarchartquery_v1Props, setdfd_cptransactionbarchartquery_v1Props} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const prevRefreshRef = useRef<any>(false);
  const skipNextFilterPropsRef = useRef(false);
  const refreshInitRef = useRef(false);
  const toast : Function = useInfoMsg();
  const keyset:any=i18n.keyset("language"); 
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState<number>(1);
  /////////////
   //another screen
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
  const {bar_chart_labela7e3e, setbar_chart_labela7e3e}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_barchartd2b5f, settransaction_barchartd2b5f}= useContext(TotalContext) as TotalContextProps;  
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
  const {transaction_barchartd2b5fProps, settransaction_barchartd2b5fProps} = useContext(TotalContext) as TotalContextProps;
  //////////////




  const handleMapperDetails=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
     // orchestration API call
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "3c0f6cc711f14118889f200e95d74614",
      "76256f0bdc9b4bddbcdff618315d2b5f"
    );
    let code:string= orchestrationData?.data?.code;
      if (code != '') {
        let codeStates: Record<string, any> = {}
          codeStates['over_all_group']  = over_all_group68d1c,
          codeStates['setover_all_group'] = setover_all_group68d1c,
          codeStates['welcome_header_group']  = welcome_header_groupcfa79,
          codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79,
          codeStates['cust_home_group']  = cust_home_group04bcd,
          codeStates['setcust_home_group'] = setcust_home_group04bcd,
          codeStates['available_balance_group']  = available_balance_groupad6c4,
          codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4,
          codeStates['withdraw_cash_home_group']  = withdraw_cash_home_groupc88a7,
          codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7,
          codeStates['send_money_home_group']  = send_money_home_groupb053a,
          codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a,
          codeStates['approval_requests_home_group']  = approval_requests_home_group69bb3,
          codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3,
          codeStates['all_transaction_home_group']  = all_transaction_home_group51b3c,
          codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c,
          codeStates['combo_group']  = combo_group35eed,
          codeStates['setcombo_group'] = setcombo_group35eed,
          codeStates['card_group']  = card_group5d85c,
          codeStates['setcard_group'] = setcard_group5d85c,
          codeStates['total_group']  = total_group193ba,
          codeStates['settotal_group'] = settotal_group193ba,
          codeStates['successful_group']  = successful_groupf688b,
          codeStates['setsuccessful_group'] = setsuccessful_groupf688b,
          codeStates['failed_group']  = failed_groupa8ec6,
          codeStates['setfailed_group'] = setfailed_groupa8ec6,
          codeStates['pending_group']  = pending_groupeaca2,
          codeStates['setpending_group'] = setpending_groupeaca2,
          codeStates['returned_group']  = returned_group532f9,
          codeStates['setreturned_group'] = setreturned_group532f9,
          codeStates['bar_chart_group']  = bar_chart_group74614,
          codeStates['setbar_chart_group'] = setbar_chart_group74614,
          codeStates['pie_chart_group']  = pie_chart_groupb6484,
          codeStates['setpie_chart_group'] = setpie_chart_groupb6484,
          codeStates['recent_transactions_group']  = recent_transactions_groupf7d0c,
          codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c,
          codeStates['dynamic_recent_group']  = dynamic_recent_groupb02d3,
          codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3,
          codeStates['withdraw_cash_group']  = withdraw_cash_group4099a,
          codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a,
          codeStates['withdraw_cash_sub_group']  = withdraw_cash_sub_group8bf8e,
          codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e,
          codeStates['details_group']  = details_groupcdb2c,
          codeStates['setdetails_group'] = setdetails_groupcdb2c,
          codeStates['withdraw_cash_details_sub_group']  = withdraw_cash_details_sub_groupde580,
          codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580,
          codeStates['withdraw_cash_from_wallet_group']  = withdraw_cash_from_wallet_group8753a,
          codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
          codeStates['withdraw_cash_amount_to_withdraw_group']  = withdraw_cash_amount_to_withdraw_grouped730,
          codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
          codeStates['withdraw_cash_review_group']  = withdraw_cash_review_groupa92ad,
          codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad,
          codeStates['withdraw_cash_pin_group']  = withdraw_cash_pin_group9bed5,
          codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5,
          codeStates['withdraw_cash_pin_sub_group']  = withdraw_cash_pin_sub_group4c557,
          codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557,
          codeStates['transactions_header_group']  = transactions_header_groupdaf43,
          codeStates['settransactions_header_group'] = settransactions_header_groupdaf43,
          codeStates['transaction_sub_group']  = transaction_sub_group74d13,
          codeStates['settransaction_sub_group'] = settransaction_sub_group74d13,
          codeStates['transaction_view_all_list_group']  = transaction_view_all_list_groupdf554,
          codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554,
          codeStates['transaction_success_list_group']  = transaction_success_list_group6f30e,
          codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e,
          codeStates['transaction_failure_list_group']  = transaction_failure_list_groupa6a9e,
          codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e,
          codeStates['transaction_return_list_group']  = transaction_return_list_group4ab36,
          codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36,
        codeExecution(code,codeStates);
      }
      if ("hasLogicCenter" in dfd_cptransactionbarchartquery_v1Props && !dfd_cptransactionbarchartquery_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_cptransactionbarchartquery_v1Props.dstKey,
            page: +orchestrationData?.data?.action?.pagination?.page,
            count: +orchestrationData?.data?.action?.pagination?.count,
            filterData: searchFilter
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        setbar_chart_group74614((pre: any) => ({
          ...pre,
          name: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.name
            : "0"
        }))
        setData(api_paginationData.data.records);
      }else{
      if(filterFlag){
        setbar_chart_group74614((pre: any) => ({
          ...pre,
          name: transaction_barchartd2b5fProps?.filteredData?.length > 0
            ? transaction_barchartd2b5fProps?.filteredData[0]?.name
            : "0"
        }))
        setData(transaction_barchartd2b5fProps?.filteredData);
      }else if(Array.isArray(dfd_cptransactionbarchartquery_v1Props) && dfd_cptransactionbarchartquery_v1Props && !bar_chart_group74614.name){
          setData(dfd_cptransactionbarchartquery_v1Props);
          setbar_chart_group74614((pre:any)=>({...pre,name:dfd_cptransactionbarchartquery_v1Props[0]?.name}));
        }
      }
      if(Array.isArray(dfd_cptransactionbarchartquery_v1Props)){
        return
      }
    }catch(err){
      console.log(err);
    }
  }

  const handleClick=async(value?:any)=>{
    try{
    setIsProcessing(true);
    if(value){
    }
    let te_eventEmitter : any =  {};
    let copyFormhandlerData :any = {}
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


  const handleBarClick = async (barData: any, index: number, event: React.MouseEvent) => {
    const clickedName = barData?.payload?.name;
    await handleClick(clickedName);
  };

  useEffect(() => {
    if (!refreshInitRef.current) {
      refreshInitRef.current = true;
      return;
    }
    handleMapperDetails();
   },[transaction_barchartd2b5f?.refresh])

  useEffect(() => {
    if(Array.isArray(dfd_cptransactionbarchartquery_v1Props) && dfd_cptransactionbarchartquery_v1Props?.length > 0){
      setData(dfd_cptransactionbarchartquery_v1Props);
      setbar_chart_group74614((pre:any)=>({...pre,name:dfd_cptransactionbarchartquery_v1Props[0]?.name}));
    }
  },[dfd_cptransactionbarchartquery_v1Props])

  // setSearchFilters - gated initial load once all required filter controllers report ready
  useEffect(() => {
    if (transaction_barchartd2b5fProps?.filterInitalLoad) return;

    const filterControllers = transaction_barchartd2b5fProps?.filterControllers ?? {};
    const jsonEntry = (filterData as any[]).find((e: any) => e['transaction_barchartd2b5f']);
    const requiredKeys: string[] = jsonEntry
      ? Object.keys(jsonEntry['transaction_barchartd2b5f']).filter((k: string) => jsonEntry['transaction_barchartd2b5f'][k] === false)
      : [];

    if (requiredKeys.length === 0) {
      handleMapperDetails(transaction_barchartd2b5fProps?.filterProps,transaction_barchartd2b5fProps?.filterFlag);
      return;
    }

    const allReady = requiredKeys.every((k: string) => filterControllers[k] === true);
    if (!allReady) return;

    skipNextFilterPropsRef.current = true;
    settransaction_barchartd2b5fProps((prev: any) => ({ ...prev, filterInitalLoad: true }));
    handleMapperDetails(transaction_barchartd2b5fProps?.filterProps,transaction_barchartd2b5fProps?.filterFlag);
  },[transaction_barchartd2b5fProps?.filterControllers])

  // subsequent filterProps changes, once the gated initial load has completed
  useEffect(() => {
    if (skipNextFilterPropsRef.current) {
      skipNextFilterPropsRef.current = false;
      return;
    }
    if (!transaction_barchartd2b5fProps?.filterInitalLoad) return;
    if (!transaction_barchartd2b5fProps?.filterProps) return;
    handleMapperDetails(transaction_barchartd2b5fProps?.filterProps,transaction_barchartd2b5fProps?.filterFlag);
  },[transaction_barchartd2b5fProps?.filterProps])

 
  if (transaction_barchartd2b5f?.isHidden) {
    return <></>
  }
  return (
    <div
      className="w-full h-full"
      style={{gridColumn: `1 / 25`,gridRow: `9 / 65`, gap:``, height: `100%`}}
    >
      <BarChart
        data={data}
        className = ""
        numberKey= {["success_count","pending_count","failed_count","returned_count"]}
        fillContainer={true}
        colors = {["#185FA5","#dd8740","#433c53","#608151"]}
        contentAlign="left"
        onClick={handleBarClick}
      />
    </div>
  );
}
