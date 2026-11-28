// old logic
// "use client"
// import { TotalContext, TotalContextProps } from "../globalContext";
// import { useContext } from "react";

// // Pure function that does the logic
// export function handledfdrefresh(nodename:any, setRefetch:any){
//     let data:any = {
//   name973ca: 'userdfd_v1',
//   agee3b87: 'userdfd_v1',
//   user_ida2a2a: 'usedetailsdfd_v1',
//   phonebc3ea: 'usedetailsdfd_v1',
//   id76e97: 'usedetailsdfd_v1',
//   checkpc644a: 'usedetailsdfd_v1',
//   progress3b6ff: 'userdfd_v1'
// }


//     if(nodename in data)
//     {
//         setRefetch((pre:any)=>({...pre,[data[nodename]]:!pre[data[nodename]]}))
//     }

//     return
// }

// // Hook that uses context - call this from your components
// export function useHandleDfdRefresh(){
//     const {setRefetch} = useContext(TotalContext) as TotalContextProps;

//     return (nodename:any) => {
//         handledfdrefresh(nodename, setRefetch);
//     };
// }
//----------------------------------


"use client"
import { TotalContext, TotalContextProps } from "@/app/globalContext";
import { useContext } from "react";
import { api_paginationDto, te_refreshDto } from "@/app/interfaces/interfaces";
import { AxiosService } from "@/app/components/axiosService";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from "./GlobalContext";
let inProgressKeys:any[] = [];

