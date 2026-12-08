<!-- Generated file — do not edit; regenerated with the SDK. -->

# NatGatewayApi — operations

Accessor: `client.natGatewayApi` · Source: `src/resources/nat-gateway-api.ts` · 3 operations · Request types: namespace `NatGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNatGateway

- **Signature**: `createNatGateway(request: NatGatewayApi.CreateNatGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNatGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NatGatewayApi.CreateNatGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNatGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNatGatewayRequest` | `actionCreateNatGatewayRequestSchema` | `src/models/action-create-nat-gateway-request.ts` |

### deleteNatGateway

- **Signature**: `deleteNatGateway(request: NatGatewayApi.DeleteNatGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNatGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NatGatewayApi.DeleteNatGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNatGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNatGatewayRequest` | `actionDeleteNatGatewayRequestSchema` | `src/models/action-delete-nat-gateway-request.ts` |

### describeNatGateways

- **Signature**: `describeNatGateways(request: NatGatewayApi.DescribeNatGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNatGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NatGatewayApi.DescribeNatGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNatGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNatGatewaysRequest` | `actionDescribeNatGatewaysRequestSchema` | `src/models/action-describe-nat-gateways-request.ts` |

