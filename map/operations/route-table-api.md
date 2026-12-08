<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteTableApi — operations

Accessor: `client.routeTableApi` · Source: `src/resources/route-table-api.ts` · 5 operations · Request types: namespace `RouteTableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateRouteTable

- **Signature**: `associateRouteTable(request: RouteTableApi.AssociateRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteTableApi.AssociateRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateRouteTableRequest` | `actionAssociateRouteTableRequestSchema` | `src/models/action-associate-route-table-request.ts` |

### createRouteTable

- **Signature**: `createRouteTable(request: RouteTableApi.CreateRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteTableApi.CreateRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRouteTableRequest` | `actionCreateRouteTableRequestSchema` | `src/models/action-create-route-table-request.ts` |

### deleteRouteTable

- **Signature**: `deleteRouteTable(request: RouteTableApi.DeleteRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteTableApi.DeleteRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRouteTableRequest` | `actionDeleteRouteTableRequestSchema` | `src/models/action-delete-route-table-request.ts` |

### describeRouteTables

- **Signature**: `describeRouteTables(request: RouteTableApi.DescribeRouteTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeRouteTables`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteTableApi.DescribeRouteTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRouteTablesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRouteTablesRequest` | `actionDescribeRouteTablesRequestSchema` | `src/models/action-describe-route-tables-request.ts` |

### disassociateRouteTable

- **Signature**: `disassociateRouteTable(request: RouteTableApi.DisassociateRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RouteTableApi.DisassociateRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateRouteTableRequest` | `actionDisassociateRouteTableRequestSchema` | `src/models/action-disassociate-route-table-request.ts` |

