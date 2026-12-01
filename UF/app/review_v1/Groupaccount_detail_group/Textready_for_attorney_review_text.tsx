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

const Textready_for_attorney_review_text = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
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
  const {review_mani_group5c4b1, setreview_mani_group5c4b1}= useContext(TotalContext) as TotalContextProps;
  const {review_mani_group5c4b1Props, setreview_mani_group5c4b1Props}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91d, setaccount_detail_group5d91d}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91dProps, setaccount_detail_group5d91dProps}= useContext(TotalContext) as TotalContextProps;
  const {account_text5b1a1, setaccount_text5b1a1}= useContext(TotalContext) as TotalContextProps;
  const {account_nodf7f1, setaccount_nodf7f1}= useContext(TotalContext) as TotalContextProps;
  const {cust_name6acd2, setcust_name6acd2}= useContext(TotalContext) as TotalContextProps;
  const {divider42bd0, setdivider42bd0}= useContext(TotalContext) as TotalContextProps;
  const {state_code0774d, setstate_code0774d}= useContext(TotalContext) as TotalContextProps;
  const {venue_namea8b91, setvenue_namea8b91}= useContext(TotalContext) as TotalContextProps;
  const {status_checks_customwidget645d2, setstatus_checks_customwidget645d2}= useContext(TotalContext) as TotalContextProps;
  const {ready_for_attorney_review_text9b85d, setready_for_attorney_review_text9b85d}= useContext(TotalContext) as TotalContextProps;
  const {ready_for_attorney_review_text9b85dProps, setready_for_attorney_review_text9b85dProps} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[ready_for_attorney_review_text9b85d?.refresh])

  if (ready_for_attorney_review_text9b85d?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 5`,gridRow: `17 / 24`, gap:``, height: `100%`}} >
<Text
  contentAlign={"left"}
  className=""
  variant="subheader-3"
  color="primary"
  icon="MdOutlineDownloadDone"
  iconSize={22}
  iconDisplay="Start with Icon"
>
      {keyset("Ready for attorney review")}
</Text>
  </div>
  )
}

export default Textready_for_attorney_review_text
