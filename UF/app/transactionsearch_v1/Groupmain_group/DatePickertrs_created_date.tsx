

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import i18n from '@/app/components/i18n';
import { useGlobal } from '@/context/GlobalContext'
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation'
import { DatePicker } from '@/components/DatePicker';
import { Text } from '@/components/Text';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import { getFilterProps, getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import getErrorMessage from '@/app/utils/errorMessage';
import { validatedCondition } from '@/app/utils/codeExecution'; 
import * as v from 'valibot';


const DatePickertrs_created_date = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const [isRequiredData,setIsRequiredData]=useState<boolean>(false)
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
 
  const keyset:any=i18n.keyset("language");
  const toast:any=useInfoMsg();
  const routes = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  //showComponentAsPopup || showArtifactAsModal
    
  /////////////
   //another screen
  const {main_group2004e, setmain_group2004e}= useContext(TotalContext) as TotalContextProps  
  const {main_group2004eProps, setmain_group2004eProps}= useContext(TotalContext) as TotalContextProps  
  const {top_dividercf423, settop_dividercf423}= useContext(TotalContext) as TotalContextProps  
  const {trs_created_date787a1, settrs_created_date787a1}= useContext(TotalContext) as TotalContextProps  
  const {debtor_account_no4d280, setdebtor_account_no4d280}= useContext(TotalContext) as TotalContextProps  
  const {debtor_name2a095, setdebtor_name2a095}= useContext(TotalContext) as TotalContextProps  
  const {creditor_account_no2a769, setcreditor_account_no2a769}= useContext(TotalContext) as TotalContextProps  
  const {payment_currency76f22, setpayment_currency76f22}= useContext(TotalContext) as TotalContextProps  
  const {payment_amount71057, setpayment_amount71057}= useContext(TotalContext) as TotalContextProps  
  const {uuid99c55, setuuid99c55}= useContext(TotalContext) as TotalContextProps  
  const {statusb4c12, setstatusb4c12}= useContext(TotalContext) as TotalContextProps  
  const {bottom_dividerd100e, setbottom_dividerd100e}= useContext(TotalContext) as TotalContextProps  
  const {search26ced, setsearch26ced}= useContext(TotalContext) as TotalContextProps  
  const {clearf5757, setclearf5757}= useContext(TotalContext) as TotalContextProps  
  //////////////


  // Validation
  const [error, setError] = useState<string>('');
  let schemaArray :any =[];


const handleUpdate = async(date: any) => {
  try{
  //setIsProcessing(true);
  setError('')
  setValidate((pre:any)=>({...pre,transactionSearch_v1:{...pre?.transactionSearch_v1,trs_created_date:undefined}}));
  if (!date) {
    setmain_group2004e((prev: any) => ({ ...prev, trs_created_date: null }));
    return;
  }
  const now = new Date();
  const [year, month, day] = date.split('-').map(Number);
  const combined = new Date(Date.UTC(year, month - 1, day, now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), now.getUTCMilliseconds()));
  const isoDate = combined.toISOString();
  setmain_group2004e((prev: any) => ({ ...prev, trs_created_date: isoDate }))
  }catch (err: any) {
    //setIsProcessing(false);
    if(typeof err == 'string')
      toast(getErrorMessage(err), 'danger');
    else
      toast(getErrorMessage(err), 'danger');
  }finally{
    //setIsProcessing(false);
  }
}



const handleBlur=async () => {
    //validation
    let code:any;
    const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "cd917ff32f5c0bdc30f003004782004e",
        "023a2be326c3cc082273eb0f55c787a1"
      );
    code=orchestrationData?.data?.code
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
    codeStates['toast'] = toast;
    codeExecution(code,codeStates);
  }
}

useEffect(()=>{
    if(!main_group2004e?.trs_created_date)
    {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const IST_OFFSET = 5.5 * 60 * 60 * 1000;
      const indiaToday = new Date(today.getTime() + IST_OFFSET);
      setmain_group2004e((pre:any)=>({...pre,trs_created_date:indiaToday.toISOString()}))
    }
  setmain_group2004eProps((pre:any)=>({...pre,validation:true}))
 },[trs_created_date787a1?.refresh])

useEffect(()=>{
  handleBlur();
},[validateRefetch.value])


if (trs_created_date787a1?.isHidden) {
  return <></>
}
return (
  <div 
  style={{gridColumn: `1 / 9`,gridRow: `6 / 20`, gap:``, height: `100%`, overflow: 'auto'}} >
    <DatePicker
      className="!rounded-lg"
      //label={keyset("")}
      value={main_group2004e?.trs_created_date}
      onUpdate= {handleUpdate}
      onBlur= {()=>handleBlur()} 
      required={ false }
      readOnly=  {trs_created_date787a1?.isDisabled ? true : false}
      disabled= {trs_created_date787a1?.isDisabled ? true : false}
      contentAlign={"center"}
      headerPosition='top'
      headerText="Created Date"
      dateValidation=""
      validationState={validate?.transactionSearch_v1?.trs_created_date ? "invalid" : undefined}
      errorMessage={error}
      />
  </div>
  )
}

export default DatePickertrs_created_date
