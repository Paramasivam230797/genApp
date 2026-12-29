# Document View Tracking

Shows a list of documents, records which ones the user has opened, and flags the screen as invalid until every document has been opened. The Save button can use that flag to stop a submission to the checker.

## The two files

| File | Role |
|---|---|
| `UF/app/menu_v1/Groupgroup/documentViewTracking.tsx` | **Control.** Specific to this screen. Gets the documents, says which field is which, and sets the validation flag. |
| `UF/components/documentViewTracking.tsx` | **Component.** Reusable. Draws the list, opens the document popup and tracks what was opened. It knows nothing about the API or the screen. |

This is the same split as `ProcessingTimeLinenewtimeline.tsx` (control) and `ProcessingTimeLine.tsx` (component).

```
Groupgroup.tsx
  └─ Control      documents, fieldMap, viewerName ──►  Component
                  ◄── onViewStatusChange({ total, viewed, allViewed })
       │
       └─► validate.processingTimeLine_v1.documentviewtracking  ──►  Buttonsave.tsx (check not added yet)
```

## Current status

- `USE_SAMPLE_DOCUMENTS` is `true`, so the screen shows six sample documents and ignores real data.
- `CONTROL_ID` is a placeholder until Torus assigns a real node id.
- The control sets the validation flag, but `Buttonsave.tsx` does not check it yet, so **Save is not blocked**.
- `Groupgroup.tsx` always renders the control. It does not check `allowedControls`.

