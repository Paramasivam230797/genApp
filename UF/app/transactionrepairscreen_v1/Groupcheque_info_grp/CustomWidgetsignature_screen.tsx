'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import CodeFilesignatureLogic   from './signature_screenCodeFilesignatureLogic'   
     

const CustomWidgetsignature_screen = ({encryptionFlagCompData,controlData}:any) => {
  const {group56f6c:group, setgroup56f6c:setgroup}= useContext(TotalContext) as TotalContextProps;
  const {group56f6cProps:groupProps, setgroup56f6cProps:setgroupProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7:transaction_tab_group, settransaction_tab_group281e7:settransaction_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group281e7Props:transaction_tab_groupProps, settransaction_tab_group281e7Props:settransaction_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eab:dynamic_button_group, setdynamic_button_group08eab:setdynamic_button_group}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group08eabProps:dynamic_button_groupProps, setdynamic_button_group08eabProps:setdynamic_button_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32be:cheque_info, setcheque_infoa32be:setcheque_info}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infoa32beProps:cheque_infoProps, setcheque_infoa32beProps:setcheque_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197e:cheque_info_grp, setcheque_info_grp6197e:setcheque_info_grp}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp6197eProps:cheque_info_grpProps, setcheque_info_grp6197eProps:setcheque_info_grpProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_accountcfde3:cr_account, setcr_accountcfde3:setcr_account}= useContext(TotalContext) as TotalContextProps;
  const {cr_name5b716:cr_name, setcr_name5b716:setcr_name}= useContext(TotalContext) as TotalContextProps;
  const {amount611e0:amount, setamount611e0:setamount}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details625b1:acc_no_details, setacc_no_details625b1:setacc_no_details}= useContext(TotalContext) as TotalContextProps;
  const {checknob551c:checkno, setchecknob551c:setcheckno}= useContext(TotalContext) as TotalContextProps;
  const {routingnoe9033:routingno, setroutingnoe9033:setroutingno}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit35901:checkdigit, setcheckdigit35901:setcheckdigit}= useContext(TotalContext) as TotalContextProps;
  const {tran_code01360:tran_code, settran_code01360:settran_code}= useContext(TotalContext) as TotalContextProps;
  const {dr_account955c6:dr_account, setdr_account955c6:setdr_account}= useContext(TotalContext) as TotalContextProps;
  const {dr_name3871c:dr_name, setdr_name3871c:setdr_name}= useContext(TotalContext) as TotalContextProps;
  const {checkboxa7be4:checkbox, setcheckboxa7be4:setcheckbox}= useContext(TotalContext) as TotalContextProps;
  const {signature_screen8ed0c:signature_screen, setsignature_screen8ed0c:setsignature_screen}= useContext(TotalContext) as TotalContextProps;
  const {uuidd922b:uuid, setuuidd922b:setuuid}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764:check_scan_group, setcheck_scan_groupfd764:setcheck_scan_group}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_groupfd764Props:check_scan_groupProps, setcheck_scan_groupfd764Props:setcheck_scan_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049:cheque_info_group, setcheque_info_group81049:setcheque_info_group}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_group81049Props:cheque_info_groupProps, setcheque_info_group81049Props:setcheque_info_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8b:cheque_info_tab_group, setcheque_info_tab_group0db8b:setcheque_info_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_group0db8bProps:cheque_info_tab_groupProps, setcheque_info_tab_group0db8bProps:setcheque_info_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3:tran_ist, settran_ist1bee3:settran_ist}= useContext(TotalContext) as TotalContextProps;
  const {tran_ist1bee3Props:tran_istProps, settran_ist1bee3Props:settran_istProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382:tran_table, settran_table31382:settran_table}= useContext(TotalContext) as TotalContextProps;
  const {tran_table31382Props:tran_tableProps, settran_table31382Props:settran_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406:comment_list, setcomment_list0c406:setcomment_list}= useContext(TotalContext) as TotalContextProps;
  const {comment_list0c406Props:comment_listProps, setcomment_list0c406Props:setcomment_listProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dab:comment_table, setcomment_table44dab:setcomment_table}= useContext(TotalContext) as TotalContextProps;
  const {comment_table44dabProps:comment_tableProps, setcomment_table44dabProps:setcomment_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586:validation_list, setvalidation_list36586:setvalidation_list}= useContext(TotalContext) as TotalContextProps;
  const {validation_list36586Props:validation_listProps, setvalidation_list36586Props:setvalidation_listProps}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518:validation_table, setvalidation_tablea1518:setvalidation_table}= useContext(TotalContext) as TotalContextProps;
  const {validation_tablea1518Props:validation_tableProps, setvalidation_tablea1518Props:setvalidation_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60:tran_info, settran_infoc1a60:settran_info}= useContext(TotalContext) as TotalContextProps;
  const {tran_infoc1a60Props:tran_infoProps, settran_infoc1a60Props:settran_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842f:tran_info_group, settran_info_group1842f:settran_info_group}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group1842fProps:tran_info_groupProps, settran_info_group1842fProps:settran_info_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5:tran_info_table, settran_info_table1bad5:settran_info_table}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_table1bad5Props:tran_info_tableProps, settran_info_table1bad5Props:settran_info_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34a:comment_info, setcomment_info3a34a:setcomment_info}= useContext(TotalContext) as TotalContextProps;
  const {comment_info3a34aProps:comment_infoProps, setcomment_info3a34aProps:setcomment_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20:cmt_info_group, setcmt_info_group83d20:setcmt_info_group}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_group83d20Props:cmt_info_groupProps, setcmt_info_group83d20Props:setcmt_info_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1f:cmt_info_table, setcmt_info_table23e1f:setcmt_info_table}= useContext(TotalContext) as TotalContextProps;
  const {cmt_info_table23e1fProps:cmt_info_tableProps, setcmt_info_table23e1fProps:setcmt_info_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2:rejected_info, setrejected_info005b2:setrejected_info}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info005b2Props:rejected_infoProps, setrejected_info005b2Props:setrejected_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772:reject_info, setreject_info89772:setreject_info}= useContext(TotalContext) as TotalContextProps;
  const {reject_info89772Props:reject_infoProps, setreject_info89772Props:setreject_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06:rejected_info_list, setrejected_info_list54c06:setrejected_info_list}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_list54c06Props:rejected_info_listProps, setrejected_info_list54c06Props:setrejected_info_listProps}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `16 / 18`,gridRow: `69 / 79`, gap:``, height: `100%`, overflow: 'auto'}} >
      <CodeFilesignatureLogic 
  group={ group}
  setgroup={setgroup}
  groupProps={ groupProps}
  setgroupProps={setgroupProps}
  transaction_tab_group={ transaction_tab_group}
  settransaction_tab_group={settransaction_tab_group}
  transaction_tab_groupProps={ transaction_tab_groupProps}
  settransaction_tab_groupProps={settransaction_tab_groupProps}
  dynamic_button_group={ dynamic_button_group}
  setdynamic_button_group={setdynamic_button_group}
  dynamic_button_groupProps={ dynamic_button_groupProps}
  setdynamic_button_groupProps={setdynamic_button_groupProps}
  cheque_info={ cheque_info}
  setcheque_info={setcheque_info}
  cheque_infoProps={ cheque_infoProps}
  setcheque_infoProps={setcheque_infoProps}
  cheque_info_grp={ cheque_info_grp}
  setcheque_info_grp={setcheque_info_grp}
  cheque_info_grpProps={ cheque_info_grpProps}
  setcheque_info_grpProps={setcheque_info_grpProps}
  cr_account={ cr_account}
  setcr_account={setcr_account}
  cr_name={ cr_name}
  setcr_name={setcr_name}
  amount={ amount}
  setamount={setamount}
  acc_no_details={ acc_no_details}
  setacc_no_details={setacc_no_details}
  checkno={ checkno}
  setcheckno={setcheckno}
  routingno={ routingno}
  setroutingno={setroutingno}
  checkdigit={ checkdigit}
  setcheckdigit={setcheckdigit}
  tran_code={ tran_code}
  settran_code={settran_code}
  dr_account={ dr_account}
  setdr_account={setdr_account}
  dr_name={ dr_name}
  setdr_name={setdr_name}
  checkbox={ checkbox}
  setcheckbox={setcheckbox}
  signature_screen={ signature_screen}
  setsignature_screen={setsignature_screen}
  uuid={ uuid}
  setuuid={setuuid}
  check_scan_group={ check_scan_group}
  setcheck_scan_group={setcheck_scan_group}
  check_scan_groupProps={ check_scan_groupProps}
  setcheck_scan_groupProps={setcheck_scan_groupProps}
  cheque_info_group={ cheque_info_group}
  setcheque_info_group={setcheque_info_group}
  cheque_info_groupProps={ cheque_info_groupProps}
  setcheque_info_groupProps={setcheque_info_groupProps}
  cheque_info_tab_group={ cheque_info_tab_group}
  setcheque_info_tab_group={setcheque_info_tab_group}
  cheque_info_tab_groupProps={ cheque_info_tab_groupProps}
  setcheque_info_tab_groupProps={setcheque_info_tab_groupProps}
  tran_ist={ tran_ist}
  settran_ist={settran_ist}
  tran_istProps={ tran_istProps}
  settran_istProps={settran_istProps}
  tran_table={ tran_table}
  settran_table={settran_table}
  tran_tableProps={ tran_tableProps}
  settran_tableProps={settran_tableProps}
  comment_list={ comment_list}
  setcomment_list={setcomment_list}
  comment_listProps={ comment_listProps}
  setcomment_listProps={setcomment_listProps}
  comment_table={ comment_table}
  setcomment_table={setcomment_table}
  comment_tableProps={ comment_tableProps}
  setcomment_tableProps={setcomment_tableProps}
  validation_list={ validation_list}
  setvalidation_list={setvalidation_list}
  validation_listProps={ validation_listProps}
  setvalidation_listProps={setvalidation_listProps}
  validation_table={ validation_table}
  setvalidation_table={setvalidation_table}
  validation_tableProps={ validation_tableProps}
  setvalidation_tableProps={setvalidation_tableProps}
  tran_info={ tran_info}
  settran_info={settran_info}
  tran_infoProps={ tran_infoProps}
  settran_infoProps={settran_infoProps}
  tran_info_group={ tran_info_group}
  settran_info_group={settran_info_group}
  tran_info_groupProps={ tran_info_groupProps}
  settran_info_groupProps={settran_info_groupProps}
  tran_info_table={ tran_info_table}
  settran_info_table={settran_info_table}
  tran_info_tableProps={ tran_info_tableProps}
  settran_info_tableProps={settran_info_tableProps}
  comment_info={ comment_info}
  setcomment_info={setcomment_info}
  comment_infoProps={ comment_infoProps}
  setcomment_infoProps={setcomment_infoProps}
  cmt_info_group={ cmt_info_group}
  setcmt_info_group={setcmt_info_group}
  cmt_info_groupProps={ cmt_info_groupProps}
  setcmt_info_groupProps={setcmt_info_groupProps}
  cmt_info_table={ cmt_info_table}
  setcmt_info_table={setcmt_info_table}
  cmt_info_tableProps={ cmt_info_tableProps}
  setcmt_info_tableProps={setcmt_info_tableProps}
  rejected_info={ rejected_info}
  setrejected_info={setrejected_info}
  rejected_infoProps={ rejected_infoProps}
  setrejected_infoProps={setrejected_infoProps}
  reject_info={ reject_info}
  setreject_info={setreject_info}
  reject_infoProps={ reject_infoProps}
  setreject_infoProps={setreject_infoProps}
  rejected_info_list={ rejected_info_list}
  setrejected_info_list={setrejected_info_list}
  rejected_info_listProps={ rejected_info_listProps}
  setrejected_info_listProps={setrejected_info_listProps}
      />
    </div>
  )
}

export default CustomWidgetsignature_screen ;
