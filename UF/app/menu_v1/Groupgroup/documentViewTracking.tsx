'use client'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  DocumentFieldMap,
  DocumentRecord,
  DocumentViewStatus,
  DocumentViewTracking
} from '@/components/documentViewTracking';
import { AxiosService } from '@/app/components/axiosService';
import decodeToken from '@/app/components/decodeToken';
import i18n from '@/app/components/i18n';
import { useInfoMsg } from '@/app/components/infoMsgHandler';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { useGlobal } from '@/context/GlobalContext';
import { api_paginationDto } from '@/app/interfaces/interfaces';
import filterdata from '@/context/filterdata.json';
import { getControlOrchestrationData } from '@/app/utils/Orchestration';
import getErrorMessage from '@/app/utils/errorMessage';

const GROUP_ID = 'fc40ffe4762649bca6f9a6a4047793ca';
// TODO: replace with the node id Torus assigns to this control.
const CONTROL_ID = 'documentviewtracking';
// Document field that holds the id of the record selected in the group.
const REFERENCE_FIELD = 'reference_id';

const FIELDMAP: Partial<DocumentFieldMap> = {
  id: 'attachment_id',
  name: 'doc_name',
  url: 'url',
  fileType: 'doc_type',
  category: 'category',
  description: 'doc_group',
};

// TODO: sample data for now. Set to false to load the real documents.
const USE_SAMPLE_DOCUMENTS = true;

