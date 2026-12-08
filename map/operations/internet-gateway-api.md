<!-- Generated file — do not edit; regenerated with the SDK. -->

# InternetGatewayApi — operations

Accessor: `client.internetGatewayApi` · Source: `src/resources/internet-gateway-api.ts` · 5 operations · Request types: namespace `InternetGatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachInternetGateway

- **Signature**: `attachInternetGateway(request: InternetGatewayApi.AttachInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InternetGatewayApi.AttachInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachInternetGatewayRequest` | `actionAttachInternetGatewayRequestSchema` | `src/models/action-attach-internet-gateway-request.ts` |

### createInternetGateway

- **Signature**: `createInternetGateway(request: InternetGatewayApi.CreateInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InternetGatewayApi.CreateInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInternetGatewayRequest` | `actionCreateInternetGatewayRequestSchema` | `src/models/action-create-internet-gateway-request.ts` |

### deleteInternetGateway

- **Signature**: `deleteInternetGateway(request: InternetGatewayApi.DeleteInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InternetGatewayApi.DeleteInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteInternetGatewayRequest` | `actionDeleteInternetGatewayRequestSchema` | `src/models/action-delete-internet-gateway-request.ts` |

### describeInternetGateways

- **Signature**: `describeInternetGateways(request: InternetGatewayApi.DescribeInternetGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInternetGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InternetGatewayApi.DescribeInternetGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInternetGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInternetGatewaysRequest` | `actionDescribeInternetGatewaysRequestSchema` | `src/models/action-describe-internet-gateways-request.ts` |

### detachInternetGateway

- **Signature**: `detachInternetGateway(request: InternetGatewayApi.DetachInternetGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachInternetGateway`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InternetGatewayApi.DetachInternetGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachInternetGatewayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachInternetGatewayRequest` | `actionDetachInternetGatewayRequestSchema` | `src/models/action-detach-internet-gateway-request.ts` |

