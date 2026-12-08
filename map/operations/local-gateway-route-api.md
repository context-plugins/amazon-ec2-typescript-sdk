<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayRouteApi — operations

Accessor: `client.localGatewayRouteApi` · Source: `src/resources/local-gateway-route-api.ts` · 4 operations · Request types: namespace `LocalGatewayRouteApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayRoute

- **Signature**: `createLocalGatewayRoute(request: LocalGatewayRouteApi.CreateLocalGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteApi.CreateLocalGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayRouteRequest` | `actionCreateLocalGatewayRouteRequestSchema` | `src/models/action-create-local-gateway-route-request.ts` |

### deleteLocalGatewayRoute

- **Signature**: `deleteLocalGatewayRoute(request: LocalGatewayRouteApi.DeleteLocalGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteApi.DeleteLocalGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayRouteRequest` | `actionDeleteLocalGatewayRouteRequestSchema` | `src/models/action-delete-local-gateway-route-request.ts` |

### modifyLocalGatewayRoute

- **Signature**: `modifyLocalGatewayRoute(request: LocalGatewayRouteApi.ModifyLocalGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyLocalGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteApi.ModifyLocalGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyLocalGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyLocalGatewayRouteRequest` | `actionModifyLocalGatewayRouteRequestSchema` | `src/models/action-modify-local-gateway-route-request.ts` |

### searchLocalGatewayRoutes

- **Signature**: `searchLocalGatewayRoutes(request: LocalGatewayRouteApi.SearchLocalGatewayRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SearchLocalGatewayRoutes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteApi.SearchLocalGatewayRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSearchLocalGatewayRoutesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSearchLocalGatewayRoutesRequest` | `actionSearchLocalGatewayRoutesRequestSchema` | `src/models/action-search-local-gateway-routes-request.ts` |

