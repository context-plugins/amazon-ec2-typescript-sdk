<!-- Generated file — do not edit; regenerated with the SDK. -->

# SnapshotApi — operations

Accessor: `client.snapshotApi` · Source: `src/resources/snapshot-api.ts` · 7 operations · Request types: namespace `SnapshotApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSnapshot

- **Signature**: `createSnapshot(request: SnapshotApi.CreateSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.CreateSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSnapshotRequest` | `actionCreateSnapshotRequestSchema` | `src/models/action-create-snapshot-request.ts` |

### createSnapshots

- **Signature**: `createSnapshots(request: SnapshotApi.CreateSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSnapshots`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.CreateSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSnapshotsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSnapshotsRequest` | `actionCreateSnapshotsRequestSchema` | `src/models/action-create-snapshots-request.ts` |

### deleteSnapshot

- **Signature**: `deleteSnapshot(request: SnapshotApi.DeleteSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.DeleteSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSnapshotRequest` | `actionDeleteSnapshotRequestSchema` | `src/models/action-delete-snapshot-request.ts` |

### describeSnapshots

- **Signature**: `describeSnapshots(request: SnapshotApi.DescribeSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSnapshots`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.DescribeSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSnapshotsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSnapshotsRequest` | `actionDescribeSnapshotsRequestSchema` | `src/models/action-describe-snapshots-request.ts` |

### importSnapshot

- **Signature**: `importSnapshot(request: SnapshotApi.ImportSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.ImportSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportSnapshotRequest` | `actionImportSnapshotRequestSchema` | `src/models/action-import-snapshot-request.ts` |

### listSnapshotsInRecycleBin

- **Signature**: `listSnapshotsInRecycleBin(request: SnapshotApi.ListSnapshotsInRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListSnapshotsInRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.ListSnapshotsInRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListSnapshotsInRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListSnapshotsInRecycleBinRequest` | `actionListSnapshotsInRecycleBinRequestSchema` | `src/models/action-list-snapshots-in-recycle-bin-request.ts` |

### restoreSnapshotFromRecycleBin

- **Signature**: `restoreSnapshotFromRecycleBin(request: SnapshotApi.RestoreSnapshotFromRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreSnapshotFromRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotApi.RestoreSnapshotFromRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreSnapshotFromRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreSnapshotFromRecycleBinRequest` | `actionRestoreSnapshotFromRecycleBinRequestSchema` | `src/models/action-restore-snapshot-from-recycle-bin-request.ts` |

