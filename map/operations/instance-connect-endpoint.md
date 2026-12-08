<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceConnectEndpoint — operations

Accessor: `client.instanceConnectEndpoint` · Source: `src/resources/instance-connect-endpoint.ts` · 4 operations · Request types: namespace `InstanceConnectEndpoint`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInstanceConnectEndpoint

- **Signature**: `createInstanceConnectEndpoint(request: InstanceConnectEndpoint.CreateInstanceConnectEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateInstanceConnectEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceConnectEndpoint.CreateInstanceConnectEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInstanceConnectEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInstanceConnectEndpointRequest` | `actionCreateInstanceConnectEndpointRequestSchema` | `src/models/action-create-instance-connect-endpoint-request.ts` |

### deleteInstanceConnectEndpoint

- **Signature**: `deleteInstanceConnectEndpoint(request: InstanceConnectEndpoint.DeleteInstanceConnectEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteInstanceConnectEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceConnectEndpoint.DeleteInstanceConnectEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteInstanceConnectEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteInstanceConnectEndpointRequest` | `actionDeleteInstanceConnectEndpointRequestSchema` | `src/models/action-delete-instance-connect-endpoint-request.ts` |

### describeInstanceConnectEndpoints

- **Signature**: `describeInstanceConnectEndpoints(request: InstanceConnectEndpoint.DescribeInstanceConnectEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceConnectEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceConnectEndpoint.DescribeInstanceConnectEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceConnectEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceConnectEndpointsRequest` | `actionDescribeInstanceConnectEndpointsRequestSchema` | `src/models/action-describe-instance-connect-endpoints-request.ts` |

### modifyInstanceConnectEndpoint

- **Signature**: `modifyInstanceConnectEndpoint(request: InstanceConnectEndpoint.ModifyInstanceConnectEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceConnectEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceConnectEndpoint.ModifyInstanceConnectEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceConnectEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceConnectEndpointRequest` | `actionModifyInstanceConnectEndpointRequestSchema` | `src/models/action-modify-instance-connect-endpoint-request.ts` |

