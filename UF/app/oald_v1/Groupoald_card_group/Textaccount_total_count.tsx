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

const Textaccount_total_count = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {dfd_accounttotalcount_v1Props, setdfd_accounttotalcount_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {oald_groupa89e9, setoald_groupa89e9}= useContext(TotalContext) as TotalContextProps;
  const {oald_groupa89e9Props, setoald_groupa89e9Props}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18c, setoald_card_groupbf18c}= useContext(TotalContext) as TotalContextProps;
  const {oald_card_groupbf18cProps, setoald_card_groupbf18cProps}= useContext(TotalContext) as TotalContextProps;
  const {oald_textaadd5, setoald_textaadd5}= useContext(TotalContext) as TotalContextProps;
  const {account_total_count4c2b7, setaccount_total_count4c2b7}= useContext(TotalContext) as TotalContextProps;
  const {account_content23f93, setaccount_content23f93}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2, setdynamicactions942d2}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactions942d2Props, setdynamicactions942d2Props}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429, setmain_groupa2429}= useContext(TotalContext) as TotalContextProps;
  const {main_groupa2429Props, setmain_groupa2429Props}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4, setleap_transaction_list678d4}= useContext(TotalContext) as TotalContextProps;
  const {leap_transaction_list678d4Props, setleap_transaction_list678d4Props}= useContext(TotalContext) as TotalContextProps;
  const {account_total_count4c2b7Props, setaccount_total_count4c2b7Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
      if ("hasLogicCenter" in dfd_accounttotalcount_v1Props && !dfd_accounttotalcount_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_accounttotalcount_v1Props.dstKey,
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
        setoald_card_groupbf18c((pre: any) => ({
          ...pre,
          total_count: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.total_count
            : "0"
        }))
      }
      else{
      if(filterFlag){
        setoald_card_groupbf18c((pre: any) => ({
          ...pre,
          total_count: account_total_count4c2b7Props?.filteredData?.length > 0
            ? account_total_count4c2b7Props?.filteredData[0]?.total_count
            : "0"
        }))
      }else if(Array.isArray(dfd_accounttotalcount_v1Props) && dfd_accounttotalcount_v1Props && !oald_card_groupbf18c.total_count){
        setoald_card_groupbf18c((pre:any)=>({...pre,total_count:dfd_accounttotalcount_v1Props[0]?.total_count}));
      }
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[account_total_count4c2b7?.refresh])

  useEffect(() => {
  if(Array.isArray(dfd_accounttotalcount_v1Props) && !oald_card_groupbf18c.total_count){
    setoald_card_groupbf18c((pre:any)=>({...pre,total_count:dfd_accounttotalcount_v1Props[0]?.total_count}));
  }
  },[dfd_accounttotalcount_v1Props])

  // setSearchFilters
  useEffect(() => {
    if (!account_total_count4c2b7Props?.filterProps) return;
    handleMapperValue(account_total_count4c2b7Props?.filterProps,account_total_count4c2b7Props?.filterFlag);
  },[account_total_count4c2b7Props?.filterProps])

  if (account_total_count4c2b7?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `1 / 2`,gridRow: `12 / 18`, gap:``, height: `100%`}} >
<Text
  contentAlign={"center"}
  className="!text-[#0d3a61]"
  variant="code-3"
  color="primary"
>
      {keyset(String((isDynamic ? item?.total_count : oald_card_groupbf18c?.total_count) ?? ""))}
</Text>
  </div>
  )
}

export default Textaccount_total_count
