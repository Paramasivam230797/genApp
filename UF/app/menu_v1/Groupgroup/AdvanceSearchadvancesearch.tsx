'use client'




import React, { useState,useContext,useEffect } from 'react'
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { Modal } from "@/components/Modal";
import { Text } from "@/components/Text";
import { AdvancedSearch } from '@/components/AdvancedSearch';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import i18n from '@/app/components/i18n';
import decodeToken from '@/app/components/decodeToken';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useRouter } from 'next/navigation';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { useGlobal } from '@/context/GlobalContext'
import getErrorMessage from '@/app/utils/errorMessage';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import * as v from 'valibot';
///////////////
////////////

const AdvancedSearchadvancesearch = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {  
  const { token } = useGlobal();
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const actionDetails : any = {
  "action": {
    "lock": {
      "lockMode": "",
      "name": "",
      "ttl": ""
    },
    "stateTransition": {
      "sourceQueue": "",
      "sourceStatus": "",
      "targetQueue": "",
      "targetStatus": ""
    },
    "pagination": {
      "page": "1",
      "count": "10"
    },
    "encryption": {
      "isEnabled": false,
      "selectedDpd": "",
      "encryptionMethod": ""
    },
    "events": {}
  },
  "code": "",
  "rule": {},
  "events": {
    "NDS": [
      {
        "id": "544191db7e3e4dc19d51c56d86cf7214",
        "type": "controlNode",
        "position": {
          "x": -36.673883312385925,
          "y": -64.66297415767907
        },
        "data": {
          "nodeId": "544191db7e3e4dc19d51c56d86cf7214",
          "nodeName": "advancesearch",
          "nodeType": "advancesearch",
          "events": [
            {
              "name": "onSubmit",
              "rise": [
                {
                  "key": "copyFormData",
                  "label": "copyFormData",
                  "listenerType": "type1"
                },
                {
                  "key": "searchFilter",
                  "label": "searchFilter",
                  "listenerType": "type1"
                },
                {
                  "key": "closeHandler",
                  "label": "closeHandler",
                  "listenerType": "type1"
                }
              ],
              "riseListen": [
                {
                  "key": "copyFormData",
                  "label": "copyFormData",
                  "listenerType": "type2"
                },
                {
                  "key": "searchFilter",
                  "label": "searchFilter",
                  "listenerType": "type2"
                }
              ],
              "self": [],
              "enabled": true
            }
          ],
          "label": "advancesearch",
          "children": [
            "544191db7e3e4dc19d51c56d86cf7214.1.1"
          ],
          "sequence": 1,
          "nodeProperty": {}
        },
        "width": 55,
        "height": 29,
        "positionAbsolute": {
          "x": -36.6764137413284,
          "y": -64.66435236432244
        }
      },
      {
        "id": "544191db7e3e4dc19d51c56d86cf7214.1.1.1",
        "type": "handlerNode",
        "label": "searchFilter",
        "eventContext": "riseListen",
        "position": {
          "x": 52.02612052555013,
          "y": -29.77530200294273
        },
        "data": {
          "label": "searchFilter",
          "eventContext": "riseListen",
          "value": "",
          "sequence": "1.1.1",
          "parentId": "544191db7e3e4dc19d51c56d86cf7214.1.1",
          "children": [
            "1fdcf93ad7fd482494996084d4f51905.1.1.1.1"
          ]
        },
        "width": 51,
        "height": 45,
        "positionAbsolute": {
          "x": 52.024188386559715,
          "y": -29.77297917745666
        }
      },
      {
        "id": "1fdcf93ad7fd482494996084d4f51905.1.1.1.1",
        "type": "screen",
        "elementType": "group",
        "groupType": "table",
        "key": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:advanceSearch:AFVK:v1|mytable",
        "position": {
          "x": 36.921366126051815,
          "y": 65.00437206430631
        },
        "data": {
          "label": "advanceSearch.v1|mytable",
          "sequence": "1.1.1.1",
          "parent": "544191db7e3e4dc19d51c56d86cf7214",
          "children": [],
          "nodeProperty": {},
          "name": "advanceSearch.v1|mytable",
          "nodeLabel": "",
          "parentId": "544191db7e3e4dc19d51c56d86cf7214.1.1.1"
        },
        "width": 83,
        "height": 53,
        "positionAbsolute": {
          "x": 36.92441287273404,
          "y": 65.00646560068388
        }
      },
      {
        "id": "544191db7e3e4dc19d51c56d86cf7214.1.1",
        "type": "eventNode",
        "position": {
          "x": -51.796024435677744,
          "y": 30.120409419962083
        },
        "data": {
          "label": "onSubmit",
          "sequence": "1.1",
          "parent": "544191db7e3e4dc19d51c56d86cf7214",
          "children": [
            "544191db7e3e4dc19d51c56d86cf7214.1.1.1"
          ],
          "nodeProperty": {}
        },
        "className": "_node_1qffi_1",
        "width": 100,
        "height": 100,
        "positionAbsolute": {
          "x": -51.79360573540592,
          "y": 30.11880984332515
        }
      }
    ],
    "NDE": [
      {
        "style": {
          "stroke": "#a9a9a9"
        },
        "id": "544191db7e3e4dc19d51c56d86cf7214->544191db7e3e4dc19d51c56d86cf7214.1.1",
        "source": "544191db7e3e4dc19d51c56d86cf7214",
        "type": "straight",
        "target": "544191db7e3e4dc19d51c56d86cf7214.1.1",
        "animated": true
      },
      {
        "id": "544191db7e3e4dc19d51c56d86cf7214.1.1.1->1fdcf93ad7fd482494996084d4f51905.1.1.1.1",
        "source": "544191db7e3e4dc19d51c56d86cf7214.1.1.1",
        "type": "straight",
        "target": "1fdcf93ad7fd482494996084d4f51905.1.1.1.1"
      },
      {
        "id": "544191db7e3e4dc19d51c56d86cf7214.1.1->544191db7e3e4dc19d51c56d86cf7214.1.1.1",
        "source": "544191db7e3e4dc19d51c56d86cf7214.1.1",
        "type": "straight",
        "target": "544191db7e3e4dc19d51c56d86cf7214.1.1.1"
      }
    ],
    "NDP": {},
    "layoutMode": "default",
    "dagreDirection": "TB",
    "eventSummary": {
      "id": "544191db7e3e4dc19d51c56d86cf7214",
      "type": "advancesearch",
      "name": "advancesearch",
      "label": "advancesearch",
      "sequence": 1,
      "children": [
        {
          "id": "544191db7e3e4dc19d51c56d86cf7214.1.1",
          "type": "eventNode",
          "name": "onSubmit",
          "label": "onSubmit",
          "sequence": "1.1",
          "children": [
            {
              "id": "544191db7e3e4dc19d51c56d86cf7214.1.1.1",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "searchFilter",
              "label": "searchFilter",
              "sequence": "1.1.1",
              "children": [
                {
                  "id": "1fdcf93ad7fd482494996084d4f51905.1.1.1.1",
                  "type": "screen",
                  "name": "advanceSearch.v1|mytable",
                  "label": "advanceSearch.v1|mytable",
                  "key": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:advanceSearch:AFVK:v1|mytable",
                  "elementType": "group",
                  "groupType": "table",
                  "sequence": "1.1.1.1",
                  "children": []
                }
              ]
            }
          ]
        }
      ]
    }
  },
  "mapper": [
    {
      "sourceKey": [
        "CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1|609531a082a0477781d8887e082b2dab|responses.200.content.application/json.schema.items.properties.name",
        "CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1|609531a082a0477781d8887e082b2dab|responses.200.content.application/json.schema.items.properties.code",
        "CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1|609531a082a0477781d8887e082b2dab|responses.200.content.application/json.schema.items.properties.trs_created_date"
      ],
      "targetKey": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:advanceSearch:AFVK:v1|ac3b0b83f0a048c1956a361ba62b437a|544191db7e3e4dc19d51c56d86cf7214"
    }
  ],
  "dfdKey": "CK:CT001:FNGK:AF:FNK:DF-DFD:CATK:TGW01:AFGK:TGW002:AFK:mytable_DFD:AFVK:v1:",
  "schemaData": {
    "name": {
      "type": "string",
      "example": "string"
    },
    "code": {
      "type": "string",
      "example": "string"
    },
    "trs_created_date": {
      "format": "date-time",
      "type": "string",
      "example": "datetime"
    }
  },
  "dataType": "string"
}
  const decodedTokenObj:any = decodeToken(token);
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const toast : Function = useInfoMsg()
  const keyset : Function = i18n.keyset("language");
  const [allCode,setAllCode]=useState<string>("");
  const [dfdKey,setDfdKey]=useState<any>([]);
  const [pageSize, setPageSize] = useState<number>(10);
  const [count, setCount] = useState<number>(1);
  const [searchFields,setSearchFields]=useState<any>([]);
  const [searchFilters,setSearchFilters]=useState<any>([]);
  let schemaArray :string[] =[];
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, any>>({name:'name',type:"text"})
  const routes: AppRouterInstance = useRouter()
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData?.method;
   //another screen
  const {groupb437a, setgroupb437a}= useContext(TotalContext) as TotalContextProps;
  const {groupb437aProps, setgroupb437aProps}= useContext(TotalContext) as TotalContextProps;
  const {advancesearchf7214, setadvancesearchf7214}= useContext(TotalContext) as TotalContextProps;
  const {textinputa4496, settextinputa4496}= useContext(TotalContext) as TotalContextProps;
  const {button382c0, setbutton382c0}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905, setmytable51905}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905Props, setmytable51905Props}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73, setcujstomgroup76a73}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73Props, setcujstomgroup76a73Props}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67e, sethierarchytable3b67e}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67eProps, sethierarchytable3b67eProps}= useContext(TotalContext) as TotalContextProps;
  

  // Validation  
    const [error, setError] = useState<string>('');

  const handleSubmit = async(e: any) => {
    let code:string=allCode;
     if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = groupb437a,
        codeStates['setgroup'] = setgroupb437a,
        codeStates['groupb437a'] = groupb437aProps,
        codeStates['setgroupb437a'] = setgroupb437aProps,
        codeStates['advancesearch'] = advancesearchf7214,
        codeStates['setadvancesearch'] = setadvancesearchf7214,
        codeStates['textinput'] = textinputa4496,
        codeStates['settextinput'] = settextinputa4496,
        codeStates['button'] = button382c0,
        codeStates['setbutton'] = setbutton382c0,
        codeStates['mytable'] = mytable51905,
        codeStates['setmytable'] = setmytable51905,
        codeStates['mytable51905'] = mytable51905Props,
        codeStates['setmytable51905'] = setmytable51905Props,
        codeStates['cujstomgroup'] = cujstomgroup76a73,
        codeStates['setcujstomgroup'] = setcujstomgroup76a73,
        codeStates['cujstomgroup76a73'] = cujstomgroup76a73Props,
        codeStates['setcujstomgroup76a73'] = setcujstomgroup76a73Props,
        codeStates['hierarchytable'] = hierarchytable3b67e,
        codeStates['sethierarchytable'] = sethierarchytable3b67e,
        codeStates['hierarchytable3b67e'] = hierarchytable3b67eProps,
        codeStates['sethierarchytable3b67e'] = sethierarchytable3b67eProps,
        codeExecution(code,codeStates);
    }  
     try{
      setIsProcessing(true);
        let copyFormhandlerData :any = {}
      let dstKey= dfdKey 
      dstKey=dstKey?.replace(":AFC:",":AFCP:").replace(":AF:",":AFP:").replace(":DF-DFD:",":DF-DST:"); 
      let searchParams=e
      // searchFilter for riseListen
        setmytable51905Props((pre:any) => ({...pre, searchFilter:searchParams}))

    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }

  async function handleConfirmOnSubmit(){
  }
  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "ac3b0b83f0a048c1956a361ba62b437a",
        "544191db7e3e4dc19d51c56d86cf7214"
      );
      setAllCode(orchestrationData?.data?.code);
      setDfdKey(orchestrationData?.data?.dfdKey);
      setPageSize(orchestrationData.data?.action.pagination?.page);
      setCount(orchestrationData.data?.action.pagination?.count);

      const sourceKeys: string[] = orchestrationData?.data?.mapper?.[0]?.sourceKey ?? [];
      const schemaProperties: Record<string, any> =
        orchestrationData?.data?.schemaData?.[0]?.schema
          ?.responses?.['200']?.content?.['application/json']
          ?.schema?.items?.properties ?? {};

      const fields = sourceKeys.map((key: string) => {
        const parts = key.split('|');
        const propPath = parts[parts.length - 1];
        const fieldName = propPath.split('.').pop() ?? propPath;
        const prop = schemaProperties[fieldName] ?? {};
        const dataType: 'string' | 'number' | 'date' =
          prop.format === 'date-time' ? 'date' :
          prop.type === 'number' || prop.type === 'integer' ? 'number' : 'string';
        return { controllerName: fieldName, dataType, label: fieldName };
      });
      
      setSearchFields(fields);
    }
    catch(err)
    {
      console.log(err);
    }
  }

  useEffect(()=>{
      handleMapperValue();
  },[validateRefetch.value])

  useEffect(() => {
  if(dfd_mytable_dfd_v1Props?.setSearchFilters && dfd_mytable_dfd_v1Props?.data)
  {
    if(Array.isArray(dfd_mytable_dfd_v1Props.data) && dfd_mytable_dfd_v1Props.data.length > 0){
      setgroupb437a((pre:any)=>({...pre,name:dfd_mytable_dfd_v1Props.data[0]?.name}));
    }
  }
  },[dfd_mytable_dfd_v1Props?.setSearchFilters])
  if (advancesearchf7214?.isHidden) {
    return <></>
  }
  return (   
    <div  
      style={{gridColumn: `6 / 24`,gridRow: `11 / 88`, gap:``, height: `100%`, overflow: 'auto', display: 'flex', flexDirection: 'column'}} >
        {isRequredData && <span style={{ color: 'red' }}>*</span>}
      <div style={{ flex: 1, minHeight: 0 }}>
      <AdvancedSearch
        data={searchFields}
        value={searchFilters}
        onChange={(filters) => {
            return setSearchFilters(filters);
        }}
        onSubmit={(filters) => {
          console.log("🚀 ~ AdvancedSearch ~ submit:", JSON.stringify(filters));
          setSearchFilters(filters);
          handleSubmit(filters);
        }}
        className=""
        label={keyset("")}
         disabled= {advancesearchf7214?.isDisabled ? true : false}
      />
      </div>
    </div> 
  )
}

export default AdvancedSearchadvancesearch
