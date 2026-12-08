<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpnGatewayApi — operations

Accessor: `client.vpnGatewayApi` · Source: `src/resources/vpn-gateway-api.ts` · 5 operations · Request types: namespace `VpnGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachVpnGateway

- **Signature**: `attachVpnGateway(request: VpnGatewayApi.AttachVpnGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachVpnGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnGatewayApi.AttachVpnGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachVpnGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachVpnGatewayRequest` | `actionAttachVpnGatewayRequestSchema` | `src/models/action-attach-vpn-gateway-request.ts` |

### createVpnGateway

- **Signature**: `createVpnGateway(request: VpnGatewayApi.CreateVpnGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpnGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnGatewayApi.CreateVpnGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpnGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpnGatewayRequest` | `actionCreateVpnGatewayRequestSchema` | `src/models/action-create-vpn-gateway-request.ts` |

### deleteVpnGateway

- **Signature**: `deleteVpnGateway(request: VpnGatewayApi.DeleteVpnGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpnGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnGatewayApi.DeleteVpnGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpnGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpnGatewayRequest` | `actionDeleteVpnGatewayRequestSchema` | `src/models/action-delete-vpn-gateway-request.ts` |

### describeVpnGateways

- **Signature**: `describeVpnGateways(request: VpnGatewayApi.DescribeVpnGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpnGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnGatewayApi.DescribeVpnGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpnGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpnGatewaysRequest` | `actionDescribeVpnGatewaysRequestSchema` | `src/models/action-describe-vpn-gateways-request.ts` |

### detachVpnGateway

- **Signature**: `detachVpnGateway(request: VpnGatewayApi.DetachVpnGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachVpnGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnGatewayApi.DetachVpnGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachVpnGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachVpnGatewayRequest` | `actionDetachVpnGatewayRequestSchema` | `src/models/action-detach-vpn-gateway-request.ts` |

