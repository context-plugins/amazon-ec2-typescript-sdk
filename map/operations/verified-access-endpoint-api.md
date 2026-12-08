<!-- Generated file — do not edit; regenerated with the SDK. -->

# VerifiedAccessEndpointApi — operations

Accessor: `client.verifiedAccessEndpointApi` · Source: `src/resources/verified-access-endpoint-api.ts` · 4 operations · Request types: namespace `VerifiedAccessEndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVerifiedAccessEndpoint

- **Signature**: `createVerifiedAccessEndpoint(request: VerifiedAccessEndpointApi.CreateVerifiedAccessEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVerifiedAccessEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessEndpointApi.CreateVerifiedAccessEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVerifiedAccessEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVerifiedAccessEndpointRequest` | `actionCreateVerifiedAccessEndpointRequestSchema` | `src/models/action-create-verified-access-endpoint-request.ts` |

### deleteVerifiedAccessEndpoint

- **Signature**: `deleteVerifiedAccessEndpoint(request: VerifiedAccessEndpointApi.DeleteVerifiedAccessEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVerifiedAccessEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessEndpointApi.DeleteVerifiedAccessEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVerifiedAccessEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVerifiedAccessEndpointRequest` | `actionDeleteVerifiedAccessEndpointRequestSchema` | `src/models/action-delete-verified-access-endpoint-request.ts` |

### describeVerifiedAccessEndpoints

- **Signature**: `describeVerifiedAccessEndpoints(request: VerifiedAccessEndpointApi.DescribeVerifiedAccessEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVerifiedAccessEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessEndpointApi.DescribeVerifiedAccessEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVerifiedAccessEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVerifiedAccessEndpointsRequest` | `actionDescribeVerifiedAccessEndpointsRequestSchema` | `src/models/action-describe-verified-access-endpoints-request.ts` |

### modifyVerifiedAccessEndpoint

- **Signature**: `modifyVerifiedAccessEndpoint(request: VerifiedAccessEndpointApi.ModifyVerifiedAccessEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessEndpointApi.ModifyVerifiedAccessEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessEndpointRequest` | `actionModifyVerifiedAccessEndpointRequestSchema` | `src/models/action-modify-verified-access-endpoint-request.ts` |

