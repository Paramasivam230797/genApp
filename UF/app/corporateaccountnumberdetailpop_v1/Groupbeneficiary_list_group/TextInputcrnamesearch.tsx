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

const TextInputcrnamesearch = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData,groupIndex}:any) => {  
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
  "events": {},
  "mapper": [
    {
      "sourceKey": [
        "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:beneficiaryListQuery:AFVK:v1|10dbf527a1e440d0ad7c472b480587b9|properties.cr_name"
      ],
      "targetKey": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:corporateAccountNumberDetailPop:AFVK:v1|facdf3f84ad79077ee4c1b576fc01b7b|4c1586304a0e07446d4447950a73e52f"
    }
  ],
  "dfdKey": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:CCS:AFK:beneficiaryListQuery:AFVK:v1:",
  "schemaData": {
    "type": "string"
  },
  "dataType": "string"
}
  const decodedTokenObj:any = decodeToken(token);
  const {dfd_beneficiarylistquery_v1Props, setdfd_beneficiarylistquery_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const toast : Function = useInfoMsg()
  const keyset : Function = i18n.keyset("language");
  const [allCode,setAllCode]=useState<string>("");
  let schemaArray :string[] =[];
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, any>>({name:'cr_name',type:"text"})
  const routes: AppRouterInstance = useRouter()
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData?.method;
   //another screen
  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps;
  const {benificiary_text9d96a, setbenificiary_text9d96a}= useContext(TotalContext) as TotalContextProps;
  const {crnamesearch3e52f, setcrnamesearch3e52f}= useContext(TotalContext) as TotalContextProps;
  const {searchc8758, setsearchc8758}= useContext(TotalContext) as TotalContextProps;
  const {ben_divider33ac0, setben_divider33ac0}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_dividerc881f, setconfirm_dividerc881f}= useContext(TotalContext) as TotalContextProps;
  const {cancel_button690e6, setcancel_button690e6}= useContext(TotalContext) as TotalContextProps;
  const {confirm_button32510, setconfirm_button32510}= useContext(TotalContext) as TotalContextProps;
  

  // Validation  
    const [error, setError] = useState<string>('');
  schemaArray = [] ;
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
      let validate:any;    
      setError('');
      setValidate((pre:any)=>({...pre,corporateAccountNumberDetailPop_v1:{...pre?.corporateAccountNumberDetailPop_v1,cr_name:undefined}}));
    if(dynamicStateandType.type=="number"){
    setbeneficiary_list_group01b7b((prev: any) => ({ ...prev, cr_name: +e.target.value }));
    }
    else{
    setbeneficiary_list_group01b7b((prev: any) => ({ ...prev, cr_name: e.target.value }));
    }
    const newInputValue = dynamicStateandType.type=="number" ? +e.target.value : e.target.value;
    let code:string=allCode;
     if (code != '') {
      let codeStates: any = {};
        codeStates['beneficiary_list_group'] = beneficiary_list_group01b7b,
        codeStates['setbeneficiary_list_group'] = setbeneficiary_list_group01b7b,
        codeStates['beneficiary_list_group01b7b'] = beneficiary_list_group01b7bProps,
        codeStates['setbeneficiary_list_group01b7b'] = setbeneficiary_list_group01b7bProps,
        codeStates['benificiary_text'] = benificiary_text9d96a,
        codeStates['setbenificiary_text'] = setbenificiary_text9d96a,
        codeStates['crnamesearch'] = crnamesearch3e52f,
        codeStates['setcrnamesearch'] = setcrnamesearch3e52f,
        codeStates['search'] = searchc8758,
        codeStates['setsearch'] = setsearchc8758,
        codeStates['ben_divider'] = ben_divider33ac0,
        codeStates['setben_divider'] = setben_divider33ac0,
        codeStates['ben_list_group'] = ben_list_groupeba87,
        codeStates['setben_list_group'] = setben_list_groupeba87,
        codeStates['ben_list_groupeba87'] = ben_list_groupeba87Props,
        codeStates['setben_list_groupeba87'] = setben_list_groupeba87Props,
        codeStates['benc_group'] = benc_group01484,
        codeStates['setbenc_group'] = setbenc_group01484,
        codeStates['benc_group01484'] = benc_group01484Props,
        codeStates['setbenc_group01484'] = setbenc_group01484Props,
        codeStates['confirm_divider'] = confirm_dividerc881f,
        codeStates['setconfirm_divider'] = setconfirm_dividerc881f,
        codeStates['cancel_button'] = cancel_button690e6,
        codeStates['setcancel_button'] = setcancel_button690e6,
        codeStates['confirm_button'] = confirm_button32510,
        codeStates['setconfirm_button'] = setconfirm_button32510,
    codeExecution(code,codeStates);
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

  const handleValidate=async (e?:any) => {
      let validate:any
  }
  const handleBlur=async (e?:any) => {
      let validate:any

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
  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "facdf3f84ad79077ee4c1b576fc01b7b",
        "4c1586304a0e07446d4447950a73e52f"
      );
      // const orchestrationData: any = await AxiosService.post(
      //   '/UF/Orchestration',
      //   {
      //     key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:corporateAccountNumberDetailPop:AFVK:v1",
      //     componentId: "facdf3f84ad79077ee4c1b576fc01b7b",
      //     controlId: "4c1586304a0e07446d4447950a73e52f",
      //     isTable: false,
      //     from:"TextInputcrnamesearch",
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
        setDynamicStateandType({name:'cr_name', type: 'number'});
      }
      // if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='apinode'){
      // if(orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties){
      //   let type:any={name:'cr_name',type:'text'};
      //   type={
      //     name:'cr_name',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_name.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_name.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_name.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }else if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='dbnode'){
      //   if(orchestrationData?.data?.schemaData?.at(0)?.schema.properties){
      //   let type:any={name:'cr_name',type:'text'};
      //   type={
      //     name:'cr_name',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_name.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_name.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_name.type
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
  const beneficiary_list_group01b7bRef = useRef<any>(beneficiary_list_group01b7b);
  useEffect(() => { beneficiary_list_group01b7bRef.current = beneficiary_list_group01b7b; }, [beneficiary_list_group01b7b]);
  useEffect(()=>{
      handleMapperValue();
      if(validateRefetch.init!=0)
        handleValidate();
    const handlerChange = (id:any) => {
      if (id === "4c1586304a0e07446d4447950a73e52f") {
        handleChange({target:{value:beneficiary_list_group01b7bRef?.current?.cr_name||""}});
      }
    };
    const handlerBlur = (id:any) => {
      if (id === "4c1586304a0e07446d4447950a73e52f") {
        handleBlur({target:{value:beneficiary_list_group01b7bRef?.current?.cr_name||""}});
      }
    };
    eventBus.on("triggerElement|onChange", handlerChange);
    eventBus.on("triggerElement|onBlur", handlerBlur);
    return () => {
      eventBus.off("triggerElement|onChange", handlerChange);
      eventBus.off("triggerElement|onBlur", handlerBlur);
    };
  },[validateRefetch.value])
  useEffect(() => {
  if(dfd_beneficiarylistquery_v1Props?.setSearchFilters && dfd_beneficiarylistquery_v1Props?.data)
  {
    if(Array.isArray(dfd_beneficiarylistquery_v1Props.data) && dfd_beneficiarylistquery_v1Props.data.length > 0){
      setbeneficiary_list_group01b7b((pre:any)=>({...pre,cr_name:dfd_beneficiarylistquery_v1Props.data[0]?.cr_name}));
    }
  }
  },[dfd_beneficiarylistquery_v1Props?.setSearchFilters])
  if (crnamesearch3e52f?.isHidden) {
    return <></>
  }
  return (   
    <div  
      style={{gridColumn: `18 / 24`,gridRow: `2 / 12`, gap:``, height: `100%`, overflow: 'auto', display: 'flex', flexDirection: 'column'}} >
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
        value={beneficiary_list_group01b7b?.cr_name||""}
         disabled= {crnamesearch3e52f?.isDisabled ? true : false}
        pin='brick-brick'     
        placeholder='type here....'      
        view='normal'
        contentAlign={"left"}
      errorMessage={error}
        validationState={validate?.corporateAccountNumberDetailPop_v1?.cr_name ? "invalid" : undefined}
      />
      </div>
    </div> 
  )
}

export default TextInputcrnamesearch
