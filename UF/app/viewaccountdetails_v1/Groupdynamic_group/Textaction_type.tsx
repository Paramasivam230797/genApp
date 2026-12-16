'use client'


import React, { useContext,useEffect } from 'react';
import { Text } from '@/components/Text';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import i18n from '@/app/components/i18n';

const Textaction_type = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {dfd_validation_v1Props, setdfd_validation_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps;
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps;
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27, setvalidation_group43a27}= useContext(TotalContext) as TotalContextProps;
  const {validation_group43a27Props, setvalidation_group43a27Props}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps;
  const {iconaec29, seticonaec29}= useContext(TotalContext) as TotalContextProps;
  const {action_type_textfebbe, setaction_type_textfebbe}= useContext(TotalContext) as TotalContextProps;
  const {action_typeb8025, setaction_typeb8025}= useContext(TotalContext) as TotalContextProps;
  const {action_code_text541f8, setaction_code_text541f8}= useContext(TotalContext) as TotalContextProps;
  const {action_code19c80, setaction_code19c80}= useContext(TotalContext) as TotalContextProps;
  const {commentsce9ff, setcommentsce9ff}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b}= useContext(TotalContext) as TotalContextProps;
  const {timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e}= useContext(TotalContext) as TotalContextProps;
  const {financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a}= useContext(TotalContext) as TotalContextProps;
  const {legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps;
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps;
  const {action_typeb8025Props, setaction_typeb8025Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
      if ("hasLogicCenter" in dfd_validation_v1Props && !dfd_validation_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_validation_v1Props.dstKey,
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
        setdynamic_groupc1319((pre: any) => ({
          ...pre,
          action_type: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.action_type
            : "0"
        }))
      }
      else{
      if(filterFlag){
        setdynamic_groupc1319((pre: any) => ({
          ...pre,
          action_type: action_typeb8025Props?.filteredData?.length > 0
            ? action_typeb8025Props?.filteredData[0]?.action_type
            : "0"
        }))
      }else if(Array.isArray(dfd_validation_v1Props) && dfd_validation_v1Props && !dynamic_groupc1319.action_type){
        setdynamic_groupc1319((pre:any)=>({...pre,action_type:dfd_validation_v1Props[0]?.action_type}));
      }
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[action_typeb8025?.refresh])

  useEffect(() => {
  if(Array.isArray(dfd_validation_v1Props) && !dynamic_groupc1319.action_type){
    setdynamic_groupc1319((pre:any)=>({...pre,action_type:dfd_validation_v1Props[0]?.action_type}));
  }
  },[dfd_validation_v1Props])

  // setSearchFilters
  useEffect(() => {
    if (!action_typeb8025Props?.filterProps) return;
    handleMapperValue(action_typeb8025Props?.filterProps,action_typeb8025Props?.filterFlag);
  },[action_typeb8025Props?.filterProps])

  if (action_typeb8025?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `11 / 25`,gridRow: `1 / 6`, gap:``, height: `100%`}} >
<Text
  contentAlign={"right"}
  className="!border !border-black-500"
  variant="body-1"
  color="primary"
>
      {keyset(String((isDynamic ? item?.action_type : dynamic_groupc1319?.action_type) ?? ""))}
</Text>
  </div>
  )
}

export default Textaction_type
