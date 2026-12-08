<!-- Generated file — do not edit; regenerated with the SDK. -->

# CarrierGatewayApi — operations

Accessor: `client.carrierGatewayApi` · Source: `src/resources/carrier-gateway-api.ts` · 3 operations · Request types: namespace `CarrierGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCarrierGateway

- **Signature**: `createCarrierGateway(request: CarrierGatewayApi.CreateCarrierGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCarrierGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CarrierGatewayApi.CreateCarrierGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCarrierGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCarrierGatewayRequest` | `actionCreateCarrierGatewayRequestSchema` | `src/models/action-create-carrier-gateway-request.ts` |

### deleteCarrierGateway

- **Signature**: `deleteCarrierGateway(request: CarrierGatewayApi.DeleteCarrierGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteCarrierGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CarrierGatewayApi.DeleteCarrierGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteCarrierGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteCarrierGatewayRequest` | `actionDeleteCarrierGatewayRequestSchema` | `src/models/action-delete-carrier-gateway-request.ts` |

### describeCarrierGateways

- **Signature**: `describeCarrierGateways(request: CarrierGatewayApi.DescribeCarrierGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCarrierGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CarrierGatewayApi.DescribeCarrierGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCarrierGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCarrierGatewaysRequest` | `actionDescribeCarrierGatewaysRequestSchema` | `src/models/action-describe-carrier-gateways-request.ts` |

