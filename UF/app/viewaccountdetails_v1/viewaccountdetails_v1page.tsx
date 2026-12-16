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

const Groupview_account_details_maingroup = dynamic(() => import("./Groupview_account_details_maingroup/Groupview_account_details_maingroup"), { ssr: false });

export default function PageViewaccountdetailsV1({ onReady }: { onReady?: () => void } = {}) {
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
  "view_account_details_maingroup": {
    "divider_top": {
      "show": false
    },
    "divider": {
      "show": false
    }
  },
  "account_batch_identification_group": {
    "account_batch_identification_text": {
      "show": false
    },
    "batch_id_btn": {
      "show": false
    },
    "batch_id": {
      "show": false
    },
    "account_no": {
      "show": false
    },
    "batch_name": {
      "show": false
    },
    "cust_ssn": {
      "show": false
    },
    "seller_name": {
      "show": false
    }
  },
  "validation_group": {},
  "dynamic_group": {
    "icon": {
      "show": false
    },
    "action_type_text": {
      "show": false
    },
    "action_type": {
      "show": false
    },
    "action_code_text": {
      "show": false
    },
    "action_code": {
      "show": false
    },
    "comments": {
      "show": false
    }
  },
  "timeline_compliance_dates_group": {
    "timeline_compliance_dates_text": {
      "show": false
    },
    "open_date": {
      "show": false
    },
    "placement_date": {
      "show": false
    },
    "last_pay_date": {
      "show": false
    },
    "sol_date": {
      "show": false
    }
  },
  "financial_ledger_balances_group": {
    "financial_ledger_balances_text": {
      "show": false
    },
    "original_balance": {
      "show": false
    },
    "current_bal": {
      "show": false
    }
  },
  "legal_jurisdiction_venue_group": {
    "legal_jurisdiction_venue_text": {
      "show": false
    },
    "legal_state": {
      "show": false
    },
    "court_code": {
      "show": false
    }
  },
  "comments_group": {
    "comments": {
      "show": false
    }
  },
  "dynamicactions": {
    "cancel_btn": {
      "show": false
    },
    "update_account_number": {
      "show": false
    },
    "submit_btn": {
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
  const {viewaccountdetails_v1, setviewaccountdetails_v1} = useContext(TotalContext) as TotalContextProps;
  const {viewaccountdetails_v1Props, setviewaccountdetails_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkview_account_details_maingroup,setCheckview_account_details_maingroup,]=useState<boolean>(false);
  const [checkaccount_batch_identification_group,setCheckaccount_batch_identification_group,]=useState<boolean>(false);
  const [checkvalidation_group,setCheckvalidation_group,]=useState<boolean>(false);
  const [checkdynamic_group,setCheckdynamic_group,]=useState<boolean>(false);
  const [checktimeline_compliance_dates_group,setChecktimeline_compliance_dates_group,]=useState<boolean>(false);
  const [checkfinancial_ledger_balances_group,setCheckfinancial_ledger_balances_group,]=useState<boolean>(false);
  const [checklegal_jurisdiction_venue_group,setChecklegal_jurisdiction_venue_group,]=useState<boolean>(false);
  const [checkcomments_group,setCheckcomments_group,]=useState<boolean>(false);
  const [checkdynamicactions,setCheckdynamicactions,]=useState<boolean>(false);
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853} = useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d} = useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27, setvalidation_group43a27} = useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319, setdynamic_groupc1319} = useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b} = useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e} = useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a} = useContext(TotalContext) as TotalContextProps;
  const {comments_group105ef, setcomments_group105ef} = useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109a, setdynamicactionsf109a} = useContext(TotalContext) as TotalContextProps;
  const {dfd_statecodecombo_v1Props, setdfd_statecodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_dashboardlist_v1Props, setdfd_dashboardlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_validation_v1Props, setdfd_validation_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      statecodecombo_v1:false,
      dashboardlist_v1:false,
      validation_v1:false,
    });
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
        if(viewaccountdetails_v1Props.length > 0){
          for(let i=0;i< viewaccountdetails_v1Props.length;i++){
            if(viewaccountdetails_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1"){
              // delete viewaccountdetails_v1Props[i].DFDkey;
              let temp=structuredClone(viewaccountdetails_v1Props[i])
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
        if(viewaccountdetails_v1Props.length > 0){
          for(let i=0;i< viewaccountdetails_v1Props.length;i++){
            if(viewaccountdetails_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1"){
              // delete viewaccountdetails_v1Props[i].DFDkey;
              let temp=structuredClone(viewaccountdetails_v1Props[i])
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
    async function validation_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let validation_v1Body:te_refreshDto={
          key: "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          validation_v1Body["dpdKey"] = encryptionDpd;
          validation_v1Body["method"] = encryptionMethod;
        }
        if(viewaccountdetails_v1Props.length > 0){
          for(let i=0;i< viewaccountdetails_v1Props.length;i++){
            if(viewaccountdetails_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1"){
              // delete viewaccountdetails_v1Props[i].DFDkey;
              let temp=structuredClone(viewaccountdetails_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          validation_v1Body['filterData'] = filterData;
        }
        const validation_v1Data:any=await AxiosService.post("/te/eventEmitter",validation_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=validation_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(validation_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_validation_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_validation_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (validation_v1Data?.data?.dataset) {
           setdfd_validation_v1Props(
              Array.isArray(validation_v1Data?.data?.dataset?.data)
                 ? validation_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_validation_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.validation_v1) {
      validation_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.validation_v1= true
  },[refetch?.validation_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    setviewaccountdetails_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1"
        }
      : { key: "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1" }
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
        'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1',
        [user],
        'pageViewaccountdetailsV1',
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
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1`)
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
    await statecodecombo_v1DFD(pagination)
    await dashboardlist_v1DFD(pagination)
    await validation_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'view_account_details_maingroup' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckview_account_details_maingroup(true)
            }
            if(nodes?.groupName == 'account_batch_identification_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckaccount_batch_identification_group(true)
            }
            if(nodes?.groupName == 'validation_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckvalidation_group(true)
            }
            if(nodes?.groupName == 'dynamic_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdynamic_group(true)
            }
            if(nodes?.groupName == 'timeline_compliance_dates_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktimeline_compliance_dates_group(true)
            }
            if(nodes?.groupName == 'financial_ledger_balances_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfinancial_ledger_balances_group(true)
            }
            if(nodes?.groupName == 'legal_jurisdiction_venue_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecklegal_jurisdiction_venue_group(true)
            }
            if(nodes?.groupName == 'comments_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcomments_group(true)
            }
            if(nodes?.groupName == 'dynamicactions' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdynamicactions(true)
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
          codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853;
          codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853;
          codeStates['account_batch_identification_group'] = account_batch_identification_groupab61d;
          codeStates['setaccount_batch_identification_group'] = setaccount_batch_identification_groupab61d;
          codeStates['validation_group'] = validation_group43a27;
          codeStates['setvalidation_group'] = setvalidation_group43a27;
          codeStates['dynamic_group'] = dynamic_groupc1319;
          codeStates['setdynamic_group'] = setdynamic_groupc1319;
          codeStates['timeline_compliance_dates_group'] = timeline_compliance_dates_group8109b;
          codeStates['settimeline_compliance_dates_group'] = settimeline_compliance_dates_group8109b;
          codeStates['financial_ledger_balances_group'] = financial_ledger_balances_group3ab6e;
          codeStates['setfinancial_ledger_balances_group'] = setfinancial_ledger_balances_group3ab6e;
          codeStates['legal_jurisdiction_venue_group'] = legal_jurisdiction_venue_group9cf8a;
          codeStates['setlegal_jurisdiction_venue_group'] = setlegal_jurisdiction_venue_group9cf8a;
          codeStates['comments_group'] = comments_group105ef;
          codeStates['setcomments_group'] = setcomments_group105ef;
          codeStates['dynamicactions'] = dynamicactionsf109a;
          codeStates['setdynamicactions'] = setdynamicactionsf109a;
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
    setviewaccountdetails_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(viewaccountdetails_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
      }
      handleArtfactRule(viewaccountdetails_v1?._artfactPFRule_,data,allRuleData)
    }
  },[])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setviewaccountdetails_v1((pre:any)=>({...pre,_selectedGroup_:""}))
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
        {checkview_account_details_maingroup && initialLoad &&<Groupview_account_details_maingroup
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
    