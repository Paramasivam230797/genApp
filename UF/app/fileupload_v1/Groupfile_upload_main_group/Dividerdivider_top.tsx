'use client'



import React, { useContext,useEffect } from 'react' 
import { Divider } from '@/components/Divider';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment'
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

const Dividerdivider_top = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing,controlData}:any) => {
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {file_upload_main_group69914, setfile_upload_main_group69914}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group69914Props, setfile_upload_main_group69914Props}= useContext(TotalContext) as TotalContextProps;
  const {divider_topc6b0a, setdivider_topc6b0a}= useContext(TotalContext) as TotalContextProps;
  const {documentuploader7c7b2, setdocumentuploader7c7b2}= useContext(TotalContext) as TotalContextProps;
  const {divider7e940, setdivider7e940}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn8f797, setcancel_btn8f797}= useContext(TotalContext) as TotalContextProps;
  const {submit_btnedd0d, setsubmit_btnedd0d}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async()=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[divider_topc6b0a?.refresh])

  if (divider_topc6b0a?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 25`,gridRow: `1 / 4`, gap:``, height: `100%`}} >
<Divider
  className=""
  direction="horizontal"
  position="middle"
  color="#d0d0d0"
  thickness={2}
/>
  </div>
  )
}

export default Dividerdivider_top
