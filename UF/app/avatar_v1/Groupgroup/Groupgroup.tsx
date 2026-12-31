'use client'
import React,{ useEffect, useState,useContext, useRef } from 'react';
import { getGroupOrchestrationData, getControlOrchestrationData, fetchBatchData } from '@/app/utils/Orchestration';
import { AxiosService } from '@/app/components/axiosService';
import { api_paginationDto, uf_authorizationCheckDto } from '@/app/interfaces/interfaces';
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { useRouter } from 'next/navigation';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleGroupArrayCopyFormData } from '@/app/utils/commonfunctions'; 
import { CommonHeaderAndTooltip } from '@/components/CommonHeaderAndTooltip';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { Icon } from '@/components/Icon';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import clsx from "clsx";
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import evaluateDecisionTable,{ evaluateDecisionForDynamicActions,eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import uoMapperData from '@/context/dfdmapperContolnames.json';
import BarChartsbarchart  from "./BarChartsbarchart";
import DatePickerdatepicker  from "./DatePickerdatepicker";
import TextInputtextinput  from "./TextInputtextinput";
import DocumentUploadPaneldocumentuploadpanel  from "./DocumentUploadPaneldocumentuploadpanel";
import Signaturesignature  from "./Signaturesignature";
import Textdocumentviewer  from "./Textdocumentviewer";
import ComboBoxcombobox  from "./ComboBoxcombobox";
import Dropdowndropdown  from "./Dropdowndropdown";
import Avataravatar  from "./Avataravatar";
import Labellabel  from "./Labellabel";
import QrCodeqrcode  from "./QrCodeqrcode";
import Buttonbutton  from "./Buttonbutton";
import Cardcard  from "./Cardcard";
import Checkboxcheckbox  from "./Checkboxcheckbox";
import MobileNumberInputmobilenumberinput  from "./MobileNumberInputmobilenumberinput";
import Sliderslider  from "./Sliderslider";
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useGlobal } from '@/context/GlobalContext'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useTheme } from '@/hooks/useTheme';


