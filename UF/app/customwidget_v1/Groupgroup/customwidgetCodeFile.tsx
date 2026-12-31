/////////////
/*
----- group states used in this file (from TotalContext) -----
group : group28cce
setgroup : setgroup28cce
groupProps : group28cceProps
setgroupProps : setgroup28cceProps

----- Control states used in this file (from TotalContext) -----
customwidget : customwidget710a5
setcustomwidget : setcustomwidget710a5
textinput : textinput59e03
settextinput : settextinput59e03
button : button7f40a
setbutton : setbutton7f40a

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
import { TotalContext, TotalContextProps } from '@/app/globalContext';
const ForNotFound = (props?: any) => {
    return (
    <div className='text-center text-2xl font-bold text-gray-900'>
        No custom code found
    </div>
    )
}
export default ForNotFound
