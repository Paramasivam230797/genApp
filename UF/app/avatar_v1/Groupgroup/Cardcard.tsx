'use client'


import React, { useState, useContext, useEffect, useRef } from 'react'; 
import { Text } from '@/components/Text';
import { Card } from '@/components/Card';
import { Modal } from '@/components/Modal';
import { Icon } from '@/components/Icon';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useGlobal } from '@/context/GlobalContext'
import { AxiosService } from "@/app/components/axiosService";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation';
import { eventBus } from '@/app/eventBus';
import { getFilterProps, getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { te_refreshDto } from '@/app/interfaces/interfaces';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import i18n from '@/app/components/i18n';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import getErrorMessage from '@/app/utils/errorMessage';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution'; 

const Cardcard = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const keyset:any=i18n.keyset("language");
  const selected=useRef({});
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const toast : Function=useInfoMsg();
  const routes : AppRouterInstance  = useRouter();
  const prevRefreshRef = useRef<any>(false);
  //showComponentAsPopup || showArtifactAsModal
  /////////////
   //another screen
  const {table80218, settable80218}= useContext(TotalContext) as TotalContextProps
  const {table80218Props, settable80218Props}= useContext(TotalContext) as TotalContextProps
  const {groupa01df, setgroupa01df}= useContext(TotalContext) as TotalContextProps
  const {groupa01dfProps, setgroupa01dfProps}= useContext(TotalContext) as TotalContextProps
  const {barchartb31d4, setbarchartb31d4}= useContext(TotalContext) as TotalContextProps
  const {datepickerb0c36, setdatepickerb0c36}= useContext(TotalContext) as TotalContextProps
  const {textinput6c757, settextinput6c757}= useContext(TotalContext) as TotalContextProps
  const {documentuploadpanel20a21, setdocumentuploadpanel20a21}= useContext(TotalContext) as TotalContextProps
  const {signature60439, setsignature60439}= useContext(TotalContext) as TotalContextProps
  const {documentviewer49b8c, setdocumentviewer49b8c}= useContext(TotalContext) as TotalContextProps
  const {combobox1ed85, setcombobox1ed85}= useContext(TotalContext) as TotalContextProps
  const {dropdownde347, setdropdownde347}= useContext(TotalContext) as TotalContextProps
  const {avatar24652, setavatar24652}= useContext(TotalContext) as TotalContextProps
  const {label90e35, setlabel90e35}= useContext(TotalContext) as TotalContextProps
  const {qrcodebeb59, setqrcodebeb59}= useContext(TotalContext) as TotalContextProps
  const {button889d5, setbutton889d5}= useContext(TotalContext) as TotalContextProps
  const {cardc1dc3, setcardc1dc3}= useContext(TotalContext) as TotalContextProps
  const {checkbox73039, setcheckbox73039}= useContext(TotalContext) as TotalContextProps
  const {mobilenumberinputf5e7d, setmobilenumberinputf5e7d}= useContext(TotalContext) as TotalContextProps
  const {slider4251f, setslider4251f}= useContext(TotalContext) as TotalContextProps
  const {dhgdhf060b7, setdhgdhf060b7}= useContext(TotalContext) as TotalContextProps
  const {dhgdhf060b7Props, setdhgdhf060b7Props}= useContext(TotalContext) as TotalContextProps
  const {mytablea3a10, setmytablea3a10}= useContext(TotalContext) as TotalContextProps
  const {mytablea3a10Props, setmytablea3a10Props}= useContext(TotalContext) as TotalContextProps
  const {cardc1dc3Props, setcardc1dc3Props} = useContext(TotalContext) as TotalContextProps;
  //////////////
 
  
  const handleMapperDetails=async(filterProps?:any,filterFlag?:boolean):Promise<void>=>{
    try{
    let code:string;
    const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "f884dc8b30c64897ba8f590e4aaa01df",
        "8cf309ec00ca4362a0a752c254fc1dc3"
      );
    code = orchestrationData?.data?.code;
    if (code != '') {
      let codeStates: Record<string, any> = {}
      codeStates['table'] = table80218,
      codeStates['settable'] = settable80218,
      codeStates['table80218'] = table80218Props,
      codeStates['settable80218'] = settable80218Props,
      codeStates['group'] = groupa01df,
      codeStates['setgroup'] = setgroupa01df,
      codeStates['groupa01df'] = groupa01dfProps,
      codeStates['setgroupa01df'] = setgroupa01dfProps,
      codeStates['barchart'] = barchartb31d4,
      codeStates['setbarchart'] = setbarchartb31d4,
      codeStates['datepicker'] = datepickerb0c36,
      codeStates['setdatepicker'] = setdatepickerb0c36,
      codeStates['textinput'] = textinput6c757,
      codeStates['settextinput'] = settextinput6c757,
      codeStates['documentuploadpanel'] = documentuploadpanel20a21,
      codeStates['setdocumentuploadpanel'] = setdocumentuploadpanel20a21,
      codeStates['signature'] = signature60439,
      codeStates['setsignature'] = setsignature60439,
      codeStates['documentviewer'] = documentviewer49b8c,
      codeStates['setdocumentviewer'] = setdocumentviewer49b8c,
      codeStates['combobox'] = combobox1ed85,
      codeStates['setcombobox'] = setcombobox1ed85,
      codeStates['dropdown'] = dropdownde347,
      codeStates['setdropdown'] = setdropdownde347,
      codeStates['avatar'] = avatar24652,
      codeStates['setavatar'] = setavatar24652,
      codeStates['label'] = label90e35,
      codeStates['setlabel'] = setlabel90e35,
      codeStates['qrcode'] = qrcodebeb59,
      codeStates['setqrcode'] = setqrcodebeb59,
      codeStates['button'] = button889d5,
      codeStates['setbutton'] = setbutton889d5,
      codeStates['card'] = cardc1dc3,
      codeStates['setcard'] = setcardc1dc3,
      codeStates['checkbox'] = checkbox73039,
      codeStates['setcheckbox'] = setcheckbox73039,
      codeStates['mobilenumberinput'] = mobilenumberinputf5e7d,
      codeStates['setmobilenumberinput'] = setmobilenumberinputf5e7d,
      codeStates['slider'] = slider4251f,
      codeStates['setslider'] = setslider4251f,
      codeStates['dhgdhf'] = dhgdhf060b7,
      codeStates['setdhgdhf'] = setdhgdhf060b7,
      codeStates['dhgdhf060b7'] = dhgdhf060b7Props,
      codeStates['setdhgdhf060b7'] = setdhgdhf060b7Props,
      codeStates['mytable'] = mytablea3a10,
      codeStates['setmytable'] = setmytablea3a10,
      codeStates['mytablea3a10'] = mytablea3a10Props,
      codeStates['setmytablea3a10'] = setmytablea3a10Props,
      codeStates['selected']  = selected
      codeExecution(code,codeStates)
    }
    }catch(err){
      console.log(err)
    }
    try{
      if ("hasLogicCenter" in dfd_mytable_dfd_v1Props && !dfd_mytable_dfd_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_mytable_dfd_v1Props.dstKey,
            page: 1,
            count: 1,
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
          parentcode: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.parentcode
            : "0"
        }))
      }
      else{
        if(filterFlag){
          setgroupa01df((pre: any) => ({
            ...pre,
            parentcode: cardc1dc3Props?.filteredData?.length > 0
              ? cardc1dc3Props?.filteredData[0]?.parentcode
              : "0"
          }))
        }else if(Array.isArray(dfd_mytable_dfd_v1Props) && dfd_mytable_dfd_v1Props && !groupa01df.parentcode){
          setgroupa01df((pre:any)=>({...pre,parentcode:dfd_mytable_dfd_v1Props[0]?.parentcode}))
        }
      }
    }catch(err){
      console.log(err)
    }
  }

  const handleClick=async(value:Record<string, any>):Promise<void>=>{
    try{
    setIsProcessing(true);
    selected.current = value;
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


  useEffect(() => {
    if (prevRefreshRef.current) {
      handleMapperDetails()
    }else 
    prevRefreshRef.current= true
  },[cardc1dc3?.refresh])

  useEffect(() => {
    handleMapperDetails()
    if(Array.isArray(dfd_mytable_dfd_v1Props)){
      setgroupa01df((pre:any)=>({...pre,parentcode:dfd_mytable_dfd_v1Props[0]?.parentcode}));
    }
  },[dfd_mytable_dfd_v1Props])

  // setSearchFilters
  useEffect(() => {
    if (!cardc1dc3Props?.filterProps) return;
    handleMapperDetails(cardc1dc3Props?.filterProps,cardc1dc3Props?.filterFlag);
  },[cardc1dc3Props?.filterProps])


  const style = {
    
    display: 'flex',
   // boxShadow: '0px 10px 15px rgba(0, 0, 0, 0.2)', 
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  }

  if (cardc1dc3?.isHidden) {
    return <></>
  }  
  return (
    <div 
    style={{gridColumn: `7 / 11`,gridRow: `143 / 178`, gap:``, height: `100%`, overflow: 'auto'}} >
      <Card 
      style={style}
      className="border border-red-500"   
      theme="info"
      view="filled"
      icon="MdAccountBalance"
      label={keyset("cardLabel")}
      prefixValue="$"
      disabled= {cardc1dc3?.isDisabled ? true : false}
      onClick={handleClick} 
      needTooltip={true}  
      tooltipProps={{title:"Card",placement:"top-end"}}
      contentAlign={"center"}
      headerPosition='top'
      headerText="Card Header"
      >
      {groupa01df?.parentcode?groupa01df?.parentcode:"0"}
      </Card>
    </div>
  )
}

export default Cardcard
