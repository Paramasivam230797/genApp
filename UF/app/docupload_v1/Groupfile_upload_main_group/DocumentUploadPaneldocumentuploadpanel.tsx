
'use client'
import React, { useContext, useEffect,useState } from 'react'  
import { useGlobal } from '@/context/GlobalContext'
import { AxiosService } from "@/app/components/axiosService";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import DocumentUploadPanel from '@/components/DocumentUploadPanel';
import { codeExecution } from '@/app/utils/codeExecution';
import i18n from '@/app/components/i18n';
import { Text } from '@/components/Text';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import * as v from 'valibot';

const DocumentUploadPaneldocumentuploadpanel = ({checkToAdd,setCheckToAdd,refetch,setRefetch,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const [uploaderType,setUploaderType]=useState<string>("string");
  const [allCode,setAllCode]=useState<any>("");
  let customCode:any;
  

   const handleMapper=async () => {
    try{     
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "cbad1422ec5b135131c40f9101a7f67b",
        "eed81a072de343b09b682ee0937deb05"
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
  const {file_upload_main_group7f67b, setfile_upload_main_group7f67b}= useContext(TotalContext) as TotalContextProps;
  const {file_upload_main_group7f67bProps, setfile_upload_main_group7f67bProps}= useContext(TotalContext) as TotalContextProps;
  const {divider_top04ea6, setdivider_top04ea6}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpaneldeb05, setdocumentuploadpaneldeb05}= useContext(TotalContext) as TotalContextProps;
  const {dividerbfe2d, setdividerbfe2d}= useContext(TotalContext) as TotalContextProps;
  const {cancel_btn01d0f, setcancel_btn01d0f}= useContext(TotalContext) as TotalContextProps;
  const {submit_btn63ec5, setsubmit_btn63ec5}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const handleCustomCode=async () => {
    let code:any=allCode||''
    if (code != '') {
      let codeStates: any = {};
        codeStates['file_upload_main_group'] = file_upload_main_group7f67b,
        codeStates['setfile_upload_main_group'] = setfile_upload_main_group7f67b,
        codeStates['file_upload_main_group7f67b'] = file_upload_main_group7f67bProps,
        codeStates['setfile_upload_main_group7f67b'] = setfile_upload_main_group7f67bProps,
        codeStates['divider_top'] = divider_top04ea6,
        codeStates['setdivider_top'] = setdivider_top04ea6,
        codeStates['documentuploadpanel'] = documentuploadpaneldeb05,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpaneldeb05,
        codeStates['divider'] = dividerbfe2d,
        codeStates['setdivider'] = setdividerbfe2d,
        codeStates['cancel_btn'] = cancel_btn01d0f,
        codeStates['setcancel_btn'] = setcancel_btn01d0f,
        codeStates['submit_btn'] = submit_btn63ec5,
        codeStates['setsubmit_btn'] = setsubmit_btn63ec5,
      customCode = codeExecution(code,codeStates);
    }
  }

  const handleDocumentSubmit = async (files:any) => {
    setfile_upload_main_group7f67b((prev: any) => ({ ...prev, documentuploadpanel: files }))
      handleCustomCode()
    }

  if (documentuploadpaneldeb05?.isHidden) {
    return <></>
  }

  return (
    <div   
      style={{gridColumn: `1 / 25`,gridRow: `5 / 182`, gap:``, height: `100%`, overflow: 'auto'}} >
      <DocumentUploadPanel
        className=""
        // contentAlign={"center"}
        onChange={handleDocumentSubmit}
        singleSelect={singleSelect}
        //disabled= {documentuploadpaneldeb05?.isDisabled ? true : false}
        documentfields={ [
  {
    "id": "Attach Bill of Sale",
    "label": "Bill of Sale",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Military Status Certificate",
    "label": "Military Status Certificate",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Load Data",
    "label": "Load Data",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Final Statement",
    "label": "Final Statement",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Last Payment Statement",
    "label": "Last Payment Statement",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Affidavit of Debt",
    "label": "Affidavit of Debt",
    "icon": "",
    "accept": [],
    "multiple": false
  },
  {
    "id": "Attach Affidavit of Debt request",
    "label": "Affidavit of Debt request",
    "icon": "",
    "accept": [],
    "multiple": false
  }
] }
        DbType={"dfs"}
        enableEncryption={""}
        fileNamingPreference={"use_system_generated_name"}
      />
    </div>
  )
}

export default DocumentUploadPaneldocumentuploadpanel
