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
import getErrorMessage from '@/app/utils/errorMessage';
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
      toast(getErrorMessage(api_paginationData?.data), 'danger')
      return
    }
    setState(api_paginationData?.data?.records || []);
    }
    return
  }catch(err){
    console.log(err)
    toast(getErrorMessage(err), 'danger');
  }
  finally{
     const index = inProgressKeys.indexOf(dfdkey);
      if (index > -1) {
        inProgressKeys.splice(index, 1);
      }
  }
}



export function useHandleDfdRefresh(){


    const {dfd_transaction_transactionproduct_v1Props,setdfd_transaction_transactionproduct_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_transactionproductstatuscount_v1Props,setdfd_transactionproductstatuscount_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_journey_v1Props,setdfd_journey_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_transaction_v1Props,setdfd_transaction_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_combocurrencysearch_v1Props,setdfd_combocurrencysearch_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_currencycombo_v1Props,setdfd_currencycombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_trancodecombo_v1Props,setdfd_trancodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_beneficiarylistquery_v1Props,setdfd_beneficiarylistquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_chequebindquery_v1Props,setdfd_chequebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_commentlist_v1Props,setdfd_commentlist_v1Props} = useContext(TotalContext) as TotalContextProps;
    const toast=useInfoMsg();
    const { token } = useGlobal();

    return (nodename:any,page:any=1,count:any=10,dpdEncryption:any) => {
            if("value_date_view_all3cde3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_view_all54da6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_view_all4fb9e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_view_all25d70"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_view_all88d6b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_view_all19d14"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_view_all4c6e6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_view_allf383c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_view_allf1723"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_view_all33724"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_view_all82afd"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_view_all47e6b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_view_allb0df6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_failure_queue97022"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_failure_queuef9d2d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_failure_queue0af07"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_failure_queue1f621"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_failure_queue95d4e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_failure_queuea7246"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_failure_queued2c9d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_failure_queue2bbd0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_failure_queue57c4d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_failure_queue12297"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_failure_queue42953"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_failure_queue09d7a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_failure_queue0aef8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_success_queue7b672"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_operational_pending10a49"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_success_queue867c6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_success_queuebed59"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_success_queueda254"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_success_queue60480"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_success_queueaaeca"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_success_queuef8e88"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_success_queueb80d4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_success_queue7c209"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_success_queueeddaf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_success_queue2f950"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_success_queue019a2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_return_queued2ef4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_return_queue49935"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_return_queue9bc38"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_return_queue13566"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_return_queue2f324"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_return_queue21a57"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_return_queuec8b2c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_return_queue238cd"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_return_queue13fec"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_return_queuee5e11"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_return_queuebdabb"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_return_queuef37f7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_return_queue95903"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("batch_name4ab83"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",setdfd_transactionproductstatuscount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuid11477"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",setdfd_transactionproductstatuscount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trs_status26fe6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",setdfd_transactionproductstatuscount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("count59dc8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transactionProductStatusCount:AFVK:v1",setdfd_transactionproductstatuscount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("operational_pending_journey1a1a5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:journey:AFVK:v1",setdfd_journey_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_operational_pendingc6e1e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_operational_pending5146b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_operational_pendingcd5d0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_operational_pending34b99"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_operational_pending70e3f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_operational_pendingf9a9c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_operational_pending108f5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_operational_pending2726a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_operational_pendingbce21"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuid_operational_pendinga8ff6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_operational_pending6ecd4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_operational_pending2ab87"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_operational_pending282bc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_operational_pending0df81"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("process_typee99d4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_technical_pendinge0800"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_technical_pendingbc856"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_failure_queuec1013"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_failure_queue6e6de"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_technical_pending5e6cc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_technical_pending3c4aa"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_technical_pending3e2c9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_failure_queuec41e5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_technical_pending1bc34"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_technical_pending11fe0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_technical_pendinge182f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_technical_pending78349"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_technical_pending738a2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("value_date_notification_pending59020"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account_notification_pendinga96df"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name_notification_pendingee481"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_currency_notification_pendingb069d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount_notification_pendingbeff7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_notification_pendingfcb3d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name_notification_pending68687"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_currency_notification_pending636bf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_amount_notification_pendingdbc46"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("product_code_notification_pending704ca"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("channel_name_notification_pending80056"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("remittance_info_notification_pendinge8129"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status_notification_pending3a57f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trs_created_date787a1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("debtor_account_no4d280"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("debtor_name2a095"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("creditor_account_no2a769"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("payment_currency76f22"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:comboCurrencySearch:AFVK:v1",setdfd_combocurrencysearch_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("payment_amount71057"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuid99c55"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1",setdfd_transaction_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("currencyd650f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:currencyCombo:AFVK:v1",setdfd_currencycombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account9248c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_named4c8f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_amount05946"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("checknocf964"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("routingno28bd8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code5948f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1",setdfd_trancodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_customer_namee5472"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("checkbox07cf6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("control_amount_valec2643"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("taotal_aount7ee8f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("currency3c67c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("number_chequeff887"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("file_name12a23"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("vldode25618"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("vldeasona2c45"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cmnts634f4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("is_valid6953a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_no85254"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_sort_code9f806"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code96bbf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("account_no870f5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_numberb9f13"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amountae891"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_date2b901"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("statusb5faf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_byd9391"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("modified_by80122"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("crnamesearch3e52f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:beneficiaryListQuery:AFVK:v1",setdfd_beneficiarylistquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("account_holder_name50d62"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:beneficiaryListQuery:AFVK:v1",setdfd_beneficiarylistquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("account_numberf0394"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:beneficiaryListQuery:AFVK:v1",setdfd_beneficiarylistquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_accountcfde3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name5b716"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amount611e0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("checknob551c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("routingnoe9033"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code01360"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1",setdfd_trancodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account955c6"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name3871c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuidd922b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentviewer19291"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuid8a8fc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_idc5928"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status022d4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("clr_house_type_combobox677a8"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cmta3d92"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:commentList:AFVK:v1",setdfd_commentlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("validation6828e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_no61ab1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_bank_code6dfe3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code97c6d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account2caac"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("comments06784"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:commentList:AFVK:v1",setdfd_commentlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_numberc49df"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amountb0c9f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_date2669c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("statusc4547"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_bya8f33"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("modified_by89e5b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account22ad9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_name211e1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amountadcb0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_no409c3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_bank_codecc791"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_digit405e7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code7b520"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1",setdfd_trancodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_account482d0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_name77e0c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuidc486a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentviewer4b522"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("uuid362d3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_id3d41f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_number81cb2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1",setdfd_chequebindquery_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cmnts554b7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("is_valid363b1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("check_no00aea"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dr_sort_codef02d2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tran_code04441"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("account_no4713b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cr_account_number94997"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("amount35017"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_date305a4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("status170a2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("created_by8507a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("modified_by4ae13"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1",setdfd_transaction_transactionproduct_v1Props,page,count,dpdEncryption,toast,token);
            }
    };
}

 