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
  const {groupe75e6, setgroupe75e6}= useContext(TotalContext) as TotalContextProps;
  const {groupe75e6Props, setgroupe75e6Props}= useContext(TotalContext) as TotalContextProps;
  const {signature_textbddc4, setsignature_textbddc4}= useContext(TotalContext) as TotalContextProps;
  const {signature593af, setsignature593af}= useContext(TotalContext) as TotalContextProps;
  const {submit_btne4cd2, setsubmit_btne4cd2}= useContext(TotalContext) as TotalContextProps;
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
    // stored as [{ file, url }] like DocumentUploader; the button uploads it on submit
    setgroupe75e6((prev: any) => ({ ...prev, signature: [result] }))
  }

  const handleClear = () => {
    sigCanvas.current?.clear()
    setgroupe75e6((prev: any) => ({ ...prev, signature: [] }))
  }
  if (signature593af?.isHidden) {
    return <></>
  }
  useEffect(() => {
    if (typeof groupe75e6?.signature == 'object' && groupe75e6?.signature?.length == 0 || groupe75e6?.signature=="" ) {
      sigCanvas?.current?.clear();
    }
  }, [groupe75e6?.signature]);
 
  
  return (
    <div 
      style={{gridColumn: `1 / 25`,gridRow: `9 / 75`, gap:``, height: `100%`, overflow: 'auto'}} >
   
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
