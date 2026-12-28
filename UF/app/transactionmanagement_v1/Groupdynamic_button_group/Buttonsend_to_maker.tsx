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
import PageCommentscreenpage2 from '@/app/commentscreen_v1/commentscreen_v1page';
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
 

const Buttonsend_to_maker = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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

  let code:string = "setsend_to_maker((pre)=>({...pre,from:\"send_to_maker\"}))";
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
  const [showProfileAsModalOpen2, setShowProfileAsModalOpen2] = React.useState<boolean>(false);
  const [assetDataReady, setAssetDataReady] = React.useState<boolean>(false);
    
 /////////////
   //another screen

  const {group0a16c, setgroup0a16c}= useContext(TotalContext) as TotalContextProps;
  const {group0a16cProps, setgroup0a16cProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group55713, settransaction_tab_group55713}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group55713Props, settransaction_tab_group55713Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group023b8, setdynamic_button_group023b8}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group023b8Props, setdynamic_button_group023b8Props}= useContext(TotalContext) as TotalContextProps;
  const {approve0be00, setapprove0be00}= useContext(TotalContext) as TotalContextProps;
  const {rejecta5f53, setrejecta5f53}= useContext(TotalContext) as TotalContextProps;
  const {send_to_maker0e22f, setsend_to_maker0e22f}= useContext(TotalContext) as TotalContextProps;
  const {hold_brn4f9c1, sethold_brn4f9c1}= useContext(TotalContext) as TotalContextProps;
  const {cancel63f5d, setcancel63f5d}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof37da, setcheque_infof37da}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof37daProps, setcheque_infof37daProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grpaf3b6, setcheque_info_grpaf3b6}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grpaf3b6Props, setcheque_info_grpaf3b6Props}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupb3bc5, setcheck_scan_groupb3bc5}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupb3bc5Props, setcheck_scan_groupb3bc5Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group6a981, setcheque_info_group6a981}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group6a981Props, setcheque_info_group6a981Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupb732b, setcheque_info_tab_groupb732b}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupb732bProps, setcheque_info_tab_groupb732bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_tabdce41, settran_tabdce41}= useContext(TotalContext) as TotalContextProps;
  const {tran_tabdce41Props, settran_tabdce41Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_table1e1a3, settran_table1e1a3}= useContext(TotalContext) as TotalContextProps;
  const {tran_table1e1a3Props, settran_table1e1a3Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist49399, setcomment_ist49399}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist49399Props, setcomment_ist49399Props}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table15c4a, setvaildation_table15c4a}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table15c4aProps, setvaildation_table15c4aProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_infobe732, settran_infobe732}= useContext(TotalContext) as TotalContextProps;
  const {tran_infobe732Props, settran_infobe732Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_groupf89c3, settran_info_groupf89c3}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_groupf89c3Props, settran_info_groupf89c3Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablea99c0, settran_info_tablea99c0}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablea99c0Props, settran_info_tablea99c0Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_infode532, setrejected_infode532}= useContext(TotalContext) as TotalContextProps;
  const {rejected_infode532Props, setrejected_infode532Props}= useContext(TotalContext) as TotalContextProps;
  const {reject_infoefea4, setreject_infoefea4}= useContext(TotalContext) as TotalContextProps;
  const {reject_infoefea4Props, setreject_infoefea4Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list2143b, setrejected_info_list2143b}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list2143bProps, setrejected_info_list2143bProps}= useContext(TotalContext) as TotalContextProps;
  const {commentscreen_v1Props, setcommentscreen_v1Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const dynamic_button_group023b8Ref = useRef(dynamic_button_group023b8);
  useEffect(() => {
   dynamic_button_group023b8Ref.current = dynamic_button_group023b8;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [dynamic_button_group023b8]);
  
  //group props in ref to access latest props value
  const dynamic_button_group023b8PropsRef = useRef(dynamic_button_group023b8Props);
  useEffect(() => {
    dynamic_button_group023b8PropsRef.current = dynamic_button_group023b8Props;
  }, [dynamic_button_group023b8Props]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['group'] = group0a16c,
        codeStates['setgroup'] = setgroup0a16c,
        codeStates['group0a16c'] = group0a16cProps,
        codeStates['setgroup0a16c'] = setgroup0a16cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group55713,
        codeStates['settransaction_tab_group'] = settransaction_tab_group55713,
        codeStates['transaction_tab_group55713'] = transaction_tab_group55713Props,
        codeStates['settransaction_tab_group55713'] = settransaction_tab_group55713Props,
        codeStates['dynamic_button_group'] = dynamic_button_group023b8,
        codeStates['setdynamic_button_group'] = setdynamic_button_group023b8,
        codeStates['dynamic_button_group023b8'] = dynamic_button_group023b8Props,
        codeStates['setdynamic_button_group023b8'] = setdynamic_button_group023b8Props,
        codeStates['approve'] = approve0be00,
        codeStates['setapprove'] = setapprove0be00,
        codeStates['reject'] = rejecta5f53,
        codeStates['setreject'] = setrejecta5f53,
        codeStates['send_to_maker'] = send_to_maker0e22f,
        codeStates['setsend_to_maker'] = setsend_to_maker0e22f,
        codeStates['hold_brn'] = hold_brn4f9c1,
        codeStates['sethold_brn'] = sethold_brn4f9c1,
        codeStates['cancel'] = cancel63f5d,
        codeStates['setcancel'] = setcancel63f5d,
        codeStates['cheque_info'] = cheque_infof37da,
        codeStates['setcheque_info'] = setcheque_infof37da,
        codeStates['cheque_infof37da'] = cheque_infof37daProps,
        codeStates['setcheque_infof37da'] = setcheque_infof37daProps,
        codeStates['cheque_info_grp'] = cheque_info_grpaf3b6,
        codeStates['setcheque_info_grp'] = setcheque_info_grpaf3b6,
        codeStates['cheque_info_grpaf3b6'] = cheque_info_grpaf3b6Props,
        codeStates['setcheque_info_grpaf3b6'] = setcheque_info_grpaf3b6Props,
        codeStates['check_scan_group'] = check_scan_groupb3bc5,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupb3bc5,
        codeStates['check_scan_groupb3bc5'] = check_scan_groupb3bc5Props,
        codeStates['setcheck_scan_groupb3bc5'] = setcheck_scan_groupb3bc5Props,
        codeStates['cheque_info_group'] = cheque_info_group6a981,
        codeStates['setcheque_info_group'] = setcheque_info_group6a981,
        codeStates['cheque_info_group6a981'] = cheque_info_group6a981Props,
        codeStates['setcheque_info_group6a981'] = setcheque_info_group6a981Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupb732b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupb732b,
        codeStates['cheque_info_tab_groupb732b'] = cheque_info_tab_groupb732bProps,
        codeStates['setcheque_info_tab_groupb732b'] = setcheque_info_tab_groupb732bProps,
        codeStates['tran_tab'] = tran_tabdce41,
        codeStates['settran_tab'] = settran_tabdce41,
        codeStates['tran_tabdce41'] = tran_tabdce41Props,
        codeStates['settran_tabdce41'] = settran_tabdce41Props,
        codeStates['tran_table'] = tran_table1e1a3,
        codeStates['settran_table'] = settran_table1e1a3,
        codeStates['tran_table1e1a3'] = tran_table1e1a3Props,
        codeStates['settran_table1e1a3'] = settran_table1e1a3Props,
        codeStates['comment_ist'] = comment_ist49399,
        codeStates['setcomment_ist'] = setcomment_ist49399,
        codeStates['comment_ist49399'] = comment_ist49399Props,
        codeStates['setcomment_ist49399'] = setcomment_ist49399Props,
        codeStates['vaildation_table'] = vaildation_table15c4a,
        codeStates['setvaildation_table'] = setvaildation_table15c4a,
        codeStates['vaildation_table15c4a'] = vaildation_table15c4aProps,
        codeStates['setvaildation_table15c4a'] = setvaildation_table15c4aProps,
        codeStates['tran_info'] = tran_infobe732,
        codeStates['settran_info'] = settran_infobe732,
        codeStates['tran_infobe732'] = tran_infobe732Props,
        codeStates['settran_infobe732'] = settran_infobe732Props,
        codeStates['tran_info_group'] = tran_info_groupf89c3,
        codeStates['settran_info_group'] = settran_info_groupf89c3,
        codeStates['tran_info_groupf89c3'] = tran_info_groupf89c3Props,
        codeStates['settran_info_groupf89c3'] = settran_info_groupf89c3Props,
        codeStates['tran_info_table'] = tran_info_tablea99c0,
        codeStates['settran_info_table'] = settran_info_tablea99c0,
        codeStates['tran_info_tablea99c0'] = tran_info_tablea99c0Props,
        codeStates['settran_info_tablea99c0'] = settran_info_tablea99c0Props,
        codeStates['rejected_info'] = rejected_infode532,
        codeStates['setrejected_info'] = setrejected_infode532,
        codeStates['rejected_infode532'] = rejected_infode532Props,
        codeStates['setrejected_infode532'] = setrejected_infode532Props,
        codeStates['reject_info'] = reject_infoefea4,
        codeStates['setreject_info'] = setreject_infoefea4,
        codeStates['reject_infoefea4'] = reject_infoefea4Props,
        codeStates['setreject_infoefea4'] = setreject_infoefea4Props,
        codeStates['rejected_info_list'] = rejected_info_list2143b,
        codeStates['setrejected_info_list'] = setrejected_info_list2143b,
        codeStates['rejected_info_list2143b'] = rejected_info_list2143bProps,
        codeStates['setrejected_info_list2143b'] = setrejected_info_list2143bProps,
        codeStates['commentscreen_v1'] = commentscreen_v1Props,
        codeStates['setcommentscreen_v1'] = setcommentscreen_v1Props,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {transactionmanagement_v1, settransactionmanagement_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...dynamic_button_group023b8Ref.current,...data};
      let parentRowSpan = 11;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "bd4d91edab8b8bb85a6d73047eb023b8",
        "a5c121673d4840d897a8ceb21b30e22f"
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
    if(orchestrationData?.data?.rule?.nodes?.length > 0){
      setRulseData(orchestrationData?.data?.rule.nodes)
      let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj,session:decodedTokenObj,...data,...memoryVariables});
      // schemaFlag =schemaFlag.output;
      let order:number = Number(schemaFlag.order);

      // Update grid position based on order number
      
      if (order && typeof order === 'number') {
        const position : any = getGridPositionFromOrder(order,parentRowSpan);
        setGridPosition(position);
        setStyleSate({gridColumn: position.gridColumn, gridRow: position.gridRow, gap:`12px`, height: `100%`, overflow: 'auto', pointerEvents: schemaFlag.output ? 'auto' : 'none'})
      } else if( "start" in schemaFlag && "end" in schemaFlag)
      {
        const position : any = getGridPositionFromOrder(schemaFlag,parentRowSpan);
        setGridPosition(position);
        setStyleSate({gridColumn: position.gridColumn, gridRow: position.gridRow, gap:`12px`, height: `100%`, overflow: 'auto', pointerEvents: schemaFlag.output ? 'auto' : 'none'})
      }
      else{
        setStyleSate({ pointerEvents: 'auto'})
      } 

      if (schemaFlag.output !== "true") {
        setShowFlag(false);
      }else{
        setShowFlag(true)
      }
    }else if(dynamic_button_group023b8Props?.isHaveRule==true){
      if("send_to_maker" in dynamic_button_group023b8Props?.dynamicActionRule){
        setShowFlag(true)
        setStyleSate({...getGridPositionFromOrder(dynamic_button_group023b8Props?.dynamicActionRule?.send_to_maker,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
      }
      else
      {
        setShowFlag(false);
        setStyleSate({ pointerEvents: 'auto'});   
      }
    }
    else {
      if("send_to_maker" in transactionmanagement_v1?.dynamic_button_group && transactionmanagement_v1?.dynamic_button_group["send_to_maker"]?.itsHaveArtifact== true)
      {
        setShowFlag(transactionmanagement_v1?.dynamic_button_group["send_to_maker"]?.show||false)
        
        setStyleSate({...getGridPositionFromOrder(transactionmanagement_v1?.dynamic_button_group?.send_to_maker?.order,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
      }else{
        setShowFlag(false);
        setStyleSate({ pointerEvents: 'auto'});
      }
    }
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    handleMapper();
    const handler = async (id:any) => {
      if (id === "send_to_maker0e22f") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "a5c121673d4840d897a8ceb21b30e22f") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "send_to_maker0e22f");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!send_to_maker0e22f?.trigger) return;
      if(send_to_maker0e22f?.trigger){
      setsend_to_maker0e22f((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[send_to_maker0e22f?.trigger])

  useEffect(()=>{
    setShowProfileAsModalOpen2(false)
    if(send_to_maker0e22f?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[send_to_maker0e22f?.refresh])
  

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
      setValidate((pre: any) => ({ ...pre, transactionManagement_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
  const handleClick=async(showModal: boolean = true)=>{
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setdynamic_button_group023b8((prev: any) => ({ ...prev, send_to_maker: true }));
        //onClick

    // showArtifactAsModal
    let filterProps2:any =  [];
      let filterData2 = await getFilterProps(filterProps2,{...group0a16c,...transaction_tab_group55713,...cheque_infof37da,...cheque_info_grpaf3b6,...check_scan_groupb3bc5,...cheque_info_group6a981,...cheque_info_tab_groupb732b,...tran_tabdce41,...comment_ist49399,...tran_infobe732,...tran_info_groupf89c3,...rejected_infode532,...reject_infoefea4,...dynamic_button_group023b8});
    setcommentscreen_v1Props([...filterData2 ]);
    setAssetDataReady(false);
    setShowProfileAsModalOpen2(true);
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setdynamic_button_group023b8((prev: any) => ({ ...prev, send_to_maker: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setdynamic_button_group023b8((prev: any) => ({ ...prev, send_to_maker: false }));
    }
  }
   const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
   let itsHaveSaveSessionData:any= false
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

    useEffect(() => {
    let forGetFormDataPointedData = {
      };
      handleMapper(forGetFormDataPointedData);

  }, [transactionmanagement_v1?.dynamic_button_group?.send_to_maker,dynamic_button_group023b8Props?.dynamicActionRule?.send_to_maker,])

  if (send_to_maker0e22f?.isHidden) {
    return <></>
  }

  return (
    <div
      style={styleSate}
      >
        {showProfileAsModalOpen2 && hiddenModalForTrigger && (
          <div style={{ display: 'none' }}>
            <PageCommentscreenpage2 onReady={handleAssetPageReady}/>
          </div>
        )}
      <Modal 
        open={showProfileAsModalOpen2 && !hiddenModalForTrigger} 
        onClose={() => {
          setShowProfileAsModalOpen2(false);
          setHiddenModalForTrigger(false)
          setValidate({})
          setValidateRefetch({ value: false, init: 0 })
        }}
        title="Comments"
        variant="subheader-3"
        ready={assetDataReady}
        showOverlay = {true}
        position = {"center"}
        modalName = "commentscreen"
        className='w-[40%] h-[] bg-gray-50 overflow-auto'
      >
        {!hiddenModalForTrigger && <PageCommentscreenpage2  onReady={handleAssetPageReady}/>}
      </Modal>
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-gradient-to-r !from-[#651512] !to-[#B8322B] !text-white !rounded-md"
          onClick={handleClick}
          view='action'
          disabled= {send_to_maker0e22f?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
          icon="MdSend"
          iconDisplay='Start with Icon'
        >
          {keyset("Send To Maker")}
        </Button>}
      </div>
    
  )
}

export default Buttonsend_to_maker

