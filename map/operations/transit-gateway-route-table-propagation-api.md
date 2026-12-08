<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayRouteTablePropagationApi — operations

Accessor: `client.transitGatewayRouteTablePropagationApi` · Source: `src/resources/transit-gateway-route-table-propagation-api.ts` · 3 operations · Request types: namespace `TransitGatewayRouteTablePropagationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableTransitGatewayRouteTablePropagation

- **Signature**: `disableTransitGatewayRouteTablePropagation(request: TransitGatewayRouteTablePropagationApi.DisableTransitGatewayRouteTablePropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableTransitGatewayRouteTablePropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTablePropagationApi.DisableTransitGatewayRouteTablePropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableTransitGatewayRouteTablePropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableTransitGatewayRouteTablePropagationRequest` | `actionDisableTransitGatewayRouteTablePropagationRequestSchema` | `src/models/action-disable-transit-gateway-route-table-propagation-request.ts` |

### enableTransitGatewayRouteTablePropagation

- **Signature**: `enableTransitGatewayRouteTablePropagation(request: TransitGatewayRouteTablePropagationApi.EnableTransitGatewayRouteTablePropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableTransitGatewayRouteTablePropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTablePropagationApi.EnableTransitGatewayRouteTablePropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableTransitGatewayRouteTablePropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableTransitGatewayRouteTablePropagationRequest` | `actionEnableTransitGatewayRouteTablePropagationRequestSchema` | `src/models/action-enable-transit-gateway-route-table-propagation-request.ts` |

### getTransitGatewayRouteTablePropagations

- **Signature**: `getTransitGatewayRouteTablePropagations(request: TransitGatewayRouteTablePropagationApi.GetTransitGatewayRouteTablePropagationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayRouteTablePropagations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTablePropagationApi.GetTransitGatewayRouteTablePropagationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayRouteTablePropagationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayRouteTablePropagationsRequest` | `actionGetTransitGatewayRouteTablePropagationsRequestSchema` | `src/models/action-get-transit-gateway-route-table-propagations-request.ts` |

