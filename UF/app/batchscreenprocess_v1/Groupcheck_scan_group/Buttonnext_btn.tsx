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
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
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
import { Rangerscan, Scan } from '@/app/utils/scanService';
import ExportOptionsModal from '../../utils/ExportOptionsModal';
import { exportJsonToExcel } from '@/app/utils/jsonToExcel';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import { v4 as uuidv4 } from 'uuid';
import { clampTransactionIndex, getTransactionAt, getTransactionNames, removeTransaction } from '@/app/utils/scanQueue';
import { getPublicEnv } from "@/app/components/public-env";
import getErrorMessage from '@/app/utils/errorMessage';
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
 

const Buttonnext_btn = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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

  let code:string = "";
  const prevRefreshRef = useRef(false);
  const [ruleData,setRulseData]=useState<any>([])
  const allState:any= useContext(TotalContext) as TotalContextProps;
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [paginationData, setPaginationData] = React.useState({
    page: 0,
    pageSize: 0,
    total: 0,
  })
  const savedData=useRef<Record<string, any>>({})
  const validateRef = useRef<any>(null);
  const keyset:any=i18n.keyset("language");
  const confirmMsgFlag: boolean = false; 
  const toast : Function=useInfoMsg();
  let dfKey: string | any;
  const [showFlag, setShowFlag] = React.useState<boolean>(true);
  const [styleSate, setStyleSate] = useState<any>({})
  const lockMode:any = lockedData.lockMode;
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
    const [hiddenModalForTrigger, setHiddenModalForTrigger] = React.useState<boolean>(false);  
  ////showComponentAsPopup || showArtifactAsModal
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
    
 /////////////
   //another screen

  const {groupb130a, setgroupb130a}= useContext(TotalContext) as TotalContextProps;
  const {groupb130aProps, setgroupb130aProps}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8, setheader_group6dfa8}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8Props, setheader_group6dfa8Props}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425e, settransaction_tab_group0425e}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425eProps, settransaction_tab_group0425eProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08b, setdynamic_button_group6b08b}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08bProps, setdynamic_button_group6b08bProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5d, setcheque_infof6f5d}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5dProps, setcheque_infof6f5dProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps;
  const {pre_btnb6bbc, setpre_btnb6bbc}= useContext(TotalContext) as TotalContextProps;
  const {next_btn97503, setnext_btn97503}= useContext(TotalContext) as TotalContextProps;
  const {documentviewer83cd1, setdocumentviewer83cd1}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5be, setdetails_groupbe5be}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5beProps, setdetails_groupbe5beProps}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709, setcheque_info_groupf9709}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709Props, setcheque_info_groupf9709Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3Props, setcheque_info_tab_groupe95c3Props}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581d, setfailuers_tab_headerc581d}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581dProps, setfailuers_tab_headerc581dProps}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197, setfailuers_tableeb197}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197Props, setfailuers_tableeb197Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677, setvaildation_list64677}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677Props, setvaildation_list64677Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149, setvaildation_table6a149}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149Props, setvaildation_table6a149Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2, setcomment_ist501b2}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2Props, setcomment_ist501b2Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febb, setcomment_table9febb}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febbProps, setcomment_table9febbProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144, settran_info0d144}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144Props, settran_info0d144Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208b, settran_info_group8208b}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208bProps, settran_info_group8208bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4, settran_info_tablefb8c4}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4Props, settran_info_tablefb8c4Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86d, setrejected_info2a86d}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86dProps, setrejected_info2a86dProps}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645, setreject_info31645}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645Props, setreject_info31645Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34, setrejected_info_listbfa34}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34Props, setrejected_info_listbfa34Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const check_scan_group32fc0Ref = useRef(check_scan_group32fc0);
  useEffect(() => {
   check_scan_group32fc0Ref.current = check_scan_group32fc0;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [check_scan_group32fc0]);
  
  //group props in ref to access latest props value
  const check_scan_group32fc0PropsRef = useRef(check_scan_group32fc0Props);
  useEffect(() => {
    check_scan_group32fc0PropsRef.current = check_scan_group32fc0Props;
  }, [check_scan_group32fc0Props]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['group'] = groupb130a,
        codeStates['setgroup'] = setgroupb130a,
        codeStates['groupb130a'] = groupb130aProps,
        codeStates['setgroupb130a'] = setgroupb130aProps,
        codeStates['header_group'] = header_group6dfa8,
        codeStates['setheader_group'] = setheader_group6dfa8,
        codeStates['header_group6dfa8'] = header_group6dfa8Props,
        codeStates['setheader_group6dfa8'] = setheader_group6dfa8Props,
        codeStates['transaction_tab_group'] = transaction_tab_group0425e,
        codeStates['settransaction_tab_group'] = settransaction_tab_group0425e,
        codeStates['transaction_tab_group0425e'] = transaction_tab_group0425eProps,
        codeStates['settransaction_tab_group0425e'] = settransaction_tab_group0425eProps,
        codeStates['dynamic_button_group'] = dynamic_button_group6b08b,
        codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b,
        codeStates['dynamic_button_group6b08b'] = dynamic_button_group6b08bProps,
        codeStates['setdynamic_button_group6b08b'] = setdynamic_button_group6b08bProps,
        codeStates['cheque_info'] = cheque_infof6f5d,
        codeStates['setcheque_info'] = setcheque_infof6f5d,
        codeStates['cheque_infof6f5d'] = cheque_infof6f5dProps,
        codeStates['setcheque_infof6f5d'] = setcheque_infof6f5dProps,
        codeStates['cheque_info_grp'] = cheque_info_grp7d02f,
        codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f,
        codeStates['cheque_info_grp7d02f'] = cheque_info_grp7d02fProps,
        codeStates['setcheque_info_grp7d02f'] = setcheque_info_grp7d02fProps,
        codeStates['check_scan_group'] = check_scan_group32fc0,
        codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0,
        codeStates['check_scan_group32fc0'] = check_scan_group32fc0Props,
        codeStates['setcheck_scan_group32fc0'] = setcheck_scan_group32fc0Props,
        codeStates['pre_btn'] = pre_btnb6bbc,
        codeStates['setpre_btn'] = setpre_btnb6bbc,
        codeStates['next_btn'] = next_btn97503,
        codeStates['setnext_btn'] = setnext_btn97503,
        codeStates['documentviewer'] = documentviewer83cd1,
        codeStates['setdocumentviewer'] = setdocumentviewer83cd1,
        codeStates['details_group'] = details_groupbe5be,
        codeStates['setdetails_group'] = setdetails_groupbe5be,
        codeStates['details_groupbe5be'] = details_groupbe5beProps,
        codeStates['setdetails_groupbe5be'] = setdetails_groupbe5beProps,
        codeStates['details_info'] = details_info325a6,
        codeStates['setdetails_info'] = setdetails_info325a6,
        codeStates['details_info325a6'] = details_info325a6Props,
        codeStates['setdetails_info325a6'] = setdetails_info325a6Props,
        codeStates['cheque_info_group'] = cheque_info_groupf9709,
        codeStates['setcheque_info_group'] = setcheque_info_groupf9709,
        codeStates['cheque_info_groupf9709'] = cheque_info_groupf9709Props,
        codeStates['setcheque_info_groupf9709'] = setcheque_info_groupf9709Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupe95c3,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupe95c3,
        codeStates['cheque_info_tab_groupe95c3'] = cheque_info_tab_groupe95c3Props,
        codeStates['setcheque_info_tab_groupe95c3'] = setcheque_info_tab_groupe95c3Props,
        codeStates['failuers_tab_header'] = failuers_tab_headerc581d,
        codeStates['setfailuers_tab_header'] = setfailuers_tab_headerc581d,
        codeStates['failuers_tab_headerc581d'] = failuers_tab_headerc581dProps,
        codeStates['setfailuers_tab_headerc581d'] = setfailuers_tab_headerc581dProps,
        codeStates['failuers_table'] = failuers_tableeb197,
        codeStates['setfailuers_table'] = setfailuers_tableeb197,
        codeStates['failuers_tableeb197'] = failuers_tableeb197Props,
        codeStates['setfailuers_tableeb197'] = setfailuers_tableeb197Props,
        codeStates['vaildation_list'] = vaildation_list64677,
        codeStates['setvaildation_list'] = setvaildation_list64677,
        codeStates['vaildation_list64677'] = vaildation_list64677Props,
        codeStates['setvaildation_list64677'] = setvaildation_list64677Props,
        codeStates['vaildation_table'] = vaildation_table6a149,
        codeStates['setvaildation_table'] = setvaildation_table6a149,
        codeStates['vaildation_table6a149'] = vaildation_table6a149Props,
        codeStates['setvaildation_table6a149'] = setvaildation_table6a149Props,
        codeStates['comment_ist'] = comment_ist501b2,
        codeStates['setcomment_ist'] = setcomment_ist501b2,
        codeStates['comment_ist501b2'] = comment_ist501b2Props,
        codeStates['setcomment_ist501b2'] = setcomment_ist501b2Props,
        codeStates['comment_table'] = comment_table9febb,
        codeStates['setcomment_table'] = setcomment_table9febb,
        codeStates['comment_table9febb'] = comment_table9febbProps,
        codeStates['setcomment_table9febb'] = setcomment_table9febbProps,
        codeStates['tran_info'] = tran_info0d144,
        codeStates['settran_info'] = settran_info0d144,
        codeStates['tran_info0d144'] = tran_info0d144Props,
        codeStates['settran_info0d144'] = settran_info0d144Props,
        codeStates['tran_info_group'] = tran_info_group8208b,
        codeStates['settran_info_group'] = settran_info_group8208b,
        codeStates['tran_info_group8208b'] = tran_info_group8208bProps,
        codeStates['settran_info_group8208b'] = settran_info_group8208bProps,
        codeStates['tran_info_table'] = tran_info_tablefb8c4,
        codeStates['settran_info_table'] = settran_info_tablefb8c4,
        codeStates['tran_info_tablefb8c4'] = tran_info_tablefb8c4Props,
        codeStates['settran_info_tablefb8c4'] = settran_info_tablefb8c4Props,
        codeStates['rejected_info'] = rejected_info2a86d,
        codeStates['setrejected_info'] = setrejected_info2a86d,
        codeStates['rejected_info2a86d'] = rejected_info2a86dProps,
        codeStates['setrejected_info2a86d'] = setrejected_info2a86dProps,
        codeStates['reject_info'] = reject_info31645,
        codeStates['setreject_info'] = setreject_info31645,
        codeStates['reject_info31645'] = reject_info31645Props,
        codeStates['setreject_info31645'] = setreject_info31645Props,
        codeStates['rejected_info_list'] = rejected_info_listbfa34,
        codeStates['setrejected_info_list'] = setrejected_info_listbfa34,
        codeStates['rejected_info_listbfa34'] = rejected_info_listbfa34Props,
        codeStates['setrejected_info_listbfa34'] = setrejected_info_listbfa34Props,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {batchscreenprocess_v1, setbatchscreenprocess_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...check_scan_group32fc0Ref.current,...data};
      let parentRowSpan = 92;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "b13facca31be4976b543e8f657332fc0",
        "d0bd02c0915a459f9a58df610f597503"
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

    /////////
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = async (id:any) => {
      if (id === "next_btn97503") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "d0bd02c0915a459f9a58df610f597503") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "next_btn97503");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!next_btn97503?.trigger) return;
      if(next_btn97503?.trigger){
      setnext_btn97503((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[next_btn97503?.trigger])

  useEffect(()=>{
    if(next_btn97503?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[next_btn97503?.refresh])
  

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

  useEffect(() => {
    return () => {
      // Leaving the screen → wipe validation results and the Save counter
      setValidate((pre: any) => ({ ...pre, batchScreenProcess_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
  const handleClick=async(showModal: boolean = true)=>{
    setValidateRefetch((pre:any)=>({...pre,value:!pre.value,init:pre?.init+1}))
    await delay(1000); 
    let currentValidate: any = validateRef.current;
    await new Promise<void>((resolve) => {
      setValidate((prev: any) => {
        currentValidate = prev;
        return prev;
      });
      resolve();
    });

    // Check if any field is invalid using .some() with null safety
  const hasInvalidField = Object.values(currentValidate?.batchScreenProcess_v1 || {}).some(val => {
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

    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setcheck_scan_group32fc0((prev: any) => ({ ...prev, next_btn: true }));
        //onClick

      //getSelectedImage
      let row:any = structuredClone(check_scan_group32fc0?.[documentviewer83cd1.dfdName]||[])
      const selectedDocumentName = documentviewer83cd1?.data?.[0]?.documentName;
      const selectedDocumentDFDName = documentviewer83cd1?.dfdName;
      getSelectedImageData={  ...getSelectedImageData ,
      __currentImg:documentviewer83cd1?.dfdName && documentviewer83cd1?.data ?{
          _uuid:check_scan_group32fc0?.[documentviewer83cd1.dfdName][documentviewer83cd1?.currentIndex]?._uuid,
         [documentviewer83cd1.dfdName]: itsHaveSaveSessionData ? check_scan_group32fc0?.[documentviewer83cd1.dfdName][documentviewer83cd1?.currentIndex]||{}  : check_scan_group32fc0?.[documentviewer83cd1.dfdName][documentviewer83cd1?.currentIndex]?.urlData
      }:{},
      data:{ 
        ...getSelectedImageData?.data||{}, 
        [documentviewer83cd1.dfdName]: selectedDocumentName ? 
          (row||[]).filter((item:any)=>item?.documentName == selectedDocumentName).map((item:any) =>{delete item?.__allDoc; return item;})
          :documentviewer83cd1?.uploaderType=='string[]'?
            [documentviewer83cd1?.data?.at(0)?.urlData]
            :documentviewer83cd1?.data?.at(0)?.urlData,
            ["currentIndex"]: documentviewer83cd1?.currentIndex 
        },

      clearEvents:[...getSelectedImageData?.clearEvents||[],  ()=> setcheck_scan_group32fc0((prev: any) => ({ ...prev, [documentviewer83cd1.dfdName]:  selectedDocumentName ? (prev[documentviewer83cd1.dfdName]||[]).filter((item:any)=> item?.documentName != selectedDocumentName) : [...(prev[documentviewer83cd1.dfdName]?.slice(0, documentviewer83cd1?.currentIndex)||[]), ...(prev[documentviewer83cd1.dfdName]?.slice(documentviewer83cd1?.currentIndex + 1)||[])] }))]
    }
    //saveSessionData    const appendedData: any = {
      cheque_info_grp7d02f:cheque_info_grp7d02f,
      check_scan_group32fc0:check_scan_group32fc0,
        __imageData: selectedDocumentName
        ? {
            ...getSelectedImageData?.__currentImg,
            [selectedDocumentDFDName]: getSelectedImageData?.data?.[selectedDocumentDFDName]
          }
        : {...getSelectedImageData?.__currentImg}
    };
    if(batchscreenprocess_v1?.__currentIndex==batchscreenprocess_v1?.__editIndex)
      {
      let temp:any = batchscreenprocess_v1?.__data
      if(temp[batchscreenprocess_v1?.__editIndex] && "_uuid" in temp[batchscreenprocess_v1?.__editIndex])
      {
        temp[batchscreenprocess_v1?.__editIndex]={...temp[batchscreenprocess_v1?.__editIndex]||{},...appendedData}
      } 
      let sessiongroups:any = {      cheque_info_grp7d02f:cheque_info_grp7d02f,
      check_scan_group32fc0:check_scan_group32fc0,
}
      setbatchscreenprocess_v1((prev: any) => ({...prev,__data:temp,__sessionGroups:Object.keys(sessiongroups)||[]}))
      }else{

        return
        setbatchscreenprocess_v1((prev: any) =>  {
          let temp :any = prev;
          if('__data' in temp)
          {
            temp.__currentIndex=temp?.__data?.length
            temp?.__data.push(appendedData)
          }
          return temp
        });
      }   
      //nextSessionData
      if(batchscreenprocess_v1?.__data && batchscreenprocess_v1?.__data?.length > 0){
          let currentIndex :any = batchscreenprocess_v1?.__currentIndex+1
        setcheque_info_grp7d02f(batchscreenprocess_v1?.__data[currentIndex]?.cheque_info_grp7d02f||{})
        setcheck_scan_group32fc0(batchscreenprocess_v1?.__data[currentIndex]?.check_scan_group32fc0||{})
          setbatchscreenprocess_v1((pre:any)=>({...pre,__currentIndex:currentIndex,__editIndex:currentIndex}))

        }else{
          throw new Error("No updated data found");
        }
    //showNextDocument
        //////////
      const navDocumentName:any = documentviewer83cd1?.data?.at(0)?.documentName
      if(navDocumentName){
        // grouped records: one click steps to the next transaction and opens it at
        // its first image, instead of paging one image inside the current set
        const navQueue:any[] = check_scan_group32fc0Props?.scanQueue || []
        const nextTransaction:number = clampTransactionIndex(navQueue, (check_scan_group32fc0Props?.scanIndex ?? 0) + 1)
        setcheck_scan_group32fc0Props((pre:any)=>({...pre, scanIndex: nextTransaction}))
        let resultData:any = getTransactionAt(navQueue, nextTransaction)
        for (let i = 0; i < resultData?.length; i++) {
          let temp:any = [];
          navQueue.map((item:any) => {
            if (resultData[i]?.documentName == item?.DOCUMENTNAME) {
              temp.push(item);
            }
          });
          resultData[i] = {
            ...resultData[i],
            __allDoc: temp,
          };
        }
        setcheck_scan_group32fc0((pre:any)=>({...pre, [UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]: resultData}))
        setdocumentviewer83cd1((prev: any) => ({ ...prev, currentIndex: prev?.currentIndex+1 }))
      }else{

      setdocumentviewer83cd1((prev: any) => {
          const total: number = prev?.totalFiles || 0;
          const current: number = prev?.currentIndex || 0;
          const nextIndex: number = total > 0 ? Math.min(current + 1, total - 1) : current;
          return { ...prev, currentIndex: nextIndex };
        });
      }
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setcheck_scan_group32fc0((prev: any) => ({ ...prev, next_btn: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setcheck_scan_group32fc0((prev: any) => ({ ...prev, next_btn: false }));
    }
  }
   const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
   let itsHaveSaveSessionData:any= true
    async function handleConfirmOnClick(){
      try{
        //confirmMsg
      }catch(err){
        toast(getErrorMessage(err), 'danger');
      }
    } 


    async function handleConfirmOnCancel(){
      try{
        //confirmMsg
      }catch(err){
        toast(getErrorMessage(err), 'danger');
      }
    }
    useEffect(()=>{
      if(batchscreenprocess_v1?.__data?.length<=(batchscreenprocess_v1?.__currentIndex+1))
      {
        setnext_btn97503((pre:any)=>({...pre,isDisabled:true}))
      }else{
        setnext_btn97503((pre:any)=>({...pre,isDisabled:false}))
      }
    },[batchscreenprocess_v1?.__data?.length,batchscreenprocess_v1?.__index,batchscreenprocess_v1?.__currentIndex])
  const totalFiles: number = documentviewer83cd1?.totalFiles || 0;
  const currentIndex: number =  check_scan_group32fc0Props?.scanType=='CHEQUE' ?   check_scan_group32fc0Props?.scanIndex || 0:documentviewer83cd1?.currentIndex || 0;
  const isLastDocument: boolean = currentIndex >= totalFiles - 1; 
  const sessionMatchKey: any =
   documentviewer83cd1?.data?.at(0)?.documentName ||  documentviewer83cd1?.data?.at(0)?._uuid;
    useEffect(() => {
      const scanQueue: any[] = check_scan_group32fc0Props?.scanQueue || []
      const documentNames: string[] = getTransactionNames(scanQueue).filter((name: string) => !!name)
      const isTransactionMode: boolean = !!check_scan_group32fc0Props?.scanType || documentNames.length > 0
      if (isTransactionMode && documentNames.length) {
        // the dfd holds only the transaction on screen, so the full list of
        // cheques comes from the queue; entries already filled in survive by name
        const existing: any[] = batchscreenprocess_v1?.__data || []
        const arrayOfObjects: any = documentNames.map((documentName: string, index: number) => {
          const saved: any = existing.find((entry: any) => entry?.__documentName == documentName)
          const firstImage: any = getTransactionAt(scanQueue, index)?.[0]
          return { ...(saved || {}), _uuid: firstImage?._uuid, __documentName: documentName }
        })
        setbatchscreenprocess_v1((pre: any) => ({ ...pre, __data: arrayOfObjects }))
        return
      }
      if (
        documentviewer83cd1?.totalFiles == check_scan_group32fc0[UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]?.length
      ) {
        let arrayOfObjects: any = []
        if(batchscreenprocess_v1?.__data?.length)
        {
          arrayOfObjects=batchscreenprocess_v1?.__data
          check_scan_group32fc0[UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]?.map((item: any,index:number) => {
            if(index>(batchscreenprocess_v1?.__data?.length-1))
            {
              arrayOfObjects.push({ _uuid: item?._uuid })
            }
          })

        }else{
          check_scan_group32fc0[UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]?.map((item: any) => {
            arrayOfObjects.push({ _uuid: item?._uuid })
          })
        }
        setbatchscreenprocess_v1((pre: any) => ({ ...pre, __data: arrayOfObjects }))
      }
    }, [documentviewer83cd1?.totalFiles,check_scan_group32fc0Props?.scanQueue])
    useEffect(() => {
      const currentImage:any = documentviewer83cd1?.data?.at(0)
      const currentDocumentName:any = currentImage?.documentName
      if(documentviewer83cd1?.data?.length==0)
      {
        let tempkeys:any[] = batchscreenprocess_v1?.__sessionGroups
                tempkeys?.map((node:any)=>{
                    if(node in allState )
                    {
                      allState['set'+node]({})
                    }
                })
          return
      }
      if(batchscreenprocess_v1?.__data?.length){
        let data:any = batchscreenprocess_v1?.__data
        if (batchscreenprocess_v1?.__data?.length) {
          let data: any = batchscreenprocess_v1?.__data
          if (!currentDocumentName && check_scan_group32fc0[UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]?.length != data?.length) {
            const uuidsToRemove = check_scan_group32fc0[UOmapperData["a1b11703be8c438db6d853dde5683cd1"]['source']]?.map((item:any) => item._uuid);
            data = data.filter((item:any) => uuidsToRemove.includes(item._uuid));

            setbatchscreenprocess_v1((prev: any) => ({
              ...prev,
              __data:data,
              __editIndex: 0,
              __currentIndex: 0
            }))
            data?.map((item:any,index:any)=>{
              const isMatch:boolean = currentDocumentName
                  ? item?.__documentName==currentDocumentName
                  : item?._uuid==currentImage?._uuid
              if(isMatch)
                {
                  setbatchscreenprocess_v1((prev:any)=>({...prev,__editIndex:index,__currentIndex:index}))
                  let keys:any[] = Object.keys(item)
                  if(keys?.length==1)
                  {
                    let tempkeys:any[] = batchscreenprocess_v1?.__sessionGroups
                    tempkeys?.map((node:any)=>{
                        if(node in allState )
                        {
                          allState['set'+node]({})
                        }
                    })
                    return
                  }
                  keys?.map((node:any)=>{
                    if(typeof item[node] == 'object')
                    {
                      if(node in allState )
                      {
                        allState['set'+node](item[node])
                      }
                    }
                  })
                  
                }
                
            })
          } else {
            data?.map((item:any,index:any)=>{
              const isMatch:boolean = currentDocumentName
                  ? item?.__documentName==currentDocumentName
                  : item?._uuid==currentImage?._uuid
              if(isMatch)
                {
                  setbatchscreenprocess_v1((prev:any)=>({...prev,__editIndex:index,__currentIndex:index}))
                  let keys:any[] = Object.keys(item)
                  if(keys?.length==1)
                  {
                    let tempkeys:any[] = batchscreenprocess_v1?.__sessionGroups
                    tempkeys?.map((node:any)=>{
                        if(node in allState )
                        {
                          allState['set'+node]({})
                        }
                    })
                    return
                  }
                  keys?.map((node:any)=>{
                    if(typeof item[node] == 'object')
                    {
                      if(node in allState )
                      {
                        allState['set'+node]({...allState[node],...item[node]||{}})
                      }
                    }
                  })

                }
                
            })
          }
        }
      }
    }, [sessionMatchKey])

  if (next_btn97503?.isHidden) {
    return <></>
  }

  return (
    <div
      style={{gridColumn: `15 / 17`,gridRow: `1 / 8`, gap:``, height: `100%`, overflow: 'auto'}} 
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-[#2563EB]"
          onClick={handleClick}
          view='action'
          disabled= {next_btn97503?.isDisabled && isLastDocument ? true : false}
          pin='brick-brick'
          needTooltip={true}  
          tooltipProps={{title:"Next",placement:"top-start"}}
          contentAlign={"center"}
          icon="MdSkipNext"
          iconDisplay='Icon only'
        >
          {keyset("")}
        </Button>}
      </div>
    
  )
}

export default Buttonnext_btn

