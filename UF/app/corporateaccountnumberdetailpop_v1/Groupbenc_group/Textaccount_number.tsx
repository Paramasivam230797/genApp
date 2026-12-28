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

const Textaccount_number = ({encryptionFlagCompData,isDynamic,item,index,setIsProcessing}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {dfd_beneficiarylistquery_v1Props, setdfd_beneficiarylistquery_v1Props} = useContext(TotalContext) as TotalContextProps; 
  const keyset:any=i18n.keyset("language");
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  /////////////
   //another screen
  const {beneficiary_list_group01b7b, setbeneficiary_list_group01b7b}= useContext(TotalContext) as TotalContextProps;
  const {beneficiary_list_group01b7bProps, setbeneficiary_list_group01b7bProps}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87, setben_list_groupeba87}= useContext(TotalContext) as TotalContextProps;
  const {ben_list_groupeba87Props, setben_list_groupeba87Props}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484, setbenc_group01484}= useContext(TotalContext) as TotalContextProps;
  const {benc_group01484Props, setbenc_group01484Props}= useContext(TotalContext) as TotalContextProps;
  const {icon9216f, seticon9216f}= useContext(TotalContext) as TotalContextProps;
  const {account_holder_name50d62, setaccount_holder_name50d62}= useContext(TotalContext) as TotalContextProps;
  const {account_numberf0394, setaccount_numberf0394}= useContext(TotalContext) as TotalContextProps;
  const {account_numberf0394Props, setaccount_numberf0394Props} = useContext(TotalContext) as TotalContextProps;
  //////////////

  const handleMapperValue=async(filterProps?:any,filterFlag?:boolean)=>{
    try{
      if ("hasLogicCenter" in dfd_beneficiarylistquery_v1Props && !dfd_beneficiarylistquery_v1Props.hasLogicCenter) {
        let searchFilter: any = {};
        if (filterProps?.length) {
          searchFilter = filterProps;
        }
        const api_paginationData: any = await AxiosService.post('/UF/pagination',
          {
            key: dfd_beneficiarylistquery_v1Props.dstKey,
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
        setbenc_group01484((pre: any) => ({
          ...pre,
          cr_account: api_paginationData.data.records?.length > 0
            ? api_paginationData.data.records[0]?.cr_account
            : "0"
        }))
      }
      else{
      if(filterFlag){
        setbenc_group01484((pre: any) => ({
          ...pre,
          cr_account: account_numberf0394Props?.filteredData?.length > 0
            ? account_numberf0394Props?.filteredData[0]?.cr_account
            : "0"
        }))
      }else if(Array.isArray(dfd_beneficiarylistquery_v1Props) && dfd_beneficiarylistquery_v1Props && !benc_group01484.cr_account){
        setbenc_group01484((pre:any)=>({...pre,cr_account:dfd_beneficiarylistquery_v1Props[0]?.cr_account}));
      }
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[account_numberf0394?.refresh])

  useEffect(() => {
  if(Array.isArray(dfd_beneficiarylistquery_v1Props) && !benc_group01484.cr_account){
    setbenc_group01484((pre:any)=>({...pre,cr_account:dfd_beneficiarylistquery_v1Props[0]?.cr_account}));
  }
  },[dfd_beneficiarylistquery_v1Props])

  // setSearchFilters
  useEffect(() => {
    if (!account_numberf0394Props?.filterProps) return;
    handleMapperValue(account_numberf0394Props?.filterProps,account_numberf0394Props?.filterFlag);
  },[account_numberf0394Props?.filterProps])

  if (account_numberf0394?.isHidden) {
    return <></>
  }

return (
  <div className="" style={{gridColumn: `6 / 25`,gridRow: `8 / 14`, gap:``, height: `100%`}} >
<Text
  contentAlign={"center"}
  className="className=&#34;text-sm font-normal text-gray-500&#34;&gt;"
  variant="subheader-1"
  color="primary"
>
      {keyset(String((isDynamic ? item?.cr_account : benc_group01484?.cr_account) ?? ""))}
</Text>
  </div>
  )
}

export default Textaccount_number
