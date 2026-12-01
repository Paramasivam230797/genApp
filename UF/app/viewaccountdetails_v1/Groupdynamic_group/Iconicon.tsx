'use client'


import React, { useContext,useEffect } from 'react';
import { Icon } from '@/components/Icon';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { codeExecution } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useGlobal } from '@/context/GlobalContext'
const Iconicon = ({encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method
  /////////////
  //another screen
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps
  const {validation_group43a27, setvalidation_group43a27}= useContext(TotalContext) as TotalContextProps
  const {validation_group43a27Props, setvalidation_group43a27Props}= useContext(TotalContext) as TotalContextProps
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps
  const {iconaec29, seticonaec29}= useContext(TotalContext) as TotalContextProps
  const {action_type_textfebbe, setaction_type_textfebbe}= useContext(TotalContext) as TotalContextProps
  const {action_typeb8025, setaction_typeb8025}= useContext(TotalContext) as TotalContextProps
  const {action_code_text541f8, setaction_code_text541f8}= useContext(TotalContext) as TotalContextProps
  const {action_code19c80, setaction_code19c80}= useContext(TotalContext) as TotalContextProps
  const {commentsce9ff, setcommentsce9ff}= useContext(TotalContext) as TotalContextProps
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b}= useContext(TotalContext) as TotalContextProps
  const {timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps}= useContext(TotalContext) as TotalContextProps
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e}= useContext(TotalContext) as TotalContextProps
  const {financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps}= useContext(TotalContext) as TotalContextProps
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a}= useContext(TotalContext) as TotalContextProps
  const {legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps}= useContext(TotalContext) as TotalContextProps
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps
  //////////////
  const handleCode=async () => {
    let code:any;
    //get orchestration data for icon
    const orchestrationData : any = getControlOrchestrationData(
      controlData,
      "4ad145c79ccc4a508bc42df4babc1319",
      "8d700363fb9943719db524cadabaec29"
    );
    code=orchestrationData?.data?.code
    if (code == '') {
      //toast(code?.data?.errorDetails?.message, 'danger')
      //return
    }  else if (code != '') {
      let codeStates: any = {}
      codeExecution(code,codeStates)
    }
  }

  useEffect(() => {
    handleCode()
  }, [])

  if (iconaec29?.isHidden) {
    return <></>
  }

return (
  <div 
    style={{gridColumn: `1 / 3`,gridRow: `1 / 14`, gap:``, height: `100%`, overflow: 'auto'
 }} >
    <Icon 
      className="!text-red-600"
      data="MdWarningAmber"
      contentAlign={"center"}
    />
  </div>
  )
}

export default Iconicon
