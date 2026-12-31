'use client'
import {
  MobileNumberInput,
  MobileNumberChangeDetails,
  validateMobileNumber,
  parseMobileNumber,
  MOBILE_COUNTRIES
} from '@/components/MobileNumberInput'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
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
import {ConfirmModal} from '@/components/ConfirmModal';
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
  const [confirmMsg, setConfirmMsg] = React.useState(false);
  const [confirmModal, setConfirmModal] = React.useState({confirmMsgTitle:"",confirmMsgContent:"",confirmFun:()=>{}});
  const {table80218, settable80218}= useContext(TotalContext) as TotalContextProps;
  const {table80218Props, settable80218Props}= useContext(TotalContext) as TotalContextProps;
  const {groupa01df, setgroupa01df}= useContext(TotalContext) as TotalContextProps;
  const {groupa01dfProps, setgroupa01dfProps}= useContext(TotalContext) as TotalContextProps;
  const {barchartb31d4, setbarchartb31d4}= useContext(TotalContext) as TotalContextProps;
  const {datepickerb0c36, setdatepickerb0c36}= useContext(TotalContext) as TotalContextProps;
  const {textinput6c757, settextinput6c757}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpanel20a21, setdocumentuploadpanel20a21}= useContext(TotalContext) as TotalContextProps;
  const {signature60439, setsignature60439}= useContext(TotalContext) as TotalContextProps;
  const {documentviewer49b8c, setdocumentviewer49b8c}= useContext(TotalContext) as TotalContextProps;
  const {combobox1ed85, setcombobox1ed85}= useContext(TotalContext) as TotalContextProps;
  const {dropdownde347, setdropdownde347}= useContext(TotalContext) as TotalContextProps;
  const {avatar24652, setavatar24652}= useContext(TotalContext) as TotalContextProps;
  const {label90e35, setlabel90e35}= useContext(TotalContext) as TotalContextProps;
  const {qrcodebeb59, setqrcodebeb59}= useContext(TotalContext) as TotalContextProps;
  const {button889d5, setbutton889d5}= useContext(TotalContext) as TotalContextProps;
  const {cardc1dc3, setcardc1dc3}= useContext(TotalContext) as TotalContextProps;
  const {checkbox73039, setcheckbox73039}= useContext(TotalContext) as TotalContextProps;
  const {mobilenumberinputf5e7d, setmobilenumberinputf5e7d}= useContext(TotalContext) as TotalContextProps;
  const {slider4251f, setslider4251f}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7, setdhgdhf060b7}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7Props, setdhgdhf060b7Props}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10, setmytablea3a10}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10Props, setmytablea3a10Props}= useContext(TotalContext) as TotalContextProps;

  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "f884dc8b30c64897ba8f590e4aaa01df",
        "ae7d2509ef154f388dbe64b7698f5e7d"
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
  },[refresh.MobileNumberInputmobilenumberinputf5e7d])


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
    setValidate((pre:any)=>({...pre,avatar_barChart_button_v1:{...pre?.avatar_barChart_button_v1,mobilenumberinput:message ? "invalid" : undefined}}))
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

      setgroupa01df((prev: any) => ({ ...prev, mobilenumberinput: mobile}))
      // confirmMsg
      setConfirmMsg(true);
      setConfirmModal((pre:any)=>({...pre,
        confirmMsgTitle:"",
        confirmMsgContent:"",
        confirmFun: handleConfirmonUpdate
      }))
      let code:any= allCode;
      if (code != '') {
        let codeStates: any = {};
        codeStates['table'] = table80218,
        codeStates['settable'] = settable80218,
        codeStates['table80218'] = table80218Props,
        codeStates['settable80218'] = settable80218Props,
        codeStates['group'] = groupa01df,
        codeStates['setgroup'] = setgroupa01df,
        codeStates['groupa01df'] = groupa01dfProps,
        codeStates['setgroupa01df'] = setgroupa01dfProps,
        codeStates['barchart'] = barchartb31d4,
        codeStates['setbarchart'] = setbarchartb31d4,
        codeStates['datepicker'] = datepickerb0c36,
        codeStates['setdatepicker'] = setdatepickerb0c36,
        codeStates['textinput'] = textinput6c757,
        codeStates['settextinput'] = settextinput6c757,
        codeStates['documentuploadpanel'] = documentuploadpanel20a21,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpanel20a21,
        codeStates['signature'] = signature60439,
        codeStates['setsignature'] = setsignature60439,
        codeStates['documentviewer'] = documentviewer49b8c,
        codeStates['setdocumentviewer'] = setdocumentviewer49b8c,
        codeStates['combobox'] = combobox1ed85,
        codeStates['setcombobox'] = setcombobox1ed85,
        codeStates['dropdown'] = dropdownde347,
        codeStates['setdropdown'] = setdropdownde347,
        codeStates['avatar'] = avatar24652,
        codeStates['setavatar'] = setavatar24652,
        codeStates['label'] = label90e35,
        codeStates['setlabel'] = setlabel90e35,
        codeStates['qrcode'] = qrcodebeb59,
        codeStates['setqrcode'] = setqrcodebeb59,
        codeStates['button'] = button889d5,
        codeStates['setbutton'] = setbutton889d5,
        codeStates['card'] = cardc1dc3,
        codeStates['setcard'] = setcardc1dc3,
        codeStates['checkbox'] = checkbox73039,
        codeStates['setcheckbox'] = setcheckbox73039,
        codeStates['mobilenumberinput'] = mobilenumberinputf5e7d,
        codeStates['setmobilenumberinput'] = setmobilenumberinputf5e7d,
        codeStates['slider'] = slider4251f,
        codeStates['setslider'] = setslider4251f,
        codeStates['dhgdhf'] = dhgdhf060b7,
        codeStates['setdhgdhf'] = setdhgdhf060b7,
        codeStates['dhgdhf060b7'] = dhgdhf060b7Props,
        codeStates['setdhgdhf060b7'] = setdhgdhf060b7Props,
        codeStates['mytable'] = mytablea3a10,
        codeStates['setmytable'] = setmytablea3a10,
        codeStates['mytablea3a10'] = mytablea3a10Props,
        codeStates['setmytablea3a10'] = setmytablea3a10Props,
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

  async function handleConfirmonUpdate(){
  }

  if (mobilenumberinputf5e7d?.isHidden) {
    return <></>;
  }

  return (
    <div
      style={{gridColumn: `13 / 16`,gridRow: `170 / 189`, gap:``, height: `100%`, overflow: 'auto'}} >
      <ConfirmModal confirmMsg={confirmMsg} setConfirmMsg={setConfirmMsg} confirmMsgTitle={confirmModal.confirmMsgTitle} confirmMsgContent={confirmModal.confirmMsgContent} handleConfirm={confirmModal.confirmFun} />

      <MobileNumberInput
        className="border border-red-500"
        label='Mobile number'
        topContent
        defaultCountry='IN'
        priorityCountries={['IN', 'ZM', 'GB', 'US']}
        value={mobile}
        hasClear
        onChange={e => {
          setMobile(e.target.value)
          setError(undefined)
          setgroupa01df((prev: any) => ({ ...prev, mobilenumberinput: e.target.value }))
        }}
        onValueChange={setDetails}
        onBlur={handleSubmit}
        validationState={error ? 'invalid' : undefined}
        errorMessage={error}
        needTooltip={true}
        tooltipProps={{title:"MobileNumberInput",placement:"top-start"}}
      />
    </div>
  )
}

export default MobileNumberInputmobilenumberinput
