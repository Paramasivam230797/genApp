'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';

const CustomWidgetcustomwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {groupb437a:group, setgroupb437a:setgroup}= useContext(TotalContext) as TotalContextProps;
  const {groupb437aProps:groupProps, setgroupb437aProps:setgroupProps}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905:mytable, setmytable51905:setmytable}= useContext(TotalContext) as TotalContextProps;
  const {mytable51905Props:mytableProps, setmytable51905Props:setmytableProps}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73:cujstomgroup, setcujstomgroup76a73:setcujstomgroup}= useContext(TotalContext) as TotalContextProps;
  const {cujstomgroup76a73Props:cujstomgroupProps, setcujstomgroup76a73Props:setcujstomgroupProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget42e8e:customwidget, setcustomwidget42e8e:setcustomwidget}= useContext(TotalContext) as TotalContextProps;
  const {custombuttonebe16:custombutton, setcustombuttonebe16:setcustombutton}= useContext(TotalContext) as TotalContextProps;
  const {customradiobutton97209:customradiobutton, setcustomradiobutton97209:setcustomradiobutton}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67e:hierarchytable, sethierarchytable3b67e:sethierarchytable}= useContext(TotalContext) as TotalContextProps;
  const {hierarchytable3b67eProps:hierarchytableProps, sethierarchytable3b67eProps:sethierarchytableProps}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `12 / 14`,gridRow: `50 / 60`, gap:``, height: `100%`, overflow: 'auto'}} >
      <div className='text-center text-2xl font-bold text-gray-900'>
          No custom fileName Found
      </div>
        
    </div>
  )
}

export default CustomWidgetcustomwidget ;
