
    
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
    const cash_recevide_from_cus_text = props?.details_sub_group?.cash_recevide_from_cus_text;

    // This widget's own grid cell is tiny (inside the left form card).
    // Render the cards into the outer details group grid instead, in its empty right-hand columns.
    // marker -> widget cell -> details_sub_group grid -> details_group grid
    useEffect(() => {
        const host = markerRef.current?.parentElement?.parentElement?.parentElement ?? null;
        setPortalHost(host);
    }, []);

    const fetchData = async () => {
        if (!cash_recevide_from_cus_text) {
            setRecords([]);
            return;
        }
        setLoading(true);
        try {
            const api_eventemitterData: any = await AxiosService.post(
                '/te/eventEmitter',
                {
                    "key": "CK:CT005:FNGK:AF:FNK:PF-PFD:CATK:VPP:AFGK:TPS:AFK:cashRecivedcustChargeDetail:AFVK:v1:",
                    "nodeId": "561486129fd14fba8abc8a8146afd5b0",
                    "nodeName": "humantasknode",
                    "nodeType": "humantasknode",
                    "nodeVersion": "v1",
                    "inMemory": "true",
                    "rollback": "false",
                    "enableBulk": false,
                    "data": [{
                        "cash_recevide_from_cus_text":cash_recevide_from_cus_text
                    }],
                    "event": "humantasknode_initiated",
                    "sourceId": "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1|3503be10937548189fb09353e091cc92/0e4cdfe0bee04c0aaf188c5ec46f5dc8/0e4cdfe0bee04c0aaf188c5ec46f5dc8.1.1|0e4cdfe0bee04c0aaf188c5ec46f5dc8.1.1.1",
                    "controlName": "cash_recevide_from_cus_text",
                    "lock": {
                        "lockMode": "",
                        "name": "",
                        "ttl": ""
                    }
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            console.log("🚀 ~ fetchData ~ api_paginationData:", api_eventemitterData.data.records)
            setRecords(api_eventemitterData?.data?.records ?? []);
        } catch (error) {
            console.error("fetchData error:", error);
            setRecords([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [cash_recevide_from_cus_text]);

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
                    const name = [record?.first_name, record?.last_name].filter(Boolean).join(' ') || '-';
                    const subLine = [record?.cash_recevide_from_cus_text, record?.tier].filter(Boolean).join(' · ');
                    return (
                        <div
                            key={record?.cash_recevide_from_cus_text ?? index}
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
  
