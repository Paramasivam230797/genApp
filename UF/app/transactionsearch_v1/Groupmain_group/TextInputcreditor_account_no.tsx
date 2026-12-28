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

const TextInputcreditor_account_no = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData,groupIndex}:any) => {  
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
        "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1|c2a320f6a30140a487ed20c46f1763dd|properties.cr_account"
      ],
      "targetKey": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionSearch:AFVK:v1|cd917ff32f5c0bdc30f003004782004e|286f3a3492a148312634d2c39ad2a769"
    }
  ],
  "dfdKey": "CK:CT005:FNGK:AF:FNK:DF-DFD:CATK:GSS:AFGK:FN:AFK:transaction:AFVK:v1:",
  "schemaData": {
    "type": "string"
  },
  "dataType": "string"
}
  const decodedTokenObj:any = decodeToken(token);
  const {dfd_transaction_v1Props, setdfd_transaction_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const toast : Function = useInfoMsg()
  const keyset : Function = i18n.keyset("language");
  const [allCode,setAllCode]=useState<string>("");
  let schemaArray :string[] =[];
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, any>>({name:'cr_account',type:"text"})
  const routes: AppRouterInstance = useRouter()
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData?.method;
   //another screen
  const {main_group2004e, setmain_group2004e}= useContext(TotalContext) as TotalContextProps;
  const {main_group2004eProps, setmain_group2004eProps}= useContext(TotalContext) as TotalContextProps;
  const {top_dividercf423, settop_dividercf423}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_date787a1, settrs_created_date787a1}= useContext(TotalContext) as TotalContextProps;
  const {debtor_account_no4d280, setdebtor_account_no4d280}= useContext(TotalContext) as TotalContextProps;
  const {debtor_name2a095, setdebtor_name2a095}= useContext(TotalContext) as TotalContextProps;
  const {creditor_account_no2a769, setcreditor_account_no2a769}= useContext(TotalContext) as TotalContextProps;
  const {payment_currency76f22, setpayment_currency76f22}= useContext(TotalContext) as TotalContextProps;
  const {payment_amount71057, setpayment_amount71057}= useContext(TotalContext) as TotalContextProps;
  const {uuid99c55, setuuid99c55}= useContext(TotalContext) as TotalContextProps;
  const {statusb4c12, setstatusb4c12}= useContext(TotalContext) as TotalContextProps;
  const {bottom_dividerd100e, setbottom_dividerd100e}= useContext(TotalContext) as TotalContextProps;
  const {search26ced, setsearch26ced}= useContext(TotalContext) as TotalContextProps;
  const {clearf5757, setclearf5757}= useContext(TotalContext) as TotalContextProps;
  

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
      setValidate((pre:any)=>({...pre,transactionSearch_v1:{...pre?.transactionSearch_v1,cr_account:undefined}}));
    if(dynamicStateandType.type=="number"){
    setmain_group2004e((prev: any) => ({ ...prev, cr_account: +e.target.value }));
    }
    else{
    setmain_group2004e((prev: any) => ({ ...prev, cr_account: e.target.value }));
    }
    const newInputValue = dynamicStateandType.type=="number" ? +e.target.value : e.target.value;
    let code:string=allCode;
     if (code != '') {
      let codeStates: any = {};
        codeStates['main_group'] = main_group2004e,
        codeStates['setmain_group'] = setmain_group2004e,
        codeStates['main_group2004e'] = main_group2004eProps,
        codeStates['setmain_group2004e'] = setmain_group2004eProps,
        codeStates['top_divider'] = top_dividercf423,
        codeStates['settop_divider'] = settop_dividercf423,
        codeStates['trs_created_date'] = trs_created_date787a1,
        codeStates['settrs_created_date'] = settrs_created_date787a1,
        codeStates['debtor_account_no'] = debtor_account_no4d280,
        codeStates['setdebtor_account_no'] = setdebtor_account_no4d280,
        codeStates['debtor_name'] = debtor_name2a095,
        codeStates['setdebtor_name'] = setdebtor_name2a095,
        codeStates['creditor_account_no'] = creditor_account_no2a769,
        codeStates['setcreditor_account_no'] = setcreditor_account_no2a769,
        codeStates['payment_currency'] = payment_currency76f22,
        codeStates['setpayment_currency'] = setpayment_currency76f22,
        codeStates['payment_amount'] = payment_amount71057,
        codeStates['setpayment_amount'] = setpayment_amount71057,
        codeStates['uuid'] = uuid99c55,
        codeStates['setuuid'] = setuuid99c55,
        codeStates['status'] = statusb4c12,
        codeStates['setstatus'] = setstatusb4c12,
        codeStates['bottom_divider'] = bottom_dividerd100e,
        codeStates['setbottom_divider'] = setbottom_dividerd100e,
        codeStates['search'] = search26ced,
        codeStates['setsearch'] = setsearch26ced,
        codeStates['clear'] = clearf5757,
        codeStates['setclear'] = setclearf5757,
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
        "cd917ff32f5c0bdc30f003004782004e",
        "286f3a3492a148312634d2c39ad2a769"
      );
      // const orchestrationData: any = await AxiosService.post(
      //   '/UF/Orchestration',
      //   {
      //     key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionSearch:AFVK:v1",
      //     componentId: "cd917ff32f5c0bdc30f003004782004e",
      //     controlId: "286f3a3492a148312634d2c39ad2a769",
      //     isTable: false,
      //     from:"TextInputcreditor_account_no",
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
        setDynamicStateandType({name:'cr_account', type: 'number'});
      }
      // if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='apinode'){
      // if(orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties){
      //   let type:any={name:'cr_account',type:'text'};
      //   type={
      //     name:'cr_account',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_account.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_account.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.cr_account.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }else if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='dbnode'){
      //   if(orchestrationData?.data?.schemaData?.at(0)?.schema.properties){
      //   let type:any={name:'cr_account',type:'text'};
      //   type={
      //     name:'cr_account',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_account.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_account.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.cr_account.type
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
  const main_group2004eRef = useRef<any>(main_group2004e);
  useEffect(() => { main_group2004eRef.current = main_group2004e; }, [main_group2004e]);
  useEffect(()=>{
      handleMapperValue();
      if(validateRefetch.init!=0)
        handleValidate();
    const handlerChange = (id:any) => {
      if (id === "286f3a3492a148312634d2c39ad2a769") {
        handleChange({target:{value:main_group2004eRef?.current?.cr_account||""}});
      }
    };
    const handlerBlur = (id:any) => {
      if (id === "286f3a3492a148312634d2c39ad2a769") {
        handleBlur({target:{value:main_group2004eRef?.current?.cr_account||""}});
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
  if(dfd_transaction_v1Props?.setSearchFilters && dfd_transaction_v1Props?.data)
  {
    if(Array.isArray(dfd_transaction_v1Props.data) && dfd_transaction_v1Props.data.length > 0){
      setmain_group2004e((pre:any)=>({...pre,cr_account:dfd_transaction_v1Props.data[0]?.cr_account}));
    }
  }
  },[dfd_transaction_v1Props?.setSearchFilters])
  if (creditor_account_no2a769?.isHidden) {
    return <></>
  }
  return (   
    <div  
      style={{gridColumn: `1 / 9`,gridRow: `21 / 35`, gap:``, height: `100%`, overflow: 'auto', display: 'flex', flexDirection: 'column'}} >
      <div style={{ flex: 1, minHeight: 0 }}>
      <TextInput
        require={isRequredData}
        className="!rounded-lg"
        label={keyset("")}
        onChange= {handleChange}
        onBlur={handleBlur}
        itsHaveCurrency={false}
        type={dynamicStateandType.type}
        mask={false}
        value={main_group2004e?.cr_account||""}
         disabled= {creditor_account_no2a769?.isDisabled ? true : false}
        pin='brick-brick'     
        placeholder='type here....'      
        view='normal'
        contentAlign={"left"}
        headerPosition='top'
        headerText={keyset("Creditor Account No")}
      errorMessage={error}
        validationState={validate?.transactionSearch_v1?.cr_account ? "invalid" : undefined}
      />
      </div>
    </div> 
  )
}

export default TextInputcreditor_account_no