/** A one-page picture with the document's name, so View works without real files. */
const samplePage = (name: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="#ffffff" stroke="#d1d5db"/><text x="300" y="380" font-family="sans-serif" font-size="32" text-anchor="middle" fill="#111827">${name}</text><text x="300" y="425" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#6b7280">Sample document</text></svg>`
  )}`;

// `docs` holds the name of the control the document belongs to.
const SAMPLE_DOCUMENTS: DocumentRecord[] = [
  { docs: 'documentviewtracking', attachment_id: '1', doc_name: 'PAN card', category: 'KYC', doc_group: 'iPad camera', doc_type: 'image/svg+xml', url: samplePage('PAN card') },
  { docs: 'documentviewtracking', attachment_id: '2', doc_name: 'Aadhaar card', category: 'KYC', doc_group: 'iPad camera', doc_type: 'image/svg+xml', url: samplePage('Aadhaar card') },
  { docs: 'documentviewtracking', attachment_id: '3', doc_name: 'Application form', category: 'Auto-filled from iPad', doc_group: 'on-screen signature', doc_type: 'image/svg+xml', url: samplePage('Application form') },
  { docs: 'documentviewtracking', attachment_id: '4', doc_name: 'Bank statement', category: 'Income', doc_group: 'iPad camera', doc_type: 'image/svg+xml', url: samplePage('Bank statement') },
  { docs: 'documentviewtracking', attachment_id: '5', doc_name: 'Income proof', category: 'Income', doc_group: 'iPad camera', doc_type: 'image/svg+xml', url: samplePage('Income proof') },
  { docs: 'documentviewtracking', attachment_id: '6', doc_name: 'Address proof', category: 'KYC', doc_group: 'iPad camera', doc_type: 'image/svg+xml', url: samplePage('Address proof') },
];

const onlyRecords = (records: any[]): DocumentRecord[] =>
  records.filter((record) => record && typeof record === 'object' && !Array.isArray(record));

const DocumentViewTrackingControl = ({ encryptionFlagCompData, controlData }: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const viewerName: string =
    [decodedTokenObj?.firstName, decodedTokenObj?.lastName].filter(Boolean).join(' ') ||
    decodedTokenObj?.users ||
    decodedTokenObj?.loginId ||
    '';
  const keyset = i18n.keyset('language');
  const toast = useInfoMsg();
  const { group793ca, group793caProps, validate, setValidate, validateRefetch } = useContext(TotalContext) as TotalContextProps;
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [viewStatus, setViewStatus] = useState<DocumentViewStatus | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Documents already placed in the group state are used without an API call
  const groupDocuments = USE_SAMPLE_DOCUMENTS ? SAMPLE_DOCUMENTS : group793ca?.documentviewtracking;
  const referenceId = Array.isArray(group793ca?.id) ? undefined : group793ca?.id;
  const filterProps = group793caProps?.filterProps;
  const encryptionFlag: boolean = encryptionFlagCompData?.flag || false;
  const encryptionDpd: string = encryptionFlagCompData?.dpd;
  const encryptionMethod: string = encryptionFlagCompData?.method;

  // Every page is loaded up front: Save has to account for all documents,
  // not only the ones scrolled into view.
  const fetchAllDocuments = async (isCancelled: () => boolean): Promise<DocumentRecord[]> => {
    const orchestrationData: any = getControlOrchestrationData(controlData, GROUP_ID, CONTROL_ID)?.data;
    const sourceKey: string | undefined = orchestrationData?.mapper?.[0]?.sourceKey?.[0]?.split('|')[0];
    if (orchestrationData?.error || !sourceKey) {
      throw new Error(
        orchestrationData?.errorDetails?.message || keyset('The document source is not configured.')
      );
    }

    const count = Number(orchestrationData?.action?.pagination?.count) || 10;
    const body: api_paginationDto = {
      key: `${sourceKey}:`
        .replace(':AFC:', ':AFCP:')
        .replace(':AF:', ':AFP:')
        .replace(':DF-DFD:', ':DF-DST:'),
      page: 1,
      count,
      searchFilter: referenceId ? { [REFERENCE_FIELD]: referenceId } : {},
    };
    if (filterdata?.some((item: any) => item != null && Object.prototype.hasOwnProperty.call(item, 'group793ca'))) {
      body.filterData = filterProps || [];
    }
    if (encryptionFlag) {
      body['dpdKey'] = encryptionDpd;
      body['method'] = encryptionMethod;
    }

    const records: DocumentRecord[] = [];
    for (let page = 1; !isCancelled(); page++) {
      const response: any = await AxiosService.post('/UF/pagination', { ...body, page }, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });
      const pageRecords: DocumentRecord[] = response?.data?.records || [];
      records.push(...pageRecords);
      const totalRecords = response?.data?.totalRecords;
      const isLastPage = typeof totalRecords === 'number'
        ? page * count >= totalRecords
        : pageRecords.length < count;
      if (isLastPage) break;
    }
    return records;
  };

  useEffect(() => {
    let cancelled = false;
    setErrorMessage('');
    if (Array.isArray(groupDocuments)) {
      setDocuments(onlyRecords(groupDocuments));
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setDocuments([]);
    fetchAllDocuments(() => cancelled)
      .then((records) => {
        if (!cancelled) setDocuments(onlyRecords(records));
      })
      .catch((err: any) => {
        if (!cancelled) setErrorMessage(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [groupDocuments, referenceId, filterProps, controlData, token, retryCount]);

  // Buttonsave stops the save when any entry of validate.processingTimeLine_v1 is
  // 'invalid'. The entry stays 'invalid' while the documents are loading or failed
  // to load, since they cannot have been viewed.
  // The total is compared because the reported status trails a new list by one render.
  const isInvalid =
    isLoading || !!errorMessage || !viewStatus?.allViewed || viewStatus.total !== documents.length;
  const currentFlag = validate?.processingTimeLine_v1?.documentviewtracking;
  const setInvalidFlag = useCallback((flag: 'invalid' | undefined) => {
    setValidate((pre: any) => ({
      ...pre,
      processingTimeLine_v1: { ...pre?.processingTimeLine_v1, documentviewtracking: flag }
    }));
  }, [setValidate]);

  // currentFlag is a dependency because Buttonsave wipes the screen's entries when it unmounts
  useEffect(() => {
    const flag = isInvalid ? 'invalid' : undefined;
    if (currentFlag !== flag) setInvalidFlag(flag);
  }, [isInvalid, currentFlag, setInvalidFlag]);

  useEffect(() => () => setInvalidFlag(undefined), [setInvalidFlag]);

  // Buttonsave toggles validateRefetch.value on every save, asking the controls to
  // validate. Its own message is generic, so the reason is shown from here.
  const lastValidateRequest = useRef(validateRefetch?.value);
  useEffect(() => {
    if (lastValidateRequest.current === validateRefetch?.value) return;
    lastValidateRequest.current = validateRefetch?.value;
    if (isInvalid) {
      toast(keyset('Please view all the documents before submitting them to the checker.'), 'danger');
    }
  }, [validateRefetch?.value, isInvalid]);

  return (
    <div className="" style={{gridColumn: `2 / 23`,gridRow: `1 / 300`, gap:``, height: `100%`, overflow: 'hidden'}} >
      <DocumentViewTracking
        documents={documents}
        fieldMap={FIELDMAP}
        viewerName={viewerName}
        title={keyset('Documents')}
        className='h-full'
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={() => setRetryCount((count) => count + 1)}
        onViewStatusChange={setViewStatus}
      />
    </div>
  );
};

export default DocumentViewTrackingControl;
