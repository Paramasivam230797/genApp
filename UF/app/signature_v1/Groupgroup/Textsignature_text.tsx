'use client'


import React, { useContext,useEffect } from 'react';
import { Text } from '@/components/Text';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import i18n from '@/app/components/i18n';

const Textsignature_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {groupe75e6, setgroupe75e6}= useContext(TotalContext) as TotalContextProps;
  const {groupe75e6Props, setgroupe75e6Props}= useContext(TotalContext) as TotalContextProps;
  const {signature_textbddc4, setsignature_textbddc4}= useContext(TotalContext) as TotalContextProps;
  const {signature593af, setsignature593af}= useContext(TotalContext) as TotalContextProps;
  const {submit_btne4cd2, setsubmit_btne4cd2}= useContext(TotalContext) as TotalContextProps;
  const {signature_textbddc4Props, setsignature_textbddc4Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[signature_textbddc4?.refresh])

  if (signature_textbddc4?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 11`,gridRow: `1 / 8`, gap:``, height: `100%`}} >
<Text
  contentAlign={"left"}
  className=""
  variant="subheader-3"
  color="primary"
>
      {keyset("Signature")}
</Text>
  </div>
  )
}

export default Textsignature_text
