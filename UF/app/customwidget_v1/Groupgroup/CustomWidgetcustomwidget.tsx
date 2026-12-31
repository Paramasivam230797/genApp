'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';

const CustomWidgetcustomwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {group28cce:group, setgroup28cce:setgroup}= useContext(TotalContext) as TotalContextProps;
  const {group28cceProps:groupProps, setgroup28cceProps:setgroupProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget710a5:customwidget, setcustomwidget710a5:setcustomwidget}= useContext(TotalContext) as TotalContextProps;
  const {textinput59e03:textinput, settextinput59e03:settextinput}= useContext(TotalContext) as TotalContextProps;
  const {button7f40a:button, setbutton7f40a:setbutton}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `2 / 8`,gridRow: `18 / 40`, gap:``, height: `100%`, overflow: 'auto'}} >
      <div className='text-center text-2xl font-bold text-gray-900'>
          No custom fileName Found
      </div>
        
    </div>
  )
}

export default CustomWidgetcustomwidget ;
