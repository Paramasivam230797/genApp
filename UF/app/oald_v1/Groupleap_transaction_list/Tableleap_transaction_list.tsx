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
import Buttonvalidate_btn  from './Buttonvalidate_btn'
import Buttonaction_btn  from './Buttonaction_btn'
import Buttondoc_upload_btn  from './Buttondoc_upload_btn'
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
    "id": "account",
    "nodeid": "fd7c2b47e0544b948ca82f67f34e4329",
    "name": "Account",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "account_no"
  },
  {
    "id": "state",
    "nodeid": "ffd4a8746284415c993127471874f128",
    "name": "State",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "state_code"
  },
  {
    "id": "country",
    "nodeid": "8219a34e2ca842ff969433edcfa58ea0",
    "name": "Country",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "county_code"
  },
  {
    "id": "venue",
    "nodeid": "0588e27c9e3642b484ab3b4cfea54507",
    "name": "Venue",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "venue_name"
  },
  {
    "id": "seller",
    "nodeid": "07ef9460ff21481c9a87649b0afb6a27",
    "name": "Seller",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "seller_name"
  },
  {
    "id": "placed",
    "nodeid": "8c1a852c60bc4719a64f3e8bced04252",
    "name": "Placed",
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
    "id": "task_due",
    "nodeid": "5a7e1cfaef324acb9ac590a9d08ce6f9",
    "name": "Task Due",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "action_due_date"
  },
  {
    "id": "sol",
    "nodeid": "c4fb0730ec0649d39626c9b21ed2a240",
    "name": "SOL",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "sol_date"
  },
  {
    "id": "balance",
    "nodeid": "7ea5cda5154c48708018a9f03db7ece0",
    "name": "Balance",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": [],
    "dfdName": "original_balance"
  },
  {
    "id": "notes",
    "nodeid": "56d81a3a84f643ff8cb099586ebffa9b",
    "name": "Notes",
    "meta": {
      "sort": true
    },
    "className": "",
    "align": "left",
    "hide": false,
    "isSearch": false,
    "colourIndicator": []
  },
  {
    "type": "__ActionDetails__",
    "id": "validate_btn",
    "name": "Validate",
    "controlType": "Button"
  },
  {
    "type": "__ActionDetails__",
    "id": "action_btn",
    "name": "Verify Document",
    "controlType": "Button"
  },
  {
    "type": "__ActionDetails__",
    "id": "doc_upload_btn",
    "name": "Attachment",
    "controlType": "Button"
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
export const unlockleap_transaction_listRecord = async (id: number, token: string) => {
  try {
    await AxiosService.post(
      '/UF/unlock',
      { tableName: 'ct006_leap.leap_customer_accounts', key: 'cust_accounts_id', value: id },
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
// Separate component for row actions to avoid hooks violations
const RowActionComponent = React.memo(({index, allData, setRefetch,lockedData,setLockedData,primaryTableData,setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,encryptionFlagCompData,setIsProcessing,security=[],goRuleData={},decodedTokenObj,artifactRuleState,groupData,controlData,onSelectLock,currentSelectedIds,skipUnlockRef,tableName}: any) => {
  const [isPopoverOpen, setPopoverOpen] = useState(false);
  const [popupContent, setPopupContent] = useState<JSX.Element | null>(null);
  const popoverButtonElement = useRef(null);
  let filteredData: any = {};
  if (allData.length !== 0) {
    filteredData = allData[index] || {};
  }
   async function handleSecurity(controller: any = '') {
      if (controller in goRuleData&& goRuleData[controller]?.nodes?.length>0) {
        let result: any =  evaluateDecisionTableBoolean(goRuleData[controller]?.nodes, filteredData,decodedTokenObj)
        if (result === true) {
          return true
        }else{
          return false
        }
      }else if (controller in artifactRuleState?.leap_transaction_list && artifactRuleState?.leap_transaction_list[controller]?.itsHaveArtifact== true)
      {
        if(artifactRuleState?.leap_transaction_list[controller])
        {
          let result :any = await getAftfactLevelRule(artifactRuleState._artfactPFRule_,{...decodedTokenObj,session:decodedTokenObj,leap_transaction_list:filteredData},{leap_transaction_list:artifactRuleState?.leap_transaction_list})
          if(result?.leap_transaction_list?.[controller]?.show==true)
            return true
          else
            return false
        }
        else{
          return true
        }
      }
      return true
    }
  useEffect(() => {
    async function loadPopupData() {
      let validate_btn:any = await handleSecurity("validate_btn") || false
      let action_btn:any = await handleSecurity("action_btn") || false
      let doc_upload_btn:any = await handleSecurity("doc_upload_btn") || false
      const content = (
        <div className='flex flex-col gap-1'>
        {
        validate_btn&&
        security.find((cols:any)=>(((cols?.controlType+cols?.id ).toLowerCase())=='buttonvalidate_btn'))&&(<Buttonvalidate_btn mainData={flattenKeepInner(filteredData)} lockedData={{...lockedData,primaryColumn:"cust_accounts_id"}} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} onSelectLock={onSelectLock} rowIndex={index} currentSelectedIds={currentSelectedIds} skipUnlockRef={skipUnlockRef} tableName={tableName} />)}
        {
        action_btn&&
        security.find((cols:any)=>(((cols?.controlType+cols?.id ).toLowerCase())=='buttonaction_btn'))&&(<Buttonaction_btn mainData={flattenKeepInner(filteredData)} lockedData={{...lockedData,primaryColumn:"cust_accounts_id"}} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} onSelectLock={onSelectLock} rowIndex={index} currentSelectedIds={currentSelectedIds} skipUnlockRef={skipUnlockRef} tableName={tableName} />)}
        {
        doc_upload_btn&&
        security.find((cols:any)=>(((cols?.controlType+cols?.id ).toLowerCase())=='buttondoc_upload_btn'))&&(<Buttondoc_upload_btn mainData={flattenKeepInner(filteredData)} lockedData={{...lockedData,primaryColumn:"cust_accounts_id"}} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} onSelectLock={onSelectLock} rowIndex={index} currentSelectedIds={currentSelectedIds} skipUnlockRef={skipUnlockRef} tableName={tableName} />)}
        </div>
      );
      
      setPopupContent(content);
    }
    
    if (isPopoverOpen) {
      loadPopupData();
    }
  }, [isPopoverOpen, filteredData, security]);
    ////////
  return (
    <div className="flex justify-center">
      <Button ref={popoverButtonElement}  view='flat' pin="round-round" className="text-lg flex h-full !w-5 " onClick={() => setPopoverOpen(true)}><Icon data={"RxDotsVertical"} size={20} fillContainer={false}/></Button>
      <Popup
        anchorRef={popoverButtonElement}
        open={isPopoverOpen}
        onClose={() => setPopoverOpen(false)}
        disablePortal={false}
        placement='right'
        className='w-[11vw]'
      >
       {popupContent}
      </Popup>
    </div>
  );
});
RowActionComponent.displayName = 'RowActionComponent';
const Tableleap_transaction_list = ({ headerButtonsRenders=()=>{return<></>},headerPosition="",headerText="",lockedData,setLockedData,tableData, setTableData,primaryTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch, setRefetch,setData,encryptionFlagCompData,paginationDetails,open, setOpen, ref, ButtonGoRuleData, setButtonGoRuleData,setIsProcessing,groupData,controlData}: any)=>{
  const { token } = useGlobal();
  const tableName = "ct006_leap.leap_customer_accounts"
  const decodedTokenObj: any = decodeToken(token);
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const allState:any = useContext(TotalContext) as TotalContextProps
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const [disable,setDisable] = useState(false);
  const {dashboard_v1, setdashboard_v1} = useContext(TotalContext) as TotalContextProps;
  const {dashboard_v1Props, setdashboard_v1Props} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const [translatedColumns,setTranslatedColumns]= useState<any>([])
  const securityData:any={
  "Advocate": {
    "allowedControls": [
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes",
      "validate_btn"
    ],
    "blockedControls": [
      "action_btn",
      "doc_upload_btn"
    ],
    "readOnlyControls": []
  },
  "Clerk": {
    "allowedControls": [
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes"
    ],
    "blockedControls": [
      "validate_btn",
      "action_btn",
      "doc_upload_btn"
    ],
    "readOnlyControls": []
  },
  "Manager": {
    "allowedControls": [
      "account",
      "state",
      "country",
      "venue",
      "seller",
      "placed",
      "task_due",
      "sol",
      "balance",
      "notes"
    ],
    "blockedControls": [
      "validate_btn",
      "action_btn",
      "doc_upload_btn"
    ],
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
  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps  
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps  
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps  
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps  
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps  
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps  
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps  
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps  
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps  
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps  
  const {accounte4329, setaccounte4329}= useContext(TotalContext) as TotalContextProps  
  const {state4f128, setstate4f128}= useContext(TotalContext) as TotalContextProps  
  const {country58ea0, setcountry58ea0}= useContext(TotalContext) as TotalContextProps  
  const {venue54507, setvenue54507}= useContext(TotalContext) as TotalContextProps  
  const {sellerb6a27, setsellerb6a27}= useContext(TotalContext) as TotalContextProps  
  const {placed04252, setplaced04252}= useContext(TotalContext) as TotalContextProps  
  const {task_duece6f9, settask_duece6f9}= useContext(TotalContext) as TotalContextProps  
  const {sol2a240, setsol2a240}= useContext(TotalContext) as TotalContextProps  
  const {balance7ece0, setbalance7ece0}= useContext(TotalContext) as TotalContextProps  
  const {notesffa9b, setnotesffa9b}= useContext(TotalContext) as TotalContextProps  
  const {validate_btn2daba, setvalidate_btn2daba}= useContext(TotalContext) as TotalContextProps  
  const {action_btn17b7e, setaction_btn17b7e}= useContext(TotalContext) as TotalContextProps  
  const {doc_upload_btn2095e, setdoc_upload_btn2095e}= useContext(TotalContext) as TotalContextProps  
  const {review_v1Props, setreview_v1Props}= useContext(TotalContext) as TotalContextProps  
  const {review_mani_group5c4b1, setreview_mani_group5c4b1}= useContext(TotalContext) as TotalContextProps  
  const {review_mani_group5c4b1Props, setreview_mani_group5c4b1Props}= useContext(TotalContext) as TotalContextProps  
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
        "decc493cb89b41f88b4535bfb40678d4",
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

  const latestLockStateRef = useRef({ needLockingAndRule, lockedData, allData, leap_transaction_list678d4 })
  useEffect(() => {
    latestLockStateRef.current = { needLockingAndRule, lockedData, allData, leap_transaction_list678d4 }
  })
  useEffect(() => {
    lockedDataRef.current = lockedData
  }, [lockedData])

    const setLockMode=async(ids:any)=>{
    const { needLockingAndRule, lockedData, allData } = latestLockStateRef.current
    const leap_transaction_list678d4: any[] = Array.isArray(latestLockStateRef.current.leap_transaction_list678d4)
      ? latestLockStateRef.current.leap_transaction_list678d4
      : []
    /// setleap_transaction_list678d4Props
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
        setleap_transaction_list678d4Props((pre:any)=>({...pre,selectedData:{}, selectedIds:[]}))
        setLockedData((pre:any)=>({...pre,data:[]}))
        return
      }

        let index = Number(ids[ids.length - 1])
        let row:any = {}
        allData?.map((data:any,i:any)=>{
          if(data?.cust_accounts_id==ids[ids.length - 1])
          {
            index=i
            row=data
          }
        })

      leap_transaction_list678d4.filter((item:any,id:number)=>{
        if (ids.at(-1)==item.cust_accounts_id){
          selectedData?.push(item)
          postIds.push(item.cust_accounts_id)
          processIds.push(item?.trs_process_id)
        }
      })

      //////////
      //////////
        setleap_transaction_list678d4Props((pre:any)=>({...pre,selectedData:{...row,...selectedData?.at(0)||{}}, selectedIds:[ids[ids.length-1]]}))
    }
    else if(needLockingAndRule.lockMode==='Multi'){
      // its for ui level selected list show for multi select
      let selectedMultiData:any=[]
      leap_transaction_list678d4.filter((item:any,id:number)=>{
        if (ids.includes(item.cust_accounts_id)){
          selectedMultiData?.push(item)
          selectedData?.push(item)
          postIds.push(item.cust_accounts_id) 
          processIds.push(item?.trs_process_id)
        } 
      })
      let index = Number(ids[ids.length - 1])
        let row:any = {}
        allData?.map((data:any,i:any)=>{
          if(data?.cust_accounts_id==ids[ids.length - 1])
          {
            index=i
            row=data
          }
        })

      setleap_transaction_list678d4Props((pre:any)=>({...pre, selectedIds:ids}))
   
                  
    }
    let index = Number(ids[ids.length - 1])
      let row:any = {}
      allData?.map((data:any,i:any)=>{
        if(data?.cust_accounts_id==ids[ids.length - 1])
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
        codeStates['review_v1'] = review_v1Props,
        codeStates['setreview_v1'] = setreview_v1Props,
        codeStates['review_mani_group'] = review_mani_group5c4b1,
        codeStates['setreview_mani_group'] = setreview_mani_group5c4b1,
        codeStates['review_mani_group5c4b1'] = review_mani_group5c4b1Props,
        codeStates['setreview_mani_group5c4b1'] = setreview_mani_group5c4b1Props,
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
    setleap_transaction_list678d4Props((pre:any)=>({...pre, selectedIds:[]}))
    let checkedData: any = selectedPaginationData
    if (checkedData.length) {
      for (let i = 0; i < checkedData.length; i++) {
        if (checkedData[i].page == page) {
          setleap_transaction_list678d4Props((pre:any)=>({...pre, selectedIds:checkedData[i].data}))
        }
      }
    }
    setPaginationData(prevState => ({ ...prevState, page, pageSize }))
    fetchData(page, pageSize,searchParams,DFkeyAndRule,DFkeyAndRule?.isRulePresent,false,filterPropsData,filterPropsData?true:false)
  }
  async function onRowClick(e:any) {
    }

  async function fetchData(page:any = 1, pageSize:any = 10, searchParams = {},dfKey:any,isRulePresent:any=false,isOnLoad = false,filterProps?:any,itsFromRefreshHandler:any=false,sortingDetails:any={}){
    let filterData :any[] =[];
    if(dashboard_v1Props.length > 0){
      for(let i=0;i< dashboard_v1Props.length;i++){
        if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1"){
          // delete dashboard_v1Props[i].DFDkey;
          let temp=structuredClone(dashboard_v1Props[i])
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
                ufKey:'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1:UO', 
                nodeId: 'decc493cb89b41f88b4535bfb40678d4',
                elementId: 'decc493cb89b41f88b4535bfb40678d4'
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
          setleap_transaction_list678d4([])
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
            ufKey:'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1:UO', 
            nodeId: 'decc493cb89b41f88b4535bfb40678d4',
            elementId: 'decc493cb89b41f88b4535bfb40678d4'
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
          setleap_transaction_list678d4([])
          setAllDataObject([])
          return
        }
      }
      
      if (api_pagination?.data?.records.length > 0) {
        if(leap_transaction_list678d4Props?.selectFirstRecord){
          const firstRecordId = api_pagination?.data?.records?.[0]?.cust_accounts_id
          setleap_transaction_list678d4Props((pre:any)=>(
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
        result.cust_accounts_id = emp?.cust_accounts_id;

        return result;
        });
        let uf_paginationDataFilter: any = {};
        uf_paginationDataFilter["data"] = mappedResult;
      // const uf_paginationDataFilterBody: uf_paginationDataFilterDto = {
      //   data: api_pagination.data.records,
      //   key: 'CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1',
      //   "dfdType":dfKey?.dfdType,
      //   "primaryKey":"cust_accounts_id"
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
        
        if ( leap_transaction_list678d4Props?.presetValues&&Object.keys(leap_transaction_list678d4Props?.presetValues).length > 0) {
          filtertedData = [leap_transaction_list678d4Props?.presetValues];
        }else {
          filtertedData = structuredClone(uf_paginationDataFilter.data)||[]
          setleap_transaction_list678d4(api_pagination?.data?.records||[])
        }
        dataforexport = filtertedData?.map((record:any) => {
                        let obj:any = {};
                        defaultColumns.forEach((col:any) => {
                          if(col?.type!="__ActionDetails__")
                            obj[col?.name||col?.id] = record[col?.id];
                        });
                        return obj;
                    });
        setleap_transaction_list678d4Props((pre:any)=>({...pre,dataforexport:dataforexport||[],selectedData:{}}))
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
              JSONType={...JSONType,cust_accounts_id:filtertedData[i]?.cust_accounts_id}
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
              JSONType={...JSONType,cust_accounts_id:filtertedData[i]?.cust_accounts_id}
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
  const [isPopoverOpen,setPopoverOpen]=useState(false)
  const popoverButtonElement = useRef(null)
 const RowAction = React.useCallback(({item,index}: any) => {

    allDataObject?.map((data:any,i:any)=>{
      if(data?.cust_accounts_id==item?.cust_accounts_id)
      {
        index=i
      }
    })
    return <RowActionComponent
      index={index}
      allData={allData}
      setRefetch={setRefetch}
      lockedData={{data:allData[index]}} 
      setLockedData={setLockedData} 
      primaryTableData={primaryTableData} 
      setPrimaryTableData={setPrimaryTableData} 
      checkToAdd={checkToAdd} 
      setCheckToAdd={setCheckToAdd} 
      refetch={refetch} 
      encryptionFlagCompData={encryptionFlagCompData} 
      setIsProcessing={setIsProcessing}      
      security={translatedColumns}
      goRuleData={goruleData}
      decodedTokenObj={{...decodedTokenObj,session:decodedTokenObj}}
      artifactRuleState={dashboard_v1}
      groupData = {groupData}
      controlData = {controlData}
      onSelectLock={setLockMode}
      currentSelectedIds={leap_transaction_list678d4Props?.selectedIds}
      skipUnlockRef={skipUnlockRef}
      tableName={tableName}
    />
  }, [allData, setRefetch, encryptionFlagCompData, leap_transaction_list678d4Props?.selectedIds]);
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

    if (leap_transaction_list678d4Props.filterInitalLoad) return;

    const filterControllers = leap_transaction_list678d4Props.filterControllers ?? {};
    const jsonEntry = (filterData as any[]).find((e: any) => e['leap_transaction_list678d4']);
    const requiredKeys: string[] = jsonEntry
      ? Object.keys(jsonEntry['leap_transaction_list678d4']).filter((k: string) => jsonEntry['leap_transaction_list678d4'][k] === false)
      : [];

    if (requiredKeys.length === 0) {
      UpdatedDataHandle(leap_transaction_list678d4Props.filterProps);
      return;
    }

    const allReady = requiredKeys.every((k: string) => filterControllers[k] === true);
    if (!allReady) return;
    
    skipNextFilterPropsRef.current = true;
    setleap_transaction_list678d4Props((prev: any) => ({ ...prev, filterInitalLoad: true }));
    UpdatedDataHandle(leap_transaction_list678d4Props.filterProps);

  }, [
    leap_transaction_list678d4Props.filterControllers,
    DFkeyAndRule
  ])

  useEffect(() => {
    if (skipNextFilterPropsRef.current) {
      skipNextFilterPropsRef.current = false;
      return;
    }
    if (!leap_transaction_list678d4Props.filterInitalLoad) return;
    if (!DFkeyAndRule?.dfKey) return;
    UpdatedDataHandle(leap_transaction_list678d4Props.filterProps);
  }, [
    leap_transaction_list678d4Props.filterProps
  ])

  useEffect(() => {
  console.log("search filter changed")
  const payload = JSON.stringify(leap_transaction_list678d4Props.searchFilter ?? {});
  if (!refreshInitRef.current) {
    prevSearchFilterRef.current = payload;
    return;
  }
  // if (prevSearchFilterRef.current === payload) return;
  prevSearchFilterRef.current = payload;
  const searchParams = nullFilter(leap_transaction_list678d4Props.searchFilter) || {};
  fetchData(1, paginationData.pageSize || 10, searchParams, DFkeyAndRule, DFkeyAndRule?.isRulePresent, true, filterPropsData, filterPropsData ? true : false);
}, [leap_transaction_list678d4Props.searchFilter])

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
    if(leap_transaction_list678d4Props?.itsrefreshElementtriggered==true)
    {

      effectiveFilterProps = []
      setleap_transaction_list678d4Props((pre:any)=>({
        ...pre,
        itsrefreshElementtriggered:false,
      }));
    }
    fetchData(paginationData.page , paginationData.pageSize,{},DFkeyAndRule,DFkeyAndRule?.isRulePresent,true,effectiveFilterProps,effectiveFilterProps?true:false);
    setLoading(false)
  }
  
  // Handle clearData flag - clears table without re-fetching
  useEffect(() => {
    if (leap_transaction_list678d4Props?.clearData === true) {
      setleap_transaction_list678d4([]);
      setAllDataObject([]);
      setAllData([]);
      setTableData([]);
      setSelectedPaginationData([]);
      setLockedData((pre:any) => ({...pre, data:[]}));
      setleap_transaction_list678d4Props((pre:any) => ({...pre, clearData: false, selectedIds: []}));
      setPaginationData((pre:any) => ({...pre, total: 0}));
    }
  }, [leap_transaction_list678d4Props?.clearData])
  useEffect(() => {
    if (!refreshInitRef.current) {
      refreshInitRef.current = true;
      return;
    }
    if(paginationData?.page != 0 && paginationData?.pageSize != 0 && DFkeyAndRule?.dfKey!=''){
      (async () => {
      let filterData :any[] =[];
      if(dashboard_v1Props.length > 0){
        for(let i=0;i< dashboard_v1Props.length;i++){
          if(dashboard_v1Props[i].DFDkey == "CK:CT006:FNGK:AF:FNK:DF-DFD:CATK:LAP:AFGK:LEAP:AFK:dashboardList:AFVK:v1"){
            let temp=structuredClone(dashboard_v1Props[i])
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
    setleap_transaction_list678d4Props((pre:any)=>({...pre, selectedIds:[]}))
    setSelectedPaginationData([])
    setAllDataObject([])
  }, [leap_transaction_list678d4Props?.refresh])


  const handlePrimaryTable = () => {
    let findData = leap_transaction_list678d4Props?.selectedIds[leap_transaction_list678d4Props?.selectedIds?.length-1]
    if(Array.isArray(leap_transaction_list678d4) && leap_transaction_list678d4.length>0)
    {
      let data = leap_transaction_list678d4.find((data:any)=>(data?.cust_accounts_id==findData))||{}
      setPrimaryTableData({
        ...primaryTableData,
        primaryKey: "cust_accounts_id",
        value: data["cust_accounts_id"],
        parentData: data
      })
    }
  }
  useEffect(() => {
    if (leap_transaction_list678d4Props?.selectedIds?.length != 0) handlePrimaryTable()
    if (leap_transaction_list678d4Props?.selectedIds?.length == 0){
      handleOnRowClick({},leap_transaction_list678d4Props?.selectedIds)
    }
  }, [leap_transaction_list678d4Props?.selectedIds])


      async function handleConfirmOnRowClick(){
      }
  const handleAssetPageReady = () => {
    setAssetDataReady(true);
    setIsProcessing(false);
  }
  const handleOnRowClick=async(data?:any,ids?:any)=>{
      let index =-1
      let row:any = {}
      allData?.map((item:any,i:any)=>{
        if(item?.cust_accounts_id==data?.cust_accounts_id)
        {
          index=i
          row=item
        }
      })
  
    if(ids.length == 0){
    onButtonSecurityHandle(data)
    return
    }
    setleap_transaction_list678d4Props((pre:any)=>({...pre, selectedData:{...data,...row}, selectedIds:[row?.cust_accounts_id]}))  
    onButtonSecurityHandle(data)
    let copyFormhandlerData :any = {}
      // eventEmitter
        let uf_getPFDetails:any={
          key: "CK:CT006:FNGK:AF:FNK:PF-PFD:CATK:LAP:AFGK:LEAP:AFK:documentsRequiredFlow:AFVK:v1|a61f3235c67048ea9f75112b49c1426f"
        };
        let eventProperty :any = {
  "id": "decc493cb89b41f88b4535bfb40678d4",
  "type": "group",
  "name": "leap_transaction_list",
  "label": "leap_transaction_list",
  "sequence": 1,
  "children": [
    {
      "id": "decc493cb89b41f88b4535bfb40678d4.1.1",
      "type": "eventNode",
      "name": "onRowClick",
      "label": "onRowClick",
      "sequence": "1.1",
      "children": [
        {
          "id": "decc493cb89b41f88b4535bfb40678d4.1.1.1",
          "eventContext": "rise",
          "value": "",
          "type": "handlerNode",
          "name": "eventEmitter",
          "label": "eventEmitter",
          "sequence": "1.1.1",
          "children": [
            {
              "id": "decc493cb89b41f88b4535bfb40678d4.1.1.1.1",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "showArtifact",
              "label": "showArtifact",
              "sequence": "1.1.1.1",
              "children": [
                {
                  "id": "89aab3c10acd4f2084a6edd1bd6aaa47.1.1.1.1.1",
                  "value": "",
                  "type": "screen",
                  "name": "review.v1",
                  "label": "review.v1|Root",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:review:AFVK:v1",
                  "elementType": "",
                  "groupType": "",
                  "sequence": "1.1.1.1.1",
                  "children": []
                }
              ],
              "hlr": {
                "params": [
                  {
                    "name": "Filter Conditions",
                    "_type": "array",
                    "_empty": true,
                    "items": [
                      {
                        "name": "DFD Key",
                        "_type": "asyncSelection",
                        "selectionList": [],
                        "value": "",
                        "enabled": true,
                        "_payload": {
                          "key": "",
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
                                      "selectionList": [],
                                      "value": {},
                                      "enabled": true
                                    },
                                    "filterValue": {
                                      "name": "filterValue",
                                      "_type": "comboBox",
                                      "selectionList": [],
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
              "id": "decc493cb89b41f88b4535bfb40678d4.1.1.1.2",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "copyFormData",
              "label": "copyFormData",
              "sequence": "1.1.1.2",
              "children": [
                {
                  "id": "8ce043161255474e8f0341136925c4b1.1.1.1.2.1",
                  "value": "",
                  "type": "screen",
                  "name": "review.v1|review_mani_group",
                  "label": "review.v1|review_mani_group",
                  "key": "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:review:AFVK:v1|review_mani_group",
                  "elementType": "group",
                  "groupType": "group",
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
            "CK:CT006:FNGK:AF:FNK:PF-PFD:CATK:LAP:AFGK:LEAP:AFK:documentsRequiredFlow:AFVK:v1|a61f3235c67048ea9f75112b49c1426f"
          ]
        }
      ]
    }
  ]
};
        const eventDetails : any = await eventFunction(eventProperty);
        const eventDetailsArray = eventDetails[0];
        let sourceId : string = "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1";
        sourceId+= "|"+"decc493cb89b41f88b4535bfb40678d4";
        const pathIds = SourceIdFilter(eventProperty,"1.1.1");
        let sourceIdNewPath : string = "CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:dashboard:AFVK:v1"+"|"+eventProperty.id;
        pathIds.map((ele:any,id:number)=>{
          if(id!=pathIds.length-1)
          {
            sourceIdNewPath=sourceIdNewPath+"|"+ele
          }
        })
        for (let k = 0; k < eventDetailsArray.length; k++) {
          if (
            eventDetailsArray[k].type === 'handlerNode' &&
            eventDetailsArray[k].name === 'eventEmitter'
          ) {
            if (
              eventDetailsArray[k].targetKey &&
              eventDetailsArray[k].targetKey.length > 0
            ) {
              uf_getPFDetails= {
              key:eventDetailsArray[k].targetKey[0],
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
      
      if (!uf_getPFDetails.key) {
        throw new Error('Please check PF configuration')
      }

      // Initiate PF
      const uf_initiatePfBody:uf_initiatePfDto={
        key:uf_getPFDetails.key,
        sourceId:sourceIdNewPath
      };

      if (encryptionFlagCont) {
        uf_initiatePfBody["dpdKey"] = encryptionDpd;
        uf_initiatePfBody["method"] = encryptionMethod;
      };

      const uf_initiatePf = await AxiosService.post("/UF/InitiatePF",uf_initiatePfBody,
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

    const ifoData = nullFilter({...data, ...nullFilter(oald_groupa89e9), ...nullFilter(oald_card_groupbf18c), ...nullFilter(dynamicactions942d2), ...nullFilter(main_groupa2429) });
      // Call IFO
      const uf_ifoBody:uf_ifoDto={
        formData: ifoData,
        key:uf_getPFDetails.key,
        groupId:"decc493cb89b41f88b4535bfb40678d4",
        controlId:"decc493cb89b41f88b4535bfb40678d4"
      };

      if (encryptionFlagCont) {
        uf_ifoBody["dpdKey"] = encryptionDpd;
        uf_ifoBody["method"] = encryptionMethod;
      } 

      const uf_ifo = await AxiosService.post('/UF/ifo', uf_ifoBody, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      })

      if (uf_ifo?.data?.error == true) {
        toast(uf_ifo?.data?.errorDetails?.message, 'danger')
        return
      }

      // eventEmitter
      const { key, nodeId } = uf_initiatePf.data.nodeProperty || {};
      const  te_eventEmitterBody: te_eventEmitterDto = {
          key: key,
          nodeId: nodeId,
          data:{...uf_ifo?.data },
          event : uf_initiatePf.data.eventProperty?.source?.status,
          sourceId : uf_initiatePf.data.eventProperty?.sourceId,
          controlName: "leap_transaction_list",
      };

      if (leap_transaction_list678d4Props.ssKey !== '' && leap_transaction_list678d4Props.ssKey !== undefined) {
        te_eventEmitterBody["ssKey"] = leap_transaction_list678d4Props.ssKey;
      } 
      if (encryptionFlagCont) {
        te_eventEmitterBody["dpdKey"] = encryptionDpd;
        te_eventEmitterBody["method"] = encryptionMethod;
      }
            
      const te_eventEmitter = await AxiosService.post(
        '/te/eventEmitter',
        te_eventEmitterBody,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (te_eventEmitter?.data?.error == true) {
        toast(te_eventEmitter?.data?.errorDetails?.message, 'danger')
        throw te_eventEmitter?.data?.errorDetails?.message
      }
    // show as profile code
    let filterProps3: any =  [];
      let filterData3 = await getFilterProps(filterProps3,{...oald_groupa89e9,...oald_card_groupbf18c,...dynamicactions942d2,...main_groupa2429,...leap_transaction_list678d4});
    setreview_v1Props([...filterData3 ]);
      skipUnlockRef.current = true
      routes.push(getRouteScreenDetails('CK:CT006:FNGK:AF:FNK:UF-UFW:CATK:LAP:AFGK:LEAP:AFK:review:AFVK:v1', 'review_v1'));

              // copyFormData for group
    setreview_mani_group5c4b1({...te_eventEmitter?.data?.data});
  }

  // selectFirstRecord auto-selects the first row, but the bindtran mappings live in
  // handleOnRowClick - run it for that row once the fetched data is in state.
  useEffect(() => {
    const pendingUuid = selectFirstRecordPendingRef.current
    if (pendingUuid == null) return
    if (!allData?.length || !allDataObject?.length || !translatedColumns?.length) return
    const row = allDataObject.find((item: any) => item?.cust_accounts_id == pendingUuid)
    if (!row) return
    const lockRows = latestLockStateRef.current?.leap_transaction_list678d4
    if (!Array.isArray(lockRows) || !lockRows.some((item: any) => item?.cust_accounts_id == pendingUuid)) return
    if (!latestLockStateRef.current?.allData?.some((item: any) => item?.cust_accounts_id == pendingUuid)) return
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
      if(leap_transaction_list678d4?.length==0)
      {
        eventBus.emit(parentTrigger, { message: "no data" });
        return
      }
      if(forEvent=="next"&&leap_transaction_list678d4?.at((+currectIndex)+1))
      {
        const newIndex = (+currectIndex)+1;
        allState[setData](leap_transaction_list678d4?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: leap_transaction_list678d4?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      }
      if(forEvent=="previous"&&((+currectIndex)-1)>=0&&leap_transaction_list678d4?.at((+currectIndex)-1))
      {
        const newIndex = (+currectIndex)-1;
        allState[setData](leap_transaction_list678d4?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: leap_transaction_list678d4?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      } 
    }
    }else{
    if(forEvent&&setData)
    {
      if(leap_transaction_list678d4?.length==0)
      {
        eventBus.emit(parentTrigger, { message: "no data" });
        return
      }
      if(forEvent=="next"&&leap_transaction_list678d4?.at((+currectIndex)+1))
      {
        const newIndex = (+currectIndex)+1;
        allState[setData](leap_transaction_list678d4?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: leap_transaction_list678d4?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      }
      if(forEvent=="previous"&&((+currectIndex)-1)>=0&&leap_transaction_list678d4?.at((+currectIndex)-1))
      {
        const newIndex = (+currectIndex)-1;
        allState[setData](leap_transaction_list678d4?.at(newIndex))
        eventBus.emit(parentTrigger, { index: newIndex, data: leap_transaction_list678d4?.at(newIndex) ,currectPage:paginationData?.page});
        return newIndex
      } 
    }
    }
    
  }

  //////
  ////
  if (leap_transaction_list678d4?.isHidden) {
    return <></>
  }
  return(
    <div className='w-full h-full'>
          <div
            className=' w-full h-full flex flex-row'
            id={"decc493cb89b41f88b4535bfb40678d4"}  onClick={(e:any) => {
              bindPreviousAndNext(e?.target?.dataset?.currectIndex,e?.target?.dataset?.forEvent,e?.target?.dataset?.setData,e?.target?.dataset?.parentTrigger,e?.target?.dataset?.currectPage)
            }}         
          >
            <Table
              className=""
              data={Array.isArray(allDataObject) && translatedColumns?.length ? allDataObject : []}
              columns={translatedColumns}
              primaryKey="cust_accounts_id"
              edgePadding={true}
              tableActions={true}
              disable={disable}
              selectedIds={leap_transaction_list678d4Props?.selectedIds}  
              onSelectionChange={setLockMode} 
              renderRowActions={RowAction}
              wordWrap={true}
              loading={loading}
              onRowClick={handleOnRowClick}
              isRowclick={true}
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

export default Tableleap_transaction_list
