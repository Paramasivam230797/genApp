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


    const {dfd_accounttotalcount_v1Props,setdfd_accounttotalcount_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_statecodecombo_v1Props,setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_countycodecombo_v1Props,setdfd_countycodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_venuenamecombo_v1Props,setdfd_venuenamecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_originalbalancecombo_v1Props,setdfd_originalbalancecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_filescombo_v1Props,setdfd_filescombo_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_dashboardlist_v1Props,setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_attachment_v1Props,setdfd_attachment_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_validation_v1Props,setdfd_validation_v1Props} = useContext(TotalContext) as TotalContextProps;
    const toast=useInfoMsg();
    const { token } = useGlobal();

    return (nodename:any,page:any=1,count:any=10,dpdEncryption:any) => {
            if("account_total_count4c2b7"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:accountTotalCount:AFVK:v1",setdfd_accounttotalcount_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("state_combo84583"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1",setdfd_statecodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("country_comboc9ba3"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:countyCodeCombo:AFVK:v1",setdfd_countycodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("venues_combo7938b"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:venueNameCombo:AFVK:v1",setdfd_venuenamecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("balance_combo92d15"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:originalBalanceCombo:AFVK:v1",setdfd_originalbalancecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("files_combo88b71"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:filesCombo:AFVK:v1",setdfd_filescombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("accounte4329"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("state4f128"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("country58ea0"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("venue54507"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("sellerb6a27"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("placed04252"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("task_duece6f9"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("sol2a240"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("balance7ece0"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("view_customwidget59e45"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:attachment:AFVK:v1",setdfd_attachment_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("batch_idf1f0a"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("account_no272dc"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("batch_name5dc61"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cust_ssn73570"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("seller_named7055"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("action_typeb8025"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1",setdfd_validation_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("action_code19c80"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1",setdfd_validation_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("commentsce9ff"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1",setdfd_validation_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("open_datedf731"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("placement_date6ad03"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("last_pay_date19171"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("sol_date68049"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("original_balance8c568"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("current_balfe72d"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("legal_state15786"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1",setdfd_statecodecombo_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("court_code02ae6"==nodename){
                dfdRefreshContext("CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",setdfd_dashboardlist_v1Props,page,count,dpdEncryption,toast,token);
            }
    };
}

 