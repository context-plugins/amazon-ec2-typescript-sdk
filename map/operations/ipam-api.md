<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamApi — operations

Accessor: `client.ipamApi` · Source: `src/resources/ipam-api.ts` · 4 operations · Request types: namespace `IpamApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpam

- **Signature**: `createIpam(request: IpamApi.CreateIpamRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpam`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamApi.CreateIpamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamRequest` | `actionCreateIpamRequestSchema` | `src/models/action-create-ipam-request.ts` |

### deleteIpam

- **Signature**: `deleteIpam(request: IpamApi.DeleteIpamRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpam`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamApi.DeleteIpamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamRequest` | `actionDeleteIpamRequestSchema` | `src/models/action-delete-ipam-request.ts` |

### describeIpams

- **Signature**: `describeIpams(request: IpamApi.DescribeIpamsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpams`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamApi.DescribeIpamsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamsRequest` | `actionDescribeIpamsRequestSchema` | `src/models/action-describe-ipams-request.ts` |

### modifyIpam

- **Signature**: `modifyIpam(request: IpamApi.ModifyIpamRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpam`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamApi.ModifyIpamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamRequest` | `actionModifyIpamRequestSchema` | `src/models/action-modify-ipam-request.ts` |

