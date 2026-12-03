'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { Tooltip } from '@/components';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import CodeFileForNotFound   from './view_customwidgetCodeFileForNotFound'   
     
//////////


const CustomWidgetview_customwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {review_mani_group5c4b1:review_mani_group, setreview_mani_group5c4b1:setreview_mani_group}= useContext(TotalContext) as TotalContextProps;
  const {review_mani_group5c4b1Props:review_mani_groupProps, setreview_mani_group5c4b1Props:setreview_mani_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {view_customwidget59e45:view_customwidget, setview_customwidget59e45:setview_customwidget}= useContext(TotalContext) as TotalContextProps;
  const {mock_api_btn0b100:mock_api_btn, setmock_api_btn0b100:setmock_api_btn}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `1 / 25`,gridRow: `1 / 182`, gap:``, height: `100%`, overflow: 'auto'}} >
      <CodeFileForNotFound 
  review_mani_group={ review_mani_group}
  setreview_mani_group={setreview_mani_group}
  review_mani_groupProps={ review_mani_groupProps}
  setreview_mani_groupProps={setreview_mani_groupProps}
  view_customwidget={ view_customwidget}
  setview_customwidget={setview_customwidget}
  mock_api_btn={ mock_api_btn}
  setmock_api_btn={setmock_api_btn}
      />
    </div>
  )
}

export default CustomWidgetview_customwidget ;
