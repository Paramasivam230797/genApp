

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
  const {batchscreenprocess_v1, setbatchscreenprocess_v1} = useContext(TotalContext) as TotalContextProps;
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
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:batchScreenProcess:AFVK:v1",
          componentId: "b13facca31be4976b543e8f657332fc0",
          controlId: "a1b11703be8c438db6d853dde5683cd1",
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
  const {groupb130a, setgroupb130a}= useContext(TotalContext) as TotalContextProps; 
  const {groupb130aProps, setgroupb130aProps}= useContext(TotalContext) as TotalContextProps; 
  const {header_group6dfa8, setheader_group6dfa8}= useContext(TotalContext) as TotalContextProps; 
  const {header_group6dfa8Props, setheader_group6dfa8Props}= useContext(TotalContext) as TotalContextProps; 
  const {transaction_tab_group0425e, settransaction_tab_group0425e}= useContext(TotalContext) as TotalContextProps; 
  const {transaction_tab_group0425eProps, settransaction_tab_group0425eProps}= useContext(TotalContext) as TotalContextProps; 
  const {dynamic_button_group6b08b, setdynamic_button_group6b08b}= useContext(TotalContext) as TotalContextProps; 
  const {dynamic_button_group6b08bProps, setdynamic_button_group6b08bProps}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_infof6f5d, setcheque_infof6f5d}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_infof6f5dProps, setcheque_infof6f5dProps}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps; 
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps; 
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps; 
  const {pre_btnb6bbc, setpre_btnb6bbc}= useContext(TotalContext) as TotalContextProps; 
  const {next_btn97503, setnext_btn97503}= useContext(TotalContext) as TotalContextProps; 
  const {documentviewer83cd1, setdocumentviewer83cd1}= useContext(TotalContext) as TotalContextProps; 
  const {details_groupbe5be, setdetails_groupbe5be}= useContext(TotalContext) as TotalContextProps; 
  const {details_groupbe5beProps, setdetails_groupbe5beProps}= useContext(TotalContext) as TotalContextProps; 
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps; 
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_groupf9709, setcheque_info_groupf9709}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_groupf9709Props, setcheque_info_groupf9709Props}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_tab_groupe95c3Props, setcheque_info_tab_groupe95c3Props}= useContext(TotalContext) as TotalContextProps; 
  const {failuers_tab_headerc581d, setfailuers_tab_headerc581d}= useContext(TotalContext) as TotalContextProps; 
  const {failuers_tab_headerc581dProps, setfailuers_tab_headerc581dProps}= useContext(TotalContext) as TotalContextProps; 
  const {failuers_tableeb197, setfailuers_tableeb197}= useContext(TotalContext) as TotalContextProps; 
  const {failuers_tableeb197Props, setfailuers_tableeb197Props}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_list64677, setvaildation_list64677}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_list64677Props, setvaildation_list64677Props}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_table6a149, setvaildation_table6a149}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_table6a149Props, setvaildation_table6a149Props}= useContext(TotalContext) as TotalContextProps; 
  const {comment_ist501b2, setcomment_ist501b2}= useContext(TotalContext) as TotalContextProps; 
  const {comment_ist501b2Props, setcomment_ist501b2Props}= useContext(TotalContext) as TotalContextProps; 
  const {comment_table9febb, setcomment_table9febb}= useContext(TotalContext) as TotalContextProps; 
  const {comment_table9febbProps, setcomment_table9febbProps}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info0d144, settran_info0d144}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info0d144Props, settran_info0d144Props}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_group8208b, settran_info_group8208b}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_group8208bProps, settran_info_group8208bProps}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_tablefb8c4, settran_info_tablefb8c4}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_tablefb8c4Props, settran_info_tablefb8c4Props}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info2a86d, setrejected_info2a86d}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info2a86dProps, setrejected_info2a86dProps}= useContext(TotalContext) as TotalContextProps; 
  const {reject_info31645, setreject_info31645}= useContext(TotalContext) as TotalContextProps; 
  const {reject_info31645Props, setreject_info31645Props}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info_listbfa34, setrejected_info_listbfa34}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info_listbfa34Props, setrejected_info_listbfa34Props}= useContext(TotalContext) as TotalContextProps; 
  //////////////
   let customCode:any;
  const handleCustomCode=async () => {
    let code:any=allCode||''
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = groupb130a,
        codeStates['setgroup'] = setgroupb130a,
        codeStates['groupb130a'] = groupb130aProps,
        codeStates['setgroupb130a'] = setgroupb130aProps,
        codeStates['header_group'] = header_group6dfa8,
        codeStates['setheader_group'] = setheader_group6dfa8,
        codeStates['header_group6dfa8'] = header_group6dfa8Props,
        codeStates['setheader_group6dfa8'] = setheader_group6dfa8Props,
        codeStates['transaction_tab_group'] = transaction_tab_group0425e,
        codeStates['settransaction_tab_group'] = settransaction_tab_group0425e,
        codeStates['transaction_tab_group0425e'] = transaction_tab_group0425eProps,
        codeStates['settransaction_tab_group0425e'] = settransaction_tab_group0425eProps,
        codeStates['dynamic_button_group'] = dynamic_button_group6b08b,
        codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b,
        codeStates['dynamic_button_group6b08b'] = dynamic_button_group6b08bProps,
        codeStates['setdynamic_button_group6b08b'] = setdynamic_button_group6b08bProps,
        codeStates['cheque_info'] = cheque_infof6f5d,
        codeStates['setcheque_info'] = setcheque_infof6f5d,
        codeStates['cheque_infof6f5d'] = cheque_infof6f5dProps,
        codeStates['setcheque_infof6f5d'] = setcheque_infof6f5dProps,
        codeStates['cheque_info_grp'] = cheque_info_grp7d02f,
        codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f,
        codeStates['cheque_info_grp7d02f'] = cheque_info_grp7d02fProps,
        codeStates['setcheque_info_grp7d02f'] = setcheque_info_grp7d02fProps,
        codeStates['check_scan_group'] = check_scan_group32fc0,
        codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0,
        codeStates['check_scan_group32fc0'] = check_scan_group32fc0Props,
        codeStates['setcheck_scan_group32fc0'] = setcheck_scan_group32fc0Props,
        codeStates['pre_btn'] = pre_btnb6bbc,
        codeStates['setpre_btn'] = setpre_btnb6bbc,
        codeStates['next_btn'] = next_btn97503,
        codeStates['setnext_btn'] = setnext_btn97503,
        codeStates['documentviewer'] = documentviewer83cd1,
        codeStates['setdocumentviewer'] = setdocumentviewer83cd1,
        codeStates['details_group'] = details_groupbe5be,
        codeStates['setdetails_group'] = setdetails_groupbe5be,
        codeStates['details_groupbe5be'] = details_groupbe5beProps,
        codeStates['setdetails_groupbe5be'] = setdetails_groupbe5beProps,
        codeStates['details_info'] = details_info325a6,
        codeStates['setdetails_info'] = setdetails_info325a6,
        codeStates['details_info325a6'] = details_info325a6Props,
        codeStates['setdetails_info325a6'] = setdetails_info325a6Props,
        codeStates['cheque_info_group'] = cheque_info_groupf9709,
        codeStates['setcheque_info_group'] = setcheque_info_groupf9709,
        codeStates['cheque_info_groupf9709'] = cheque_info_groupf9709Props,
        codeStates['setcheque_info_groupf9709'] = setcheque_info_groupf9709Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupe95c3,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupe95c3,
        codeStates['cheque_info_tab_groupe95c3'] = cheque_info_tab_groupe95c3Props,
        codeStates['setcheque_info_tab_groupe95c3'] = setcheque_info_tab_groupe95c3Props,
        codeStates['failuers_tab_header'] = failuers_tab_headerc581d,
        codeStates['setfailuers_tab_header'] = setfailuers_tab_headerc581d,
        codeStates['failuers_tab_headerc581d'] = failuers_tab_headerc581dProps,
        codeStates['setfailuers_tab_headerc581d'] = setfailuers_tab_headerc581dProps,
        codeStates['failuers_table'] = failuers_tableeb197,
        codeStates['setfailuers_table'] = setfailuers_tableeb197,
        codeStates['failuers_tableeb197'] = failuers_tableeb197Props,
        codeStates['setfailuers_tableeb197'] = setfailuers_tableeb197Props,
        codeStates['vaildation_list'] = vaildation_list64677,
        codeStates['setvaildation_list'] = setvaildation_list64677,
        codeStates['vaildation_list64677'] = vaildation_list64677Props,
        codeStates['setvaildation_list64677'] = setvaildation_list64677Props,
        codeStates['vaildation_table'] = vaildation_table6a149,
        codeStates['setvaildation_table'] = setvaildation_table6a149,
        codeStates['vaildation_table6a149'] = vaildation_table6a149Props,
        codeStates['setvaildation_table6a149'] = setvaildation_table6a149Props,
        codeStates['comment_ist'] = comment_ist501b2,
        codeStates['setcomment_ist'] = setcomment_ist501b2,
        codeStates['comment_ist501b2'] = comment_ist501b2Props,
        codeStates['setcomment_ist501b2'] = setcomment_ist501b2Props,
        codeStates['comment_table'] = comment_table9febb,
        codeStates['setcomment_table'] = setcomment_table9febb,
        codeStates['comment_table9febb'] = comment_table9febbProps,
        codeStates['setcomment_table9febb'] = setcomment_table9febbProps,
        codeStates['tran_info'] = tran_info0d144,
        codeStates['settran_info'] = settran_info0d144,
        codeStates['tran_info0d144'] = tran_info0d144Props,
        codeStates['settran_info0d144'] = settran_info0d144Props,
        codeStates['tran_info_group'] = tran_info_group8208b,
        codeStates['settran_info_group'] = settran_info_group8208b,
        codeStates['tran_info_group8208b'] = tran_info_group8208bProps,
        codeStates['settran_info_group8208b'] = settran_info_group8208bProps,
        codeStates['tran_info_table'] = tran_info_tablefb8c4,
        codeStates['settran_info_table'] = settran_info_tablefb8c4,
        codeStates['tran_info_tablefb8c4'] = tran_info_tablefb8c4Props,
        codeStates['settran_info_tablefb8c4'] = settran_info_tablefb8c4Props,
        codeStates['rejected_info'] = rejected_info2a86d,
        codeStates['setrejected_info'] = setrejected_info2a86d,
        codeStates['rejected_info2a86d'] = rejected_info2a86dProps,
        codeStates['setrejected_info2a86d'] = setrejected_info2a86dProps,
        codeStates['reject_info'] = reject_info31645,
        codeStates['setreject_info'] = setreject_info31645,
        codeStates['reject_info31645'] = reject_info31645Props,
        codeStates['setreject_info31645'] = setreject_info31645Props,
        codeStates['rejected_info_list'] = rejected_info_listbfa34,
        codeStates['setrejected_info_list'] = setrejected_info_listbfa34,
        codeStates['rejected_info_listbfa34'] = rejected_info_listbfa34Props,
        codeStates['setrejected_info_listbfa34'] = setrejected_info_listbfa34Props,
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
    const raw: any[] = Array.isArray(check_scan_group32fc0?.documentviewer) ? check_scan_group32fc0.documentviewer : []
    if(check_scan_group32fc0Props?.scanType == 'CHEQUE'){
      let scanQueue: any = check_scan_group32fc0Props?.scanQueue || []
      const uniqueDocname = scanQueue.filter(
        (user: { DOCUMENTNAME: any }, index: any, self: any[]) =>
          index === self.findIndex(u => u.DOCUMENTNAME === user.DOCUMENTNAME)
      )
       setdocumentviewer83cd1((prev: any) => ({
        ...prev,
        dfdName: "documentviewer",
        uploaderType,
        currentIndex: 0,
        totalFiles: uniqueDocname?.length,
        data: files.length ? [raw[0]] : []
      }))
    }else
    {
      setdocumentviewer83cd1((prev: any) => ({
        ...prev,
        dfdName: "documentviewer",
        uploaderType,
        currentIndex: 0,
        totalFiles: files.length,
        data: files.length ? [raw[0]] : []
      }))
    }
      //saveSessionData
      let sessiongroups:any = {      groupb130a:groupb130a,
      cheque_info_grp7d02f:cheque_info_grp7d02f,
}
      setbatchscreenprocess_v1((prev: any) => ({...prev,__sessionGroups:Object.keys(sessiongroups)||[]}))
    if (files.length === 0) return
  }, [files])

  // Called by DocViewer when user clicks Prev/Next
  const handleUrlIndexChange = (newIndex: number) => {
    if (files.length === 0) return
    let getSelectedImageData: any = {}
      //saveSessionData 

    let row:any= structuredClone(check_scan_group32fc0?.[documentviewer83cd1.dfdName]||[])
    const selectedDocumentName = documentviewer83cd1?.data?.[0]?.documentName
    const selectedDocumentDFDName = documentviewer83cd1?.dfdName
    getSelectedImageData = {
      ...getSelectedImageData,
      __currentImg:
        documentviewer83cd1?.dfdName && documentviewer83cd1?.data
          ? {
              _uuid:
                check_scan_group32fc0?.[documentviewer83cd1.dfdName][
                  documentviewer83cd1?.currentIndex
                ]?._uuid,
              [documentviewer83cd1.dfdName]:
                check_scan_group32fc0?.[documentviewer83cd1.dfdName][
                  documentviewer83cd1?.currentIndex
                ]
            }
          : {},
      data: {
        ...(getSelectedImageData?.data || {}),
        [documentviewer83cd1.dfdName]: selectedDocumentName
          ? (row?.map((item:any) =>{delete item?.__allDoc; return item;})|| [])
          : documentviewer83cd1?.uploaderType == 'string[]'
          ? [documentviewer83cd1?.data?.at(0)?.urlData]
          : documentviewer83cd1?.data?.at(0)?.urlData,
        ['currentIndex']: documentviewer83cd1?.currentIndex
      },
    }
    const appendedData: any = {
      groupb130a:groupb130a,
      cheque_info_grp7d02f:cheque_info_grp7d02f,
      __imageData: selectedDocumentName
        ? {
            ...getSelectedImageData?.__currentImg,
            [selectedDocumentDFDName]:
              getSelectedImageData?.data?.[selectedDocumentDFDName]
          }
        : { ...getSelectedImageData?.__currentImg }
    }
    if(batchscreenprocess_v1?.__currentIndex==batchscreenprocess_v1?.__editIndex)
      {
      let temp:any = batchscreenprocess_v1?.__data
      if(temp[batchscreenprocess_v1?.__editIndex] && "_uuid" in temp[batchscreenprocess_v1?.__editIndex])
      {
        if(check_scan_group32fc0Props?.scanType!= 'CHEQUE')
        {
          temp[batchscreenprocess_v1?.__editIndex]={...temp[batchscreenprocess_v1?.__editIndex]||{},...appendedData}
        }

      }
      let sessiongroups:any = {      groupb130a:groupb130a,
      cheque_info_grp7d02f:cheque_info_grp7d02f,
}
      if(check_scan_group32fc0Props?.scanType== 'CHEQUE')
      {
        let editindex:any = check_scan_group32fc0Props?.scanIndex||0
        setgroupb130a(batchscreenprocess_v1?.__data[editindex]?.groupb130a||{})
        setcheque_info_grp7d02f(batchscreenprocess_v1?.__data[editindex]?.cheque_info_grp7d02f||{})
        const target = clampTransactionIndex(scanQueue, batchscreenprocess_v1?.__editIndex)
        let resultData:any = getTransactionAt(scanQueue, target)
        let tempData={
                ...appendedData,
          ...temp[batchscreenprocess_v1?.__editIndex],
          __imageData:{
            _uuid:temp[batchscreenprocess_v1?.__editIndex]?._uuid,
          documentviewer: resultData
          }
        }
        temp[batchscreenprocess_v1?.__editIndex]=tempData
        setbatchscreenprocess_v1((prev: any) => ({...prev,__data:temp,__sessionGroups:Object.keys(sessiongroups)||[]}))
      }else
      {
        let editindex:any = newIndex
        setgroupb130a(batchscreenprocess_v1?.__data[editindex]?.groupb130a||{})
        setcheque_info_grp7d02f(batchscreenprocess_v1?.__data[editindex]?.cheque_info_grp7d02f||{})
        setbatchscreenprocess_v1((prev: any) => ({...prev,__currentIndex:newIndex,__editIndex:newIndex,__data:temp,__sessionGroups:Object.keys(sessiongroups)||[]}))
      }
      }else{
        return
        setbatchscreenprocess_v1((prev: any) =>  {
          let temp :any = prev;
          if('__data' in temp)
          {
            temp.__currentIndex=temp?.__data?.length
            temp?.__data.push(appendedData)
          }
          return temp
        });
      }
    if(check_scan_group32fc0Props?.scanType== 'CHEQUE')
    {
      let tempData:any = files?.at(check_scan_group32fc0Props?.scanIndex)?.__allDoc?.at(newIndex)||{}
      const toLowerKeys = (obj:any) =>
      Object.fromEntries(Object.entries(obj).map(([k, v]) => [k.toLowerCase(), v]));
      let filterData3:any=toLowerKeys(tempData)||{}
      setcheque_info_grp7d02f((pre:any)=>({...pre, ...filterData3}))
    }else
    {
      const overallData:any = files?.at(newIndex)?.__allDoc||{}
      const toLowerKeys = (obj: any) =>
        Object.fromEntries(
          Object.entries(obj).map(([k, v]) => [k.toLowerCase(), v])
        )
      let filterData3: any = toLowerKeys(overallData) || {}
      setcheque_info_grp7d02f((pre:any)=>({...pre, ...filterData3}))
    }
    setdocumentviewer83cd1((prev: any) => ({ ...prev, currentIndex: newIndex }))
  }
  useEffect(()=>{
    handleUrlIndexChange(documentviewer83cd1?.currentIndex)
  },[documentviewer83cd1?.currentIndex,check_scan_group32fc0Props?.scanIndex])
  /* ---------- CHEQUE transaction navigation ---------- */
  // The scan queue holds every scanned-but-unsaved url and scanIndex says which
  // transaction of it is on screen, so the skip buttons just move the pointer.
  const scanQueue: any[] = check_scan_group32fc0Props?.scanQueue || []
  const scanIndex: number = check_scan_group32fc0Props?.scanIndex ?? 0
  const transactionCount: number = getTransactionCount(scanQueue)

  const showTransaction = (index: number) => {
    const target = clampTransactionIndex(scanQueue, index)
    setcheck_scan_group32fc0Props((pre: any) => ({ ...pre, scanIndex: target }))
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
    setcheck_scan_group32fc0((pre: any) => ({ ...pre, documentviewer: resultData }))
    setdocumentviewer83cd1((prev: any) => ({ ...prev, currentIndex: 0 }))
  }

  //copyFormData
  useEffect(() => {
    if (files.length === 0) return
    if(check_scan_group32fc0Props?.scanType== 'CHEQUE')
    {
      let tempData:any = files?.at(0)?.__allDoc?.at(0)||{}
      const toLowerKeys = (obj:any) =>
      Object.fromEntries(Object.entries(obj).map(([k, v]) => [k.toLowerCase(), v]));
      let filterData3:any=toLowerKeys(tempData)||{}
      setcheque_info_grp7d02f((pre:any)=>({...pre, ...filterData3}))
    }else{
      const overallData:any = files?.at(0)?.__allDoc||{}
      const toLowerKeys = (obj: any) =>
        Object.fromEntries(
          Object.entries(obj).map(([k, v]) => [k.toLowerCase(), v])
        )
      let filterData: any = toLowerKeys(overallData) || {}
      setcheque_info_grp7d02f((pre:any)=>({...pre, ...filterData?.__allDoc||{}}))
    }
  }, [urlFormDataMap, files])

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
    const raw: any = structuredClone(check_scan_group32fc0?.documentviewer)
    const rawArray: any[] = Array.isArray(raw) ? raw : raw ? [raw] : []
    const target: any = rawArray[index]
    if (!target) return
    // CHEQUE: the dfd holds only the transaction on screen, so the image has to
    // come out of the queue as well; a transaction whose last image goes stops
    // existing and the index steps back onto a real one.
    if (check_scan_group32fc0Props?.scanType === 'CHEQUE' && scanQueue.length) {
      const documentName: string = target.documentName
      let needToRemoveIndex:any =check_scan_group32fc0Props?.scanIndex||0
      rawArray.splice(needToRemoveIndex,1)
      setdocumentviewer83cd1((pre:any)=>({...pre,totalFiles:pre?.totalFiles-1||0}))
      let temp :any = check_scan_group32fc0Props?.scanQueue||[]
      let queueData= temp.filter((item:any)=>item.DOCUMENTNAME!= documentName)
      setcheck_scan_group32fc0Props((pre:any)=>({...pre,scanIndex: 0, scanQueue:queueData   }))
      let screenData:any = batchscreenprocess_v1?.__data
      screenData.splice(needToRemoveIndex,1)
      let tempkeys:any[] = batchscreenprocess_v1?.__sessionGroups
      tempkeys?.map((node:any)=>{
          if(node in allState )
          {
            allState['set'+node](screenData[0]?.[node]||{})
          }
      })
      setbatchscreenprocess_v1((prev: any) => ({...prev,__data:screenData,__currentIndex:0,__editIndex:0}))
      setcheck_scan_group32fc0((pre: any) => ({ ...pre, documentviewer: getTransactionAt(queueData, 0) }))
      return
      const nextQueue: any[] = scanQueue.filter((item: any) => !isSameImage(item, target))
      const nextIndex: number = clampTransactionIndex(nextQueue, scanIndex)
      setcheck_scan_group32fc0Props((pre: any) => ({ ...pre, scanQueue: nextQueue, scanIndex: nextIndex }))
      setcheck_scan_group32fc0((pre: any) => ({ ...pre, documentviewer: getTransactionAt(nextQueue, nextIndex) }))
      return
    }

    setcheck_scan_group32fc0((pre: any) => ({
      ...pre,
      documentviewer: rawArray.filter((_: any, i: number) => i !== index)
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
    const raw: any = check_scan_group32fc0?.documentviewer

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
                __allDoc:check_scan_group32fc0Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item||{}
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
              __allDoc:check_scan_group32fc0Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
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
              __allDoc:check_scan_group32fc0Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
            }
          }
      try{
        let downloadFileBody :any =  { id: singleUrl,context:"documentviewer",enableEncryption:false };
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
          __allDoc:check_scan_group32fc0Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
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
    validateRef.current = validate
  }, [validate])
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
  const handleValidate = async () => {
    setValidateRefetch((pre: any) => ({
      ...pre,
      value: !pre.value,
      init: pre?.init + 1
    }))
    await delay(1000)
    let currentValidate: any = validateRef.current
    await new Promise<void>(resolve => {
      setValidate((prev: any) => {
        currentValidate = prev
        return prev
      })
      resolve()
    })

    // Check if any field is invalid using .some() with null safety
    const hasInvalidField = Object.values(
      currentValidate?.batchScreenProcess_v1 || {}
    ).some(val => {
      if (typeof val === 'object' && val !== null) {
        return Object.values(val).includes('invalid')
      }
      return val === 'invalid'
    })

    if (hasInvalidField) {
      toast('Please verify the data', 'danger')
      return false
    }

    return true
  }
  useEffect(() => {
    fetchData();
  }, [check_scan_group32fc0?.documentviewer])
  
  if (documentviewer83cd1?.isHidden) {
    return <></>
  }
  if (loading) {
    return (
      <div style={{gridColumn: `1 / 25`,gridRow: `8 / 92`, gap:``}}>
        Loading...
      </div>
    )
  }


  return (
    <div style={{gridColumn: `1 / 25`,gridRow: `8 / 92`, gap:``, height: `100%`}} >  
      <DocViewer 
        files={files}
        className=""
        onDownload={handleDownload}
        toolbarPosition ={ "top" }
        toolbarAlignment={ "center" }
        currentUrlIndex={documentviewer83cd1?.currentIndex ?? 0}
        onUrlIndexChange={handleUrlIndexChange}
        beforeNavigate={handleValidate}
        scanType = {check_scan_group32fc0Props?.scanType || ""}
        onPreviousTransaction={() => showTransaction(scanIndex - 1)}
        onNextTransaction={() => showTransaction(scanIndex + 1)}
        hasPreviousTransaction={scanIndex > 0}
        hasNextTransaction={scanIndex < transactionCount - 1}
        needDocumentInfo
        needDelete={!documentviewer83cd1?.isDisabled || false}
        onDelete={handleDelete}
        onSelectIndex={(index) => setdocumentviewer83cd1((pre:any)=>({...pre,dfdName:"documentviewer",uploaderType:uploaderType, currentIndex:index,data:[check_scan_group32fc0?.documentviewer[index]]}))}
      />
    </div>
  );
}

export default DocumentViewerdocumentviewer
