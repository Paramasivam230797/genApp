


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
  advancesearchf7214: any,
  setadvancesearchf7214:React.Dispatch<React.SetStateAction<any>>
  advancesearchf7214Props: any 
  setadvancesearchf7214Props: React.Dispatch<React.SetStateAction<any>>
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

////// screen states 
  advancesearch_v1: any 
  setadvancesearch_v1: React.Dispatch<React.SetStateAction<any>>
  advancesearch_v1Props: any 
  setadvancesearch_v1Props: React.Dispatch<React.SetStateAction<any>>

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
    ///////////
    const [refresh, setRefresh] = React.useState<Record<string, boolean>>({       advancesearchadvancesearchf7214:false,
       columnnamea6f0e:false,
       columncode43d92:false,
       columndate6e124:false,
       groupgroupb437a:false,
       tablemytable51905:false,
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
    setadvancesearchf7214(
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
        advancesearchf7214,
        setadvancesearchf7214, 
        advancesearchf7214Props,
        setadvancesearchf7214Props,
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
        ////// screen states 
          advancesearch_v1,
          setadvancesearch_v1,
          advancesearch_v1Props,
          setadvancesearch_v1Props,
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