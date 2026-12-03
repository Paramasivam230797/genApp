'use client'




import React, { useState,useEffect,useContext, useRef } from 'react';
import axios from 'axios';
import i18n from '@/app/components/i18n';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import { nullFilter } from '@/app/utils/nullDataFilter';
import {commonSepareteDataFromTheObject, eventFunction, filterByKeys } from '@/app/utils/eventFunction';
import { useRouter } from 'next/navigation';
import { eventBus } from '@/app/eventBus';
import {Modal} from '@/components/Modal';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable  from '@/app/utils/evaluateDecisionTable';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGridPositionFromOrder } from '@/app/utils/getGridPositionFromOrder';
import { Scan } from '@/app/utils/scanService';
import ExportOptionsModal from '../../utils/ExportOptionsModal';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { getPublicEnv } from "@/app/components/public-env";
import PageViewaccountdetailspage3 from '@/app/viewaccountdetails_v1/viewaccountdetails_v1page';
import { XMLParser } from 'fast-xml-parser'

    

function objectToQueryString(obj: any) {
  return Object.keys(obj)
    .map(key => {
      // Determine the modifier based on the type of the value
      const value = obj[key];
      let modifiedKey = key;

      if (typeof value === 'string') {
        modifiedKey += '-contains';  // Append '-contains' if value is a string
      } else if (typeof value === 'number') {
        modifiedKey += '-equals';    // Append '-equals' if value is a number
      }

      // Return the key-value pair with the modified key
      return `${encodeURIComponent(modifiedKey)}=${encodeURIComponent(value)}`;
    })
    .join('&');
}
 

