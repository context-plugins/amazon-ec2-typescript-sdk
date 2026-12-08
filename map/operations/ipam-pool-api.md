<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamPoolApi — operations

Accessor: `client.ipamPoolApi` · Source: `src/resources/ipam-pool-api.ts` · 4 operations · Request types: namespace `IpamPoolApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamPool

- **Signature**: `createIpamPool(request: IpamPoolApi.CreateIpamPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolApi.CreateIpamPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamPoolRequest` | `actionCreateIpamPoolRequestSchema` | `src/models/action-create-ipam-pool-request.ts` |

### deleteIpamPool

- **Signature**: `deleteIpamPool(request: IpamPoolApi.DeleteIpamPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolApi.DeleteIpamPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamPoolRequest` | `actionDeleteIpamPoolRequestSchema` | `src/models/action-delete-ipam-pool-request.ts` |

### describeIpamPools

- **Signature**: `describeIpamPools(request: IpamPoolApi.DescribeIpamPoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamPools`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolApi.DescribeIpamPoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamPoolsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamPoolsRequest` | `actionDescribeIpamPoolsRequestSchema` | `src/models/action-describe-ipam-pools-request.ts` |

### modifyIpamPool

- **Signature**: `modifyIpamPool(request: IpamPoolApi.ModifyIpamPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolApi.ModifyIpamPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamPoolRequest` | `actionModifyIpamPoolRequestSchema` | `src/models/action-modify-ipam-pool-request.ts` |

