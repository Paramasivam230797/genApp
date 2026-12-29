'use client'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  DocumentFieldMap,
  DocumentRecord,
  DocumentViewStatus,
  DocumentViewTracking,
  LoadedDocument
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
import { getPublicEnv } from '@/app/components/public-env';

const GROUP_ID = 'e1b3172d0b2e4876874ba1227fc8c320';
// TODO: replace with the node id Torus assigns to this control.
const CONTROL_ID = '40ae21f797a94e2cb5be16c5e98d3f85';
// Document field that holds the id of the record selected in the group.
const REFERENCE_FIELD = 'reference_id';

const FIELDMAP: Partial<DocumentFieldMap> = {
  "name": "name",
  "category": "code",
  "url": "type",
  "description": "parentcode",
};

const USE_SAMPLE_DOCUMENTS = false;

const SAMPLE_DOCUMENTS: DocumentRecord[] = [];

const onlyRecords = (records: any[]): DocumentRecord[] =>
  records.filter((record) => record && typeof record === 'object' && !Array.isArray(record));

const DocumentViewTrackingdocumentviewtracking = ({ encryptionFlagCompData, controlData }: any) => {
  const { token } = useGlobal();
  const decodedTokenObj: any = decodeToken(token);
  const viewerName: string =
    [decodedTokenObj?.firstName, decodedTokenObj?.lastName].filter(Boolean).join(' ') ||
    decodedTokenObj?.users ||
    decodedTokenObj?.loginId ||
    '';
  const { validate, setValidate, group8c320, group8c320Props,validateRefetch } = useContext(TotalContext) as TotalContextProps;
  const keyset = i18n.keyset('language');
  const toast = useInfoMsg();
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [viewStatus, setViewStatus] = useState<DocumentViewStatus | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [loadMoreError, setLoadMoreError] = useState<string>('');
  const currentPageRef = useRef<number>(1);
  const loadingMoreRef = useRef<boolean>(false);
  // Changes whenever the list is reloaded, so a page requested for the old list is dropped
  const listIdRef = useRef<number>(0);

  // Documents already placed in the group state are used without an API call
  const groupValue = group8c320?.documentviewtracking;
  const groupDocuments = USE_SAMPLE_DOCUMENTS ? SAMPLE_DOCUMENTS : groupValue;
  const referenceId = Array.isArray(groupValue) ? undefined : groupValue;
  const filterProps = group8c320Props?.filterProps;

  const fetchPage = async (page: number): Promise<{ records: DocumentRecord[]; hasMore: boolean }> => {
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
      page,
      count,
      searchFilter: referenceId ? { [REFERENCE_FIELD]: referenceId } : {},
    };
    if (filterdata?.some((item: any) => item != null && Object.prototype.hasOwnProperty.call(item, 'group8c320'))) {
      body.filterData = filterProps || [];
    }
    if (encryptionFlagCompData?.flag) {
      body.dpdKey = encryptionFlagCompData.dpd;
      body.method = encryptionFlagCompData.method;
    }

    const response: any = await AxiosService.post('/UF/pagination', body, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    const records: any[] = response?.data?.records || [];
    // totalRecords is not used: without a total from the source, the API returns the page's own size
    return { records: onlyRecords(records), hasMore: records.length >= count };
  };

  useEffect(() => {
    const listId = ++listIdRef.current;
    currentPageRef.current = 1;
    loadingMoreRef.current = false;
    setIsLoadingMore(false);
    setLoadMoreError('');
    setErrorMessage('');
    if (Array.isArray(groupDocuments)) {
      setDocuments(onlyRecords(groupDocuments));
      setHasMore(false);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setHasMore(true);
    setDocuments([]);
    fetchPage(1)
      .then((result) => {
        if (listId !== listIdRef.current) return;
        setDocuments(result.records);
        setHasMore(result.hasMore);
      })
      .catch((err: any) => {
        if (listId === listIdRef.current) setErrorMessage(getErrorMessage(err));
      })
      .finally(() => {
        if (listId === listIdRef.current) setIsLoading(false);
      });
    return () => {
      listIdRef.current++;
    };
  }, [groupDocuments, referenceId, filterProps, controlData, token, retryCount]);

  const loadMore = async () => {
    if (!hasMore || isLoading || loadingMoreRef.current) return;
    const listId = listIdRef.current;
    const nextPage = currentPageRef.current + 1;
    loadingMoreRef.current = true;
    setIsLoadingMore(true);
    setLoadMoreError('');
    try {
      const result = await fetchPage(nextPage);
      if (listId !== listIdRef.current) return;
      currentPageRef.current = nextPage;
      setDocuments((prev) => [...prev, ...result.records]);
      setHasMore(result.hasMore);
    } catch (err: any) {
      if (listId === listIdRef.current) setLoadMoreError(getErrorMessage(err));
    } finally {
      if (listId === listIdRef.current) {
        loadingMoreRef.current = false;
        setIsLoadingMore(false);
      }
    }
  };

  // Same steps as DocumentViewer: the record id gives the stored url, which is then
  // downloaded from DFS.
  const loadDocument = async (recordId: string): Promise<LoadedDocument> => {
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    };
    const urlResponse: any = await AxiosService.post('/UF/getUrlByVgphstdmId', { id: recordId }, { headers });
    const documentUrl: string = urlResponse?.data?.url || '';
    const dfsPath = `${getPublicEnv('NEXT_PUBLIC_DFS_BUCKETNAME')}/${getPublicEnv('NEXT_PUBLIC_DFS_PATH')}`;
    if (!documentUrl.includes(dfsPath)) {
      throw new Error(`The url of document ${recordId} is not in DFS`);
    }

    const body: any = { id: documentUrl, context: 'documentviewtracking', enableEncryption: false };
    if (encryptionFlagCompData?.flag) {
      body.dpdKey = encryptionFlagCompData.dpd;
      body.method = encryptionFlagCompData.method;
    }
    const fileResponse: any = await AxiosService.post('/UF/getDFS', body, { responseType: 'blob', headers });
    return {
      blob: new Blob([fileResponse.data], {
        type: fileResponse.headers?.['content-type'] || fileResponse.data.type
      }),
      fileName: documentUrl.split('/').pop() || ''
    };
  };

  // Buttonsave stops the save when any entry of validate.processingTimeLine_v1 is
  // 'invalid'. The entry stays 'invalid' while the documents are loading or failed
  // to load, since they cannot have been viewed.
  // It also stays 'invalid' while there are more documents to load: the ones further
  // down the list have not been viewed either.
  // The total is compared because the reported status trails a new list by one render.
  const isInvalid =
    isLoading || !!errorMessage || hasMore || !viewStatus?.allViewed || viewStatus.total !== documents.length;
  const currentFlag = validate?.documentViewTracking_v1?.documentviewtracking;
  const setInvalidFlag = useCallback((flag: 'invalid' | undefined) => {
    setValidate((pre: any) => ({
      ...pre,
      documentViewTracking_v1: { ...pre?.documentViewTracking_v1, documentviewtracking: flag }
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
    <div className="" style={{ gridColumn: `3 / 23`, gridRow: `31 / 243`, gap: ``, height: `100%` }}>
      <DocumentViewTracking
        documents={documents}
        fieldMap={FIELDMAP}
        loadDocument={loadDocument}
        viewerName={viewerName}
        title={keyset('Document View Tracking')}
        className='h-full '
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={() => setRetryCount((count) => count + 1)}
        onViewStatusChange={setViewStatus}
        headerPosition='top'
        headerText="Document Check"
        onLoadMore={loadMore}
        isLoadingMore={isLoadingMore}
        hasMore={hasMore}
        loadMoreError={loadMoreError}
      />
    </div>
  );
};

export default DocumentViewTrackingdocumentviewtracking;
