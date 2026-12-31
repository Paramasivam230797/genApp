


'use client'
import React, { useState,useContext,useEffect } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { Avatar } from "@/components/Avatar";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useGlobal } from '@/context/GlobalContext'

const Avataravatar =  ({checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any)=> { 
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const [allCode,setAllCode]=useState<any>("");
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

  const handleCode=async () => {
    let code:string;
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "f884dc8b30c64897ba8f590e4aaa01df",
      "a174e357cb934191961bfe77a9824652"
    );
    code=orchestrationData?.data?.code
    if (code == '') {
      //toast(code?.message, 'danger')
      //return
    }  else if (code != '') {
        let codeStates: Record<string, any> = {};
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
        codeExecution(code,codeStates);
    }
  }

  useEffect(() => {
    setgroupa01df((pre:any)=>({...pre,avatar:""}));
    handleCode();
  }, [avatar24652?.refresh])

  if (avatar24652?.isHidden) {
    return <></>
  } 

  return (
    <div 
      className="" 
      style={{gridColumn: `8 / 10`,gridRow: `95 / 129`, gap:``, height: `100%`, overflow: 'auto'}}>
      <Avatar
        className="border border-red-500"
        text="SI"
        view="outlined"
        theme="brand"
        needTooltip={true}  
        tooltipProps={{title:"avatar",placement:"top-start"}}
        contentAlign={"center"}
        headerText="Avatar"
        headerPosition="top"
      />
  </div>
  )
}

export default Avataravatar
