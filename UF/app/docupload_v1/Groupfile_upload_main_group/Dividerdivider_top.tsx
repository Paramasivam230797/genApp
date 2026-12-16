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
  const {file_upload_main_group7f67b, setfile_upload_main_group7f67b}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group7f67bProps, setfile_upload_main_group7f67bProps}= useContext(TotalContext) as TotalContextProps;
  const {divider_top04ea6, setdivider_top04ea6}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpaneldeb05, setdocumentuploadpaneldeb05}= useContext(TotalContext) as TotalContextProps;
  const {dividerbfe2d, setdividerbfe2d}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn01d0f, setcancel_btn01d0f}= useContext(TotalContext) as TotalContextProps;
  const {submit_btn63ec5, setsubmit_btn63ec5}= useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async()=>{
  }

  useEffect(()=>{
    handleMapperValue()
  },[divider_top04ea6?.refresh])

  if (divider_top04ea6?.isHidden) {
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
