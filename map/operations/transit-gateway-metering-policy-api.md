<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayMeteringPolicyApi — operations

Accessor: `client.transitGatewayMeteringPolicyApi` · Source: `src/resources/transit-gateway-metering-policy-api.ts` · 4 operations · Request types: namespace `TransitGatewayMeteringPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayMeteringPolicy

- **Signature**: `createTransitGatewayMeteringPolicy(request: TransitGatewayMeteringPolicyApi.CreateTransitGatewayMeteringPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayMeteringPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyApi.CreateTransitGatewayMeteringPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayMeteringPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayMeteringPolicyRequest` | `actionCreateTransitGatewayMeteringPolicyRequestSchema` | `src/models/action-create-transit-gateway-metering-policy-request.ts` |

### deleteTransitGatewayMeteringPolicy

- **Signature**: `deleteTransitGatewayMeteringPolicy(request: TransitGatewayMeteringPolicyApi.DeleteTransitGatewayMeteringPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayMeteringPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyApi.DeleteTransitGatewayMeteringPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayMeteringPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayMeteringPolicyRequest` | `actionDeleteTransitGatewayMeteringPolicyRequestSchema` | `src/models/action-delete-transit-gateway-metering-policy-request.ts` |

### describeTransitGatewayMeteringPolicies

- **Signature**: `describeTransitGatewayMeteringPolicies(request: TransitGatewayMeteringPolicyApi.DescribeTransitGatewayMeteringPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayMeteringPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyApi.DescribeTransitGatewayMeteringPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayMeteringPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayMeteringPoliciesRequest` | `actionDescribeTransitGatewayMeteringPoliciesRequestSchema` | `src/models/action-describe-transit-gateway-metering-policies-request.ts` |

### modifyTransitGatewayMeteringPolicy

- **Signature**: `modifyTransitGatewayMeteringPolicy(request: TransitGatewayMeteringPolicyApi.ModifyTransitGatewayMeteringPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGatewayMeteringPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyApi.ModifyTransitGatewayMeteringPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayMeteringPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayMeteringPolicyRequest` | `actionModifyTransitGatewayMeteringPolicyRequestSchema` | `src/models/action-modify-transit-gateway-metering-policy-request.ts` |

