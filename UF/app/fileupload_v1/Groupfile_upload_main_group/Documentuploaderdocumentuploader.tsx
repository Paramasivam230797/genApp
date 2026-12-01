
'use client'
import React, { useContext, useEffect,useState } from 'react'  
import { useGlobal } from '@/context/GlobalContext'
import { AxiosService } from "@/app/components/axiosService";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import DocumentUploader from '@/components/DocumentUploader';
import { codeExecution } from '@/app/utils/codeExecution';
import i18n from '@/app/components/i18n';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { v4 as uuidv4 } from 'uuid';
import { Text } from '@/components/Text';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';

const Documentuploaderdocumentuploader = ({checkToAdd,setCheckToAdd,refetch,setRefetch,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const [uploaderType,setUploaderType]=useState<string>("string");
  const [allCode,setAllCode]=useState<any>("");
  let customCode:any;
  

   const handleMapper=async () => {
    try{     
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "9a820e95f24940b78938073c2b469914",
        "d17db01fdaad47d88ccffccd93d7c7b2"
      );
      if(orchestrationData?.data?.error == true){
        return
      }
      setAllCode(orchestrationData?.data?.code);
      setUploaderType(orchestrationData?.data?.dataType)
    }catch(err){
        console.log(err);
    }
  }
  useEffect(()=>{
    handleMapper();
  },[])
  const keyset: any = i18n.keyset('language');
  const singleSelect = uploaderType === "string[]" || uploaderType === "array" ? false : true;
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
  const handleCustomCode=async () => {
    let code:any=allCode||''
    if (code != '') {
      let codeStates: any = {};
        codeStates['file_upload_main_group'] = file_upload_main_group69914,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group69914,
        codeStates['file_upload_main_group69914'] = file_upload_main_group69914Props,
        codeStates['setfile_upload_main_group69914'] = setfile_upload_main_group69914Props,
        codeStates['divider_top'] = divider_topc6b0a,
        codeStates['setdivider_top'] = setdivider_topc6b0a,
        codeStates['documentuploader'] = documentuploader7c7b2,
        codeStates['setdocumentuploader'] = setdocumentuploader7c7b2,
        codeStates['divider'] = divider7e940,
        codeStates['setdivider'] = setdivider7e940,
        codeStates['cancel_btn'] = cancel_btn8f797,
        codeStates['setcancel_btn'] = setcancel_btn8f797,
        codeStates['submit_btn'] = submit_btnedd0d,
        codeStates['setsubmit_btn'] = setsubmit_btnedd0d,
      customCode = codeExecution(code,codeStates);
    }
  }
  const handleClick = async (file:any) => {
    setfile_upload_main_group69914((prev: any) => ({ ...prev, documentuploader: file }))
      handleCustomCode()
    }



  if (documentuploader7c7b2?.isHidden) {
    return <></>
  }

  return (
    <div   
      style={{gridColumn: `1 / 25`,gridRow: `5 / 62`, gap:``, height: `100%`, overflow: 'auto'}} >
      <DocumentUploader
        className=""
        id="documentuploader7c7b2"
        value={file_upload_main_group69914?.documentuploader}
        dropzoneOptions={{
          maxSize: 1024 * 1024 * 1 // 1MB
        }}
        contentAlign={"center"}
        onChange={handleClick}
        preview={true}
        draggable={true}
        singleSelect={singleSelect}
        disabled= {documentuploader7c7b2?.isDisabled ? true : false}
        viewType="onScreen"
        DbType={"dfs"}
        enableEncryption={""}
        fileNamingPreference={"keep_original_file_name"}
      />
    </div>
  )
}

export default Documentuploaderdocumentuploader





