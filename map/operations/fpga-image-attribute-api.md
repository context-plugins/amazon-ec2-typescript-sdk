<!-- Generated file — do not edit; regenerated with the SDK. -->

# FpgaImageAttributeApi — operations

Accessor: `client.fpgaImageAttributeApi` · Source: `src/resources/fpga-image-attribute-api.ts` · 3 operations · Request types: namespace `FpgaImageAttributeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeFpgaImageAttribute

- **Signature**: `describeFpgaImageAttribute(request: FpgaImageAttributeApi.DescribeFpgaImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFpgaImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageAttributeApi.DescribeFpgaImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFpgaImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFpgaImageAttributeRequest` | `actionDescribeFpgaImageAttributeRequestSchema` | `src/models/action-describe-fpga-image-attribute-request.ts` |

### modifyFpgaImageAttribute

- **Signature**: `modifyFpgaImageAttribute(request: FpgaImageAttributeApi.ModifyFpgaImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyFpgaImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageAttributeApi.ModifyFpgaImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyFpgaImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyFpgaImageAttributeRequest` | `actionModifyFpgaImageAttributeRequestSchema` | `src/models/action-modify-fpga-image-attribute-request.ts` |

### resetFpgaImageAttribute

- **Signature**: `resetFpgaImageAttribute(request: FpgaImageAttributeApi.ResetFpgaImageAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetFpgaImageAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageAttributeApi.ResetFpgaImageAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetFpgaImageAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetFpgaImageAttributeRequest` | `actionResetFpgaImageAttributeRequestSchema` | `src/models/action-reset-fpga-image-attribute-request.ts` |

