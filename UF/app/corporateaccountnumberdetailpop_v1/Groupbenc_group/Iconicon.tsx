'use client'


import React, { useContext,useEffect } from 'react';
import { Icon } from '@/components/Icon';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
const Iconicon = ({encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
  /////////////
  //another screen
  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps
  const {icon9216f, seticon9216f}= useContext(TotalContext) as TotalContextProps
  const {account_holder_name50d62, setaccount_holder_name50d62}= useContext(TotalContext) as TotalContextProps
  const {account_numberf0394, setaccount_numberf0394}= useContext(TotalContext) as TotalContextProps
  //////////////
  const handleCode=async () => {
    let code:any;
    //get orchestration data for icon
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "25f72908b2aad59b37d3d69c1fa01484",
      "d878105cb936010e9e4924cf4699216f"
    );
    code=orchestrationData?.data?.code
    if (code == '') {
      //toast(code?.data?.errorDetails?.message, 'danger')
      //return
    }  else if (code != '') {
      let codeStates: any = {}
      codeExecution(code,codeStates)
    }
  }

  useEffect(() => {
    handleCode()
  }, [])

  if (icon9216f?.isHidden) {
    return <></>
  }

return (
  <div 
    style={{gridColumn: `2 / 5`,gridRow: `2 / 13`, gap:``, height: `100%`, overflow: 'auto'
 }} >
    <Icon 
      className="!text-blue-700"
      data="MdAccountBalance"
      contentAlign={"center"}
    />
  </div>
  )
}

export default Iconicon
