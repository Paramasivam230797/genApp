/////////////
/*
----- group states used in this file (from TotalContext) -----
group : groupb130a
setgroup : setgroupb130a
groupProps : groupb130aProps
setgroupProps : setgroupb130aProps
header_group : header_group6dfa8
setheader_group : setheader_group6dfa8
header_groupProps : header_group6dfa8Props
setheader_groupProps : setheader_group6dfa8Props
transaction_tab_group : transaction_tab_group0425e
settransaction_tab_group : settransaction_tab_group0425e
transaction_tab_groupProps : transaction_tab_group0425eProps
settransaction_tab_groupProps : settransaction_tab_group0425eProps
dynamic_button_group : dynamic_button_group6b08b
setdynamic_button_group : setdynamic_button_group6b08b
dynamic_button_groupProps : dynamic_button_group6b08bProps
setdynamic_button_groupProps : setdynamic_button_group6b08bProps
cheque_info : cheque_infof6f5d
setcheque_info : setcheque_infof6f5d
cheque_infoProps : cheque_infof6f5dProps
setcheque_infoProps : setcheque_infof6f5dProps
cheque_info_grp : cheque_info_grp7d02f
setcheque_info_grp : setcheque_info_grp7d02f
cheque_info_grpProps : cheque_info_grp7d02fProps
setcheque_info_grpProps : setcheque_info_grp7d02fProps
check_scan_group : check_scan_group32fc0
setcheck_scan_group : setcheck_scan_group32fc0
check_scan_groupProps : check_scan_group32fc0Props
setcheck_scan_groupProps : setcheck_scan_group32fc0Props
details_group : details_groupbe5be
setdetails_group : setdetails_groupbe5be
details_groupProps : details_groupbe5beProps
setdetails_groupProps : setdetails_groupbe5beProps
details_info : details_info325a6
setdetails_info : setdetails_info325a6
details_infoProps : details_info325a6Props
setdetails_infoProps : setdetails_info325a6Props
cheque_info_group : cheque_info_groupf9709
setcheque_info_group : setcheque_info_groupf9709
cheque_info_groupProps : cheque_info_groupf9709Props
setcheque_info_groupProps : setcheque_info_groupf9709Props
cheque_info_tab_group : cheque_info_tab_groupe95c3
setcheque_info_tab_group : setcheque_info_tab_groupe95c3
cheque_info_tab_groupProps : cheque_info_tab_groupe95c3Props
setcheque_info_tab_groupProps : setcheque_info_tab_groupe95c3Props
failuers_tab_header : failuers_tab_headerc581d
setfailuers_tab_header : setfailuers_tab_headerc581d
failuers_tab_headerProps : failuers_tab_headerc581dProps
setfailuers_tab_headerProps : setfailuers_tab_headerc581dProps
failuers_table : failuers_tableeb197
setfailuers_table : setfailuers_tableeb197
failuers_tableProps : failuers_tableeb197Props
setfailuers_tableProps : setfailuers_tableeb197Props
vaildation_list : vaildation_list64677
setvaildation_list : setvaildation_list64677
vaildation_listProps : vaildation_list64677Props
setvaildation_listProps : setvaildation_list64677Props
vaildation_table : vaildation_table6a149
setvaildation_table : setvaildation_table6a149
vaildation_tableProps : vaildation_table6a149Props
setvaildation_tableProps : setvaildation_table6a149Props
comment_ist : comment_ist501b2
setcomment_ist : setcomment_ist501b2
comment_istProps : comment_ist501b2Props
setcomment_istProps : setcomment_ist501b2Props
comment_table : comment_table9febb
setcomment_table : setcomment_table9febb
comment_tableProps : comment_table9febbProps
setcomment_tableProps : setcomment_table9febbProps
tran_info : tran_info0d144
settran_info : settran_info0d144
tran_infoProps : tran_info0d144Props
settran_infoProps : settran_info0d144Props
tran_info_group : tran_info_group8208b
settran_info_group : settran_info_group8208b
tran_info_groupProps : tran_info_group8208bProps
settran_info_groupProps : settran_info_group8208bProps
tran_info_table : tran_info_tablefb8c4
settran_info_table : settran_info_tablefb8c4
tran_info_tableProps : tran_info_tablefb8c4Props
settran_info_tableProps : settran_info_tablefb8c4Props
rejected_info : rejected_info2a86d
setrejected_info : setrejected_info2a86d
rejected_infoProps : rejected_info2a86dProps
setrejected_infoProps : setrejected_info2a86dProps
reject_info : reject_info31645
setreject_info : setreject_info31645
reject_infoProps : reject_info31645Props
setreject_infoProps : setreject_info31645Props
rejected_info_list : rejected_info_listbfa34
setrejected_info_list : setrejected_info_listbfa34
rejected_info_listProps : rejected_info_listbfa34Props
setrejected_info_listProps : setrejected_info_listbfa34Props

----- Control states used in this file (from TotalContext) -----
cr_account : cr_account9248c
setcr_account : setcr_account9248c
cr_name : cr_named4c8f
setcr_name : setcr_named4c8f
dr_amount : dr_amount05946
setdr_amount : setdr_amount05946
acc_no_details : acc_no_details2ad9b
setacc_no_details : setacc_no_details2ad9b
checkno : checknocf964
setcheckno : setchecknocf964
routingno : routingno28bd8
setroutingno : setroutingno28bd8
checkdigit : checkdigit98f9f
setcheckdigit : setcheckdigit98f9f
tran_code : tran_code5948f
settran_code : settran_code5948f
accountno : accountnoa8be7
setaccountno : setaccountnoa8be7
dr_customer_name : dr_customer_namee5472
setdr_customer_name : setdr_customer_namee5472
clr_house_type_combobox : clr_house_type_combobox5385e
setclr_house_type_combobox : setclr_house_type_combobox5385e
customwidget : customwidgetdd6c2
setcustomwidget : setcustomwidgetdd6c2
checkbox : checkbox07cf6
setcheckbox : setcheckbox07cf6

----- Mostly used imports -----
import { Modal } from '@/components/Modal'
import React, { useContext, useEffect } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext'
import * as XLSX from 'xlsx-js-style'
import { useInfoMsg } from '@/app/components/infoMsgHandler'
import { Button } from '@/components/Button'
import i18n from '@/app/components/i18n'
import { createPortal } from 'react-dom'
import { AxiosService } from '@/app/components/axiosService'
import { useGlobal } from '@/context/GlobalContext'
*/
//////////


