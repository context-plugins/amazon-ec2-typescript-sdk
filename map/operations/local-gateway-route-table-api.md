<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayRouteTableApi — operations

Accessor: `client.localGatewayRouteTableApi` · Source: `src/resources/local-gateway-route-table-api.ts` · 3 operations · Request types: namespace `LocalGatewayRouteTableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayRouteTable

- **Signature**: `createLocalGatewayRouteTable(request: LocalGatewayRouteTableApi.CreateLocalGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableApi.CreateLocalGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayRouteTableRequest` | `actionCreateLocalGatewayRouteTableRequestSchema` | `src/models/action-create-local-gateway-route-table-request.ts` |

### deleteLocalGatewayRouteTable

- **Signature**: `deleteLocalGatewayRouteTable(request: LocalGatewayRouteTableApi.DeleteLocalGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableApi.DeleteLocalGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayRouteTableRequest` | `actionDeleteLocalGatewayRouteTableRequestSchema` | `src/models/action-delete-local-gateway-route-table-request.ts` |

### describeLocalGatewayRouteTables

- **Signature**: `describeLocalGatewayRouteTables(request: LocalGatewayRouteTableApi.DescribeLocalGatewayRouteTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGatewayRouteTables`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableApi.DescribeLocalGatewayRouteTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewayRouteTablesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewayRouteTablesRequest` | `actionDescribeLocalGatewayRouteTablesRequestSchema` | `src/models/action-describe-local-gateway-route-tables-request.ts` |

