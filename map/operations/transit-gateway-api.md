<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayApi — operations

Accessor: `client.transitGatewayApi` · Source: `src/resources/transit-gateway-api.ts` · 4 operations · Request types: namespace `TransitGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGateway

- **Signature**: `createTransitGateway(request: TransitGatewayApi.CreateTransitGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayApi.CreateTransitGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayRequest` | `actionCreateTransitGatewayRequestSchema` | `src/models/action-create-transit-gateway-request.ts` |

### deleteTransitGateway

- **Signature**: `deleteTransitGateway(request: TransitGatewayApi.DeleteTransitGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayApi.DeleteTransitGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayRequest` | `actionDeleteTransitGatewayRequestSchema` | `src/models/action-delete-transit-gateway-request.ts` |

### describeTransitGateways

- **Signature**: `describeTransitGateways(request: TransitGatewayApi.DescribeTransitGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayApi.DescribeTransitGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewaysRequest` | `actionDescribeTransitGatewaysRequestSchema` | `src/models/action-describe-transit-gateways-request.ts` |

### modifyTransitGateway

- **Signature**: `modifyTransitGateway(request: TransitGatewayApi.ModifyTransitGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayApi.ModifyTransitGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayRequest` | `actionModifyTransitGatewayRequestSchema` | `src/models/action-modify-transit-gateway-request.ts` |

