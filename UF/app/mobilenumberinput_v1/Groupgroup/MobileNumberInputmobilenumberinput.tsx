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


  const handleSubmit = () => {
    try{
      setIsProcessing(true);
      if (!mobile) {
        setError('Mobile number is required')
        return
      }
      const { country, digits } = parseMobileNumber(mobile, MOBILE_COUNTRIES)
      setError(country ? validateMobileNumber(digits, country) : 'Select a country code')

      setgroupe1869((prev: any) => ({ ...prev, mobilenumberinput: mobile}))
      let code:any= allCode;
      if (code != '') {
        let codeStates: any = {};
        codeStates['group'] = groupe1869,
        codeStates['setgroup'] = setgroupe1869,
        codeStates['groupe1869'] = groupe1869Props,
        codeStates['setgroupe1869'] = setgroupe1869Props,
        codeStates['mobilenumberinput'] = mobilenumberinput6215c,
        codeStates['setmobilenumberinput'] = setmobilenumberinput6215c,
        codeExecution(code,codeStates);
      }
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
    }finally{
      setIsProcessing(false);
    }
  }


  if (mobilenumberinput6215c?.isHidden) {
    return <></>;
  }

  return (
    <div
      style={{gridColumn: `3 / 8`,gridRow: `25 / 50`, gap:``, height: `100%`, overflow: 'auto'}} >

      <MobileNumberInput
        className=""
        label='Mobile number'
        topContent
        defaultCountry='IN'
        priorityCountries={['IN', 'ZM', 'GB', 'US']}
        value={mobile}
        require
        hasClear
        onChange={e => {
          setMobile(e.target.value)
          setError(undefined)
        }}
        onValueChange={setDetails}
        onBlur={handleSubmit}
        validationState={error ? 'invalid' : undefined}
        errorMessage={error}
        headerPosition='top'
        headerText="Mobile"
      />
    </div>
  )
}

export default MobileNumberInputmobilenumberinput
