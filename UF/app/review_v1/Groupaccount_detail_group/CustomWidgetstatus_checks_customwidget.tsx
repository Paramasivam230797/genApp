'use client'
import React, { useState,useContext,useEffect } from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import InspectIQ from '@/app/utils/InspectIQ.png';
import { Tooltip } from '@/components';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
//////////


const CustomWidgetstatus_checks_customwidget = ({encryptionFlagCompData,controlData}:any) => {
  const {review_mani_group5c4b1:review_mani_group, setreview_mani_group5c4b1:setreview_mani_group}= useContext(TotalContext) as TotalContextProps;
  const {review_mani_group5c4b1Props:review_mani_groupProps, setreview_mani_group5c4b1Props:setreview_mani_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91d:account_detail_group, setaccount_detail_group5d91d:setaccount_detail_group}= useContext(TotalContext) as TotalContextProps;
  const {account_detail_group5d91dProps:account_detail_groupProps, setaccount_detail_group5d91dProps:setaccount_detail_groupProps}= useContext(TotalContext) as TotalContextProps;
  const {account_text5b1a1:account_text, setaccount_text5b1a1:setaccount_text}= useContext(TotalContext) as TotalContextProps;
  const {account_nodf7f1:account_no, setaccount_nodf7f1:setaccount_no}= useContext(TotalContext) as TotalContextProps;
  const {cust_name6acd2:cust_name, setcust_name6acd2:setcust_name}= useContext(TotalContext) as TotalContextProps;
  const {divider42bd0:divider, setdivider42bd0:setdivider}= useContext(TotalContext) as TotalContextProps;
  const {state_code0774d:state_code, setstate_code0774d:setstate_code}= useContext(TotalContext) as TotalContextProps;
  const {venue_namea8b91:venue_name, setvenue_namea8b91:setvenue_name}= useContext(TotalContext) as TotalContextProps;
  const {status_checks_customwidget645d2:status_checks_customwidget, setstatus_checks_customwidget645d2:setstatus_checks_customwidget}= useContext(TotalContext) as TotalContextProps;
  const {ready_for_attorney_review_text9b85d:ready_for_attorney_review_text, setready_for_attorney_review_text9b85d:setready_for_attorney_review_text}= useContext(TotalContext) as TotalContextProps;
  
  return (
    <div className="" style={{gridColumn: `22 / 24`,gridRow: `11 / 21`, gap:``, height: `100%`, overflow: 'auto'}} >
      <div className='text-center text-2xl font-bold text-gray-900'>
          No custom fileName Found
      </div>
        
    </div>
  )
}

export default CustomWidgetstatus_checks_customwidget ;
