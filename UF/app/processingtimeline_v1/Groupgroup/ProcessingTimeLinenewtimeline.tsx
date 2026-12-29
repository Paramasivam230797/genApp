'use client'
import React, { useContext, useState, useEffect, useRef } from 'react';
import {
  ProcessingTimeLine,
  StageRecord,
  DetailSectionConfig,
  ProcessingStatusMap
} from '@/components/ProcessingTimeLine';
import { AxiosService } from "@/app/components/axiosService";
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useGlobal } from '@/context/GlobalContext'
import { te_refreshDto,api_paginationDto} from '@/app/interfaces/interfaces';
import { TimeLine } from '@/components/TimeLine';
import {Modal} from '@/components/Modal';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { useRouter } from 'next/navigation'
import filterdata from '@/context/filterdata.json';
import { getControlOrchestrationData } from '@/app/utils/Orchestration';

const ProcessingTimeLinenewtimeline = ({checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
    const { token } = useGlobal();
    const decodedTokenObj:any = decodeToken(token);
    const routes = useRouter();
    const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
    const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
    const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
    const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
    const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
    let encryptionDpd: string = "";
    encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
    let encryptionMethod: string = "";
    encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
    const loadingMoreRef = useRef<boolean>(false);
    const [pageSize, setPageSize] = useState<number>(10);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null)
    const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>({})
    const [allCode,setAllCode]=useState<any>("");
    const [steps, setSteps] = useState<any[]>([]);
    const [dstKey, setDstKey] = useState<string>("");
    const [isInitialLoaded, setIsInitialLoaded] = useState<boolean>(false);
    let timelineData: any[] = [];
    /////////////
  //another screen
    const {group793ca, setgroup793ca}= useContext(TotalContext) as TotalContextProps
    const {group793caProps, setgroup793caProps}= useContext(TotalContext) as TotalContextProps
    const {newtimeline6db17, setnewtimeline6db17}= useContext(TotalContext) as TotalContextProps
    const {nameedd7d, setnameedd7d}= useContext(TotalContext) as TotalContextProps
    const {saved0ff5, setsaved0ff5}= useContext(TotalContext) as TotalContextProps
    const {table5c0fd, settable5c0fd}= useContext(TotalContext) as TotalContextProps
    const {table5c0fdProps, settable5c0fdProps}= useContext(TotalContext) as TotalContextProps
    const {secondgroupf9177, setsecondgroupf9177}= useContext(TotalContext) as TotalContextProps
    const {secondgroupf9177Props, setsecondgroupf9177Props}= useContext(TotalContext) as TotalContextProps
    //////////////


    const STATUS_MAP: Record<string, { icon: any; color: string,label: string,remainingSectionLabel: string }> = {
       "success": { icon: "MdCheck", color: "#16a34a", label: "Success",remainingSectionLabel: "" },
       "completed": { icon: "MdCheck", color: "#16a34a", label: "Completed",remainingSectionLabel: "" },
       "failed": { icon: "MdClose", color: "#dc2626", label: "Failed",remainingSectionLabel: "" },
       "error": { icon: "MdClose", color: "#dc2626", label: "Error",remainingSectionLabel: "" },
       "pending": { icon: "MdAccessTime", color: "#d97706", label: "Pending",remainingSectionLabel: "" },
       "inprogress": { icon: "MdAutorenew", color: "#2563eb", label: "In progress",remainingSectionLabel: "" },
       "running": { icon: "MdAutorenew", color: "#2563eb", label: "Running",remainingSectionLabel: "" },
       "skipped": { icon: "", color: "#9ca3af", label: "Skipped",remainingSectionLabel: "" },
    }

    const FIELDMAP: any = {
       "name": "name",
       "status": "name",
       "code": "code",
       "summary": "type",
       "processedAt": "trs_created_date",
    }

    const handleStepClick = async (step: Record<string, any>, index: number) => {
    console.log('Clicked step:', step, 'at index:', index)
    }
    const handleMapper = async () => {
        // If group793ca data exists, use it directly without API calls
        if (Array.isArray(group793ca?.id) && group793ca?.id.length > 0) {
            setSteps(group793ca.id)
            setHasMore(false)
            setIsInitialLoaded(true)
            return
        }
        const orchestrationData : any = getControlOrchestrationData(
          controlData,
          "fc40ffe4762649bca6f9a6a4047793ca",
          "927830a109e14d0e934a69d0cfa6db17"
        );
        if(orchestrationData?.data?.error == true){
          return
        }
        setAllCode(orchestrationData?.data?.code)

        let key = orchestrationData.data?.mapper[0]?.sourceKey[0]?.split('|')[0] + ':' || ''
        key = key.replace(':AFC:', ':AFCP:').replace(':AF:', ':AFP:').replace(':DF-DFD:', ':DF-DST:')
        setDstKey(key)

        const currentPageSize = orchestrationData.data?.action.pagination?.count || 10
        setPageSize(currentPageSize)

        await fetchPagination(key, 1, currentPageSize)
        setIsInitialLoaded(true)
    }

    const fetchPagination = async (key: string, page: number, count: number) => {
        if (Array.isArray(group793ca?.id) && group793ca?.id.length > 0) {
            const journeyData = group793ca.id
            setSteps(journeyData)
            timelineData = journeyData
            setHasMore(false)
            return
        }

        if (page === 1) {
            setSteps([])
            timelineData = []
        }

        let api_paginationBody: api_paginationDto = {
            key: key,
            page: page || 1,
            count: count,
            searchFilter: {"id":group793ca?.id},
        }

        const hasJourneyGroup = filterdata?.some((item: any) =>
            item != null && Object.prototype.hasOwnProperty.call(item, "group793ca")
        );

        if(hasJourneyGroup)
        {
            api_paginationBody = {...api_paginationBody, filterData:group793caProps?.filterProps||[],}
        }

        if (encryptionFlagCont) {
            api_paginationBody['dpdKey'] = encryptionDpd
            api_paginationBody['method'] = encryptionMethod
        }
        const api_pagination = await AxiosService.post(
        '/UF/pagination',
        api_paginationBody,
        {
            headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
            }
        }
        )

        const newRecords = api_pagination?.data?.records || []
        if (newRecords.length < count) {
          setHasMore(false)
        }
        if (page === 1) {
            timelineData = newRecords
            setSteps(newRecords)
        } else {
            timelineData = [...timelineData, ...newRecords]
            setSteps((prev: any[]) => [...prev, ...newRecords])
        }
    }

    const loadMore = async () => {
      if (!hasMore || loadingMoreRef.current || !dstKey) return;
      loadingMoreRef.current = true;
      setIsLoadingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      await fetchPagination(dstKey, nextPage, pageSize);
      setIsLoadingMore(false);
      loadingMoreRef.current = false;
    }


    useEffect(() => {
        if (!true && !group793ca?.id) {
            setSteps([]);
            setHasMore(false);
            return;
        }
        setCurrentPage(1);
        setHasMore(true);
        setIsInitialLoaded(false);
        handleMapper();
    },[ group793ca?.id])

    useEffect(() => {
        if (group793ca?.id && group793ca?.id.length > 0) {
            setSteps(group793ca.id);
            setHasMore(false);
            setIsInitialLoaded(true);
        }
    },[ group793ca?.id])

    return (
    <div className="" style={{gridColumn: `2 / 23`,gridRow: `17 / 210`, gap:``, height: `100%`, overflow: 'hidden'}} >
    <ProcessingTimeLine
        stages={steps}
        fieldMap={FIELDMAP}
        statusMap={STATUS_MAP}
        title='Processing Time Line'
        subtitle='Stages run in order. Skipped stages were never reached because an earlier stage stopped the transaction.'
        className={'h-full border border-red-500'}
        onStepClick={handleStepClick}
        onLoadMore={isInitialLoaded ? loadMore : undefined}
        isLoadingMore={isLoadingMore}
        hasMore={hasMore}
        needTooltip={true}
        tooltipProps={{title:"ProcessingTimeLine",placement:"top-start"}}
    />
    </div>
  )
  }

export default ProcessingTimeLinenewtimeline
