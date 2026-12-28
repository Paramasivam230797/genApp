/////////////
/*
----- group states used in this file (from TotalContext) -----
group : group56f6c
setgroup : setgroup56f6c
groupProps : group56f6cProps
setgroupProps : setgroup56f6cProps
transaction_tab_group : transaction_tab_group281e7
settransaction_tab_group : settransaction_tab_group281e7
transaction_tab_groupProps : transaction_tab_group281e7Props
settransaction_tab_groupProps : settransaction_tab_group281e7Props
dynamic_button_group : dynamic_button_group08eab
setdynamic_button_group : setdynamic_button_group08eab
dynamic_button_groupProps : dynamic_button_group08eabProps
setdynamic_button_groupProps : setdynamic_button_group08eabProps
cheque_info : cheque_infoa32be
setcheque_info : setcheque_infoa32be
cheque_infoProps : cheque_infoa32beProps
setcheque_infoProps : setcheque_infoa32beProps
cheque_info_grp : cheque_info_grp6197e
setcheque_info_grp : setcheque_info_grp6197e
cheque_info_grpProps : cheque_info_grp6197eProps
setcheque_info_grpProps : setcheque_info_grp6197eProps
check_scan_group : check_scan_groupfd764
setcheck_scan_group : setcheck_scan_groupfd764
check_scan_groupProps : check_scan_groupfd764Props
setcheck_scan_groupProps : setcheck_scan_groupfd764Props
cheque_info_group : cheque_info_group81049
setcheque_info_group : setcheque_info_group81049
cheque_info_groupProps : cheque_info_group81049Props
setcheque_info_groupProps : setcheque_info_group81049Props
cheque_info_tab_group : cheque_info_tab_group0db8b
setcheque_info_tab_group : setcheque_info_tab_group0db8b
cheque_info_tab_groupProps : cheque_info_tab_group0db8bProps
setcheque_info_tab_groupProps : setcheque_info_tab_group0db8bProps
tran_ist : tran_ist1bee3
settran_ist : settran_ist1bee3
tran_istProps : tran_ist1bee3Props
settran_istProps : settran_ist1bee3Props
tran_table : tran_table31382
settran_table : settran_table31382
tran_tableProps : tran_table31382Props
settran_tableProps : settran_table31382Props
comment_list : comment_list0c406
setcomment_list : setcomment_list0c406
comment_listProps : comment_list0c406Props
setcomment_listProps : setcomment_list0c406Props
comment_table : comment_table44dab
setcomment_table : setcomment_table44dab
comment_tableProps : comment_table44dabProps
setcomment_tableProps : setcomment_table44dabProps
validation_list : validation_list36586
setvalidation_list : setvalidation_list36586
validation_listProps : validation_list36586Props
setvalidation_listProps : setvalidation_list36586Props
validation_table : validation_tablea1518
setvalidation_table : setvalidation_tablea1518
validation_tableProps : validation_tablea1518Props
setvalidation_tableProps : setvalidation_tablea1518Props
tran_info : tran_infoc1a60
settran_info : settran_infoc1a60
tran_infoProps : tran_infoc1a60Props
settran_infoProps : settran_infoc1a60Props
tran_info_group : tran_info_group1842f
settran_info_group : settran_info_group1842f
tran_info_groupProps : tran_info_group1842fProps
settran_info_groupProps : settran_info_group1842fProps
tran_info_table : tran_info_table1bad5
settran_info_table : settran_info_table1bad5
tran_info_tableProps : tran_info_table1bad5Props
settran_info_tableProps : settran_info_table1bad5Props
comment_info : comment_info3a34a
setcomment_info : setcomment_info3a34a
comment_infoProps : comment_info3a34aProps
setcomment_infoProps : setcomment_info3a34aProps
cmt_info_group : cmt_info_group83d20
setcmt_info_group : setcmt_info_group83d20
cmt_info_groupProps : cmt_info_group83d20Props
setcmt_info_groupProps : setcmt_info_group83d20Props
cmt_info_table : cmt_info_table23e1f
setcmt_info_table : setcmt_info_table23e1f
cmt_info_tableProps : cmt_info_table23e1fProps
setcmt_info_tableProps : setcmt_info_table23e1fProps
rejected_info : rejected_info005b2
setrejected_info : setrejected_info005b2
rejected_infoProps : rejected_info005b2Props
setrejected_infoProps : setrejected_info005b2Props
reject_info : reject_info89772
setreject_info : setreject_info89772
reject_infoProps : reject_info89772Props
setreject_infoProps : setreject_info89772Props
rejected_info_list : rejected_info_list54c06
setrejected_info_list : setrejected_info_list54c06
rejected_info_listProps : rejected_info_list54c06Props
setrejected_info_listProps : setrejected_info_list54c06Props

----- Control states used in this file (from TotalContext) -----
cr_account : cr_accountcfde3
setcr_account : setcr_accountcfde3
cr_name : cr_name5b716
setcr_name : setcr_name5b716
amount : amount611e0
setamount : setamount611e0
acc_no_details : acc_no_details625b1
setacc_no_details : setacc_no_details625b1
checkno : checknob551c
setcheckno : setchecknob551c
routingno : routingnoe9033
setroutingno : setroutingnoe9033
checkdigit : checkdigit35901
setcheckdigit : setcheckdigit35901
tran_code : tran_code01360
settran_code : settran_code01360
dr_account : dr_account955c6
setdr_account : setdr_account955c6
dr_name : dr_name3871c
setdr_name : setdr_name3871c
checkbox : checkboxa7be4
setcheckbox : setcheckboxa7be4
signature_screen : signature_screen8ed0c
setsignature_screen : setsignature_screen8ed0c
uuid : uuidd922b
setuuid : setuuidd922b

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


/////////////
/*
----- group states used in this file (from TotalContext) -----
group : group56f6c
setgroup : setgroup56f6c
groupProps : group56f6cProps
setgroupProps : setgroup56f6cProps
transaction_tab_group : transaction_tab_group281e7
settransaction_tab_group : settransaction_tab_group281e7
transaction_tab_groupProps : transaction_tab_group281e7Props
settransaction_tab_groupProps : settransaction_tab_group281e7Props
dynamic_button_group : dynamic_button_group08eab
setdynamic_button_group : setdynamic_button_group08eab
dynamic_button_groupProps : dynamic_button_group08eabProps
setdynamic_button_groupProps : setdynamic_button_group08eabProps
cheque_info : cheque_infoa32be
setcheque_info : setcheque_infoa32be
cheque_infoProps : cheque_infoa32beProps
setcheque_infoProps : setcheque_infoa32beProps
cheque_info_grp : cheque_info_grp6197e
setcheque_info_grp : setcheque_info_grp6197e
cheque_info_grpProps : cheque_info_grp6197eProps
setcheque_info_grpProps : setcheque_info_grp6197eProps
check_scan_group : check_scan_groupfd764
setcheck_scan_group : setcheck_scan_groupfd764
check_scan_groupProps : check_scan_groupfd764Props
setcheck_scan_groupProps : setcheck_scan_groupfd764Props
cheque_info_group : cheque_info_group81049
setcheque_info_group : setcheque_info_group81049
cheque_info_groupProps : cheque_info_group81049Props
setcheque_info_groupProps : setcheque_info_group81049Props
cheque_info_tab_group : cheque_info_tab_group0db8b
setcheque_info_tab_group : setcheque_info_tab_group0db8b
cheque_info_tab_groupProps : cheque_info_tab_group0db8bProps
setcheque_info_tab_groupProps : setcheque_info_tab_group0db8bProps
tran_ist : tran_ist1bee3
settran_ist : settran_ist1bee3
tran_istProps : tran_ist1bee3Props
settran_istProps : settran_ist1bee3Props
tran_table : tran_table31382
settran_table : settran_table31382
tran_tableProps : tran_table31382Props
settran_tableProps : settran_table31382Props
comment_list : comment_list0c406
setcomment_list : setcomment_list0c406
comment_listProps : comment_list0c406Props
setcomment_listProps : setcomment_list0c406Props
comment_table : comment_table44dab
setcomment_table : setcomment_table44dab
comment_tableProps : comment_table44dabProps
setcomment_tableProps : setcomment_table44dabProps
validation_list : validation_list36586
setvalidation_list : setvalidation_list36586
validation_listProps : validation_list36586Props
setvalidation_listProps : setvalidation_list36586Props
validation_table : validation_tablea1518
setvalidation_table : setvalidation_tablea1518
validation_tableProps : validation_tablea1518Props
setvalidation_tableProps : setvalidation_tablea1518Props
tran_info : tran_infoc1a60
settran_info : settran_infoc1a60
tran_infoProps : tran_infoc1a60Props
settran_infoProps : settran_infoc1a60Props
tran_info_group : tran_info_group1842f
settran_info_group : settran_info_group1842f
tran_info_groupProps : tran_info_group1842fProps
settran_info_groupProps : settran_info_group1842fProps
tran_info_table : tran_info_table1bad5
settran_info_table : settran_info_table1bad5
tran_info_tableProps : tran_info_table1bad5Props
settran_info_tableProps : settran_info_table1bad5Props
comment_info : comment_info3a34a
setcomment_info : setcomment_info3a34a
comment_infoProps : comment_info3a34aProps
setcomment_infoProps : setcomment_info3a34aProps
cmt_info_group : cmt_info_group83d20
setcmt_info_group : setcmt_info_group83d20
cmt_info_groupProps : cmt_info_group83d20Props
setcmt_info_groupProps : setcmt_info_group83d20Props
cmt_info_table : cmt_info_table23e1f
setcmt_info_table : setcmt_info_table23e1f
cmt_info_tableProps : cmt_info_table23e1fProps
setcmt_info_tableProps : setcmt_info_table23e1fProps
rejected_info : rejected_info005b2
setrejected_info : setrejected_info005b2
rejected_infoProps : rejected_info005b2Props
setrejected_infoProps : setrejected_info005b2Props
reject_info : reject_info89772
setreject_info : setreject_info89772
reject_infoProps : reject_info89772Props
setreject_infoProps : setreject_info89772Props
rejected_info_list : rejected_info_list54c06
setrejected_info_list : setrejected_info_list54c06
rejected_info_listProps : rejected_info_list54c06Props
setrejected_info_listProps : setrejected_info_list54c06Props

----- Control states used in this file (from TotalContext) -----
cr_account : cr_accountcfde3
setcr_account : setcr_accountcfde3
cr_name : cr_name5b716
setcr_name : setcr_name5b716
amount : amount611e0
setamount : setamount611e0
acc_no_details : acc_no_details625b1
setacc_no_details : setacc_no_details625b1
check_no : check_nob551c
setcheck_no : setcheck_nob551c
dr_bank_code : dr_bank_codee9033
setdr_bank_code : setdr_bank_codee9033
check_digit : check_digit35901
setcheck_digit : setcheck_digit35901
tran_code : tran_code01360
settran_code : settran_code01360
dr_account : dr_account955c6
setdr_account : setdr_account955c6
dr_name : dr_name3871c
setdr_name : setdr_name3871c
checkbox : checkboxa7be4
setcheckbox : setcheckboxa7be4
signature_screen : signature_screen8ed0c
setsignature_screen : setsignature_screen8ed0c
uuid : uuidd922b
setuuid : setuuidd922b

----- Mostly used imports -----
import { Modal } from '@/components/Modal'
import React, { useContext, useEffect } from 'react'
import PageFileparsingfailedpage2 from '@/app/fileparsingfailed_v1/fileparsingfailed_v1page'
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
import React, { useContext, useEffect, useState } from 'react'
import { Modal } from '@/components/Modal'
import { TotalContext, TotalContextProps } from '@/app/globalContext'


// keep your existing `ddd` mock object as-is

type AccountSignature = {
  ACCOUNTNO: string
  IMAGEID: string
  IMAGEDATA: string
  CUSTOMERCODE: string
  TEXT_LINE_1: string
  TEXT_LINE_2: string
  TEXT_LINE_3: string
  RELWITHACCHOLDER: string | null
}

function getFileType(data: string) {
  if (data.startsWith('data:')) return data.substring(5, data.indexOf(';'))
  if (data.startsWith('/9j/')) return 'image/jpeg'
  if (data.startsWith('iVBOR')) return 'image/png'
  if (data.startsWith('Qk')) return 'image/bmp'
  if (data.startsWith('JVBER')) return 'application/pdf'
  return 'text/plain'
}

function getUrl(data: string) {
  if (data.startsWith('data:')) return data
  return `data:${getFileType(data)};base64,${data}`
}

function DocumentViewer({
  files,
  currentIndex,
  onIndexChange
}: {
  files: AccountSignature[]
  currentIndex: number
  onIndexChange: (i: number) => void
}) {
  if (!files || files.length === 0) {
    return <div className='p-4 text-sm text-gray-500'>No signature on file</div>
  }

  const currentFile = files[currentIndex]
  const mime = getFileType(currentFile.IMAGEDATA)
  const url = getUrl(currentFile.IMAGEDATA)

  return (
    <div className='flex w-full flex-col'>
      <div className='flex w-full flex-col'>
        {mime.startsWith('image/') && (
          <img src={url} className='h-[40vh]' alt='document' />
        )}
        {mime === 'application/pdf' && (
          <iframe src={url} className='h-[40vh]' height='600' />
        )}
        {mime === 'text/plain' && <pre>{atob(currentFile.IMAGEDATA)}</pre>}
      </div>

      <div className='flex w-full justify-between p-2'>
        <button
          className='rounded bg-gray-300 px-4 py-1 disabled:opacity-50'
          disabled={currentIndex === 0}
          onClick={() => onIndexChange(currentIndex - 1)}
        >
          Previous
        </button>
        <h3>
          File {currentIndex + 1} / {files.length}
        </h3>
        <button
          className='rounded bg-blue-600 px-4 py-1 text-white disabled:opacity-50'
          disabled={currentIndex === files.length - 1}
          onClick={() => onIndexChange(currentIndex + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default function SignatureCode(props: any) {

  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;

  let ddd=cheque_info_grp6197e?.signature_screen
  const files = ddd?.ACCOUNTSIGNATURE||[]
  const customeraccount = ddd?.CUSTOMERACCOUNTMASTER||[]
  const customeraccountsLength = customeraccount?.length||0

  const accountinstruct = ddd?.ACCOUNTINSTRUCTIONS||[]
  const accountsLength = accountinstruct.length||0

  const [accountIndex, setAccountIndex] = useState(0)
  const [signatureIndex, setSignatureIndex] = useState(0)

  const [open, setOpen] = useState(false)
  const account: any = customeraccount[accountIndex] || {}
  const [instructIndex, setInstructIndex] = useState(0)

  const instruction = accountinstruct[instructIndex] || {}

  useEffect(()=>{
    if(cheque_info_grp6197e?.signature_screen?.ACCOUNTSIGNATURE?.length>0)
    {
      setOpen(true)
    }

  },[cheque_info_grp6197e?.signature_screen])

  if (!open) {
    return null
  }

  return (
    <div className='h-full w-full'>
      <Modal
        open={open}
        onClose={() => {setOpen(false);


          setcheque_info_grp6197e((pre:any)=>({...pre,signature_screen:{}}))
        }}
        showOverlay={false}
        position='left'
        className='h-full w-[66%]'
      >
        <div className='w-full border bg-white shadow'>
          <div className='p-3'>
            <label className='text-sm font-semibold text-gray-700'>
              Account Holders Name
            </label>

            <div className='flex h-12 items-center rounded-md border border-gray-300 bg-slate-100 px-4'>
              <span className='text-[14px]'>{account?.FIRSTNAME}</span>
            </div>

            <div className='mt-2 flex items-center justify-center overflow-auto border border-blue-400 bg-white'>
              <DocumentViewer
                files={files}
                currentIndex={signatureIndex}
                onIndexChange={setSignatureIndex}
              />
            </div>

            <div className='mt-3'>
              <div className='bg-gray-200 p-1 text-xs font-semibold text-red-700'>
                CUSTOMER DETAILS
              </div>
              <table className='w-full text-xs'>
                <tbody>
                  <tr>
                    <td className='w-1/3'>Cust ID</td>
                    <td className='border'>{account?.CUSTOMERCODE}</td>
                  </tr>
                  <tr>
                    <td>Phone</td>
                    <td className='border'>{account?.PHONE1}</td>
                  </tr>
                  <tr>
                    <td>Email ID</td>
                    <td className='border'>{account?.EMAIL1}</td>
                  </tr>
                  <tr>
                    <td>Balance</td>
                    <td className='border'>{account?.BALANCE}</td>
                  </tr>
                  <tr>
                    <td>Status</td>
                    <td className='border'>{account?.STATUS}</td>
                  </tr>
                  <tr>
                    <td>Shadow Bal</td>
                    <td className='border'>{account?.SHADOW_BALANCE}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className='mt-4 flex items-center justify-between'>
              <button
                className='rounded bg-gray-300 px-4 py-1 disabled:opacity-50'
                disabled={accountIndex === 0}
                onClick={() => setAccountIndex(i => i - 1)}
              >
                Previous
              </button>
              <span className='text-sm'>
                {accountIndex + 1} / {customeraccountsLength}
              </span>
              <button
                className='rounded bg-blue-600 px-4 py-1 text-white disabled:opacity-50'
                disabled={accountIndex === customeraccountsLength - 1}
                onClick={() => setAccountIndex(i => i + 1)}
              >
                Next
              </button>
            </div>

            <div className='mt-3'>
              <div className='bg-gray-200 p-1 text-xs font-semibold text-red-700'>
                Operational Instructions
              </div>
              <div className='border p-2 text-sm'>
                {instruction?.INSTRUCTIONS}
              </div>
            </div>
            <div className='mt-4 flex items-center justify-between'>
              <button
                className='rounded bg-gray-300 px-4 py-1 disabled:opacity-50'
                disabled={instructIndex === 0}
                onClick={() => setInstructIndex(i => i - 1)}
              >
                Previous
              </button>
              <span className='text-sm'>
                {instructIndex + 1} / {accountsLength}
              </span>
              <button
                className='rounded bg-blue-600 px-4 py-1 text-white disabled:opacity-50'
                disabled={instructIndex === accountsLength - 1}
                onClick={() => setInstructIndex(i => i + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
  
  
 