See [Going live](#going-live) for the remaining steps.

## What the user sees

1. The header shows "Documents" and a count such as "1 of 6 opened".
2. Each card shows the document name, a details line (`category · description`), its status and a **View** button.
3. **View** opens the document in a popup, using the existing `DocumentViewer`.
4. Once the document is displayed, its status changes.

| Status | Meaning |
|---|---|
| Not opened | The document has not been displayed yet. |
| ✓ Opened by {user} · 28 Dec · 15:20 | It was displayed. The time is the first opening; reopening does not change it. |
| Failed to load | The file is missing or could not be displayed. Clicking View tries again. |
| File unavailable | The record has no file URL, so View is disabled. |

## Control: `app/menu_v1/Groupgroup/documentViewTracking.tsx`

### Settings at the top of the file

| Constant | Purpose |
|---|---|
| `GROUP_ID` | Torus id of the group. |
| `CONTROL_ID` | Torus id of this control. Currently a placeholder. |
| `REFERENCE_FIELD` | Field used to fetch only the documents of the selected record (`reference_id`). |
| `FIELDMAP` | Maps the component's fields to the names in the data. |
| `USE_SAMPLE_DOCUMENTS` | `true` for sample data, `false` for real data. |
| `SAMPLE_DOCUMENTS` | The sample records. Their `docs` field holds the control name; no code reads it. |

### Field mapping

| Component field | Data field | Used for |
|---|---|---|
| `id` | `attachment_id` | Tracking the status. Must be unique per document. |
| `name` | `doc_name` | Card and popup title. |
| `url` | `url` | The file to open. |
| `fileType` | `doc_type` | Choosing how to display the file. |
| `category` | `category` | First part of the details line. |
| `description` | `doc_group` | Second part of the details line. |

If the data uses other names, change only the right-hand values in `FIELDMAP`. Nested fields can be written as a path, such as `file.url`.

### Where the documents come from

The first match is used:

1. `SAMPLE_DOCUMENTS`, when `USE_SAMPLE_DOCUMENTS` is `true`.
2. `group793ca.documentviewtracking`, when it is an array.
3. The `/UF/pagination` API. Every page is loaded up front, so that documents further down the list are counted too.

### Validation flag

The control writes to `validate.processingTimeLine_v1.documentviewtracking`:

- **`true`** (not ready to save): documents are loading, failed to load, or are not all opened.
- **`undefined`** (ready to save): every document was opened, or the list is empty.

`Buttonsave` clears this screen's flags when it unmounts, so the control watches the flag and sets it again if needed.

## Component: `components/documentViewTracking.tsx`

### Props

| Prop | Purpose |
|---|---|
| `documents` | Records to list. Required. |
| `fieldMap` | Field names in those records. Defaults to `id`, `name`, `url`, `fileType`, `category`, `description`. |
| `viewerName` | Name shown in "Opened by …". |
| `onViewStatusChange` | Called with `{ total, viewed, allViewed }` on mount and when those values change. |
| `isLoading`, `errorMessage`, `onRetry` | Loading spinner, error text and Retry button. |
| `title` | Header text. |
| `timeFormat` | dayjs format of the opened time. Default `DD MMM · HH:mm`. |
| `needTooltip`, `tooltipProps`, `headerText`, `headerPosition`, `className` | Passed to `CommonHeaderAndTooltip`, as in other components. |

### Main parts

| Part | What it does |
|---|---|
| `resolveMime` | Finds the file type from the type field, then the name's extension, then the URL's extension. |
| `resolveUrl` | Uses full URLs as they are and adds the CDN address to relative paths. |
| `PageThumbnail` | Draws the small page icon. It is not a preview of the file. |
| `TrackedViewer` | Wraps `DocumentViewer` and reports whether the file was displayed. |
| `DocumentViewTracking` | Draws the list and popup, and keeps the opened and failed statuses. |

### How "opened" is decided

Clicking View is not enough; the document must actually be displayed. `DocumentViewer` does not report this, so `TrackedViewer` watches what it draws:

- **Images:** the image's `load` or `error` event.
- **PDF, Word, Excel, CSV and text:** the content appearing on screen, plus a request confirming that the file exists.
- **Files shown in an iframe:** the iframe's `load` event, plus the same request.

If the popup is closed before the document appears, it is not counted as opened.

Two things to keep in mind when editing this code:

- **Keep `useLayoutEffect` in `TrackedViewer`.** With `useEffect`, a fast image can load before the listeners are attached, and its status stays "Not opened".
- **Check the selectors if `DocumentViewer` changes.** `VIEWER_ERROR`, `VIEWER_IMAGE`, `VIEWER_WORD` and `hasRenderedContent` depend on its HTML and class names.

## Going live

1. Add the control in Torus and replace `CONTROL_ID` with its real id.
2. Make sure the data has a unique id, a document name and a file URL. Update `FIELDMAP` and `REFERENCE_FIELD` to match.
3. Set `USE_SAMPLE_DOCUMENTS` to `false`.
4. In `Groupgroup.tsx`, render the control only when it is allowed:

   ```tsx
   {allowedControls.includes("documentviewtracking") ? <DocumentViewTrackingControl encryptionFlagCompData={encryptionFlagCompData} controlData={controlData} /> : <div></div>}
   ```

5. Make sure `Groupgroup.tsx` renders the Save button, which is not on the screen at the moment.
6. In `Buttonsave.tsx`, add this to `handleClick`, directly after `if (!showModal && preloadDone.current) return;`:

   ```tsx
   if (validateRef.current?.processingTimeLine_v1?.documentviewtracking) {
     toast(keyset('Please view all the documents before submitting them to the checker.'), 'danger');
     return;
   }
   ```

## Known limits

- The opened status is kept in memory only. Reloading the page resets it, and nothing is saved to the database.
- The check runs only in the browser. If viewing is a compliance requirement, the server must enforce it too.
- A document that cannot be displayed never counts as opened, so it will keep Save blocked.
- TIFF and `.uv` files, dark mode and real Torus data have not been tested.

## Troubleshooting

| Problem | Check |
|---|---|
| Real documents do not appear | `USE_SAMPLE_DOCUMENTS` is `false`. |
| "The document source is not configured." | `CONTROL_ID` matches Torus, and the control has a data source mapped. |
| "Untitled document" or "File unavailable" | The `name` and `url` entries in `FIELDMAP` match the data. |
| "Failed to load" | The file URL opens in the browser. For files other than images, the file server must also allow requests from the app (CORS). |
| Save is not blocked | The check in step 6 has been added to `Buttonsave.tsx`. |
