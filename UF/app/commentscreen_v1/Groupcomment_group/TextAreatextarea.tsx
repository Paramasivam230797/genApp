
'use client'
import React, { useState,useContext,useEffect, useRef } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { Modal } from "@/components/Modal";
import { Text } from "@/components/Text";
import { TextArea } from '@/components/TextArea';
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import decodeToken from '@/app/components/decodeToken';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import getErrorMessage from '@/app/utils/errorMessage';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import * as v from 'valibot';


const TextAreatextarea = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
  let code:string="";
  const prevRefreshRef = useRef<any>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
  const [dynamicStateandType,setDynamicStateandType]=useState<any>({name:'textarea',type:"string"})
  const [allCode,setAllCode] = useState<string>("")
  const toast : Function = useInfoMsg()
  const routes : AppRouterInstance = useRouter()
  const [error, setError] = useState<string>('');
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  let schemaArray :string[] =[];
  schemaArray = [] ;
 /////////////
   //another screen
  const {comment_groupdc9af, setcomment_groupdc9af}= useContext(TotalContext) as TotalContextProps;
  const {comment_groupdc9afProps, setcomment_groupdc9afProps}= useContext(TotalContext) as TotalContextProps;
  const {textarea8373f, settextarea8373f}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7b, setdynamicactionsaac7b}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7bProps, setdynamicactionsaac7bProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8d825, setcustomwidget8d825}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "a7b082d506b84ec1a16207b143fdc9af",
        "5f6760db2db74f2184cf839b2c08373f"
      );
      if(Array.isArray(orchestrationData?.data?.schemaData?.at(0)?.schema)){
        let allSchemas:any[]=orchestrationData?.data?.schemaData?.at(0)?.schema||[]
        let type:any={name:'textarea',type:'text'}
        allSchemas.map((item:any)=>{
          if(item.name=='textarea')
          {
            type=item
  
          }
        })
        setDynamicStateandType(type)       
      }
      if(orchestrationData?.data?.schemaData?.at(0).schema.responses["200"].content["application/json"].schema.items.properties){
        let type:any={name:'textarea',type:'text'}
        type={
          name:'textarea',
          type: orchestrationData?.data?.schemaData[0].schema.responses["200"].content["application/json"].schema.items.properties.textarea.type == 'string' ? 'text' : orchestrationData?.data?.schemaData[0].schema.responses["200"].content["application/json"].schema.items.properties.textarea.type =='integer' ? 'number' : orchestrationData?.data?.schemaData[0].schema.responses["200"].content["application/json"].schema.items.properties.textarea.type
        }
        setDynamicStateandType(type)
       
      }
      if(orchestrationData?.data?.code)
      {
        setAllCode(orchestrationData?.data?.code)
      }
    }catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{
    handleMapperValue()
  },[textarea8373f?.refresh])
  
  useEffect(()=>{
    if (prevRefreshRef.current) {
      setcomment_groupdc9af((pre:any)=>({...pre,textarea:""}))
    }else 
      prevRefreshRef.current= true
  },[textarea8373f?.refresh])

  const comment_groupdc9afRef = useRef<any>(comment_groupdc9af);
  useEffect(() => { comment_groupdc9afRef.current = comment_groupdc9af; }, [comment_groupdc9af]);
  useEffect(()=>{
      handleMapperValue();
    if(validateRefetch.init!=0)
      handleValidate();
    const handlerChange = (id:any) => {
      if (id === "5f6760db2db74f2184cf839b2c08373f") {
        handleChange({target:{value:comment_groupdc9afRef?.current?.textarea||""}});
      }
    };
    const handlerBlur = (id:any) => {
      if (id === "5f6760db2db74f2184cf839b2c08373f") {
        handleBlur({target:{value:comment_groupdc9afRef?.current?.textarea||""}});
      }
    };
    eventBus.on("triggerTextAreaChange", handlerChange);
    eventBus.on("triggerTextAreaBlur", handlerBlur);
    return () => {
      eventBus.off("triggerTextAreaChange", handlerChange);
      eventBus.off("triggerTextAreaBlur", handlerBlur);
    };
  },[validateRefetch.value])


  const handleBlur=async(e:any)=>{
    let validate:any
    code = allCode;
    if (code != '') {
      let codeStates: any = {};
        codeStates['comment_group'] = comment_groupdc9af,
        codeStates['setcomment_group'] = setcomment_groupdc9af,
        codeStates['comment_groupdc9af'] = comment_groupdc9afProps,
        codeStates['setcomment_groupdc9af'] = setcomment_groupdc9afProps,
        codeStates['textarea'] = textarea8373f,
        codeStates['settextarea'] = settextarea8373f,
        codeStates['dynamicactions'] = dynamicactionsaac7b,
        codeStates['setdynamicactions'] = setdynamicactionsaac7b,
        codeStates['dynamicactionsaac7b'] = dynamicactionsaac7bProps,
        codeStates['setdynamicactionsaac7b'] = setdynamicactionsaac7bProps,
        codeStates['customwidget'] = customwidget8d825,
        codeStates['setcustomwidget'] = setcustomwidget8d825,
    codeExecution(code,codeStates)
    }
  }
  const handleChange = async(e: any) => {
    let validate:any;
    setError('');
    setValidate((pre:any)=>({...pre,commentScreen_v1:{...pre?.commentScreen_v1,textarea:undefined}}));
    if(dynamicStateandType.type=="number"){
    setcomment_groupdc9af((prev: any) => ({ ...prev, textarea: +e?.target?.value }));
    }
    else{
    setcomment_groupdc9af((prev: any) => ({ ...prev, textarea: e?.target?.value }));
    }
    try{
    }catch (err: any) {
    ///setIsProcessing(false);
    if(typeof err == 'string')
      toast(getErrorMessage(err), 'danger');
    else
      toast(getErrorMessage(err), 'danger');
  }finally{
    //setIsProcessing(false);
  }
  }

  const handleValidate=async (e?:any) => {
      let validate:any
  }
  const handleFocus=async(e:any)=>{
    try{
    setIsProcessing(true);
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
  if (textarea8373f?.isHidden) {
    return <></>
  }
return (
  <div 
  style={{gridColumn: `1 / 25`,gridRow: `1 / 42`, gap:``, height: `100%`}} >
    <TextArea
      require={isRequredData}
      className=""
      onFocus={handleFocus}
      onChange={handleChange}
      onBlur={handleBlur}
      disabled= {textarea8373f?.isDisabled ? true : false}
      placeholder = {'type here...'}
      contentAlign={"left"}
      headerPosition='top'
      headerText="Comments"
      pin = {'brick-brick'}
      value = { comment_groupdc9af?.textarea != null && typeof comment_groupdc9af?.textarea =='object' ? Object.keys(comment_groupdc9af?.textarea)?.length ?  JSON.stringify(comment_groupdc9af?.textarea,null ,2):"" : comment_groupdc9af?.textarea||""}
      errorMessage={error}
      validationState={validate?.commentScreen_v1?.textarea ? "invalid" : undefined}
    />
  </div>
  )
}

export default TextAreatextarea
