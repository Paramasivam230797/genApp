'use client'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import filterData from '@/context/filterdata.json';
import JsonView from "react18-json-view";
// @ts-ignore
import 'react18-json-view/src/style.css';
import axios from "axios";
///////
import { Modal } from "@/components/Modal";
import { Text } from "@/components/Text";
import { TextInput } from '@/components/TextInput';
import { DatePicker } from '@/components/DatePicker';
import {Pagination} from '@/components/Pagination';
import { Table } from '@/components/Table';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import Popup from '@/components/Popup';
import { evaluateDecisionTableBoolean,eventDecisionTable,getAftfactLevelRule } from '@/app/utils/evaluateDecisionTable';
//////////////
import React, { useEffect, useState,useContext, useRef, useImperativeHandle } from 'react';
import { AxiosService } from '@/app/components/axiosService';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { getCookie } from "@/app/components/cookieMgment";
import { useGlobal } from '@/context/GlobalContext'
import { nullFilter } from '@/app/utils/nullDataFilter';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import {
  uf_fetchActionDetailsDto,
  uf_fetchRuleDetailsDto,
  te_refreshDto,
  api_paginationDto,
  uf_paginationDataFilterDto,
  te_eventEmitterDto,
  uf_initiatePfDto,
  uf_ifoDto
} from '@/app/interfaces/interfaces';
import { useRouter } from 'next/navigation';
import { eventBus } from '@/app/eventBus';
import { getFilterProps, getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import i18n from '@/app/components/i18n';
import decodeToken from '@/app/components/decodeToken';
import { flattenKeepInner } from '@/app/utils/commonfunctions';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import {commonSepareteDataFromTheObject, eventFunction, filterByKeys } from '@/app/utils/eventFunction';
import { Tooltip } from '@/components/Tooltip';
  function SourceIdFilter(eventProperty:any,matchingSequence?:string){
    let ans : any[] = [];
    let id : string = "";
    if(eventProperty.name=='saveHandler' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    if(eventProperty.name=='eventEmitter' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    for(let i=0;i<eventProperty?.children?.length;i++)
    {
      let temp:any=SourceIdFilter(eventProperty?.children[i],matchingSequence)
      if(temp.length)
      {
        ans.push(eventProperty?.children[i].id)
        id=id+"|"+eventProperty?.children[i].id
        ans.push(...temp)
      }
    }
    return ans
  }

let colourIndicatorCols:any= [] ;
let presentColumns:any=[]
let defaultColumns:any = [
  {
    "id": "view_all_reference",
    "nodeid": "81cc4dfe220c49c19e84f7e735dcd9c4",
    "name": "Reference",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "vppst_id"
  },
  {
    "id": "view_all_date_and_time",
    "nodeid": "d1ee3e78dca6412da37a069aefdd4eee",
    "name": "Date and time",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "trs_created_date"
  },
  {
    "id": "view_all_type",
    "nodeid": "b9ebca0a8e714bcbb72754828564a499",
    "name": "Type",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "tran_category"
  },
  {
    "id": "view_all_sender",
    "nodeid": "f6670679d37a4972b9144211724da0f2",
    "name": "Sender",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "tran_reference"
  },
  {
    "id": "view_all_beneficiary",
    "nodeid": "e3144adca7ae42e298f6b15f5b0b43cc",
    "name": "Beneficiary",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "legal_name"
  },
  {
    "id": "view_all_amount",
    "nodeid": "6c2ad341979741089185079fbf0860a0",
    "name": "Amount (ZMW)",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "dr_amount"
  },
  {
    "id": "view_all_process_status",
    "nodeid": "326e906122164a57bdea9011a8f8407b",
    "name": "Status",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "trs_process_status"
  }
];
for (let i = 0; i < defaultColumns.length; i++) {
  defaultColumns[i].id = defaultColumns[i].id.toLowerCase();
  if(defaultColumns[i]?.type!="__ActionDetails__")
    presentColumns?.push(defaultColumns[i].id.toLowerCase());
}
let mapperData:any;
let schemaDataDFO:any;
let filterPropsData:any;
export const unlocktransaction_view_all_list_groupRecord = async (id: number, token: string) => {
  try {
    await AxiosService.post(
      '/UF/unlock',
      { tableName: 'vpp_source_tran', key: 'vppst_id', value: id },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
  } catch (error) {
    console.error(error)
  }
}
const Tabletransaction_view_all_list_group = ({ headerButtonsRenders=()=>{return<></>},headerPosition="",headerText="",lockedData,setLockedData,tableData, setTableData,primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch, setRefetch,setData,encryptionFlagCompData,paginationDetails,open, setOpen, ref, ButtonGoRuleData, setButtonGoRuleData,setIsProcessing,groupData,controlData}: any)=>{
  const { token } = useGlobal();
  const tableName = "vpp_source_tran"
  const decodedTokenObj: any = decodeToken(token);
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const allState:any = useContext(TotalContext) as TotalContextProps
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const [disable,setDisable] = useState(false);
  const {customerportal_v1, setcustomerportal_v1} = useContext(TotalContext) as TotalContextProps;
  const {customerportal_v1Props, setcustomerportal_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const [translatedColumns,setTranslatedColumns]= useState<any>([])
  const securityData:any={
  "Agent Operator": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Agent Owner": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Auditor": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Head": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Manager": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Officer": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "BO Operator": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Operator": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Corporate Owner": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Customer": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Operator": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "Merchant Owner": {
    "allowedControls": [
      "view_all_reference",
      "view_all_date_and_time",
      "view_all_type",
      "view_all_sender",
      "view_all_beneficiary",
      "view_all_amount",
      "view_all_process_status"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  }
}
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
  const upId: string | any = getCookie('upId')
  let dfKey: string | any
  let dfdType : string | any
  const toast =useInfoMsg()
  const [columns,setColumns]=useState<any>([])
  const [allCode, setAllCode] = React.useState("");
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const routes = useRouter()
  const prevRefreshRef = useRef(false);
  const refreshInitRef = useRef(false);
  const prevFilterPayloadRef = useRef("");
  const prevSearchFilterRef = useRef("");
  const skipNextFilterPropsRef = useRef(false);
  const fetchDataAbortRef = useRef<AbortController | null>(null);
  const lastLockedDataRef = useRef<any>(null);
  const skipUnlockRef = useRef(false)
  const lockedDataRef = useRef(lockedData)
  const myLockedIdsRef = useRef<any[]>([])
  const selectFirstRecordPendingRef = useRef<any>(null)
  const [loading, setLoading]= useState<boolean>(false)
  const [allData, setAllData] = React.useState<any>([]);
  const [allDataObject, setAllDataObject] = React.useState<any>([]);
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState(false);
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
  const [searchFilterFlag, setSearchFilterFlag] = useState(false);
  const keyset:any=i18n.keyset("language") 
  const [needLockingAndRule, setNeedLockingAndRule] = useState<any>({
      lockMode: 'Single',
      ttl: ''
    })
  const [DFkeyAndRule, setDFkeyAndRule] = React.useState({
    isRulePresent:false,
    dfKey:"",
    dfdType:""
  })
 /////////////
   //another screen
  const {over_all_group68d1c, setover_all_group68d1c}= useContext(TotalContext) as TotalContextProps  
  const {over_all_group68d1cProps, setover_all_group68d1cProps}= useContext(TotalContext) as TotalContextProps  
  const {tab_group6509e, settab_group6509e}= useContext(TotalContext) as TotalContextProps  
  const {tab_group6509eProps, settab_group6509eProps}= useContext(TotalContext) as TotalContextProps  
  const {home_tab_header05a8f, sethome_tab_header05a8f}= useContext(TotalContext) as TotalContextProps  
  const {home_tab_header05a8fProps, sethome_tab_header05a8fProps}= useContext(TotalContext) as TotalContextProps  
  const {welcome_header_groupcfa79, setwelcome_header_groupcfa79}= useContext(TotalContext) as TotalContextProps  
  const {welcome_header_groupcfa79Props, setwelcome_header_groupcfa79Props}= useContext(TotalContext) as TotalContextProps  
  const {cust_home_group04bcd, setcust_home_group04bcd}= useContext(TotalContext) as TotalContextProps  
  const {cust_home_group04bcdProps, setcust_home_group04bcdProps}= useContext(TotalContext) as TotalContextProps  
  const {available_balance_groupad6c4, setavailable_balance_groupad6c4}= useContext(TotalContext) as TotalContextProps  
  const {available_balance_groupad6c4Props, setavailable_balance_groupad6c4Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_home_groupc88a7, setwithdraw_cash_home_groupc88a7}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_home_groupc88a7Props, setwithdraw_cash_home_groupc88a7Props}= useContext(TotalContext) as TotalContextProps  
  const {send_money_home_groupb053a, setsend_money_home_groupb053a}= useContext(TotalContext) as TotalContextProps  
  const {send_money_home_groupb053aProps, setsend_money_home_groupb053aProps}= useContext(TotalContext) as TotalContextProps  
  const {approval_requests_home_group69bb3, setapproval_requests_home_group69bb3}= useContext(TotalContext) as TotalContextProps  
  const {approval_requests_home_group69bb3Props, setapproval_requests_home_group69bb3Props}= useContext(TotalContext) as TotalContextProps  
  const {all_transaction_home_group51b3c, setall_transaction_home_group51b3c}= useContext(TotalContext) as TotalContextProps  
  const {all_transaction_home_group51b3cProps, setall_transaction_home_group51b3cProps}= useContext(TotalContext) as TotalContextProps  
  const {combo_group35eed, setcombo_group35eed}= useContext(TotalContext) as TotalContextProps  
  const {combo_group35eedProps, setcombo_group35eedProps}= useContext(TotalContext) as TotalContextProps  
  const {card_group5d85c, setcard_group5d85c}= useContext(TotalContext) as TotalContextProps  
  const {card_group5d85cProps, setcard_group5d85cProps}= useContext(TotalContext) as TotalContextProps  
  const {total_group193ba, settotal_group193ba}= useContext(TotalContext) as TotalContextProps  
  const {total_group193baProps, settotal_group193baProps}= useContext(TotalContext) as TotalContextProps  
  const {successful_groupf688b, setsuccessful_groupf688b}= useContext(TotalContext) as TotalContextProps  
  const {successful_groupf688bProps, setsuccessful_groupf688bProps}= useContext(TotalContext) as TotalContextProps  
  const {failed_groupa8ec6, setfailed_groupa8ec6}= useContext(TotalContext) as TotalContextProps  
  const {failed_groupa8ec6Props, setfailed_groupa8ec6Props}= useContext(TotalContext) as TotalContextProps  
  const {pending_groupeaca2, setpending_groupeaca2}= useContext(TotalContext) as TotalContextProps  
  const {pending_groupeaca2Props, setpending_groupeaca2Props}= useContext(TotalContext) as TotalContextProps  
  const {returned_group532f9, setreturned_group532f9}= useContext(TotalContext) as TotalContextProps  
  const {returned_group532f9Props, setreturned_group532f9Props}= useContext(TotalContext) as TotalContextProps  
  const {bar_chart_group74614, setbar_chart_group74614}= useContext(TotalContext) as TotalContextProps  
  const {bar_chart_group74614Props, setbar_chart_group74614Props}= useContext(TotalContext) as TotalContextProps  
  const {pie_chart_groupb6484, setpie_chart_groupb6484}= useContext(TotalContext) as TotalContextProps  
  const {pie_chart_groupb6484Props, setpie_chart_groupb6484Props}= useContext(TotalContext) as TotalContextProps  
  const {recent_transactions_groupf7d0c, setrecent_transactions_groupf7d0c}= useContext(TotalContext) as TotalContextProps  
  const {recent_transactions_groupf7d0cProps, setrecent_transactions_groupf7d0cProps}= useContext(TotalContext) as TotalContextProps  
  const {dynamic_recent_groupb02d3, setdynamic_recent_groupb02d3}= useContext(TotalContext) as TotalContextProps  
  const {dynamic_recent_groupb02d3Props, setdynamic_recent_groupb02d3Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_tab_header712c4, setwithdraw_cash_tab_header712c4}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_tab_header712c4Props, setwithdraw_cash_tab_header712c4Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_group4099a, setwithdraw_cash_group4099a}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_group4099aProps, setwithdraw_cash_group4099aProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_sub_group8bf8e, setwithdraw_cash_sub_group8bf8e}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_sub_group8bf8eProps, setwithdraw_cash_sub_group8bf8eProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_tab_group76b4f, setwithdraw_cash_tab_group76b4f}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_tab_group76b4fProps, setwithdraw_cash_tab_group76b4fProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_detail_tabs_header0e6b3, setwithdraw_cash_detail_tabs_header0e6b3}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_detail_tabs_header0e6b3Props, setwithdraw_cash_detail_tabs_header0e6b3Props}= useContext(TotalContext) as TotalContextProps  
  const {details_groupcdb2c, setdetails_groupcdb2c}= useContext(TotalContext) as TotalContextProps  
  const {details_groupcdb2cProps, setdetails_groupcdb2cProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_details_sub_groupde580, setwithdraw_cash_details_sub_groupde580}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_details_sub_groupde580Props, setwithdraw_cash_details_sub_groupde580Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_from_wallet_group8753a, setwithdraw_cash_from_wallet_group8753a}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_from_wallet_group8753aProps, setwithdraw_cash_from_wallet_group8753aProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_amount_to_withdraw_grouped730, setwithdraw_cash_amount_to_withdraw_grouped730}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_amount_to_withdraw_grouped730Props, setwithdraw_cash_amount_to_withdraw_grouped730Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_review_tab_header7d83f, setwithdraw_cash_review_tab_header7d83f}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_review_tab_header7d83fProps, setwithdraw_cash_review_tab_header7d83fProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_review_groupa92ad, setwithdraw_cash_review_groupa92ad}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_review_groupa92adProps, setwithdraw_cash_review_groupa92adProps}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_tab_header622c7, setwithdraw_cash_pin_tab_header622c7}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_tab_header622c7Props, setwithdraw_cash_pin_tab_header622c7Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_group9bed5, setwithdraw_cash_pin_group9bed5}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_group9bed5Props, setwithdraw_cash_pin_group9bed5Props}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_sub_group4c557, setwithdraw_cash_pin_sub_group4c557}= useContext(TotalContext) as TotalContextProps  
  const {withdraw_cash_pin_sub_group4c557Props, setwithdraw_cash_pin_sub_group4c557Props}= useContext(TotalContext) as TotalContextProps  
  const {transactions_tab_headerf3cf2, settransactions_tab_headerf3cf2}= useContext(TotalContext) as TotalContextProps  
  const {transactions_tab_headerf3cf2Props, settransactions_tab_headerf3cf2Props}= useContext(TotalContext) as TotalContextProps  
  const {transactions_header_groupdaf43, settransactions_header_groupdaf43}= useContext(TotalContext) as TotalContextProps  
  const {transactions_header_groupdaf43Props, settransactions_header_groupdaf43Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_sub_group74d13, settransaction_sub_group74d13}= useContext(TotalContext) as TotalContextProps  
  const {transaction_sub_group74d13Props, settransaction_sub_group74d13Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_tab_group83b46, settransaction_tab_group83b46}= useContext(TotalContext) as TotalContextProps  
  const {transaction_tab_group83b46Props, settransaction_tab_group83b46Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_view_all_tab_header56057, settransaction_view_all_tab_header56057}= useContext(TotalContext) as TotalContextProps  
  const {transaction_view_all_tab_header56057Props, settransaction_view_all_tab_header56057Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_view_all_list_groupdf554, settransaction_view_all_list_groupdf554}= useContext(TotalContext) as TotalContextProps  
  const {transaction_view_all_list_groupdf554Props, settransaction_view_all_list_groupdf554Props}= useContext(TotalContext) as TotalContextProps  
  const {view_all_referencecd9c4, setview_all_referencecd9c4}= useContext(TotalContext) as TotalContextProps  
  const {view_all_date_and_timed4eee, setview_all_date_and_timed4eee}= useContext(TotalContext) as TotalContextProps  
  const {view_all_type4a499, setview_all_type4a499}= useContext(TotalContext) as TotalContextProps  
  const {view_all_senderda0f2, setview_all_senderda0f2}= useContext(TotalContext) as TotalContextProps  
  const {view_all_beneficiaryb43cc, setview_all_beneficiaryb43cc}= useContext(TotalContext) as TotalContextProps  
  const {view_all_amount860a0, setview_all_amount860a0}= useContext(TotalContext) as TotalContextProps  
  const {view_all_process_status8407b, setview_all_process_status8407b}= useContext(TotalContext) as TotalContextProps  
  const {transaction_success_tab_header018ca, settransaction_success_tab_header018ca}= useContext(TotalContext) as TotalContextProps  
  const {transaction_success_tab_header018caProps, settransaction_success_tab_header018caProps}= useContext(TotalContext) as TotalContextProps  
  const {transaction_success_list_group6f30e, settransaction_success_list_group6f30e}= useContext(TotalContext) as TotalContextProps  
  const {transaction_success_list_group6f30eProps, settransaction_success_list_group6f30eProps}= useContext(TotalContext) as TotalContextProps  
  const {transaction_failure_tab_header2fd18, settransaction_failure_tab_header2fd18}= useContext(TotalContext) as TotalContextProps  
  const {transaction_failure_tab_header2fd18Props, settransaction_failure_tab_header2fd18Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_failure_list_groupa6a9e, settransaction_failure_list_groupa6a9e}= useContext(TotalContext) as TotalContextProps  
  const {transaction_failure_list_groupa6a9eProps, settransaction_failure_list_groupa6a9eProps}= useContext(TotalContext) as TotalContextProps  
  const {transaction_return_tab_header7afb9, settransaction_return_tab_header7afb9}= useContext(TotalContext) as TotalContextProps  
  const {transaction_return_tab_header7afb9Props, settransaction_return_tab_header7afb9Props}= useContext(TotalContext) as TotalContextProps  
  const {transaction_return_list_group4ab36, settransaction_return_list_group4ab36}= useContext(TotalContext) as TotalContextProps  
  const {transaction_return_list_group4ab36Props, settransaction_return_list_group4ab36Props}= useContext(TotalContext) as TotalContextProps  
  //////////////
  const [goruleData,setGoruleData]=useState<any>({})
  function getValueByPath(obj: any, path: string): any {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  }

  // Utility to get nested value
  function getValueByPathForNested(obj: any, path: string): any {
    const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.');
    return keys.reduce((acc, key) => acc?.[key], obj);
  }

  // Clean the mapper path
  function extractPath(sourcekey: string): string {
    const rawPath = sourcekey.split('|').pop() ?? '';
    // remove items.properties. since your actual data has direct keys
    return rawPath
      .replace(/items\.properties\./g, '')
      .replace(/items\./g, '')
      .replace(/properties\./g, '');
  }

  function getColumnTypeFromSchema(schemaNode: any, columnId: string): string {
    const nodeType = schemaNode?.nodeType;
    const schema = schemaNode?.schema;

    if (!schema || !columnId) return 'string';

    if (nodeType === 'datasetnode' || nodeType === 'datasetschemanode') {
      if (schema?.type === 'object') {
        return schema?.properties?.[columnId]?.type || 'string';
      } else if (schema?.type === 'array') {
        return schema?.items?.properties?.[columnId]?.type || 'string';
      }
    } else if (nodeType === 'apinode') {
      const responseSchema = schema?.responses?.["200"]?.content?.["application/json"]?.schema;
      if (responseSchema?.type === 'object') {
        return responseSchema?.properties?.[columnId]?.type || 'string';
      } else if (responseSchema?.type === 'array') {
        return responseSchema?.items?.properties?.[columnId]?.type || 'string';
      }
    } else if (nodeType === 'dbnode') {
      if (Array.isArray(schema)) {
        const col = schema.find((c: any) => c.name === columnId);
        return col?.type || 'string';
      }
    }

    return 'string';
  }

  function formatNumberWithCommas(value: any): string | any {
    if (value === null || value === undefined || value === '') return value;
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num) || !isFinite(num)) return value;
    if (typeof value === 'string' && !/^-?\d+(\.\d+)?$/.test(value.trim())) return value;
    return num.toLocaleString('en-US');
  }

  const GetTableDetails = async () => {
    const orchestrationData:any = getGroupOrchestrationData(
        groupData,
        "936cc5fb75674cb1b8c87d079dcdf554",
      );

    if (orchestrationData?.data) {
      mapperData = orchestrationData?.data?.mapper;
      schemaDataDFO = orchestrationData?.data?.schemaData;
      setAllCode(orchestrationData?.data?.code)
      setGoruleData(orchestrationData?.data?.GoRuleData ||{})
      if (orchestrationData?.data?.action) {
    let schemaData:any = {}
        if(orchestrationData?.data?.schemaData && orchestrationData?.data?.mappperNodeId)
        {
          orchestrationData?.data?.schemaData?.map((ele:any)=>{
            if(ele.nodeId==orchestrationData?.data?.mappperNodeId)
            {
          if (ele?.nodeType == 'datasetnode' || ele?.nodeType == 'datasetschemanode'){
          if (ele?.schema?.type == "object") {
              schemaData = ele?.schema?.properties;
          }else if (ele?.schema?.type == "array") {
              schemaData = ele?.schema?.items?.properties;
          }                            
          }else if (ele?.nodeType == 'apinode') {
          if (ele?.schema?.responses["200"].content["application/json"].schema?.type == "object") {
              schemaData = ele?.schema?.responses["200"].content["application/json"].schema?.properties;
          }else if (ele?.schema?.responses["200"].content["application/json"].schema?.type == "array") {
              schemaData = ele?.schema?.responses["200"].content["application/json"].schema?.items?.properties;
          }
          }else if (ele?.nodeType == 'dbnode') {
          let temp:any = {}
          if (Array.isArray(ele?.schema)) {
          ele?.schema.map((cols:any)=>{
              temp[cols.name]={type:cols.type}
          })
          }
          schemaData = temp;
          } 
        }
      })
          let altertColumns:any=[]
          let allowesColumns:any=[]
          if(Array.isArray(orchestrationData?.data?.security) )
          {
            let securityData=orchestrationData?.data?.security
            allowesColumns=defaultColumns.filter((item:any)=>{
              if(securityData.includes(item?.id))
                return item
              })
          }
    for (let i = 0; i < allowesColumns.length; i++) {
      for (let j = 0; j < mapperData.length; j++) {
        if (allowesColumns[i].id === mapperData[j]?.elementname.toLowerCase()) {
          let nodeId = mapperData[j]?.sourcekey.split("|")[1];
          let path = mapperData[j]?.sourcekey.split("|")[2];
          for (let k = 0; k < schemaDataDFO.length; k++) {
            if (schemaDataDFO[k].nodeId === nodeId) {
              const columnType = getColumnTypeFromSchema(schemaDataDFO[k], allowesColumns[i].id);
              altertColumns.push({...allowesColumns[i], type: columnType})
            }
          }
        }
      }
      if(allowesColumns[i].type== '__ActionDetails__')
      {
        altertColumns.push(allowesColumns[i])
      }            
    }
          // allowesColumns.map((defaultRenderItem:any)=>{
          //   if(defaultRenderItem.id in schemaData)
          //   {
          //     altertColumns.push({...defaultRenderItem,type:schemaData[defaultRenderItem.id].type || 'string'})
          //   }
          // })
    const translatedColumnsData = altertColumns.map((col:any) => ({
      ...col,
      name: keyset(col?.name), 
      }));
    setTranslatedColumns(translatedColumnsData)
        }
    // for pagination data page ,count and dfkey
    setPaginationData((pre: any) => ({
      ...pre,
          page: +orchestrationData?.data?.action?.pagination?.page || 0,
          pageSize: +orchestrationData?.data?.action?.pagination?.count || 0
    }))

    setDFkeyAndRule((pre:any)=>({
      ...pre,
            isRulePresent:Object.keys(orchestrationData?.data?.rule).length!=0 && orchestrationData?.data?.rule?.nodes?.length!=0 && orchestrationData?.data?.rule?.edges?.length!=0  ? true:false,
            dfKey:orchestrationData?.data?.dfKey||"",
            dfdType:orchestrationData?.data?.dfdNodeType


    }))

        dfKey = orchestrationData?.data?.dfKey
        dfdType = orchestrationData?.data?.dfdNodeType
    
    // for lock mode and ttl - independent of tableProps.needLocking
    setNeedLockingAndRule((pre: any) => ({
      ...pre,
          lockMode:orchestrationData?.data?.action?.lock?.lockMode || 'Single',
          ttl :orchestrationData?.data?.action?.lock?.ttl || ""
    }))
  }
    } 
  }
  const [SearchParams,setSearchParams] = useState<any>({})

  const latestLockStateRef = useRef({ needLockingAndRule, lockedData, allData, transaction_view_all_list_groupdf554 })
  useEffect(() => {
    latestLockStateRef.current = { needLockingAndRule, lockedData, allData, transaction_view_all_list_groupdf554 }
  })
  useEffect(() => {
    lockedDataRef.current = lockedData
  }, [lockedData])

    const setLockMode=async(ids:any)=>{
    const { needLockingAndRule, lockedData, allData } = latestLockStateRef.current
    const transaction_view_all_list_groupdf554: any[] = Array.isArray(latestLockStateRef.current.transaction_view_all_list_groupdf554)
      ? latestLockStateRef.current.transaction_view_all_list_groupdf554
      : []
    /// settransaction_view_all_list_groupdf554Props
    let postIds: any = []
    let processIds: any = []
    let selectedData:any=[];
    if(needLockingAndRule.lockMode=='Single'){
      // its for ui level selected list show for single select
      if (ids.length == 0) {
      setLockedData({
      ...lockedData,
      processIds: processIds,
      data:selectedData,
      primaryKeys: [],
      lockMode: needLockingAndRule,
      ttl: needLockingAndRule.ttl
    })
        lastLockedDataRef.current = { primaryKeys: [] }
        myLockedIdsRef.current = []
        let keys:any
        settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre,selectedData:{}, selectedIds:[]}))
        setLockedData((pre:any)=>({...pre,data:[]}))
        return
      }

        let index = Number(ids[ids.length - 1])
        let row:any = {}
        allData?.map((data:any,i:any)=>{
          if(data?.vppst_id==ids[ids.length - 1])
          {
            index=i
            row=data
          }
        })

      transaction_view_all_list_groupdf554.filter((item:any,id:number)=>{
        if (ids.at(-1)==item.vppst_id){
          selectedData?.push(item)
          postIds.push(item.vppst_id)
          processIds.push(item?.trs_process_id)
        }
      })

      //////////
      //////////
        settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre,selectedData:{...row,...selectedData?.at(0)||{}}, selectedIds:[ids[ids.length-1]]}))
    }
    else if(needLockingAndRule.lockMode==='Multi'){
      // its for ui level selected list show for multi select
      let selectedMultiData:any=[]
      transaction_view_all_list_groupdf554.filter((item:any,id:number)=>{
        if (ids.includes(item.vppst_id)){
          selectedMultiData?.push(item)
          selectedData?.push(item)
          postIds.push(item.vppst_id) 
          processIds.push(item?.trs_process_id)
        } 
      })
      let index = Number(ids[ids.length - 1])
        let row:any = {}
        allData?.map((data:any,i:any)=>{
          if(data?.vppst_id==ids[ids.length - 1])
          {
            index=i
            row=data
          }
        })

      settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre, selectedIds:ids}))
   
                  
    }
    let index = Number(ids[ids.length - 1])
      let row:any = {}
      allData?.map((data:any,i:any)=>{
        if(data?.vppst_id==ids[ids.length - 1])
        {
          index=i
          row=data
        }
      })
    let checkedData: any = selectedPaginationData
    if (checkedData.length) {
      let itsAlreadyThere: boolean = false
      selectedPaginationData.map((item: any) => {
        if (item.page == paginationData.page) {
          itsAlreadyThere = true
        }
      })
      if (itsAlreadyThere) {
        for (let i = 0; i < checkedData.length; i++) {
          if (checkedData[i].page == paginationData.page) {
            checkedData[i].data = ids
            break
          }
        }
      } else {
        checkedData = [
          ...checkedData,
          {
            page: paginationData.page,
            data: ids
          }
        ]
      }
    } else {
      checkedData.push({
        page: paginationData.page,
        data: ids
      })
    }
    setSelectedPaginationData(checkedData)

    setLockedData({
      ...lockedData,
      processIds: processIds,
      data:selectedData,
      primaryKeys: postIds,
      lockMode: needLockingAndRule,
      ttl: needLockingAndRule.ttl,
      selectedData:selectedData
    })
    lastLockedDataRef.current = { primaryKeys: postIds }
    myLockedIdsRef.current = postIds

    let customCode:any=""
    if (allCode != '') {
      let codeStates: any = {};
        codeStates['over_all_group'] = over_all_group68d1c,
        codeStates['setover_all_group'] = setover_all_group68d1c,
        codeStates['over_all_group68d1c'] = over_all_group68d1cProps,
        codeStates['setover_all_group68d1c'] = setover_all_group68d1cProps,
        codeStates['tab_group'] = tab_group6509e,
        codeStates['settab_group'] = settab_group6509e,
        codeStates['tab_group6509e'] = tab_group6509eProps,
        codeStates['settab_group6509e'] = settab_group6509eProps,
        codeStates['home_tab_header'] = home_tab_header05a8f,
        codeStates['sethome_tab_header'] = sethome_tab_header05a8f,
        codeStates['home_tab_header05a8f'] = home_tab_header05a8fProps,
        codeStates['sethome_tab_header05a8f'] = sethome_tab_header05a8fProps,
        codeStates['welcome_header_group'] = welcome_header_groupcfa79,
        codeStates['setwelcome_header_group'] = setwelcome_header_groupcfa79,
        codeStates['welcome_header_groupcfa79'] = welcome_header_groupcfa79Props,
        codeStates['setwelcome_header_groupcfa79'] = setwelcome_header_groupcfa79Props,
        codeStates['cust_home_group'] = cust_home_group04bcd,
        codeStates['setcust_home_group'] = setcust_home_group04bcd,
        codeStates['cust_home_group04bcd'] = cust_home_group04bcdProps,
        codeStates['setcust_home_group04bcd'] = setcust_home_group04bcdProps,
        codeStates['available_balance_group'] = available_balance_groupad6c4,
        codeStates['setavailable_balance_group'] = setavailable_balance_groupad6c4,
        codeStates['available_balance_groupad6c4'] = available_balance_groupad6c4Props,
        codeStates['setavailable_balance_groupad6c4'] = setavailable_balance_groupad6c4Props,
        codeStates['withdraw_cash_home_group'] = withdraw_cash_home_groupc88a7,
        codeStates['setwithdraw_cash_home_group'] = setwithdraw_cash_home_groupc88a7,
        codeStates['withdraw_cash_home_groupc88a7'] = withdraw_cash_home_groupc88a7Props,
        codeStates['setwithdraw_cash_home_groupc88a7'] = setwithdraw_cash_home_groupc88a7Props,
        codeStates['send_money_home_group'] = send_money_home_groupb053a,
        codeStates['setsend_money_home_group'] = setsend_money_home_groupb053a,
        codeStates['send_money_home_groupb053a'] = send_money_home_groupb053aProps,
        codeStates['setsend_money_home_groupb053a'] = setsend_money_home_groupb053aProps,
        codeStates['approval_requests_home_group'] = approval_requests_home_group69bb3,
        codeStates['setapproval_requests_home_group'] = setapproval_requests_home_group69bb3,
        codeStates['approval_requests_home_group69bb3'] = approval_requests_home_group69bb3Props,
        codeStates['setapproval_requests_home_group69bb3'] = setapproval_requests_home_group69bb3Props,
        codeStates['all_transaction_home_group'] = all_transaction_home_group51b3c,
        codeStates['setall_transaction_home_group'] = setall_transaction_home_group51b3c,
        codeStates['all_transaction_home_group51b3c'] = all_transaction_home_group51b3cProps,
        codeStates['setall_transaction_home_group51b3c'] = setall_transaction_home_group51b3cProps,
        codeStates['combo_group'] = combo_group35eed,
        codeStates['setcombo_group'] = setcombo_group35eed,
        codeStates['combo_group35eed'] = combo_group35eedProps,
        codeStates['setcombo_group35eed'] = setcombo_group35eedProps,
        codeStates['card_group'] = card_group5d85c,
        codeStates['setcard_group'] = setcard_group5d85c,
        codeStates['card_group5d85c'] = card_group5d85cProps,
        codeStates['setcard_group5d85c'] = setcard_group5d85cProps,
        codeStates['total_group'] = total_group193ba,
        codeStates['settotal_group'] = settotal_group193ba,
        codeStates['total_group193ba'] = total_group193baProps,
        codeStates['settotal_group193ba'] = settotal_group193baProps,
        codeStates['successful_group'] = successful_groupf688b,
        codeStates['setsuccessful_group'] = setsuccessful_groupf688b,
        codeStates['successful_groupf688b'] = successful_groupf688bProps,
        codeStates['setsuccessful_groupf688b'] = setsuccessful_groupf688bProps,
        codeStates['failed_group'] = failed_groupa8ec6,
        codeStates['setfailed_group'] = setfailed_groupa8ec6,
        codeStates['failed_groupa8ec6'] = failed_groupa8ec6Props,
        codeStates['setfailed_groupa8ec6'] = setfailed_groupa8ec6Props,
        codeStates['pending_group'] = pending_groupeaca2,
        codeStates['setpending_group'] = setpending_groupeaca2,
        codeStates['pending_groupeaca2'] = pending_groupeaca2Props,
        codeStates['setpending_groupeaca2'] = setpending_groupeaca2Props,
        codeStates['returned_group'] = returned_group532f9,
        codeStates['setreturned_group'] = setreturned_group532f9,
        codeStates['returned_group532f9'] = returned_group532f9Props,
        codeStates['setreturned_group532f9'] = setreturned_group532f9Props,
        codeStates['bar_chart_group'] = bar_chart_group74614,
        codeStates['setbar_chart_group'] = setbar_chart_group74614,
        codeStates['bar_chart_group74614'] = bar_chart_group74614Props,
        codeStates['setbar_chart_group74614'] = setbar_chart_group74614Props,
        codeStates['pie_chart_group'] = pie_chart_groupb6484,
        codeStates['setpie_chart_group'] = setpie_chart_groupb6484,
        codeStates['pie_chart_groupb6484'] = pie_chart_groupb6484Props,
        codeStates['setpie_chart_groupb6484'] = setpie_chart_groupb6484Props,
        codeStates['recent_transactions_group'] = recent_transactions_groupf7d0c,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf7d0c,
        codeStates['recent_transactions_groupf7d0c'] = recent_transactions_groupf7d0cProps,
        codeStates['setrecent_transactions_groupf7d0c'] = setrecent_transactions_groupf7d0cProps,
        codeStates['dynamic_recent_group'] = dynamic_recent_groupb02d3,
        codeStates['setdynamic_recent_group'] = setdynamic_recent_groupb02d3,
        codeStates['dynamic_recent_groupb02d3'] = dynamic_recent_groupb02d3Props,
        codeStates['setdynamic_recent_groupb02d3'] = setdynamic_recent_groupb02d3Props,
        codeStates['withdraw_cash_tab_header'] = withdraw_cash_tab_header712c4,
        codeStates['setwithdraw_cash_tab_header'] = setwithdraw_cash_tab_header712c4,
        codeStates['withdraw_cash_tab_header712c4'] = withdraw_cash_tab_header712c4Props,
        codeStates['setwithdraw_cash_tab_header712c4'] = setwithdraw_cash_tab_header712c4Props,
        codeStates['withdraw_cash_group'] = withdraw_cash_group4099a,
        codeStates['setwithdraw_cash_group'] = setwithdraw_cash_group4099a,
        codeStates['withdraw_cash_group4099a'] = withdraw_cash_group4099aProps,
        codeStates['setwithdraw_cash_group4099a'] = setwithdraw_cash_group4099aProps,
        codeStates['withdraw_cash_sub_group'] = withdraw_cash_sub_group8bf8e,
        codeStates['setwithdraw_cash_sub_group'] = setwithdraw_cash_sub_group8bf8e,
        codeStates['withdraw_cash_sub_group8bf8e'] = withdraw_cash_sub_group8bf8eProps,
        codeStates['setwithdraw_cash_sub_group8bf8e'] = setwithdraw_cash_sub_group8bf8eProps,
        codeStates['withdraw_cash_tab_group'] = withdraw_cash_tab_group76b4f,
        codeStates['setwithdraw_cash_tab_group'] = setwithdraw_cash_tab_group76b4f,
        codeStates['withdraw_cash_tab_group76b4f'] = withdraw_cash_tab_group76b4fProps,
        codeStates['setwithdraw_cash_tab_group76b4f'] = setwithdraw_cash_tab_group76b4fProps,
        codeStates['withdraw_cash_detail_tabs_header'] = withdraw_cash_detail_tabs_header0e6b3,
        codeStates['setwithdraw_cash_detail_tabs_header'] = setwithdraw_cash_detail_tabs_header0e6b3,
        codeStates['withdraw_cash_detail_tabs_header0e6b3'] = withdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['setwithdraw_cash_detail_tabs_header0e6b3'] = setwithdraw_cash_detail_tabs_header0e6b3Props,
        codeStates['details_group'] = details_groupcdb2c,
        codeStates['setdetails_group'] = setdetails_groupcdb2c,
        codeStates['details_groupcdb2c'] = details_groupcdb2cProps,
        codeStates['setdetails_groupcdb2c'] = setdetails_groupcdb2cProps,
        codeStates['withdraw_cash_details_sub_group'] = withdraw_cash_details_sub_groupde580,
        codeStates['setwithdraw_cash_details_sub_group'] = setwithdraw_cash_details_sub_groupde580,
        codeStates['withdraw_cash_details_sub_groupde580'] = withdraw_cash_details_sub_groupde580Props,
        codeStates['setwithdraw_cash_details_sub_groupde580'] = setwithdraw_cash_details_sub_groupde580Props,
        codeStates['withdraw_cash_from_wallet_group'] = withdraw_cash_from_wallet_group8753a,
        codeStates['setwithdraw_cash_from_wallet_group'] = setwithdraw_cash_from_wallet_group8753a,
        codeStates['withdraw_cash_from_wallet_group8753a'] = withdraw_cash_from_wallet_group8753aProps,
        codeStates['setwithdraw_cash_from_wallet_group8753a'] = setwithdraw_cash_from_wallet_group8753aProps,
        codeStates['withdraw_cash_amount_to_withdraw_group'] = withdraw_cash_amount_to_withdraw_grouped730,
        codeStates['setwithdraw_cash_amount_to_withdraw_group'] = setwithdraw_cash_amount_to_withdraw_grouped730,
        codeStates['withdraw_cash_amount_to_withdraw_grouped730'] = withdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['setwithdraw_cash_amount_to_withdraw_grouped730'] = setwithdraw_cash_amount_to_withdraw_grouped730Props,
        codeStates['withdraw_cash_review_tab_header'] = withdraw_cash_review_tab_header7d83f,
        codeStates['setwithdraw_cash_review_tab_header'] = setwithdraw_cash_review_tab_header7d83f,
        codeStates['withdraw_cash_review_tab_header7d83f'] = withdraw_cash_review_tab_header7d83fProps,
        codeStates['setwithdraw_cash_review_tab_header7d83f'] = setwithdraw_cash_review_tab_header7d83fProps,
        codeStates['withdraw_cash_review_group'] = withdraw_cash_review_groupa92ad,
        codeStates['setwithdraw_cash_review_group'] = setwithdraw_cash_review_groupa92ad,
        codeStates['withdraw_cash_review_groupa92ad'] = withdraw_cash_review_groupa92adProps,
        codeStates['setwithdraw_cash_review_groupa92ad'] = setwithdraw_cash_review_groupa92adProps,
        codeStates['withdraw_cash_pin_tab_header'] = withdraw_cash_pin_tab_header622c7,
        codeStates['setwithdraw_cash_pin_tab_header'] = setwithdraw_cash_pin_tab_header622c7,
        codeStates['withdraw_cash_pin_tab_header622c7'] = withdraw_cash_pin_tab_header622c7Props,
        codeStates['setwithdraw_cash_pin_tab_header622c7'] = setwithdraw_cash_pin_tab_header622c7Props,
        codeStates['withdraw_cash_pin_group'] = withdraw_cash_pin_group9bed5,
        codeStates['setwithdraw_cash_pin_group'] = setwithdraw_cash_pin_group9bed5,
        codeStates['withdraw_cash_pin_group9bed5'] = withdraw_cash_pin_group9bed5Props,
        codeStates['setwithdraw_cash_pin_group9bed5'] = setwithdraw_cash_pin_group9bed5Props,
        codeStates['withdraw_cash_pin_sub_group'] = withdraw_cash_pin_sub_group4c557,
        codeStates['setwithdraw_cash_pin_sub_group'] = setwithdraw_cash_pin_sub_group4c557,
        codeStates['withdraw_cash_pin_sub_group4c557'] = withdraw_cash_pin_sub_group4c557Props,
        codeStates['setwithdraw_cash_pin_sub_group4c557'] = setwithdraw_cash_pin_sub_group4c557Props,
        codeStates['transactions_tab_header'] = transactions_tab_headerf3cf2,
        codeStates['settransactions_tab_header'] = settransactions_tab_headerf3cf2,
        codeStates['transactions_tab_headerf3cf2'] = transactions_tab_headerf3cf2Props,
        codeStates['settransactions_tab_headerf3cf2'] = settransactions_tab_headerf3cf2Props,
        codeStates['transactions_header_group'] = transactions_header_groupdaf43,
        codeStates['settransactions_header_group'] = settransactions_header_groupdaf43,
        codeStates['transactions_header_groupdaf43'] = transactions_header_groupdaf43Props,
        codeStates['settransactions_header_groupdaf43'] = settransactions_header_groupdaf43Props,
        codeStates['transaction_sub_group'] = transaction_sub_group74d13,
        codeStates['settransaction_sub_group'] = settransaction_sub_group74d13,
        codeStates['transaction_sub_group74d13'] = transaction_sub_group74d13Props,
        codeStates['settransaction_sub_group74d13'] = settransaction_sub_group74d13Props,
        codeStates['transaction_tab_group'] = transaction_tab_group83b46,
        codeStates['settransaction_tab_group'] = settransaction_tab_group83b46,
        codeStates['transaction_tab_group83b46'] = transaction_tab_group83b46Props,
        codeStates['settransaction_tab_group83b46'] = settransaction_tab_group83b46Props,
        codeStates['transaction_view_all_tab_header'] = transaction_view_all_tab_header56057,
        codeStates['settransaction_view_all_tab_header'] = settransaction_view_all_tab_header56057,
        codeStates['transaction_view_all_tab_header56057'] = transaction_view_all_tab_header56057Props,
        codeStates['settransaction_view_all_tab_header56057'] = settransaction_view_all_tab_header56057Props,
        codeStates['transaction_view_all_list_group'] = transaction_view_all_list_groupdf554,
        codeStates['settransaction_view_all_list_group'] = settransaction_view_all_list_groupdf554,
        codeStates['transaction_view_all_list_groupdf554'] = transaction_view_all_list_groupdf554Props,
        codeStates['settransaction_view_all_list_groupdf554'] = settransaction_view_all_list_groupdf554Props,
        codeStates['view_all_reference'] = view_all_referencecd9c4,
        codeStates['setview_all_reference'] = setview_all_referencecd9c4,
        codeStates['view_all_date_and_time'] = view_all_date_and_timed4eee,
        codeStates['setview_all_date_and_time'] = setview_all_date_and_timed4eee,
        codeStates['view_all_type'] = view_all_type4a499,
        codeStates['setview_all_type'] = setview_all_type4a499,
        codeStates['view_all_sender'] = view_all_senderda0f2,
        codeStates['setview_all_sender'] = setview_all_senderda0f2,
        codeStates['view_all_beneficiary'] = view_all_beneficiaryb43cc,
        codeStates['setview_all_beneficiary'] = setview_all_beneficiaryb43cc,
        codeStates['view_all_amount'] = view_all_amount860a0,
        codeStates['setview_all_amount'] = setview_all_amount860a0,
        codeStates['view_all_process_status'] = view_all_process_status8407b,
        codeStates['setview_all_process_status'] = setview_all_process_status8407b,
        codeStates['transaction_success_tab_header'] = transaction_success_tab_header018ca,
        codeStates['settransaction_success_tab_header'] = settransaction_success_tab_header018ca,
        codeStates['transaction_success_tab_header018ca'] = transaction_success_tab_header018caProps,
        codeStates['settransaction_success_tab_header018ca'] = settransaction_success_tab_header018caProps,
        codeStates['transaction_success_list_group'] = transaction_success_list_group6f30e,
        codeStates['settransaction_success_list_group'] = settransaction_success_list_group6f30e,
        codeStates['transaction_success_list_group6f30e'] = transaction_success_list_group6f30eProps,
        codeStates['settransaction_success_list_group6f30e'] = settransaction_success_list_group6f30eProps,
        codeStates['transaction_failure_tab_header'] = transaction_failure_tab_header2fd18,
        codeStates['settransaction_failure_tab_header'] = settransaction_failure_tab_header2fd18,
        codeStates['transaction_failure_tab_header2fd18'] = transaction_failure_tab_header2fd18Props,
        codeStates['settransaction_failure_tab_header2fd18'] = settransaction_failure_tab_header2fd18Props,
        codeStates['transaction_failure_list_group'] = transaction_failure_list_groupa6a9e,
        codeStates['settransaction_failure_list_group'] = settransaction_failure_list_groupa6a9e,
        codeStates['transaction_failure_list_groupa6a9e'] = transaction_failure_list_groupa6a9eProps,
        codeStates['settransaction_failure_list_groupa6a9e'] = settransaction_failure_list_groupa6a9eProps,
        codeStates['transaction_return_tab_header'] = transaction_return_tab_header7afb9,
        codeStates['settransaction_return_tab_header'] = settransaction_return_tab_header7afb9,
        codeStates['transaction_return_tab_header7afb9'] = transaction_return_tab_header7afb9Props,
        codeStates['settransaction_return_tab_header7afb9'] = settransaction_return_tab_header7afb9Props,
        codeStates['transaction_return_list_group'] = transaction_return_list_group4ab36,
        codeStates['settransaction_return_list_group'] = settransaction_return_list_group4ab36,
        codeStates['transaction_return_list_group4ab36'] = transaction_return_list_group4ab36Props,
        codeStates['settransaction_return_list_group4ab36'] = settransaction_return_list_group4ab36Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }
  const [selectedPaginationData, setSelectedPaginationData] = useState<any[]>(
      []
    )
  const [settings, setSettings] = useState<any>();
  const handleUpdate = (page:any, pageSize:any) =>{
    let searchParams:any = nullFilter(SearchParams);
    settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre, selectedIds:[]}))
    let checkedData: any = selectedPaginationData
    if (checkedData.length) {
      for (let i = 0; i < checkedData.length; i++) {
        if (checkedData[i].page == page) {
          settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre, selectedIds:checkedData[i].data}))
        }
      }
    }
    setPaginationData(prevState => ({ ...prevState, page, pageSize }))
    fetchData(page, pageSize,searchParams,DFkeyAndRule,DFkeyAndRule?.isRulePresent,false,filterPropsData,filterPropsData?true:false)
  }

  async function fetchData(page:any = 1, pageSize:any = 10, searchParams = {},dfKey:any,isRulePresent:any=false,isOnLoad = false,filterProps?:any,itsFromRefreshHandler:any=false,sortingDetails:any={}){
    let filterData :any[] =[];
    if(customerportal_v1Props.length > 0){
      for(let i=0;i< customerportal_v1Props.length;i++){
        if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1"){
          // delete customerportal_v1Props[i].DFDkey;
          let temp=structuredClone(customerportal_v1Props[i])
          delete temp?.DFDkey
          filterData.push(temp)
        }           
      }
    }
      setTableData([]);
    if(isRulePresent==undefined)
      isRulePresent=DFkeyAndRule?.isRulePresent||false
    if(searchFilterFlag===true){
      searchParams={}
    }
 
    let dstKey=dfKey?.dfKey
    dstKey=dstKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:");
    try {
      fetchDataAbortRef.current?.abort();
      const abortController = new AbortController();
      fetchDataAbortRef.current = abortController;
      const signal = abortController.signal;

      let api_pagination: any;
      let api_paginationBody: api_paginationDto;
      if (isRulePresent==false||itsFromRefreshHandler) {
        if(filterProps?.length||itsFromRefreshHandler){
        let te_refreshBody: te_refreshDto = {
          key: dfKey?.dfKey,
          upId: upId,
          refreshFlag: "Y",
          count:paginationDetails.pageSize,
          page:paginationDetails.page
        }
        if(encryptionFlagCont) {
        te_refreshBody["dpdKey"] = encryptionDpd
        te_refreshBody["method"] = encryptionMethod
        }
        te_refreshBody["filterData"] = filterProps
        console.log('event emitter api hitting', JSON.stringify(te_refreshBody))
        const te_refresh: any = await AxiosService.post(
          '/te/eventEmitter',
          te_refreshBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if(itsFromRefreshHandler)
        {
          if(DFkeyAndRule?.isRulePresent==true)
          {
            api_paginationBody = {
              key: dstKey,
              page: parseInt(page),
              count: parseInt(pageSize),
              searchFilter: searchParams,
              filterDetails: {
                ufKey:'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1:UO', 
                nodeId: '936cc5fb75674cb1b8c87d079dcdf554',
                elementId: '936cc5fb75674cb1b8c87d079dcdf554'
              },
              sortingDetails
            }
          }else
          {
            api_paginationBody = {
              key: dstKey,
              page: parseInt(page),
              count: parseInt(pageSize),
              searchFilter: searchParams,
              filterData: filterData,
              sortingDetails
            }   
          }
        if(te_refresh?.data?.dataset === 'Bulk Data Processing'){
          api_paginationBody["filterData"] = filterProps
        }
        if(encryptionFlagCont) {
        api_paginationBody["dpdKey"] = encryptionDpd
        api_paginationBody["method"] = encryptionMethod
        }
        api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_pagination?.data?.error == true) {
          toast(api_pagination?.data?.errorDetails?.message, 'danger')
          return
        }
        if(api_pagination?.data?.records?.length==0 && page!=0 && page!='0' && parseInt(page)!=1 && page!=undefined)
        {
          await fetchData((+page)-1,pageSize,searchParams,dfKey,isRulePresent,isOnLoad,filterProps,itsFromRefreshHandler)
          return
        }
        else{
          setAllData(api_pagination?.data?.records)
          setTableData(api_pagination?.data?.records)
          setPaginationData(prevState => ({
            ...prevState,
            page:+page,
            total: api_pagination.data.totalRecords
          }))
        }
        }else{
          const paginationFilterData = filterProps.reduce((acc: any, item: any) => {
            Object.keys(item).forEach((key) => {
              if (key !== 'nodeId' && item[key] !== undefined) {
                acc[key] = item[key]
              }
            })
            return acc
          }, {})
  
          const { filterData: _, key, ...restBody } = te_refreshBody
          api_paginationBody = {
            ...restBody,
            key: key
              ?.replace(':AFC:', ':AFCP:')
              .replace(':AF:', ':AFP:')
              .replace(':DF-DFD:', ':DF-DST:'),
            searchFilter: paginationFilterData,
             filterData: filterData,
             sortingDetails
          }
          if(encryptionFlagCont) {
            api_paginationBody["dpdKey"] = encryptionDpd
            api_paginationBody["method"] = encryptionMethod
          }
  
          api_pagination = await AxiosService.post(
            '/UF/pagination',
            api_paginationBody,
            {
              signal,
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              }
            }
          )
          setAllData(api_pagination?.data?.records)
          setTableData(api_pagination?.data?.records)
        }
        }else{
        api_paginationBody = {
          key: dstKey,
          page: parseInt(page),
          count: parseInt(pageSize),
          searchFilter: searchParams,
          filterData: filterData,
          sortingDetails
        }
        if(encryptionFlagCont) {
        api_paginationBody["dpdKey"] = encryptionDpd
        api_paginationBody["method"] = encryptionMethod
        }
        api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_pagination?.data?.error == true) {
          toast(api_pagination?.data?.errorDetails?.message, 'danger')
          return
        }
        setAllData(api_pagination?.data?.records)
          setTableData(api_pagination?.data?.records)
        setPaginationData(prevState => ({
          ...prevState,
          total: api_pagination.data.totalRecords
        }))
        if (api_pagination.data.records.length == 0 && api_pagination.data.totalRecords != 0) {
          api_paginationBody.page =  page-1
          api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        setAllData(api_pagination?.data?.records)
          setTableData(api_pagination?.data?.records)
        }
        setPaginationData(prevState => ({
          ...prevState,
          page: +page,
          total: api_pagination.data.totalRecords
        }))
        }
        if(api_pagination?.data?.records.length==0){ 
          settransaction_view_all_list_groupdf554([])
          setAllDataObject([])
          return
        }
      } else {
         if(filterProps?.length){
        let te_refreshBody: te_refreshDto = {
          key: dfKey?.dfKey,
          upId: upId,
          refreshFlag: "Y",
          count:paginationDetails.pageSize,
          page:paginationDetails.page
        }
        if(encryptionFlagCont) {
        te_refreshBody["dpdKey"] = encryptionDpd
        te_refreshBody["method"] = encryptionMethod
        }
        te_refreshBody["filterData"] = filterProps
        const te_refresh: any = await AxiosService.post(
          '/te/eventEmitter',
          te_refreshBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        const paginationFilterData = filterProps.reduce((acc: any, item: any) => {
          Object.keys(item).forEach((key) => {
            if (key !== 'nodeId' && item[key] !== undefined) {
              acc[key] = item[key]
            }
          })
          return acc
        }, {})

        const { filterData: _, key, ...restBody } = te_refreshBody
        api_paginationBody = {
          ...restBody,
          key: key
            ?.replace(':AFC:', ':AFCP:')
            .replace(':AF:', ':AFP:')
            .replace(':DF-DFD:', ':DF-DST:'),
          searchFilter: paginationFilterData,
          sortingDetails
        }
        if(encryptionFlagCont) {
          api_paginationBody["dpdKey"] = encryptionDpd
          api_paginationBody["method"] = encryptionMethod
        }

        api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        setAllData(api_pagination?.data?.records)
        setTableData(api_pagination?.data?.records)
        }else{
        api_paginationBody= {
          key: dstKey,
          page: parseInt(page),
          count: parseInt(pageSize),
          filterDetails: {
            ufKey:'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1:UO', 
            nodeId: '936cc5fb75674cb1b8c87d079dcdf554',
            elementId: '936cc5fb75674cb1b8c87d079dcdf554'
          },
          searchFilter: searchParams,
          sortingDetails
        }
        if(encryptionFlagCont) {
        api_paginationBody["dpdKey"] = encryptionDpd
        api_paginationBody["method"] = encryptionMethod
        }
        api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (api_pagination?.data?.error == true) {
          toast(api_pagination?.data?.errorDetails?.message, 'danger')
          return
        }
        setAllData(api_pagination?.data?.records)
        setTableData(api_pagination?.data?.records)
        setPaginationData(prevState => ({
          ...prevState,
           page:+page,
          total: api_pagination.data.totalRecords
        }))
        if (api_pagination.data.records.length == 0 && api_pagination.data.totalRecords != 0) {
          api_paginationBody.page =  page-1
          api_pagination = await AxiosService.post(
          '/UF/pagination',
          api_paginationBody,
          {
            signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        setAllData(api_pagination?.data?.records)
        setTableData(api_pagination?.data?.records)
        }
        setPaginationData(prevState => ({
          ...prevState,
          page: +page,
          total: api_pagination.data.totalRecords
        }))
        }
        if(api_pagination?.data?.records.length==0){ 
          settransaction_view_all_list_groupdf554([])
          setAllDataObject([])
          return
        }
      }
      
      if (api_pagination?.data?.records.length > 0) {
        if(transaction_view_all_list_groupdf554Props?.selectFirstRecord){
          const firstRecordId = api_pagination?.data?.records?.[0]?.vppst_id
          settransaction_view_all_list_groupdf554Props((pre:any)=>(
            firstRecordId != null
              ? {...pre, selectFirstRecord:false, selectedIds:[firstRecordId]}
              : {...pre, selectFirstRecord:false, selectedIds:[]}
          ))
          selectFirstRecordPendingRef.current = firstRecordId ?? null
        }
        const mappedResult: Record<string, any>[] = api_pagination?.data?.records.map((emp:any) => {
        const result: Record<string, any> = {};

        mapperData.forEach((m:any) => {
          const path = extractPath(m.sourcekey);
          const value = getValueByPathForNested(emp, path);
          result[m.elementname.toLowerCase()] = value;
        });

        result.trs_process_id = emp.trs_process_id;
        result.trs_access_profile = emp.trs_access_profile;
        result.trs_org_grp_code = emp.trs_org_grp_code;
        result.trs_org_code = emp.trs_org_code;
        result.trs_role_grp_code = emp.trs_role_grp_code;
        result.trs_role_code = emp.trs_role_code;
        result.trs_ps_grp_code = emp.trs_ps_grp_code;
        result.trs_ps_code = emp.trs_ps_code;
        result.trs_process_status = emp.trs_process_status;
        result.trs_process_status_desc = emp.trs_process_status_desc;
        result.trs_status_desc = emp.trs_status_desc;
        result.trs_process_code = emp.trs_process_code;
        result.trs_previous_process_code = emp.trs_previous_process_code;
        result.trs_next_process_code = emp.trs_next_process_code;
        result.trs_sub_org_grp_code = emp.trs_sub_org_grp_code;
        result.trs_sub_org_code = emp.trs_sub_org_code;
        result.trs_app_code = emp.trs_app_code;
        result.trs_locked_by = emp.trs_locked_by;
        result.trs_locked_time = emp.trs_locked_time;
        result.vppst_id = emp?.vppst_id;

        return result;
        });
        let uf_paginationDataFilter: any = {};
        uf_paginationDataFilter["data"] = mappedResult;
      // const uf_paginationDataFilterBody: uf_paginationDataFilterDto = {
      //   data: api_pagination.data.records,
      //   key: 'CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:customerPortal:AFVK:v1',
      //   "dfdType":dfKey?.dfdType,
      //   "primaryKey":"vppst_id"
      // }
      // if(encryptionFlagCont) {
      // uf_paginationDataFilterBody["dpdKey"] = encryptionDpd
      // uf_paginationDataFilterBody["method"] = encryptionMethod
      // }
      // const uf_paginationDataFilter = await AxiosService.post(
      //   '/UF/PaginationDataFilter',
      //   uf_paginationDataFilterBody,
      //   {
      //     headers: {
      //       'Content-Type': 'application/json',
      //       Authorization: `Bearer ${token}`
      //     }
      //   }
      // )
      if (uf_paginationDataFilter.data.length >= 0&&Array.isArray(uf_paginationDataFilter.data)) {
        let filtertedData:any;
        let dataforexport:any=[]
      // CopyFromData (Parent table): use presetValues if present, else use pagination-filtered data
        
        if ( transaction_view_all_list_groupdf554Props?.presetValues&&Object.keys(transaction_view_all_list_groupdf554Props?.presetValues).length > 0) {
          filtertedData = [transaction_view_all_list_groupdf554Props?.presetValues];
        }else {
          filtertedData = structuredClone(uf_paginationDataFilter.data)||[]
          settransaction_view_all_list_groupdf554(api_pagination?.data?.records||[])
        }
        dataforexport = filtertedData?.map((record:any) => {
                        let obj:any = {};
                        defaultColumns.forEach((col:any) => {
                          if(col?.type!="__ActionDetails__")
                            obj[col?.name||col?.id] = record[col?.id];
                        });
                        return obj;
                    });
        settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre,dataforexport:dataforexport||[],selectedData:{}}))
        defaultColumns.map((items:any)=>{
          if(items?.isColourIndicator==true)
          {
            for(let i=0;i<filtertedData.length;i++){
              filtertedData[i]={...filtertedData[i],[items?.id]:colurIndicator(items?.colourIndicator,filtertedData[i][items?.id],items?.ColourIndicatorType)}
            }
          }
        })
        for (let i = 0; i < filtertedData.length; i++) {     
          let JSONType:any=filtertedData[i] || {}
          Object.keys(JSONType).map((key: any) => {
              JSONType={...JSONType,vppst_id:filtertedData[i]?.vppst_id}
              if(typeof JSONType[key] === 'object' && JSONType[key] !== null && !colourIndicatorCols?.includes(key)) {
                  JSONType[key] =  <JsonView
                    theme="atom"
                    enableClipboard={true}
                    src={JSONType[key]}
                    style={{ fontSize: "0.833vw" }}
                    collapsed={true}
                  />
              } else {
                // Check if column type is number and format with commas
                const columnConfig = translatedColumns.find((col: any) => col.id === key || col.dfdName === key);
                if (columnConfig?.type === 'number' || columnConfig?.type === 'integer' || typeof JSONType[key] === 'number') {
                  JSONType[key] = formatNumberWithCommas(JSONType[key]);
                }
              }
              JSONType={...JSONType,vppst_id:filtertedData[i]?.vppst_id}
          })
          filtertedData[i] = JSONType
        }
        setAllDataObject(filtertedData)
        return
      }
      }
    } catch (err: any) {
      if (axios.isCancel(err)) return;
      toast(err?.response?.data?.errorDetails?.message, 'danger')
    }
  }
