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


    const {dfd_customerregistrationui_v1Props,setdfd_customerregistrationui_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_provincedropdown_v1Props,setdfd_provincedropdown_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_districtdropdown_v1Props,setdfd_districtdropdown_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_custchargesetup_v1Props,setdfd_custchargesetup_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_agentregistrationdfd_v1Props,setdfd_agentregistrationdfd_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_parentagentcodedropdown_v1Props,setdfd_parentagentcodedropdown_v1Props} = useContext(TotalContext) as TotalContextProps;
    const {dfd_chargesetup_v1Props,setdfd_chargesetup_v1Props} = useContext(TotalContext) as TotalContextProps;
    const toast=useInfoMsg();
    const { token } = useGlobal();

    return (nodename:any,page:any=1,count:any=10,dpdEncryption:any) => {
            if("txt_msisdn367f2"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox_id_type54c12"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_id_num21a66"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox_customer_type4135f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_tpine77e1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_full_name5f0fc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("dob56234"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox_genderc93fc"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_secondary_msisdn39287"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_email013a1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_residential_addr89338"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox_provincec3ee1"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:provinceDropDown:AFVK:v1",setdfd_provincedropdown_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("combobox_district36211"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:districtDropDown:AFVK:v1",setdfd_districtdropdown_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_nationality06e2e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("txt_preferred_language9ec34"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentuploader_id_backe00c7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentuploader_front15045"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("documentuploader_selfie61fa7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:customerRegistrationUI:AFVK:v1",setdfd_customerregistrationui_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_prcs_cat46543"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_charge_codeaa3ec"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_charge_name5e174"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("charge_typeb1f9d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("charge_amount7cdcf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_tax_flag604b5"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tax_percentage8171f"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:custChargeSetup:AFVK:v1",setdfd_custchargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("agent_type0e22e"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("parent_agent_code9b387"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:parentAgentCodeDropDown:AFVK:v1",setdfd_parentagentcodedropdown_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("legal_business_name4035d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("trading_name026cf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("business_typed9127"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("registration_typee5e7d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("business_registration_numbere0d64"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tpin_or_taxid33609"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("business_commencement_date42d63"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("operating_licence_number50cc4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("business_activity_description08d24"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("full_name13896"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("national_id_type2ed3a"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("national_id_number336e3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("date_of_birth937ba"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("ownership_percentageea4f0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("appointment_ref2feb7"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("email_addressa8bf0"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("outlet_name54b02"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("outlet_typef126d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("provincefc76b"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:provinceDropDown:AFVK:v1",setdfd_provincedropdown_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("district97e51"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:districtDropDown:AFVK:v1",setdfd_districtdropdown_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("towne91cf"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("physical_addressbb86d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("gps_longitudedb019"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("gps_latitude20c34"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("operating_hours8be36"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:agentRegistrationDfd:AFVK:v1",setdfd_agentregistrationdfd_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_prcs_catb06d9"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_charge_codee1eb3"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_charge_name7db5c"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("charge_type61564"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("charge_amount3865d"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("col_tax_flagb9ee4"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
            if("tax_percentage05024"==nodename){
                dfdRefreshContext("CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:POB:AFK:chargeSetup:AFVK:v1",setdfd_chargesetup_v1Props,page,count,dpdEncryption,toast,token);
            }
    };
}

 