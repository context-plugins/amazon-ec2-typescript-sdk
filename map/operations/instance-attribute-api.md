<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceAttributeApi — operations

Accessor: `client.instanceAttributeApi` · Source: `src/resources/instance-attribute-api.ts` · 3 operations · Request types: namespace `InstanceAttributeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeInstanceAttribute

- **Signature**: `describeInstanceAttribute(request: InstanceAttributeApi.DescribeInstanceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceAttributeApi.DescribeInstanceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceAttributeRequest` | `actionDescribeInstanceAttributeRequestSchema` | `src/models/action-describe-instance-attribute-request.ts` |

### modifyInstanceAttribute

- **Signature**: `modifyInstanceAttribute(request: InstanceAttributeApi.ModifyInstanceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceAttributeApi.ModifyInstanceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceAttributeRequest` | `actionModifyInstanceAttributeRequestSchema` | `src/models/action-modify-instance-attribute-request.ts` |

### resetInstanceAttribute

- **Signature**: `resetInstanceAttribute(request: InstanceAttributeApi.ResetInstanceAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetInstanceAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceAttributeApi.ResetInstanceAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetInstanceAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetInstanceAttributeRequest` | `actionResetInstanceAttributeRequestSchema` | `src/models/action-reset-instance-attribute-request.ts` |