export async function dfdRefreshContext(dfdkey:any,setState:any,page:any,count:any,dpdEncryption:any,toast:any,token:any){
  if (inProgressKeys.includes(dfdkey)) {
    return; 
  }
  inProgressKeys.push(dfdkey)
  
  try{
    let usedetailsdfd_v1Body:te_refreshDto={
          key: dfdkey+":",
          refreshFlag: "Y",
          count:parseInt(count) || 10,
          page:parseInt(page) || 1
    }
    if (dpdEncryption?.encryptionFlagPage) {          
      usedetailsdfd_v1Body["dpdKey"] = dpdEncryption?.encryptionDpd;
      usedetailsdfd_v1Body["method"] = dpdEncryption?.encryptionMethod;
    }
    // if(parentchildindivitualsave_v1Props.length > 0){
    //   let filterData :any[] =[];
    //   for(let i=0;i< parentchildindivitualsave_v1Props.length;i++){
    //     if(parentchildindivitualsave_v1Props[i].DFDkey == dfdkey){
    //       delete parentchildindivitualsave_v1Props[i].DFDkey;
    //       filterData.push(parentchildindivitualsave_v1Props[i])
    //     }           
    //   }
    //   usedetailsdfd_v1Body['filterData'] = filterData;
    // }
    const usedetailsdfd_v1Data:any=await AxiosService.post("/te/eventEmitter",usedetailsdfd_v1Body,{
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (usedetailsdfd_v1Data?.data?.dataset) {
      setState(usedetailsdfd_v1Data?.data?.dataset?.data || []);
    }else{
      //////////////
    let dstKey:any=usedetailsdfd_v1Body?.key || ""
    dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");

    const api_paginationBody: api_paginationDto = {
      key: dstKey,
      count:parseInt(count) || 10,
      page:parseInt(page) || 1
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
    setState(api_paginationData?.data?.records || []);
    }
    return
  }catch(err){
    console.log(err)
  }
  finally{
     const index = inProgressKeys.indexOf(dfdkey);
      if (index > -1) {
        inProgressKeys.splice(index, 1);
      }
  }
}



export function useHandleDfdRefresh(){


    const {dfd_loginnamequery_v1Props,setdfd_loginnamequery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_currentdatetimequery_v1Props,setdfd_currentdatetimequery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_availablebalanceamount_v1Props,setdfd_availablebalanceamount_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_recenttransactionsquery_v1Props,setdfd_recenttransactionsquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_daterangecomboquery_v1Props,setdfd_daterangecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_transactiontypecomboquery_v1Props,setdfd_transactiontypecomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_processstatuscomboquery_v1Props,setdfd_processstatuscomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cardtotalquery_v1Props,setdfd_cardtotalquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cardsuccessquery_v1Props,setdfd_cardsuccessquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cardfailedquery_v1Props,setdfd_cardfailedquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cardpendingquery_v1Props,setdfd_cardpendingquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cardreturnedquery_v1Props,setdfd_cardreturnedquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cptransactionbarchartquery_v1Props,setdfd_cptransactionbarchartquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cptransactionpiechart_v1Props,setdfd_cptransactionpiechart_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cashfromcustbindfunction_v1Props,setdfd_cashfromcustbindfunction_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_cashinagentnamebindquery_v1Props,setdfd_cashinagentnamebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_custdetailgroupquery_v1Props,setdfd_custdetailgroupquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_fromwalletcustquery_v1Props,setdfd_fromwalletcustquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_viewalltranquery_v1Props,setdfd_viewalltranquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_custmobilenocomboquery_v1Props,setdfd_custmobilenocomboquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const toast=useInfoMsg();
    const { token } = useGlobal();

    return (nodename:any,page:any=1,count:any=10,dpdEncryption:any) => {
            if("welcome_user_name_text8c315"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:loginNameQuery:AFVK:v1",setdfd_loginnamequery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("welcome_date_textbcbff"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:currentDateTimeQuery:AFVK:v1",setdfd_currentdatetimequery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("available_balance_amount_value65073"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1",setdfd_availablebalanceamount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("start_send_amount_valueb1ba8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("date_range_combobox94fcf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:dateRangeComboQuery:AFVK:v1",setdfd_daterangecomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("transaction_type_combobox3ea1b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1",setdfd_transactiontypecomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_combobox46647"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:processStatusComboQuery:AFVK:v1",setdfd_processstatuscomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("total_count_valued4a0e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",setdfd_cardtotalquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("total_amount_value94b4e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",setdfd_cardtotalquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("successful_count_value40cb6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",setdfd_cardsuccessquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("successful_amount_value4bf25"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",setdfd_cardsuccessquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failed_count_valuedea61"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",setdfd_cardfailedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failed_amont_value45f34"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",setdfd_cardfailedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("pending_count_valuea92c7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",setdfd_cardpendingquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("pending_amount_value39f7d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",setdfd_cardpendingquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("returned_count_value44200"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",setdfd_cardreturnedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("returned_amount_value0715d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",setdfd_cardreturnedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("transaction_barchartd2b5f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1",setdfd_cptransactionbarchartquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("piecharted4f6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1",setdfd_cptransactionpiechart_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("recent_tran_textb9c6a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("recent_tran_amount_text4f7d8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("recent_tran_process_status_text45c2a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("recent_tran_id_textee6f8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("recent_tran_date_text114a9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cust_customwidget949f2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashFromcustBindFunction:AFVK:v1",setdfd_cashfromcustbindfunction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_agent_till_code_comboboxeb499"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("customwidgetc5320"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custDetailGroupQuery:AFVK:v1",setdfd_custdetailgroupquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_from_wallet_name_value67c62"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1",setdfd_fromwalletcustquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_from_wallet_moblie_value30bb1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1",setdfd_fromwalletcustquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_from_wallet_amount_value524d1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1",setdfd_availablebalanceamount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_review_legal_name_valuebcfd8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_review_agent_code_value15e3d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_review_physical_address_value4aa65"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("withdraw_cash_review_town_value5c30c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_referencecd9c4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_date_and_timed4eee"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_type4a499"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_senderda0f2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_beneficiaryb43cc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_amount860a0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_all_process_status8407b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_referenceb237b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_date_and_timeac372"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_all_type473fd"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_sendere2987"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_beneficiary9f5f5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_amount87cec"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_process_statusba406"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_reference29370"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_date_and_time09c14"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_typec2c69"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_sender8ed8a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_beneficiary58ef3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_amount49cc6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_process_status4c1a2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_referencef5029"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_date_and_time01e22"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_typee2b4a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_sender14f3c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_beneficiaryc0511"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_amount16514"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_process_statusbed3e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("current_date_text94ee4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:currentDateTimeQuery:AFVK:v1",setdfd_currentdatetimequery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("till_value_bind_text30196"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("available_balance_amount_value1714a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1",setdfd_availablebalanceamount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("start_send_currency_value69b6e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("date_range_combobox8bf80"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:dateRangeComboQuery:AFVK:v1",setdfd_daterangecomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("transaction_type_comboboxe7b4c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:transactionTypeComboQuery:AFVK:v1",setdfd_transactiontypecomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_combobox58de9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:processStatusComboQuery:AFVK:v1",setdfd_processstatuscomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("total_count_value774b0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",setdfd_cardtotalquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("total_amount_value009aa"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardTotalQuery:AFVK:v1",setdfd_cardtotalquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("successful_count_value53b96"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",setdfd_cardsuccessquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("successful_amount_value5721e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardSuccessQuery:AFVK:v1",setdfd_cardsuccessquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failed_count_valued27be"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",setdfd_cardfailedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failed_amont_value33197"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardFailedQuery:AFVK:v1",setdfd_cardfailedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("pending_count_value12136"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",setdfd_cardpendingquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("pending_amount_valuec24a3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardPendingQuery:AFVK:v1",setdfd_cardpendingquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("returned_count_value80eef"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",setdfd_cardreturnedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("returned_amount_value45c0e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cardReturnedQuery:AFVK:v1",setdfd_cardreturnedquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("transaction_barchartf5611"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionBarchartQuery:AFVK:v1",setdfd_cptransactionbarchartquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("piechart25408"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cpTransactionPieChart:AFVK:v1",setdfd_cptransactionpiechart_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_cr_amount_text2c45b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_category_text7101c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_created_date_text6ba94"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_id_text7e99e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_process_status_text8839e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cust_customwidget62d70"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashFromcustBindFunction:AFVK:v1",setdfd_cashfromcustbindfunction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("customer_number_dropdown98bdf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custMobileNoComboQuery:AFVK:v1",setdfd_custmobilenocomboquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("customwidget8a23d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:custDetailGroupQuery:AFVK:v1",setdfd_custdetailgroupquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("legal_name_text7800e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trading_name_text3e48c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("available_balance1_amount_value59dee"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:availableBalanceAmount:AFVK:v1",setdfd_availablebalanceamount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("customer_name_text73aa4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:fromWalletCustQuery:AFVK:v1",setdfd_fromwalletcustquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trading_name_text658bf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1",setdfd_cashinagentnamebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_textb63ff"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:recentTransactionsQuery:AFVK:v1",setdfd_recenttransactionsquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("reference6a93e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dateandtime93b9f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("type214e0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("senderd4249"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("beneficiaryadb25"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amount29ec3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("process_status6d79f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_reference3ce25"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_dateandtime1a272"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_type0d27b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_sender344be"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_beneficiaryddec4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_amount887be"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("success_process_status76b21"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_referencef7ac2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure__dateandtime35b9e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_type19aba"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_sender82af9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_beneficiary4b335"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_amount2cfae"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("failure_process_statusc945f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_referenceccc7a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_dateandtimee4bbf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_typea7198"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_senderba872"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_beneficiaryeadc8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_amount24825"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("return_process_status9bc91"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1",setdfd_viewalltranquery_v1Props,page,count,dpdEncryption,toast,token);
            }
    };
}

 