<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayConnectApi — operations

Accessor: `client.transitGatewayConnectApi` · Source: `src/resources/transit-gateway-connect-api.ts` · 3 operations · Request types: namespace `TransitGatewayConnectApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayConnect

- **Signature**: `createTransitGatewayConnect(request: TransitGatewayConnectApi.CreateTransitGatewayConnectRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayConnect`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectApi.CreateTransitGatewayConnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayConnectRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayConnectRequest` | `actionCreateTransitGatewayConnectRequestSchema` | `src/models/action-create-transit-gateway-connect-request.ts` |

### deleteTransitGatewayConnect

- **Signature**: `deleteTransitGatewayConnect(request: TransitGatewayConnectApi.DeleteTransitGatewayConnectRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayConnect`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectApi.DeleteTransitGatewayConnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayConnectRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayConnectRequest` | `actionDeleteTransitGatewayConnectRequestSchema` | `src/models/action-delete-transit-gateway-connect-request.ts` |

### describeTransitGatewayConnects

- **Signature**: `describeTransitGatewayConnects(request: TransitGatewayConnectApi.DescribeTransitGatewayConnectsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayConnects`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayConnectApi.DescribeTransitGatewayConnectsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayConnectsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayConnectsRequest` | `actionDescribeTransitGatewayConnectsRequestSchema` | `src/models/action-describe-transit-gateway-connects-request.ts` |

