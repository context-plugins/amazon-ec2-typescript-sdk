<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteServerPropagationApi — operations

Accessor: `client.routeServerPropagationApi` · Source: `src/resources/route-server-propagation-api.ts` · 3 operations · Request types: namespace `RouteServerPropagationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableRouteServerPropagation

- **Signature**: `disableRouteServerPropagation(request: RouteServerPropagationApi.DisableRouteServerPropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableRouteServerPropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPropagationApi.DisableRouteServerPropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableRouteServerPropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableRouteServerPropagationRequest` | `actionDisableRouteServerPropagationRequestSchema` | `src/models/action-disable-route-server-propagation-request.ts` |

### enableRouteServerPropagation

- **Signature**: `enableRouteServerPropagation(request: RouteServerPropagationApi.EnableRouteServerPropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableRouteServerPropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPropagationApi.EnableRouteServerPropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableRouteServerPropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableRouteServerPropagationRequest` | `actionEnableRouteServerPropagationRequestSchema` | `src/models/action-enable-route-server-propagation-request.ts` |

### getRouteServerPropagations

- **Signature**: `getRouteServerPropagations(request: RouteServerPropagationApi.GetRouteServerPropagationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetRouteServerPropagations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerPropagationApi.GetRouteServerPropagationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRouteServerPropagationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRouteServerPropagationsRequest` | `actionGetRouteServerPropagationsRequestSchema` | `src/models/action-get-route-server-propagations-request.ts` |

