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

export default function PageTransactionrepairscreenV1({ onReady }: { onReady?: () => void } = {}) {
  const { isDark, isHighContrast, bgStyle, textStyle } : { isDark: boolean; isHighContrast: boolean; bgStyle: string; textStyle: string } = useTheme();
  const [initialLoad, setInitialLoad] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const securityData : SecurityData = {
  "Operational Manager": {
    "blockedGroups": []
  },
  "Operational Officer": {
    "blockedGroups": []
  }
};
  let code : string = "";
  const routes : AppRouterInstance = useRouter();
  const toast : Function = useInfoMsg();
  const [primaryTableData, setPrimaryTableData] = useState<PrimaryTableData>({primaryKey:"",value:"",compName:""});
  const [checkToAdd, setCheckToAdd] = useState<Record<string, any>>({});
  const allRuleData:any={
  "group": {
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
    },
    "trs_sub_org_code": {
      "show": false
    },
    "source_name": {
      "show": false
    },
    "trs_created_by": {
      "show": false
    },
    "business_date": {
      "show": false
    }
  },
  "transaction_tab_group": {},
  "dynamic_button_group": {
    "back": {
      "show": false
    },
    "save": {
      "show": false
    },
    "signature": {
      "show": false
    },
    "digitalstamp": {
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
    "amount": {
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
    "dr_account": {
      "show": false
    },
    "dr_name": {
      "show": false
    },
    "checkbox": {
      "show": false
    },
    "signature_screen": {
      "show": false
    },
    "uuid": {
      "show": false
    }
  },
  "check_scan_group": {
    "documentviewer": {
      "show": false
    }
  },
  "cheque_info_group": {},
  "cheque_info_tab_group": {},
  "tran_ist": {},
  "tran_table": {
    "uuid": {
      "show": false
    },
    "tran_id": {
      "show": false
    },
    "check_number": {
      "show": false
    },
    "status": {
      "show": false
    },
    "clr_house_type_combobox": {
      "show": false
    }
  },
  "comment_list": {},
  "comment_table": {
    "cmt": {
      "show": false
    }
  },
  "validation_list": {},
  "validation_table": {
    "validation": {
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
    "dr_bank_code": {
      "show": false
    },
    "tran_code": {
      "show": false
    },
    "dr_account": {
      "show": false
    }
  },
  "comment_info": {},
  "cmt_info_group": {},
  "cmt_info_table": {
    "comments": {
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
  const {transactionrepairscreen_v1, settransactionrepairscreen_v1} = useContext(TotalContext) as TotalContextProps;
  const {transactionrepairscreen_v1Props, settransactionrepairscreen_v1Props} = useContext(TotalContext) as TotalContextProps;
  const [checkgroup,setCheckgroup,]=useState<boolean>(false);
  const [checkdynamic_button_group,setCheckdynamic_button_group,]=useState<boolean>(false);
  const [checkcheque_info_grp,setCheckcheque_info_grp,]=useState<boolean>(false);
  const [checkcheck_scan_group,setCheckcheck_scan_group,]=useState<boolean>(false);
  const [checkcheque_info_group,setCheckcheque_info_group,]=useState<boolean>(false);
  const [checktran_table,setChecktran_table,]=useState<boolean>(false);
  const [checkcomment_table,setCheckcomment_table,]=useState<boolean>(false);
  const [checkvalidation_table,setCheckvalidation_table,]=useState<boolean>(false);
  const [checktran_info_group,setChecktran_info_group,]=useState<boolean>(false);
  const [checktran_info_table,setChecktran_info_table,]=useState<boolean>(false);
  const [checkcmt_info_group,setCheckcmt_info_group,]=useState<boolean>(false);
  const [checkcmt_info_table,setCheckcmt_info_table,]=useState<boolean>(false);
  const [checkreject_info,setCheckreject_info,]=useState<boolean>(false);
  const [checkrejected_info_list,setCheckrejected_info_list,]=useState<boolean>(false);
  const {group56f6c, setgroup56f6c} = useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab, setdynamic_button_group08eab} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e, setcheque_info_grp6197e} = useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764, setcheck_scan_groupfd764} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049, setcheque_info_group81049} = useContext(TotalContext) as TotalContextProps;
  const {tran_table31382, settran_table31382} = useContext(TotalContext) as TotalContextProps;
  const {comment_table44dab, setcomment_table44dab} = useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518, setvalidation_tablea1518} = useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842f, settran_info_group1842f} = useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5, settran_info_table1bad5} = useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20, setcmt_info_group83d20} = useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1f, setcmt_info_table23e1f} = useContext(TotalContext) as TotalContextProps;
  const {reject_info89772, setreject_info89772} = useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06, setrejected_info_list54c06} = useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7, settransaction_tab_group281e7} = useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b} = useContext(TotalContext) as TotalContextProps;
  const {dfd_transaction_transactionproduct_v1Props, setdfd_transaction_transactionproduct_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_trancodecombo_v1Props, setdfd_trancodecombo_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_commentlist_v1Props, setdfd_commentlist_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {dfd_chequebindquery_v1Props, setdfd_chequebindquery_v1Props} = useContext(TotalContext) as TotalContextProps;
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
      commentlist_v1:false,
      chequebindquery_v1:false,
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
        if(transactionrepairscreen_v1Props.length > 0){
          for(let i=0;i< transactionrepairscreen_v1Props.length;i++){
            if(transactionrepairscreen_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:transaction_transactionProduct:AFVK:v1"){
              // delete transactionrepairscreen_v1Props[i].DFDkey;
              let temp=structuredClone(transactionrepairscreen_v1Props[i])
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
        if(transactionrepairscreen_v1Props.length > 0){
          for(let i=0;i< transactionrepairscreen_v1Props.length;i++){
            if(transactionrepairscreen_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:tranCodeCombo:AFVK:v1"){
              // delete transactionrepairscreen_v1Props[i].DFDkey;
              let temp=structuredClone(transactionrepairscreen_v1Props[i])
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
    async function commentlist_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let commentlist_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:commentList:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          commentlist_v1Body["dpdKey"] = encryptionDpd;
          commentlist_v1Body["method"] = encryptionMethod;
        }
        if(transactionrepairscreen_v1Props.length > 0){
          for(let i=0;i< transactionrepairscreen_v1Props.length;i++){
            if(transactionrepairscreen_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:commentList:AFVK:v1"){
              // delete transactionrepairscreen_v1Props[i].DFDkey;
              let temp=structuredClone(transactionrepairscreen_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          commentlist_v1Body['filterData'] = filterData;
        }
        const commentlist_v1Data:any=await AxiosService.post("/te/eventEmitter",commentlist_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=commentlist_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(commentlist_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_commentlist_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_commentlist_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (commentlist_v1Data?.data?.dataset) {
           setdfd_commentlist_v1Props(
              Array.isArray(commentlist_v1Data?.data?.dataset?.data)
                 ? commentlist_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_commentlist_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.commentlist_v1) {
      commentlist_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.commentlist_v1= true
  },[refetch?.commentlist_v1])
    async function chequebindquery_v1DFD(pagination:any): Promise<void>{
        let filterData :any[] =[];
        let chequebindquery_v1Body:te_refreshDto={
          key: "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1"+":",
          refreshFlag: "Y",
          count:parseInt(pagination?.count) || 10,
          page:parseInt(pagination?.page) || 1
        }
        if (encryptionFlagPage) {          
          chequebindquery_v1Body["dpdKey"] = encryptionDpd;
          chequebindquery_v1Body["method"] = encryptionMethod;
        }
        if(transactionrepairscreen_v1Props.length > 0){
          for(let i=0;i< transactionrepairscreen_v1Props.length;i++){
            if(transactionrepairscreen_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:chequeBindQuery:AFVK:v1"){
              // delete transactionrepairscreen_v1Props[i].DFDkey;
              let temp=structuredClone(transactionrepairscreen_v1Props[i])
              delete temp?.DFDkey
              filterData.push(temp)
            }           
          }
          chequebindquery_v1Body['filterData'] = filterData;
        }
        const chequebindquery_v1Data:any=await AxiosService.post("/te/eventEmitter",chequebindquery_v1Body,{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        let dstKey:string=chequebindquery_v1Body?.key || ""
        dstKey=dstKey.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
        if(chequebindquery_v1Data?.data?.dataset === 'Bulk Data Processing'){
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
        setdfd_chequebindquery_v1Props(api_paginationData?.data?.records || []);
      }else{
          setdfd_chequebindquery_v1Props({ hasLogicCenter: false, dstKey: dstKey })
      }
      }else if (chequebindquery_v1Data?.data?.dataset) {
           setdfd_chequebindquery_v1Props(
              Array.isArray(chequebindquery_v1Data?.data?.dataset?.data)
                 ? chequebindquery_v1Data?.data.dataset.data.map((obj: any) =>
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
        setdfd_chequebindquery_v1Props(api_paginationData?.data?.records || []);
        }
      }
  useEffect(()=>{
    if (prevRefreshRef?.current?.chequebindquery_v1) {
      chequebindquery_v1DFD(paginationData)
    }else 
      prevRefreshRef.current.chequebindquery_v1= true
  },[refetch?.chequebindquery_v1])
  const handleArtfactRule=async(rule:any,data:any={},allRuleData:any)=>{
    const { getAftfactLevelRule } = await import("../utils/evaluateDecisionTable");
    let result :any =await getAftfactLevelRule(rule,data,allRuleData)
    settransactionrepairscreen_v1({...result,_artfactPFRule_:rule})
  }

  async function securityCheck(): Promise<void> {
    const { fetchBatchData } = await import("../utils/Orchestration");
    const introspectParams = encryptionFlagPage
      ? {
          dpdKey: encryptionDpd,
          method: encryptionMethod,
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1"
        }
      : { key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1" }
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
        'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1',
        [user],
        'pageTransactionrepairscreenV1',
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
      const res = await fetch(`${basePath}/next-api/auth/introspect?key=CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1`)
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
    await commentlist_v1DFD(pagination)
    await chequebindquery_v1DFD(pagination)
          if (security == 'AA' || security == 'RA') {
          allowedGroup.map((nodes:AllowedGroupNode)=>{
            if(nodes?.groupName == 'group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckgroup(true)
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
            if(nodes?.groupName == 'cheque_info_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcheque_info_group(true)
            }
            if(nodes?.groupName == 'tran_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktran_table(true)
            }
            if(nodes?.groupName == 'comment_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcomment_table(true)
            }
            if(nodes?.groupName == 'validation_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckvalidation_table(true)
            }
            if(nodes?.groupName == 'tran_info_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktran_info_group(true)
            }
            if(nodes?.groupName == 'tran_info_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setChecktran_info_table(true)
            }
            if(nodes?.groupName == 'cmt_info_group' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcmt_info_group(true)
            }
            if(nodes?.groupName == 'cmt_info_table' && (nodes?.security== 'AA' || nodes?.security == 'ATO' || nodes?.security == 'RA'))
            {
              setCheckcmt_info_table(true)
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
          codeStates['group'] = group56f6c;
          codeStates['setgroup'] = setgroup56f6c;
          codeStates['dynamic_button_group'] = dynamic_button_group08eab;
          codeStates['setdynamic_button_group'] = setdynamic_button_group08eab;
          codeStates['cheque_info_grp'] = cheque_info_grp6197e;
          codeStates['setcheque_info_grp'] = setcheque_info_grp6197e;
          codeStates['check_scan_group'] = check_scan_groupfd764;
          codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764;
          codeStates['cheque_info_group'] = cheque_info_group81049;
          codeStates['setcheque_info_group'] = setcheque_info_group81049;
          codeStates['tran_table'] = tran_table31382;
          codeStates['settran_table'] = settran_table31382;
          codeStates['comment_table'] = comment_table44dab;
          codeStates['setcomment_table'] = setcomment_table44dab;
          codeStates['validation_table'] = validation_tablea1518;
          codeStates['setvalidation_table'] = setvalidation_tablea1518;
          codeStates['tran_info_group'] = tran_info_group1842f;
          codeStates['settran_info_group'] = settran_info_group1842f;
          codeStates['tran_info_table'] = tran_info_table1bad5;
          codeStates['settran_info_table'] = settran_info_table1bad5;
          codeStates['cmt_info_group'] = cmt_info_group83d20;
          codeStates['setcmt_info_group'] = setcmt_info_group83d20;
          codeStates['cmt_info_table'] = cmt_info_table23e1f;
          codeStates['setcmt_info_table'] = setcmt_info_table23e1f;
          codeStates['reject_info'] = reject_info89772;
          codeStates['setreject_info'] = setreject_info89772;
          codeStates['rejected_info_list'] = rejected_info_list54c06;
          codeStates['setrejected_info_list'] = setrejected_info_list54c06;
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
    routes.push("/transaction_v1");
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
    settransactionrepairscreen_v1((pre:any)=>({...pre,...allRuleData||{}}))
  }, [])

  useEffect(()=>{
    if(transactionrepairscreen_v1?._artfactPFRule_)
    {
      let data:any ={
        ...decodedTokenObj,
        session:decodedTokenObj,
transaction_tab_group:transaction_tab_group281e7.transaction_tab_group,cheque_info_tab_group:cheque_info_tab_group0db8b.cheque_info_tab_group,      }
      handleArtfactRule(transactionrepairscreen_v1?._artfactPFRule_,data,allRuleData)
    }
  },[transaction_tab_group281e7.transaction_tab_group,cheque_info_tab_group0db8b.cheque_info_tab_group,])

  const parentRef:any = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (parentRef.current && !parentRef.current.contains(event.target)) {
        settransactionrepairscreen_v1((pre:any)=>({...pre,_selectedGroup_:""}))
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
    