<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayPolicyTableApi — operations

Accessor: `client.transitGatewayPolicyTableApi` · Source: `src/resources/transit-gateway-policy-table-api.ts` · 5 operations · Request types: namespace `TransitGatewayPolicyTableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTransitGatewayPolicyTable

- **Signature**: `associateTransitGatewayPolicyTable(request: TransitGatewayPolicyTableApi.AssociateTransitGatewayPolicyTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateTransitGatewayPolicyTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableApi.AssociateTransitGatewayPolicyTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateTransitGatewayPolicyTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateTransitGatewayPolicyTableRequest` | `actionAssociateTransitGatewayPolicyTableRequestSchema` | `src/models/action-associate-transit-gateway-policy-table-request.ts` |

### createTransitGatewayPolicyTable

- **Signature**: `createTransitGatewayPolicyTable(request: TransitGatewayPolicyTableApi.CreateTransitGatewayPolicyTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayPolicyTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableApi.CreateTransitGatewayPolicyTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayPolicyTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayPolicyTableRequest` | `actionCreateTransitGatewayPolicyTableRequestSchema` | `src/models/action-create-transit-gateway-policy-table-request.ts` |

### deleteTransitGatewayPolicyTable

- **Signature**: `deleteTransitGatewayPolicyTable(request: TransitGatewayPolicyTableApi.DeleteTransitGatewayPolicyTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayPolicyTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableApi.DeleteTransitGatewayPolicyTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayPolicyTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayPolicyTableRequest` | `actionDeleteTransitGatewayPolicyTableRequestSchema` | `src/models/action-delete-transit-gateway-policy-table-request.ts` |

### describeTransitGatewayPolicyTables

- **Signature**: `describeTransitGatewayPolicyTables(request: TransitGatewayPolicyTableApi.DescribeTransitGatewayPolicyTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayPolicyTables`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableApi.DescribeTransitGatewayPolicyTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayPolicyTablesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayPolicyTablesRequest` | `actionDescribeTransitGatewayPolicyTablesRequestSchema` | `src/models/action-describe-transit-gateway-policy-tables-request.ts` |

### disassociateTransitGatewayPolicyTable

- **Signature**: `disassociateTransitGatewayPolicyTable(request: TransitGatewayPolicyTableApi.DisassociateTransitGatewayPolicyTableRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateTransitGatewayPolicyTable`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableApi.DisassociateTransitGatewayPolicyTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateTransitGatewayPolicyTableRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateTransitGatewayPolicyTableRequest` | `actionDisassociateTransitGatewayPolicyTableRequestSchema` | `src/models/action-disassociate-transit-gateway-policy-table-request.ts` |

