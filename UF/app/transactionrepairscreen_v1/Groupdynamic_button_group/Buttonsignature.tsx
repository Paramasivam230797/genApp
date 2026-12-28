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
 

const Buttonsignature = ({ lockedData, setLockedData, tableData, setTableData, primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}: { lockedData:any,setLockedData:any,tableData:any,setTableData:any,checkToAdd:any,setCheckToAdd:any,refetch:any,setRefetch:any,primaryTableData:any,setPrimaryTableData:any,encryptionFlagCompData:any,setIsProcessing:any,controlData:any}) => {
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

  const {group56f6c, setgroup56f6c}= useContext(TotalContext) as TotalContextProps;
  const {group56f6cProps, setgroup56f6cProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7, settransaction_tab_group281e7}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7Props, settransaction_tab_group281e7Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab, setdynamic_button_group08eab}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eabProps, setdynamic_button_group08eabProps}= useContext(TotalContext) as TotalContextProps;
  const {back15d50, setback15d50}= useContext(TotalContext) as TotalContextProps;
  const {save910d5, setsave910d5}= useContext(TotalContext) as TotalContextProps;
  const {signature6b574, setsignature6b574}= useContext(TotalContext) as TotalContextProps;
  const {digitalstamp95fc5, setdigitalstamp95fc5}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32be, setcheque_infoa32be}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32beProps, setcheque_infoa32beProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197eProps, setcheque_info_grp6197eProps}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764, setcheck_scan_groupfd764}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764Props, setcheck_scan_groupfd764Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049, setcheque_info_group81049}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049Props, setcheque_info_group81049Props}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8bProps, setcheque_info_tab_group0db8bProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3, settran_ist1bee3}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3Props, settran_ist1bee3Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382, settran_table31382}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382Props, settran_table31382Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406, setcomment_list0c406}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406Props, setcomment_list0c406Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dab, setcomment_table44dab}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dabProps, setcomment_table44dabProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586, setvalidation_list36586}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586Props, setvalidation_list36586Props}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518, setvalidation_tablea1518}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518Props, setvalidation_tablea1518Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60, settran_infoc1a60}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60Props, settran_infoc1a60Props}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842f, settran_info_group1842f}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842fProps, settran_info_group1842fProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5, settran_info_table1bad5}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5Props, settran_info_table1bad5Props}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34a, setcomment_info3a34a}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34aProps, setcomment_info3a34aProps}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20, setcmt_info_group83d20}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20Props, setcmt_info_group83d20Props}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1f, setcmt_info_table23e1f}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1fProps, setcmt_info_table23e1fProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2, setrejected_info005b2}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2Props, setrejected_info005b2Props}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772, setreject_info89772}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772Props, setreject_info89772Props}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06, setrejected_info_list54c06}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06Props, setrejected_info_list54c06Props}= useContext(TotalContext) as TotalContextProps;
  const {signature_screen8ed0c, setsignature_screen8ed0c}= useContext(TotalContext) as TotalContextProps;
  //////////////
  // DocumentUploader marks new files uploadPending = true; after upload it is set to false and the key kept in file.uploadedKey
  // so every button sharing the file reuses the key instead of uploading again.
  const getUploadedKey = (files: any[]) =>
    files.length && files.every((f: any) => f?.uploadPending === false && f?.uploadedKey !== undefined) ? files[0].uploadedKey : undefined;
  const markUploaded = (files: any[], key: any) => files.forEach((f: any) => { if (f) { f.uploadPending = false; f.uploadedKey = key; } });
  const pendingAutoSearch = useRef(false);
  const preloadDone = useRef(false);
  // keep update group state in ref to access latest state value
  const dynamic_button_group08eabRef = useRef(dynamic_button_group08eab);
  useEffect(() => {
   dynamic_button_group08eabRef.current = dynamic_button_group08eab;
    if (!pendingAutoSearch.current) return;
      pendingAutoSearch.current = false;
      handleClick(false);
  }, [dynamic_button_group08eab]);
  
  //group props in ref to access latest props value
  const dynamic_button_group08eabPropsRef = useRef(dynamic_button_group08eabProps);
  useEffect(() => {
    dynamic_button_group08eabPropsRef.current = dynamic_button_group08eabProps;
  }, [dynamic_button_group08eabProps]);
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  let customCode:any;
  const handleCustomCode=async () => {
    code = allCode ||""
    if (code != '') {
      let codeStates: Record<string, any> = {};
        codeStates['group'] = group56f6c,
        codeStates['setgroup'] = setgroup56f6c,
        codeStates['group56f6c'] = group56f6cProps,
        codeStates['setgroup56f6c'] = setgroup56f6cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group281e7,
        codeStates['settransaction_tab_group'] = settransaction_tab_group281e7,
        codeStates['transaction_tab_group281e7'] = transaction_tab_group281e7Props,
        codeStates['settransaction_tab_group281e7'] = settransaction_tab_group281e7Props,
        codeStates['dynamic_button_group'] = dynamic_button_group08eab,
        codeStates['setdynamic_button_group'] = setdynamic_button_group08eab,
        codeStates['dynamic_button_group08eab'] = dynamic_button_group08eabProps,
        codeStates['setdynamic_button_group08eab'] = setdynamic_button_group08eabProps,
        codeStates['back'] = back15d50,
        codeStates['setback'] = setback15d50,
        codeStates['save'] = save910d5,
        codeStates['setsave'] = setsave910d5,
        codeStates['signature'] = signature6b574,
        codeStates['setsignature'] = setsignature6b574,
        codeStates['digitalstamp'] = digitalstamp95fc5,
        codeStates['setdigitalstamp'] = setdigitalstamp95fc5,
        codeStates['cheque_info'] = cheque_infoa32be,
        codeStates['setcheque_info'] = setcheque_infoa32be,
        codeStates['cheque_infoa32be'] = cheque_infoa32beProps,
        codeStates['setcheque_infoa32be'] = setcheque_infoa32beProps,
        codeStates['cheque_info_grp'] = cheque_info_grp6197e,
        codeStates['setcheque_info_grp'] = setcheque_info_grp6197e,
        codeStates['cheque_info_grp6197e'] = cheque_info_grp6197eProps,
        codeStates['setcheque_info_grp6197e'] = setcheque_info_grp6197eProps,
        codeStates['check_scan_group'] = check_scan_groupfd764,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764,
        codeStates['check_scan_groupfd764'] = check_scan_groupfd764Props,
        codeStates['setcheck_scan_groupfd764'] = setcheck_scan_groupfd764Props,
        codeStates['cheque_info_group'] = cheque_info_group81049,
        codeStates['setcheque_info_group'] = setcheque_info_group81049,
        codeStates['cheque_info_group81049'] = cheque_info_group81049Props,
        codeStates['setcheque_info_group81049'] = setcheque_info_group81049Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_group0db8b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_group0db8b,
        codeStates['cheque_info_tab_group0db8b'] = cheque_info_tab_group0db8bProps,
        codeStates['setcheque_info_tab_group0db8b'] = setcheque_info_tab_group0db8bProps,
        codeStates['tran_ist'] = tran_ist1bee3,
        codeStates['settran_ist'] = settran_ist1bee3,
        codeStates['tran_ist1bee3'] = tran_ist1bee3Props,
        codeStates['settran_ist1bee3'] = settran_ist1bee3Props,
        codeStates['tran_table'] = tran_table31382,
        codeStates['settran_table'] = settran_table31382,
        codeStates['tran_table31382'] = tran_table31382Props,
        codeStates['settran_table31382'] = settran_table31382Props,
        codeStates['comment_list'] = comment_list0c406,
        codeStates['setcomment_list'] = setcomment_list0c406,
        codeStates['comment_list0c406'] = comment_list0c406Props,
        codeStates['setcomment_list0c406'] = setcomment_list0c406Props,
        codeStates['comment_table'] = comment_table44dab,
        codeStates['setcomment_table'] = setcomment_table44dab,
        codeStates['comment_table44dab'] = comment_table44dabProps,
        codeStates['setcomment_table44dab'] = setcomment_table44dabProps,
        codeStates['validation_list'] = validation_list36586,
        codeStates['setvalidation_list'] = setvalidation_list36586,
        codeStates['validation_list36586'] = validation_list36586Props,
        codeStates['setvalidation_list36586'] = setvalidation_list36586Props,
        codeStates['validation_table'] = validation_tablea1518,
        codeStates['setvalidation_table'] = setvalidation_tablea1518,
        codeStates['validation_tablea1518'] = validation_tablea1518Props,
        codeStates['setvalidation_tablea1518'] = setvalidation_tablea1518Props,
        codeStates['tran_info'] = tran_infoc1a60,
        codeStates['settran_info'] = settran_infoc1a60,
        codeStates['tran_infoc1a60'] = tran_infoc1a60Props,
        codeStates['settran_infoc1a60'] = settran_infoc1a60Props,
        codeStates['tran_info_group'] = tran_info_group1842f,
        codeStates['settran_info_group'] = settran_info_group1842f,
        codeStates['tran_info_group1842f'] = tran_info_group1842fProps,
        codeStates['settran_info_group1842f'] = settran_info_group1842fProps,
        codeStates['tran_info_table'] = tran_info_table1bad5,
        codeStates['settran_info_table'] = settran_info_table1bad5,
        codeStates['tran_info_table1bad5'] = tran_info_table1bad5Props,
        codeStates['settran_info_table1bad5'] = settran_info_table1bad5Props,
        codeStates['comment_info'] = comment_info3a34a,
        codeStates['setcomment_info'] = setcomment_info3a34a,
        codeStates['comment_info3a34a'] = comment_info3a34aProps,
        codeStates['setcomment_info3a34a'] = setcomment_info3a34aProps,
        codeStates['cmt_info_group'] = cmt_info_group83d20,
        codeStates['setcmt_info_group'] = setcmt_info_group83d20,
        codeStates['cmt_info_group83d20'] = cmt_info_group83d20Props,
        codeStates['setcmt_info_group83d20'] = setcmt_info_group83d20Props,
        codeStates['cmt_info_table'] = cmt_info_table23e1f,
        codeStates['setcmt_info_table'] = setcmt_info_table23e1f,
        codeStates['cmt_info_table23e1f'] = cmt_info_table23e1fProps,
        codeStates['setcmt_info_table23e1f'] = setcmt_info_table23e1fProps,
        codeStates['rejected_info'] = rejected_info005b2,
        codeStates['setrejected_info'] = setrejected_info005b2,
        codeStates['rejected_info005b2'] = rejected_info005b2Props,
        codeStates['setrejected_info005b2'] = setrejected_info005b2Props,
        codeStates['reject_info'] = reject_info89772,
        codeStates['setreject_info'] = setreject_info89772,
        codeStates['reject_info89772'] = reject_info89772Props,
        codeStates['setreject_info89772'] = setreject_info89772Props,
        codeStates['rejected_info_list'] = rejected_info_list54c06,
        codeStates['setrejected_info_list'] = setrejected_info_list54c06,
        codeStates['rejected_info_list54c06'] = rejected_info_list54c06Props,
        codeStates['setrejected_info_list54c06'] = setrejected_info_list54c06Props,
        codeStates['signature_screen'] = signature_screen8ed0c,
        codeStates['setsignature_screen'] = setsignature_screen8ed0c,
      codeStates['response']  = savedData.current;
      customCode = codeExecution(code,codeStates);
      return customCode;
    }
  }
  const {transactionrepairscreen_v1, settransactionrepairscreen_v1} = useContext(TotalContext) as TotalContextProps;
  const handleMapper=async (data?:any) => {
    try{     
      data = {...dynamic_button_group08eabRef.current,...data};
      let parentRowSpan = 10;
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "7ca80b119a9a12d8b19b78e7c3108eab",
        "7e74554b2c8745a1b1575f8cccc6b574"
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
    }else if(dynamic_button_group08eabProps?.isHaveRule==true){
      if("signature" in dynamic_button_group08eabProps?.dynamicActionRule){
        setShowFlag(true)
        setStyleSate({...getGridPositionFromOrder(dynamic_button_group08eabProps?.dynamicActionRule?.signature,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
      }
      else
      {
        setShowFlag(false);
        setStyleSate({ pointerEvents: 'auto'});   
      }
    }
    else {
      if("signature" in transactionrepairscreen_v1?.dynamic_button_group && transactionrepairscreen_v1?.dynamic_button_group["signature"]?.itsHaveArtifact== true)
      {
        setShowFlag(transactionrepairscreen_v1?.dynamic_button_group["signature"]?.show||false)
        
        setStyleSate({...getGridPositionFromOrder(transactionrepairscreen_v1?.dynamic_button_group?.signature?.order,parentRowSpan)||{}, gap:`12px`, height: `100%`, overflow: 'auto'})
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
      if (id === "signature6b574") {
        handleClick(false);
      }
    };
    const triggerElementHandler = async (id:any) => {
      if (id === "7e74554b2c8745a1b1575f8cccc6b574") {
        handleClick(false);
      }
    };
    eventBus.on("triggerButton", handler);
    eventBus.on("triggerElement|onClick", triggerElementHandler);
    eventBus.emit("buttonReady", "signature6b574");
    return () => {
      eventBus.off("triggerButton", handler);
      eventBus.off("triggerElement|onClick", triggerElementHandler);
    };
  },[currentToken,memoryVariables])

  useEffect(() => {
    validateRef.current = validate;  
  }, [validate]);
    useEffect(()=>{
    if (!signature6b574?.trigger) return;
      if(signature6b574?.trigger){
      setsignature6b574((prev:any) => ({...prev, trigger: false}));
(async()=>{
        await handleMapper();      
        pendingAutoSearch.current = true;
        await delay(1000)
        await handleClick()
      })();
    }
  },[signature6b574?.trigger])

  useEffect(()=>{
    if(signature6b574?.refresh){
    (async()=>{
      await handleMapper();
      pendingAutoSearch.current = true;
    })();
    }
  },[signature6b574?.refresh])
  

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
      setValidate((pre: any) => ({ ...pre, transactionRepairScreen_v1: {} }));
      setValidateRefetch((pre: any) => ({ ...pre, init: 0 }));
    };
  }, []);
  async function handleSave74_1_1_1_2(getSelectedImageData?:any){
    let apiSuccess:boolean = false;
      

  setValidateRefetch((pre: any) => ({ ...pre, value: !pre.value, init: pre.init + 1 }));
    await delay(1000); 

    const dynamic_button_group08eabProps = dynamic_button_group08eabPropsRef.current;

    let currentValidate: any = validateRef.current;
    await new Promise<void>((resolve) => {
      setValidate((prev: any) => {
        currentValidate = prev;
        return prev;
      });
      resolve();
    });

    // Check if any field is invalid using .some() with null safety
  const hasInvalidField = Object.values(currentValidate?.transactionRepairScreen_v1 || {}).some(val => {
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
      let mainData:any=structuredClone(dynamic_button_group08eabRef.current);
      let uf_initiatePf:any;
      let te_eventEmitterBody:te_eventEmitterDto={
        dpdKey: '',
        method: '',
        event: '',
        sourceId: '',
        key: '',
        ssKey: [],
        data: {},
        lock: {},
        tableName: ''
      }
      let tagetKey:string="CK:CT005:FNGK:AF:FNK:PF-PFD:CATK:GSS:AFGK:CCS:AFK:getSignatureInfoDetails:AFVK:v1|657c7892c6c4428885fc8ba59ba970b9"
      let uf_getPFDetails:any={
        key: "CK:CT005:FNGK:AF:FNK:PF-PFD:CATK:GSS:AFGK:CCS:AFK:getSignatureInfoDetails:AFVK:v1|657c7892c6c4428885fc8ba59ba970b9"
      };
      let uf_ifo:any;
      let lockedKeysLength:number;
        if(dynamic_button_group08eab?.upId === "" && (!lockedData?.data || Object.keys(lockedData?.data)?.length == 0)){
          throw 'Please give proper data';
        }
      let eventProperty :any = {
  "id": "7e74554b2c8745a1b1575f8cccc6b574",
  "type": "button",
  "name": "signature",
  "label": "signature",
  "sequence": 1,
  "children": [
    {
      "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1",
      "type": "eventNode",
      "name": "onClick",
      "label": "onClick",
      "sequence": "1.1",
      "children": [
        {
          "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1",
          "eventContext": "riseListen",
          "value": "",
          "type": "handlerNode",
          "name": "getFormData",
          "label": "getFormData",
          "sequence": "1.1.1",
          "children": [
            {
              "id": "22fa4835910e31f158d219e8f1e281e7.1.1.1.1",
              "type": "screen",
              "name": "transactionRepairScreen.v1|transaction_tab_group",
              "label": "transactionRepairScreen.v1|transaction_tab_group",
              "key": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1|transaction_tab_group",
              "elementType": "tab_group",
              "sequence": "1.1.1.1",
              "children": []
            },
            {
              "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2",
              "eventContext": "rise",
              "value": "",
              "type": "handlerNode",
              "name": "eventEmitter",
              "label": "eventEmitter",
              "sequence": "1.1.1.2",
              "children": [
                {
                  "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2.1",
                  "eventContext": "rise",
                  "value": "",
                  "type": "handlerNode",
                  "name": "hasDataHandler",
                  "label": "hasDataHandler",
                  "sequence": "1.1.1.2.1",
                  "children": [
                    {
                      "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2.1.1",
                      "type": "responseNode",
                      "name": "success",
                      "label": "success",
                      "sequence": "1.1.1.2.1.1",
                      "children": [
                        {
                          "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2.1.1.1",
                          "eventContext": "riseListen",
                          "value": "",
                          "type": "handlerNode",
                          "name": "copyFormData",
                          "label": "copyFormData",
                          "sequence": "1.1.1.2.1.1.1",
                          "children": [
                            {
                              "id": "716fb03211d746ad50dace9fd5f6197e|868da87f0b464e11bfadfc047e78ed0c.1.1.1.2.1.1.1.1",
                              "value": "",
                              "type": "screen",
                              "name": "transactionRepairScreen.v1|cheque_info_grp|signature_screen",
                              "label": "transactionRepairScreen.v1|cheque_info_grp|signature_screen",
                              "key": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1|cheque_info_grp|signature_screen",
                              "elementType": "customwidget",
                              "groupType": "customwidget",
                              "sequence": "1.1.1.2.1.1.1.1",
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
                                "value": "data",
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
                    },
                    {
                      "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2.1.2",
                      "type": "responseNode",
                      "name": "fail",
                      "label": "fail",
                      "sequence": "1.1.1.2.1.2",
                      "children": [
                        {
                          "id": "7e74554b2c8745a1b1575f8cccc6b574.1.1.1.2.1.2.1",
                          "eventContext": "rise",
                          "value": "",
                          "type": "handlerNode",
                          "name": "infoMsg",
                          "label": "infoMsg",
                          "sequence": "1.1.1.2.1.2.1",
                          "children": [],
                          "hlr": {
                            "params": [
                              {
                                "name": "message",
                                "_type": "text",
                                "value": "Data saved successfully",
                                "enabled": true
                              },
                              {
                                "name": "type",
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
                              },
                              {
                                "name": "autoClose",
                                "_label": "Auto close toast",
                                "_type": "boolean",
                                "value": false,
                                "enabled": true
                              },
                              {
                                "name": "variant",
                                "_type": "select",
                                "selectionList": [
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
                                "value": "",
                                "enabled": true
                              },
                              {
                                "name": "isAsync",
                                "_label": "Execute Asynchronously",
                                "_type": "boolean",
                                "value": false,
                                "enabled": true
                              }
                            ]
                          }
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
                        "value": "data",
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
                "CK:CT005:FNGK:AF:FNK:PF-PFD:CATK:GSS:AFGK:CCS:AFK:getSignatureInfoDetails:AFVK:v1|657c7892c6c4428885fc8ba59ba970b9"
              ]
            }
          ],
          "hlr": {
            "params": [
              {
                "name": "parentTable",
                "_type": "string",
                "selectionList": [],
                "value": "",
                "enabled": true
              },
              {
                "name": "primaryKey",
                "_type": "string",
                "selectionList": [],
                "value": "",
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
      let sourceId : string = "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1";
      sourceId+= "|"+"7ca80b119a9a12d8b19b78e7c3108eab";
      let pathIds = SourceIdFilter(eventProperty,"1.1.1.2");
      let sourceIdNewPath : string = "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionRepairScreen:AFVK:v1"+"|"+"7ca80b119a9a12d8b19b78e7c3108eab"+"|"+eventProperty.id;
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
      // let upId:any
      // let hasValidupId:any
      // if(Array.isArray(tableData)){
      //  upId=tableData?.map((item:any)=>item.trs_process_id)
      //  hasValidupId = upId.some((item:any) => item !== undefined && item !== null);
      // }
      // if(lockedData?.data && Object.keys(lockedData?.data)?.length > 0){
      te_eventEmitterBody = {
        ...uf_initiatePf.data.nodeProperty,
        data:{"trs_event_process_status":uf_getPFDetails.status},
        upId : dynamic_button_group08eab?.upId? [dynamic_button_group08eab?.upId ] : lockedData.processIds,
        event : uf_initiatePf.data.eventProperty?.source?.status,
        sourceId : uf_initiatePf.data.eventProperty?.sourceId,
        controlName : "signature"
      }
      // }else{
      // if(Array.isArray(tableData) && hasValidupId){
      //   te_eventEmitterBody = {
      //   ...uf_initiatePf.data.nodeProperty,
      //   data:{"trs_event_process_status":uf_getPFDetails.status},
      //   upId : dynamic_button_group08eab?.upId? [dynamic_button_group08eab?.upId ] : upId,
      //   event : uf_initiatePf.data.eventProperty?.source?.status,
      //   sourceId : uf_initiatePf.data.eventProperty?.sourceId
      // }}else{
      //   te_eventEmitterBody = {
      //   ...uf_initiatePf.data.nodeProperty,
      //   data:{"trs_event_process_status":uf_getPFDetails.status},
      //   upId : dynamic_button_group08eab?.upId? [dynamic_button_group08eab?.upId ] : dynamic_button_group08eab?.trs_process_id? [dynamic_button_group08eab?.trs_process_id ] : lockedData.processIds,
      //   event : uf_initiatePf.data.eventProperty?.source?.status,
      //   sourceId : uf_initiatePf.data.eventProperty?.sourceId,
      //   controlName: "signature"
      // }
      // }
      // }

  // saveHandler
    let te_save:any;
    let te_saveBody:te_eventEmitterDto ={
      ...uf_initiatePf?.data?.nodeProperty
    }
    let eventData:any = {trs_event_process_status:uf_initiatePf?.data?.eventProperty?.source?.status,
      created_by:createdBy,
      modified_by:createdBy
    }
      let reworkedObject:any = nullFilter({ ...dynamic_button_group08eabRef.current, ...nullFilter(group56f6c), ...nullFilter(transaction_tab_group281e7), ...nullFilter(cheque_infoa32be), ...nullFilter(cheque_info_grp6197e), ...nullFilter(check_scan_groupfd764), ...nullFilter(cheque_info_group81049), ...nullFilter(cheque_info_tab_group0db8b), ...nullFilter(tran_ist1bee3), ...nullFilter(comment_list0c406), ...nullFilter(validation_list36586), ...nullFilter(tran_infoc1a60), ...nullFilter(tran_info_group1842f), ...nullFilter(comment_info3a34a), ...nullFilter(cmt_info_group83d20), ...nullFilter(rejected_info005b2), ...nullFilter(reject_info89772) });
      if("__multiSelectedData" in dynamic_button_group08eabRef.current)
      {
        reworkedObject=dynamic_button_group08eabRef?.current?.__multiSelectedData
      }
    if(!(typeof reworkedObject=='object'&&Array.isArray(reworkedObject)))
    {
      reworkedObject= nullFilter({ ...reworkedObject, ...getSelectedImageData?.data||{} });
      let forFilter_uuidKeys: any = Object.keys(reworkedObject)
      forFilter_uuidKeys?.map((key: any) => {
        if (
          typeof reworkedObject[key] == 'object' &&
          Array.isArray(reworkedObject[key]) &&
          reworkedObject[key]?.length
        ) {
          if (
            typeof reworkedObject[key]?.at(0) =='object' &&
            '_uuid' in reworkedObject[key]?.at(0) &&
            'urlData' in reworkedObject[key]?.at(0)
          ) {
            for (let i = 0; i < reworkedObject[key].length; i++) {
              reworkedObject[key][i] = reworkedObject[key][i]?.urlData
            }
          }
        }
      })
    }
    let reworkKeys:any[]=[];
    let rootReworkKeys:any[]=[];
      if(typeof reworkedObject === 'object' && reworkedObject !== null) {
        if("_groupArrays_" in reworkedObject )
        {
          reworkedObject["_groupArrays_"].forEach((arrayKey: string) => {
            reworkedObject[arrayKey]?.map((item: any) => {     
              Object.keys(item).map((objKey:any)=>{
                if (
                  typeof item[objKey] === 'object' && 
                  Array.isArray(item[objKey]) && 
                  item[objKey].length > 0 && 
                  typeof item[objKey][0] !== "string"
                ) {
                  const hasUrlProperty = item[objKey][0]?.url !== undefined;
                  const hasFileProperty = item[objKey][0]?.file !== undefined;
                  const hasSelectedFlag = Object.keys(item[objKey][0]).includes('_isSelected_');
                  
                  if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
                    if(!reworkKeys.includes(objKey)){
                      reworkKeys.push(objKey);
                    }
                  }
                }

              })
            });
          }); 
                  // also detect file fields at root level (outside group arrays)
          const groupArrayKeySet = new Set(["_groupArrays_", ...reworkedObject["_groupArrays_"]]);
          Object.keys(reworkedObject).forEach((key: string) => {
            if (groupArrayKeySet.has(key)) return;
            const val = reworkedObject[key];
            if (
              typeof val === 'object' &&
              Array.isArray(val) &&
              val.length > 0 &&
              typeof val[0] !== 'string'
            ) {
              const hasUrlProperty = val[0]?.url !== undefined;
              const hasFileProperty = val[0]?.file !== undefined;
              const hasSelectedFlag = Object.keys(val[0]).includes('_isSelected_');
              if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
                rootReworkKeys.push(key);
              }
            }
          });
        }else
        {
          Object.keys(reworkedObject).map((item: any) => {
            if (
              typeof reworkedObject[item] === 'object' && 
              Array.isArray(reworkedObject[item]) && 
              reworkedObject[item].length > 0 && 
              typeof reworkedObject[item][0] !== "string"
            ) {
              const hasUrlProperty = reworkedObject[item][0]?.url !== undefined;
              const hasFileProperty = reworkedObject[item][0]?.file !== undefined;
              const hasSelectedFlag = Object.keys(reworkedObject[item][0]).includes('_isSelected_');
              
              if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
                reworkKeys.push(item);
              }
            }
          }); 
        }
      } else if (Array.isArray(reworkedObject)) {
        Object.keys(reworkedObject).map((item: any) => {
          if (
            typeof reworkedObject[item] === 'object' && 
            Array.isArray(reworkedObject[item]) && 
            reworkedObject[item].length > 0 && 
            typeof reworkedObject[item][0] !== "string"
          ) {
            const hasUrlProperty = reworkedObject[item][0]?.url !== undefined;
            const hasFileProperty = reworkedObject[item][0]?.file !== undefined;
            const hasSelectedFlag = Object.keys(reworkedObject[item][0]).includes('_isSelected_');
            
            if (hasFileProperty || (hasUrlProperty && !hasSelectedFlag)) {
              reworkKeys.push(item);
            }
          }
        });
      }
    if("_groupArrays_" in reworkedObject )
    {
      if(reworkKeys.length){
        for(let i=0;i<reworkKeys.length;i++){
          for(const arrayKey of reworkedObject["_groupArrays_"]){
            for(let j=0;j<reworkedObject[arrayKey].length;j++)
            {
              let tempObj:any = reworkedObject[arrayKey][j]
              if(reworkKeys[i] in tempObj && Object.keys(tempObj).length>0 && tempObj[reworkKeys[i]].length>0)
              {
                let fileBody:any = tempObj[reworkKeys[i]].map((item:any) => item?.file)
                const uploadedKey = getUploadedKey(fileBody)
                if (uploadedKey !== undefined) {
                  reworkedObject[arrayKey][j][reworkKeys[i]] = uploadedKey
                  continue
                }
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
                if (fileBody[0]?.DbType == 'dfs') {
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
                  reworkedObject[arrayKey][j][reworkKeys[i]] = res.data.imageUrl;
                  markUploaded(fileBody, res.data.imageUrl);
                }
              }
            }
          }
        }
      }
      // upload root-level file fields (outside group arrays)
      if (rootReworkKeys.length) {
        for (let i = 0; i < rootReworkKeys.length; i++) {
          const currentValue: any = reworkedObject[rootReworkKeys[i]];
          let fileBody: any = currentValue.map((item: any) => item?.file);
          const uploadedKey = getUploadedKey(fileBody);
          if (uploadedKey !== undefined) {
            reworkedObject[rootReworkKeys[i]] = uploadedKey;
            continue;
          }
          const formData = new FormData();
          fileBody.forEach((file: File) => {
            formData.append('file', file);
          });
          formData.append('context', rootReworkKeys[i]);
          formData.append('enableEncryption', fileBody[0]?.enableEncryption);
          formData.append('returnType', fileBody[0]?.returnType || 'string');
          if (encryptionFlagCont) {
            formData.append('dpdKey', encryptionDpd);
            formData.append('method', encryptionMethod);
          }
          if (fileBody[0]?.DbType == 'dfs') {
            const basePath: string = getPublicEnv('NEXT_PUBLIC_DFS_PATH') || 'dfs-uploads';
            const bucketFolderame: string = getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME') || 'uploadfile';
            formData.append('bucketFolderame', bucketFolderame.toLowerCase());
            formData.append('folderPath', basePath);
            const res: any = await AxiosService.post(
              `${getPublicEnv('NEXT_PUBLIC_API_BASE_URL')}/UF/uploadimg`,
              formData,
              {
                headers: {
                  'Content-Type': 'multipart/form-data',
                  Authorization: `Bearer ${token}`,
                }
              }
            );
            reworkedObject[rootReworkKeys[i]] = res.data.imageUrl;
            markUploaded(fileBody, res.data.imageUrl);
          }
        }
      }

    }else {
        if (reworkKeys.length) {
          for (let i = 0; i < reworkKeys.length; i++) {
            const currentValue: any = reworkedObject[reworkKeys[i]]
            // prepare data for document upolad panel component
            const isFlatDocStructure =
              Array.isArray(currentValue) &&
              currentValue.length > 0 &&
              currentValue[0]?.docId !== undefined

            if (isFlatDocStructure) {
              const groupedFiles = currentValue.reduce(
                (acc: any, item: any) => {
                  if (!acc[item.docId]) {
                    acc[item.docId] = []
                  }

                  acc[item.docId].push(item.file)

                  return acc
                },
                {}
              )

              const uploadedResult: any[] = []
              for (const docId in groupedFiles) {
                let fileBody: any = groupedFiles[docId]

                for (const file of fileBody) {
                  const uploadedKey = getUploadedKey([file])
                  if (uploadedKey !== undefined) {
                    uploadedResult.push(uploadedKey)
                    continue
                  }
                  const formData = new FormData()
                  
                  formData.append('file', file)
                  formData.append('context', docId)
                  formData.append('doc_group', docId)
                  formData.append(
                    'enableEncryption',
                    fileBody[0]?.enableEncryption
                  )
                  formData.append(
                    'returnType',
                    fileBody[0]?.returnType || 'string'
                  )

          if (encryptionFlagCont) {
                    formData.append('dpdKey', encryptionDpd)
                    formData.append('method', encryptionMethod)
          }

          if (fileBody[0]?.DbType == 'dfs') {
                    const basePath: string =
                      getPublicEnv('NEXT_PUBLIC_DFS_PATH') || 'dfs-uploads'

                    const bucketFolderame: string =
                      getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME') || 'uploadfile'

                    formData.append(
                      'bucketFolderame',
                      bucketFolderame.toLowerCase()
                    )

                    formData.append('folderPath', basePath)

                    const res: any = await AxiosService.post(
              `${getPublicEnv('NEXT_PUBLIC_API_BASE_URL')}/UF/uploadimg`,
                      formData,
                      {
                        headers: {
                          'Content-Type': 'multipart/form-data',
                          Authorization: `Bearer ${token}`,
                        }
                      }
                    )

                    uploadedResult.push(res.data.imageUrl)
                    markUploaded([file], res.data.imageUrl)
                  }
                }

                reworkedObject[reworkKeys[i]] = uploadedResult
              }
            } else {
              let fileBody: any = currentValue.map((item: any) => item?.file)
              const uploadedKey = getUploadedKey(fileBody)
              if (uploadedKey !== undefined) {
                reworkedObject[reworkKeys[i]] = uploadedKey
                continue
              }
              const formData = new FormData()
              fileBody.forEach((file: File) => {
                formData.append('file', file)
              })

              formData.append('context', reworkKeys[i])
              formData.append('enableEncryption', fileBody[0]?.enableEncryption)
              formData.append('returnType', fileBody[0]?.returnType || 'string')

              if (encryptionFlagCont) {
                formData.append('dpdKey', encryptionDpd)
                formData.append('method', encryptionMethod)
              }

              if (fileBody[0]?.DbType == 'dfs') {
                const basePath: string = getPublicEnv('NEXT_PUBLIC_DFS_PATH') || 'dfs-uploads'
                const bucketFolderame: string = getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME') || 'uploadfile'

                formData.append('bucketFolderame', bucketFolderame.toLowerCase()
                )

                formData.append('folderPath', basePath)

                const res: any = await AxiosService.post(
                  `${getPublicEnv('NEXT_PUBLIC_API_BASE_URL')}/UF/uploadimg`,
                  formData,
                  {
                    headers: {
                      'Content-Type': 'multipart/form-data',
                      Authorization: `Bearer ${token}`,
                    }
                  }
                )
                reworkedObject[reworkKeys[i]] = res.data.imageUrl
                markUploaded(fileBody, res.data.imageUrl)
              }
          }
        }
      }
    }
      ///////  for pivottable data preparation
      Object.keys(reworkedObject).map((item:any)=>{
        if(typeof reworkedObject[item]=='object')
        {
          if( reworkedObject[item].length>0 &&Object.keys(reworkedObject[item][0]).includes('_isSelected_'))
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

      if ("childTables" in reworkedObject) {
        te_saveBody.childTables = reworkedObject.childTables
      }  

      if (uf_getPFDetails.key != undefined) {
        let formData:any={};
        let ifoResponse:any[]=[];
        if(Array.isArray(reworkedObject))
        {
          let ifoData:any[]=[]; 
          if(lockedData?.data && Object.keys(lockedData?.data)?.length > 0){
          formData=lockedData?.data || reworkedObject || {};
          }else{
            if(tableData && tableData?.length > 0){
              formData=tableData?.data || reworkedObject || {};
            }else{
              formData=[];
              delete te_eventEmitterBody?.upId;
            }
          }
          for( const dataList of formData )
          {
            
            const uf_ifoBody:uf_ifoDto={
              formData:dataList,
              key:uf_getPFDetails.key,
              groupId:"7ca80b119a9a12d8b19b78e7c3108eab",
              controlId:"7e74554b2c8745a1b1575f8cccc6b574"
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
            if(uf_ifo?.data){
              Object.keys(uf_ifo.data).forEach(key => {
                if(uf_ifo.data[key] === '') {
                  delete uf_ifo.data[key];
                }
              });
              const responseData = {...uf_ifo?.data}; 
              ifoData.push(responseData);
              reworkedObject = ifoData;
            }
            //eventEmitter
            ifoResponse?.push({...uf_ifo?.data,...te_eventEmitterBody?.data});
          }
          //eventEmitter
          te_eventEmitterBody.data= ifoResponse;
        } 
        else{
          formData=reworkedObject
          const uf_ifoBody:uf_ifoDto={
            formData:formData,
            key:uf_getPFDetails.key,
            groupId:"7ca80b119a9a12d8b19b78e7c3108eab",
            controlId:"7e74554b2c8745a1b1575f8cccc6b574"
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
          if(uf_ifo?.data){
            Object.keys(uf_ifo.data).forEach(key => {
              if(uf_ifo.data[key] === '') {
                delete uf_ifo.data[key];
              }
            });
          }
            //eventEmitter
            te_eventEmitterBody.data= [{...uf_ifo?.data,...te_eventEmitterBody?.data}];
        }
      }
    //eventEmitter
    if (dynamic_button_group08eabProps.ssKey !== '' && dynamic_button_group08eabProps.ssKey !== undefined) {
    te_eventEmitterBody["ssKey"] = dynamic_button_group08eabProps.ssKey;          
    }
    te_eventEmitterBody["lock"] = actionLockData;
    if (dynamic_button_group08eabProps?.tableName) {
      te_eventEmitterBody["tableName"] = dynamic_button_group08eabProps?.tableName;
    }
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

    // hasDataHandler
    // eventEmitter
    if(commonSepareteDataFromTheObject("data",te_eventEmitter?.data)){

  
      // copyFormData for controller
      //copyFormhandlerData variable store state and its value
      //UOmapperData have all node mapper source and targerv.and  its which we can use for dynamic node name  , going to store transactionRepairScreen.v1|cheque_info_grp|signature_screen
      copyFormhandlerData["setcheque_info_grp6197e"]={...copyFormhandlerData["setcheque_info_grp6197e"],[UOmapperData['868da87f0b464e11bfadfc047e78ed0c']['source']]:commonSepareteDataFromTheObject("data",te_eventEmitter?.data)} //evenEmitter
    }else
    {

  
      //infoMsg
      setIsProcessing(false)
toast('Data saved successfully', 'success',true,'')
      setIsProcessing(true)
    }
    if("setcheque_info_grp6197e" in copyFormhandlerData){
      setcheque_info_grp6197e((pre:any)=>({...pre,...copyFormhandlerData["setcheque_info_grp6197e"]}) )
    }

      apiSuccess=true
    }catch(err:any){
      savedData.current = {};
      if( typeof err =='string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');


      return
    }
    finally{
      if(apiSuccess)
      {

        getSelectedImageData?.clearEvents?.forEach((clearEvent: Function) => {
          clearEvent()})
      }
    }
  }
  const handleClick=async(showModal: boolean = true)=>{
    if (!showModal && preloadDone.current) return;
    if (!showModal) preloadDone.current = true;
    setHiddenModalForTrigger(!showModal);
    let getSelectedImageData:any ={}
    try{
      setIsProcessing(true);
        setdynamic_button_group08eab((prev: any) => ({ ...prev, signature: true }));
        //onClick

    // getFormData
    //riseListen
    // for group
    const mergedGetFormData2 = {...dynamic_button_group08eabRef.current, ...transaction_tab_group281e7};
    setdynamic_button_group08eab(mergedGetFormData2);
    dynamic_button_group08eabRef.current = mergedGetFormData2;

    const mergedGetFormDataProps2 = {...dynamic_button_group08eabPropsRef.current, ...transaction_tab_group281e7Props};
    setdynamic_button_group08eabProps(mergedGetFormDataProps2);
    dynamic_button_group08eabPropsRef.current = mergedGetFormDataProps2;
    //eventEmitter
    await handleSave74_1_1_1_2(getSelectedImageData);
      await handleCustomCode();
    }catch (err: any) {
      setIsProcessing(false);
        setdynamic_button_group08eab((prev: any) => ({ ...prev, signature: false }));
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else if(err instanceof Error)
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
      setLoading(false);
    }finally{
        setIsProcessing(false);
        setdynamic_button_group08eab((prev: any) => ({ ...prev, signature: false }));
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
        ...transaction_tab_group281e7,

      };
      handleMapper(forGetFormDataPointedData);

  }, [transactionrepairscreen_v1?.dynamic_button_group?.signature,dynamic_button_group08eabProps?.dynamicActionRule?.signature,transaction_tab_group281e7])

  if (signature6b574?.isHidden) {
    return <></>
  }

  return (
    <div
      style={styleSate}
      >
        {showFlag && <Button 
          ref={buttonRef}
          className="!bg-gradient-to-r !from-[#651512] !to-[#B8322B] !text-white !rounded-md"
          onClick={handleClick}
          view='action'
          disabled= {signature6b574?.isDisabled ? true : false}
          pin='brick-brick'
          contentAlign={"center"}
          icon="MdBrush"
          iconDisplay='Start with Icon'
        >
          {keyset("Signature")}
        </Button>}
      </div>
    
  )
}

export default Buttonsignature