////////////////////////////////
  const RowAction = async({item,index,nodeName}: any) => {
    let filteredData:any={}
    if(allData.length!=0)
    {
      let index =-1
      let row:any = {}
      allData?.map((data:any,i:any)=>{
        if(data?.vppst_id==item?.vppst_id)
        {
          index=i
          row=data
        }
      })
      filteredData=flattenKeepInner(allData[index]||{})
    }


  };

  const progressBarIndicator = (keyValue:any=[], comingValue:any) => {
    const bands = (keyValue||[]).filter((band:any)=>band && band?.endValue!==undefined && band?.endValue!==null && band?.endValue!=='')
    if(bands.length===0) return comingValue

    const numericValue = typeof comingValue === 'number'
      ? comingValue
      : parseFloat(String(comingValue ?? '').replace(/[^0-9.-]/g, ''))
    if(numericValue===null || numericValue===undefined || isNaN(numericValue)) return comingValue

    const sortedBands = [...bands].sort((a:any,b:any)=>(Number(a?.endValue)||0)-(Number(b?.endValue)||0))
    const maxValue = Number(sortedBands[sortedBands.length-1]?.endValue)||0
    const activeBand = sortedBands.find((band:any)=> numericValue <= (Number(band?.endValue)||0)) || sortedBands[sortedBands.length-1]

    const percentage = maxValue>0 ? Math.min(100, Math.max(0,(numericValue/maxValue)*100)) : 0

    // 0% => red, 50% => yellow, 100% => green (continuous hue sweep 0 -> 120)
    const hue = (percentage/100)*120
    const barColor = 'hsl('+hue+', 72%, 48%)'
    const trackColor = 'hsla('+hue+', 72%, 48%, 0.16)'

    const unitLabel = activeBand?.description || ''

    return (
      <Tooltip title={[String(comingValue ?? ''), unitLabel].filter(Boolean).join(' ')} placement="top-start">
        <div className="flex flex-col justify-center gap-1 w-full min-w-[6.25rem] max-w-[11rem] py-1">
          <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: trackColor }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: percentage+'%', backgroundColor: barColor }}
            />
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold leading-none whitespace-nowrap">
            {activeBand?.icon ? <Icon data={activeBand?.icon} size={14} fillContainer={false}/> : null}
            {comingValue}
            {unitLabel ? <span className="font-normal opacity-70">{unitLabel}</span> : null}
          </span>
        </div>
      </Tooltip>
    )
  };
