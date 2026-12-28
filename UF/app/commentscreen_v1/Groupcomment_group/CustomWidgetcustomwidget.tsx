'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import CodeFilecommentscreen   from './customwidgetCodeFilecommentscreen'   
     

const CustomWidgetcustomwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {comment_groupdc9af:comment_group, setcomment_groupdc9af:setcomment_group}= useContext(TotalContext) as TotalContextProps;
  const {comment_groupdc9afProps:comment_groupProps, setcomment_groupdc9afProps:setcomment_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {textarea8373f:textarea, settextarea8373f:settextarea}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7b:dynamicactions, setdynamicactionsaac7b:setdynamicactions}= useContext(TotalContext) as TotalContextProps;
  const {dynamicactionsaac7bProps:dynamicactionsProps, setdynamicactionsaac7bProps:setdynamicactionsProps}= useContext(TotalContext) as TotalContextProps;
  const {customwidget8d825:customwidget, setcustomwidget8d825:setcustomwidget}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `2 / 4`,gridRow: `48 / 58`, gap:``, height: `100%`, overflow: 'auto'}} >
      <CodeFilecommentscreen 
  comment_group={ comment_group}
  setcomment_group={setcomment_group}
  comment_groupProps={ comment_groupProps}
  setcomment_groupProps={setcomment_groupProps}
  textarea={ textarea}
  settextarea={settextarea}
  dynamicactions={ dynamicactions}
  setdynamicactions={setdynamicactions}
  dynamicactionsProps={ dynamicactionsProps}
  setdynamicactionsProps={setdynamicactionsProps}
  customwidget={ customwidget}
  setcustomwidget={setcustomwidget}
      />
    </div>
  )
}

export default CustomWidgetcustomwidget ;
