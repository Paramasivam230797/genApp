/////////////
/*
----- group states used in this file (from TotalContext) -----
group : groupb437a
setgroup : setgroupb437a
groupProps : groupb437aProps
setgroupProps : setgroupb437aProps
mytable : mytable51905
setmytable : setmytable51905
mytableProps : mytable51905Props
setmytableProps : setmytable51905Props
cujstomgroup : cujstomgroup76a73
setcujstomgroup : setcujstomgroup76a73
cujstomgroupProps : cujstomgroup76a73Props
setcujstomgroupProps : setcujstomgroup76a73Props
hierarchytable : hierarchytable3b67e
sethierarchytable : sethierarchytable3b67e
hierarchytableProps : hierarchytable3b67eProps
sethierarchytableProps : sethierarchytable3b67eProps

----- Control states used in this file (from TotalContext) -----
customwidget : customwidget42e8e
setcustomwidget : setcustomwidget42e8e
custombutton : custombuttonebe16
setcustombutton : setcustombuttonebe16
customradiobutton : customradiobutton97209
setcustomradiobutton : setcustomradiobutton97209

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
