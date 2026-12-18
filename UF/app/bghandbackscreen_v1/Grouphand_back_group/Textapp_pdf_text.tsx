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

const Textapp_pdf_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {overall_groupb4628, setoverall_groupb4628}= useContext(TotalContext) as TotalContextProps;
  const {overall_groupb4628Props, setoverall_groupb4628Props}= useContext(TotalContext) as TotalContextProps;
  const {hand_back_group2fa28, sethand_back_group2fa28}= useContext(TotalContext) as TotalContextProps;
  const {hand_back_group2fa28Props, sethand_back_group2fa28Props}= useContext(TotalContext) as TotalContextProps;
  const {text30518, settext30518}= useContext(TotalContext) as TotalContextProps;
  const {app_pdf_text682da, setapp_pdf_text682da}= useContext(TotalContext) as TotalContextProps;
  const {application_nocea3d, setapplication_nocea3d}= useContext(TotalContext) as TotalContextProps;
  const {sms_email_textb0195, setsms_email_textb0195}= useContext(TotalContext) as TotalContextProps;
  const {app_pdf_text682daProps, setapp_pdf_text682daProps} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[app_pdf_text682da?.refresh])

  if (app_pdf_text682da?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `5 / 22`,gridRow: `25 / 31`, gap:``, height: `100%`}} >
<Text
  contentAlign={"center"}
  className=""
  variant="subheader-3"
  color="primary"
>
      {keyset("Application PDF created - Application no.")}
</Text>
  </div>
  )
}

export default Textapp_pdf_text
