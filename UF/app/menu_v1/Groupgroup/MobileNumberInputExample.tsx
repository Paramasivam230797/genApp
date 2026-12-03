'use client'

import React, { useContext, useEffect, useState } from 'react'
import {
  MobileNumberInput,
  MobileNumberChangeDetails,
  validateMobileNumber,
  parseMobileNumber,
  MOBILE_COUNTRIES
} from '@/components/MobileNumberInput'
import { TotalContext, TotalContextProps } from '@/app/globalContext'
import { useInfoMsg } from "@/app/components/infoMsgHandler";

/**
 * Sample usage.
 *  - `value` / `onChange` work like TextInput: e.target.value is the full
 *    E.164 number ("+919771234560"), or '' when the field is empty.
 *  - Every country libphonenumber-js knows is offered (245); `priorityCountries`
 *    pins the common ones to the top of the list.
 *  - The component validates on blur and shows the error as a toast with a red
 *    border, the same way TextInput shows `errorMessage`.
 *  - With no `placeholder`, it shows a real example number for the country.
 *  - `onValueChange` gives the parsed parts (country, national number, isValid).
 *  - On submit, validate with the same exported rules, and pass the result
 *    back through `validationState` / `errorMessage`.
 */
export default function MobileNumberInputExample({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) {
  const [mobile, setMobile] = useState('')
  const [details, setDetails] = useState<MobileNumberChangeDetails | null>(null)
  const [error, setError] = useState<string | undefined>()
  const {group793ca, setgroup793ca}= useContext(TotalContext) as TotalContextProps;
  const toast:any=useInfoMsg(); 

  const handleSubmit = () => {
    try{
      setIsProcessing(true);
      if (!mobile) {
        setError('Mobile number is required')
        return
      }
      const { country, digits } = parseMobileNumber(mobile, MOBILE_COUNTRIES)
      setError(country ? validateMobileNumber(digits, country) : 'Select a country code')

      setgroup793ca((prev: any) => ({ ...prev, Example: mobile}))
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

  return (
   <div
   style={{          
        gridColumn: '1 / 25',
        gridRow: '34 / 197',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '5px',
        backgroundColor:'#ffffff',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}>
     {/* Grid placement wrapper: without an explicit gridColumn / gridRow the
         control collapses to one column (~1/24 width) and one 4px auto row. */}
     <div
       style={{
         gridColumn: '2 / 10',
         gridRow: '3 / 21',
         height: '100%',
         display: 'flex',
         flexDirection: 'column'
       }}
     >
     <div style={{ flex: 1, minHeight: 0 }}>
     <MobileNumberInput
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
     />
     </div>
     </div>

   </div>

  )
}
