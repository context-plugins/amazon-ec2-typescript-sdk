<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImageAttributeApi — operations

Accessor: `client.imageAttributeApi` · Source: `src/resources/image-attribute-api.ts` · 3 operations · Request types: namespace `ImageAttributeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeImageAttribute

- **Signature**: `describeImageAttribute(request: ImageAttributeApi.DescribeImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageAttributeApi.DescribeImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImageAttributeRequest` | `actionDescribeImageAttributeRequestSchema` | `src/models/action-describe-image-attribute-request.ts` |

### modifyImageAttribute

- **Signature**: `modifyImageAttribute(request: ImageAttributeApi.ModifyImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageAttributeApi.ModifyImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyImageAttributeRequest` | `actionModifyImageAttributeRequestSchema` | `src/models/action-modify-image-attribute-request.ts` |

### resetImageAttribute

- **Signature**: `resetImageAttribute(request: ImageAttributeApi.ResetImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageAttributeApi.ResetImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetImageAttributeRequest` | `actionResetImageAttributeRequestSchema` | `src/models/action-reset-image-attribute-request.ts` |

