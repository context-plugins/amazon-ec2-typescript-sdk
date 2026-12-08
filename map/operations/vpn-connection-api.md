<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpnConnectionApi — operations

Accessor: `client.vpnConnectionApi` · Source: `src/resources/vpn-connection-api.ts` · 4 operations · Request types: namespace `VpnConnectionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpnConnection

- **Signature**: `createVpnConnection(request: VpnConnectionApi.CreateVpnConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpnConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConnectionApi.CreateVpnConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpnConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpnConnectionRequest` | `actionCreateVpnConnectionRequestSchema` | `src/models/action-create-vpn-connection-request.ts` |

### deleteVpnConnection

- **Signature**: `deleteVpnConnection(request: VpnConnectionApi.DeleteVpnConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpnConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConnectionApi.DeleteVpnConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpnConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpnConnectionRequest` | `actionDeleteVpnConnectionRequestSchema` | `src/models/action-delete-vpn-connection-request.ts` |

### describeVpnConnections

- **Signature**: `describeVpnConnections(request: VpnConnectionApi.DescribeVpnConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpnConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConnectionApi.DescribeVpnConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpnConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpnConnectionsRequest` | `actionDescribeVpnConnectionsRequestSchema` | `src/models/action-describe-vpn-connections-request.ts` |

### modifyVpnConnection

- **Signature**: `modifyVpnConnection(request: VpnConnectionApi.ModifyVpnConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpnConnection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConnectionApi.ModifyVpnConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpnConnectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpnConnectionRequest` | `actionModifyVpnConnectionRequestSchema` | `src/models/action-modify-vpn-connection-request.ts` |

