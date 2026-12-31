export function mergeDataIntoArray(data:any) {
  if (!Array.isArray(data?.__multiSelectedData)) {
    return data
  }

  const { __multiSelectedData, ...mainData } = data

  return __multiSelectedData.map((item:any) => ({
    ...mainData,
    ...item
  }))
}
