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

const Textdob_condition_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {overall_age_alert_groupf8d22, setoverall_age_alert_groupf8d22}= useContext(TotalContext) as TotalContextProps;
  const {overall_age_alert_groupf8d22Props, setoverall_age_alert_groupf8d22Props}= useContext(TotalContext) as TotalContextProps;
  const {age_group3d30d, setage_group3d30d}= useContext(TotalContext) as TotalContextProps;
  const {age_group3d30dProps, setage_group3d30dProps}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388, setcondition_text_groupe8388}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388Props, setcondition_text_groupe8388Props}= useContext(TotalContext) as TotalContextProps;
  const {age_limit_texte13dd, setage_limit_texte13dd}= useContext(TotalContext) as TotalContextProps;
  const {dob_condition_textf5c3d, setdob_condition_textf5c3d}= useContext(TotalContext) as TotalContextProps;
  const {dob_condition_textf5c3dProps, setdob_condition_textf5c3dProps} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[dob_condition_textf5c3d?.refresh])

  if (dob_condition_textf5c3d?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 21`,gridRow: `7 / 12`, gap:``, height: `100%`}} >
<Text
  contentAlign={"left"}
  className=""
  variant="subheader-3"
  color="primary"
>
      {keyset("Based on the date of birth you entered, you cant apply for the bank guarantee yet. Please hand the iPAD back to the staff member.")}
</Text>
  </div>
  )
}

export default Textdob_condition_text