const Buttonaction_btn = ({ mainData,lockedData,setLockedData,primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData,onSelectLock,rowIndex,currentSelectedIds,skipUnlockRef,tableName}: { mainData:any,lockedData:any,setLockedData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any,onSelectLock?:any,rowIndex?:number,currentSelectedIds?:string[],skipUnlockRef?:React.MutableRefObject<boolean>,tableName?:string}) => {
  const { token } = useGlobal();
  const {currentToken, setCurrentToken} = useContext(TotalContext) as TotalContextProps;
  const decodedTokenObj:any = decodeToken(token);
  const createdBy : string = decodedTokenObj.users;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const { eventEmitterData,setEventEmitterData}= useContext(TotalContext) as TotalContextProps;
  const [exportModalOpen, setExportModalOpen] = React.useState<boolean>(false);
  const handleDfdRefresh = useHandleDfdRefresh();
  const [selectedData,setSelectedData]=useState<any[]>()
  useEffect(()=>{
    setSelectedData([lockedData?.data||{}])
  },[lockedData])

  let code:string = "";
  const prevRefreshRef = useRef(false);
  const [ruleData,setRulseData]=useState<any>([])
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const savedData=useRef<Record<string, any>>({});
  const keyset:any=i18n.keyset("language");
  const confirmMsgFlag: boolean = false; 
  const toast : Function=useInfoMsg();
  let dfKey: string | any;
  const [showFlag, setShowFlag] = React.useState<boolean>(true);
  const lockMode:any = lockedData?.lockMode;
  const [loading, setLoading] = useState<boolean>(false);
  const routes : AppRouterInstance = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  let actionLockData : any = {"lockMode":"","name":"","ttl":""}
  const [allCode,setAllCode]=useState<string>("");
  const [gridPosition, setGridPosition] = useState<any>({ gridColumn: '1 / 3', gridRow: '1 / 12' });
  ////showComponentAsPopup || showArtifactAsModal
  const [showProfileAsModalOpen3, setShowProfileAsModalOpen3] = React.useState<boolean>(false);
    // Modal mounts PageNewassetpage18 right away (so its te/eventEmitter calls
  // can start), but stays visually hidden until the page reports its
  // initial load is done -- avoids revealing a half-loaded modal.
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
 /////////////
   //another screen

  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
  const {accounte4329, setaccounte4329}= useContext(TotalContext) as TotalContextProps;
  const {state4f128, setstate4f128}= useContext(TotalContext) as TotalContextProps;
  const {country58ea0, setcountry58ea0}= useContext(TotalContext) as TotalContextProps;
  const {venue54507, setvenue54507}= useContext(TotalContext) as TotalContextProps;
  const {sellerb6a27, setsellerb6a27}= useContext(TotalContext) as TotalContextProps;
  const {placed04252, setplaced04252}= useContext(TotalContext) as TotalContextProps;
  const {task_duece6f9, settask_duece6f9}= useContext(TotalContext) as TotalContextProps;
  const {sol2a240, setsol2a240}= useContext(TotalContext) as TotalContextProps;
  const {balance7ece0, setbalance7ece0}= useContext(TotalContext) as TotalContextProps;
  const {notesffa9b, setnotesffa9b}= useContext(TotalContext) as TotalContextProps;
  const {validate_btn2daba, setvalidate_btn2daba}= useContext(TotalContext) as TotalContextProps;
  const {action_btn17b7e, setaction_btn17b7e}= useContext(TotalContext) as TotalContextProps;
  const {doc_upload_btn2095e, setdoc_upload_btn2095e}= useContext(TotalContext) as TotalContextProps;
  const {viewaccountdetails_v1Props, setviewaccountdetails_v1Props}= useContext(TotalContext) as TotalContextProps;
  const {action_typeb8025, setaction_typeb8025}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps;
  const {action_code19c80, setaction_code19c80}= useContext(TotalContext) as TotalContextProps;
  const {commentsce9ff, setcommentsce9ff}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps;
  const {batch_id_btnb4d70, setbatch_id_btnb4d70}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const pendingAutoSearch = useRef(false);

  // keep update group state in ref to access latest state value
  const leap_transaction_list678d4Ref = useRef(leap_transaction_list678d4);
  useEffect(() => {
    leap_transaction_list678d4Ref.current = leap_transaction_list678d4;
    if(pendingAutoSearch.current){
      pendingAutoSearch.current = false;
      handleClick();
    }
  }, [leap_transaction_list678d4]);


  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
      codeStates['oald_group'] = oald_groupa89e9,
      codeStates['setoald_group'] = setoald_groupa89e9,
      codeStates['oald_groupa89e9'] = oald_groupa89e9Props,
      codeStates['setoald_groupa89e9'] = setoald_groupa89e9Props,
      codeStates['oald_card_group'] = oald_card_groupbf18c,
      codeStates['setoald_card_group'] = setoald_card_groupbf18c,
      codeStates['oald_card_groupbf18c'] = oald_card_groupbf18cProps,
      codeStates['setoald_card_groupbf18c'] = setoald_card_groupbf18cProps,
      codeStates['dynamicactions'] = dynamicactions942d2,
      codeStates['setdynamicactions'] = setdynamicactions942d2,
      codeStates['dynamicactions942d2'] = dynamicactions942d2Props,
      codeStates['setdynamicactions942d2'] = setdynamicactions942d2Props,
      codeStates['main_group'] = main_groupa2429,
      codeStates['setmain_group'] = setmain_groupa2429,
      codeStates['main_groupa2429'] = main_groupa2429Props,
      codeStates['setmain_groupa2429'] = setmain_groupa2429Props,
      codeStates['leap_transaction_list'] = leap_transaction_list678d4,
      codeStates['setleap_transaction_list'] = setleap_transaction_list678d4,
      codeStates['leap_transaction_list678d4'] = leap_transaction_list678d4Props,
      codeStates['setleap_transaction_list678d4'] = setleap_transaction_list678d4Props,
      codeStates['account'] = accounte4329,
      codeStates['setaccount'] = setaccounte4329,
      codeStates['state'] = state4f128,
      codeStates['setstate'] = setstate4f128,
      codeStates['country'] = country58ea0,
      codeStates['setcountry'] = setcountry58ea0,
      codeStates['venue'] = venue54507,
      codeStates['setvenue'] = setvenue54507,
      codeStates['seller'] = sellerb6a27,
      codeStates['setseller'] = setsellerb6a27,
      codeStates['placed'] = placed04252,
      codeStates['setplaced'] = setplaced04252,
      codeStates['task_due'] = task_duece6f9,
      codeStates['settask_due'] = settask_duece6f9,
      codeStates['sol'] = sol2a240,
      codeStates['setsol'] = setsol2a240,
      codeStates['balance'] = balance7ece0,
      codeStates['setbalance'] = setbalance7ece0,
      codeStates['notes'] = notesffa9b,
      codeStates['setnotes'] = setnotesffa9b,
      codeStates['validate_btn'] = validate_btn2daba,
      codeStates['setvalidate_btn'] = setvalidate_btn2daba,
      codeStates['action_btn'] = action_btn17b7e,
      codeStates['setaction_btn'] = setaction_btn17b7e,
      codeStates['doc_upload_btn'] = doc_upload_btn2095e,
      codeStates['setdoc_upload_btn'] = setdoc_upload_btn2095e,
      codeStates['viewaccountdetails_v1'] = viewaccountdetails_v1Props,
      codeStates['setviewaccountdetails_v1'] = setviewaccountdetails_v1Props,
      codeStates['action_type'] = action_typeb8025,
      codeStates['setaction_type'] = setaction_typeb8025,
      codeStates['dynamic_group'] = dynamic_groupc1319,
      codeStates['setdynamic_group'] = setdynamic_groupc1319,
      codeStates['dynamic_groupc1319'] = dynamic_groupc1319Props,
      codeStates['setdynamic_groupc1319'] = setdynamic_groupc1319Props,
      codeStates['action_code'] = action_code19c80,
      codeStates['setaction_code'] = setaction_code19c80,
      codeStates['comments'] = commentsce9ff,
      codeStates['setcomments'] = setcommentsce9ff,
      codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
      codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
      codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
      codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
      codeStates['account_batch_identification_group'] = account_batch_identification_groupab61d,
      codeStates['setaccount_batch_identification_group'] = setaccount_batch_identification_groupab61d,
      codeStates['account_batch_identification_groupab61d'] = account_batch_identification_groupab61dProps,
      codeStates['setaccount_batch_identification_groupab61d'] = setaccount_batch_identification_groupab61dProps,
      codeStates['batch_id_btn'] = batch_id_btnb4d70,
      codeStates['setbatch_id_btn'] = setbatch_id_btnb4d70,
      codeStates['timeline_compliance_dates_group'] = timeline_compliance_dates_group8109b,
      codeStates['settimeline_compliance_dates_group'] = settimeline_compliance_dates_group8109b,
      codeStates['timeline_compliance_dates_group8109b'] = timeline_compliance_dates_group8109bProps,
      codeStates['settimeline_compliance_dates_group8109b'] = settimeline_compliance_dates_group8109bProps,
      codeStates['financial_ledger_balances_group'] = financial_ledger_balances_group3ab6e,
      codeStates['setfinancial_ledger_balances_group'] = setfinancial_ledger_balances_group3ab6e,
      codeStates['financial_ledger_balances_group3ab6e'] = financial_ledger_balances_group3ab6eProps,
      codeStates['setfinancial_ledger_balances_group3ab6e'] = setfinancial_ledger_balances_group3ab6eProps,
      codeStates['legal_jurisdiction_venue_group'] = legal_jurisdiction_venue_group9cf8a,
      codeStates['setlegal_jurisdiction_venue_group'] = setlegal_jurisdiction_venue_group9cf8a,
      codeStates['legal_jurisdiction_venue_group9cf8a'] = legal_jurisdiction_venue_group9cf8aProps,
      codeStates['setlegal_jurisdiction_venue_group9cf8a'] = setlegal_jurisdiction_venue_group9cf8aProps,
      codeStates['dynamicactions'] = dynamicactionsf109a,
      codeStates['setdynamicactions'] = setdynamicactionsf109a,
      codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
      codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,
      codeStates['response']  = savedData.current;
      codeStates['mainData'] = mainData,
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const handleMapper=async (data?:any) => {
    try{     
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "decc493cb89b41f88b4535bfb40678d4",
        "1ea8c29f7f214e5d8385dbd7b2717b7e"
      );
      if(orchestrationData?.data?.error == true){
        return
      }
      setAllCode(orchestrationData?.data?.code);
      setPaginationData((pre: any) => ({
      ...pre,
          page: +orchestrationData?.data?.action?.pagination?.page || 1,
          pageSize: +orchestrationData?.data?.action?.pagination?.count || 1000
    }))
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = (id:any) => {
      if (id === "action_btn17b7e") {
        handleClick();
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.emit("buttonReady", "action_btn17b7e");
    return () => {
      eventBus.off("triggerButton", handler);
    };
  },[currentToken,memoryVariables])


  useEffect(()=>{
    if (!action_btn17b7e?.trigger) return;
      if(action_btn17b7e?.trigger){
      setaction_btn17b7e((prev:any) => ({...prev, trigger: false}));
      (async()=>{
        await handleMapper();
        await handleClick()
        pendingAutoSearch.current = true;
      })();
    }
  },[action_btn17b7e?.trigger])

  useEffect(()=>{
    setShowProfileAsModalOpen3(false)
    if(action_btn17b7e?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[action_btn17b7e?.refresh])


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

  async function handleSave7b7e_1_1_1(){
     
    let currentValidate: any = null;
    await new Promise<void>((resolve) => {
      setValidate((prev: any) => {
        currentValidate = prev;
        return prev;
      });
      resolve();
    });

    // Check if any field is invalid using .some() with null safety
     const hasInvalidField = Object.values(validate || currentValidate?.dashboard_v1 || {}).some(val => {
  if (typeof val === 'object' && val !== null) {
    return Object.values(val).includes('invalid');
  }
  return val === 'invalid';
});

    if (hasInvalidField) {
      toast('Please verify the data', 'danger');
      setIsProcessing(false);
      return;
    }
    try{
      let copyFormhandlerData :any = {};
      //let mainData:any=structuredClone(leap_transaction_list678d4);
      let uf_initiatePf:any;
      let te_eventEmitterBody:te_eventEmitterDto={
        dpdKey: '',
        method: '',
        event: '',
        sourceId: '',
        key: '',
        ssKey: [],
        data: {},
        lock: {}
      }
      let tagetKey:string="CK:CT006:FNGK:AF:FNK:PF-PFD:CATK:LAP:AFGK:LEAP:AFK:actionFlow:AFVK:v1|23214cc6724649f6921eec1f718a4354"
      let uf_getPFDetails:any={
        key: "CK:CT006:FNGK:AF:FNK:PF-PFD:CATK:LAP:AFGK:LEAP:AFK:actionFlow:AFVK:v1|23214cc6724649f6921eec1f718a4354"
      };
      let uf_ifo:any;
      let lockedKeysLength:number;
      //eventEmitter
      if(leap_transaction_list678d4?.upId === "" && (!lockedData?.data || Object.keys(lockedData?.data)?.length == 0)){
         throw 'Please give proper data';
      }
      let eventProperty :any = {
  "id": "1ea8c29f7f214e5d8385dbd7b2717b7e",
  "type": "button",
  "name": "action_btn",
  "label": "action_btn",
  "sequence": 1,
  "children": [
    {
      "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1",
      "type": "eventNode",
      "name": "onClick",
      "label": "onClick",
      "sequence": "1.1",
      "children": [
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.1",
          "eventContext": "rise",
          "value": "",
          "type": "handlerNode",
          "name": "eventEmitter",
          "label": "eventEmitter",
          "sequence": "1.1.1",
          "children": [
            {
              "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.1.1",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "showArtifactAsModal",
              "label": "showArtifactAsModal",
              "sequence": "1.1.1.1",
              "children": [
                {
                  "id": "923a568dc6f247b981c4a90d612fc258.1.1.1.1.1",
                  "value": "",
                  "type": "screen",
                  "name": "viewAccountDetails.v1",
                  "label": "viewAccountDetails.v1|Root",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1",
                  "elementType": "",
                  "groupType": "",
                  "sequence": "1.1.1.1.1",
                  "children": []
                }
              ],
              "hlr": {
                "params": [
                  {
                    "name": "width",
                    "_type": "text",
                    "value": "80%",
                    "enabled": true
                  },
                  {
                    "name": "height",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "needLabel",
                    "_type": "conditionalBoolean",
                    "value": true,
                    "enabled": true,
                    "subSelection": {
                      "_true": {
                        "content": {
                          "name": "Title",
                          "_type": "text",
                          "value": "Account Details",
                          "enabled": true
                        },
                        "variant": {
                          "name": "variant",
                          "_type": "select",
                          "selectionList": [
                            "display-4",
                            "display-3",
                            "display-2",
                            "display-1",
                            "header-2",
                            "header-1",
                            "subheader-3",
                            "subheader-2",
                            "subheader-1",
                            "body-3",
                            "body-2",
                            "body-1",
                            "body-short",
                            "caption-2",
                            "caption-1",
                            "code-3",
                            "code-inline-3",
                            "code-2",
                            "code-inline-2",
                            "code-1",
                            "code-inline-1"
                          ],
                          "value": "subheader-3",
                          "enabled": true
                        }
                      }
                    }
                  },
                  {
                    "name": "position",
                    "_type": "select",
                    "selectionList": [
                      "center",
                      "top",
                      "bottom",
                      "left",
                      "right",
                      "top-left",
                      "top-right",
                      "bottom-left",
                      "bottom-right"
                    ],
                    "value": "right",
                    "enabled": true
                  },
                  {
                    "name": "showOverlay",
                    "_type": "boolean",
                    "value": true,
                    "enabled": true
                  },
                  {
                    "name": "Filter Conditions",
                    "_type": "array",
                    "_empty": true,
                    "items": [
                      {
                        "name": "DFD Key",
                        "_type": "asyncSelection",
                        "selectionList": [
                          "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:stateCodeCombo:AFVK:v1",
                          "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1",
                          "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:Validation:AFVK:v1"
                        ],
                        "value": "",
                        "enabled": true,
                        "_payload": {
                          "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1:",
                          "nodeType": "searchParams"
                        },
                        "subSelection": {
                          "name": "Select node Name",
                          "_type": "array",
                          "items": [
                            {
                              "name": "nodeName",
                              "_type": "apiSelection",
                              "_payload": {
                                "key": "",
                                "nodeType": "searchParams"
                              },
                              "selectionList": [],
                              "value": "",
                              "enabled": true,
                              "subSelection": {
                                "name": "filter",
                                "_type": "array",
                                "items": [
                                  {
                                    "filterParam": {
                                      "name": "filterParam",
                                      "_type": "objectSelection",
                                      "selectionList": {},
                                      "value": {},
                                      "enabled": true
                                    },
                                    "filterValue": {
                                      "name": "filterValue",
                                      "_type": "comboBox",
                                      "value": "",
                                      "enabled": true
                                    }
                                  }
                                ],
                                "selectionList": [],
                                "value": {},
                                "enabled": true
                              }
                            }
                          ],
                          "enabled": true
                        }
                      }
                    ],
                    "selectionList": [],
                    "value": ""
                  }
                ]
              }
            },
            {
              "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.1.2",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "copyFormData",
              "label": "copyFormData",
              "sequence": "1.1.1.2",
              "children": [
                {
                  "id": "4ad145c79ccc4a508bc42df4babc1319|a8e279504d034e25ad1ec263924b8025.1.1.1.2.1",
                  "value": "",
                  "type": "screen",
                  "name": "viewAccountDetails.v1|dynamic_group|action_type",
                  "label": "viewAccountDetails.v1|dynamic_group|action_type",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|dynamic_group|action_type",
                  "elementType": "text",
                  "groupType": "text",
                  "sequence": "1.1.1.2.1",
                  "children": []
                }
              ],
              "hlr": {
                "params": [
                  {
                    "name": "parentTable",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "primaryKey",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "path",
                    "_type": "text",
                    "value": "data[0].p_result[0].action_type",
                    "enabled": true
                  },
                  {
                    "name": "setValue",
                    "_type": "array",
                    "items": [
                      {
                        "source": "",
                        "target": ""
                      }
                    ],
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "isFullDataBinding",
                    "_type": "boolean",
                    "value": false,
                    "enabled": true
                  }
                ]
              }
            },
            {
              "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.1.3",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "copyFormData",
              "label": "copyFormData",
              "sequence": "1.1.1.3",
              "children": [
                {
                  "id": "4ad145c79ccc4a508bc42df4babc1319|873d183b283a46d1ae287506fbf19c80.1.1.1.3.1",
                  "value": "",
                  "type": "screen",
                  "name": "viewAccountDetails.v1|dynamic_group|action_code",
                  "label": "viewAccountDetails.v1|dynamic_group|action_code",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|dynamic_group|action_code",
                  "elementType": "text",
                  "groupType": "text",
                  "sequence": "1.1.1.3.1",
                  "children": []
                }
              ],
              "hlr": {
                "params": [
                  {
                    "name": "parentTable",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "primaryKey",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "path",
                    "_type": "text",
                    "value": "data[0].p_result[0].action_code",
                    "enabled": true
                  },
                  {
                    "name": "setValue",
                    "_type": "array",
                    "items": [
                      {
                        "source": "",
                        "target": ""
                      }
                    ],
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "isFullDataBinding",
                    "_type": "boolean",
                    "value": false,
                    "enabled": true
                  }
                ]
              }
            },
            {
              "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.1.4",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "copyFormData",
              "label": "copyFormData",
              "sequence": "1.1.1.4",
              "children": [
                {
                  "id": "4ad145c79ccc4a508bc42df4babc1319|213c4d64372a455d97e2a1f5d22ce9ff.1.1.1.4.1",
                  "value": "",
                  "type": "screen",
                  "name": "viewAccountDetails.v1|dynamic_group|comments",
                  "label": "viewAccountDetails.v1|dynamic_group|comments",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|dynamic_group|comments",
                  "elementType": "text",
                  "groupType": "text",
                  "sequence": "1.1.1.4.1",
                  "children": []
                }
              ],
              "hlr": {
                "params": [
                  {
                    "name": "parentTable",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "primaryKey",
                    "_type": "text",
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "path",
                    "_type": "text",
                    "value": "data[0].p_result[0].comment",
                    "enabled": true
                  },
                  {
                    "name": "setValue",
                    "_type": "array",
                    "items": [
                      {
                        "source": "",
                        "target": ""
                      }
                    ],
                    "value": "",
                    "enabled": true
                  },
                  {
                    "name": "isFullDataBinding",
                    "_type": "boolean",
                    "value": false,
                    "enabled": true
                  }
                ]
              }
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "status",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "needClearValue",
                "_type": "boolean",
                "value": false,
                "enabled": true
              },
              {
                "name": "needToast",
                "_type": "conditionalBoolean",
                "value": false,
                "enabled": true,
                "subSelection": {
                  "_true": {
                    "content": {
                      "name": "Path",
                      "_type": "text",
                      "value": "",
                      "enabled": true
                    },
                    "position": {
                      "name": "Type",
                      "_type": "select",
                      "selectionList": [
                        "none",
                        "info",
                        "success",
                        "warning",
                        "danger",
                        "utility"
                      ],
                      "value": "success",
                      "enabled": true
                    }
                  }
                }
              }
            ]
          },
          "targetKey": [
            "CK:CT006:FNGK:AF:FNK:PF-PFD:CATK:LAP:AFGK:LEAP:AFK:actionFlow:AFVK:v1|23214cc6724649f6921eec1f718a4354"
          ]
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.2",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "bindTran",
          "label": "bindTran",
          "sequence": "1.1.2",
          "children": [
            {
              "id": "3c2b6b7163d5400180ca2e4b654ee853.1.1.2.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|view_account_details_maingroup",
              "label": "viewAccountDetails.v1|view_account_details_maingroup",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|view_account_details_maingroup",
              "elementType": "group",
              "groupType": "group",
              "sequence": "1.1.2.1",
              "children": []
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "path",
                "_label": "Path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": true,
                "enabled": true
              }
            ]
          }
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.4",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "bindTran",
          "label": "bindTran",
          "sequence": "1.1.4",
          "children": [
            {
              "id": "d395d5fead2742879d60406f5b8ab61d.1.1.4.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|account_batch_identification_group",
              "label": "viewAccountDetails.v1|account_batch_identification_group",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|account_batch_identification_group",
              "elementType": "group",
              "groupType": "group",
              "sequence": "1.1.4.1",
              "children": []
            },
            {
              "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.4.2",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "triggerExternalButtonClick",
              "label": "triggerExternalButtonClick",
              "sequence": "1.1.4.2",
              "children": [
                {
                  "id": "d395d5fead2742879d60406f5b8ab61d|ebc4715afb604490ae513de9b99b4d70.1.1.4.2.1",
                  "value": "",
                  "type": "screen",
                  "name": "viewAccountDetails.v1|account_batch_identification_group|batch_id_btn",
                  "label": "viewAccountDetails.v1|account_batch_identification_group|batch_id_btn",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|account_batch_identification_group|batch_id_btn",
                  "elementType": "button",
                  "groupType": "button",
                  "sequence": "1.1.4.2.1",
                  "children": []
                }
              ]
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "path",
                "_label": "Path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": false,
                "enabled": true
              }
            ]
          }
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.5",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "bindTran",
          "label": "bindTran",
          "sequence": "1.1.5",
          "children": [
            {
              "id": "5f0206a692a445059fc833e8f658109b.1.1.5.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|timeline_compliance_dates_group",
              "label": "viewAccountDetails.v1|timeline_compliance_dates_group",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|timeline_compliance_dates_group",
              "elementType": "group",
              "groupType": "group",
              "sequence": "1.1.5.1",
              "children": []
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "path",
                "_label": "Path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": false,
                "enabled": true
              }
            ]
          }
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.6",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "bindTran",
          "label": "bindTran",
          "sequence": "1.1.6",
          "children": [
            {
              "id": "95e3057d074943c78485e82928c3ab6e.1.1.6.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|financial_ledger_balances_group",
              "label": "viewAccountDetails.v1|financial_ledger_balances_group",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|financial_ledger_balances_group",
              "elementType": "group",
              "groupType": "group",
              "sequence": "1.1.6.1",
              "children": []
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "path",
                "_label": "Path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": false,
                "enabled": true
              }
            ]
          }
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.7",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "bindTran",
          "label": "bindTran",
          "sequence": "1.1.7",
          "children": [
            {
              "id": "c8cfd32ff3974f30b02a7b435c39cf8a.1.1.7.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|legal_jurisdiction_venue_group",
              "label": "viewAccountDetails.v1|legal_jurisdiction_venue_group",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|legal_jurisdiction_venue_group",
              "elementType": "group",
              "groupType": "group",
              "sequence": "1.1.7.1",
              "children": []
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "path",
                "_label": "Path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": false,
                "enabled": true
              }
            ]
          }
        },
        {
          "id": "1ea8c29f7f214e5d8385dbd7b2717b7e.1.1.8",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "copyFormData",
          "label": "copyFormData",
          "sequence": "1.1.8",
          "children": [
            {
              "id": "cbf9829eb0cb43288a71971befdf109a.1.1.8.1",
              "type": "screen",
              "name": "viewAccountDetails.v1|dynamicactions",
              "label": "viewAccountDetails.v1|dynamicactions",
              "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:viewAccountDetails:AFVK:v1|dynamicactions",
              "elementType": "group",
              "groupType": "dynamicactions",
              "sequence": "1.1.8.1",
              "children": []
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "parentTable",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "primaryKey",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "path",
                "_type": "text",
                "value": "",
                "enabled": true
              },
              {
                "name": "setValue",
                "_type": "array",
                "items": [
                  {
                    "source": "",
                    "target": ""
                  }
                ],
                "value": "",
                "enabled": true
              },
              {
                "name": "isFullDataBinding",
                "_type": "boolean",
                "value": false,
                "enabled": true
              }
            ]
          }
        }
      ]
    }
  ]
};
      let eventDetails : any = await eventFunction(eventProperty);
      let eventDetailsArray = eventDetails[0];
      let sourceId : string = "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1";
      sourceId+= "|"+"decc493cb89b41f88b4535bfb40678d4";
      let pathIds = SourceIdFilter(eventProperty,"1.1.1");
      let sourceIdNewPath : string = "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1"+"|"+"decc493cb89b41f88b4535bfb40678d4"+"|"+eventProperty.id;
      pathIds.map((ele:any,id:number)=>{
        if(id!=pathIds.length-1)
        {
          sourceIdNewPath=sourceIdNewPath+"|"+ele
        }
      })
      for (let k = 0; k < eventDetailsArray.length; k++) {
        if (
          eventDetailsArray[k].type === 'handlerNode' &&
          eventDetailsArray[k].name === 'saveHandler'
        ) {
          if (
            eventDetailsArray[k].targetKey &&
            eventDetailsArray[k].targetKey.length > 0
          ) {
            uf_getPFDetails= {
              key:tagetKey,
              sourceId:sourceIdNewPath
            };
          } else if (!eventDetailsArray[k].targetKey) {
            uf_getPFDetails= {
              sourceId:sourceIdNewPath
            };
          }
        } else if (
          eventDetailsArray[k].type === 'handlerNode' &&
          eventDetailsArray[k].name === 'eventEmitter'
        ) {
          if (
            eventDetailsArray[k].targetKey &&
            eventDetailsArray[k].targetKey.length > 0
          ) {
            uf_getPFDetails= {
              key:tagetKey,
              status: eventDetailsArray[k]?.status,
              sourceId:sourceIdNewPath
            };
          } else if (!eventDetailsArray[k].targetKey) {
            uf_getPFDetails= {
              status: eventDetailsArray[k]?.status,
              sourceId:sourceIdNewPath
            };
          }
        }
      }
    
      if (uf_getPFDetails.key != undefined) {
        const uf_initiatePfBody:uf_initiatePfDto={
          key:uf_getPFDetails.key,
          sourceId:sourceIdNewPath
        };
        if (encryptionFlagCont) {
          uf_initiatePfBody["dpdKey"] = encryptionDpd;
          uf_initiatePfBody["method"] = encryptionMethod;
        }
            uf_initiatePf = await AxiosService.post("/UF/InitiatePF",uf_initiatePfBody,
            {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              }
            })
              if(uf_initiatePf?.data?.error == true){
                toast(uf_initiatePf?.data?.errorDetails?.message, 'danger')
                return
              }
      
      } else {
        throw 'Please check PF'
      }
      //eventEmitter
      te_eventEmitterBody = {
        ...uf_initiatePf.data.nodeProperty,
        data:{"trs_event_process_status":uf_getPFDetails.status},
        upId : leap_transaction_list678d4?.upId? [leap_transaction_list678d4?.upId ] : lockedData.processIds,
        event : uf_initiatePf.data.eventProperty?.source?.status,
        sourceId : uf_initiatePf.data.eventProperty?.sourceId,
        controlName: "action_btn"
      }

    // saveHandler
    let te_save:any;
    let te_saveBody:te_eventEmitterDto ={
      ...uf_initiatePf?.data?.nodeProperty
    }
    let eventData:any = {trs_event_process_status:uf_initiatePf?.data?.eventProperty?.source?.status,
      created_by:createdBy,
      modified_by:createdBy
    }

    let reworkedObject:any = nullFilter(lockedData?.data);
    let reworkKeys:any[]=[];
      if(typeof reworkedObject === 'object' && reworkedObject !== null) {
      Object.keys(reworkedObject).map((item: any) => {
        if (
          typeof leap_transaction_list678d4[item] === 'object' && 
          Array.isArray(leap_transaction_list678d4[item]) && 
          leap_transaction_list678d4[item].length > 0 && 
          typeof leap_transaction_list678d4[item][0] !== "string"
        ) {
          const hasUrlProperty = leap_transaction_list678d4[item][0]?.url !== undefined;
          const hasFileProperty = leap_transaction_list678d4[item][0]?.file !== undefined;
          const hasSelectedFlag = Object.keys(leap_transaction_list678d4[item][0]).includes('_isSelected_');
          
          if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
            reworkKeys.push(item);
          }
        }
      }); 
    } else if (Array.isArray(reworkedObject)) {
      Object.keys(leap_transaction_list678d4).map((item: any) => {
        if (
          typeof leap_transaction_list678d4[item] === 'object' && 
          Array.isArray(leap_transaction_list678d4[item]) && 
          leap_transaction_list678d4[item].length > 0 && 
          typeof leap_transaction_list678d4[item][0] !== "string"
        ) {
          const hasUrlProperty = leap_transaction_list678d4[item][0]?.url !== undefined;
          const hasFileProperty = leap_transaction_list678d4[item][0]?.file !== undefined;
          const hasSelectedFlag = Object.keys(leap_transaction_list678d4[item][0]).includes('_isSelected_');
          
          if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
            reworkKeys.push(item);
          }
        }
      });
    }
      if(reworkKeys.length)
      {
        for(let i=0;i<reworkKeys.length;i++){
          let fileBody:any = leap_transaction_list678d4[reworkKeys[i]].map((item:any) => item?.file)
          const formData = new FormData();
          fileBody.forEach((file:File) => {
            formData.append("file", file);
          });
          formData.append('context', reworkKeys[i]);
          formData.append("enableEncryption", fileBody[0]?.enableEncryption);
          formData.append("returnType", fileBody[0]?.returnType || 'string');
          if (encryptionFlagCont) {
            formData.append("dpdKey" ,encryptionDpd);
            formData.append("method" ,encryptionMethod);
          }
          if (fileBody[0]?.DbType == 'mongodb') {
          const res : any = await AxiosService.post("/UF/upload", formData,
            {
              headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`,
              }
            });
            reworkedObject[reworkKeys[i]] = res.data.fileId;
          } else if (fileBody[0]?.DbType == 'dfs') {
            const basePath : string = getPublicEnv('NEXT_PUBLIC_DFS_PATH') || "dfs-uploads";
            const bucketFolderame : string = getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME') || 'uploadfile';
            formData.append('bucketFolderame', bucketFolderame.toLowerCase());
            formData.append('folderPath', basePath);

            const res : any = await AxiosService.post(
              `${getPublicEnv('NEXT_PUBLIC_API_BASE_URL')}/UF/uploadimg`,
              formData,
              {
                headers: {
                  'Content-Type': 'multipart/form-data',
                  Authorization: `Bearer ${token}`,
                }
              }
            );
            reworkedObject[reworkKeys[i]] = res.data.imageUrl;
          }
        }
      }
      ///////  for pivottable data preparation
      Object.keys(reworkedObject).map((item:any)=>{
        if(typeof leap_transaction_list678d4[item]=='object')
        {
          if( leap_transaction_list678d4[item].length>0 &&Object.keys(leap_transaction_list678d4[item][0]).includes('_isSelected_'))
          {
            reworkedObject[item]=reworkedObject[item].filter((data:any)=>data?._isSelected_== true)
            for(let i=0;i<reworkedObject[item].length;i++)
            {
              reworkedObject[item][i] = nullFilter(reworkedObject[item][i])
              delete reworkedObject[item][i]._isSelected_
            }

          }
           
        }
      })

      if ("childTables" in leap_transaction_list678d4) {
        te_saveBody.childTables = leap_transaction_list678d4.childTables
      }  

      if (uf_getPFDetails.key != undefined) {
        let formData:any={};
        let ifoResponse:any[]=[];
        if(Array.isArray(mainData))
        {
          formData=lockedData?.data || leap_transaction_list678d4 || {};
          for( const dataList of formData )
          {
            
            const uf_ifoBody:uf_ifoDto={
              formData:dataList,
              key:uf_getPFDetails.key,
              groupId:"decc493cb89b41f88b4535bfb40678d4",
              controlId:"1ea8c29f7f214e5d8385dbd7b2717b7e"
            };
            if (encryptionFlagCont) {
            uf_ifoBody["dpdKey"] = encryptionDpd;
            uf_ifoBody["method"] = encryptionMethod;
          } 
            uf_ifo = await AxiosService.post(
            "/UF/ifo",
              uf_ifoBody,
              {
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`
                }
              }
            )
            
            if(uf_ifo?.data?.error == true){
              toast(uf_ifo?.data?.errorDetails?.message, 'danger');
              return
            }
            //eventEmitter
            ifoResponse?.push({...uf_ifo?.data,...te_eventEmitterBody?.data});
          }
          //eventEmitter
          te_eventEmitterBody.data= ifoResponse;
        } 
        else{
          formData=mainData
          const uf_ifoBody:uf_ifoDto={
            formData:{...formData, ...nullFilter(oald_groupa89e9), ...nullFilter(oald_card_groupbf18c), ...nullFilter(dynamicactions942d2), ...nullFilter(main_groupa2429)},
            key:uf_getPFDetails.key,
            groupId:"decc493cb89b41f88b4535bfb40678d4",
            controlId:"1ea8c29f7f214e5d8385dbd7b2717b7e"
          };
          if (encryptionFlagCont) {
            uf_ifoBody["dpdKey"] = encryptionDpd;
            uf_ifoBody["method"] = encryptionMethod;
          } 
          uf_ifo = await AxiosService.post(
          "/UF/ifo",
            uf_ifoBody,
            {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              }
            }
          )
          
          if(uf_ifo?.data?.error == true){
            toast(uf_ifo?.data?.errorDetails?.message, 'danger');
            return
          }
            //eventEmitter
            te_eventEmitterBody.data= [{...uf_ifo?.data,...te_eventEmitterBody?.data}];
        }
      }
    //eventEmitter
    if (leap_transaction_list678d4Props.ssKey !== '' && leap_transaction_list678d4Props.ssKey !== undefined) {
    te_eventEmitterBody["ssKey"] = leap_transaction_list678d4Props.ssKey;          
    }
    if(mainData?.upId){
      te_eventEmitterBody['upId']= [mainData.upId];
    }
    if(leap_transaction_list678d4?.upId){
      te_eventEmitterBody['upId']= [leap_transaction_list678d4?.upId];
    }
    if(leap_transaction_list678d4?.upid){
      te_eventEmitterBody['upId']= [leap_transaction_list678d4?.upid];
    }
    te_eventEmitterBody["lock"] = actionLockData;
    if (encryptionFlagCont) {
      te_eventEmitterBody["dpdKey"] = encryptionDpd;
      te_eventEmitterBody["method"] = encryptionMethod;
    } 
    const te_eventEmitter=await AxiosService.post("/te/eventEmitter",te_eventEmitterBody,
      { headers: {Authorization: `Bearer ${token}`}})
    if(te_eventEmitter?.data?.error == true){
      toast(te_eventEmitter?.data?.errorDetails?.message, 'danger')
      throw te_eventEmitter?.data?.errorDetails?.message
    }
    lockedKeysLength = lockedData?.primaryKeys?.length;
    ///////////////////////

    // showArtifactAsModal
    let filterProps0:any =  [];
    let filterData0 = await getFilterProps(filterProps0,mainData);
    setviewaccountdetails_v1Props([...filterData0 ]);
  setAssetDataReady(false);          
    setShowProfileAsModalOpen3(true);
    // copyFormData
    // For a specific controller
    setdynamic_groupc1319((prev: any) => ({ ...prev, action_type:te_eventEmitter?.data.data[0].p_result[0].action_type }));
    // copyFormData
    // For a specific controller
    setdynamic_groupc1319((prev: any) => ({ ...prev, action_code:te_eventEmitter?.data.data[0].p_result[0].action_code }));
    // copyFormData
    // For a specific controller
    setdynamic_groupc1319((prev: any) => ({ ...prev, comments:te_eventEmitter?.data.data[0].p_result[0].comment }));
    //triggerExternalButtonClick
    setbatch_id_btnb4d70((prev:any) => ({...prev, trigger: !prev?.trigger}));
    }catch(err:any){
      savedData.current = {};
      if( typeof err =='string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.message, 'danger');


      return
    }finally{
      setIsProcessing(false);
    }
  }
  const handleClick=async()=>{
    try{  
      if (onSelectLock && rowIndex !== undefined) {
        try {
          await onSelectLock([mainData[lockedData?.primaryColumn]]);
        } catch {
          return;
        }
      }

      setIsProcessing(true);
      await delay(1000);
        //onClick

    //eventEmitter
    await handleSave7b7e_1_1_1();
    //bindTran
    // For group or table
    setview_account_details_maingroupee853(mainData||{})
    setview_account_details_maingroupee853Props({...view_account_details_maingroupee853Props,presetValues:{...(mainData||{})}})
    //bindTran
    // For group or table
    let bindData13 = filterByKeys(mainData,account_batch_identification_groupab61dProps?.controls);
    setaccount_batch_identification_groupab61d(bindData13||{})
    setaccount_batch_identification_groupab61dProps({...account_batch_identification_groupab61dProps,presetValues:{...(mainData||{})}})
    //bindTran
    // For group or table
    let bindData17 = filterByKeys(mainData,timeline_compliance_dates_group8109bProps?.controls);
    settimeline_compliance_dates_group8109b(bindData17||{})
    settimeline_compliance_dates_group8109bProps({...timeline_compliance_dates_group8109bProps,presetValues:{...(mainData||{})}})
    //bindTran
    // For group or table
    let bindData19 = filterByKeys(mainData,financial_ledger_balances_group3ab6eProps?.controls);
    setfinancial_ledger_balances_group3ab6e(bindData19||{})
    setfinancial_ledger_balances_group3ab6eProps({...financial_ledger_balances_group3ab6eProps,presetValues:{...(mainData||{})}})
    //bindTran
    // For group or table
    let bindData21 = filterByKeys(mainData,legal_jurisdiction_venue_group9cf8aProps?.controls);
    setlegal_jurisdiction_venue_group9cf8a(bindData21||{})
    setlegal_jurisdiction_venue_group9cf8aProps({...legal_jurisdiction_venue_group9cf8aProps,presetValues:{...(mainData||{})}})
    // copyFormData
    // For group
    setdynamicactionsf109a((pre:any)=>({...pre,...mainData}));
    setdynamicactionsf109aProps({...dynamicactionsf109aProps,presetValues:mainData});
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
      setLoading(false);
    }finally{
    }
  }
  const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
    async function handleConfirmOnClick(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    } 


    async function handleConfirmOnCancel(){
      try{
        //confirmMsg
      }catch(err){
        toast(err, 'danger');
      }
    }

 if (action_btn17b7e?.isHidden) {
    return <></>
  }

  return (
    <div 
     onMouseDown={(e:any) => 
      getRouteScreenDetails('CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1','dashboard','needstopPropagate')=='not in assembler'?e.stopPropagation():null
    }
    >
       
      <Modal 
        open={showProfileAsModalOpen3} 
        onClose={() => {
          setShowProfileAsModalOpen3(false);
          setValidate({})
          setValidateRefetch({ value: false, init: 0 })
        }}
        title="Account Details"
        variant="subheader-3"
        ready={assetDataReady}
        showOverlay = {true}
        position = {"right"}
        modalName = "viewaccountdetails"
        className='w-[80%] h-[] bg-gray-50 overflow-auto'
      >
        <PageViewaccountdetailspage3  onReady={handleAssetPageReady}/>
      </Modal>
        {showFlag && <Button 
          ref={buttonRef}
          className="!py-1 !bg-[#0d3a61]"
          onClick={handleClick}
          view='action'
          disabled= {action_btn17b7e?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
        >
          {keyset("Verify Document")}
        </Button>}
      </div>
    
  )
}

export default Buttonaction_btn

