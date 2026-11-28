
    'use client'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom';
import { useGlobal } from '@/context/GlobalContext';
import { AxiosService } from '@/app/components/axiosService';

const ForNotFound = (props: any) => {
    const { token } = useGlobal();
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const markerRef = useRef<HTMLSpanElement>(null);
    const [portalHost, setPortalHost] = useState<HTMLElement | null>(null);
    const agent_code = props?.withdraw_cash_details_sub_group?.withdraw_cash_agent_till_code_combobox;

    // This widget's own grid cell is tiny (inside the left form card).
    // Render the cards into the outer details group grid instead, in its empty right-hand columns.
    // marker -> widget cell -> details_sub_group grid -> details_group grid
    useEffect(() => {
        const host = markerRef.current?.parentElement?.parentElement?.parentElement ?? null;
        setPortalHost(host);
    }, []);

    const fetchData = async () => {
        if (!agent_code) {
            setRecords([]);
            return;
        }
        setLoading(true);
        try {
            const api_paginationData: any = await AxiosService.post(
                '/UF/pagination',
                {
                    key: "CK:CT005:FNGK:AFP:FNK:DF-DST:CATK:VPP:AFGK:TPS:AFK:cashInAgentNameBindQuery:AFVK:v1:",
                    page: 1,
                    count: 10,
                    searchFilter: { agent_code }
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            console.log("🚀 ~ fetchData ~ api_paginationData:", api_paginationData.data.records)
            setRecords(api_paginationData?.data?.records ?? []);
        } catch (error) {
            console.error("fetchData error:", error);
            setRecords([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [agent_code]);

    const renderBody = () => {
        if (loading) {
            return <div className='text-center text-gray-500 p-4'>Loading...</div>;
        }
        if (!records.length) {
            return null;
        }
        return (
            <div className='flex flex-col gap-3 w-full'>
                {records.map((record: any, index: number) => {
                    const name = [record?.legal_name, record?.last_name].filter(Boolean).join(' ') || '-';
                    const subLine = [`${record.physical_address}, ${record.town}`, record?.agent_code ? `Till ${record.agent_code}` : null]
                        .filter(Boolean)
                        .join(' · ');
                    return (
                        <div
                            key={record?.agent_code ?? index}
                            className='w-full rounded-lg px-5 py-5 flex flex-col justify-center gap-1'
                            style={{ backgroundColor: '#E3F2E8', border: '1px solid #C5E3D0', minHeight: '90px' }}
                        >
                            <div className='text-lg font-bold text-gray-900'>{name}</div>
                            <div className='text-base font-semibold text-gray-800'>{subLine || '-'}</div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const body = renderBody();

    return (
        <>
            <span ref={markerRef} style={{ display: 'none' }} />
            {portalHost && body &&
                createPortal(
                    <div
                        style={{ gridColumn: '15 / 25', gridRow: '1 / 79', overflow: 'auto', paddingLeft: '8px' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {body}
                    </div>,
                    portalHost
                )}
        </>
    )
}
export default ForNotFound
  
