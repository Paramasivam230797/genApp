'use client'



import React, { useContext,useEffect } from 'react' 
import { Divider } from '@/components/Divider';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment'
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

const Dividerdivider = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing,controlData}:any) => {
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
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
  //////////////

  const handleMapperValue=async()=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[divider42bd0?.refresh])

  if (divider42bd0?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `12 / 13`,gridRow: `1 / 29`, gap:``, height: `100%`}} >
<Divider
  className=""
  direction="vertical"
  position="middle"
  color="#d0d0d0"
  thickness={2}
/>
  </div>
  )
}

export default Dividerdivider
