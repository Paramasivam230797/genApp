'use client'
import {
  MobileNumberInput,
  MobileNumberChangeDetails,
  validateMobileNumber,
  parseMobileNumber,
  MOBILE_COUNTRIES
} from '@/components/MobileNumberInput'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { codeExecution } from '@/app/utils/codeExecution';
import { Text } from '@/components/Text';
import { Modal } from "@/components/Modal";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useGlobal } from '@/context/GlobalContext'
import { AxiosService } from "@/app/components/axiosService";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { eventBus } from '@/app/eventBus';
import decodeToken from '@/app/components/decodeToken';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import getErrorMessage from '@/app/utils/errorMessage';
import { useRouter } from 'next/navigation'

/**
 * Sample usage.
 *  - `value` / `onChange` work like TextInput: e.target.value is the full
 *    E.164 number ("+919771234560"), or '' when the field is empty.
 *  - The component checks the length on blur and shows the error as a toast
 *    with a red border, the same way TextInput shows `errorMessage`.
 *  - `onValueChange` gives the parsed parts (country, national number, isValid).
 *  - On submit, validate with the same exported rules, and pass the result
 *    back through `validationState` / `errorMessage`.
 */
const MobileNumberInputmobilenumberinput = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const [mobile, setMobile] = useState('')
  const [details, setDetails] = useState<MobileNumberChangeDetails | null>(null)
  const [error, setError] = useState<string | undefined>()
  const toast:any=useInfoMsg();

  const [allCode,setAllCode]=useState<any>("");
  const {groupe1869, setgroupe1869}= useContext(TotalContext) as TotalContextProps;
  const {groupe1869Props, setgroupe1869Props}= useContext(TotalContext) as TotalContextProps;
  const {mobilenumberinput6215c, setmobilenumberinput6215c}= useContext(TotalContext) as TotalContextProps;
  const {buttone1893, setbuttone1893}= useContext(TotalContext) as TotalContextProps;
  const {secondgroup694a4, setsecondgroup694a4}= useContext(TotalContext) as TotalContextProps;
  const {secondgroup694a4Props, setsecondgroup694a4Props}= useContext(TotalContext) as TotalContextProps;

  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "d274311775a4478fafa1c9a54d8e1869",
        "dba623b6ac7a445b8db15c417e66215c"
      );
      setAllCode(orchestrationData?.data?.code);
    }
    catch(err)
    {
      console.log(err);
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[refresh.MobileNumberInputmobilenumberinput6215c])


  // Required + format check. Writes the result to the shared `validate` state
  // that the Save button reads, so it works with or without a prior blur.
  const runValidation = (value: string = mobile) => {
    let message: string | undefined
    if (!value) {
      message = 'Mobile number is required'
    } else {
      const { country, digits } = parseMobileNumber(value, MOBILE_COUNTRIES)
      message = country ? validateMobileNumber(digits, country) : 'Select a country code'
    }
    setError(message)
    setValidate((pre:any)=>({...pre,MobileNumberInput_v1:{...pre?.MobileNumberInput_v1,mobilenumberinput:message ? "invalid" : undefined}}))
    return !message
  }

  // Save button toggles validateRefetch.value before checking `validate`
  useEffect(()=>{
    if(validateRefetch?.init!=0)
      runValidation()
  },[validateRefetch?.value])

  const handleSubmit = async() => {
    try{
      setIsProcessing(true);
      if (!runValidation()) return

      setgroupe1869((prev: any) => ({ ...prev, mobilenumberinput: mobile}))
      // infoMsg
      setIsProcessing(false)
      await toast('InfoMsg showed successfully', 'success',true,'');
      setIsProcessing(true)
      let code:any= allCode;
      if (code != '') {
        let codeStates: any = {};
        codeStates['group'] = groupe1869,
        codeStates['setgroup'] = setgroupe1869,
        codeStates['groupe1869'] = groupe1869Props,
        codeStates['setgroupe1869'] = setgroupe1869Props,
        codeStates['mobilenumberinput'] = mobilenumberinput6215c,
        codeStates['setmobilenumberinput'] = setmobilenumberinput6215c,
        codeStates['button'] = buttone1893,
        codeStates['setbutton'] = setbuttone1893,
        codeStates['secondgroup'] = secondgroup694a4,
        codeStates['setsecondgroup'] = setsecondgroup694a4,
        codeStates['secondgroup694a4'] = secondgroup694a4Props,
        codeStates['setsecondgroup694a4'] = setsecondgroup694a4Props,
        codeExecution(code,codeStates);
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


  if (mobilenumberinput6215c?.isHidden) {
    return <></>;
  }

  return (
    <div
      style={{gridColumn: `3 / 8`,gridRow: `25 / 41`, gap:``, height: `100%`, overflow: 'auto'}} >

      <MobileNumberInput
        className=""
        label='Mobile Number'
        topContent
        defaultCountry='IN'
        priorityCountries={['IN', 'ZM', 'GB', 'US']}
        value={mobile}
        require
        hasClear
        onChange={e => {
          setMobile(e.target.value)
          setError(undefined)
          setgroupe1869((prev: any) => ({ ...prev, mobilenumberinput: e.target.value }))
        }}
        onValueChange={setDetails}
        onBlur={handleSubmit}
        validationState={error ? 'invalid' : undefined}
        errorMessage={error}
      />
    </div>
  )
}

export default MobileNumberInputmobilenumberinput
