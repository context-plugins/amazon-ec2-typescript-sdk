<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEndpointConnectionApi — operations

Accessor: `client.vpcEndpointConnectionApi` · Source: `src/resources/vpc-endpoint-connection-api.ts` · 3 operations · Request types: namespace `VpcEndpointConnectionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptVpcEndpointConnections

- **Signature**: `acceptVpcEndpointConnections(request: VpcEndpointConnectionApi.AcceptVpcEndpointConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptVpcEndpointConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionApi.AcceptVpcEndpointConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptVpcEndpointConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptVpcEndpointConnectionsRequest` | `actionAcceptVpcEndpointConnectionsRequestSchema` | `src/models/action-accept-vpc-endpoint-connections-request.ts` |

### describeVpcEndpointConnections

- **Signature**: `describeVpcEndpointConnections(request: VpcEndpointConnectionApi.DescribeVpcEndpointConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionApi.DescribeVpcEndpointConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointConnectionsRequest` | `actionDescribeVpcEndpointConnectionsRequestSchema` | `src/models/action-describe-vpc-endpoint-connections-request.ts` |

### rejectVpcEndpointConnections

- **Signature**: `rejectVpcEndpointConnections(request: VpcEndpointConnectionApi.RejectVpcEndpointConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectVpcEndpointConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionApi.RejectVpcEndpointConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectVpcEndpointConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectVpcEndpointConnectionsRequest` | `actionRejectVpcEndpointConnectionsRequestSchema` | `src/models/action-reject-vpc-endpoint-connections-request.ts` |

