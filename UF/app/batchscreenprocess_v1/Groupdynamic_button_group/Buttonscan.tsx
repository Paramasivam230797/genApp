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
 

const Buttonscan = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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
  const {scan5d893, setscan5d893}= useContext(TotalContext) as TotalContextProps;
  const {save34941, setsave34941}= useContext(TotalContext) as TotalContextProps;
  const {back7821f, setback7821f}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5d, setcheque_infof6f5d}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5dProps, setcheque_infof6f5dProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps;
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
  const dynamic_button_group6b08bRef = useRef(dynamic_button_group6b08b);
  useEffect(() => {
   dynamic_button_group6b08bRef.current = dynamic_button_group6b08b;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [dynamic_button_group6b08b]);
  
  //group props in ref to access latest props value
  const dynamic_button_group6b08bPropsRef = useRef(dynamic_button_group6b08bProps);
  useEffect(() => {
    dynamic_button_group6b08bPropsRef.current = dynamic_button_group6b08bProps;
  }, [dynamic_button_group6b08bProps]);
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
        codeStates['scan'] = scan5d893,
        codeStates['setscan'] = setscan5d893,
        codeStates['save'] = save34941,
        codeStates['setsave'] = setsave34941,
        codeStates['back'] = back7821f,
        codeStates['setback'] = setback7821f,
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
      data = {...dynamic_button_group6b08bRef.current,...data};
      let parentRowSpan = 10;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "1a0d3f2cc5714550a425f82c3196b08b",
        "10b0e03649644f89afda1aeb9da5d893"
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
    }else if(dynamic_button_group6b08bProps?.isHaveRule==true){
      if("scan" in dynamic_button_group6b08bProps?.dynamicActionRule){
        setShowFlag(true)
        setStyleSate({...getGridPositionFromOrder(dynamic_button_group6b08bProps?.dynamicActionRule?.scan,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
      }
      else
      {
        setShowFlag(false);
        setStyleSate({ pointerEvents: 'auto'});   
      }
    }
    else {
      if("scan" in batchscreenprocess_v1?.dynamic_button_group && batchscreenprocess_v1?.dynamic_button_group["scan"]?.itsHaveArtifact== true)
      {
        setShowFlag(batchscreenprocess_v1?.dynamic_button_group["scan"]?.show||false)
        
        setStyleSate({...getGridPositionFromOrder(batchscreenprocess_v1?.dynamic_button_group?.scan?.order,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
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
      if (id === "scan5d893") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "10b0e03649644f89afda1aeb9da5d893") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "scan5d893");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!scan5d893?.trigger) return;
      if(scan5d893?.trigger){
      setscan5d893((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[scan5d893?.trigger])

  useEffect(()=>{
    if(scan5d893?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[scan5d893?.refresh])
  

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
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setdynamic_button_group6b08b((prev: any) => ({ ...prev, scan: true }));
        //onClick

    // getFormData
    //riseListen
    // for group
    const mergedGetFormData2 = {...dynamic_button_group6b08bRef.current, ...transaction_tab_group0425e};
    setdynamic_button_group6b08b(mergedGetFormData2);
    dynamic_button_group6b08bRef.current = mergedGetFormData2;

    const mergedGetFormDataProps2 = {...dynamic_button_group6b08bPropsRef.current, ...transaction_tab_group0425eProps};
    setdynamic_button_group6b08bProps(mergedGetFormDataProps2);
    dynamic_button_group6b08bPropsRef.current = mergedGetFormDataProps2;
    // scanHandler

    // CHEQUE SCAN
        let rangerScanInput4:any = {
  "FILE_PATH": "C:/dpsstoragePath/ScannedItems/",
  "SCAN_TYPE": "CONNECT_RANGER",
  "SCANNER_TYPE": "CHEQUE_SCANNER",
  "MICRPARSER": "KE",
  "IMG_SPEC": {
    "1": [
      {
        "image_type": "TIFF",
        "image_side": "F",
        "req_for_gwy": "Y",
        "image_size": "80"
      }
    ],
    "2": [
      {
        "image_type": "TIFF",
        "image_side": "B",
        "req_for_gwy": "N",
        "image_size": "50"
      }
    ],
    "3": [
      {
        "image_type": "JPEG",
        "image_side": "F",
        "req_for_gwy": "Y",
        "image_size": "175"
      }
    ],
    "4": [
      {
        "image_type": "JPEG",
        "image_side": "B",
        "req_for_gwy": "Y",
        "image_size": "70"
      }
    ],
    "5": [
      {
        "image_type": "",
        "image_side": "",
        "req_for_gwy": "",
        "image_size": ""
      }
    ]
  },
  "APP_USER_ROLES": null,
  "LAST_DOCUMENT_NAME": "",
  "TOTAL_TRAN_COUNT": "0",
  "APP_ID": "4",
  "TENANT_ID": "keeqb"
};
        let scanData4:any = await Rangerscan(rangerScanInput4);
        let imgData4:{_uuid: string; urlData: string; documentName: string;imagetypeid: string; filesize: string; scantype: string;}[] = [];

        if(scanData4){
          for(let i=0;i<scanData4.length;i++){
            let urlData= commonSepareteDataFromTheObject("CDNImageUrl",scanData4[i])||"";
            let documentName= commonSepareteDataFromTheObject("DOCUMENTNAME",scanData4[i])||"";
            let imagetypeid= commonSepareteDataFromTheObject("imagetypeid",scanData4[i])||"";
            let filesize= commonSepareteDataFromTheObject("filesize",scanData4[i])||"";
            let scantype= commonSepareteDataFromTheObject("scantype",scanData4[i])||"";
            if(urlData)
            {
              imgData4.push({ ...scanData4[i]||{},_uuid: uuidv4(), urlData, documentName, imagetypeid, filesize, scantype });
            }
          }
        if(imgData4.length==0)
        {
          toast("Couldn't upload file. Please try again." ,  'danger');      
          return
        }
        const dfdName4:string = UOmapperData['a1b11703be8c438db6d853dde5683cd1']['source'];
        const pendingQueue4:any[] = [...(check_scan_group32fc0Props?.scanQueue||[]), ...imgData4];
        const viewerBusy4:boolean = (check_scan_group32fc0?.[dfdName4]||[]).length > 0;
        const scanIndex4:number = viewerBusy4 ? clampTransactionIndex(pendingQueue4, check_scan_group32fc0Props?.scanIndex ?? 0) : 0;
        setcheck_scan_group32fc0Props((pre:any)=>({...pre, scanQueue: pendingQueue4, scanIndex4, scanType: 'CHEQUE'}));
        if(!viewerBusy4){
          let resultData:any = getTransactionAt(pendingQueue4, scanIndex4)
          for (let i = 0; i < resultData?.length; i++) {
            let temp:any = [];
            scanData4.map((item:any) => {
              if (resultData[i]?.documentName == item?.DOCUMENTNAME) {
                temp.push(item);
              }
            });
            resultData[i] = {
              ...resultData[i],
              __allDoc: temp,
            };
          }
          setcheck_scan_group32fc0((pre:any)=>({...pre, [dfdName4]: resultData}));
        }
        toast('Scanning started with: ' , 'success');      
        }
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setdynamic_button_group6b08b((prev: any) => ({ ...prev, scan: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setdynamic_button_group6b08b((prev: any) => ({ ...prev, scan: false }));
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
        //for group element
        ...transaction_tab_group0425e,

      };
      handleMapper(forGetFormDataPointedData);

  }, [batchscreenprocess_v1?.dynamic_button_group?.scan,dynamic_button_group6b08bProps?.dynamicActionRule?.scan,transaction_tab_group0425e])

  if (scan5d893?.isHidden) {
    return <></>
  }

  return (
    <div
      style={styleSate}
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-[#2563EB]"
          onClick={handleClick}
          view='action'
          disabled= {scan5d893?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
          icon="MdDocumentScanner"
          iconDisplay='Start with Icon'
        >
          {keyset("Scan")}
        </Button>}
      </div>
    
  )
}

export default Buttonscan

