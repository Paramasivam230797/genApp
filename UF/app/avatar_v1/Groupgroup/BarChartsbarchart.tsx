

'use client'
import { useContext, useEffect, useState, useRef } from 'react';
import { codeExecution } from '@/app/utils/codeExecution';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from '@/app/components/axiosService';
import { te_refreshDto } from "@/app/interfaces/interfaces";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext';
import { Tooltip } from '@/components/Tooltip';
import {BarChart} from '@/components/BarChart';
import { Text } from "@/components/Text";
import { HeaderPosition, TooltipProps as TooltipPropsType } from "@/types/global";
import { Card } from '@/components/Card';
import i18n from '@/app/components/i18n';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { getFilterProps } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { clearSetSarchFilterData } from '@/app/utils/commonfunctions';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import filterData from '@/context/filterdata.json';
import getErrorMessage from '@/app/utils/errorMessage';

type ContentAlign = "left" | "center" | "right";

interface BarChartsbarChartCompProps {
  lockedData:any;
  setLockedData:any;
  encryptionFlagCompData: any;
  setIsProcessing: any;
  controlData: any;
}

export default function BarChartsbarchart({ 
  lockedData,
  setLockedData,
  encryptionFlagCompData,
  setIsProcessing,
  controlData
}: BarChartsbarChartCompProps) {
  const { token } = useGlobal();
  const { globalState, setGlobalState } = useContext(TotalContext) as TotalContextProps;
  const { accessProfile, setAccessProfile } = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const [data,setData] = useState<any[]>([]);
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const prevRefreshRef = useRef<any>(false);
  const skipNextFilterPropsRef = useRef(false);
  const refreshInitRef = useRef(false);
  const toast : Function = useInfoMsg();
  const keyset:any=i18n.keyset("language"); 
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState<number>(1);
  /////////////
   //another screen
  const {table80218, settable80218}= useContext(TotalContext) as TotalContextProps;  
  const {table80218Props, settable80218Props}= useContext(TotalContext) as TotalContextProps;  
  const {groupa01df, setgroupa01df}= useContext(TotalContext) as TotalContextProps;  
  const {groupa01dfProps, setgroupa01dfProps}= useContext(TotalContext) as TotalContextProps;  
  const {barchartb31d4, setbarchartb31d4}= useContext(TotalContext) as TotalContextProps;  
  const {datepickerb0c36, setdatepickerb0c36}= useContext(TotalContext) as TotalContextProps;  
  const {textinput6c757, settextinput6c757}= useContext(TotalContext) as TotalContextProps;  
  const {documentuploadpanel20a21, setdocumentuploadpanel20a21}= useContext(TotalContext) as TotalContextProps;  
  const {signature60439, setsignature60439}= useContext(TotalContext) as TotalContextProps;  
  const {documentviewer49b8c, setdocumentviewer49b8c}= useContext(TotalContext) as TotalContextProps;  
  const {combobox1ed85, setcombobox1ed85}= useContext(TotalContext) as TotalContextProps;  
  const {dropdownde347, setdropdownde347}= useContext(TotalContext) as TotalContextProps;  
  const {avatar24652, setavatar24652}= useContext(TotalContext) as TotalContextProps;  
  const {label90e35, setlabel90e35}= useContext(TotalContext) as TotalContextProps;  
  const {qrcodebeb59, setqrcodebeb59}= useContext(TotalContext) as TotalContextProps;  
  const {button889d5, setbutton889d5}= useContext(TotalContext) as TotalContextProps;  
  const {cardc1dc3, setcardc1dc3}= useContext(TotalContext) as TotalContextProps;  
  const {checkbox73039, setcheckbox73039}= useContext(TotalContext) as TotalContextProps;  
  const {mobilenumberinputf5e7d, setmobilenumberinputf5e7d}= useContext(TotalContext) as TotalContextProps;  
  const {slider4251f, setslider4251f}= useContext(TotalContext) as TotalContextProps;  
  const {dhgdhf060b7, setdhgdhf060b7}= useContext(TotalContext) as TotalContextProps;  
  const {dhgdhf060b7Props, setdhgdhf060b7Props}= useContext(TotalContext) as TotalContextProps;  
  const {mytablea3a10, setmytablea3a10}= useContext(TotalContext) as TotalContextProps;  
  const {mytablea3a10Props, setmytablea3a10Props}= useContext(TotalContext) as TotalContextProps;  
  const {barchartb31d4Props, setbarchartb31d4Props} = useContext(TotalContext) as TotalContextProps;
  //////////////




  const handleMapperDetails=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
     // orchestration API call
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "f884dc8b30c64897ba8f590e4aaa01df",
      "1c89a7678fdd467e932ead9dc9ab31d4"
    );
    let code:string= orchestrationData?.data?.code;
      if (code != '') {
        let codeStates: Record<string, any> = {}
          codeStates['table']  = table80218,
          codeStates['settable'] = settable80218,
          codeStates['group']  = groupa01df,
          codeStates['setgroup'] = setgroupa01df,
          codeStates['dhgdhf']  = dhgdhf060b7,
          codeStates['setdhgdhf'] = setdhgdhf060b7,
          codeStates['mytable']  = mytablea3a10,
          codeStates['setmytable'] = setmytablea3a10,
        codeExecution(code,codeStates);
      }
      if ("hasLogicCenter" in dfd_mytable_dfd_v1Props && !dfd_mytable_dfd_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_mytable_dfd_v1Props.dstKey,
            page: +orchestrationData?.data?.action?.pagination?.page,
            count: +orchestrationData?.data?.action?.pagination?.count,
            filterData: searchFilter
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        )
        setgroupa01df((pre: any) => ({
          ...pre,
          name: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.name
            : "0"
        }))
        setData(api_paginationData.data.records);
      }else{
      if(filterFlag){
        setgroupa01df((pre: any) => ({
          ...pre,
          name: barchartb31d4Props?.filteredData?.length > 0
            ? barchartb31d4Props?.filteredData[0]?.name
            : "0"
        }))
        setData(barchartb31d4Props?.filteredData);
      }else if(Array.isArray(dfd_mytable_dfd_v1Props) && dfd_mytable_dfd_v1Props && !groupa01df.name){
          setData(dfd_mytable_dfd_v1Props);
          setgroupa01df((pre:any)=>({...pre,name:dfd_mytable_dfd_v1Props[0]?.name}));
        }
      }
      if(Array.isArray(dfd_mytable_dfd_v1Props)){
        return
      }
    }catch(err){
      console.log(err);
    }
  }

  const handleClick=async(value?:any)=>{
    try{
    setIsProcessing(true);
    if(value){
    }
    let te_eventEmitter : any =  {};
    let copyFormhandlerData :any = {}
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }


  const handleBarClick = async (barData: any, index: number, event: React.MouseEvent) => {
    const clickedName = barData?.payload?.name;
    await handleClick(clickedName);
  };

  useEffect(() => {
    if (!refreshInitRef.current) {
      refreshInitRef.current = true;
      return;
    }
    handleMapperDetails();
   },[barchartb31d4?.refresh])

  useEffect(() => {
    if(Array.isArray(dfd_mytable_dfd_v1Props) && dfd_mytable_dfd_v1Props?.length > 0){
      setData(dfd_mytable_dfd_v1Props);
      setgroupa01df((pre:any)=>({...pre,name:dfd_mytable_dfd_v1Props[0]?.name}));
    }
  },[dfd_mytable_dfd_v1Props])

  // setSearchFilters - gated initial load once all required filter controllers report ready
  useEffect(() => {
    if (barchartb31d4Props?.filterInitalLoad) return;

    const filterControllers = barchartb31d4Props?.filterControllers ?? {};
    const jsonEntry = (filterData as any[]).find((e: any) => e['barchartb31d4']);
    const requiredKeys: string[] = jsonEntry
      ? Object.keys(jsonEntry['barchartb31d4']).filter((k: string) => jsonEntry['barchartb31d4'][k] === false)
      : [];

    if (requiredKeys.length === 0) {
      handleMapperDetails(barchartb31d4Props?.filterProps,barchartb31d4Props?.filterFlag);
      return;
    }

    const allReady = requiredKeys.every((k: string) => filterControllers[k] === true);
    if (!allReady) return;

    skipNextFilterPropsRef.current = true;
    setbarchartb31d4Props((prev: any) => ({ ...prev, filterInitalLoad: true }));
    handleMapperDetails(barchartb31d4Props?.filterProps,barchartb31d4Props?.filterFlag);
  },[barchartb31d4Props?.filterControllers])

  // subsequent filterProps changes, once the gated initial load has completed
  useEffect(() => {
    if (skipNextFilterPropsRef.current) {
      skipNextFilterPropsRef.current = false;
      return;
    }
    if (!barchartb31d4Props?.filterInitalLoad) return;
    if (!barchartb31d4Props?.filterProps) return;
    handleMapperDetails(barchartb31d4Props?.filterProps,barchartb31d4Props?.filterFlag);
  },[barchartb31d4Props?.filterProps])

 
  if (barchartb31d4?.isHidden) {
    return <></>
  }
  return (
    <div
      className="w-full h-full"
      style={{gridColumn: `5 / 12`,gridRow: `12 / 62`, gap:``, height: `100%`}}
    >
      <BarChart
        data={data}
        showCurrencySign = "₹"
        title  = {`${keyset("barchart")}`}
        className = ""
        chartType='category'
        numberKey= {'code'}
        fillContainer={true}
        colors = {["#000000"]}
        contentAlign="left"
        onClick={handleBarClick}
      />
    </div>
  );
}
