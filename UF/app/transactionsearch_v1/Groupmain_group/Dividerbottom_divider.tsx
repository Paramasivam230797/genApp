'use client'



import React, { useContext,useEffect } from 'react' 
import { Divider } from '@/components/Divider';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment'
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

const Dividerbottom_divider = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing,controlData}:any) => {
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {main_group2004e, setmain_group2004e}= useContext(TotalContext) as TotalContextProps;
  const {main_group2004eProps, setmain_group2004eProps}= useContext(TotalContext) as TotalContextProps;
  const {top_dividercf423, settop_dividercf423}= useContext(TotalContext) as TotalContextProps;
  const {trs_created_date787a1, settrs_created_date787a1}= useContext(TotalContext) as TotalContextProps;
  const {debtor_account_no4d280, setdebtor_account_no4d280}= useContext(TotalContext) as TotalContextProps;
  const {debtor_name2a095, setdebtor_name2a095}= useContext(TotalContext) as TotalContextProps;
  const {creditor_account_no2a769, setcreditor_account_no2a769}= useContext(TotalContext) as TotalContextProps;
  const {payment_currency76f22, setpayment_currency76f22}= useContext(TotalContext) as TotalContextProps;
  const {payment_amount71057, setpayment_amount71057}= useContext(TotalContext) as TotalContextProps;
  const {uuid99c55, setuuid99c55}= useContext(TotalContext) as TotalContextProps;
  const {statusb4c12, setstatusb4c12}= useContext(TotalContext) as TotalContextProps;
  const {bottom_dividerd100e, setbottom_dividerd100e}= useContext(TotalContext) as TotalContextProps;
  const {search26ced, setsearch26ced}= useContext(TotalContext) as TotalContextProps;
  const {clearf5757, setclearf5757}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async()=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[bottom_dividerd100e?.refresh])

  if (bottom_dividerd100e?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 25`,gridRow: `52 / 55`, gap:``, height: `100%`}} >
<Divider
  className=""
  direction="horizontal"
  position="middle"
  color="#d9d9d9"
  thickness={2}
/>
  </div>
  )
}

export default Dividerbottom_divider
