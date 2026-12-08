<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomerGatewayApi — operations

Accessor: `client.customerGatewayApi` · Source: `src/resources/customer-gateway-api.ts` · 3 operations · Request types: namespace `CustomerGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomerGateway

- **Signature**: `createCustomerGateway(request: CustomerGatewayApi.CreateCustomerGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCustomerGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomerGatewayApi.CreateCustomerGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCustomerGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCustomerGatewayRequest` | `actionCreateCustomerGatewayRequestSchema` | `src/models/action-create-customer-gateway-request.ts` |

### deleteCustomerGateway

- **Signature**: `deleteCustomerGateway(request: CustomerGatewayApi.DeleteCustomerGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteCustomerGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomerGatewayApi.DeleteCustomerGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteCustomerGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteCustomerGatewayRequest` | `actionDeleteCustomerGatewayRequestSchema` | `src/models/action-delete-customer-gateway-request.ts` |

### describeCustomerGateways

- **Signature**: `describeCustomerGateways(request: CustomerGatewayApi.DescribeCustomerGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCustomerGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomerGatewayApi.DescribeCustomerGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCustomerGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCustomerGatewaysRequest` | `actionDescribeCustomerGatewaysRequestSchema` | `src/models/action-describe-customer-gateways-request.ts` |

