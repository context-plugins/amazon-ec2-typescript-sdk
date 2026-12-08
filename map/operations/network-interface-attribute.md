<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkInterfaceAttribute — operations

Accessor: `client.networkInterfaceAttribute` · Source: `src/resources/network-interface-attribute.ts` · 3 operations · Request types: namespace `NetworkInterfaceAttribute`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeNetworkInterfaceAttribute

- **Signature**: `describeNetworkInterfaceAttribute(request: NetworkInterfaceAttribute.DescribeNetworkInterfaceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInterfaceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceAttribute.DescribeNetworkInterfaceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInterfaceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInterfaceAttributeRequest` | `actionDescribeNetworkInterfaceAttributeRequestSchema` | `src/models/action-describe-network-interface-attribute-request.ts` |

### modifyNetworkInterfaceAttribute

- **Signature**: `modifyNetworkInterfaceAttribute(request: NetworkInterfaceAttribute.ModifyNetworkInterfaceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyNetworkInterfaceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceAttribute.ModifyNetworkInterfaceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyNetworkInterfaceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyNetworkInterfaceAttributeRequest` | `actionModifyNetworkInterfaceAttributeRequestSchema` | `src/models/action-modify-network-interface-attribute-request.ts` |

### resetNetworkInterfaceAttribute

- **Signature**: `resetNetworkInterfaceAttribute(request: NetworkInterfaceAttribute.ResetNetworkInterfaceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetNetworkInterfaceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfaceAttribute.ResetNetworkInterfaceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetNetworkInterfaceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetNetworkInterfaceAttributeRequest` | `actionResetNetworkInterfaceAttributeRequestSchema` | `src/models/action-reset-network-interface-attribute-request.ts` |

