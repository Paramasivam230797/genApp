'use client'



import React, { useContext,useEffect } from 'react' 
import { Divider } from '@/components/Divider';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment'
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

const Dividerconfirm_divider = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing,controlData}:any) => {
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps;
  const {benificiary_text9d96a, setbenificiary_text9d96a}= useContext(TotalContext) as TotalContextProps;
  const {crnamesearch3e52f, setcrnamesearch3e52f}= useContext(TotalContext) as TotalContextProps;
  const {searchc8758, setsearchc8758}= useContext(TotalContext) as TotalContextProps;
  const {ben_divider33ac0, setben_divider33ac0}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps;
  const {confirm_dividerc881f, setconfirm_dividerc881f}= useContext(TotalContext) as TotalContextProps;
  const {cancel_button690e6, setcancel_button690e6}= useContext(TotalContext) as TotalContextProps;
  const {confirm_button32510, setconfirm_button32510}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async()=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[confirm_dividerc881f?.refresh])

  if (confirm_dividerc881f?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 25`,gridRow: `77 / 82`, gap:``, height: `100%`}} >
<Divider
  className=""
  direction="horizontal"
  position="middle"
  color="#c4c0c0"
  thickness={2}
/>
  </div>
  )
}

export default Dividerconfirm_divider
