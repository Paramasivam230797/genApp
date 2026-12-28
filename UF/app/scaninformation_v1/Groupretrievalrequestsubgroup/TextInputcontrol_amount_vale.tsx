'use client'




import React, { useState,useContext,useEffect, useRef } from 'react'
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { Modal } from "@/components/Modal";
import { Text } from "@/components/Text";
import { TextInput } from '@/components/TextInput';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import i18n from '@/app/components/i18n';
import decodeToken from '@/app/components/decodeToken';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import { useRouter } from 'next/navigation';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { nullFilter } from '@/app/utils/nullDataFilter';
import getErrorMessage from '@/app/utils/errorMessage';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import * as v from 'valibot';
///////////////
////////////

const TextInputcontrol_amount_vale = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData,groupIndex}:any) => {  
  const { token } = useGlobal();
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const allState:any = useContext(TotalContext) as TotalContextProps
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
        "id": "70172f572d37705be990937dfd128be5",
        "type": "controlNode",
        "position": {
          "x": -73.49372523528343,
          "y": -12.443131995879304
        },
        "data": {
          "nodeId": "70172f572d37705be990937dfd128be5",
          "nodeName": "control_amount_vale",
          "nodeType": "textinput",
          "events": [
            {
              "name": "onChange",
              "rise": [
                {
                  "key": "getValueFromMemory",
                  "label": "getValueFromMemory",
                  "listenerType": "type1"
                },
                {
                  "key": "hasDataHandler",
                  "label": "hasDataHandler",
                  "listenerType": "type1"
                },
                {
                  "key": "eventEmitter",
                  "label": "eventEmitter",
                  "listenerType": "type1"
                },
                {
                  "key": "refreshScreen",
                  "label": "refreshScreen",
                  "listenerType": "type1"
                },
                {
                  "key": "setValueToMemory",
                  "label": "setValueToMemory",
                  "listenerType": "type1"
                },
                {
                  "key": "confirmMsg",
                  "label": "confirmMsg",
                  "listenerType": "type1"
                },
                {
                  "key": "refreshElement",
                  "label": "refreshElement",
                  "listenerType": "type2"
                },
                {
                  "key": "clearHandler",
                  "label": "clearHandler",
                  "listenerType": "type2"
                },
                {
                  "key": "infoMsg",
                  "label": "infoMsg",
                  "listenerType": "type1"
                }
              ],
              "riseListen": [
                {
                  "key": "getFormData",
                  "label": "getFormData",
                  "listenerType": "type2"
                },
                {
                  "key": "triggerButtonClick",
                  "label": "triggerButtonClick",
                  "listenerType": "type1"
                },
                {
                  "key": "copyFormData",
                  "label": "copyFormData",
                  "listenerType": "type2"
                },
                {
                  "key": "showComponentAsPopup",
                  "label": "showComponentAsPopup",
                  "listenerType": "type2"
                },
                {
                  "key": "selectFirstRecord",
                  "label": "selectFirstRecord",
                  "listenerType": "type1"
                },
                {
                  "key": "resetSelection",
                  "label": "resetSelection",
                  "listenerType": "type1"
                },
                {
                  "key": "hideElement",
                  "label": "hideElement",
                  "listenerType": "type2"
                },
                {
                  "key": "showElement",
                  "label": "showElement",
                  "listenerType": "type2"
                },
                {
                  "key": "refreshElement",
                  "label": "refreshElement",
                  "listenerType": "type2"
                },
                {
                  "key": "disableElement",
                  "label": "disableElement",
                  "listenerType": "type2"
                },
                {
                  "key": "enableElement",
                  "label": "enableElement",
                  "listenerType": "type2"
                },
                {
                  "key": "clearHandler",
                  "label": "clearHandler",
                  "listenerType": "type2"
                },
                {
                  "key": "showArtifactAsModal",
                  "label": "showArtifactAsModal",
                  "listenerType": "type2"
                },
                {
                  "key": "showArtifact",
                  "label": "showArtifact",
                  "listenerType": "type2"
                },
                {
                  "key": "triggerElement",
                  "label": "triggerElement",
                  "listenerType": "type2"
                }
              ],
              "self": [],
              "enabled": true
            },
            {
              "name": "onBlur",
              "rise": [
                {
                  "key": "getValueFromMemory",
                  "label": "getValueFromMemory",
                  "listenerType": "type1"
                },
                {
                  "key": "hasDataHandler",
                  "label": "hasDataHandler",
                  "listenerType": "type1"
                },
                {
                  "key": "eventEmitter",
                  "label": "eventEmitter",
                  "listenerType": "type1"
                },
                {
                  "key": "refreshScreen",
                  "label": "refreshScreen",
                  "listenerType": "type1"
                },
                {
                  "key": "setValueToMemory",
                  "label": "setValueToMemory",
                  "listenerType": "type1"
                },
                {
                  "key": "confirmMsg",
                  "label": "confirmMsg",
                  "listenerType": "type1"
                },
                {
                  "key": "refreshElement",
                  "label": "refreshElement",
                  "listenerType": "type2"
                },
                {
                  "key": "clearHandler",
                  "label": "clearHandler",
                  "listenerType": "type2"
                },
                {
                  "key": "infoMsg",
                  "label": "infoMsg",
                  "listenerType": "type1"
                }
              ],
              "riseListen": [
                {
                  "key": "getFormData",
                  "label": "getFormData",
                  "listenerType": "type2"
                },
                {
                  "key": "triggerButtonClick",
                  "label": "triggerButtonClick",
                  "listenerType": "type1"
                },
                {
                  "key": "copyFormData",
                  "label": "copyFormData",
                  "listenerType": "type2"
                },
                {
                  "key": "showComponentAsPopup",
                  "label": "showComponentAsPopup",
                  "listenerType": "type2"
                },
                {
                  "key": "selectFirstRecord",
                  "label": "selectFirstRecord",
                  "listenerType": "type1"
                },
                {
                  "key": "resetSelection",
                  "label": "resetSelection",
                  "listenerType": "type1"
                },
                {
                  "key": "hideElement",
                  "label": "hideElement",
                  "listenerType": "type2"
                },
                {
                  "key": "showElement",
                  "label": "showElement",
                  "listenerType": "type2"
                },
                {
                  "key": "refreshElement",
                  "label": "refreshElement",
                  "listenerType": "type2"
                },
                {
                  "key": "disableElement",
                  "label": "disableElement",
                  "listenerType": "type2"
                },
                {
                  "key": "enableElement",
                  "label": "enableElement",
                  "listenerType": "type2"
                },
                {
                  "key": "clearHandler",
                  "label": "clearHandler",
                  "listenerType": "type2"
                },
                {
                  "key": "showArtifactAsModal",
                  "label": "showArtifactAsModal",
                  "listenerType": "type2"
                },
                {
                  "key": "showArtifact",
                  "label": "showArtifact",
                  "listenerType": "type2"
                },
                {
                  "key": "triggerElement",
                  "label": "triggerElement",
                  "listenerType": "type2"
                }
              ],
              "self": [],
              "enabled": true
            }
          ],
          "label": "control_amount_vale",
          "children": [
            "70172f572d37705be990937dfd128be5.1.1"
          ],
          "sequence": 1,
          "nodeProperty": {}
        },
        "width": 60,
        "height": 25,
        "positionAbsolute": {
          "x": -73.56389496075568,
          "y": -12.150188702664307
        }
      },
      {
        "id": "70172f572d37705be990937dfd128be5.1.1.1",
        "type": "handlerNode",
        "label": "copyFormData",
        "eventContext": "riseListen",
        "position": {
          "x": -11.019697208037758,
          "y": 37.749943924246594
        },
        "data": {
          "label": "copyFormData",
          "eventContext": "riseListen",
          "value": "",
          "sequence": "1.1.1",
          "parentId": "70172f572d37705be990937dfd128be5.1.1",
          "children": [
            "86febbd1eb994d2b99a52106123325a6|4b58c38c868a47da85b1542e5ab9a06a.1.1.1.1"
          ],
          "nodeProperty": {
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
        },
        "width": 60,
        "height": 45,
        "positionAbsolute": {
          "x": -10.743764085390527,
          "y": 37.17632007978995
        }
      },
      {
        "id": "86febbd1eb994d2b99a52106123325a6|4b58c38c868a47da85b1542e5ab9a06a.1.1.1.1",
        "type": "screen",
        "elementType": "text",
        "groupType": "text",
        "key": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1|details_info|control_amount_text",
        "position": {
          "x": 73.1716680970895,
          "y": 39.60381975125563
        },
        "data": {
          "label": "batchScreenProcess.v1|details_info|control_amount_text",
          "sequence": "1.1.1.1",
          "parent": "70172f572d37705be990937dfd128be5",
          "children": [],
          "nodeProperty": {},
          "name": "batchScreenProcess.v1|details_info|control_amount_text",
          "nodeLabel": "|",
          "parentId": "70172f572d37705be990937dfd128be5.1.1.1"
        },
        "width": 60,
        "height": 67,
        "positionAbsolute": {
          "x": 73.12782780059403,
          "y": 40.09272947303429
        }
      },
      {
        "id": "70172f572d37705be990937dfd128be5.1.1",
        "type": "eventNode",
        "position": {
          "x": 16.775267486895498,
          "y": -65.67339071111182
        },
        "data": {
          "label": "onChange",
          "sequence": "1.1",
          "parent": "70172f572d37705be990937dfd128be5",
          "children": [
            "70172f572d37705be990937dfd128be5.1.1.1"
          ],
          "nodeProperty": {}
        },
        "className": "_node_1qffi_1",
        "width": 100,
        "height": 100,
        "positionAbsolute": {
          "x": 16.678305468400428,
          "y": -65.87400899052723
        }
      }
    ],
    "NDE": [
      {
        "style": {
          "stroke": "#a9a9a9"
        },
        "id": "70172f572d37705be990937dfd128be5->70172f572d37705be990937dfd128be5.1.1",
        "source": "70172f572d37705be990937dfd128be5",
        "type": "straight",
        "target": "70172f572d37705be990937dfd128be5.1.1",
        "animated": true
      },
      {
        "id": "70172f572d37705be990937dfd128be5.1.1.1->86febbd1eb994d2b99a52106123325a6|4b58c38c868a47da85b1542e5ab9a06a.1.1.1.1",
        "source": "70172f572d37705be990937dfd128be5.1.1.1",
        "type": "straight",
        "target": "86febbd1eb994d2b99a52106123325a6|4b58c38c868a47da85b1542e5ab9a06a.1.1.1.1"
      },
      {
        "id": "70172f572d37705be990937dfd128be5.1.1->70172f572d37705be990937dfd128be5.1.1.1",
        "source": "70172f572d37705be990937dfd128be5.1.1",
        "type": "straight",
        "target": "70172f572d37705be990937dfd128be5.1.1.1"
      }
    ],
    "NDP": {
      "70172f572d37705be990937dfd128be5.1.1.1": {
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
    },
    "layoutMode": "default",
    "dagreDirection": "TB",
    "eventSummary": {
      "id": "70172f572d37705be990937dfd128be5",
      "type": "textinput",
      "name": "control_amount_vale",
      "label": "control_amount_vale",
      "sequence": 1,
      "children": [
        {
          "id": "70172f572d37705be990937dfd128be5.1.1",
          "type": "eventNode",
          "name": "onChange",
          "label": "onChange",
          "sequence": "1.1",
          "children": [
            {
              "id": "70172f572d37705be990937dfd128be5.1.1.1",
              "eventContext": "riseListen",
              "value": "",
              "type": "handlerNode",
              "name": "copyFormData",
              "label": "copyFormData",
              "sequence": "1.1.1",
              "children": [
                {
                  "id": "86febbd1eb994d2b99a52106123325a6|4b58c38c868a47da85b1542e5ab9a06a.1.1.1.1",
                  "type": "screen",
                  "name": "batchScreenProcess.v1|details_info|control_amount_text",
                  "label": "batchScreenProcess.v1|details_info|control_amount_text",
                  "key": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1|details_info|control_amount_text",
                  "elementType": "text",
                  "groupType": "text",
                  "sequence": "1.1.1.1",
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
    }
  },
  "mapper": [],
  "dfdKey": "undefined:"
}
  const decodedTokenObj:any = decodeToken(token);
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const toast : Function = useInfoMsg()
  const keyset : Function = i18n.keyset("language");
  const [allCode,setAllCode]=useState<string>("");
  let schemaArray :string[] =[];
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, any>>({name:'control_amount_vale',type:"text"})
  const routes: AppRouterInstance = useRouter()
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData?.method;
   //another screen
  const {retrieval_req_admi006_maingroupb3001, setretrieval_req_admi006_maingroupb3001}= useContext(TotalContext) as TotalContextProps;
  const {retrieval_req_admi006_maingroupb3001Props, setretrieval_req_admi006_maingroupb3001Props}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48, setretrievalrequestsubgroup93f48}= useContext(TotalContext) as TotalContextProps;
  const {retrievalrequestsubgroup93f48Props, setretrievalrequestsubgroup93f48Props}= useContext(TotalContext) as TotalContextProps;
  const {currencyd650f, setcurrencyd650f}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_vale28be5, setcontrol_amount_vale28be5}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91b, setdynamicactions3e91b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions3e91bProps, setdynamicactions3e91bProps}= useContext(TotalContext) as TotalContextProps;
  const {control_amount_text9a06a, setcontrol_amount_text9a06a}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps;
  

  // Validation  
    const [error, setError] = useState<string>('');

  schemaArray = [
  "v.string()",
  "v.nonEmpty('This field is required.')"
] ;
    const schema : any  = v.pipe(    v.string(),
    v.nonEmpty('This field is required.'),
)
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

  const handleChange = async(e: any) => {
    if(e.target.value=="")
    {
      setIsRequredData(true)
    }else{
      setIsRequredData(false)
    }
      let validate:any;    
      setError('');
      setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:undefined}}));
    if(dynamicStateandType.type=="number"){
    setretrievalrequestsubgroup93f48((prev: any) => ({ ...prev, control_amount_vale: +e.target.value }));
    validate = v.safeParse(schema, +e.target.value);
    }
    else{
    setretrievalrequestsubgroup93f48((prev: any) => ({ ...prev, control_amount_vale: e.target.value }));
    validate = v.safeParse(schema, e.target.value);
    }
    const newInputValue = dynamicStateandType.type=="number" ? +e.target.value : e.target.value;
    let code:string=allCode;
     if (code != '') {
      let codeStates: any = {};
        codeStates['retrieval_req_admi006_maingroup'] = retrieval_req_admi006_maingroupb3001,
        codeStates['setretrieval_req_admi006_maingroup'] = setretrieval_req_admi006_maingroupb3001,
        codeStates['retrieval_req_admi006_maingroupb3001'] = retrieval_req_admi006_maingroupb3001Props,
        codeStates['setretrieval_req_admi006_maingroupb3001'] = setretrieval_req_admi006_maingroupb3001Props,
        codeStates['retrievalrequestsubgroup'] = retrievalrequestsubgroup93f48,
        codeStates['setretrievalrequestsubgroup'] = setretrievalrequestsubgroup93f48,
        codeStates['retrievalrequestsubgroup93f48'] = retrievalrequestsubgroup93f48Props,
        codeStates['setretrievalrequestsubgroup93f48'] = setretrievalrequestsubgroup93f48Props,
        codeStates['currency'] = currencyd650f,
        codeStates['setcurrency'] = setcurrencyd650f,
        codeStates['control_amount_vale'] = control_amount_vale28be5,
        codeStates['setcontrol_amount_vale'] = setcontrol_amount_vale28be5,
        codeStates['dynamicactions'] = dynamicactions3e91b,
        codeStates['setdynamicactions'] = setdynamicactions3e91b,
        codeStates['dynamicactions3e91b'] = dynamicactions3e91bProps,
        codeStates['setdynamicactions3e91b'] = setdynamicactions3e91bProps,
        codeStates['control_amount_text'] = control_amount_text9a06a,
        codeStates['setcontrol_amount_text'] = setcontrol_amount_text9a06a,
        codeStates['details_info'] = details_info325a6,
        codeStates['setdetails_info'] = setdetails_info325a6,
        codeStates['details_info325a6'] = details_info325a6Props,
        codeStates['setdetails_info325a6'] = setdetails_info325a6Props,
    codeExecution(code,codeStates);
    }  
    if(!validate?.success){
      return
    }
     try{
      setIsProcessing(true);
        let copyFormhandlerData :any = {}
            // copyFormData for controller
          //copyFormhandlerData variable store state and its value
          //UOmapperData have all node mapper source and targerv.and  its which we can use for dynamic node name  going to store batchScreenProcess.v1|details_info|control_amount_text
          if(dynamicStateandType.type=="number"){
            copyFormhandlerData["setdetails_info325a6"]={...copyFormhandlerData["setdetails_info325a6"],[UOmapperData['4b58c38c868a47da85b1542e5ab9a06a']['source']]: +e.target.value}
          }else{
            copyFormhandlerData["setdetails_info325a6"]={...copyFormhandlerData["setdetails_info325a6"],[UOmapperData['4b58c38c868a47da85b1542e5ab9a06a']['source']]: e.target.value}
          }
            if("setdetails_info325a6" in copyFormhandlerData){
        setdetails_info325a6((pre:any)=>({...pre,...copyFormhandlerData["setdetails_info325a6"]}) )
      }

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

  const handleValidate=async (e?:any) => {
      let validate:any
      if(retrievalrequestsubgroup93f48?.control_amount_vale == "" || retrievalrequestsubgroup93f48?.control_amount_vale == undefined){
      retrievalrequestsubgroup93f48.control_amount_vale = "";
     if(dynamicStateandType.type=="number"){
          validate = v.safeParse(schema, NaN);
        }
        else{
          validate = v.safeParse(schema, retrievalrequestsubgroup93f48?.control_amount_vale);
        }
        if(!validate.success){
          setError(validate?.issues[0]?.message);
          setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:"invalid"}}));
        }
    }else if(retrievalrequestsubgroup93f48?.control_amount_vale !== ""){
   if(dynamicStateandType.type=="number"){
          validate = v.safeParse(schema, +retrievalrequestsubgroup93f48?.control_amount_vale);
        }
        else{
          validate = v.safeParse(schema, retrievalrequestsubgroup93f48?.control_amount_vale);
        }
    if(!validate.success){
      setError(validate?.issues[0]?.message);
      setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:"invalid"}}));
    }else{
      setError('');
      setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:undefined}}));
    }
    }
    if(!validate?.success){
      return
    }
  }
  const handleBlur=async (e?:any) => {
      let validate:any
      if(retrievalrequestsubgroup93f48?.control_amount_vale == "" || retrievalrequestsubgroup93f48?.control_amount_vale == undefined){
      retrievalrequestsubgroup93f48.control_amount_vale = "";
     if(dynamicStateandType.type=="number"){
          validate = v.safeParse(schema, NaN);
        }
        else{
          validate = v.safeParse(schema, retrievalrequestsubgroup93f48?.control_amount_vale);
        }
        if(!validate.success){
          setError(validate?.issues[0]?.message);
          setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:"invalid"}}));
        }
    }else if(retrievalrequestsubgroup93f48?.control_amount_vale !== ""){
   if(dynamicStateandType.type=="number"){
          validate = v.safeParse(schema, +retrievalrequestsubgroup93f48?.control_amount_vale);
        }
        else{
          validate = v.safeParse(schema, retrievalrequestsubgroup93f48?.control_amount_vale);
        }
    if(!validate.success){
      setError(validate?.issues[0]?.message);
      setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:"invalid"}}));
    }else{
      setError('');
      setValidate((pre:any)=>({...pre,scanInformation_v1:{...pre?.scanInformation_v1,control_amount_vale:undefined}}));
    }
    }
    if(!validate?.success){
      return
    }

    try{
      setIsProcessing(true);
        let copyFormhandlerData :any = {}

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
  async function handleConfirmOnChange(){
  }
  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "93c575730e1c2c846a91292360c93f48",
        "70172f572d37705be990937dfd128be5"
      );
      // const orchestrationData: any = await AxiosService.post(
      //   '/UF/Orchestration',
      //   {
      //     key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:scanInformation:AFVK:v1",
      //     componentId: "93c575730e1c2c846a91292360c93f48",
      //     controlId: "70172f572d37705be990937dfd128be5",
      //     isTable: false,
      //     from:"TextInputcontrol_amount_vale",
      //     accessProfile:accessProfile
      //   },
      //   {
      //     headers: {
      //       Authorization: `Bearer ${token}`
      //     }
      //   }
      // )
      // if(orchestrationData?.data?.error == true){
       
      //   return
      // }
      setAllCode(orchestrationData?.data?.code);
      if (orchestrationData?.data?.dataType ==='integer' || orchestrationData?.data?.dataType ==='number') {
        setDynamicStateandType({name:'control_amount_vale', type: 'number'});
      }
      // if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='apinode'){
      // if(orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties){
      //   let type:any={name:'control_amount_vale',type:'text'};
      //   type={
      //     name:'control_amount_vale',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.control_amount_vale.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.control_amount_vale.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.control_amount_vale.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }else if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='dbnode'){
      //   if(orchestrationData?.data?.schemaData?.at(0)?.schema.properties){
      //   let type:any={name:'control_amount_vale',type:'text'};
      //   type={
      //     name:'control_amount_vale',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.properties.control_amount_vale.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.control_amount_vale.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.control_amount_vale.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }
    }
    catch(err)
    {
      console.log(err);
    }
  }
  const retrievalrequestsubgroup93f48Ref = useRef<any>(retrievalrequestsubgroup93f48);
  useEffect(() => { retrievalrequestsubgroup93f48Ref.current = retrievalrequestsubgroup93f48; }, [retrievalrequestsubgroup93f48]);
  useEffect(()=>{
      handleMapperValue();
      if(!retrievalrequestsubgroup93f48?.control_amount_vale)
      {
        setretrievalrequestsubgroup93f48Props((pre:any)=>({...pre,required:true}));
        setIsRequredData(true);
      }
      if(validateRefetch.init!=0)
        handleValidate();
    const handlerChange = (id:any) => {
      if (id === "70172f572d37705be990937dfd128be5") {
        handleChange({target:{value:retrievalrequestsubgroup93f48Ref?.current?.control_amount_vale||""}});
      }
    };
    const handlerBlur = (id:any) => {
      if (id === "70172f572d37705be990937dfd128be5") {
        handleBlur({target:{value:retrievalrequestsubgroup93f48Ref?.current?.control_amount_vale||""}});
      }
    };
    eventBus.on("triggerElement|onChange", handlerChange);
    eventBus.on("triggerElement|onBlur", handlerBlur);
    return () => {
      eventBus.off("triggerElement|onChange", handlerChange);
      eventBus.off("triggerElement|onBlur", handlerBlur);
    };
  },[validateRefetch.value])
  if (control_amount_vale28be5?.isHidden) {
    return <></>
  }
  return (   
    <div  
      style={{gridColumn: `1 / 25`,gridRow: `19 / 33`, gap:``, height: `100%`, overflow: 'auto', display: 'flex', flexDirection: 'column'}} >
      <div style={{ flex: 1, minHeight: 0 }}>
      <TextInput
        require={isRequredData}
        className=""
        label={keyset("")}
        onChange= {handleChange}
        onBlur={handleBlur}
        itsHaveCurrency={false}
        type={dynamicStateandType.type}
        mask={false}
        value={retrievalrequestsubgroup93f48?.control_amount_vale||""}
         disabled= {control_amount_vale28be5?.isDisabled ? true : false}
        pin='brick-brick'     
        placeholder='type here....'      
        view='normal'
        contentAlign={"left"}
        headerPosition='top'
        headerText={keyset("Control Amount")}
      errorMessage={error}
        validationState={validate?.scanInformation_v1?.control_amount_vale ? "invalid" : undefined}
      />
      </div>
    </div> 
  )
}

export default TextInputcontrol_amount_vale