const Groupgroup = ({lockedData={},setLockedData,primaryTableData={},tableData=[],setTableData, setPrimaryTableData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagPageData, nodeData, setNodeData,paginationDetails,isFormOpen=false,setIsProcessing, groupData: groupDataProp={}, controlData: controlDataProp={}}:any)=> {
  const { token } = useGlobal();
  const decodedTokenObj:any = decodeToken(token);
  const user : string | undefined = decodedTokenObj?.selectedAccessProfile;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  let groupIndex:any = 0;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const copyFormData=useHandleGroupArrayCopyFormData()
  const [groupData, setGroupData] = useState<any>(groupDataProp);
  const [controlData, setControlData] = useState<any>(controlDataProp);
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  let code:any = ``;
  let idx = "";
  let item = "";
  const { isDark, isHighContrast, bgStyle, textStyle } = useTheme();
  const {dfd_mytable_dfd_v1Props, setdfd_mytable_dfd_v1Props} = useContext(TotalContext) as TotalContextProps;
  const encryptionFlagComp: boolean = encryptionFlagPageData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagPageData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagPageData?.method;
  let encryptionFlagCompData :any ={
    "flag":encryptionFlagComp,
    "dpd":encryptionDpd,
    "method":encryptionMethod
  };
  const [showFlag, setShowFlag] = React.useState<string>("");
  const securityData:any={
  "Template 2": {
    "allowedControls": [
      "barchart",
      "datepicker",
      "textinput",
      "documentuploadpanel",
      "signature",
      "documentviewer",
      "combobox",
      "dropdown",
      "avatar",
      "label",
      "qrcode",
      "button",
      "card",
      "checkbox",
      "mobilenumberinput",
      "slider"
    ],
    "allowedGroups": [
      "canvas",
      "table",
      "group",
      "dhgdhf",
      "mytable"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  },
  "TGW2": {
    "allowedControls": [
      "barchart",
      "datepicker",
      "textinput",
      "documentuploadpanel",
      "signature",
      "documentviewer",
      "combobox",
      "dropdown",
      "avatar",
      "label",
      "qrcode",
      "button",
      "card",
      "checkbox",
      "mobilenumberinput",
      "slider"
    ],
    "allowedGroups": [
      "canvas",
      "table",
      "group",
      "dhgdhf",
      "mytable"
    ],
    "blockedControls": [],
    "readOnlyControls": []
  }
};
  const prevRefreshRef = useRef(false);
  const handleOnloadCalledRef = useRef(false);
  const securityCheckPromiseRef = useRef<Promise<any> | null>(null);
  const [allowedComponent,setAllowedComponent]=useState<any>("");
  const [allowedControls,setAllowedControls]=useState<any>("");
  const toast=useInfoMsg();
  const confirmMsgFlag: boolean = false;
  const [allCode,setAllCode]=useState<any>("");
  const routes = useRouter();
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState(false);
  const [ButtonGoRuleData,setButtonGoRuleData]=useState<any>({});
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
 /////////////
   //another screen
  const {table80218, settable80218}= useContext(TotalContext) as TotalContextProps;
  const {table80218Props, settable80218Props}= useContext(TotalContext) as TotalContextProps;
  const {groupa01df, setgroupa01df}= useContext(TotalContext) as TotalContextProps;
  const {groupa01dfProps, setgroupa01dfProps}= useContext(TotalContext) as TotalContextProps;
  const {barchartb31d4, setbarchartb31d4}= useContext(TotalContext) as TotalContextProps;
  const {barchartb31d4Props, setbarchartb31d4Props}= useContext(TotalContext) as TotalContextProps;
  const {datepickerb0c36, setdatepickerb0c36}= useContext(TotalContext) as TotalContextProps;
  const {datepickerb0c36Props, setdatepickerb0c36Props}= useContext(TotalContext) as TotalContextProps;
  const {textinput6c757, settextinput6c757}= useContext(TotalContext) as TotalContextProps;
  const {textinput6c757Props, settextinput6c757Props}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpanel20a21, setdocumentuploadpanel20a21}= useContext(TotalContext) as TotalContextProps;
  const {documentuploadpanel20a21Props, setdocumentuploadpanel20a21Props}= useContext(TotalContext) as TotalContextProps;
  const {signature60439, setsignature60439}= useContext(TotalContext) as TotalContextProps;
  const {signature60439Props, setsignature60439Props}= useContext(TotalContext) as TotalContextProps;
  const {documentviewer49b8c, setdocumentviewer49b8c}= useContext(TotalContext) as TotalContextProps;
  const {documentviewer49b8cProps, setdocumentviewer49b8cProps}= useContext(TotalContext) as TotalContextProps;
  const {combobox1ed85, setcombobox1ed85}= useContext(TotalContext) as TotalContextProps;
  const {combobox1ed85Props, setcombobox1ed85Props}= useContext(TotalContext) as TotalContextProps;
  const {dropdownde347, setdropdownde347}= useContext(TotalContext) as TotalContextProps;
  const {dropdownde347Props, setdropdownde347Props}= useContext(TotalContext) as TotalContextProps;
  const {avatar24652, setavatar24652}= useContext(TotalContext) as TotalContextProps;
  const {avatar24652Props, setavatar24652Props}= useContext(TotalContext) as TotalContextProps;
  const {label90e35, setlabel90e35}= useContext(TotalContext) as TotalContextProps;
  const {label90e35Props, setlabel90e35Props}= useContext(TotalContext) as TotalContextProps;
  const {qrcodebeb59, setqrcodebeb59}= useContext(TotalContext) as TotalContextProps;
  const {qrcodebeb59Props, setqrcodebeb59Props}= useContext(TotalContext) as TotalContextProps;
  const {button889d5, setbutton889d5}= useContext(TotalContext) as TotalContextProps;
  const {button889d5Props, setbutton889d5Props}= useContext(TotalContext) as TotalContextProps;
  const {cardc1dc3, setcardc1dc3}= useContext(TotalContext) as TotalContextProps;
  const {cardc1dc3Props, setcardc1dc3Props}= useContext(TotalContext) as TotalContextProps;
  const {checkbox73039, setcheckbox73039}= useContext(TotalContext) as TotalContextProps;
  const {checkbox73039Props, setcheckbox73039Props}= useContext(TotalContext) as TotalContextProps;
  const {mobilenumberinputf5e7d, setmobilenumberinputf5e7d}= useContext(TotalContext) as TotalContextProps;
  const {mobilenumberinputf5e7dProps, setmobilenumberinputf5e7dProps}= useContext(TotalContext) as TotalContextProps;
  const {slider4251f, setslider4251f}= useContext(TotalContext) as TotalContextProps;
  const {slider4251fProps, setslider4251fProps}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7, setdhgdhf060b7}= useContext(TotalContext) as TotalContextProps;
  const {dhgdhf060b7Props, setdhgdhf060b7Props}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10, setmytablea3a10}= useContext(TotalContext) as TotalContextProps;
  const {mytablea3a10Props, setmytablea3a10Props}= useContext(TotalContext) as TotalContextProps;
  //////////////
  const [ruleData,setRuleData]=useState<any>([])
  const [open, setOpen] = React.useState(false);
  const {avatar_barchart_button_v1, setavatar_barchart_button_v1} = useContext(TotalContext) as TotalContextProps;
  const checkOrchestrationData = async (): Promise<{ groupData: any; controlData: any }> => {
  if (Object.keys(groupData).length > 0) {
    return { groupData, controlData } 
  };
  const data: any = await fetchBatchData(
    'CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:avatar_barChart_button:AFVK:v1',
    [user],
    'GroupGroup',
    token
  );
    const resolved = { groupData: data.groupData || {}, controlData: data.controlData || {} };
    setGroupData(resolved.groupData);
    setControlData(resolved.controlData);
    return resolved;
  };
  async function securityCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "f884dc8b30c64897ba8f590e4aaa01df");
  code = orchestrationData?.data?.code;
  setAllCode(code)
  const security:any[] = orchestrationData?.data?.security;
  const allowedGroups:any[] = orchestrationData?.data?.allowedGroups;
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  setAllowedControls(security) 
  setAllowedComponent(allowedGroups) 
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    setRuleData(orchestrationData?.data?.rule?.nodes)
    setgroupa01dfProps((pre:any)=>({...pre,isHaveRule:true}))
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
    
  /////////////
    if(orchestrationData?.data?.readableControls.includes("barchart")){
        setbarchartb31d4((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(barchartb31d4?.isDisabled==null)
      {
        setbarchartb31d4((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("datepicker")){
        setdatepickerb0c36((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(datepickerb0c36?.isDisabled==null)
      {
        setdatepickerb0c36((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("textinput")){
        settextinput6c757((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(textinput6c757?.isDisabled==null)
      {
        settextinput6c757((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("documentuploadpanel")){
        setdocumentuploadpanel20a21((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(documentuploadpanel20a21?.isDisabled==null)
      {
        setdocumentuploadpanel20a21((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("signature")){
        setsignature60439((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(signature60439?.isDisabled==null)
      {
        setsignature60439((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("documentviewer")){
        setdocumentviewer49b8c((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(documentviewer49b8c?.isDisabled==null)
      {
        setdocumentviewer49b8c((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("combobox")){
        setcombobox1ed85((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(combobox1ed85?.isDisabled==null)
      {
        setcombobox1ed85((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("dropdown")){
        setdropdownde347((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(dropdownde347?.isDisabled==null)
      {
        setdropdownde347((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("avatar")){
        setavatar24652((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(avatar24652?.isDisabled==null)
      {
        setavatar24652((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("label")){
        setlabel90e35((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(label90e35?.isDisabled==null)
      {
        setlabel90e35((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("qrcode")){
        setqrcodebeb59((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(qrcodebeb59?.isDisabled==null)
      {
        setqrcodebeb59((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("button")){
        setbutton889d5((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(button889d5?.isDisabled==null)
      {
        setbutton889d5((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("card")){
        setcardc1dc3((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(cardc1dc3?.isDisabled==null)
      {
        setcardc1dc3((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("checkbox")){
        setcheckbox73039((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(checkbox73039?.isDisabled==null)
      {
        setcheckbox73039((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("mobilenumberinput")){
        setmobilenumberinputf5e7d((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(mobilenumberinputf5e7d?.isDisabled==null)
      {
        setmobilenumberinputf5e7d((pre:any)=>({...pre,isDisabled:false}));
      }
    }
    if(orchestrationData?.data?.readableControls.includes("slider")){
        setslider4251f((pre:any)=>({...pre,isDisabled:true}));

    }else
    {
        if(slider4251f?.isDisabled==null)
      {
        setslider4251f((pre:any)=>({...pre,isDisabled:false}));
      }
    }
  //////////////
    if (code != '') {
      let codeStates: any = {};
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
        codeStates['barchartb31d4'] = barchartb31d4Props,
        codeStates['setbarchartb31d4'] = setbarchartb31d4Props,
        codeStates['datepicker'] = datepickerb0c36,
        codeStates['setdatepicker'] = setdatepickerb0c36,
        codeStates['datepickerb0c36'] = datepickerb0c36Props,
        codeStates['setdatepickerb0c36'] = setdatepickerb0c36Props,
        codeStates['textinput'] = textinput6c757,
        codeStates['settextinput'] = settextinput6c757,
        codeStates['textinput6c757'] = textinput6c757Props,
        codeStates['settextinput6c757'] = settextinput6c757Props,
        codeStates['documentuploadpanel'] = documentuploadpanel20a21,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpanel20a21,
        codeStates['documentuploadpanel20a21'] = documentuploadpanel20a21Props,
        codeStates['setdocumentuploadpanel20a21'] = setdocumentuploadpanel20a21Props,
        codeStates['signature'] = signature60439,
        codeStates['setsignature'] = setsignature60439,
        codeStates['signature60439'] = signature60439Props,
        codeStates['setsignature60439'] = setsignature60439Props,
        codeStates['documentviewer'] = documentviewer49b8c,
        codeStates['setdocumentviewer'] = setdocumentviewer49b8c,
        codeStates['documentviewer49b8c'] = documentviewer49b8cProps,
        codeStates['setdocumentviewer49b8c'] = setdocumentviewer49b8cProps,
        codeStates['combobox'] = combobox1ed85,
        codeStates['setcombobox'] = setcombobox1ed85,
        codeStates['combobox1ed85'] = combobox1ed85Props,
        codeStates['setcombobox1ed85'] = setcombobox1ed85Props,
        codeStates['dropdown'] = dropdownde347,
        codeStates['setdropdown'] = setdropdownde347,
        codeStates['dropdownde347'] = dropdownde347Props,
        codeStates['setdropdownde347'] = setdropdownde347Props,
        codeStates['avatar'] = avatar24652,
        codeStates['setavatar'] = setavatar24652,
        codeStates['avatar24652'] = avatar24652Props,
        codeStates['setavatar24652'] = setavatar24652Props,
        codeStates['label'] = label90e35,
        codeStates['setlabel'] = setlabel90e35,
        codeStates['label90e35'] = label90e35Props,
        codeStates['setlabel90e35'] = setlabel90e35Props,
        codeStates['qrcode'] = qrcodebeb59,
        codeStates['setqrcode'] = setqrcodebeb59,
        codeStates['qrcodebeb59'] = qrcodebeb59Props,
        codeStates['setqrcodebeb59'] = setqrcodebeb59Props,
        codeStates['button'] = button889d5,
        codeStates['setbutton'] = setbutton889d5,
        codeStates['button889d5'] = button889d5Props,
        codeStates['setbutton889d5'] = setbutton889d5Props,
        codeStates['card'] = cardc1dc3,
        codeStates['setcard'] = setcardc1dc3,
        codeStates['cardc1dc3'] = cardc1dc3Props,
        codeStates['setcardc1dc3'] = setcardc1dc3Props,
        codeStates['checkbox'] = checkbox73039,
        codeStates['setcheckbox'] = setcheckbox73039,
        codeStates['checkbox73039'] = checkbox73039Props,
        codeStates['setcheckbox73039'] = setcheckbox73039Props,
        codeStates['mobilenumberinput'] = mobilenumberinputf5e7d,
        codeStates['setmobilenumberinput'] = setmobilenumberinputf5e7d,
        codeStates['mobilenumberinputf5e7d'] = mobilenumberinputf5e7dProps,
        codeStates['setmobilenumberinputf5e7d'] = setmobilenumberinputf5e7dProps,
        codeStates['slider'] = slider4251f,
        codeStates['setslider'] = setslider4251f,
        codeStates['slider4251f'] = slider4251fProps,
        codeStates['setslider4251f'] = setslider4251fProps,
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

  // Trigger value left over from a previous visit; it must not be re-applied on mount
  const stateEnableDisableTriggerRef = useRef(groupa01dfProps?.enableDisableTrigger);

  // Clear any enable/disable state left over from a previous visit (e.g. tab switch)
  useEffect(() => {
    setgroupa01dfProps((pre:any)=>({...pre, isDisabled:false, enableDisableTrigger:undefined}));
      // setbarchartb31d4((pre:any)=>({...pre,isDisabled:null}));
      // setdatepickerb0c36((pre:any)=>({...pre,isDisabled:null}));
      // settextinput6c757((pre:any)=>({...pre,isDisabled:null}));
      // setdocumentuploadpanel20a21((pre:any)=>({...pre,isDisabled:null}));
      // setsignature60439((pre:any)=>({...pre,isDisabled:null}));
      // setdocumentviewer49b8c((pre:any)=>({...pre,isDisabled:null}));
      // setcombobox1ed85((pre:any)=>({...pre,isDisabled:null}));
      // setdropdownde347((pre:any)=>({...pre,isDisabled:null}));
      // setavatar24652((pre:any)=>({...pre,isDisabled:null}));
      // setlabel90e35((pre:any)=>({...pre,isDisabled:null}));
      // setqrcodebeb59((pre:any)=>({...pre,isDisabled:null}));
      // setbutton889d5((pre:any)=>({...pre,isDisabled:null}));
      // setcardc1dc3((pre:any)=>({...pre,isDisabled:null}));
      // setcheckbox73039((pre:any)=>({...pre,isDisabled:null}));
      // setmobilenumberinputf5e7d((pre:any)=>({...pre,isDisabled:null}));
      // setslider4251f((pre:any)=>({...pre,isDisabled:null}));
  }, []);

  //////////Disable/Enable controls based on Events
  useEffect(() => {
  // Skip when no enable or disable action has happened yet (keeps the security readOnly settings),
  // or when the trigger is the stale one from a previous visit (e.g. tab switch)
  const trigger = groupa01dfProps?.enableDisableTrigger;
  if (trigger == null || trigger === stateEnableDisableTriggerRef.current) return;

  const disabled = groupa01dfProps?.isDisabled === true;
      setbarchartb31d4((pre:any)=>({...pre,isDisabled:disabled}));
      setdatepickerb0c36((pre:any)=>({...pre,isDisabled:disabled}));
      settextinput6c757((pre:any)=>({...pre,isDisabled:disabled}));
      setdocumentuploadpanel20a21((pre:any)=>({...pre,isDisabled:disabled}));
      setsignature60439((pre:any)=>({...pre,isDisabled:disabled}));
      setdocumentviewer49b8c((pre:any)=>({...pre,isDisabled:disabled}));
      setcombobox1ed85((pre:any)=>({...pre,isDisabled:disabled}));
      setdropdownde347((pre:any)=>({...pre,isDisabled:disabled}));
      setavatar24652((pre:any)=>({...pre,isDisabled:disabled}));
      setlabel90e35((pre:any)=>({...pre,isDisabled:disabled}));
      setqrcodebeb59((pre:any)=>({...pre,isDisabled:disabled}));
      setbutton889d5((pre:any)=>({...pre,isDisabled:disabled}));
      setcardc1dc3((pre:any)=>({...pre,isDisabled:disabled}));
      setcheckbox73039((pre:any)=>({...pre,isDisabled:disabled}));
      setmobilenumberinputf5e7d((pre:any)=>({...pre,isDisabled:disabled}));
      setslider4251f((pre:any)=>({...pre,isDisabled:disabled}));
},[groupa01dfProps?.isDisabled, groupa01dfProps?.enableDisableTrigger])


  async function subscreenCheck() {
  const { groupData: currentGroupData } = await checkOrchestrationData();
  let orchestrationData:any = getGroupOrchestrationData(currentGroupData, "f884dc8b30c64897ba8f590e4aaa01df");
  if(orchestrationData?.data?.error === true){
    toast(orchestrationData?.data?.errorDetails?.message, 'danger')
    return
  }
  if(orchestrationData?.data?.rule?.nodes?.length > 0){
    let schemaFlag:any = evaluateDecisionTable(orchestrationData?.data?.rule.nodes,{},{...decodedTokenObj});
    if (schemaFlag.output) {
      setShowFlag(schemaFlag.output.toLowerCase());
    }else{
      setShowFlag("")
    }
  }
  }


    const handleOnload=()=>{
  }
  const handleOnChange=async ()=>{

  }

  const handleOnClick= async (selectedItem:any, selectedIndex?: number)=>{
    handleCustomCode()
    
  }
  const handleCustomCode=async () => {
    let customCode:any=""
    if (allCode != '') {
      let codeStates: any = {};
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
        codeStates['barchartb31d4'] = barchartb31d4Props,
        codeStates['setbarchartb31d4'] = setbarchartb31d4Props,
        codeStates['datepicker'] = datepickerb0c36,
        codeStates['setdatepicker'] = setdatepickerb0c36,
        codeStates['datepickerb0c36'] = datepickerb0c36Props,
        codeStates['setdatepickerb0c36'] = setdatepickerb0c36Props,
        codeStates['textinput'] = textinput6c757,
        codeStates['settextinput'] = settextinput6c757,
        codeStates['textinput6c757'] = textinput6c757Props,
        codeStates['settextinput6c757'] = settextinput6c757Props,
        codeStates['documentuploadpanel'] = documentuploadpanel20a21,
        codeStates['setdocumentuploadpanel'] = setdocumentuploadpanel20a21,
        codeStates['documentuploadpanel20a21'] = documentuploadpanel20a21Props,
        codeStates['setdocumentuploadpanel20a21'] = setdocumentuploadpanel20a21Props,
        codeStates['signature'] = signature60439,
        codeStates['setsignature'] = setsignature60439,
        codeStates['signature60439'] = signature60439Props,
        codeStates['setsignature60439'] = setsignature60439Props,
        codeStates['documentviewer'] = documentviewer49b8c,
        codeStates['setdocumentviewer'] = setdocumentviewer49b8c,
        codeStates['documentviewer49b8c'] = documentviewer49b8cProps,
        codeStates['setdocumentviewer49b8c'] = setdocumentviewer49b8cProps,
        codeStates['combobox'] = combobox1ed85,
        codeStates['setcombobox'] = setcombobox1ed85,
        codeStates['combobox1ed85'] = combobox1ed85Props,
        codeStates['setcombobox1ed85'] = setcombobox1ed85Props,
        codeStates['dropdown'] = dropdownde347,
        codeStates['setdropdown'] = setdropdownde347,
        codeStates['dropdownde347'] = dropdownde347Props,
        codeStates['setdropdownde347'] = setdropdownde347Props,
        codeStates['avatar'] = avatar24652,
        codeStates['setavatar'] = setavatar24652,
        codeStates['avatar24652'] = avatar24652Props,
        codeStates['setavatar24652'] = setavatar24652Props,
        codeStates['label'] = label90e35,
        codeStates['setlabel'] = setlabel90e35,
        codeStates['label90e35'] = label90e35Props,
        codeStates['setlabel90e35'] = setlabel90e35Props,
        codeStates['qrcode'] = qrcodebeb59,
        codeStates['setqrcode'] = setqrcodebeb59,
        codeStates['qrcodebeb59'] = qrcodebeb59Props,
        codeStates['setqrcodebeb59'] = setqrcodebeb59Props,
        codeStates['button'] = button889d5,
        codeStates['setbutton'] = setbutton889d5,
        codeStates['button889d5'] = button889d5Props,
        codeStates['setbutton889d5'] = setbutton889d5Props,
        codeStates['card'] = cardc1dc3,
        codeStates['setcard'] = setcardc1dc3,
        codeStates['cardc1dc3'] = cardc1dc3Props,
        codeStates['setcardc1dc3'] = setcardc1dc3Props,
        codeStates['checkbox'] = checkbox73039,
        codeStates['setcheckbox'] = setcheckbox73039,
        codeStates['checkbox73039'] = checkbox73039Props,
        codeStates['setcheckbox73039'] = setcheckbox73039Props,
        codeStates['mobilenumberinput'] = mobilenumberinputf5e7d,
        codeStates['setmobilenumberinput'] = setmobilenumberinputf5e7d,
        codeStates['mobilenumberinputf5e7d'] = mobilenumberinputf5e7dProps,
        codeStates['setmobilenumberinputf5e7d'] = setmobilenumberinputf5e7dProps,
        codeStates['slider'] = slider4251f,
        codeStates['setslider'] = setslider4251f,
        codeStates['slider4251f'] = slider4251fProps,
        codeStates['setslider4251f'] = setslider4251fProps,
        codeStates['dhgdhf'] = dhgdhf060b7,
        codeStates['setdhgdhf'] = setdhgdhf060b7,
        codeStates['dhgdhf060b7'] = dhgdhf060b7Props,
        codeStates['setdhgdhf060b7'] = setdhgdhf060b7Props,
        codeStates['mytable'] = mytablea3a10,
        codeStates['setmytable'] = setmytablea3a10,
        codeStates['mytablea3a10'] = mytablea3a10Props,
        codeStates['setmytablea3a10'] = setmytablea3a10Props,
      customCode = codeExecution(allCode,codeStates);
      return customCode;
    }

  }


  const groupa01dfRef = useRef<any>(null);
  const handleClearSearch = () => {
    groupa01dfRef.current?.setSearchParams();
    groupa01dfRef.current?.handleSearch({});
  };

  useEffect(() => {
    securityCheckPromiseRef.current = securityCheck()
  }, [token])

  useEffect(() => {
    if (!handleOnloadCalledRef.current) {
      handleOnloadCalledRef.current = true;
      (async () => {
        await securityCheckPromiseRef.current
        handleOnload()
      })()
    }
    if (prevRefreshRef.current) {
      if (
        !Array.isArray(groupa01df) &&
        Object.keys(groupa01df)?.length > 0
      ) {
        setgroupa01df({})
        setgroupa01dfProps((pre: any) => ({ ...pre, scanQueue: [], scanIndex: 0 }))
      }
    } else prevRefreshRef.current = true
  }, [groupa01dfProps?.refresh])


  useEffect(() => {
    subscreenCheck()
  }, [])


  const renderBUttons=()=>{
    return (
      <></>
    )
  }
  return (
    <div 
      style={{          
        gridColumn: '2 / 24',
        gridRow: '161 / 377',
      
        //rowGap: '0px',
        display: 'grid',
        gridTemplateColumns: 'repeat(24, 1fr)',
        gridTemplateRows: 'repeat(auto-fill, minmax(4px, 1fr))',
        height: '100%',
        overflow: 'auto',
        gridAutoRows: '4px',
        columnGap: '0px',
        backgroundColor:'',
        backgroundImage:"url('')",
        backgroundPosition: '',
        backgroundSize: '',
        backgroundRepeat: '',
        backgroundAttachment: '',
        backgroundClip: '',
        backgroundBlendMode: ''
      }}
      className={`flex flex-col overflow-auto rounded-md  ${isDark ? 'text-white' : 'text-black'}`}
       onClick={(e:any)=>{e.stopPropagation()
        handleOnClick({}, 0);
          setavatar_barchart_button_v1((pre:any)=>({...pre,_selectedGroup_:"group"}))
        }}
    >
        {allowedControls.includes("barchart") ?<BarChartsbarchart /* b31d4 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("datepicker") ?<DatePickerdatepicker   /* b0c36 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("textinput") ?<TextInputtextinput   /* 6c757 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("documentuploadpanel") ?<DocumentUploadPaneldocumentuploadpanel   /* 20a21 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("signature") ?<Signaturesignature   /* 60439 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("documentviewer") ?<Textdocumentviewer   /* 49b8c */ isDynamic={false } index={idx} item={item} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("combobox") ?<ComboBoxcombobox /* 1ed85 */ lockedData={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("dropdown") ?<Dropdowndropdown   /* de347 */ checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} lockedData ={lockedData} setLockedData={setLockedData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}/>: <div></div>}
        {allowedControls.includes("avatar")?<Avataravatar /* 24652 */ encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("label")?<Labellabel   /* 90e35 */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("qrcode") ?<QrCodeqrcode   /* beb59 */checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {        ((ruleData?.length>0 && "button" in ButtonGoRuleData)?ButtonGoRuleData["button"]:true) && 
          allowedControls.includes("button")  ?            <Buttonbutton tableData={tableData} setTableData={setTableData} lockedData={lockedData} setLockedData={setLockedData} primaryTableData={primaryTableData} setPrimaryTableData={setPrimaryTableData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} controlData={controlData} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing}/>: <div></div>} 
        {allowedControls.includes("card") ?<Cardcard  /* c1dc3 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData}  />: <div></div>}
        {allowedControls.includes("checkbox") ?<Checkboxcheckbox   /* 73039 */ lockedData={lockedData} setLockedData={setLockedData}checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
        {allowedControls.includes("mobilenumberinput") ?<MobileNumberInputmobilenumberinput   /* f5e7d */ lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
          {allowedControls.includes("slider") ?<Sliderslider   /* 4251f */  lockedData={lockedData} setLockedData={setLockedData} checkToAdd={checkToAdd} setCheckToAdd={setCheckToAdd} refetch={refetch} setRefetch={setRefetch} encryptionFlagCompData={encryptionFlagCompData} setIsProcessing={setIsProcessing} controlData={controlData} />: <div></div>}
    </div>
 )
}

export default Groupgroup
