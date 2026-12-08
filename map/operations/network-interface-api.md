<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkInterfaceApi — operations

Accessor: `client.networkInterfaceApi` · Source: `src/resources/network-interface-api.ts` · 5 operations · Request types: namespace `NetworkInterfaceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachNetworkInterface

- **Signature**: `attachNetworkInterface(request: NetworkInterfaceApi.AttachNetworkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachNetworkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceApi.AttachNetworkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachNetworkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachNetworkInterfaceRequest` | `actionAttachNetworkInterfaceRequestSchema` | `src/models/action-attach-network-interface-request.ts` |

### createNetworkInterface

- **Signature**: `createNetworkInterface(request: NetworkInterfaceApi.CreateNetworkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceApi.CreateNetworkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkInterfaceRequest` | `actionCreateNetworkInterfaceRequestSchema` | `src/models/action-create-network-interface-request.ts` |

### deleteNetworkInterface

- **Signature**: `deleteNetworkInterface(request: NetworkInterfaceApi.DeleteNetworkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceApi.DeleteNetworkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInterfaceRequest` | `actionDeleteNetworkInterfaceRequestSchema` | `src/models/action-delete-network-interface-request.ts` |

### describeNetworkInterfaces

- **Signature**: `describeNetworkInterfaces(request: NetworkInterfaceApi.DescribeNetworkInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceApi.DescribeNetworkInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInterfacesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInterfacesRequest` | `actionDescribeNetworkInterfacesRequestSchema` | `src/models/action-describe-network-interfaces-request.ts` |

### detachNetworkInterface

- **Signature**: `detachNetworkInterface(request: NetworkInterfaceApi.DetachNetworkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachNetworkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceApi.DetachNetworkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachNetworkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachNetworkInterfaceRequest` | `actionDetachNetworkInterfaceRequestSchema` | `src/models/action-detach-network-interface-request.ts` |

