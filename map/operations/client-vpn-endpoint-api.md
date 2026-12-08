<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientVpnEndpointApi — operations

Accessor: `client.clientVpnEndpointApi` · Source: `src/resources/client-vpn-endpoint-api.ts` · 4 operations · Request types: namespace `ClientVpnEndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createClientVpnEndpoint

- **Signature**: `createClientVpnEndpoint(request: ClientVpnEndpointApi.CreateClientVpnEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateClientVpnEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointApi.CreateClientVpnEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateClientVpnEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateClientVpnEndpointRequest` | `actionCreateClientVpnEndpointRequestSchema` | `src/models/action-create-client-vpn-endpoint-request.ts` |

### deleteClientVpnEndpoint

- **Signature**: `deleteClientVpnEndpoint(request: ClientVpnEndpointApi.DeleteClientVpnEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteClientVpnEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointApi.DeleteClientVpnEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteClientVpnEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteClientVpnEndpointRequest` | `actionDeleteClientVpnEndpointRequestSchema` | `src/models/action-delete-client-vpn-endpoint-request.ts` |

### describeClientVpnEndpoints

- **Signature**: `describeClientVpnEndpoints(request: ClientVpnEndpointApi.DescribeClientVpnEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClientVpnEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointApi.DescribeClientVpnEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClientVpnEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClientVpnEndpointsRequest` | `actionDescribeClientVpnEndpointsRequestSchema` | `src/models/action-describe-client-vpn-endpoints-request.ts` |

### modifyClientVpnEndpoint

- **Signature**: `modifyClientVpnEndpoint(request: ClientVpnEndpointApi.ModifyClientVpnEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyClientVpnEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointApi.ModifyClientVpnEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyClientVpnEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyClientVpnEndpointRequest` | `actionModifyClientVpnEndpointRequestSchema` | `src/models/action-modify-client-vpn-endpoint-request.ts` |

