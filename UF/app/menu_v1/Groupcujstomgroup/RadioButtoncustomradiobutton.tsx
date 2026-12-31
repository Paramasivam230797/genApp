'use client'
import i18n from '@/app/components/i18n';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import React, { useState,useContext,useEffect,useRef } from 'react';
import { codeExecution } from '@/app/utils/codeExecution';
import { useGlobal } from '@/context/GlobalContext'
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { RadioButton } from '@/components/RadioButton';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import { eventBus } from '@/app/eventBus';
import {Modal} from '@/components/Modal';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import decodeToken from '@/app/components/decodeToken';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import getErrorMessage from '@/app/utils/errorMessage';
import { AxiosService } from "@/app/components/axiosService";


const RadioButtoncustomradiobutton = ({lockedData,setLockedData,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  let readableControls :any[] = [];
  const [allCode,setAllCode]=useState<string>("");
  const toast : Function = useInfoMsg();
  const routes : AppRouterInstance = useRouter();
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
 /////////////
   //another screen
  const {groupb437a, setgroupb437a}= useContext(TotalContext) as TotalContextProps; 
  const {groupb437aProps, setgroupb437aProps}= useContext(TotalContext) as TotalContextProps; 
  const {mytable51905, setmytable51905}= useContext(TotalContext) as TotalContextProps; 
  const {mytable51905Props, setmytable51905Props}= useContext(TotalContext) as TotalContextProps; 
  const {cujstomgroup76a73, setcujstomgroup76a73}= useContext(TotalContext) as TotalContextProps; 
  const {cujstomgroup76a73Props, setcujstomgroup76a73Props}= useContext(TotalContext) as TotalContextProps; 
  const {customwidget42e8e, setcustomwidget42e8e}= useContext(TotalContext) as TotalContextProps; 
  const {custombuttonebe16, setcustombuttonebe16}= useContext(TotalContext) as TotalContextProps; 
  const {customradiobutton97209, setcustomradiobutton97209}= useContext(TotalContext) as TotalContextProps; 
  const {hierarchytable3b67e, sethierarchytable3b67e}= useContext(TotalContext) as TotalContextProps; 
  const {hierarchytable3b67eProps, sethierarchytable3b67eProps}= useContext(TotalContext) as TotalContextProps; 
  //////////////

  const handleMapperValue=async()=>{
  try{
    const orchestrationData = getControlOrchestrationData(
      controlData,
      "c42a24d93d3f416599262eee0f976a73",
      "c7b6b0d459e94f9599b5c9fc48697209"
    );
    if(orchestrationData?.data?.error == true){
      return;
    }
    setAllCode(orchestrationData?.data?.code);
    }catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{
    handleMapperValue();
    setcujstomgroup76a73((pre:any)=>({...pre,customradiobutton:""}));
  },[customradiobutton97209?.refresh])
  const options = [
      {value: '' ,content:''},
  ];
  const handleChange= async(e:any)=>{
    try{
      setIsProcessing(true);
      setcujstomgroup76a73((prev: any) => ({ ...prev, customradiobutton: e}));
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
  const handleBlur=(e:any)=>{
    try{
    setIsProcessing(true);
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
    let code: any = allCode;
      if (code == "") {
        //toast(code?.data?.errorDetails?.message, 'danger');
        //return
      }  else if (code != '') {
        let codeStates: any = {};
              codeStates['group']  = groupb437a,
              codeStates['setgroup'] = setgroupb437a,
              codeStates['mytable']  = mytable51905,
              codeStates['setmytable'] = setmytable51905,
              codeStates['cujstomgroup']  = cujstomgroup76a73,
              codeStates['setcujstomgroup'] = setcujstomgroup76a73,
              codeStates['hierarchytable']  = hierarchytable3b67e,
              codeStates['sethierarchytable'] = sethierarchytable3b67e,
      codeExecution(code,codeStates);
      }
    }

  if (customradiobutton97209?.isHidden) {
    return <></>
  }
  
  return (
    <div 
      className="" 
      style={{gridColumn: `14 / 16`,gridRow: `85 / 95`, gap:``, height: `100%`, overflow: 'auto'}} >
    <RadioButton 
      className=""
        // value={cujstomgroup76a73?.||""}
        disabled= {customradiobutton97209?.isDisabled ? true : false}
        defaultValue={options.length>0?options[0].value:""}
        items={options}       
        onChange={handleChange}
        onBlur={handleBlur}
    />
  </div>
  )
}

export default RadioButtoncustomradiobutton
