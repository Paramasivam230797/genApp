

'use client'
import React, { useContext, useEffect, useRef, useState } from "react";
import i18n from "@/app/components/i18n";
import {Text} from "@/components/Text";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from "@/app/globalContext";
import DocViewer, { FileItem } from "@/components/DocumentViewer";
import { AxiosService } from "@/app/components/axiosService";
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
import { codeExecution } from "@/app/utils/codeExecution";
import imageNotFound from '@/app/assets/imageNotFound.png';
import { clampTransactionIndex, getTransactionAt, getTransactionCount, getImageTypeLabel } from "@/app/utils/scanQueue";
import decodeToken from "@/app/components/decodeToken";
import { flattenKeepInner } from '@/app/utils/commonfunctions';
import {commonSepareteDataFromTheObject, eventFunction, filterByKeys } from '@/app/utils/eventFunction';
import { getPublicEnv } from "@/app/components/public-env";

const DocumentViewerdocumentviewer = ({checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {disableParam, setDisableParam} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const [allCode,setAllCode]=useState<any>("");
  const allState:any= useContext(TotalContext) as TotalContextProps;
  const [uploaderType,setUploaderType]=useState<string>("string");
  const { validateRefetch, setValidateRefetch } = useContext(TotalContext) as TotalContextProps
  const validateRef = useRef<any>(null)
  const { validate, setValidate } = useContext(TotalContext) as TotalContextProps
  const {scansaveprocessui_v1, setscansaveprocessui_v1} = useContext(TotalContext) as TotalContextProps;
  const getViewerUser = (): string => {
    try {
      const decoded: any = token ? decodeToken(token) : null
      return decoded?.users || decoded?.loginId || ""
    } catch {
      return ""
    }
  };

   const handleMapper=async () => {
    try{     
      const orchestrationData: any = await AxiosService.post(
        '/UF/Orchestration',
        {
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:RTGS:AFK:scanSaveProcessUi:AFVK:v1",
          componentId: "2f07f01a54904a4c93e25f47cda01c61",
          controlId: "9b8e4edd435448ab98f68a59ea29df1d",
          isTable: false,
          from:"Button",
          accessProfile:accessProfile
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      if(orchestrationData?.data?.error == true){
        return
      }
      setAllCode(orchestrationData?.data?.code);
      if(orchestrationData?.data?.dataType=='string[]'||orchestrationData?.data?.dataType=='array')
      {
        setUploaderType('string[]')
      }
    }catch(err){
        console.log(err);
    }
  }
  useEffect(()=>{
    handleMapper();
  },[])
  const keyset:any=i18n.keyset("language");
  const toast:any=useInfoMsg();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [urlFormDataMap, setUrlFormDataMap] = useState<Record<string, any>>({});
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {overallgroup01c61, setoverallgroup01c61}= useContext(TotalContext) as TotalContextProps; 
  const {overallgroup01c61Props, setoverallgroup01c61Props}= useContext(TotalContext) as TotalContextProps; 
  const {controlgroupda197, setcontrolgroupda197}= useContext(TotalContext) as TotalContextProps; 
  const {controlgroupda197Props, setcontrolgroupda197Props}= useContext(TotalContext) as TotalContextProps; 
  const {control_tab_groupbc3e2, setcontrol_tab_groupbc3e2}= useContext(TotalContext) as TotalContextProps; 
  const {control_tab_groupbc3e2Props, setcontrol_tab_groupbc3e2Props}= useContext(TotalContext) as TotalContextProps; 
  const {button_group74f3e, setbutton_group74f3e}= useContext(TotalContext) as TotalContextProps; 
  const {button_group74f3eProps, setbutton_group74f3eProps}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_infofd0aa, setrtgs_infofd0aa}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_infofd0aaProps, setrtgs_infofd0aaProps}= useContext(TotalContext) as TotalContextProps; 
  const {allcontrols71c54, setallcontrols71c54}= useContext(TotalContext) as TotalContextProps; 
  const {allcontrols71c54Props, setallcontrols71c54Props}= useContext(TotalContext) as TotalContextProps; 
  const {commoninfof4607, setcommoninfof4607}= useContext(TotalContext) as TotalContextProps; 
  const {commoninfof4607Props, setcommoninfof4607Props}= useContext(TotalContext) as TotalContextProps; 
  const {basicinfo3d198, setbasicinfo3d198}= useContext(TotalContext) as TotalContextProps; 
  const {basicinfo3d198Props, setbasicinfo3d198Props}= useContext(TotalContext) as TotalContextProps; 
  const {additionalinfod2894, setadditionalinfod2894}= useContext(TotalContext) as TotalContextProps; 
  const {additionalinfod2894Props, setadditionalinfod2894Props}= useContext(TotalContext) as TotalContextProps; 
  const {verification_info0e33b, setverification_info0e33b}= useContext(TotalContext) as TotalContextProps; 
  const {verification_info0e33bProps, setverification_info0e33bProps}= useContext(TotalContext) as TotalContextProps; 
  const {listgroupdcdbd, setlistgroupdcdbd}= useContext(TotalContext) as TotalContextProps; 
  const {listgroupdcdbdProps, setlistgroupdcdbdProps}= useContext(TotalContext) as TotalContextProps; 
  const {list_tab_groupd6905, setlist_tab_groupd6905}= useContext(TotalContext) as TotalContextProps; 
  const {list_tab_groupd6905Props, setlist_tab_groupd6905Props}= useContext(TotalContext) as TotalContextProps; 
  const {document_list38c6e, setdocument_list38c6e}= useContext(TotalContext) as TotalContextProps; 
  const {document_list38c6eProps, setdocument_list38c6eProps}= useContext(TotalContext) as TotalContextProps; 
  const {doclisttable56e97, setdoclisttable56e97}= useContext(TotalContext) as TotalContextProps; 
  const {doclisttable56e97Props, setdoclisttable56e97Props}= useContext(TotalContext) as TotalContextProps; 
  const {validation_listae827, setvalidation_listae827}= useContext(TotalContext) as TotalContextProps; 
  const {validation_listae827Props, setvalidation_listae827Props}= useContext(TotalContext) as TotalContextProps; 
  const {valdnlisttable17ec7, setvaldnlisttable17ec7}= useContext(TotalContext) as TotalContextProps; 
  const {valdnlisttable17ec7Props, setvaldnlisttable17ec7Props}= useContext(TotalContext) as TotalContextProps; 
  const {comment_list72944, setcomment_list72944}= useContext(TotalContext) as TotalContextProps; 
  const {comment_list72944Props, setcomment_list72944Props}= useContext(TotalContext) as TotalContextProps; 
  const {cmntlisttable02d0e, setcmntlisttable02d0e}= useContext(TotalContext) as TotalContextProps; 
  const {cmntlisttable02d0eProps, setcmntlisttable02d0eProps}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_lista0a19, setrtgs_lista0a19}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_lista0a19Props, setrtgs_lista0a19Props}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_grpcf7d8, setrtgs_list_grpcf7d8}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_grpcf7d8Props, setrtgs_list_grpcf7d8Props}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_tble_groupab24b, setrtgs_list_tble_groupab24b}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_tble_groupab24bProps, setrtgs_list_tble_groupab24bProps}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_table2926a, setrtgs_list_table2926a}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_table2926aProps, setrtgs_list_table2926aProps}= useContext(TotalContext) as TotalContextProps; 
  const {group05462, setgroup05462}= useContext(TotalContext) as TotalContextProps; 
  const {group05462Props, setgroup05462Props}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_tab_grp28533, setrtgs_list_tab_grp28533}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_tab_grp28533Props, setrtgs_list_tab_grp28533Props}= useContext(TotalContext) as TotalContextProps; 
  const {documnt_list3a31d, setdocumnt_list3a31d}= useContext(TotalContext) as TotalContextProps; 
  const {documnt_list3a31dProps, setdocumnt_list3a31dProps}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_lst_doc_list_table32147, setrtgs_lst_doc_list_table32147}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_lst_doc_list_table32147Props, setrtgs_lst_doc_list_table32147Props}= useContext(TotalContext) as TotalContextProps; 
  const {validtn_list10f93, setvalidtn_list10f93}= useContext(TotalContext) as TotalContextProps; 
  const {validtn_list10f93Props, setvalidtn_list10f93Props}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_validtn_table84666, setrtgs_list_validtn_table84666}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_validtn_table84666Props, setrtgs_list_validtn_table84666Props}= useContext(TotalContext) as TotalContextProps; 
  const {cmnt_liste161c, setcmnt_liste161c}= useContext(TotalContext) as TotalContextProps; 
  const {cmnt_liste161cProps, setcmnt_liste161cProps}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_cmnts_list2148d, setrtgs_list_cmnts_list2148d}= useContext(TotalContext) as TotalContextProps; 
  const {rtgs_list_cmnts_list2148dProps, setrtgs_list_cmnts_list2148dProps}= useContext(TotalContext) as TotalContextProps; 
  const {documentviewer9df1d, setdocumentviewer9df1d}= useContext(TotalContext) as TotalContextProps; 
  //////////////
   let customCode:any;
  const handleCustomCode=async () => {
    let code:any=allCode||''
    if (code != '') {
      let codeStates: any = {};
        codeStates['overallgroup'] = overallgroup01c61,
        codeStates['setoverallgroup'] = setoverallgroup01c61,
        codeStates['overallgroup01c61'] = overallgroup01c61Props,
        codeStates['setoverallgroup01c61'] = setoverallgroup01c61Props,
        codeStates['controlgroup'] = controlgroupda197,
        codeStates['setcontrolgroup'] = setcontrolgroupda197,
        codeStates['controlgroupda197'] = controlgroupda197Props,
        codeStates['setcontrolgroupda197'] = setcontrolgroupda197Props,
        codeStates['control_tab_group'] = control_tab_groupbc3e2,
        codeStates['setcontrol_tab_group'] = setcontrol_tab_groupbc3e2,
        codeStates['control_tab_groupbc3e2'] = control_tab_groupbc3e2Props,
        codeStates['setcontrol_tab_groupbc3e2'] = setcontrol_tab_groupbc3e2Props,
        codeStates['button_group'] = button_group74f3e,
        codeStates['setbutton_group'] = setbutton_group74f3e,
        codeStates['button_group74f3e'] = button_group74f3eProps,
        codeStates['setbutton_group74f3e'] = setbutton_group74f3eProps,
        codeStates['rtgs_info'] = rtgs_infofd0aa,
        codeStates['setrtgs_info'] = setrtgs_infofd0aa,
        codeStates['rtgs_infofd0aa'] = rtgs_infofd0aaProps,
        codeStates['setrtgs_infofd0aa'] = setrtgs_infofd0aaProps,
        codeStates['allcontrols'] = allcontrols71c54,
        codeStates['setallcontrols'] = setallcontrols71c54,
        codeStates['allcontrols71c54'] = allcontrols71c54Props,
        codeStates['setallcontrols71c54'] = setallcontrols71c54Props,
        codeStates['commoninfo'] = commoninfof4607,
        codeStates['setcommoninfo'] = setcommoninfof4607,
        codeStates['commoninfof4607'] = commoninfof4607Props,
        codeStates['setcommoninfof4607'] = setcommoninfof4607Props,
        codeStates['basicinfo'] = basicinfo3d198,
        codeStates['setbasicinfo'] = setbasicinfo3d198,
        codeStates['basicinfo3d198'] = basicinfo3d198Props,
        codeStates['setbasicinfo3d198'] = setbasicinfo3d198Props,
        codeStates['additionalinfo'] = additionalinfod2894,
        codeStates['setadditionalinfo'] = setadditionalinfod2894,
        codeStates['additionalinfod2894'] = additionalinfod2894Props,
        codeStates['setadditionalinfod2894'] = setadditionalinfod2894Props,
        codeStates['verification_info'] = verification_info0e33b,
        codeStates['setverification_info'] = setverification_info0e33b,
        codeStates['verification_info0e33b'] = verification_info0e33bProps,
        codeStates['setverification_info0e33b'] = setverification_info0e33bProps,
        codeStates['listgroup'] = listgroupdcdbd,
        codeStates['setlistgroup'] = setlistgroupdcdbd,
        codeStates['listgroupdcdbd'] = listgroupdcdbdProps,
        codeStates['setlistgroupdcdbd'] = setlistgroupdcdbdProps,
        codeStates['list_tab_group'] = list_tab_groupd6905,
        codeStates['setlist_tab_group'] = setlist_tab_groupd6905,
        codeStates['list_tab_groupd6905'] = list_tab_groupd6905Props,
        codeStates['setlist_tab_groupd6905'] = setlist_tab_groupd6905Props,
        codeStates['document_list'] = document_list38c6e,
        codeStates['setdocument_list'] = setdocument_list38c6e,
        codeStates['document_list38c6e'] = document_list38c6eProps,
        codeStates['setdocument_list38c6e'] = setdocument_list38c6eProps,
        codeStates['doclisttable'] = doclisttable56e97,
        codeStates['setdoclisttable'] = setdoclisttable56e97,
        codeStates['doclisttable56e97'] = doclisttable56e97Props,
        codeStates['setdoclisttable56e97'] = setdoclisttable56e97Props,
        codeStates['validation_list'] = validation_listae827,
        codeStates['setvalidation_list'] = setvalidation_listae827,
        codeStates['validation_listae827'] = validation_listae827Props,
        codeStates['setvalidation_listae827'] = setvalidation_listae827Props,
        codeStates['valdnlisttable'] = valdnlisttable17ec7,
        codeStates['setvaldnlisttable'] = setvaldnlisttable17ec7,
        codeStates['valdnlisttable17ec7'] = valdnlisttable17ec7Props,
        codeStates['setvaldnlisttable17ec7'] = setvaldnlisttable17ec7Props,
        codeStates['comment_list'] = comment_list72944,
        codeStates['setcomment_list'] = setcomment_list72944,
        codeStates['comment_list72944'] = comment_list72944Props,
        codeStates['setcomment_list72944'] = setcomment_list72944Props,
        codeStates['cmntlisttable'] = cmntlisttable02d0e,
        codeStates['setcmntlisttable'] = setcmntlisttable02d0e,
        codeStates['cmntlisttable02d0e'] = cmntlisttable02d0eProps,
        codeStates['setcmntlisttable02d0e'] = setcmntlisttable02d0eProps,
        codeStates['rtgs_list'] = rtgs_lista0a19,
        codeStates['setrtgs_list'] = setrtgs_lista0a19,
        codeStates['rtgs_lista0a19'] = rtgs_lista0a19Props,
        codeStates['setrtgs_lista0a19'] = setrtgs_lista0a19Props,
        codeStates['rtgs_list_grp'] = rtgs_list_grpcf7d8,
        codeStates['setrtgs_list_grp'] = setrtgs_list_grpcf7d8,
        codeStates['rtgs_list_grpcf7d8'] = rtgs_list_grpcf7d8Props,
        codeStates['setrtgs_list_grpcf7d8'] = setrtgs_list_grpcf7d8Props,
        codeStates['rtgs_list_tble_group'] = rtgs_list_tble_groupab24b,
        codeStates['setrtgs_list_tble_group'] = setrtgs_list_tble_groupab24b,
        codeStates['rtgs_list_tble_groupab24b'] = rtgs_list_tble_groupab24bProps,
        codeStates['setrtgs_list_tble_groupab24b'] = setrtgs_list_tble_groupab24bProps,
        codeStates['rtgs_list_table'] = rtgs_list_table2926a,
        codeStates['setrtgs_list_table'] = setrtgs_list_table2926a,
        codeStates['rtgs_list_table2926a'] = rtgs_list_table2926aProps,
        codeStates['setrtgs_list_table2926a'] = setrtgs_list_table2926aProps,
        codeStates['group'] = group05462,
        codeStates['setgroup'] = setgroup05462,
        codeStates['group05462'] = group05462Props,
        codeStates['setgroup05462'] = setgroup05462Props,
        codeStates['rtgs_list_tab_grp'] = rtgs_list_tab_grp28533,
        codeStates['setrtgs_list_tab_grp'] = setrtgs_list_tab_grp28533,
        codeStates['rtgs_list_tab_grp28533'] = rtgs_list_tab_grp28533Props,
        codeStates['setrtgs_list_tab_grp28533'] = setrtgs_list_tab_grp28533Props,
        codeStates['documnt_list'] = documnt_list3a31d,
        codeStates['setdocumnt_list'] = setdocumnt_list3a31d,
        codeStates['documnt_list3a31d'] = documnt_list3a31dProps,
        codeStates['setdocumnt_list3a31d'] = setdocumnt_list3a31dProps,
        codeStates['rtgs_lst_doc_list_table'] = rtgs_lst_doc_list_table32147,
        codeStates['setrtgs_lst_doc_list_table'] = setrtgs_lst_doc_list_table32147,
        codeStates['rtgs_lst_doc_list_table32147'] = rtgs_lst_doc_list_table32147Props,
        codeStates['setrtgs_lst_doc_list_table32147'] = setrtgs_lst_doc_list_table32147Props,
        codeStates['validtn_list'] = validtn_list10f93,
        codeStates['setvalidtn_list'] = setvalidtn_list10f93,
        codeStates['validtn_list10f93'] = validtn_list10f93Props,
        codeStates['setvalidtn_list10f93'] = setvalidtn_list10f93Props,
        codeStates['rtgs_list_validtn_table'] = rtgs_list_validtn_table84666,
        codeStates['setrtgs_list_validtn_table'] = setrtgs_list_validtn_table84666,
        codeStates['rtgs_list_validtn_table84666'] = rtgs_list_validtn_table84666Props,
        codeStates['setrtgs_list_validtn_table84666'] = setrtgs_list_validtn_table84666Props,
        codeStates['cmnt_list'] = cmnt_liste161c,
        codeStates['setcmnt_list'] = setcmnt_liste161c,
        codeStates['cmnt_liste161c'] = cmnt_liste161cProps,
        codeStates['setcmnt_liste161c'] = setcmnt_liste161cProps,
        codeStates['rtgs_list_cmnts_list'] = rtgs_list_cmnts_list2148d,
        codeStates['setrtgs_list_cmnts_list'] = setrtgs_list_cmnts_list2148d,
        codeStates['rtgs_list_cmnts_list2148d'] = rtgs_list_cmnts_list2148dProps,
        codeStates['setrtgs_list_cmnts_list2148d'] = setrtgs_list_cmnts_list2148dProps,
        codeStates['documentviewer'] = documentviewer9df1d,
        codeStates['setdocumentviewer'] = setdocumentviewer9df1d,
      customCode = codeExecution(code,codeStates);
    }
  }  
  const BUCKET = getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME');
  const DFS_PATH = getPublicEnv('NEXT_PUBLIC_DFS_PATH');
  const FULL_PATH = `${BUCKET}/${DFS_PATH}`;
  const isExternalUrl = (u: string) =>
    u.startsWith('http://') || u.startsWith('https://')
  // Freshly picked files from DocumentUploader are local object URLs; they are
  // already renderable and must not be resolved against DFS.
  const isLocalObjectUrl = (u: string) =>
    u.startsWith('blob:') || u.startsWith('data:')

  // The scanner reports a size as a string with its unit ("196.82 KB"), but
  // doc_size has to be a number in the viewer's docSizeUnit. That is left at its
  // default of KB so the DFS path keeps reading its own doc_size unchanged, so
  // the value is normalised to KB here. A bare number is read as bytes, and
  // anything unparseable gives 0, which the viewer renders as a dash.
  const parseFileSizeToKb = (filesize?: string | number): number => {
    if (filesize === null || filesize === undefined || filesize === '') return 0

    if (typeof filesize === 'number') {
      return Number.isFinite(filesize) ? filesize / 1024 : 0
    }

    const match = String(filesize).trim().match(/^([\d.,]+)\s*([a-zA-Z]*)$/)
    if (!match) return 0

    const amount = Number(match[1].replace(/,/g, ''))
    if (!Number.isFinite(amount)) return 0

    const toKb: Record<string, number> = {
      '': 1 / 1024,
      B: 1 / 1024,
      KB: 1,
      MB: 1024,
      GB: 1024 * 1024
    }

    const factor = toKb[match[2].toUpperCase()]

    return factor ? amount * factor : 0
  }

  const triggerDownload = (href: string, fileName: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }
  
  const handleDownload = async (file: FileItem) => {
    const { originalId, fileName, url } = file
    const downloadId = originalId || url


    try {
      if (!isExternalUrl(downloadId)) {
        // Non-external (DFS path): blob already fetched and cached in blobUrlMap
        triggerDownload(url,fileName)
        return
      }

      // External URL or no cached blob: proxy through backend to bypass CORS + force attachment
      const { data } = await AxiosService.post(
        '/UF/download',
        { id: downloadId },
        { responseType: 'blob' }
      )

      const blobUrl = URL.createObjectURL(new Blob([data]))
      triggerDownload(blobUrl, fileName)
      setTimeout(() => URL.revokeObjectURL(blobUrl), 100)
    } catch (err) {
      console.error('Download failed', err)
    }
  }
  // Reset current page index (and total file count) whenever the file list changes
  useEffect(() => {
    const raw: any[] = Array.isArray(overallgroup01c61?.url) ? overallgroup01c61.url : []
    if(overallgroup01c61Props?.scanType == 'CHEQUE'){
      let scanQueue: any = overallgroup01c61Props?.scanQueue || []
      const uniqueDocname = scanQueue.filter(
        (user: { DOCUMENTNAME: any }, index: any, self: any[]) =>
          index === self.findIndex(u => u.DOCUMENTNAME === user.DOCUMENTNAME)
      )
       setdocumentviewer9df1d((prev: any) => ({
        ...prev,
        dfdName: "url",
        uploaderType,
        currentIndex: 0,
        totalFiles: uniqueDocname?.length,
        data: files.length ? [raw[0]] : []
      }))
    }else
    {
      setdocumentviewer9df1d((prev: any) => ({
        ...prev,
        dfdName: "url",
        uploaderType,
        currentIndex: 0,
        totalFiles: files.length,
        data: files.length ? [raw[0]] : []
      }))
    }
    if (files.length === 0) return
  }, [files])

  // Called by DocViewer when user clicks Prev/Next
  const handleUrlIndexChange = (newIndex: number) => {
    if (files.length === 0) return
    let getSelectedImageData: any = {}
    setdocumentviewer9df1d((prev: any) => ({ ...prev, currentIndex: newIndex }))
  }
  /* ---------- CHEQUE transaction navigation ---------- */
  // The scan queue holds every scanned-but-unsaved url and scanIndex says which
  // transaction of it is on screen, so the skip buttons just move the pointer.
  const scanQueue: any[] = overallgroup01c61Props?.scanQueue || []
  const scanIndex: number = overallgroup01c61Props?.scanIndex ?? 0
  const transactionCount: number = getTransactionCount(scanQueue)

  const showTransaction = (index: number) => {
    const target = clampTransactionIndex(scanQueue, index)
    setoverallgroup01c61Props((pre: any) => ({ ...pre, scanIndex: target }))
    let resultData:any = getTransactionAt(scanQueue, target)
    for (let i = 0; i < resultData?.length; i++) {
      let temp:any = [];
      scanQueue.map((item:any) => {
        if (resultData[i]?.documentName == item?.DOCUMENTNAME) {
          temp.push(item);
        }
      });
      resultData[i] = {
        ...resultData[i],
        __allDoc: temp,
      };
    }
    setoverallgroup01c61((pre: any) => ({ ...pre, url: resultData }))
    setdocumentviewer9df1d((prev: any) => ({ ...prev, currentIndex: 0 }))
  }

  /* ---------- delete ---------- */
  // A dfd row and its queue item are the same image seen from two places, so
  // the deleted one has to be matched in both: _uuid when the scanner gave one,
  // the url otherwise.
  const imageUrlOf = (item: any): string =>
    typeof item === 'string' ? item.trim() : (item?.urlData || item?.url || '').trim()

  const isSameImage = (a: any, b: any): boolean => {
    if (!a || !b) return false
    if (a?._uuid && b?._uuid) return a._uuid === b._uuid
    const left = imageUrlOf(a)
    return !!left && left === imageUrlOf(b)
  }

  // DocViewer only reports which file the user removed; the dfd owns the list.
  // Nothing is deleted on the server here — the shortened list is what gets
  // saved, exactly like removing a file in DocumentUploader before a save.

  const handleDelete = (_file: FileItem, index: number) => {
    const raw: any = structuredClone(overallgroup01c61?.url)
    const rawArray: any[] = Array.isArray(raw) ? raw : raw ? [raw] : []
    const target: any = rawArray[index]
    if (!target) return
    // CHEQUE: the dfd holds only the transaction on screen, so the image has to
    // come out of the queue as well; a transaction whose last image goes stops
    // existing and the index steps back onto a real one.
    if (overallgroup01c61Props?.scanType === 'CHEQUE' && scanQueue.length) {
      const documentName: string = target.documentName
      let needToRemoveIndex:any =overallgroup01c61Props?.scanIndex||0
      rawArray.splice(needToRemoveIndex,1)
      setdocumentviewer9df1d((pre:any)=>({...pre,totalFiles:pre?.totalFiles-1||0}))
      let temp :any = overallgroup01c61Props?.scanQueue||[]
      let queueData= temp.filter((item:any)=>item.DOCUMENTNAME!= documentName)
      setoverallgroup01c61Props((pre:any)=>({...pre,scanIndex: 0, scanQueue:queueData   }))
      let screenData:any = scansaveprocessui_v1?.__data
      screenData.splice(needToRemoveIndex,1)
      let tempkeys:any[] = scansaveprocessui_v1?.__sessionGroups
      tempkeys?.map((node:any)=>{
          if(node in allState )
          {
            allState['set'+node](screenData[0]?.[node]||{})
          }
      })
      setscansaveprocessui_v1((prev: any) => ({...prev,__data:screenData,__currentIndex:0,__editIndex:0}))
      setoverallgroup01c61((pre: any) => ({ ...pre, url: getTransactionAt(queueData, 0) }))
      return
      const nextQueue: any[] = scanQueue.filter((item: any) => !isSameImage(item, target))
      const nextIndex: number = clampTransactionIndex(nextQueue, scanIndex)
      setoverallgroup01c61Props((pre: any) => ({ ...pre, scanQueue: nextQueue, scanIndex: nextIndex }))
      setoverallgroup01c61((pre: any) => ({ ...pre, url: getTransactionAt(nextQueue, nextIndex) }))
      return
    }

    setoverallgroup01c61((pre: any) => ({
      ...pre,
      url: rawArray.filter((_: any, i: number) => i !== index)
    }))
  }

  const extractFileName = (headers: Record<string, string>): string => {
    // Priority 1: file-name header
    if (headers['file-name']) return headers['file-name']
    // Priority 2: content-disposition
    const disposition = headers['content-disposition']
    if (disposition) {
      const match = disposition.match(/filename[*]?=(?:UTF-8'')?["']?([^"';\n]+)["']?/i)
      if (match) return decodeURIComponent(match[1])
    }
    return 'Document'
  }
  // Helper to extract filename from URL
  const extractFileNameFromUrl = (url: string): string => {
    try {
      const pathname = new URL(url).pathname
      const name = pathname.split('/').pop()
      return name ? decodeURIComponent(name) : 'Document'
    } catch {
      return url.split('/').pop() || 'Document'
    }
  }
  const fetchData = async () => {
    const raw: any = overallgroup01c61?.url

    // raw can be: a single string, an array of strings,
    // raw can be a single item or an array of:
    //   "https://..."                 plain string / DFS id
    //   { url, fileName?, fileType? } viewer's own shape
    //   { _uuid, urlData }            backend attachment row
    //   { file: File, url }           DocumentUploader output (blob url)

    const rawArray: any[] = Array.isArray(raw) ? raw : raw ? [raw] : []

    const items = rawArray
      .map((item: any) => {
        if (typeof item === 'string') {
          const u = item.trim()
          return u ? { url: u, fileName: undefined, fileType: undefined } : null
        }
        if (item && typeof item === 'object') {
          // `urlData` is the backend attachment row's url key
          const candidate =
            typeof item.url === 'string'
              ? item.url
              : typeof item.urlData === 'string'
                ? item.urlData
                : ''
          const u = candidate.trim()
          return u
            ? {
                url: u,
                fileName: item.fileName || item.file?.name,
                fileType: item.fileType || item.file?.type,
                additionalData: item.additionalData,
                imageType: getImageTypeLabel(item.imagetypeid),
                filesize: item.filesize,
                scantype: item.scantype,
                __allDoc:overallgroup01c61Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item||{}
              }
            : null
        }
        return null
      })
      .filter(
        (x:any): x is { url: string; fileName?: string; fileType?: string; imageType?: string; filesize?: string; scantype?: string } => x !== null
      )

    if (items.length === 0) {
      setFiles([])
      return
    }

    try {
      setLoading(true);

      const fileItems = await Promise.all(
        items.map(async (item): Promise<FileItem | null> => {
          const singleUrl = item?.url
          // Local object URL (not yet persisted): render straight from the blob
          if (isLocalObjectUrl(singleUrl)) {
            return {
              url: singleUrl,
              fileName: item?.fileName || 'Document',
              fileType: item?.fileType || '',
              originalId: singleUrl,
              additionalData: item?.additionalData,
              imageType: item?.imageType,
              __allDoc:overallgroup01c61Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
            }
          }
          // External URL: use directly, honoring any provided metadata
          if (isExternalUrl(singleUrl)) {
            return {
              url: singleUrl,
              fileName: item?.fileName || extractFileNameFromUrl(singleUrl),
              fileType: item?.fileType || '', // Will be detected by extension in DocViewer
              originalId: singleUrl,
              additionalData: {
                doc_size: parseFileSizeToKb(item?.filesize),
                trs_created_by: getViewerUser(),
                trs_created_date: new Date().toISOString(),
                category: item?.scantype,
                ...(item?.additionalData || {})
              },
              imageType: item?.imageType,
              __allDoc:overallgroup01c61Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
            }
          }
      try{
        let downloadFileBody :any =  { id: singleUrl,context:"url",enableEncryption:false };
        if (encryptionFlagCont) {
            downloadFileBody["dpdKey"] = encryptionDpd;
            downloadFileBody["method"] = encryptionMethod;
        }
        let response : any;

        let getUrl: any = await AxiosService.post(
          '/UF/getUrlByVgphstdmId',
          { id: downloadFileBody?.id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        downloadFileBody["id"] = getUrl?.data?.url

        if(downloadFileBody?.id?.includes(FULL_PATH) ){
          //download from DFS-getDFS
          response = await AxiosService.post(
            '/UF/getDFS',downloadFileBody,
            {
              responseType: 'blob',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              }
            }
          )
        }

        const contentType = response.headers['content-type'] || response.data.type || ''
        const blob = new Blob([response.data], { type: contentType })
        const blobUrl = window.URL.createObjectURL(blob)
        return {
          url: blobUrl,
          fileName: item?.fileName || extractFileName(response.headers),
          fileType: item?.fileType || contentType,
          originalId: singleUrl,
          additionalData: item?.additionalData || getUrl?.data?.additionalData,
          imageType: item?.imageType,
          __allDoc:overallgroup01c61Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
        }
      } catch (err) {
        console.error(`Failed to fetch file: ${singleUrl}`, err)
        return null
      }
      })
    )
      // Filter out null values (failed requests)
      const validFiles = fileItems.filter((f): f is FileItem => f !== null)
      setFiles(validFiles)
    } catch (err) {
      setFiles([]);
    } finally {
      setLoading(false);
    }
    handleCustomCode()
  }
  useEffect(() => {
    fetchData();
  }, [overallgroup01c61?.url])
  
  if (documentviewer9df1d?.isHidden) {
    return <></>
  }
  if (loading) {
    return (
      <div style={{gridColumn: `17 / 25`,gridRow: `3 / 146`, gap:``}}>
        Loading...
      </div>
    )
  }


  return (
    <div style={{gridColumn: `17 / 25`,gridRow: `3 / 146`, gap:``, height: `100%`}} >  
      <DocViewer 
        files={files}
        className="!rounded-xl "
        onDownload={handleDownload}
        toolbarPosition ={ "top" }
        toolbarAlignment={ "center" }
        currentUrlIndex={documentviewer9df1d?.currentIndex ?? 0}
        onUrlIndexChange={handleUrlIndexChange}
        scanType = {overallgroup01c61Props?.scanType || ""}
        onPreviousTransaction={() => showTransaction(scanIndex - 1)}
        onNextTransaction={() => showTransaction(scanIndex + 1)}
        hasPreviousTransaction={scanIndex > 0}
        hasNextTransaction={scanIndex < transactionCount - 1}
        needDocumentInfo
        needDelete={!documentviewer9df1d?.isDisabled || false}
        onDelete={handleDelete}
        onSelectIndex={(index) => setdocumentviewer9df1d((pre:any)=>({...pre,dfdName:"url",uploaderType:uploaderType, currentIndex:index,data:[overallgroup01c61?.url[index]]}))}
      />
    </div>
  );
}

export default DocumentViewerdocumentviewer
