


"use client"
import React, { useEffect } from 'react';
import { getCookie } from './components/cookieMgment';
import { usePathname } from 'next/navigation'
export interface TotalContextProps {
  currentToken: any 
  setCurrentToken: React.Dispatch<React.SetStateAction<any>>
  matchedAccessProfileData: any;
  setMatchedAccessProfileData: React.Dispatch<React.SetStateAction<any>>
  group793ca: any 
  setgroup793ca: React.Dispatch<React.SetStateAction<any>>
  group793caProps: any 
  setgroup793caProps: React.Dispatch<React.SetStateAction<any>>
  table5c0fd: any 
  settable5c0fd: React.Dispatch<React.SetStateAction<any>>
  table5c0fdProps: any 
  settable5c0fdProps: React.Dispatch<React.SetStateAction<any>>
  secondgroupf9177: any 
  setsecondgroupf9177: React.Dispatch<React.SetStateAction<any>>
  secondgroupf9177Props: any 
  setsecondgroupf9177Props: React.Dispatch<React.SetStateAction<any>>
  groupe1869: any 
  setgroupe1869: React.Dispatch<React.SetStateAction<any>>
  groupe1869Props: any 
  setgroupe1869Props: React.Dispatch<React.SetStateAction<any>>
  secondgroup694a4: any 
  setsecondgroup694a4: React.Dispatch<React.SetStateAction<any>>
  secondgroup694a4Props: any 
  setsecondgroup694a4Props: React.Dispatch<React.SetStateAction<any>>
  group8c320: any 
  setgroup8c320: React.Dispatch<React.SetStateAction<any>>
  group8c320Props: any 
  setgroup8c320Props: React.Dispatch<React.SetStateAction<any>>
  newtimeline6db17: any,
  setnewtimeline6db17:React.Dispatch<React.SetStateAction<any>>
  newtimeline6db17Props: any 
  setnewtimeline6db17Props: React.Dispatch<React.SetStateAction<any>>
  nameedd7d: any,
  setnameedd7d:React.Dispatch<React.SetStateAction<any>>
  nameedd7dProps: any 
  setnameedd7dProps: React.Dispatch<React.SetStateAction<any>>
  saved0ff5: any,
  setsaved0ff5:React.Dispatch<React.SetStateAction<any>>
  saved0ff5Props: any 
  setsaved0ff5Props: React.Dispatch<React.SetStateAction<any>>
  name4a3e9: any,
  setname4a3e9:React.Dispatch<React.SetStateAction<any>>
  name4a3e9Props: any 
  setname4a3e9Props: React.Dispatch<React.SetStateAction<any>>
  code2e798: any,
  setcode2e798:React.Dispatch<React.SetStateAction<any>>
  code2e798Props: any 
  setcode2e798Props: React.Dispatch<React.SetStateAction<any>>
  dateb3b1f: any,
  setdateb3b1f:React.Dispatch<React.SetStateAction<any>>
  dateb3b1fProps: any 
  setdateb3b1fProps: React.Dispatch<React.SetStateAction<any>>
  timeline975b0: any,
  settimeline975b0:React.Dispatch<React.SetStateAction<any>>
  timeline975b0Props: any 
  settimeline975b0Props: React.Dispatch<React.SetStateAction<any>>
  mobilenumberinput6215c: any,
  setmobilenumberinput6215c:React.Dispatch<React.SetStateAction<any>>
  mobilenumberinput6215cProps: any 
  setmobilenumberinput6215cProps: React.Dispatch<React.SetStateAction<any>>
  buttone1893: any,
  setbuttone1893:React.Dispatch<React.SetStateAction<any>>
  buttone1893Props: any 
  setbuttone1893Props: React.Dispatch<React.SetStateAction<any>>
  textinput94d8e: any,
  settextinput94d8e:React.Dispatch<React.SetStateAction<any>>
  textinput94d8eProps: any 
  settextinput94d8eProps: React.Dispatch<React.SetStateAction<any>>
  textinput1ed6fb: any,
  settextinput1ed6fb:React.Dispatch<React.SetStateAction<any>>
  textinput1ed6fbProps: any 
  settextinput1ed6fbProps: React.Dispatch<React.SetStateAction<any>>
  documentviewtrackingd3f85: any,
  setdocumentviewtrackingd3f85:React.Dispatch<React.SetStateAction<any>>
  documentviewtrackingd3f85Props: any 
  setdocumentviewtrackingd3f85Props: React.Dispatch<React.SetStateAction<any>>
  button58631: any,
  setbutton58631:React.Dispatch<React.SetStateAction<any>>
  button58631Props: any 
  setbutton58631Props: React.Dispatch<React.SetStateAction<any>>

////// screen states 
  processingtimeline_v1: any 
  setprocessingtimeline_v1: React.Dispatch<React.SetStateAction<any>>
  processingtimeline_v1Props: any 
  setprocessingtimeline_v1Props: React.Dispatch<React.SetStateAction<any>>
  mobilenumberinput_v1: any 
  setmobilenumberinput_v1: React.Dispatch<React.SetStateAction<any>>
  mobilenumberinput_v1Props: any 
  setmobilenumberinput_v1Props: React.Dispatch<React.SetStateAction<any>>
  documentviewtracking_v1: any 
  setdocumentviewtracking_v1: React.Dispatch<React.SetStateAction<any>>
  documentviewtracking_v1Props: any 
  setdocumentviewtracking_v1Props: React.Dispatch<React.SetStateAction<any>>

///////// dfd
  dfd_mytable_dfd_v1Props: any 
  setdfd_mytable_dfd_v1Props: React.Dispatch<React.SetStateAction<any>>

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
        const [group793ca, setgroup793ca ] = React.useState<any>({}) 
    const [group793caProps, setgroup793caProps ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "id",
            "id",
            "name",
            "save",
      ]
      }) 
    
    const [table5c0fd, settable5c0fd ] = React.useState<any>([]) 
    const [table5c0fdProps, settable5c0fdProps ] = React.useState<any>({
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
        const [secondgroupf9177, setsecondgroupf9177 ] = React.useState<any>({}) 
    const [secondgroupf9177Props, setsecondgroupf9177Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "id",
      ]
      }) 
        const [groupe1869, setgroupe1869 ] = React.useState<any>({}) 
    const [groupe1869Props, setgroupe1869Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "mobilenumberinput",
            "button",
      ]
      }) 
        const [secondgroup694a4, setsecondgroup694a4 ] = React.useState<any>({}) 
    const [secondgroup694a4Props, setsecondgroup694a4Props ] = React.useState<any>({
      validation:false,
      required:false,
      refetch:false,
      refresh:false, // if change this value to true group array refresh will not work
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "textinput",
            "textinput1",
      ]
      }) 
        const [group8c320, setgroup8c320 ] = React.useState<any>({}) 
    const [group8c320Props, setgroup8c320Props ] = React.useState<any>({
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
            "button",
      ]
      }) 
   const [newtimeline6db17,setnewtimeline6db17] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [newtimeline6db17Props,setnewtimeline6db17Props] = React.useState<any>({}) 
   const [nameedd7d,setnameedd7d] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [nameedd7dProps,setnameedd7dProps] = React.useState<any>({}) 
   const [saved0ff5,setsaved0ff5] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [saved0ff5Props,setsaved0ff5Props] = React.useState<any>({}) 
   const [name4a3e9,setname4a3e9] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [name4a3e9Props,setname4a3e9Props] = React.useState<any>({}) 
   const [code2e798,setcode2e798] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [code2e798Props,setcode2e798Props] = React.useState<any>({}) 
   const [dateb3b1f,setdateb3b1f] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [dateb3b1fProps,setdateb3b1fProps] = React.useState<any>({}) 
   const [timeline975b0,settimeline975b0] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [timeline975b0Props,settimeline975b0Props] = React.useState<any>({}) 
   const [mobilenumberinput6215c,setmobilenumberinput6215c] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [mobilenumberinput6215cProps,setmobilenumberinput6215cProps] = React.useState<any>({}) 
   const [buttone1893,setbuttone1893] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [buttone1893Props,setbuttone1893Props] = React.useState<any>({}) 
   const [textinput94d8e,settextinput94d8e] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textinput94d8eProps,settextinput94d8eProps] = React.useState<any>({}) 
   const [textinput1ed6fb,settextinput1ed6fb] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [textinput1ed6fbProps,settextinput1ed6fbProps] = React.useState<any>({}) 
   const [documentviewtrackingd3f85,setdocumentviewtrackingd3f85] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [documentviewtrackingd3f85Props,setdocumentviewtrackingd3f85Props] = React.useState<any>({}) 
   const [button58631,setbutton58631] = React.useState<any>({
    isDisabled: null,
    presetValues: '',
    isHidden: false,
    refetch:false,
    refresh:false,
    trigger: null,
    currentIndex: 0,
    totalFiles: 0
    }) 
   const [button58631Props,setbutton58631Props] = React.useState<any>({}) 
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       processingtimelinenewtimeline6db17:false,
       textinputnameedd7d:false,
       buttonsaved0ff5:false,
       columnname4a3e9:false,
       columncode2e798:false,
       columndateb3b1f:false,
       timelinetimeline975b0:false,
       mobilenumberinputmobilenumberinput6215c:false,
       buttonbuttone1893:false,
       textinputtextinput94d8e:false,
       textinputtextinput1ed6fb:false,
       documentviewtrackingdocumentviewtrackingd3f85:false,
       buttonbutton58631:false,
       groupgroup793ca:false,
       tabletable5c0fd:false,
       groupsecondgroupf9177:false,
       groupgroupe1869:false,
       groupsecondgroup694a4:false,
       groupgroup8c320:false,
      })

  ////// screen states 
  const [processingtimeline_v1,setprocessingtimeline_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [processingtimeline_v1Props,setprocessingtimeline_v1Props] = React.useState<any>({})
  const [mobilenumberinput_v1,setmobilenumberinput_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [mobilenumberinput_v1Props,setmobilenumberinput_v1Props] = React.useState<any>({})
  const [documentviewtracking_v1,setdocumentviewtracking_v1] = React.useState<any>({
    _selectedGroup_:"",
    _selectionColor_:"!bg-blue-200",
    __data:[],
    __index:0,
    __currentIndex:0,
    __editIndex:0
    })
  const [documentviewtracking_v1Props,setdocumentviewtracking_v1Props] = React.useState<any>({})

///////// dfd
  const [dfd_mytable_dfd_v1Props,setdfd_mytable_dfd_v1Props] = React.useState<any>([])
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
    setnewtimeline6db17(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setnameedd7d(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setsaved0ff5(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setname4a3e9(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setcode2e798(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdateb3b1f(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settimeline975b0(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setmobilenumberinput6215c(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbuttone1893(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextinput94d8e(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    settextinput1ed6fb(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setdocumentviewtrackingd3f85(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 
    setbutton58631(
                          {
                            isDisabled: null,
                            presetValues: '',
                            isHidden: false,
                            refetch:false,
                            refresh:false,
                            trigger: false
                          }) 

        setgroup793ca({}) 
    setgroup793caProps({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "id",
            "id",
            "name",
            "save",
      ]
      }) 
    
    settable5c0fd([]) 
    settable5c0fdProps({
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
        setsecondgroupf9177({}) 
    setsecondgroupf9177Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "id",
      ]
      }) 
        setgroupe1869({}) 
    setgroupe1869Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "mobilenumberinput",
            "button",
      ]
      }) 
        setsecondgroup694a4({}) 
    setsecondgroup694a4Props({
      validation:false,
      required:false,
      refetch:false,
      refresh:false,
      isDisabled: false,
      presetValues: '',
      isHidden: false,
      selectedIds:[],
      controls:[
            "textinput",
            "textinput1",
      ]
      }) 
        setgroup8c320({}) 
    setgroup8c320Props({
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
        group793ca, 
        setgroup793ca,
        group793caProps, 
        setgroup793caProps,
        table5c0fd, 
        settable5c0fd,
        table5c0fdProps, 
        settable5c0fdProps,
        secondgroupf9177, 
        setsecondgroupf9177,
        secondgroupf9177Props, 
        setsecondgroupf9177Props,
        groupe1869, 
        setgroupe1869,
        groupe1869Props, 
        setgroupe1869Props,
        secondgroup694a4, 
        setsecondgroup694a4,
        secondgroup694a4Props, 
        setsecondgroup694a4Props,
        group8c320, 
        setgroup8c320,
        group8c320Props, 
        setgroup8c320Props,
        newtimeline6db17,
        setnewtimeline6db17, 
        newtimeline6db17Props,
        setnewtimeline6db17Props,
        nameedd7d,
        setnameedd7d, 
        nameedd7dProps,
        setnameedd7dProps,
        saved0ff5,
        setsaved0ff5, 
        saved0ff5Props,
        setsaved0ff5Props,
        name4a3e9,
        setname4a3e9, 
        name4a3e9Props,
        setname4a3e9Props,
        code2e798,
        setcode2e798, 
        code2e798Props,
        setcode2e798Props,
        dateb3b1f,
        setdateb3b1f, 
        dateb3b1fProps,
        setdateb3b1fProps,
        timeline975b0,
        settimeline975b0, 
        timeline975b0Props,
        settimeline975b0Props,
        mobilenumberinput6215c,
        setmobilenumberinput6215c, 
        mobilenumberinput6215cProps,
        setmobilenumberinput6215cProps,
        buttone1893,
        setbuttone1893, 
        buttone1893Props,
        setbuttone1893Props,
        textinput94d8e,
        settextinput94d8e, 
        textinput94d8eProps,
        settextinput94d8eProps,
        textinput1ed6fb,
        settextinput1ed6fb, 
        textinput1ed6fbProps,
        settextinput1ed6fbProps,
        documentviewtrackingd3f85,
        setdocumentviewtrackingd3f85, 
        documentviewtrackingd3f85Props,
        setdocumentviewtrackingd3f85Props,
        button58631,
        setbutton58631, 
        button58631Props,
        setbutton58631Props,
        ////// screen states 
          processingtimeline_v1,
          setprocessingtimeline_v1,
          processingtimeline_v1Props,
          setprocessingtimeline_v1Props,
          mobilenumberinput_v1,
          setmobilenumberinput_v1,
          mobilenumberinput_v1Props,
          setmobilenumberinput_v1Props,
          documentviewtracking_v1,
          setdocumentviewtracking_v1,
          documentviewtracking_v1Props,
          setdocumentviewtracking_v1Props,
        //////////

        ///////// dfd
        dfd_mytable_dfd_v1Props,
        setdfd_mytable_dfd_v1Props,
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