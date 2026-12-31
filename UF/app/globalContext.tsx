


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  groupb437a: any 
  setgroupb437a: React.Dispatch<React.SetStateAction<any>>
  groupb437aProps: any 
  setgroupb437aProps: React.Dispatch<React.SetStateAction<any>>
  mytable51905: any 
  setmytable51905: React.Dispatch<React.SetStateAction<any>>
  mytable51905Props: any 
  setmytable51905Props: React.Dispatch<React.SetStateAction<any>>
  cujstomgroup76a73: any 
  setcujstomgroup76a73: React.Dispatch<React.SetStateAction<any>>
  cujstomgroup76a73Props: any 
  setcujstomgroup76a73Props: React.Dispatch<React.SetStateAction<any>>
  hierarchytable3b67e: any 
  sethierarchytable3b67e: React.Dispatch<React.SetStateAction<any>>
  hierarchytable3b67eProps: any 
  sethierarchytable3b67eProps: React.Dispatch<React.SetStateAction<any>>
  table80218: any 
  settable80218: React.Dispatch<React.SetStateAction<any>>
  table80218Props: any 
  settable80218Props: React.Dispatch<React.SetStateAction<any>>
  groupa01df: any 
  setgroupa01df: React.Dispatch<React.SetStateAction<any>>
  groupa01dfProps: any 
  setgroupa01dfProps: React.Dispatch<React.SetStateAction<any>>
  dhgdhf060b7: any 
  setdhgdhf060b7: React.Dispatch<React.SetStateAction<any>>
  dhgdhf060b7Props: any 
  setdhgdhf060b7Props: React.Dispatch<React.SetStateAction<any>>
  mytablea3a10: any 
  setmytablea3a10: React.Dispatch<React.SetStateAction<any>>
  mytablea3a10Props: any 
  setmytablea3a10Props: React.Dispatch<React.SetStateAction<any>>
  group28cce: any 
  setgroup28cce: React.Dispatch<React.SetStateAction<any>>
  group28cceProps: any 
  setgroup28cceProps: React.Dispatch<React.SetStateAction<any>>
  advancesearchf7214: any,
  setadvancesearchf7214:React.Dispatch<React.SetStateAction<any>>
  advancesearchf7214Props: any 
  setadvancesearchf7214Props: React.Dispatch<React.SetStateAction<any>>
  textinputa4496: any,
  settextinputa4496:React.Dispatch<React.SetStateAction<any>>
  textinputa4496Props: any 
  settextinputa4496Props: React.Dispatch<React.SetStateAction<any>>
  button382c0: any,
  setbutton382c0:React.Dispatch<React.SetStateAction<any>>
  button382c0Props: any 
  setbutton382c0Props: React.Dispatch<React.SetStateAction<any>>
  namea6f0e: any,
  setnamea6f0e:React.Dispatch<React.SetStateAction<any>>
  namea6f0eProps: any 
  setnamea6f0eProps: React.Dispatch<React.SetStateAction<any>>
  code43d92: any,
  setcode43d92:React.Dispatch<React.SetStateAction<any>>
  code43d92Props: any 
  setcode43d92Props: React.Dispatch<React.SetStateAction<any>>
  date6e124: any,
  setdate6e124:React.Dispatch<React.SetStateAction<any>>
  date6e124Props: any 
  setdate6e124Props: React.Dispatch<React.SetStateAction<any>>
  customwidget42e8e: any,
  setcustomwidget42e8e:React.Dispatch<React.SetStateAction<any>>
  customwidget42e8eProps: any 
  setcustomwidget42e8eProps: React.Dispatch<React.SetStateAction<any>>
  custombuttonebe16: any,
  setcustombuttonebe16:React.Dispatch<React.SetStateAction<any>>
  custombuttonebe16Props: any 
  setcustombuttonebe16Props: React.Dispatch<React.SetStateAction<any>>
  customradiobutton97209: any,
  setcustomradiobutton97209:React.Dispatch<React.SetStateAction<any>>
  customradiobutton97209Props: any 
  setcustomradiobutton97209Props: React.Dispatch<React.SetStateAction<any>>
  parent_company493fa: any,
  setparent_company493fa:React.Dispatch<React.SetStateAction<any>>
  parent_company493faProps: any 
  setparent_company493faProps: React.Dispatch<React.SetStateAction<any>>
  companya4c59: any,
  setcompanya4c59:React.Dispatch<React.SetStateAction<any>>
  companya4c59Props: any 
  setcompanya4c59Props: React.Dispatch<React.SetStateAction<any>>
  parent_company_process_flag5d866: any,
  setparent_company_process_flag5d866:React.Dispatch<React.SetStateAction<any>>
  parent_company_process_flag5d866Props: any 
  setparent_company_process_flag5d866Props: React.Dispatch<React.SetStateAction<any>>
  company_process_flag128f2: any,
  setcompany_process_flag128f2:React.Dispatch<React.SetStateAction<any>>
  company_process_flag128f2Props: any 
  setcompany_process_flag128f2Props: React.Dispatch<React.SetStateAction<any>>
  namea80ec: any,
  setnamea80ec:React.Dispatch<React.SetStateAction<any>>
  namea80ecProps: any 
  setnamea80ecProps: React.Dispatch<React.SetStateAction<any>>
  code1af1c: any,
  setcode1af1c:React.Dispatch<React.SetStateAction<any>>
  code1af1cProps: any 
  setcode1af1cProps: React.Dispatch<React.SetStateAction<any>>
  trs_created_dateed693: any,
  settrs_created_dateed693:React.Dispatch<React.SetStateAction<any>>
  trs_created_dateed693Props: any 
  settrs_created_dateed693Props: React.Dispatch<React.SetStateAction<any>>
  button308d9: any,
  setbutton308d9:React.Dispatch<React.SetStateAction<any>>
  button308d9Props: any 
  setbutton308d9Props: React.Dispatch<React.SetStateAction<any>>
  barchartb31d4: any,
  setbarchartb31d4:React.Dispatch<React.SetStateAction<any>>
  barchartb31d4Props: any 
  setbarchartb31d4Props: React.Dispatch<React.SetStateAction<any>>
  datepickerb0c36: any,
  setdatepickerb0c36:React.Dispatch<React.SetStateAction<any>>
  datepickerb0c36Props: any 
  setdatepickerb0c36Props: React.Dispatch<React.SetStateAction<any>>
  textinput6c757: any,
  settextinput6c757:React.Dispatch<React.SetStateAction<any>>
  textinput6c757Props: any 
  settextinput6c757Props: React.Dispatch<React.SetStateAction<any>>
  documentuploadpanel20a21: any,
  setdocumentuploadpanel20a21:React.Dispatch<React.SetStateAction<any>>
  documentuploadpanel20a21Props: any 
  setdocumentuploadpanel20a21Props: React.Dispatch<React.SetStateAction<any>>
  signature60439: any,
  setsignature60439:React.Dispatch<React.SetStateAction<any>>
  signature60439Props: any 
  setsignature60439Props: React.Dispatch<React.SetStateAction<any>>
  documentviewer49b8c: any,
  setdocumentviewer49b8c:React.Dispatch<React.SetStateAction<any>>
  documentviewer49b8cProps: any 
  setdocumentviewer49b8cProps: React.Dispatch<React.SetStateAction<any>>
  combobox1ed85: any,
  setcombobox1ed85:React.Dispatch<React.SetStateAction<any>>
  combobox1ed85Props: any 
  setcombobox1ed85Props: React.Dispatch<React.SetStateAction<any>>
  dropdownde347: any,
  setdropdownde347:React.Dispatch<React.SetStateAction<any>>
  dropdownde347Props: any 
  setdropdownde347Props: React.Dispatch<React.SetStateAction<any>>
  avatar24652: any,
  setavatar24652:React.Dispatch<React.SetStateAction<any>>
  avatar24652Props: any 
  setavatar24652Props: React.Dispatch<React.SetStateAction<any>>
  label90e35: any,
  setlabel90e35:React.Dispatch<React.SetStateAction<any>>
  label90e35Props: any 
  setlabel90e35Props: React.Dispatch<React.SetStateAction<any>>
  qrcodebeb59: any,
  setqrcodebeb59:React.Dispatch<React.SetStateAction<any>>
  qrcodebeb59Props: any 
  setqrcodebeb59Props: React.Dispatch<React.SetStateAction<any>>
  button889d5: any,
  setbutton889d5:React.Dispatch<React.SetStateAction<any>>
  button889d5Props: any 
  setbutton889d5Props: React.Dispatch<React.SetStateAction<any>>
  cardc1dc3: any,
  setcardc1dc3:React.Dispatch<React.SetStateAction<any>>
  cardc1dc3Props: any 
  setcardc1dc3Props: React.Dispatch<React.SetStateAction<any>>
  checkbox73039: any,
  setcheckbox73039:React.Dispatch<React.SetStateAction<any>>
  checkbox73039Props: any 
  setcheckbox73039Props: React.Dispatch<React.SetStateAction<any>>
  mobilenumberinputf5e7d: any,
  setmobilenumberinputf5e7d:React.Dispatch<React.SetStateAction<any>>
  mobilenumberinputf5e7dProps: any 
  setmobilenumberinputf5e7dProps: React.Dispatch<React.SetStateAction<any>>
  slider4251f: any,
  setslider4251f:React.Dispatch<React.SetStateAction<any>>
  slider4251fProps: any 
  setslider4251fProps: React.Dispatch<React.SetStateAction<any>>
  name639ff: any,
  setname639ff:React.Dispatch<React.SetStateAction<any>>
  name639ffProps: any 
  setname639ffProps: React.Dispatch<React.SetStateAction<any>>
  code53e47: any,
  setcode53e47:React.Dispatch<React.SetStateAction<any>>
  code53e47Props: any 
  setcode53e47Props: React.Dispatch<React.SetStateAction<any>>
  trs_created_datef2e86: any,
  settrs_created_datef2e86:React.Dispatch<React.SetStateAction<any>>
  trs_created_datef2e86Props: any 
  settrs_created_datef2e86Props: React.Dispatch<React.SetStateAction<any>>
  customwidget710a5: any,
  setcustomwidget710a5:React.Dispatch<React.SetStateAction<any>>
  customwidget710a5Props: any 
  setcustomwidget710a5Props: React.Dispatch<React.SetStateAction<any>>
  textinput59e03: any,
  settextinput59e03:React.Dispatch<React.SetStateAction<any>>
  textinput59e03Props: any 
  settextinput59e03Props: React.Dispatch<React.SetStateAction<any>>
  button7f40a: any,
  setbutton7f40a:React.Dispatch<React.SetStateAction<any>>
  button7f40aProps: any 
  setbutton7f40aProps: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  advancesearch_v1: any 
  setadvancesearch_v1: React.Dispatch<React.SetStateAction<any>>
  advancesearch_v1Props: any 
  setadvancesearch_v1Props: React.Dispatch<React.SetStateAction<any>>
  avatar_barchart_button_v1: any 
  setavatar_barchart_button_v1: React.Dispatch<React.SetStateAction<any>>
  avatar_barchart_button_v1Props: any 
  setavatar_barchart_button_v1Props: React.Dispatch<React.SetStateAction<any>>
  customwidget_v1: any 
  setcustomwidget_v1: React.Dispatch<React.SetStateAction<any>>
  customwidget_v1Props: any 
  setcustomwidget_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_mytable_dfd_v1Props: any 
  setdfd_mytable_dfd_v1Props: React.Dispatch<React.SetStateAction<any>>
  dfd_hierarchytable_dfd_v1Props: any 
  setdfd_hierarchytable_dfd_v1Props: React.Dispatch<React.SetStateAction<any>>

  refetch: any,
  setRefetch: React.Dispatch<React.SetStateAction<any>>
  searchParam: string,
  setSearchParam: React.Dispatch<React.SetStateAction<string>>
  disableParam: Record<string, boolean>,
  setDisableParam: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  globalState: Record<string, any>,
  setGlobalState: React.Dispatch<React.SetStateAction<Record<string, any>>>
  // for all textInput validation
  validate: Record<string, any>,
  setValidate: React.Dispatch<React.SetStateAction<Record<string, any>>>

  //its used for validate once again on button click
  validateRefetch: { value: boolean; init: number },
  setValidateRefetch: React.Dispatch<React.SetStateAction<{ value: boolean; init: number }>>
  accessProfile:any,
  setAccessProfile: React.Dispatch<React.SetStateAction<any>>
  memoryVariables: Record<string, string>
  setMemoryVariables: React.Dispatch<React.SetStateAction<Record<string, string>>>
  property: Record<string, any>
  setProperty: React.Dispatch<React.SetStateAction<Record<string, any>>>
  refresh: Record<string, boolean>,
  setRefresh: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  lockedData: Record<string, any>,
  setLockedData: React.Dispatch<React.SetStateAction<Record<string, any>>>
  tableData: Record<string, any>,
  setTableData: React.Dispatch<React.SetStateAction<Record<string, any>>>    
  paginationDetails: Record<string, any>,
  setpaginationDetails: React.Dispatch<React.SetStateAction<Record<string, any>>>
  eventEmitterData: any,
  setEventEmitterData: React.Dispatch<React.SetStateAction<any>>
  userDetails: Record<string, any>,
  setUserDetails: React.Dispatch<React.SetStateAction<Record<string, any>>>
  encAppFalg: Record<string, any>,
  setEncAppFalg: React.Dispatch<React.SetStateAction<Record<string, any>>>
}

