<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcPeeringConnectionApi — operations

Accessor: `client.vpcPeeringConnectionApi` · Source: `src/resources/vpc-peering-connection-api.ts` · 5 operations · Request types: namespace `VpcPeeringConnectionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptVpcPeeringConnection

- **Signature**: `acceptVpcPeeringConnection(request: VpcPeeringConnectionApi.AcceptVpcPeeringConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcPeeringConnectionApi.AcceptVpcPeeringConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptVpcPeeringConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptVpcPeeringConnectionRequest` | `actionAcceptVpcPeeringConnectionRequestSchema` | `src/models/action-accept-vpc-peering-connection-request.ts` |

### createVpcPeeringConnection

- **Signature**: `createVpcPeeringConnection(request: VpcPeeringConnectionApi.CreateVpcPeeringConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcPeeringConnectionApi.CreateVpcPeeringConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcPeeringConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcPeeringConnectionRequest` | `actionCreateVpcPeeringConnectionRequestSchema` | `src/models/action-create-vpc-peering-connection-request.ts` |

### deleteVpcPeeringConnection

- **Signature**: `deleteVpcPeeringConnection(request: VpcPeeringConnectionApi.DeleteVpcPeeringConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcPeeringConnectionApi.DeleteVpcPeeringConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcPeeringConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcPeeringConnectionRequest` | `actionDeleteVpcPeeringConnectionRequestSchema` | `src/models/action-delete-vpc-peering-connection-request.ts` |

### describeVpcPeeringConnections

- **Signature**: `describeVpcPeeringConnections(request: VpcPeeringConnectionApi.DescribeVpcPeeringConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcPeeringConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcPeeringConnectionApi.DescribeVpcPeeringConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcPeeringConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcPeeringConnectionsRequest` | `actionDescribeVpcPeeringConnectionsRequestSchema` | `src/models/action-describe-vpc-peering-connections-request.ts` |

### rejectVpcPeeringConnection

- **Signature**: `rejectVpcPeeringConnection(request: VpcPeeringConnectionApi.RejectVpcPeeringConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcPeeringConnectionApi.RejectVpcPeeringConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectVpcPeeringConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectVpcPeeringConnectionRequest` | `actionRejectVpcPeeringConnectionRequestSchema` | `src/models/action-reject-vpc-peering-connection-request.ts` |

