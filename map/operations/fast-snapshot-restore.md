<!-- Generated file — do not edit; regenerated with the SDK. -->

# FastSnapshotRestore — operations

Accessor: `client.fastSnapshotRestore` · Source: `src/resources/fast-snapshot-restore.ts` · 3 operations · Request types: namespace `FastSnapshotRestore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeFastSnapshotRestores

- **Signature**: `describeFastSnapshotRestores(request: FastSnapshotRestore.DescribeFastSnapshotRestoresRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFastSnapshotRestores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FastSnapshotRestore.DescribeFastSnapshotRestoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFastSnapshotRestoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFastSnapshotRestoresRequest` | `actionDescribeFastSnapshotRestoresRequestSchema` | `src/models/action-describe-fast-snapshot-restores-request.ts` |

### disableFastSnapshotRestores

- **Signature**: `disableFastSnapshotRestores(request: FastSnapshotRestore.DisableFastSnapshotRestoresRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableFastSnapshotRestores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FastSnapshotRestore.DisableFastSnapshotRestoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableFastSnapshotRestoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableFastSnapshotRestoresRequest` | `actionDisableFastSnapshotRestoresRequestSchema` | `src/models/action-disable-fast-snapshot-restores-request.ts` |

### enableFastSnapshotRestores

- **Signature**: `enableFastSnapshotRestores(request: FastSnapshotRestore.EnableFastSnapshotRestoresRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableFastSnapshotRestores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FastSnapshotRestore.EnableFastSnapshotRestoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableFastSnapshotRestoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableFastSnapshotRestoresRequest` | `actionEnableFastSnapshotRestoresRequestSchema` | `src/models/action-enable-fast-snapshot-restores-request.ts` |

