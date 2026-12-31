'use client'
import axios from 'axios';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { Signature, SignatureRef } from '@/components/Signature';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import i18n from '@/app/components/i18n';
import * as v from 'valibot';

const Signaturesignature = ({checkToAdd,setCheckToAdd,refetch,setRefetch,setIsProcessing,controlData}:any) => {  
  const sigCanvas = useRef<SignatureRef>(null);
  const keyset: any = i18n.keyset('language');
    /////////////
   //another screen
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
  //////////////

  async function convertUrlToFile(dataUrl: string): Promise<{ file: File, url: string } | null> {
    try {
      const [header, base64] = dataUrl.split(',');
      const mimeMatch = header.match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'image/png';
      const binary = atob(base64);
      const array = Uint8Array.from(binary, char => char.charCodeAt(0));
      const blob = new Blob([array], { type: mime });

      // same file shape DocumentUploader produces, so the submitting button uploads it (uploadimg) and stores the returned key
      const fileNamingPreference = "use_system_generated_name";
      const fileName = `signature${fileNamingPreference == 'use_system_generated_name' ? '_' + Date.now() : ''}.png`;
      const file = new File([blob], fileName, { type: mime });
      Object.defineProperty(file, 'DbType', { value: "dfs", writable: true, enumerable: true });
      Object.defineProperty(file, 'returnType', { value: 'string', writable: true, enumerable: true });
      Object.defineProperty(file, 'enableEncryption', { value: undefined, writable: true, enumerable: true });
      // true = new signature not uploaded yet; the submitting button flips it to false after upload
      Object.defineProperty(file, 'uploadPending', { value: true, writable: true, enumerable: true });
      const url = URL.createObjectURL(file);

      return { file, url };
    } catch (error) {
      console.error('Error converting data URL to file:', error);
      return null;
    }
  }


  const handleClick = async () => {
    if (sigCanvas.current?.isEmpty()) {
      alert('Signature is empty!')
      return
    }
    const dataUrl = sigCanvas.current!.toDataURL('image/png')
    const result = await convertUrlToFile(dataUrl)
    if (!result) return
    // stored as [{ file, url }] like DocumentUploader; the button uploads the file on submit and sends the returned key
    setgroupa01df((prev: any) => ({ ...prev, signature: [{ file: result.file, url: result.url }] }))
  }

  const handleClear = () => {
    sigCanvas.current?.clear()
    setgroupa01df((prev: any) => ({ ...prev, signature: [] }))
  }
  if (signature60439?.isHidden) {
    return <></>
  }
 
  useEffect(() => {
    if (typeof groupa01df?.signature == 'object' && groupa01df?.signature?.length == 0 || groupa01df?.signature=="" ) {
      sigCanvas?.current?.clear();
    }
  }, [groupa01df?.signature]);
 
 
 
  
  return (
    <div 
      style={{gridColumn: `13 / 16`,gridRow: `45 / 84`, gap:``, height: `100%`, overflow: 'auto'}} >
   
    <Signature
      className=""
      penColor='green'
      ref={sigCanvas}
      onEnd={handleClick}
      onClear={handleClear}
      needClear={true}
      clearButtonText="Clear" // Optional, defaults to "Clear"
    />
  </div>
  )
}

export default Signaturesignature
