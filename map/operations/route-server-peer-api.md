<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteServerPeerApi — operations

Accessor: `client.routeServerPeerApi` · Source: `src/resources/route-server-peer-api.ts` · 3 operations · Request types: namespace `RouteServerPeerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRouteServerPeer

- **Signature**: `createRouteServerPeer(request: RouteServerPeerApi.CreateRouteServerPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRouteServerPeer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPeerApi.CreateRouteServerPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRouteServerPeerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRouteServerPeerRequest` | `actionCreateRouteServerPeerRequestSchema` | `src/models/action-create-route-server-peer-request.ts` |

### deleteRouteServerPeer

- **Signature**: `deleteRouteServerPeer(request: RouteServerPeerApi.DeleteRouteServerPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteRouteServerPeer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPeerApi.DeleteRouteServerPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRouteServerPeerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRouteServerPeerRequest` | `actionDeleteRouteServerPeerRequestSchema` | `src/models/action-delete-route-server-peer-request.ts` |

### describeRouteServerPeers

- **Signature**: `describeRouteServerPeers(request: RouteServerPeerApi.DescribeRouteServerPeersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeRouteServerPeers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPeerApi.DescribeRouteServerPeersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRouteServerPeersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRouteServerPeersRequest` | `actionDescribeRouteServerPeersRequestSchema` | `src/models/action-describe-route-server-peers-request.ts` |

