<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientVpnRouteApi — operations

Accessor: `client.clientVpnRouteApi` · Source: `src/resources/client-vpn-route-api.ts` · 3 operations · Request types: namespace `ClientVpnRouteApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createClientVpnRoute

- **Signature**: `createClientVpnRoute(request: ClientVpnRouteApi.CreateClientVpnRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateClientVpnRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnRouteApi.CreateClientVpnRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateClientVpnRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateClientVpnRouteRequest` | `actionCreateClientVpnRouteRequestSchema` | `src/models/action-create-client-vpn-route-request.ts` |

### deleteClientVpnRoute

- **Signature**: `deleteClientVpnRoute(request: ClientVpnRouteApi.DeleteClientVpnRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteClientVpnRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnRouteApi.DeleteClientVpnRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteClientVpnRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteClientVpnRouteRequest` | `actionDeleteClientVpnRouteRequestSchema` | `src/models/action-delete-client-vpn-route-request.ts` |

### describeClientVpnRoutes

- **Signature**: `describeClientVpnRoutes(request: ClientVpnRouteApi.DescribeClientVpnRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClientVpnRoutes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnRouteApi.DescribeClientVpnRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClientVpnRoutesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClientVpnRoutesRequest` | `actionDescribeClientVpnRoutesRequestSchema` | `src/models/action-describe-client-vpn-routes-request.ts` |

