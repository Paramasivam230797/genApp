
'use client'
import React, { useContext, useState, useEffect, useRef } from 'react';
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
const TimeLinetimeline = ({checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => { 
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const routes = useRouter();
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
  
  const loadingMoreRef = useRef<boolean>(false);
  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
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
  const {table5c0fd, settable5c0fd}= useContext(TotalContext) as TotalContextProps
  const {table5c0fdProps, settable5c0fdProps}= useContext(TotalContext) as TotalContextProps
  const {secondgroupf9177, setsecondgroupf9177}= useContext(TotalContext) as TotalContextProps
  const {secondgroupf9177Props, setsecondgroupf9177Props}= useContext(TotalContext) as TotalContextProps
  const {timeline975b0, settimeline975b0}= useContext(TotalContext) as TotalContextProps
  //////////////

const statusMap: Record<string, { icon: any; color: string }> = {
  "success": { icon: "MdCheck", color: "#58b851" },
  "pending": { icon: "MdAccessTime", color: "#b5c440" },
  "failed": { icon: "MdClose", color: "#b92d2d" },
}
  const handleStepClick = async (step: Record<string, any>, index: number) => {
    console.log('Clicked step:', step, 'at index:', index)
  }
  const handleMapper = async () => {
    // If secondgroupf9177 data exists, use it directly without API calls
    if (Array.isArray(secondgroupf9177?.id) && secondgroupf9177?.id.length > 0) {
      setSteps(secondgroupf9177.id)
      setHasMore(false)
      setIsInitialLoaded(true)
      return
    }
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "bd351069130d41dc8a72b308795f9177",
      "b11c5d626a244afb9505bcb020c975b0"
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
    if (Array.isArray(secondgroupf9177?.id) && secondgroupf9177?.id.length > 0) {
      const journeyData = secondgroupf9177.id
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
      searchFilter: {"id":secondgroupf9177?.id},
    }

    const hasJourneyGroup = filterdata?.some((item: any) =>
      item != null && Object.prototype.hasOwnProperty.call(item, "secondgroupf9177")
    );

    if(hasJourneyGroup)
    {
       api_paginationBody = {...api_paginationBody, filterData:secondgroupf9177Props?.filterProps||[],}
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
  // Load more - only calls pagination (no orchestration)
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
  //   useEffect(() => {
  //  //   if(Array.isArray(dfd_mytable_dfd_v1Props) && dfd_mytable_dfd_v1Props.length > 0){
  //       setsecondgroupf9177((pre:any)=>({...pre,id:dfd_mytable_dfd_v1Props[0]?.id}));
  //   }
  //// }, [dfd_mytable_dfd_v1Props]);

  useEffect(() => {
    if (!false && !secondgroupf9177?.id) {
      setSteps([]);
      setHasMore(false);
      return;
    }
    setCurrentPage(1);
    setHasMore(true);
    setIsInitialLoaded(false);
    handleMapper();
    },[ secondgroupf9177?.id])

    useEffect(() => {
    if (secondgroupf9177?.id && secondgroupf9177?.id.length > 0) {
      setSteps(secondgroupf9177.id);
      setHasMore(false);
      setIsInitialLoaded(true);
    }
  },[ secondgroupf9177?.id])

  return (
    <div className="" style={{gridColumn: `2 / 24`,gridRow: `10 / 67`, gap:``, height: `100%`, overflow: 'hidden'}} >
      <TimeLine
        steps={steps}
        statusMap={statusMap}
        title={"code"}
        status={"name"}
        date={"trs_created_date"}
        view={'horizontal'}
        className={'h-full '}
        onStepClick={handleStepClick}
        onLoadMore={isInitialLoaded ? loadMore : undefined}
        isLoadingMore={isLoadingMore}
        hasMore={hasMore}

      />
    </div>
  )
}

export default TimeLinetimeline
