'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import CodeFilefilename   from './customwidgetCodeFilefilename'   
     

const CustomWidgetcustomwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {groupb130a:group, setgroupb130a:setgroup}= useContext(TotalContext) as TotalContextProps;
  const {groupb130aProps:groupProps, setgroupb130aProps:setgroupProps}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8:header_group, setheader_group6dfa8:setheader_group}= useContext(TotalContext) as TotalContextProps;
  const {header_group6dfa8Props:header_groupProps, setheader_group6dfa8Props:setheader_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425e:transaction_tab_group, settransaction_tab_group0425e:settransaction_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {transaction_tab_group0425eProps:transaction_tab_groupProps, settransaction_tab_group0425eProps:settransaction_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08b:dynamic_button_group, setdynamic_button_group6b08b:setdynamic_button_group}= useContext(TotalContext) as TotalContextProps;
  const {dynamic_button_group6b08bProps:dynamic_button_groupProps, setdynamic_button_group6b08bProps:setdynamic_button_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5d:cheque_info, setcheque_infof6f5d:setcheque_info}= useContext(TotalContext) as TotalContextProps;
  const {cheque_infof6f5dProps:cheque_infoProps, setcheque_infof6f5dProps:setcheque_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02f:cheque_info_grp, setcheque_info_grp7d02f:setcheque_info_grp}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_grp7d02fProps:cheque_info_grpProps, setcheque_info_grp7d02fProps:setcheque_info_grpProps}= useContext(TotalContext) as TotalContextProps;
  const {cr_account9248c:cr_account, setcr_account9248c:setcr_account}= useContext(TotalContext) as TotalContextProps;
  const {cr_named4c8f:cr_name, setcr_named4c8f:setcr_name}= useContext(TotalContext) as TotalContextProps;
  const {dr_amount05946:dr_amount, setdr_amount05946:setdr_amount}= useContext(TotalContext) as TotalContextProps;
  const {acc_no_details2ad9b:acc_no_details, setacc_no_details2ad9b:setacc_no_details}= useContext(TotalContext) as TotalContextProps;
  const {checknocf964:checkno, setchecknocf964:setcheckno}= useContext(TotalContext) as TotalContextProps;
  const {routingno28bd8:routingno, setroutingno28bd8:setroutingno}= useContext(TotalContext) as TotalContextProps;
  const {checkdigit98f9f:checkdigit, setcheckdigit98f9f:setcheckdigit}= useContext(TotalContext) as TotalContextProps;
  const {tran_code5948f:tran_code, settran_code5948f:settran_code}= useContext(TotalContext) as TotalContextProps;
  const {accountnoa8be7:accountno, setaccountnoa8be7:setaccountno}= useContext(TotalContext) as TotalContextProps;
  const {dr_customer_namee5472:dr_customer_name, setdr_customer_namee5472:setdr_customer_name}= useContext(TotalContext) as TotalContextProps;
  const {clr_house_type_combobox5385e:clr_house_type_combobox, setclr_house_type_combobox5385e:setclr_house_type_combobox}= useContext(TotalContext) as TotalContextProps;
  const {customwidgetdd6c2:customwidget, setcustomwidgetdd6c2:setcustomwidget}= useContext(TotalContext) as TotalContextProps;
  const {checkbox07cf6:checkbox, setcheckbox07cf6:setcheckbox}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0:check_scan_group, setcheck_scan_group32fc0:setcheck_scan_group}= useContext(TotalContext) as TotalContextProps;
  const {check_scan_group32fc0Props:check_scan_groupProps, setcheck_scan_group32fc0Props:setcheck_scan_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5be:details_group, setdetails_groupbe5be:setdetails_group}= useContext(TotalContext) as TotalContextProps;
  const {details_groupbe5beProps:details_groupProps, setdetails_groupbe5beProps:setdetails_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6:details_info, setdetails_info325a6:setdetails_info}= useContext(TotalContext) as TotalContextProps;
  const {details_info325a6Props:details_infoProps, setdetails_info325a6Props:setdetails_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709:cheque_info_group, setcheque_info_groupf9709:setcheque_info_group}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_groupf9709Props:cheque_info_groupProps, setcheque_info_groupf9709Props:setcheque_info_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3:cheque_info_tab_group, setcheque_info_tab_groupe95c3:setcheque_info_tab_group}= useContext(TotalContext) as TotalContextProps;
  const {cheque_info_tab_groupe95c3Props:cheque_info_tab_groupProps, setcheque_info_tab_groupe95c3Props:setcheque_info_tab_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581d:failuers_tab_header, setfailuers_tab_headerc581d:setfailuers_tab_header}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tab_headerc581dProps:failuers_tab_headerProps, setfailuers_tab_headerc581dProps:setfailuers_tab_headerProps}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197:failuers_table, setfailuers_tableeb197:setfailuers_table}= useContext(TotalContext) as TotalContextProps;
  const {failuers_tableeb197Props:failuers_tableProps, setfailuers_tableeb197Props:setfailuers_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677:vaildation_list, setvaildation_list64677:setvaildation_list}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_list64677Props:vaildation_listProps, setvaildation_list64677Props:setvaildation_listProps}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149:vaildation_table, setvaildation_table6a149:setvaildation_table}= useContext(TotalContext) as TotalContextProps;
  const {vaildation_table6a149Props:vaildation_tableProps, setvaildation_table6a149Props:setvaildation_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2:comment_ist, setcomment_ist501b2:setcomment_ist}= useContext(TotalContext) as TotalContextProps;
  const {comment_ist501b2Props:comment_istProps, setcomment_ist501b2Props:setcomment_istProps}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febb:comment_table, setcomment_table9febb:setcomment_table}= useContext(TotalContext) as TotalContextProps;
  const {comment_table9febbProps:comment_tableProps, setcomment_table9febbProps:setcomment_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144:tran_info, settran_info0d144:settran_info}= useContext(TotalContext) as TotalContextProps;
  const {tran_info0d144Props:tran_infoProps, settran_info0d144Props:settran_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208b:tran_info_group, settran_info_group8208b:settran_info_group}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_group8208bProps:tran_info_groupProps, settran_info_group8208bProps:settran_info_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4:tran_info_table, settran_info_tablefb8c4:settran_info_table}= useContext(TotalContext) as TotalContextProps;
  const {tran_info_tablefb8c4Props:tran_info_tableProps, settran_info_tablefb8c4Props:settran_info_tableProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86d:rejected_info, setrejected_info2a86d:setrejected_info}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info2a86dProps:rejected_infoProps, setrejected_info2a86dProps:setrejected_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645:reject_info, setreject_info31645:setreject_info}= useContext(TotalContext) as TotalContextProps;
  const {reject_info31645Props:reject_infoProps, setreject_info31645Props:setreject_infoProps}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34:rejected_info_list, setrejected_info_listbfa34:setrejected_info_list}= useContext(TotalContext) as TotalContextProps;
  const {rejected_info_listbfa34Props:rejected_info_listProps, setrejected_info_listbfa34Props:setrejected_info_listProps}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `18 / 22`,gridRow: `51 / 53`, gap:``, height: `100%`, overflow: 'auto'}} >
      <CodeFilefilename 
  group={ group}
  setgroup={setgroup}
  groupProps={ groupProps}
  setgroupProps={setgroupProps}
  header_group={ header_group}
  setheader_group={setheader_group}
  header_groupProps={ header_groupProps}
  setheader_groupProps={setheader_groupProps}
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
  dr_amount={ dr_amount}
  setdr_amount={setdr_amount}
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
  accountno={ accountno}
  setaccountno={setaccountno}
  dr_customer_name={ dr_customer_name}
  setdr_customer_name={setdr_customer_name}
  clr_house_type_combobox={ clr_house_type_combobox}
  setclr_house_type_combobox={setclr_house_type_combobox}
  customwidget={ customwidget}
  setcustomwidget={setcustomwidget}
  checkbox={ checkbox}
  setcheckbox={setcheckbox}
  check_scan_group={ check_scan_group}
  setcheck_scan_group={setcheck_scan_group}
  check_scan_groupProps={ check_scan_groupProps}
  setcheck_scan_groupProps={setcheck_scan_groupProps}
  details_group={ details_group}
  setdetails_group={setdetails_group}
  details_groupProps={ details_groupProps}
  setdetails_groupProps={setdetails_groupProps}
  details_info={ details_info}
  setdetails_info={setdetails_info}
  details_infoProps={ details_infoProps}
  setdetails_infoProps={setdetails_infoProps}
  cheque_info_group={ cheque_info_group}
  setcheque_info_group={setcheque_info_group}
  cheque_info_groupProps={ cheque_info_groupProps}
  setcheque_info_groupProps={setcheque_info_groupProps}
  cheque_info_tab_group={ cheque_info_tab_group}
  setcheque_info_tab_group={setcheque_info_tab_group}
  cheque_info_tab_groupProps={ cheque_info_tab_groupProps}
  setcheque_info_tab_groupProps={setcheque_info_tab_groupProps}
  failuers_tab_header={ failuers_tab_header}
  setfailuers_tab_header={setfailuers_tab_header}
  failuers_tab_headerProps={ failuers_tab_headerProps}
  setfailuers_tab_headerProps={setfailuers_tab_headerProps}
  failuers_table={ failuers_table}
  setfailuers_table={setfailuers_table}
  failuers_tableProps={ failuers_tableProps}
  setfailuers_tableProps={setfailuers_tableProps}
  vaildation_list={ vaildation_list}
  setvaildation_list={setvaildation_list}
  vaildation_listProps={ vaildation_listProps}
  setvaildation_listProps={setvaildation_listProps}
  vaildation_table={ vaildation_table}
  setvaildation_table={setvaildation_table}
  vaildation_tableProps={ vaildation_tableProps}
  setvaildation_tableProps={setvaildation_tableProps}
  comment_ist={ comment_ist}
  setcomment_ist={setcomment_ist}
  comment_istProps={ comment_istProps}
  setcomment_istProps={setcomment_istProps}
  comment_table={ comment_table}
  setcomment_table={setcomment_table}
  comment_tableProps={ comment_tableProps}
  setcomment_tableProps={setcomment_tableProps}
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

export default CustomWidgetcustomwidget ;
