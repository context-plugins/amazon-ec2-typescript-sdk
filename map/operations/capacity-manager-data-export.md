<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityManagerDataExport — operations

Accessor: `client.capacityManagerDataExport` · Source: `src/resources/capacity-manager-data-export.ts` · 3 operations · Request types: namespace `CapacityManagerDataExport`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCapacityManagerDataExport

- **Signature**: `createCapacityManagerDataExport(request: CapacityManagerDataExport.CreateCapacityManagerDataExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityManagerDataExport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityManagerDataExport.CreateCapacityManagerDataExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityManagerDataExportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityManagerDataExportRequest` | `actionCreateCapacityManagerDataExportRequestSchema` | `src/models/action-create-capacity-manager-data-export-request.ts` |

### deleteCapacityManagerDataExport

- **Signature**: `deleteCapacityManagerDataExport(request: CapacityManagerDataExport.DeleteCapacityManagerDataExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteCapacityManagerDataExport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityManagerDataExport.DeleteCapacityManagerDataExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteCapacityManagerDataExportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteCapacityManagerDataExportRequest` | `actionDeleteCapacityManagerDataExportRequestSchema` | `src/models/action-delete-capacity-manager-data-export-request.ts` |

### describeCapacityManagerDataExports

- **Signature**: `describeCapacityManagerDataExports(request: CapacityManagerDataExport.DescribeCapacityManagerDataExportsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityManagerDataExports`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityManagerDataExport.DescribeCapacityManagerDataExportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityManagerDataExportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityManagerDataExportsRequest` | `actionDescribeCapacityManagerDataExportsRequestSchema` | `src/models/action-describe-capacity-manager-data-exports-request.ts` |

