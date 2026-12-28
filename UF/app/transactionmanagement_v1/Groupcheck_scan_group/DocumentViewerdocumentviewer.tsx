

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
  const {transactionmanagement_v1, settransactionmanagement_v1} = useContext(TotalContext) as TotalContextProps;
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
          key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:GSS:AFGK:CCS:AFK:transactionManagement:AFVK:v1",
          componentId: "f36828da1d420117b7af7f5824cb3bc5",
          controlId: "cb37a1e72f13fa6a31f4110114a4b522",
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
  const {group0a16c, setgroup0a16c}= useContext(TotalContext) as TotalContextProps; 
  const {group0a16cProps, setgroup0a16cProps}= useContext(TotalContext) as TotalContextProps; 
  const {transaction_tab_group55713, settransaction_tab_group55713}= useContext(TotalContext) as TotalContextProps; 
  const {transaction_tab_group55713Props, settransaction_tab_group55713Props}= useContext(TotalContext) as TotalContextProps; 
  const {dynamic_button_group023b8, setdynamic_button_group023b8}= useContext(TotalContext) as TotalContextProps; 
  const {dynamic_button_group023b8Props, setdynamic_button_group023b8Props}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_infof37da, setcheque_infof37da}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_infof37daProps, setcheque_infof37daProps}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_grpaf3b6, setcheque_info_grpaf3b6}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_grpaf3b6Props, setcheque_info_grpaf3b6Props}= useContext(TotalContext) as TotalContextProps; 
  const {check_scan_groupb3bc5, setcheck_scan_groupb3bc5}= useContext(TotalContext) as TotalContextProps; 
  const {check_scan_groupb3bc5Props, setcheck_scan_groupb3bc5Props}= useContext(TotalContext) as TotalContextProps; 
  const {documentviewer4b522, setdocumentviewer4b522}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_group6a981, setcheque_info_group6a981}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_group6a981Props, setcheque_info_group6a981Props}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_tab_groupb732b, setcheque_info_tab_groupb732b}= useContext(TotalContext) as TotalContextProps; 
  const {cheque_info_tab_groupb732bProps, setcheque_info_tab_groupb732bProps}= useContext(TotalContext) as TotalContextProps; 
  const {tran_tabdce41, settran_tabdce41}= useContext(TotalContext) as TotalContextProps; 
  const {tran_tabdce41Props, settran_tabdce41Props}= useContext(TotalContext) as TotalContextProps; 
  const {tran_table1e1a3, settran_table1e1a3}= useContext(TotalContext) as TotalContextProps; 
  const {tran_table1e1a3Props, settran_table1e1a3Props}= useContext(TotalContext) as TotalContextProps; 
  const {comment_ist49399, setcomment_ist49399}= useContext(TotalContext) as TotalContextProps; 
  const {comment_ist49399Props, setcomment_ist49399Props}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_table15c4a, setvaildation_table15c4a}= useContext(TotalContext) as TotalContextProps; 
  const {vaildation_table15c4aProps, setvaildation_table15c4aProps}= useContext(TotalContext) as TotalContextProps; 
  const {tran_infobe732, settran_infobe732}= useContext(TotalContext) as TotalContextProps; 
  const {tran_infobe732Props, settran_infobe732Props}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_groupf89c3, settran_info_groupf89c3}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_groupf89c3Props, settran_info_groupf89c3Props}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_tablea99c0, settran_info_tablea99c0}= useContext(TotalContext) as TotalContextProps; 
  const {tran_info_tablea99c0Props, settran_info_tablea99c0Props}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_infode532, setrejected_infode532}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_infode532Props, setrejected_infode532Props}= useContext(TotalContext) as TotalContextProps; 
  const {reject_infoefea4, setreject_infoefea4}= useContext(TotalContext) as TotalContextProps; 
  const {reject_infoefea4Props, setreject_infoefea4Props}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info_list2143b, setrejected_info_list2143b}= useContext(TotalContext) as TotalContextProps; 
  const {rejected_info_list2143bProps, setrejected_info_list2143bProps}= useContext(TotalContext) as TotalContextProps; 
  //////////////
   let customCode:any;
  const handleCustomCode=async () => {
    let code:any=allCode||''
    if (code != '') {
      let codeStates: any = {};
        codeStates['group'] = group0a16c,
        codeStates['setgroup'] = setgroup0a16c,
        codeStates['group0a16c'] = group0a16cProps,
        codeStates['setgroup0a16c'] = setgroup0a16cProps,
        codeStates['transaction_tab_group'] = transaction_tab_group55713,
        codeStates['settransaction_tab_group'] = settransaction_tab_group55713,
        codeStates['transaction_tab_group55713'] = transaction_tab_group55713Props,
        codeStates['settransaction_tab_group55713'] = settransaction_tab_group55713Props,
        codeStates['dynamic_button_group'] = dynamic_button_group023b8,
        codeStates['setdynamic_button_group'] = setdynamic_button_group023b8,
        codeStates['dynamic_button_group023b8'] = dynamic_button_group023b8Props,
        codeStates['setdynamic_button_group023b8'] = setdynamic_button_group023b8Props,
        codeStates['cheque_info'] = cheque_infof37da,
        codeStates['setcheque_info'] = setcheque_infof37da,
        codeStates['cheque_infof37da'] = cheque_infof37daProps,
        codeStates['setcheque_infof37da'] = setcheque_infof37daProps,
        codeStates['cheque_info_grp'] = cheque_info_grpaf3b6,
        codeStates['setcheque_info_grp'] = setcheque_info_grpaf3b6,
        codeStates['cheque_info_grpaf3b6'] = cheque_info_grpaf3b6Props,
        codeStates['setcheque_info_grpaf3b6'] = setcheque_info_grpaf3b6Props,
        codeStates['check_scan_group'] = check_scan_groupb3bc5,
        codeStates['setcheck_scan_group'] = setcheck_scan_groupb3bc5,
        codeStates['check_scan_groupb3bc5'] = check_scan_groupb3bc5Props,
        codeStates['setcheck_scan_groupb3bc5'] = setcheck_scan_groupb3bc5Props,
        codeStates['documentviewer'] = documentviewer4b522,
        codeStates['setdocumentviewer'] = setdocumentviewer4b522,
        codeStates['cheque_info_group'] = cheque_info_group6a981,
        codeStates['setcheque_info_group'] = setcheque_info_group6a981,
        codeStates['cheque_info_group6a981'] = cheque_info_group6a981Props,
        codeStates['setcheque_info_group6a981'] = setcheque_info_group6a981Props,
        codeStates['cheque_info_tab_group'] = cheque_info_tab_groupb732b,
        codeStates['setcheque_info_tab_group'] = setcheque_info_tab_groupb732b,
        codeStates['cheque_info_tab_groupb732b'] = cheque_info_tab_groupb732bProps,
        codeStates['setcheque_info_tab_groupb732b'] = setcheque_info_tab_groupb732bProps,
        codeStates['tran_tab'] = tran_tabdce41,
        codeStates['settran_tab'] = settran_tabdce41,
        codeStates['tran_tabdce41'] = tran_tabdce41Props,
        codeStates['settran_tabdce41'] = settran_tabdce41Props,
        codeStates['tran_table'] = tran_table1e1a3,
        codeStates['settran_table'] = settran_table1e1a3,
        codeStates['tran_table1e1a3'] = tran_table1e1a3Props,
        codeStates['settran_table1e1a3'] = settran_table1e1a3Props,
        codeStates['comment_ist'] = comment_ist49399,
        codeStates['setcomment_ist'] = setcomment_ist49399,
        codeStates['comment_ist49399'] = comment_ist49399Props,
        codeStates['setcomment_ist49399'] = setcomment_ist49399Props,
        codeStates['vaildation_table'] = vaildation_table15c4a,
        codeStates['setvaildation_table'] = setvaildation_table15c4a,
        codeStates['vaildation_table15c4a'] = vaildation_table15c4aProps,
        codeStates['setvaildation_table15c4a'] = setvaildation_table15c4aProps,
        codeStates['tran_info'] = tran_infobe732,
        codeStates['settran_info'] = settran_infobe732,
        codeStates['tran_infobe732'] = tran_infobe732Props,
        codeStates['settran_infobe732'] = settran_infobe732Props,
        codeStates['tran_info_group'] = tran_info_groupf89c3,
        codeStates['settran_info_group'] = settran_info_groupf89c3,
        codeStates['tran_info_groupf89c3'] = tran_info_groupf89c3Props,
        codeStates['settran_info_groupf89c3'] = settran_info_groupf89c3Props,
        codeStates['tran_info_table'] = tran_info_tablea99c0,
        codeStates['settran_info_table'] = settran_info_tablea99c0,
        codeStates['tran_info_tablea99c0'] = tran_info_tablea99c0Props,
        codeStates['settran_info_tablea99c0'] = settran_info_tablea99c0Props,
        codeStates['rejected_info'] = rejected_infode532,
        codeStates['setrejected_info'] = setrejected_infode532,
        codeStates['rejected_infode532'] = rejected_infode532Props,
        codeStates['setrejected_infode532'] = setrejected_infode532Props,
        codeStates['reject_info'] = reject_infoefea4,
        codeStates['setreject_info'] = setreject_infoefea4,
        codeStates['reject_infoefea4'] = reject_infoefea4Props,
        codeStates['setreject_infoefea4'] = setreject_infoefea4Props,
        codeStates['rejected_info_list'] = rejected_info_list2143b,
        codeStates['setrejected_info_list'] = setrejected_info_list2143b,
        codeStates['rejected_info_list2143b'] = rejected_info_list2143bProps,
        codeStates['setrejected_info_list2143b'] = setrejected_info_list2143bProps,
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
    const raw: any[] = Array.isArray(check_scan_groupb3bc5?.arrayurl) ? check_scan_groupb3bc5.arrayurl : []
    if(check_scan_groupb3bc5Props?.scanType == 'CHEQUE'){
      let scanQueue: any = check_scan_groupb3bc5Props?.scanQueue || []
      const uniqueDocname = scanQueue.filter(
        (user: { DOCUMENTNAME: any }, index: any, self: any[]) =>
          index === self.findIndex(u => u.DOCUMENTNAME === user.DOCUMENTNAME)
      )
       setdocumentviewer4b522((prev: any) => ({
        ...prev,
        dfdName: "arrayurl",
        uploaderType,
        currentIndex: 0,
        totalFiles: uniqueDocname?.length,
        data: files.length ? [raw[0]] : []
      }))
    }else
    {
      setdocumentviewer4b522((prev: any) => ({
        ...prev,
        dfdName: "arrayurl",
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
    setdocumentviewer4b522((prev: any) => ({ ...prev, currentIndex: newIndex }))
  }
  /* ---------- CHEQUE transaction navigation ---------- */
  // The scan queue holds every scanned-but-unsaved url and scanIndex says which
  // transaction of it is on screen, so the skip buttons just move the pointer.
  const scanQueue: any[] = check_scan_groupb3bc5Props?.scanQueue || []
  const scanIndex: number = check_scan_groupb3bc5Props?.scanIndex ?? 0
  const transactionCount: number = getTransactionCount(scanQueue)

  const showTransaction = (index: number) => {
    const target = clampTransactionIndex(scanQueue, index)
    setcheck_scan_groupb3bc5Props((pre: any) => ({ ...pre, scanIndex: target }))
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
    setcheck_scan_groupb3bc5((pre: any) => ({ ...pre, arrayurl: resultData }))
    setdocumentviewer4b522((prev: any) => ({ ...prev, currentIndex: 0 }))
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
    const raw: any = structuredClone(check_scan_groupb3bc5?.arrayurl)
    const rawArray: any[] = Array.isArray(raw) ? raw : raw ? [raw] : []
    const target: any = rawArray[index]
    if (!target) return
    // CHEQUE: the dfd holds only the transaction on screen, so the image has to
    // come out of the queue as well; a transaction whose last image goes stops
    // existing and the index steps back onto a real one.
    if (check_scan_groupb3bc5Props?.scanType === 'CHEQUE' && scanQueue.length) {
      const documentName: string = target.documentName
      let needToRemoveIndex:any =check_scan_groupb3bc5Props?.scanIndex||0
      rawArray.splice(needToRemoveIndex,1)
      setdocumentviewer4b522((pre:any)=>({...pre,totalFiles:pre?.totalFiles-1||0}))
      let temp :any = check_scan_groupb3bc5Props?.scanQueue||[]
      let queueData= temp.filter((item:any)=>item.DOCUMENTNAME!= documentName)
      setcheck_scan_groupb3bc5Props((pre:any)=>({...pre,scanIndex: 0, scanQueue:queueData   }))
      let screenData:any = transactionmanagement_v1?.__data
      screenData.splice(needToRemoveIndex,1)
      let tempkeys:any[] = transactionmanagement_v1?.__sessionGroups
      tempkeys?.map((node:any)=>{
          if(node in allState )
          {
            allState['set'+node](screenData[0]?.[node]||{})
          }
      })
      settransactionmanagement_v1((prev: any) => ({...prev,__data:screenData,__currentIndex:0,__editIndex:0}))
      setcheck_scan_groupb3bc5((pre: any) => ({ ...pre, arrayurl: getTransactionAt(queueData, 0) }))
      return
      const nextQueue: any[] = scanQueue.filter((item: any) => !isSameImage(item, target))
      const nextIndex: number = clampTransactionIndex(nextQueue, scanIndex)
      setcheck_scan_groupb3bc5Props((pre: any) => ({ ...pre, scanQueue: nextQueue, scanIndex: nextIndex }))
      setcheck_scan_groupb3bc5((pre: any) => ({ ...pre, arrayurl: getTransactionAt(nextQueue, nextIndex) }))
      return
    }

    setcheck_scan_groupb3bc5((pre: any) => ({
      ...pre,
      arrayurl: rawArray.filter((_: any, i: number) => i !== index)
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
    const raw: any = check_scan_groupb3bc5?.arrayurl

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
                __allDoc:check_scan_groupb3bc5Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item||{}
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
              __allDoc:check_scan_groupb3bc5Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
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
              __allDoc:check_scan_groupb3bc5Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
            }
          }
      try{
        let downloadFileBody :any =  { id: singleUrl,context:"arrayurl",enableEncryption:false };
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
          __allDoc:check_scan_groupb3bc5Props?.scanType== 'CHEQUE'?item?.__allDoc||[]:item?.__allDoc||{}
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
  }, [check_scan_groupb3bc5?.arrayurl])
  
  if (documentviewer4b522?.isHidden) {
    return <></>
  }
  if (loading) {
    return (
      <div style={{gridColumn: `1 / 25`,gridRow: `1 / 92`, gap:``}}>
        Loading...
      </div>
    )
  }


  return (
    <div style={{gridColumn: `1 / 25`,gridRow: `1 / 92`, gap:``, height: `100%`}} >  
      <DocViewer 
        files={files}
        className="!rounded-xl"
        onDownload={handleDownload}
        toolbarPosition ={ "top" }
        toolbarAlignment={ "center" }
        currentUrlIndex={documentviewer4b522?.currentIndex ?? 0}
        onUrlIndexChange={handleUrlIndexChange}
        scanType = {check_scan_groupb3bc5Props?.scanType || ""}
        onPreviousTransaction={() => showTransaction(scanIndex - 1)}
        onNextTransaction={() => showTransaction(scanIndex + 1)}
        hasPreviousTransaction={scanIndex > 0}
        hasNextTransaction={scanIndex < transactionCount - 1}
        needDocumentInfo
        needDelete={!documentviewer4b522?.isDisabled || false}
        onDelete={handleDelete}
        onSelectIndex={(index) => setdocumentviewer4b522((pre:any)=>({...pre,dfdName:"arrayurl",uploaderType:uploaderType, currentIndex:index,data:[check_scan_groupb3bc5?.arrayurl[index]]}))}
      />
    </div>
  );
}

export default DocumentViewerdocumentviewer