const colurIndicator = (keyValue:any=[], comingValue:any,ColourIndicatorType:any) => {
    let customeUI: JSX.Element | null = null;
    if(ColourIndicatorType == "progressBar"){
      return progressBarIndicator(keyValue, comingValue)
    }
    for (let i = 0; i < keyValue.length; i++) {
      if (keyValue[i]?.key == comingValue) {
        if(ColourIndicatorType == "rectangle"){
          customeUI = (
            <Tooltip title={keyValue[i]?.key} placement="top-start">
            <div
              className="flex h-full p-2 justify-center "
              style={{ backgroundColor: keyValue[i]?.colorCode||'#fff' }}
            >
             {keyValue[i]?.icon ? <Icon data={keyValue[i]?.icon } size={20} fillContainer={false}/>:comingValue}
            </div>
            </Tooltip>
          );
        }else if(ColourIndicatorType == "badge"){
          const badgeColor = keyValue[i]?.colorCode || '#000'
          customeUI = (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap w-fit"
              style={{ backgroundColor: `${badgeColor}1f`, color: badgeColor }}
            >
              {keyValue[i]?.icon ? <Icon data={keyValue[i]?.icon } size={20} fillContainer={false}/>:comingValue}
            </span>
          );
        }else{
          customeUI = (
            <Tooltip title={keyValue[i]?.key} placement="top-start">
             <div
              className="flex rounded-full aspect-square h-5 w-5 justify-center items-center shrink-0"
              style={{ backgroundColor: keyValue[i]?.colorCode||'#fff' }}
            >  
            </div>
            </Tooltip>
          );
        }
        break;
      }
    }
    if(!customeUI)
    {
      return comingValue
    }
    return customeUI;
  };

  useEffect(() => {
    GetTableDetails()
  }, [])
  useEffect(() => {
    if (!DFkeyAndRule?.dfKey) return;

    if (transaction_view_all_list_groupdf554Props.filterInitalLoad) return;

    const filterControllers = transaction_view_all_list_groupdf554Props.filterControllers ?? {};
    const jsonEntry = (filterData as any[]).find((e: any) => e['transaction_view_all_list_groupdf554']);
    const requiredKeys: string[] = jsonEntry
      ? Object.keys(jsonEntry['transaction_view_all_list_groupdf554']).filter((k: string) => jsonEntry['transaction_view_all_list_groupdf554'][k] === false)
      : [];

    if (requiredKeys.length === 0) {
      UpdatedDataHandle(transaction_view_all_list_groupdf554Props.filterProps);
      return;
    }

    const allReady = requiredKeys.every((k: string) => filterControllers[k] === true);
    if (!allReady) return;
    
    skipNextFilterPropsRef.current = true;
    settransaction_view_all_list_groupdf554Props((prev: any) => ({ ...prev, filterInitalLoad: true }));
    UpdatedDataHandle(transaction_view_all_list_groupdf554Props.filterProps);

  }, [
    transaction_view_all_list_groupdf554Props.filterControllers,
    DFkeyAndRule
  ])

  useEffect(() => {
    if (skipNextFilterPropsRef.current) {
      skipNextFilterPropsRef.current = false;
      return;
    }
    if (!transaction_view_all_list_groupdf554Props.filterInitalLoad) return;
    if (!DFkeyAndRule?.dfKey) return;
    UpdatedDataHandle(transaction_view_all_list_groupdf554Props.filterProps);
  }, [
    transaction_view_all_list_groupdf554Props.filterProps
  ])

  useEffect(() => {
  console.log("search filter changed")
  const payload = JSON.stringify(transaction_view_all_list_groupdf554Props.searchFilter ?? {});
  if (!refreshInitRef.current) {
    prevSearchFilterRef.current = payload;
    return;
  }
  // if (prevSearchFilterRef.current === payload) return;
  prevSearchFilterRef.current = payload;
  const searchParams = nullFilter(transaction_view_all_list_groupdf554Props.searchFilter) || {};
  fetchData(1, paginationData.pageSize || 10, searchParams, DFkeyAndRule, DFkeyAndRule?.isRulePresent, true, filterPropsData, filterPropsData ? true : false);
}, [transaction_view_all_list_groupdf554Props.searchFilter])

  async function UpdatedDataHandle(filterProps?: any) { 
    setLoading(true)
    let searchParams:any = nullFilter(SearchParams);
    let effectiveFilterProps;
    if (filterProps?.length) {
      effectiveFilterProps = [
        { ...filterProps[0], ...searchParams }
      ];
      filterPropsData = effectiveFilterProps;
    } else {
        effectiveFilterProps = filterPropsData;
    }
    if(transaction_view_all_list_groupdf554Props?.itsrefreshElementtriggered==true)
    {

      effectiveFilterProps = []
      settransaction_view_all_list_groupdf554Props((pre:any)=>({
        ...pre,
        itsrefreshElementtriggered:false,
      }));
    }
    fetchData(paginationData.page , paginationData.pageSize,{},DFkeyAndRule,DFkeyAndRule?.isRulePresent,true,effectiveFilterProps,effectiveFilterProps?true:false);
    setLoading(false)
  }
  
  // Handle clearData flag - clears table without re-fetching
  useEffect(() => {
    if (transaction_view_all_list_groupdf554Props?.clearData === true) {
      settransaction_view_all_list_groupdf554([]);
      setAllDataObject([]);
      setAllData([]);
      setTableData([]);
      setSelectedPaginationData([]);
      setLockedData((pre:any) => ({...pre, data:[]}));
      settransaction_view_all_list_groupdf554Props((pre:any) => ({...pre, clearData: false, selectedIds: []}));
      setPaginationData((pre:any) => ({...pre, total: 0}));
    }
  }, [transaction_view_all_list_groupdf554Props?.clearData])
  useEffect(() => {
    if (!refreshInitRef.current) {
      refreshInitRef.current = true;
      return;
    }
    if(paginationData?.page != 0 && paginationData?.pageSize != 0 && DFkeyAndRule?.dfKey!=''){
      (async () => {
      let filterData :any[] =[];
      if(customerportal_v1Props.length > 0){
        for(let i=0;i< customerportal_v1Props.length;i++){
          if(customerportal_v1Props[i].DFDkey == "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:VPP:AFGK:TPS:AFK:viewAllTranQuery:AFVK:v1"){
            let temp=structuredClone(customerportal_v1Props[i])
            delete temp?.DFDkey
            filterData.push(temp)
          }   
        }
      }
      const emitBody:Record<string,any> = {
        key: DFkeyAndRule?.dfKey,
        refreshFlag: "Y",
        count: paginationDetails.pageSize,
        page: paginationDetails.page || 1
      };
      if(filterData.length>0){
        emitBody['filterData'] = filterData;
      }
      if (encryptionFlagCont) {
        emitBody["dpdKey"] = encryptionDpd;
        emitBody["method"] = encryptionMethod;
      }
      await AxiosService.post("/te/eventEmitter", emitBody, {
        headers: { Authorization: `Bearer ${token}` }
      });
    UpdatedDataHandle()
      })();
    }
    setLockedData((pre:any)=>({...pre, data:[]}))
    settransaction_view_all_list_groupdf554Props((pre:any)=>({...pre, selectedIds:[]}))
    setSelectedPaginationData([])
    setAllDataObject([])
  }, [transaction_view_all_list_groupdf554Props?.refresh])


  const handlePrimaryTable = () => {
    let findData = transaction_view_all_list_groupdf554Props?.selectedIds[transaction_view_all_list_groupdf554Props?.selectedIds?.length-1]
    if(Array.isArray(transaction_view_all_list_groupdf554) && transaction_view_all_list_groupdf554.length>0)
    {
      let data = transaction_view_all_list_groupdf554.find((data:any)=>(data?.vppst_id==findData))||{}
      setPrimaryTableData({
        ...primaryTableData,
        primaryKey: "vppst_id",
        value: data["vppst_id"],
        parentData: data
      })
    }
  }
  useEffect(() => {
    if (transaction_view_all_list_groupdf554Props?.selectedIds?.length != 0) handlePrimaryTable()
    if (transaction_view_all_list_groupdf554Props?.selectedIds?.length == 0){
      handleOnRowClick({},transaction_view_all_list_groupdf554Props?.selectedIds)
    }
  }, [transaction_view_all_list_groupdf554Props?.selectedIds])


  const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
  const handleOnRowClick=async(data?:any,ids?:any)=>{
      let index =-1
      let row:any = {}
      allData?.map((item:any,i:any)=>{
        if(item?.vppst_id==data?.vppst_id)
        {
          index=i
          row=item
        }
      })
  }

  // selectFirstRecord auto-selects the first row, but the bindtran mappings live in
  // handleOnRowClick - run it for that row once the fetched data is in state.
  useEffect(() => {
    const pendingUuid = selectFirstRecordPendingRef.current
    if (pendingUuid == null) return
    if (!allData?.length || !allDataObject?.length || !translatedColumns?.length) return
    const row = allDataObject.find((item: any) => item?.vppst_id == pendingUuid)
    if (!row) return
    const lockRows = latestLockStateRef.current?.transaction_view_all_list_groupdf554
    if (!Array.isArray(lockRows) || !lockRows.some((item: any) => item?.vppst_id == pendingUuid)) return
    if (!latestLockStateRef.current?.allData?.some((item: any) => item?.vppst_id == pendingUuid)) return
    selectFirstRecordPendingRef.current = null
    handleOnRowClick(row, [pendingUuid])
    Promise.resolve(setLockMode([pendingUuid])).catch(() => {})
  }, [allData, allDataObject, translatedColumns])

  function onButtonSecurityHandle(data: any) {
    let nodes = Object.keys(goruleData) || []
    let temp: any = {}
    nodes.map((button: any) => {
      if (
        evaluateDecisionTableBoolean(
          goruleData[button]?.nodes,
          data,
          decodedTokenObj
        )
      ) {
        temp={...temp,[button]:true}
      }else{
        temp={...temp,[button]:false}
      }
    })
    setButtonGoRuleData(temp)
  }

  const bindPreviousAndNext=(currectIndex:any,forEvent:any,setData:string,parentTrigger:any="",currectPage:any)=>{ 
    if(currectPage!=paginationData?.page)
    {
    if(forEvent&&setData)
    {
      currectIndex=-1
      if(transaction_view_all_list_groupdf554?.length==0)
      {
        eventBus.emit(parentTrigger, { message: "no data" });
        return
      }
      if(forEvent=="next"&&transaction_view_all_list_groupdf554?.at((+currectIndex)+1))
      {
        const newIndex = (+currectIndex)+1;
        allState[setData](transaction_view_all_list_groupdf554?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: transaction_view_all_list_groupdf554?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      }
      if(forEvent=="previous"&&((+currectIndex)-1)>=0&&transaction_view_all_list_groupdf554?.at((+currectIndex)-1))
      {
        const newIndex = (+currectIndex)-1;
        allState[setData](transaction_view_all_list_groupdf554?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: transaction_view_all_list_groupdf554?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      } 
    }
    }else{
    if(forEvent&&setData)
    {
      if(transaction_view_all_list_groupdf554?.length==0)
      {
        eventBus.emit(parentTrigger, { message: "no data" });
        return
      }
      if(forEvent=="next"&&transaction_view_all_list_groupdf554?.at((+currectIndex)+1))
      {
        const newIndex = (+currectIndex)+1;
        allState[setData](transaction_view_all_list_groupdf554?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: transaction_view_all_list_groupdf554?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      }
      if(forEvent=="previous"&&((+currectIndex)-1)>=0&&transaction_view_all_list_groupdf554?.at((+currectIndex)-1))
      {
        const newIndex = (+currectIndex)-1;
        allState[setData](transaction_view_all_list_groupdf554?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: transaction_view_all_list_groupdf554?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      } 
    }
    }
    
  }

  //////
  ////
  if (transaction_view_all_list_groupdf554?.isHidden) {
    return <></>
  }
  return(
    <div className='w-full h-full'>
          <div
            className=' w-full h-full flex flex-row'
            id={"936cc5fb75674cb1b8c87d079dcdf554"}  onClick={(e:any) => {
              bindPreviousAndNext(e?.target?.dataset?.currectIndex,e?.target?.dataset?.forEvent,e?.target?.dataset?.setData,e?.target?.dataset?.parentTrigger,e?.target?.dataset?.currectPage)
            }}         
          >
            <Table
              className=""
              data={Array.isArray(allDataObject) && translatedColumns?.length ? allDataObject : []}
              columns={translatedColumns}
              primaryKey="vppst_id"
              edgePadding={true}
              disable={disable}
              selectedIds={transaction_view_all_list_groupdf554Props?.selectedIds}  
              onSelectionChange={setLockMode} 
              wordWrap={true}
              loading={loading}
              onRowClick={onButtonSecurityHandle}
              isRowclick={false}
              showPagination={paginationData?.page != null && paginationData?.pageSize != null && paginationData?.total != null && Array.isArray(allDataObject) && allDataObject.length>0}
              pagination={{
                page : paginationData.page,
                pageSize : paginationData.pageSize,
                pageSizeOptions : [5, 10, 20, 50, 100],
                total:paginationData.total,
                onUpdate:(e:any)=>handleUpdate(e.page,e.pageSize)
              }}
              headerButtonsRenders={headerButtonsRenders()}
              headerText={headerText}
              headerPosition={headerPosition}
            />
            </div>
    </div>
  )
}

export default Tabletransaction_view_all_list_group