'use client'
import React, { useContext, useEffect, useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext'
import { useInfoMsg } from '@/app/components/infoMsgHandler'
import { useGlobal } from '@/context/GlobalContext'
import decodeToken from '@/app/components/decodeToken'
const customCode = (props: any) => {
  const { token } = useGlobal()
  const onLoad = useRef(false)
  const decodedTokenObj: any = decodeToken(token)
  const toast: Function = useInfoMsg()
  const {
    retrievalrequestsubgroup93f48,
    setValidate,
    batchscreenprocess_v1,
    setgroupb130a
  } = useContext(TotalContext) as TotalContextProps

  useEffect(() => {
    if (!onLoad.current) {
      onLoad.current = true
      props?.setdetails_info((pre: any) => ({ ...pre, dr_name: 0 }))
      return
    }
    props?.setdetails_info((pre: any) => ({
      ...pre,
      dr_account: 0,
      dr_name: batchscreenprocess_v1?.__data?.length
    }))
  }, [batchscreenprocess_v1?.__data?.length])

  useEffect(() => {
    //for validation of amount
    if (props?.cheque_info_grp?.dr_amount) {
      let total = 0

      batchscreenprocess_v1?.__data?.map((item: any, index: number) => {
        if (index != batchscreenprocess_v1?.__editIndex) {
          if (
            'cheque_info_grp7d02f' in item &&
            'dr_amount' in item?.cheque_info_grp7d02f
          ) {
            total += item?.cheque_info_grp7d02f?.dr_amount
          }
        }
      })
      props?.setdetails_info((pre: any) => ({
        ...pre,
        dr_account: total
      }))

      if (
        total + props?.cheque_info_grp?.dr_amount >
        props?.details_info?.settlement_date
      ) {
        if (retrievalrequestsubgroup93f48?.control_amount_vale) {
          setValidate((pre: any) => ({
            ...pre,
            batchScreenProcess_v1: {
              ...pre?.batchScreenProcess_v1,
              cr_account: 'invalid'
            }
          }))
          toast('amount must less than control amount', 'danger')
        }
      } else {
        setValidate((pre: any) => ({
          ...pre,
          batchScreenProcess_v1: {
            ...pre?.batchScreenProcess_v1,
            cr_account: undefined
          }
        }))
      }
    } else {
      setValidate((pre: any) => ({
        ...pre,
        batchScreenProcess_v1: {
          ...pre?.batchScreenProcess_v1,
          cr_account: undefined
        }
      }))
    }
  }, [props?.cheque_info_grp])

  useEffect(() => {
    // for total amount
    let total = 0
    batchscreenprocess_v1?.__data?.map((item: any) => {
      if (
        'cheque_info_grp7d02f' in item &&
        'dr_amount' in item?.cheque_info_grp7d02f
      ) {
        total += item?.cheque_info_grp7d02f?.dr_amount
      }
    })
    props?.setdetails_info((pre: any) => ({
      ...pre,
      dr_account: total
    }))
  }, [batchscreenprocess_v1?.__editIndex])
  useEffect(() => {
    // for onload data set
    if (batchscreenprocess_v1?.__data?.length == 0) {
      if (retrievalrequestsubgroup93f48?.control_amount_vale) {
        props?.setdetails_info((pre: any) => ({
          ...pre,
          settlement_date: retrievalrequestsubgroup93f48?.control_amount_vale
            ? Number(retrievalrequestsubgroup93f48?.control_amount_vale)
            : 0,
          dr_bank_code: retrievalrequestsubgroup93f48?.currencyd650f,
          dr_account: 0,
          dr_name: 0
        }))
      } else {
        props?.setdetails_info((pre: any) => ({
          ...pre,
          dr_bank_code: retrievalrequestsubgroup93f48?.currencyd650f,
          dr_account: 0,
          dr_name: 0
        }))
      }
    }
  }, [
    props?.details_info?.dr_name,
    props?.details_info?.settlement_date,
    props?.details_info?.dr_bank_code
  ])

  useEffect(() => {
    // for save button enable disable
    if (
      props?.details_info?.settlement_date &&
      props?.details_info?.settlement_date == props?.details_info?.dr_account
    ) {
      // setsave34941((pre: any) => ({ ...pre, isDisabled: false }))
    } else {
      // setsave34941((pre: any) => ({ ...pre, isDisabled: true }))
    }
  }, [props?.details_info?.settlement_date, props?.details_info?.dr_account])
  const { ok23cf0, setok23cf0 } = useContext(TotalContext) as TotalContextProps
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
  function getDDMMYYYY(date = new Date()) {
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0') // Months are 0-indexed
    const year = date.getFullYear()

    return `${day}${month}${year}`
  }
  function generateSixDigitId() {
    const array = new Uint32Array(1)
    crypto.getRandomValues(array)
    const num = array[0] % 1_000_000 // 0 to 999999
    return String(num).padStart(6, '0') // e.g., "048291" or "839204"
  }

  const handleOnloadValue = async () => {
    await delay(1000)
    if (ok23cf0?.itsbuttonClicked) {
      const now = new Date()
      let id: any = generateSixDigitId()
      const formatted = now.toLocaleDateString('en-US', {})
      setgroupb130a((pre: any) => ({
        ...pre,
        source_name: decodedTokenObj?.orgCode + '-' + getDDMMYYYY() + '-' + id,
        business_date: formatted,
        trs_created_by: decodedTokenObj?.loginId,
        trs_sub_org_code: decodedTokenObj?.subOrgCode
      }))
    }
  }

  useEffect(() => {
    handleOnloadValue()
  }, [ok23cf0?.itsbuttonClicked])

  return null
}
export default customCode  
