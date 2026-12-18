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

const Textapplication_no = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {application_nocea3dProps, setapplication_nocea3dProps} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[application_nocea3d?.refresh])

  if (application_nocea3d?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `8 / 19`,gridRow: `32 / 39`, gap:``, height: `100%`}} >
<Text
  contentAlign={"center"}
  className=""
  variant="subheader-3"
  color="primary"
>
      {keyset(String((isDynamic ? item?.application_no : hand_back_group2fa28?.application_no) ?? ""))}
</Text>
  </div>
  )
}

export default Textapplication_no
