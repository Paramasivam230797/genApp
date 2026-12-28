/////////////
/*
----- group states used in this file (from TotalContext) -----
comment_group : comment_groupdc9af
setcomment_group : setcomment_groupdc9af
comment_groupProps : comment_groupdc9afProps
setcomment_groupProps : setcomment_groupdc9afProps
dynamicactions : dynamicactionsaac7b
setdynamicactions : setdynamicactionsaac7b
dynamicactionsProps : dynamicactionsaac7bProps
setdynamicactionsProps : setdynamicactionsaac7bProps

----- Control states used in this file (from TotalContext) -----
textarea : textarea8373f
settextarea : settextarea8373f
customwidget : customwidget8d825
setcustomwidget : setcustomwidget8d825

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
import React, { useContext, useEffect } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext'
const custome_code = (props: any) => {
  const { rejecta5f53, setrejecta5f53 } = useContext(
    TotalContext
  ) as TotalContextProps
  const { send_to_maker0e22f, setsend_to_maker0e22f } = useContext(
    TotalContext
  ) as TotalContextProps

  function handleDataLoad() {
    if (rejecta5f53?.from == 'reject') {
      setrejecta5f53((pre: any) => ({ ...pre, from: '' }))
      props?.setcomment_group((pre: any) => ({ ...pre, from_btn: 'reject' }))
    } else if (send_to_maker0e22f?.from == 'send_to_maker') {
      setsend_to_maker0e22f((pre: any) => ({ ...pre, from: '' }))
      props?.setcomment_group((pre: any) => ({
        ...pre,
        from_btn: 'send_to_maker'
      }))
    }
  }

  useEffect(() => {
    handleDataLoad()
  }, [])
  return null
}
export default custome_code
  
