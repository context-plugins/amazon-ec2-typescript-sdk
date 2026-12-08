<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayRouteApi — operations

Accessor: `client.transitGatewayRouteApi` · Source: `src/resources/transit-gateway-route-api.ts` · 4 operations · Request types: namespace `TransitGatewayRouteApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayRoute

- **Signature**: `createTransitGatewayRoute(request: TransitGatewayRouteApi.CreateTransitGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteApi.CreateTransitGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayRouteRequest` | `actionCreateTransitGatewayRouteRequestSchema` | `src/models/action-create-transit-gateway-route-request.ts` |

### deleteTransitGatewayRoute

- **Signature**: `deleteTransitGatewayRoute(request: TransitGatewayRouteApi.DeleteTransitGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteApi.DeleteTransitGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayRouteRequest` | `actionDeleteTransitGatewayRouteRequestSchema` | `src/models/action-delete-transit-gateway-route-request.ts` |

### exportTransitGatewayRoutes

- **Signature**: `exportTransitGatewayRoutes(request: TransitGatewayRouteApi.ExportTransitGatewayRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExportTransitGatewayRoutes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteApi.ExportTransitGatewayRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExportTransitGatewayRoutesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExportTransitGatewayRoutesRequest` | `actionExportTransitGatewayRoutesRequestSchema` | `src/models/action-export-transit-gateway-routes-request.ts` |

### searchTransitGatewayRoutes

- **Signature**: `searchTransitGatewayRoutes(request: TransitGatewayRouteApi.SearchTransitGatewayRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SearchTransitGatewayRoutes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteApi.SearchTransitGatewayRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSearchTransitGatewayRoutesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSearchTransitGatewayRoutesRequest` | `actionSearchTransitGatewayRoutesRequestSchema` | `src/models/action-search-transit-gateway-routes-request.ts` |

