<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayRouteTableApi — operations

Accessor: `client.transitGatewayRouteTableApi` · Source: `src/resources/transit-gateway-route-table-api.ts` · 5 operations · Request types: namespace `TransitGatewayRouteTableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTransitGatewayRouteTable

- **Signature**: `associateTransitGatewayRouteTable(request: TransitGatewayRouteTableApi.AssociateTransitGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateTransitGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableApi.AssociateTransitGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateTransitGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateTransitGatewayRouteTableRequest` | `actionAssociateTransitGatewayRouteTableRequestSchema` | `src/models/action-associate-transit-gateway-route-table-request.ts` |

### createTransitGatewayRouteTable

- **Signature**: `createTransitGatewayRouteTable(request: TransitGatewayRouteTableApi.CreateTransitGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableApi.CreateTransitGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayRouteTableRequest` | `actionCreateTransitGatewayRouteTableRequestSchema` | `src/models/action-create-transit-gateway-route-table-request.ts` |

### deleteTransitGatewayRouteTable

- **Signature**: `deleteTransitGatewayRouteTable(request: TransitGatewayRouteTableApi.DeleteTransitGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableApi.DeleteTransitGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayRouteTableRequest` | `actionDeleteTransitGatewayRouteTableRequestSchema` | `src/models/action-delete-transit-gateway-route-table-request.ts` |

### describeTransitGatewayRouteTables

- **Signature**: `describeTransitGatewayRouteTables(request: TransitGatewayRouteTableApi.DescribeTransitGatewayRouteTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayRouteTables`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableApi.DescribeTransitGatewayRouteTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayRouteTablesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayRouteTablesRequest` | `actionDescribeTransitGatewayRouteTablesRequestSchema` | `src/models/action-describe-transit-gateway-route-tables-request.ts` |

### disassociateTransitGatewayRouteTable

- **Signature**: `disassociateTransitGatewayRouteTable(request: TransitGatewayRouteTableApi.DisassociateTransitGatewayRouteTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateTransitGatewayRouteTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableApi.DisassociateTransitGatewayRouteTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateTransitGatewayRouteTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateTransitGatewayRouteTableRequest` | `actionDisassociateTransitGatewayRouteTableRequestSchema` | `src/models/action-disassociate-transit-gateway-route-table-request.ts` |

