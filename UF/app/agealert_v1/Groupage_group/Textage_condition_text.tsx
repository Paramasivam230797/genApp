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

const Textage_condition_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {new_text20b05, setnew_text20b05}= useContext(TotalContext) as TotalContextProps;
  const {age_condition_text4ba0d, setage_condition_text4ba0d}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388, setcondition_text_groupe8388}= useContext(TotalContext) as TotalContextProps;
  const {condition_text_groupe8388Props, setcondition_text_groupe8388Props}= useContext(TotalContext) as TotalContextProps;
  const {age_condition_text4ba0dProps, setage_condition_text4ba0dProps} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[age_condition_text4ba0d?.refresh])

  if (age_condition_text4ba0d?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `2 / 8`,gridRow: `1 / 7`, gap:``, height: `100%`}} >
<Text
  contentAlign={"left"}
  className="!text-[#8a63d2]"
  variant="subheader-2"
  color="primary"
>
      {keyset("Shown if the applicant is under 21")}
</Text>
  </div>
  )
}

export default Textage_condition_text
