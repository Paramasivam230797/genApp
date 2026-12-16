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

const Groupoald_group = dynamic(() => import("./Groupoald_group/Groupoald_group"), { ssr: false });
const Groupmain_group = dynamic(() => import("./Groupmain_group/Groupmain_group"), { ssr: false });

export default function PageOaldV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Advocate": {
    "blockedGroups": []
  },
  "Clerk": {
    "blockedGroups": []
  },
  "Manager": {
    "blockedGroups": []
  }
};
  let code : string = "";
  const routes : AppRouterInstance = useRouter();
  const toast : Function = useInfoMsg();
  const [primaryTableData, setPrimaryTableData] = useState<PrimaryTableData>({primaryKey:"",value:"",compName:""});
  const [checkToAdd, setCheckToAdd] = useState<Record<string, any>>({});
  const allRuleData:any={
  "oald_group": {},
  "oald_card_group": {
    "oald_text": {
      "show": false
    },
    "account_total_count": {
      "show": false
    },
    "account_content": {
      "show": false
    }
  },
  "dynamicactions": {
    "export_btn": {
      "show": false
    },
    "upload_files_btn": {
      "show": false
    }
  },
  "main_group": {
    "state_combo": {
      "show": false
    },
    "country_combo": {
      "show": false
    },
    "venues_combo": {
      "show": false
    },
    "balance_combo": {
      "show": false
    },
    "files_combo": {
      "show": false
    },
    "account_no_search": {
      "show": false
    },
    "search_btn": {
      "show": false
    }
  },
  "leap_transaction_list": {
    "account": {
      "show": false
    },
    "state": {
      "show": false
    },
    "country": {
      "show": false
    },
    "venue": {
      "show": false
    },
    "seller": {
      "show": false
    },
    "placed": {
      "show": false
    },
    "task_due": {
      "show": false
    },
    "sol": {
      "show": false
    },
    "balance": {
      "show": false
    },
    "notes": {
      "show": false
    },
    "validate_btn": {
      "show": false
    },
    "action_btn": {
      "show": false
    },
    "doc_upload_btn": {
      "show": false
    }
  }
}
  const { token } = useGlobal();
  const decodedTokenObj: DecodedToken = decodeToken(token);
  const screenName:string = "oald";
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refetch, setRefetch} = useContext(TotalContext) as TotalContextProps;
  const { encAppFalg,setEncAppFalg}= useContext(TotalContext) as TotalContextProps;
  const {lockedData, setLockedData} = useContext(TotalContext) as TotalContextProps;
  const [tableData, setTableData] = useState<any[]>([]);  
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const {dashboard_v1, setdashboard_v1} = useContext(TotalContext) as TotalContextProps;
  const {dashboard_v1Props, setdashboard_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkoald_group,setCheckoald_group,]=useState<boolean>(false);
  const [checkoald_card_group,setCheckoald_card_group,]=useState<boolean>(false);
  const [checkdynamicactions,setCheckdynamicactions,]=useState<boolean>(false);
  const [checkmain_group,setCheckmain_group,]=useState<boolean>(false);
  const [checkleap_transaction_list,setCheckleap_transaction_list,]=useState<boolean>(false);
  const {oald_groupa89e9, setoald_groupa89e9} = useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c} = useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2} = useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429} = useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4} = useContext(TotalContext) as TotalContextProps;
  const {dfd_dashboardlist_v1Props, setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_countycodecombo_v1Props, setdfd_countycodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_filescombo_v1Props, setdfd_filescombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_originalbalancecombo_v1Props, setdfd_originalbalancecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_venuenamecombo_v1Props, setdfd_venuenamecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_accounttotalcount_v1Props, setdfd_accounttotalcount_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      dashboardlist_v1:false,
      countycodecombo_v1:false,
      filescombo_v1:false,
      originalbalancecombo_v1:false,
      statecodecombo_v1:false,
      venuenamecombo_v1:false,
      accounttotalcount_v1:false,
    });
    async function dashboardlist_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let dashboardlist_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          dashboardlist_v1Body["dpdKey"] = encryptionDpd;
          dashboardlist_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          dashboardlist_v1Body['filterData'] = filterData;
        }
        const dashboardlist_v1Data:any=await AxiosService.post("/te/eventEmitter",dashboardlist_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=dashboardlist_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(dashboardlist_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_dashboardlist_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_dashboardlist_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (dashboardlist_v1Data?.data?.dataset) {
           setdfd_dashboardlist_v1Props(
              Array.isArray(dashboardlist_v1Data?.data?.dataset?.data)
                 ? dashboardlist_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_dashboardlist_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.dashboardlist_v1) {
      dashboardlist_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.dashboardlist_v1= true
  },[refetch?.dashboardlist_v1])
    async function countycodecombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let countycodecombo_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:countyCodeCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          countycodecombo_v1Body["dpdKey"] = encryptionDpd;
          countycodecombo_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:countyCodeCombo:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          countycodecombo_v1Body['filterData'] = filterData;
        }
        const countycodecombo_v1Data:any=await AxiosService.post("/te/eventEmitter",countycodecombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=countycodecombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(countycodecombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_countycodecombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_countycodecombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (countycodecombo_v1Data?.data?.dataset) {
           setdfd_countycodecombo_v1Props(
              Array.isArray(countycodecombo_v1Data?.data?.dataset?.data)
                 ? countycodecombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_countycodecombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.countycodecombo_v1) {
      countycodecombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.countycodecombo_v1= true
  },[refetch?.countycodecombo_v1])
    async function filescombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let filescombo_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:filesCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          filescombo_v1Body["dpdKey"] = encryptionDpd;
          filescombo_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:filesCombo:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          filescombo_v1Body['filterData'] = filterData;
        }
        const filescombo_v1Data:any=await AxiosService.post("/te/eventEmitter",filescombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=filescombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(filescombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_filescombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_filescombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (filescombo_v1Data?.data?.dataset) {
           setdfd_filescombo_v1Props(
              Array.isArray(filescombo_v1Data?.data?.dataset?.data)
                 ? filescombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_filescombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.filescombo_v1) {
      filescombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.filescombo_v1= true
  },[refetch?.filescombo_v1])
    async function originalbalancecombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let originalbalancecombo_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:originalBalanceCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          originalbalancecombo_v1Body["dpdKey"] = encryptionDpd;
          originalbalancecombo_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:originalBalanceCombo:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          originalbalancecombo_v1Body['filterData'] = filterData;
        }
        const originalbalancecombo_v1Data:any=await AxiosService.post("/te/eventEmitter",originalbalancecombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=originalbalancecombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(originalbalancecombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_originalbalancecombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_originalbalancecombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (originalbalancecombo_v1Data?.data?.dataset) {
           setdfd_originalbalancecombo_v1Props(
              Array.isArray(originalbalancecombo_v1Data?.data?.dataset?.data)
                 ? originalbalancecombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_originalbalancecombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.originalbalancecombo_v1) {
      originalbalancecombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.originalbalancecombo_v1= true
  },[refetch?.originalbalancecombo_v1])
    async function statecodecombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let statecodecombo_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          statecodecombo_v1Body["dpdKey"] = encryptionDpd;
          statecodecombo_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          statecodecombo_v1Body['filterData'] = filterData;
        }
        const statecodecombo_v1Data:any=await AxiosService.post("/te/eventEmitter",statecodecombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=statecodecombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(statecodecombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_statecodecombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_statecodecombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (statecodecombo_v1Data?.data?.dataset) {
           setdfd_statecodecombo_v1Props(
              Array.isArray(statecodecombo_v1Data?.data?.dataset?.data)
                 ? statecodecombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_statecodecombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.statecodecombo_v1) {
      statecodecombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.statecodecombo_v1= true
  },[refetch?.statecodecombo_v1])
    async function venuenamecombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let venuenamecombo_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:venueNameCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          venuenamecombo_v1Body["dpdKey"] = encryptionDpd;
          venuenamecombo_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:venueNameCombo:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          venuenamecombo_v1Body['filterData'] = filterData;
        }
        const venuenamecombo_v1Data:any=await AxiosService.post("/te/eventEmitter",venuenamecombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=venuenamecombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(venuenamecombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_venuenamecombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_venuenamecombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (venuenamecombo_v1Data?.data?.dataset) {
           setdfd_venuenamecombo_v1Props(
              Array.isArray(venuenamecombo_v1Data?.data?.dataset?.data)
                 ? venuenamecombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_venuenamecombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.venuenamecombo_v1) {
      venuenamecombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.venuenamecombo_v1= true
  },[refetch?.venuenamecombo_v1])
    async function accounttotalcount_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let accounttotalcount_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:accountTotalCount:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          accounttotalcount_v1Body["dpdKey"] = encryptionDpd;
          accounttotalcount_v1Body["method"] = encryptionMethod;
        }
        if(dashboard_v1Props.length > 0){
          for(let i=0;i< dashboard_v1Props.length;i++){
            if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:accountTotalCount:AFVK:v1"){
              // delete dashboard_v1Props[i].DFDkey;
              let temp=structuredClone(dashboard_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          accounttotalcount_v1Body['filterData'] = filterData;
        }
        const accounttotalcount_v1Data:any=await AxiosService.post("/te/eventEmitter",accounttotalcount_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=accounttotalcount_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(accounttotalcount_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_accounttotalcount_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_accounttotalcount_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (accounttotalcount_v1Data?.data?.dataset) {
           setdfd_accounttotalcount_v1Props(
              Array.isArray(accounttotalcount_v1Data?.data?.dataset?.data)
                 ? accounttotalcount_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_accounttotalcount_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.accounttotalcount_v1) {
      accounttotalcount_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.accounttotalcount_v1= true
  },[refetch?.accounttotalcount_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    setdashboard_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1"
        }
      : { key: "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1" }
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
        'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1',
        [user],
        'pageOaldV1',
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
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1`)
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
    await dashboardlist_v1DFD(pagination)
    await countycodecombo_v1DFD(pagination)
    await filescombo_v1DFD(pagination)
    await originalbalancecombo_v1DFD(pagination)
    await statecodecombo_v1DFD(pagination)
    await venuenamecombo_v1DFD(pagination)
    await accounttotalcount_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'oald_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckoald_group(true)
            }
            if(nodes?.groupName == 'oald_card_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckoald_card_group(true)
            }
            if(nodes?.groupName == 'dynamicactions' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdynamicactions(true)
            }
            if(nodes?.groupName == 'main_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckmain_group(true)
            }
            if(nodes?.groupName == 'leap_transaction_list' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckleap_transaction_list(true)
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
          codeStates['oald_group'] = oald_groupa89e9;
          codeStates['setoald_group'] = setoald_groupa89e9;
          codeStates['oald_card_group'] = oald_card_groupbf18c;
          codeStates['setoald_card_group'] = setoald_card_groupbf18c;
          codeStates['dynamicactions'] = dynamicactions942d2;
          codeStates['setdynamicactions'] = setdynamicactions942d2;
          codeStates['main_group'] = main_groupa2429;
          codeStates['setmain_group'] = setmain_groupa2429;
          codeStates['leap_transaction_list'] = leap_transaction_list678d4;
          codeStates['setleap_transaction_list'] = setleap_transaction_list678d4;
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
    routes.push("/");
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
    setdashboard_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(dashboard_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
      }
      handleArtfactRule(dashboard_v1?._artfactPFRule_,data,allRuleData)
    }
  },[])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setdashboard_v1((pre:any)=>({...pre,_selectedGroup_:""}))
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
        backgroundColor:'#f7f9fa',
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
        {checkoald_group && initialLoad &&<Groupoald_group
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
        
        {checkmain_group && initialLoad &&<Groupmain_group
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
    