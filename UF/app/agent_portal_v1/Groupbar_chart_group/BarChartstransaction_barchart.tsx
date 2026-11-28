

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
  const {bar_chart_label47b6d, setbar_chart_label47b6d}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_barchartf5611, settransaction_barchartf5611}= useContext(TotalContext) as TotalContextProps;  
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
  const {transaction_barchartf5611Props, settransaction_barchartf5611Props} = useContext(TotalContext) as TotalContextProps;
  //////////////




  const handleMapperDetails=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
     // orchestration API call
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "eee78d002495e122f807ae16da443f10",
      "18a8159e107bc00f86c867f94b9f5611"
    );
    let code:string= orchestrationData?.data?.code;
      if (code != '') {
        let codeStates: Record<string, any> = {}
          codeStates['over_all_agent_group']  = over_all_agent_groupd5815,
          codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815,
          codeStates['agent_home_header_group']  = agent_home_header_group4253e,
          codeStates['setagent_home_header_group'] = setagent_home_header_group4253e,
          codeStates['agent_home_group']  = agent_home_group9fa21,
          codeStates['setagent_home_group'] = setagent_home_group9fa21,
          codeStates['group']  = group333bb,
          codeStates['setgroup'] = setgroup333bb,
          codeStates['cash_in_group']  = cash_in_group0c9f4,
          codeStates['setcash_in_group'] = setcash_in_group0c9f4,
          codeStates['cash_out_group']  = cash_out_group794cd,
          codeStates['setcash_out_group'] = setcash_out_group794cd,
          codeStates['all_transaction_group']  = all_transaction_groupf1126,
          codeStates['setall_transaction_group'] = setall_transaction_groupf1126,
          codeStates['authorizations_group']  = authorizations_groupebbd9,
          codeStates['setauthorizations_group'] = setauthorizations_groupebbd9,
          codeStates['combo_group']  = combo_groupfbe49,
          codeStates['setcombo_group'] = setcombo_groupfbe49,
          codeStates['card_group']  = card_groupd8ab5,
          codeStates['setcard_group'] = setcard_groupd8ab5,
          codeStates['total_group']  = total_group865ac,
          codeStates['settotal_group'] = settotal_group865ac,
          codeStates['successful_group']  = successful_group6db4a,
          codeStates['setsuccessful_group'] = setsuccessful_group6db4a,
          codeStates['failed_group']  = failed_groupad486,
          codeStates['setfailed_group'] = setfailed_groupad486,
          codeStates['pending_group']  = pending_group712e3,
          codeStates['setpending_group'] = setpending_group712e3,
          codeStates['returned_group']  = returned_groupdcfcf,
          codeStates['setreturned_group'] = setreturned_groupdcfcf,
          codeStates['bar_chart_group']  = bar_chart_group43f10,
          codeStates['setbar_chart_group'] = setbar_chart_group43f10,
          codeStates['piea_chart_group']  = piea_chart_groupb5c9e,
          codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e,
          codeStates['recent_transactions_group']  = recent_transactions_groupf5c36,
          codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36,
          codeStates['recent_tran_value_group']  = recent_tran_value_group8d7fb,
          codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb,
          codeStates['agent_cash_in_header_group']  = agent_cash_in_header_group0047a,
          codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a,
          codeStates['cash_in_sub_group']  = cash_in_sub_group517b6,
          codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6,
          codeStates['details_group']  = details_group2ccae,
          codeStates['setdetails_group'] = setdetails_group2ccae,
          codeStates['details_sub_group']  = details_sub_group1cc92,
          codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92,
          codeStates['banda_enterprise_group']  = banda_enterprise_group123ad,
          codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
          codeStates['review_group']  = review_groupe9047,
          codeStates['setreview_group'] = setreview_groupe9047,
          codeStates['pin_group']  = pin_group6b7b3,
          codeStates['setpin_group'] = setpin_group6b7b3,
          codeStates['pin_value_group']  = pin_value_groupa4179,
          codeStates['setpin_value_group'] = setpin_value_groupa4179,
          codeStates['processing_group']  = processing_groupcf32d,
          codeStates['setprocessing_group'] = setprocessing_groupcf32d,
          codeStates['view_all_group']  = view_all_group49440,
          codeStates['setview_all_group'] = setview_all_group49440,
          codeStates['list_group']  = list_group0a42e,
          codeStates['setlist_group'] = setlist_group0a42e,
          codeStates['success_list_group']  = success_list_groupc4f8b,
          codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b,
          codeStates['failure_list_group']  = failure_list_group9531a,
          codeStates['setfailure_list_group'] = setfailure_list_group9531a,
          codeStates['return_list_group']  = return_list_group8f2a3,
          codeStates['setreturn_list_group'] = setreturn_list_group8f2a3,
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
        setbar_chart_group43f10((pre: any) => ({
          ...pre,
          total_count: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.total_count
            : "0"
        }))
        setData(api_paginationData.data.records);
      }else{
      if(filterFlag){
        setbar_chart_group43f10((pre: any) => ({
          ...pre,
          total_count: transaction_barchartf5611Props?.filteredData?.length > 0
            ? transaction_barchartf5611Props?.filteredData[0]?.total_count
            : "0"
        }))
        setData(transaction_barchartf5611Props?.filteredData);
      }else if(Array.isArray(dfd_cptransactionbarchartquery_v1Props) && dfd_cptransactionbarchartquery_v1Props && !bar_chart_group43f10.total_count){
          setData(dfd_cptransactionbarchartquery_v1Props);
          setbar_chart_group43f10((pre:any)=>({...pre,total_count:dfd_cptransactionbarchartquery_v1Props[0]?.total_count}));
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
   },[transaction_barchartf5611?.refresh])

  useEffect(() => {
    if(Array.isArray(dfd_cptransactionbarchartquery_v1Props) && dfd_cptransactionbarchartquery_v1Props?.length > 0){
      setData(dfd_cptransactionbarchartquery_v1Props);
      setbar_chart_group43f10((pre:any)=>({...pre,total_count:dfd_cptransactionbarchartquery_v1Props[0]?.total_count}));
    }
  },[dfd_cptransactionbarchartquery_v1Props])

  // setSearchFilters - gated initial load once all required filter controllers report ready
  useEffect(() => {
    if (transaction_barchartf5611Props?.filterInitalLoad) return;

    const filterControllers = transaction_barchartf5611Props?.filterControllers ?? {};
    const jsonEntry = (filterData as any[]).find((e: any) => e['transaction_barchartf5611']);
    const requiredKeys: string[] = jsonEntry
      ? Object.keys(jsonEntry['transaction_barchartf5611']).filter((k: string) => jsonEntry['transaction_barchartf5611'][k] === false)
      : [];

    if (requiredKeys.length === 0) {
      handleMapperDetails(transaction_barchartf5611Props?.filterProps,transaction_barchartf5611Props?.filterFlag);
      return;
    }

    const allReady = requiredKeys.every((k: string) => filterControllers[k] === true);
    if (!allReady) return;

    skipNextFilterPropsRef.current = true;
    settransaction_barchartf5611Props((prev: any) => ({ ...prev, filterInitalLoad: true }));
    handleMapperDetails(transaction_barchartf5611Props?.filterProps,transaction_barchartf5611Props?.filterFlag);
  },[transaction_barchartf5611Props?.filterControllers])

  // subsequent filterProps changes, once the gated initial load has completed
  useEffect(() => {
    if (skipNextFilterPropsRef.current) {
      skipNextFilterPropsRef.current = false;
      return;
    }
    if (!transaction_barchartf5611Props?.filterInitalLoad) return;
    if (!transaction_barchartf5611Props?.filterProps) return;
    handleMapperDetails(transaction_barchartf5611Props?.filterProps,transaction_barchartf5611Props?.filterFlag);
  },[transaction_barchartf5611Props?.filterProps])

 
  if (transaction_barchartf5611?.isHidden) {
    return <></>
  }
  return (
    <div
      className="w-full h-full"
      style={{gridColumn: `1 / 25`,gridRow: `9 / 65`, gap:``, height: `100%`}}
    >
      <BarChart
        data={data}
        showCurrencySign = "₹"
        className = ""
        numberKey= {'total_count'}
        fillContainer={true}
        colors = {["#777bac"]}
        contentAlign="left"
        onClick={handleBarClick}
      />
    </div>
  );
}
