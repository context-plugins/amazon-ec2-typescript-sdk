<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayConnectPeerApi — operations

Accessor: `client.transitGatewayConnectPeerApi` · Source: `src/resources/transit-gateway-connect-peer-api.ts` · 3 operations · Request types: namespace `TransitGatewayConnectPeerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayConnectPeer

- **Signature**: `createTransitGatewayConnectPeer(request: TransitGatewayConnectPeerApi.CreateTransitGatewayConnectPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayConnectPeer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectPeerApi.CreateTransitGatewayConnectPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayConnectPeerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayConnectPeerRequest` | `actionCreateTransitGatewayConnectPeerRequestSchema` | `src/models/action-create-transit-gateway-connect-peer-request.ts` |

### deleteTransitGatewayConnectPeer

- **Signature**: `deleteTransitGatewayConnectPeer(request: TransitGatewayConnectPeerApi.DeleteTransitGatewayConnectPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayConnectPeer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectPeerApi.DeleteTransitGatewayConnectPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayConnectPeerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayConnectPeerRequest` | `actionDeleteTransitGatewayConnectPeerRequestSchema` | `src/models/action-delete-transit-gateway-connect-peer-request.ts` |

### describeTransitGatewayConnectPeers

- **Signature**: `describeTransitGatewayConnectPeers(request: TransitGatewayConnectPeerApi.DescribeTransitGatewayConnectPeersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayConnectPeers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectPeerApi.DescribeTransitGatewayConnectPeersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayConnectPeersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayConnectPeersRequest` | `actionDescribeTransitGatewayConnectPeersRequestSchema` | `src/models/action-describe-transit-gateway-connect-peers-request.ts` |

