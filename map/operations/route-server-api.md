<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteServerApi — operations

Accessor: `client.routeServerApi` · Source: `src/resources/route-server-api.ts` · 6 operations · Request types: namespace `RouteServerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateRouteServer

- **Signature**: `associateRouteServer(request: RouteServerApi.AssociateRouteServerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateRouteServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.AssociateRouteServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateRouteServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateRouteServerRequest` | `actionAssociateRouteServerRequestSchema` | `src/models/action-associate-route-server-request.ts` |

### createRouteServer

- **Signature**: `createRouteServer(request: RouteServerApi.CreateRouteServerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRouteServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.CreateRouteServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRouteServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRouteServerRequest` | `actionCreateRouteServerRequestSchema` | `src/models/action-create-route-server-request.ts` |

### deleteRouteServer

- **Signature**: `deleteRouteServer(request: RouteServerApi.DeleteRouteServerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteRouteServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.DeleteRouteServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRouteServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRouteServerRequest` | `actionDeleteRouteServerRequestSchema` | `src/models/action-delete-route-server-request.ts` |

### describeRouteServers

- **Signature**: `describeRouteServers(request: RouteServerApi.DescribeRouteServersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeRouteServers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.DescribeRouteServersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRouteServersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRouteServersRequest` | `actionDescribeRouteServersRequestSchema` | `src/models/action-describe-route-servers-request.ts` |

### disassociateRouteServer

- **Signature**: `disassociateRouteServer(request: RouteServerApi.DisassociateRouteServerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateRouteServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.DisassociateRouteServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateRouteServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateRouteServerRequest` | `actionDisassociateRouteServerRequestSchema` | `src/models/action-disassociate-route-server-request.ts` |

### modifyRouteServer

- **Signature**: `modifyRouteServer(request: RouteServerApi.ModifyRouteServerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyRouteServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteServerApi.ModifyRouteServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyRouteServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyRouteServerRequest` | `actionModifyRouteServerRequestSchema` | `src/models/action-modify-route-server-request.ts` |

