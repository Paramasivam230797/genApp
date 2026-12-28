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

const Groupgroup = dynamic(() => import("./Groupgroup/Groupgroup"), { ssr: false });

export default function PageBatchscreenprocessV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Operational Manager": {
    "blockedGroups": [
      "failuers_table"
    ]
  },
  "Operational Officer": {
    "blockedGroups": [
      "failuers_table"
    ]
  }
};
  let code : string = "";
  const routes : AppRouterInstance = useRouter();
  const toast : Function = useInfoMsg();
  const [primaryTableData, setPrimaryTableData] = useState<PrimaryTableData>({primaryKey:"",value:"",compName:""});
  const [checkToAdd, setCheckToAdd] = useState<Record<string, any>>({});
  const allRuleData:any={
  "group": {
    "source_name": {
      "show": false
    },
    "trs_sub_org_code": {
      "show": false
    },
    "trs_created_by": {
      "show": false
    },
    "business_date": {
      "show": false
    }
  },
  "header_group": {
    "text": {
      "show": false
    },
    "corporate_name_text": {
      "show": false
    },
    "user_name_text": {
      "show": false
    },
    "bussines_date_text": {
      "show": false
    }
  },
  "transaction_tab_group": {},
  "dynamic_button_group": {
    "scan": {
      "show": false
    },
    "save": {
      "show": false
    },
    "back": {
      "show": false
    }
  },
  "cheque_info": {},
  "cheque_info_grp": {
    "cr_account": {
      "show": false
    },
    "cr_name": {
      "show": false
    },
    "dr_amount": {
      "show": false
    },
    "acc_no_details": {
      "show": false
    },
    "checkno": {
      "show": false
    },
    "routingno": {
      "show": false
    },
    "checkdigit": {
      "show": false
    },
    "tran_code": {
      "show": false
    },
    "accountno": {
      "show": false
    },
    "dr_customer_name": {
      "show": false
    },
    "clr_house_type_combobox": {
      "show": false
    },
    "customwidget": {
      "show": false
    },
    "checkbox": {
      "show": false
    }
  },
  "check_scan_group": {
    "pre_btn": {
      "show": false
    },
    "next_btn": {
      "show": false
    },
    "documentviewer": {
      "show": false
    }
  },
  "details_group": {
    "details_text": {
      "show": false
    }
  },
  "details_info": {
    "control_amount_text": {
      "show": false
    },
    "total_amount_text": {
      "show": false
    },
    "currecy_text": {
      "show": false
    },
    "chequ_numer_text": {
      "show": false
    },
    "control_amount_vale": {
      "show": false
    },
    "taotal_aount": {
      "show": false
    },
    "currency": {
      "show": false
    },
    "number_cheque": {
      "show": false
    }
  },
  "cheque_info_group": {},
  "cheque_info_tab_group": {},
  "failuers_tab_header": {},
  "failuers_table": {
    "file_name": {
      "show": false
    }
  },
  "vaildation_list": {},
  "vaildation_table": {
    "vldode": {
      "show": false
    },
    "vldeason": {
      "show": false
    }
  },
  "comment_ist": {},
  "comment_table": {
    "cmnts": {
      "show": false
    }
  },
  "tran_info": {},
  "tran_info_group": {},
  "tran_info_table": {
    "is_valid": {
      "show": false
    },
    "check_no": {
      "show": false
    },
    "dr_sort_code": {
      "show": false
    },
    "tran_code": {
      "show": false
    },
    "account_no": {
      "show": false
    }
  },
  "rejected_info": {},
  "reject_info": {},
  "rejected_info_list": {
    "id": {
      "show": false
    },
    "cr_account_number": {
      "show": false
    },
    "amount": {
      "show": false
    },
    "created_date": {
      "show": false
    },
    "status": {
      "show": false
    },
    "created_by": {
      "show": false
    },
    "modified_by": {
      "show": false
    }
  }
}
  const { token } = useGlobal();
  const decodedTokenObj: DecodedToken = decodeToken(token);
  const screenName:string = "transaction";
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refetch, setRefetch} = useContext(TotalContext) as TotalContextProps;
  const { encAppFalg,setEncAppFalg}= useContext(TotalContext) as TotalContextProps;
  const {lockedData, setLockedData} = useContext(TotalContext) as TotalContextProps;
  const [tableData, setTableData] = useState<any[]>([]);  
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const {batchscreenprocess_v1, setbatchscreenprocess_v1} = useContext(TotalContext) as TotalContextProps;
  const {batchscreenprocess_v1Props, setbatchscreenprocess_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkgroup,setCheckgroup,]=useState<boolean>(false);
  const [checkheader_group,setCheckheader_group,]=useState<boolean>(false);
  const [checkdynamic_button_group,setCheckdynamic_button_group,]=useState<boolean>(false);
  const [checkcheque_info_grp,setCheckcheque_info_grp,]=useState<boolean>(false);
  const [checkcheck_scan_group,setCheckcheck_scan_group,]=useState<boolean>(false);
  const [checkdetails_group,setCheckdetails_group,]=useState<boolean>(false);
  const [checkdetails_info,setCheckdetails_info,]=useState<boolean>(false);
  const [checkcheque_info_group,setCheckcheque_info_group,]=useState<boolean>(false);
  const [checkfailuers_table,setCheckfailuers_table,]=useState<boolean>(false);
  const [checkvaildation_table,setCheckvaildation_table,]=useState<boolean>(false);
  const [checkcomment_table,setCheckcomment_table,]=useState<boolean>(false);
  const [checktran_info_group,setChecktran_info_group,]=useState<boolean>(false);
  const [checktran_info_table,setChecktran_info_table,]=useState<boolean>(false);
  const [checkreject_info,setCheckreject_info,]=useState<boolean>(false);
  const [checkrejected_info_list,setCheckrejected_info_list,]=useState<boolean>(false);
  const {groupb130a, setgroupb130a} = useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8, setheader_group6dfa8} = useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08b, setdynamic_button_group6b08b} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f} = useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0, setcheck_scan_group32fc0} = useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5be, setdetails_groupbe5be} = useContext(TotalContext) as TotalContextProps;
  const {details_info325a6, setdetails_info325a6} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709, setcheque_info_groupf9709} = useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197, setfailuers_tableeb197} = useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149, setvaildation_table6a149} = useContext(TotalContext) as TotalContextProps;
  const {comment_table9febb, setcomment_table9febb} = useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208b, settran_info_group8208b} = useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4, settran_info_tablefb8c4} = useContext(TotalContext) as TotalContextProps;
  const {reject_info31645, setreject_info31645} = useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34, setrejected_info_listbfa34} = useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425e, settransaction_tab_group0425e} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3} = useContext(TotalContext) as TotalContextProps;
  const {dfd_transaction_transactionproduct_v1Props, setdfd_transaction_transactionproduct_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_trancodecombo_v1Props, setdfd_trancodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_sourcebatchtran_v1Props, setdfd_sourcebatchtran_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_chequescanquery_v1Props, setdfd_chequescanquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      transaction_transactionproduct_v1:false,
      trancodecombo_v1:false,
      sourcebatchtran_v1:false,
      chequescanquery_v1:false,
    });
    async function transaction_transactionproduct_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let transaction_transactionproduct_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          transaction_transactionproduct_v1Body["dpdKey"] = encryptionDpd;
          transaction_transactionproduct_v1Body["method"] = encryptionMethod;
        }
        if(batchscreenprocess_v1Props.length > 0){
          for(let i=0;i< batchscreenprocess_v1Props.length;i++){
            if(batchscreenprocess_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1"){
              // delete batchscreenprocess_v1Props[i].DFDkey;
              let temp=structuredClone(batchscreenprocess_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          transaction_transactionproduct_v1Body['filterData'] = filterData;
        }
        const transaction_transactionproduct_v1Data:any=await AxiosService.post("/te/eventEmitter",transaction_transactionproduct_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=transaction_transactionproduct_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(transaction_transactionproduct_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_transaction_transactionproduct_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_transaction_transactionproduct_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (transaction_transactionproduct_v1Data?.data?.dataset) {
           setdfd_transaction_transactionproduct_v1Props(
              Array.isArray(transaction_transactionproduct_v1Data?.data?.dataset?.data)
                 ? transaction_transactionproduct_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_transaction_transactionproduct_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.transaction_transactionproduct_v1) {
      transaction_transactionproduct_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.transaction_transactionproduct_v1= true
  },[refetch?.transaction_transactionproduct_v1])
    async function trancodecombo_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let trancodecombo_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          trancodecombo_v1Body["dpdKey"] = encryptionDpd;
          trancodecombo_v1Body["method"] = encryptionMethod;
        }
        if(batchscreenprocess_v1Props.length > 0){
          for(let i=0;i< batchscreenprocess_v1Props.length;i++){
            if(batchscreenprocess_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1"){
              // delete batchscreenprocess_v1Props[i].DFDkey;
              let temp=structuredClone(batchscreenprocess_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          trancodecombo_v1Body['filterData'] = filterData;
        }
        const trancodecombo_v1Data:any=await AxiosService.post("/te/eventEmitter",trancodecombo_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=trancodecombo_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(trancodecombo_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_trancodecombo_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_trancodecombo_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (trancodecombo_v1Data?.data?.dataset) {
           setdfd_trancodecombo_v1Props(
              Array.isArray(trancodecombo_v1Data?.data?.dataset?.data)
                 ? trancodecombo_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_trancodecombo_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.trancodecombo_v1) {
      trancodecombo_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.trancodecombo_v1= true
  },[refetch?.trancodecombo_v1])
    async function sourcebatchtran_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let sourcebatchtran_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:sourceBatchTran:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          sourcebatchtran_v1Body["dpdKey"] = encryptionDpd;
          sourcebatchtran_v1Body["method"] = encryptionMethod;
        }
        if(batchscreenprocess_v1Props.length > 0){
          for(let i=0;i< batchscreenprocess_v1Props.length;i++){
            if(batchscreenprocess_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:sourceBatchTran:AFVK:v1"){
              // delete batchscreenprocess_v1Props[i].DFDkey;
              let temp=structuredClone(batchscreenprocess_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          sourcebatchtran_v1Body['filterData'] = filterData;
        }
        const sourcebatchtran_v1Data:any=await AxiosService.post("/te/eventEmitter",sourcebatchtran_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=sourcebatchtran_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(sourcebatchtran_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_sourcebatchtran_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_sourcebatchtran_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (sourcebatchtran_v1Data?.data?.dataset) {
           setdfd_sourcebatchtran_v1Props(
              Array.isArray(sourcebatchtran_v1Data?.data?.dataset?.data)
                 ? sourcebatchtran_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_sourcebatchtran_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.sourcebatchtran_v1) {
      sourcebatchtran_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.sourcebatchtran_v1= true
  },[refetch?.sourcebatchtran_v1])
    async function chequescanquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let chequescanquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeScanQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          chequescanquery_v1Body["dpdKey"] = encryptionDpd;
          chequescanquery_v1Body["method"] = encryptionMethod;
        }
        if(batchscreenprocess_v1Props.length > 0){
          for(let i=0;i< batchscreenprocess_v1Props.length;i++){
            if(batchscreenprocess_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeScanQuery:AFVK:v1"){
              // delete batchscreenprocess_v1Props[i].DFDkey;
              let temp=structuredClone(batchscreenprocess_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          chequescanquery_v1Body['filterData'] = filterData;
        }
        const chequescanquery_v1Data:any=await AxiosService.post("/te/eventEmitter",chequescanquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=chequescanquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(chequescanquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_chequescanquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_chequescanquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (chequescanquery_v1Data?.data?.dataset) {
           setdfd_chequescanquery_v1Props(
              Array.isArray(chequescanquery_v1Data?.data?.dataset?.data)
                 ? chequescanquery_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_chequescanquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.chequescanquery_v1) {
      chequescanquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.chequescanquery_v1= true
  },[refetch?.chequescanquery_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    setbatchscreenprocess_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1"
        }
      : { key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1" }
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
        'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1',
        [user],
        'pageBatchscreenprocessV1',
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
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1`)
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
    await transaction_transactionproduct_v1DFD(pagination)
    await trancodecombo_v1DFD(pagination)
    await sourcebatchtran_v1DFD(pagination)
    await chequescanquery_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckgroup(true)
            }
            if(nodes?.groupName == 'header_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckheader_group(true)
            }
            if(nodes?.groupName == 'dynamic_button_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdynamic_button_group(true)
            }
            if(nodes?.groupName == 'cheque_info_grp' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcheque_info_grp(true)
            }
            if(nodes?.groupName == 'check_scan_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcheck_scan_group(true)
            }
            if(nodes?.groupName == 'details_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdetails_group(true)
            }
            if(nodes?.groupName == 'details_info' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckdetails_info(true)
            }
            if(nodes?.groupName == 'cheque_info_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcheque_info_group(true)
            }
            if(nodes?.groupName == 'failuers_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckfailuers_table(true)
            }
            if(nodes?.groupName == 'vaildation_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckvaildation_table(true)
            }
            if(nodes?.groupName == 'comment_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcomment_table(true)
            }
            if(nodes?.groupName == 'tran_info_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktran_info_group(true)
            }
            if(nodes?.groupName == 'tran_info_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktran_info_table(true)
            }
            if(nodes?.groupName == 'reject_info' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckreject_info(true)
            }
            if(nodes?.groupName == 'rejected_info_list' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckrejected_info_list(true)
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
          codeStates['group'] = groupb130a;
          codeStates['setgroup'] = setgroupb130a;
          codeStates['header_group'] = header_group6dfa8;
          codeStates['setheader_group'] = setheader_group6dfa8;
          codeStates['dynamic_button_group'] = dynamic_button_group6b08b;
          codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b;
          codeStates['cheque_info_grp'] = cheque_info_grp7d02f;
          codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f;
          codeStates['check_scan_group'] = check_scan_group32fc0;
          codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0;
          codeStates['details_group'] = details_groupbe5be;
          codeStates['setdetails_group'] = setdetails_groupbe5be;
          codeStates['details_info'] = details_info325a6;
          codeStates['setdetails_info'] = setdetails_info325a6;
          codeStates['cheque_info_group'] = cheque_info_groupf9709;
          codeStates['setcheque_info_group'] = setcheque_info_groupf9709;
          codeStates['failuers_table'] = failuers_tableeb197;
          codeStates['setfailuers_table'] = setfailuers_tableeb197;
          codeStates['vaildation_table'] = vaildation_table6a149;
          codeStates['setvaildation_table'] = setvaildation_table6a149;
          codeStates['comment_table'] = comment_table9febb;
          codeStates['setcomment_table'] = setcomment_table9febb;
          codeStates['tran_info_group'] = tran_info_group8208b;
          codeStates['settran_info_group'] = settran_info_group8208b;
          codeStates['tran_info_table'] = tran_info_tablefb8c4;
          codeStates['settran_info_table'] = settran_info_tablefb8c4;
          codeStates['reject_info'] = reject_info31645;
          codeStates['setreject_info'] = setreject_info31645;
          codeStates['rejected_info_list'] = rejected_info_listbfa34;
          codeStates['setrejected_info_list'] = setrejected_info_listbfa34;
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
    routes.push("/corporateaccountnumberdetailpop_v1");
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
    setbatchscreenprocess_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(batchscreenprocess_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
transaction_tab_group:transaction_tab_group0425e.transaction_tab_group,cheque_info_tab_group:cheque_info_tab_groupe95c3.cheque_info_tab_group,      }
      handleArtfactRule(batchscreenprocess_v1?._artfactPFRule_,data,allRuleData)
    }
  },[transaction_tab_group0425e.transaction_tab_group,cheque_info_tab_groupe95c3.cheque_info_tab_group,])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        setbatchscreenprocess_v1((pre:any)=>({...pre,_selectedGroup_:""}))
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
        backgroundColor:bgStyle,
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
        {checkgroup && initialLoad &&<Groupgroup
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
    