<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEndpointApi — operations

Accessor: `client.vpcEndpointApi` · Source: `src/resources/vpc-endpoint-api.ts` · 4 operations · Request types: namespace `VpcEndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcEndpoint

- **Signature**: `createVpcEndpoint(request: VpcEndpointApi.CreateVpcEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointApi.CreateVpcEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcEndpointRequest` | `actionCreateVpcEndpointRequestSchema` | `src/models/action-create-vpc-endpoint-request.ts` |

### deleteVpcEndpoints

- **Signature**: `deleteVpcEndpoints(request: VpcEndpointApi.DeleteVpcEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointApi.DeleteVpcEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcEndpointsRequest` | `actionDeleteVpcEndpointsRequestSchema` | `src/models/action-delete-vpc-endpoints-request.ts` |

### describeVpcEndpoints

- **Signature**: `describeVpcEndpoints(request: VpcEndpointApi.DescribeVpcEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointApi.DescribeVpcEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointsRequest` | `actionDescribeVpcEndpointsRequestSchema` | `src/models/action-describe-vpc-endpoints-request.ts` |

### modifyVpcEndpoint

- **Signature**: `modifyVpcEndpoint(request: VpcEndpointApi.ModifyVpcEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointApi.ModifyVpcEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointRequest` | `actionModifyVpcEndpointRequestSchema` | `src/models/action-modify-vpc-endpoint-request.ts` |