export const TotalContext = React.createContext<TotalContextProps | {}>({})

const GlobalContext = ({children} : {children: React.ReactNode}) => {
    const [currentToken, setCurrentToken ] = React.useState<any>({})
    const [matchedAccessProfileData, setMatchedAccessProfileData] = React.useState<any>({})
    const pathname = usePathname()
      //////////
        const [groupb437a, setgroupb437a ] = React.useState<any>({}) 
    const [groupb437aProps, setgroupb437aProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "name",
            "textinput",
            "button",
      ]
      }) 
    
    const [mytable51905, setmytable51905 ] = React.useState<any>([]) 
    const [mytable51905Props, setmytable51905Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [cujstomgroup76a73, setcujstomgroup76a73 ] = React.useState<any>({}) 
    const [cujstomgroup76a73Props, setcujstomgroup76a73Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customwidget",
            "custombutton",
            "customradiobutton",
      ]
      }) 
    
    const [hierarchytable3b67e, sethierarchytable3b67e ] = React.useState<any>([]) 
    const [hierarchytable3b67eProps, sethierarchytable3b67eProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
    
    const [table80218, settable80218 ] = React.useState<any>([]) 
    const [table80218Props, settable80218Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [groupa01df, setgroupa01df ] = React.useState<any>({}) 
    const [groupa01dfProps, setgroupa01dfProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "name",
            "datepicker",
            "textinput",
            "documentuploadpanel",
            "signature",
            "code",
            "combobox",
            "combobox",
            "dropdown",
            "dropdown",
            "avatar",
            "label",
            "qrcode",
            "button",
            "parentcode",
            "checkbox",
            "mobilenumberinput",
            "slider",
      ]
      }) 
        const [dhgdhf060b7, setdhgdhf060b7 ] = React.useState<any>({}) 
    const [dhgdhf060b7Props, setdhgdhf060b7Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    const [mytablea3a10, setmytablea3a10 ] = React.useState<any>([]) 
    const [mytablea3a10Props, setmytablea3a10Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      refresh:false,
      filterInitalLoad: false,
      }) 
        const [group28cce, setgroup28cce ] = React.useState<any>({}) 
    const [group28cceProps, setgroup28cceProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customwidget",
            "textinput",
            "button",
      ]
      }) 
   const [advancesearchf7214,setadvancesearchf7214] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [advancesearchf7214Props,setadvancesearchf7214Props] = React.useState<any>({}) 
   const [textinputa4496,settextinputa4496] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textinputa4496Props,settextinputa4496Props] = React.useState<any>({}) 
   const [button382c0,setbutton382c0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [button382c0Props,setbutton382c0Props] = React.useState<any>({}) 
   const [namea6f0e,setnamea6f0e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [namea6f0eProps,setnamea6f0eProps] = React.useState<any>({}) 
   const [code43d92,setcode43d92] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [code43d92Props,setcode43d92Props] = React.useState<any>({}) 
   const [date6e124,setdate6e124] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [date6e124Props,setdate6e124Props] = React.useState<any>({}) 
   const [customwidget42e8e,setcustomwidget42e8e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidget42e8eProps,setcustomwidget42e8eProps] = React.useState<any>({}) 
   const [custombuttonebe16,setcustombuttonebe16] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [custombuttonebe16Props,setcustombuttonebe16Props] = React.useState<any>({}) 
   const [customradiobutton97209,setcustomradiobutton97209] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customradiobutton97209Props,setcustomradiobutton97209Props] = React.useState<any>({}) 
   const [parent_company493fa,setparent_company493fa] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [parent_company493faProps,setparent_company493faProps] = React.useState<any>({}) 
   const [companya4c59,setcompanya4c59] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [companya4c59Props,setcompanya4c59Props] = React.useState<any>({}) 
   const [parent_company_process_flag5d866,setparent_company_process_flag5d866] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [parent_company_process_flag5d866Props,setparent_company_process_flag5d866Props] = React.useState<any>({}) 
   const [company_process_flag128f2,setcompany_process_flag128f2] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [company_process_flag128f2Props,setcompany_process_flag128f2Props] = React.useState<any>({}) 
   const [namea80ec,setnamea80ec] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [namea80ecProps,setnamea80ecProps] = React.useState<any>({}) 
   const [code1af1c,setcode1af1c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [code1af1cProps,setcode1af1cProps] = React.useState<any>({}) 
   const [trs_created_dateed693,settrs_created_dateed693] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_dateed693Props,settrs_created_dateed693Props] = React.useState<any>({}) 
   const [button308d9,setbutton308d9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [button308d9Props,setbutton308d9Props] = React.useState<any>({}) 
   const [barchartb31d4,setbarchartb31d4] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [barchartb31d4Props,setbarchartb31d4Props] = React.useState<any>({}) 
   const [datepickerb0c36,setdatepickerb0c36] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [datepickerb0c36Props,setdatepickerb0c36Props] = React.useState<any>({}) 
   const [textinput6c757,settextinput6c757] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textinput6c757Props,settextinput6c757Props] = React.useState<any>({}) 
   const [documentuploadpanel20a21,setdocumentuploadpanel20a21] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentuploadpanel20a21Props,setdocumentuploadpanel20a21Props] = React.useState<any>({}) 
   const [signature60439,setsignature60439] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [signature60439Props,setsignature60439Props] = React.useState<any>({}) 
   const [documentviewer49b8c,setdocumentviewer49b8c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentviewer49b8cProps,setdocumentviewer49b8cProps] = React.useState<any>({}) 
   const [combobox1ed85,setcombobox1ed85] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [combobox1ed85Props,setcombobox1ed85Props] = React.useState<any>({}) 
   const [dropdownde347,setdropdownde347] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dropdownde347Props,setdropdownde347Props] = React.useState<any>({}) 
   const [avatar24652,setavatar24652] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [avatar24652Props,setavatar24652Props] = React.useState<any>({}) 
   const [label90e35,setlabel90e35] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [label90e35Props,setlabel90e35Props] = React.useState<any>({}) 
   const [qrcodebeb59,setqrcodebeb59] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [qrcodebeb59Props,setqrcodebeb59Props] = React.useState<any>({}) 
   const [button889d5,setbutton889d5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [button889d5Props,setbutton889d5Props] = React.useState<any>({}) 
   const [cardc1dc3,setcardc1dc3] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [cardc1dc3Props,setcardc1dc3Props] = React.useState<any>({}) 
   const [checkbox73039,setcheckbox73039] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [checkbox73039Props,setcheckbox73039Props] = React.useState<any>({}) 
   const [mobilenumberinputf5e7d,setmobilenumberinputf5e7d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [mobilenumberinputf5e7dProps,setmobilenumberinputf5e7dProps] = React.useState<any>({}) 
   const [slider4251f,setslider4251f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [slider4251fProps,setslider4251fProps] = React.useState<any>({}) 
   const [name639ff,setname639ff] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [name639ffProps,setname639ffProps] = React.useState<any>({}) 
   const [code53e47,setcode53e47] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [code53e47Props,setcode53e47Props] = React.useState<any>({}) 
   const [trs_created_datef2e86,settrs_created_datef2e86] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [trs_created_datef2e86Props,settrs_created_datef2e86Props] = React.useState<any>({}) 
   const [customwidget710a5,setcustomwidget710a5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [customwidget710a5Props,setcustomwidget710a5Props] = React.useState<any>({}) 
   const [textinput59e03,settextinput59e03] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textinput59e03Props,settextinput59e03Props] = React.useState<any>({}) 
   const [button7f40a,setbutton7f40a] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [button7f40aProps,setbutton7f40aProps] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       advancesearchadvancesearchf7214:false,
       textinputtextinputa4496:false,
       buttonbutton382c0:false,
       columnnamea6f0e:false,
       columncode43d92:false,
       columndate6e124:false,
       customwidgetcustomwidget42e8e:false,
       buttoncustombuttonebe16:false,
       radiobuttoncustomradiobutton97209:false,
       columnparent_company493fa:false,
       columncompanya4c59:false,
       columnparent_company_process_flag5d866:false,
       columncompany_process_flag128f2:false,
       columnnamea80ec:false,
       columncode1af1c:false,
       columntrs_created_dateed693:false,
       buttonbutton308d9:false,
       barchartbarchartb31d4:false,
       datepickerdatepickerb0c36:false,
       textinputtextinput6c757:false,
       documentuploadpaneldocumentuploadpanel20a21:false,
       signaturesignature60439:false,
       textdocumentviewer49b8c:false,
       comboboxcombobox1ed85:false,
       dropdowndropdownde347:false,
       avataravatar24652:false,
       labellabel90e35:false,
       qrcodeqrcodebeb59:false,
       buttonbutton889d5:false,
       cardcardc1dc3:false,
       checkboxcheckbox73039:false,
       mobilenumberinputmobilenumberinputf5e7d:false,
       sliderslider4251f:false,
       columnname639ff:false,
       columncode53e47:false,
       columntrs_created_datef2e86:false,
       customwidgetcustomwidget710a5:false,
       textinputtextinput59e03:false,
       buttonbutton7f40a:false,
       groupgroupb437a:false,
       tablemytable51905:false,
       groupcujstomgroup76a73:false,
       tablehierarchytable3b67e:false,
       tabletable80218:false,
       groupgroupa01df:false,
       groupdhgdhf060b7:false,
       tablemytablea3a10:false,
       groupgroup28cce:false,
      })

  ////// screen states 
  const [advancesearch_v1,setadvancesearch_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [advancesearch_v1Props,setadvancesearch_v1Props] = React.useState<any>({})
  const [avatar_barchart_button_v1,setavatar_barchart_button_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [avatar_barchart_button_v1Props,setavatar_barchart_button_v1Props] = React.useState<any>({})
  const [customwidget_v1,setcustomwidget_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [customwidget_v1Props,setcustomwidget_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_mytable_dfd_v1Props,setdfd_mytable_dfd_v1Props] = React.useState<any>([])
  const [dfd_hierarchytable_dfd_v1Props,setdfd_hierarchytable_dfd_v1Props] = React.useState<any>([])
    const [searchParam , setSearchParam] = React.useState<string>("")
    const [disableParam , setDisableParam] = React.useState<Record<string, boolean>>({})
    const [globalState , setGlobalState] = React.useState<Record<string, any>>({})
    const [refetch, setRefetch] = React.useState<any>(false)
    const [validate, setValidate] = React.useState<Record<string, any>>({});
    const [validateRefetch, setValidateRefetch] = React.useState<{ value: boolean; init: number }>({
      value:false,
      init:0
    })
    const [accessProfile, setAccessProfile] = React.useState<any>([])
    const [property, setProperty] = React.useState<any>({})
    const [memoryVariables, setMemoryVariables] = React.useState<any>({})
    const [lockedData, setLockedData] = React.useState<any>({})
    const [tableData, setTableData] = React.useState<any>({})      
    const [paginationDetails, setpaginationDetails] = React.useState<any>({})

    const [eventEmitterData,setEventEmitterData] = React.useState<any>([])
    const [userDetails , setUserDetails] = React.useState<any>({})
    const [encAppFalg , setEncAppFalg] = React.useState<any>({})
    const theme = getCookie('cfg_theme')


  const emptifyStateValues=()=>{ // for refresh disable key values exapmle app RTGS
    setValidateRefetch({
      value:false,
      init:0
    })
    setValidate({})
    setadvancesearchf7214(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextinputa4496(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbutton382c0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnamea6f0e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcode43d92(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdate6e124(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidget42e8e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustombuttonebe16(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomradiobutton97209(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setparent_company493fa(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcompanya4c59(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setparent_company_process_flag5d866(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcompany_process_flag128f2(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnamea80ec(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcode1af1c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_dateed693(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbutton308d9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbarchartb31d4(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdatepickerb0c36(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextinput6c757(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentuploadpanel20a21(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsignature60439(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentviewer49b8c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcombobox1ed85(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdropdownde347(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setavatar24652(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setlabel90e35(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setqrcodebeb59(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbutton889d5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcardc1dc3(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcheckbox73039(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmobilenumberinputf5e7d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setslider4251f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setname639ff(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcode53e47(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settrs_created_datef2e86(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcustomwidget710a5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextinput59e03(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbutton7f40a(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        setgroupb437a({}) 
    setgroupb437aProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "name",
            "textinput",
            "button",
      ]
      }) 
    
    setmytable51905([]) 
    setmytable51905Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setcujstomgroup76a73({}) 
    setcujstomgroup76a73Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customwidget",
            "custombutton",
            "customradiobutton",
      ]
      }) 
    
    sethierarchytable3b67e([]) 
    sethierarchytable3b67eProps({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
    
    settable80218([]) 
    settable80218Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setgroupa01df({}) 
    setgroupa01dfProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "name",
            "datepicker",
            "textinput",
            "documentuploadpanel",
            "signature",
            "code",
            "combobox",
            "combobox",
            "dropdown",
            "dropdown",
            "avatar",
            "label",
            "qrcode",
            "button",
            "parentcode",
            "checkbox",
            "mobilenumberinput",
            "slider",
      ]
      }) 
        setdhgdhf060b7({}) 
    setdhgdhf060b7Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
      ]
      }) 
    
    setmytablea3a10([]) 
    setmytablea3a10Props({
      validation:false,
      required:false,
      refetch:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      primaryColunm: '',
      refresh:false,
      filterInitalLoad: false,
      }) 
        setgroup28cce({}) 
    setgroup28cceProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "customwidget",
            "textinput",
            "button",
      ]
      }) 
  }
  useEffect(() => {
    if (pathname?.includes('select-context')) {
      emptifyStateValues()
    }
  }, [pathname])
    
  return (
    <TotalContext.Provider 
      value={
      {
      //
        currentToken,
        setCurrentToken,
        matchedAccessProfileData,
        setMatchedAccessProfileData,
        groupb437a, 
        setgroupb437a,
        groupb437aProps, 
        setgroupb437aProps,
        mytable51905, 
        setmytable51905,
        mytable51905Props, 
        setmytable51905Props,
        cujstomgroup76a73, 
        setcujstomgroup76a73,
        cujstomgroup76a73Props, 
        setcujstomgroup76a73Props,
        hierarchytable3b67e, 
        sethierarchytable3b67e,
        hierarchytable3b67eProps, 
        sethierarchytable3b67eProps,
        table80218, 
        settable80218,
        table80218Props, 
        settable80218Props,
        groupa01df, 
        setgroupa01df,
        groupa01dfProps, 
        setgroupa01dfProps,
        dhgdhf060b7, 
        setdhgdhf060b7,
        dhgdhf060b7Props, 
        setdhgdhf060b7Props,
        mytablea3a10, 
        setmytablea3a10,
        mytablea3a10Props, 
        setmytablea3a10Props,
        group28cce, 
        setgroup28cce,
        group28cceProps, 
        setgroup28cceProps,
        advancesearchf7214,
        setadvancesearchf7214, 
        advancesearchf7214Props,
        setadvancesearchf7214Props,
        textinputa4496,
        settextinputa4496, 
        textinputa4496Props,
        settextinputa4496Props,
        button382c0,
        setbutton382c0, 
        button382c0Props,
        setbutton382c0Props,
        namea6f0e,
        setnamea6f0e, 
        namea6f0eProps,
        setnamea6f0eProps,
        code43d92,
        setcode43d92, 
        code43d92Props,
        setcode43d92Props,
        date6e124,
        setdate6e124, 
        date6e124Props,
        setdate6e124Props,
        customwidget42e8e,
        setcustomwidget42e8e, 
        customwidget42e8eProps,
        setcustomwidget42e8eProps,
        custombuttonebe16,
        setcustombuttonebe16, 
        custombuttonebe16Props,
        setcustombuttonebe16Props,
        customradiobutton97209,
        setcustomradiobutton97209, 
        customradiobutton97209Props,
        setcustomradiobutton97209Props,
        parent_company493fa,
        setparent_company493fa, 
        parent_company493faProps,
        setparent_company493faProps,
        companya4c59,
        setcompanya4c59, 
        companya4c59Props,
        setcompanya4c59Props,
        parent_company_process_flag5d866,
        setparent_company_process_flag5d866, 
        parent_company_process_flag5d866Props,
        setparent_company_process_flag5d866Props,
        company_process_flag128f2,
        setcompany_process_flag128f2, 
        company_process_flag128f2Props,
        setcompany_process_flag128f2Props,
        namea80ec,
        setnamea80ec, 
        namea80ecProps,
        setnamea80ecProps,
        code1af1c,
        setcode1af1c, 
        code1af1cProps,
        setcode1af1cProps,
        trs_created_dateed693,
        settrs_created_dateed693, 
        trs_created_dateed693Props,
        settrs_created_dateed693Props,
        button308d9,
        setbutton308d9, 
        button308d9Props,
        setbutton308d9Props,
        barchartb31d4,
        setbarchartb31d4, 
        barchartb31d4Props,
        setbarchartb31d4Props,
        datepickerb0c36,
        setdatepickerb0c36, 
        datepickerb0c36Props,
        setdatepickerb0c36Props,
        textinput6c757,
        settextinput6c757, 
        textinput6c757Props,
        settextinput6c757Props,
        documentuploadpanel20a21,
        setdocumentuploadpanel20a21, 
        documentuploadpanel20a21Props,
        setdocumentuploadpanel20a21Props,
        signature60439,
        setsignature60439, 
        signature60439Props,
        setsignature60439Props,
        documentviewer49b8c,
        setdocumentviewer49b8c, 
        documentviewer49b8cProps,
        setdocumentviewer49b8cProps,
        combobox1ed85,
        setcombobox1ed85, 
        combobox1ed85Props,
        setcombobox1ed85Props,
        dropdownde347,
        setdropdownde347, 
        dropdownde347Props,
        setdropdownde347Props,
        avatar24652,
        setavatar24652, 
        avatar24652Props,
        setavatar24652Props,
        label90e35,
        setlabel90e35, 
        label90e35Props,
        setlabel90e35Props,
        qrcodebeb59,
        setqrcodebeb59, 
        qrcodebeb59Props,
        setqrcodebeb59Props,
        button889d5,
        setbutton889d5, 
        button889d5Props,
        setbutton889d5Props,
        cardc1dc3,
        setcardc1dc3, 
        cardc1dc3Props,
        setcardc1dc3Props,
        checkbox73039,
        setcheckbox73039, 
        checkbox73039Props,
        setcheckbox73039Props,
        mobilenumberinputf5e7d,
        setmobilenumberinputf5e7d, 
        mobilenumberinputf5e7dProps,
        setmobilenumberinputf5e7dProps,
        slider4251f,
        setslider4251f, 
        slider4251fProps,
        setslider4251fProps,
        name639ff,
        setname639ff, 
        name639ffProps,
        setname639ffProps,
        code53e47,
        setcode53e47, 
        code53e47Props,
        setcode53e47Props,
        trs_created_datef2e86,
        settrs_created_datef2e86, 
        trs_created_datef2e86Props,
        settrs_created_datef2e86Props,
        customwidget710a5,
        setcustomwidget710a5, 
        customwidget710a5Props,
        setcustomwidget710a5Props,
        textinput59e03,
        settextinput59e03, 
        textinput59e03Props,
        settextinput59e03Props,
        button7f40a,
        setbutton7f40a, 
        button7f40aProps,
        setbutton7f40aProps,
        ////// screen states 
          advancesearch_v1,
          setadvancesearch_v1,
          advancesearch_v1Props,
          setadvancesearch_v1Props,
          avatar_barchart_button_v1,
          setavatar_barchart_button_v1,
          avatar_barchart_button_v1Props,
          setavatar_barchart_button_v1Props,
          customwidget_v1,
          setcustomwidget_v1,
          customwidget_v1Props,
          setcustomwidget_v1Props,
        //////////

        ///////// dfd
        dfd_mytable_dfd_v1Props,
        setdfd_mytable_dfd_v1Props,
        dfd_hierarchytable_dfd_v1Props,
        setdfd_hierarchytable_dfd_v1Props,
        refetch,
        setRefetch,
        searchParam,
        setSearchParam,
        disableParam,
        setDisableParam,
        globalState,
        setGlobalState,
        validate,
        setValidate,
        validateRefetch,
        setValidateRefetch,
        accessProfile,
        setAccessProfile,
        property,
        setProperty,
        setRefresh,
        refresh,
        memoryVariables,
        setMemoryVariables,
        lockedData,
        setLockedData,
        tableData,
        setTableData,
        paginationDetails,
        setpaginationDetails,
        eventEmitterData,
        setEventEmitterData,
        userDetails,
        setUserDetails,
        encAppFalg,
        setEncAppFalg
        }}
      >
      {children}
    </TotalContext.Provider>
  )
}

export default GlobalContext