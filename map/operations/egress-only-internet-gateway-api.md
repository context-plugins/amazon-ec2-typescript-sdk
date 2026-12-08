<!-- Generated file — do not edit; regenerated with the SDK. -->

# EgressOnlyInternetGatewayApi — operations

Accessor: `client.egressOnlyInternetGatewayApi` · Source: `src/resources/egress-only-internet-gateway-api.ts` · 3 operations · Request types: namespace `EgressOnlyInternetGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEgressOnlyInternetGateway

- **Signature**: `createEgressOnlyInternetGateway(request: EgressOnlyInternetGatewayApi.CreateEgressOnlyInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateEgressOnlyInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EgressOnlyInternetGatewayApi.CreateEgressOnlyInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateEgressOnlyInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateEgressOnlyInternetGatewayRequest` | `actionCreateEgressOnlyInternetGatewayRequestSchema` | `src/models/action-create-egress-only-internet-gateway-request.ts` |

### deleteEgressOnlyInternetGateway

- **Signature**: `deleteEgressOnlyInternetGateway(request: EgressOnlyInternetGatewayApi.DeleteEgressOnlyInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteEgressOnlyInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EgressOnlyInternetGatewayApi.DeleteEgressOnlyInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteEgressOnlyInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteEgressOnlyInternetGatewayRequest` | `actionDeleteEgressOnlyInternetGatewayRequestSchema` | `src/models/action-delete-egress-only-internet-gateway-request.ts` |

### describeEgressOnlyInternetGateways

- **Signature**: `describeEgressOnlyInternetGateways(request: EgressOnlyInternetGatewayApi.DescribeEgressOnlyInternetGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEgressOnlyInternetGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EgressOnlyInternetGatewayApi.DescribeEgressOnlyInternetGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEgressOnlyInternetGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEgressOnlyInternetGatewaysRequest` | `actionDescribeEgressOnlyInternetGatewaysRequestSchema` | `src/models/action-describe-egress-only-internet-gateways-request.ts` |

