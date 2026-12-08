<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteServerEndpointApi — operations

Accessor: `client.routeServerEndpointApi` · Source: `src/resources/route-server-endpoint-api.ts` · 3 operations · Request types: namespace `RouteServerEndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRouteServerEndpoint

- **Signature**: `createRouteServerEndpoint(request: RouteServerEndpointApi.CreateRouteServerEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRouteServerEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerEndpointApi.CreateRouteServerEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRouteServerEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRouteServerEndpointRequest` | `actionCreateRouteServerEndpointRequestSchema` | `src/models/action-create-route-server-endpoint-request.ts` |

### deleteRouteServerEndpoint

- **Signature**: `deleteRouteServerEndpoint(request: RouteServerEndpointApi.DeleteRouteServerEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteRouteServerEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerEndpointApi.DeleteRouteServerEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRouteServerEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRouteServerEndpointRequest` | `actionDeleteRouteServerEndpointRequestSchema` | `src/models/action-delete-route-server-endpoint-request.ts` |

### describeRouteServerEndpoints

- **Signature**: `describeRouteServerEndpoints(request: RouteServerEndpointApi.DescribeRouteServerEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeRouteServerEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerEndpointApi.DescribeRouteServerEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRouteServerEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRouteServerEndpointsRequest` | `actionDescribeRouteServerEndpointsRequestSchema` | `src/models/action-describe-route-server-endpoints-request.ts` |

