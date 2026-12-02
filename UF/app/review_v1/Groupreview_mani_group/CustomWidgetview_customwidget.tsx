'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { Tooltip } from '@/components';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
//////////


const CustomWidgetview_customwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {review_mani_group5c4b1:review_mani_group, setreview_mani_group5c4b1:setreview_mani_group}= useContext(TotalContext) as TotalContextProps;
  const {review_mani_group5c4b1Props:review_mani_groupProps, setreview_mani_group5c4b1Props:setreview_mani_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91d:account_detail_group, setaccount_detail_group5d91d:setaccount_detail_group}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91dProps:account_detail_groupProps, setaccount_detail_group5d91dProps:setaccount_detail_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {view_customwidget59e45:view_customwidget, setview_customwidget59e45:setview_customwidget}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `1 / 3`,gridRow: `44 / 54`, gap:``, height: `100%`, overflow: 'auto'}} >
      <div className='text-center text-2xl font-bold text-gray-900'>
          No custom fileName Found
      </div>
        
    </div>
  )
}

export default CustomWidgetview_customwidget ;
