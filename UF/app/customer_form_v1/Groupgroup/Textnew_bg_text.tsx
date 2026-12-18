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

const Textnew_bg_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {create_new_group211a5, setcreate_new_group211a5}= useContext(TotalContext) as TotalContextProps;
  const {create_new_group211a5Props, setcreate_new_group211a5Props}= useContext(TotalContext) as TotalContextProps;
  const {group05eb6, setgroup05eb6}= useContext(TotalContext) as TotalContextProps;
  const {group05eb6Props, setgroup05eb6Props}= useContext(TotalContext) as TotalContextProps;
  const {new_bg_text46264, setnew_bg_text46264}= useContext(TotalContext) as TotalContextProps;
  const {create_btc9282, setcreate_btc9282}= useContext(TotalContext) as TotalContextProps;
  const {new_bg_text46264Props, setnew_bg_text46264Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[new_bg_text46264?.refresh])

  if (new_bg_text46264?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `4 / 22`,gridRow: `15 / 21`, gap:``, height: `100%`}} >
<Text
  contentAlign={"center"}
  className=""
  variant="subheader-3"
  color="primary"
>
      {keyset("New BG Application - new customer")}
</Text>
  </div>
  )
}

export default Textnew_bg_text
