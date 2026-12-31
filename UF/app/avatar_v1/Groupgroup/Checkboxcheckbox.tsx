

    
'use client'
import React, { useState,useContext,useEffect,useRef } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { Text } from '@/components/Text';
import { Checkbox } from '@/components/Checkbox';
import {Modal} from '@/components/Modal';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useGlobal } from '@/context/GlobalContext'
import UOmapperData from '@/context/dfdmapperContolnames.json';
import * as v from 'valibot';
import getErrorMessage from '@/app/utils/errorMessage';

import {ConfirmModal} from '@/components/ConfirmModal';


const Checkboxcheckbox = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, string>>({name:'checkbox',type:"text"});
  const toast:Function=useInfoMsg();
  const routes: AppRouterInstance = useRouter();
  let code:string='';
  const [allCode,setAllCode]=useState<any>("");

  // Validation
  const [error, setError] = useState<string>('');
  const [isRequiredData, setisRequiredData] = useState<boolean>(false);
  const [confirmMsg, setConfirmMsg] = React.useState<boolean>(false);
  const [confirmModal, setConfirmModal] = React.useState<{confirmMsgTitle:string,confirmMsgContent:string,confirmFun:()=>void}>({confirmMsgTitle:"",confirmMsgContent:"",confirmFun:()=>{}});    
  //showComponentAsPopup || showArtifactAsModal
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
  //////////////

    const handleOnLoad=async()=>{
    const current = groupa01df?.checkbox;
    if(current === undefined || current === null){
      setgroupa01df((prev: any) => {
        // re-check against the freshest state, not the closure
        if (prev?.checkbox !== undefined && prev?.checkbox !== null) return prev;
        return { ...prev, checkbox: false };
      });
    }
  }

  const handleMapperValue=async()=>{
    try{
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "f884dc8b30c64897ba8f590e4aaa01df",
        "84ae65a4905d44f39b75666133073039"
      );
      if(orchestrationData?.data?.code)
      {
        setAllCode(orchestrationData?.data?.code);
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[checkbox73039?.refresh])

  useEffect(()=>{
    if (groupa01df?.checkbox === undefined) {
      setgroupa01df((prev: any) => ({ ...prev, checkbox: false }));
    }
  },[])


  // Re-seed the default whenever the group object is replaced (reset to {},
  // wholesale overwrite, custom code), so the default can never be clobbered.
  useEffect(()=>{
    handleOnLoad();
  },[groupa01df])

  const handleChange=async(checked:boolean)=>{
    
    try{
    setIsProcessing(true);
    setgroupa01df((prev: any) => ({ ...prev, checkbox: checked }));
  //confirmMsg
  setConfirmMsg(true);
  setConfirmModal((pre:any)=>({...pre,
    confirmMsgTitle:"",
    confirmMsgContent:"",
    confirmFun: handleConfirmOnChange
        }))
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
  
  const handleBlur=async(e:any)=>{
    try{
    setIsProcessing(true);
    code = allCode;
    if (code != '') {
      let codeStates: any = {};
            codeStates['table']  = table80218;
            codeStates['settable'] = settable80218;
            codeStates['group']  = groupa01df;
            codeStates['setgroup'] = setgroupa01df;
            codeStates['dhgdhf']  = dhgdhf060b7;
            codeStates['setdhgdhf'] = setdhgdhf060b7;
            codeStates['mytable']  = mytablea3a10;
            codeStates['setmytable'] = setmytablea3a10;
    codeExecution(code,codeStates);
    }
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
  async function handleConfirmOnChange(){
  } 

  if (checkbox73039?.isHidden) {
    return <></>;
  }
  return (
    <div 
       style={{gridColumn: `2 / 4`,gridRow: `150 / 166`, gap:``, height: `100%`, overflow: 'auto'}} >
    <ConfirmModal confirmMsg={confirmMsg} setConfirmMsg={setConfirmMsg} confirmMsgTitle={confirmModal.confirmMsgTitle} confirmMsgContent={confirmModal.confirmMsgContent} handleConfirm={confirmModal.confirmFun} />
    <Checkbox 
      className="border border-red-500"
      contentAlign={"left"}
      value={groupa01df?.checkbox ?? false}
      checked={groupa01df?.checkbox ?? false}
      disabled= {checkbox73039?.isDisabled ? true : false}
      content = {'content'}
      needTooltip={true}  
      tooltipProps={{title:"Checkbox",placement:"top-end"}}
      headerPosition='top'
      headerText="CheckBoc"
      onChange={handleChange}
      onBlur={handleBlur}
    />
    </div>
  )
}

export default Checkboxcheckbox;
