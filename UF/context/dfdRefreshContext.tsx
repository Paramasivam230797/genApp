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


    const {dfd_mytable_dfd_v1Props,setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_hierarchytable_dfd_v1Props,setdfd_hierarchytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
    const toast=useInfoMsg();
    const { token } = useGlobal();

    return (nodename:any,page:any=1,count:any=10,dpdEncryption:any) => {
            if("advancesearchf7214"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("namea6f0e"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("code43d92"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("date6e124"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("parent_company493fa"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:hierarchytable_DFD:AFVK:v1",setdfd_hierarchytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("companya4c59"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:hierarchytable_DFD:AFVK:v1",setdfd_hierarchytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("parent_company_process_flag5d866"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:hierarchytable_DFD:AFVK:v1",setdfd_hierarchytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("company_process_flag128f2"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:hierarchytable_DFD:AFVK:v1",setdfd_hierarchytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("namea80ec"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("code1af1c"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trs_created_dateed693"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("barchartb31d4"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentviewer49b8c"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox1ed85"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dropdownde347"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("cardc1dc3"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("name639ff"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("code53e47"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trs_created_datef2e86"==nodename){
                dfdRefreshContext("CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1",setdfd_mytable_dfd_v1Props,page,count,dpdEncryption,toast,token);
            }
    };
}

 