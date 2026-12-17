const getErrorMessage = (err: any) =>
  typeof err === 'string' ? err
  : err?.response?.data?.message
  ?? err?.response?.data?.errorMessage
  ?? err?.response?.data?.errorDetails?.message
  ?? err?.message
  ?? 'Something went wrong';
 
export default getErrorMessage;
 