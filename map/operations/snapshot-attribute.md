<!-- Generated file — do not edit; regenerated with the SDK. -->

# SnapshotAttribute — operations

Accessor: `client.snapshotAttribute` · Source: `src/resources/snapshot-attribute.ts` · 3 operations · Request types: namespace `SnapshotAttribute`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeSnapshotAttribute

- **Signature**: `describeSnapshotAttribute(request: SnapshotAttribute.DescribeSnapshotAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSnapshotAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotAttribute.DescribeSnapshotAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSnapshotAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSnapshotAttributeRequest` | `actionDescribeSnapshotAttributeRequestSchema` | `src/models/action-describe-snapshot-attribute-request.ts` |

### modifySnapshotAttribute

- **Signature**: `modifySnapshotAttribute(request: SnapshotAttribute.ModifySnapshotAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifySnapshotAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotAttribute.ModifySnapshotAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifySnapshotAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifySnapshotAttributeRequest` | `actionModifySnapshotAttributeRequestSchema` | `src/models/action-modify-snapshot-attribute-request.ts` |

### resetSnapshotAttribute

- **Signature**: `resetSnapshotAttribute(request: SnapshotAttribute.ResetSnapshotAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetSnapshotAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SnapshotAttribute.ResetSnapshotAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetSnapshotAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetSnapshotAttributeRequest` | `actionResetSnapshotAttributeRequestSchema` | `src/models/action-reset-snapshot-attribute-request.ts` |

