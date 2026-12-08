<!-- Generated file — do not edit; regenerated with the SDK. -->

# EbsDefaultKmsKeyId — operations

Accessor: `client.ebsDefaultKmsKeyId` · Source: `src/resources/ebs-default-kms-key-id.ts` · 3 operations · Request types: namespace `EbsDefaultKmsKeyId`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEbsDefaultKmsKeyId

- **Signature**: `getEbsDefaultKmsKeyId(request: EbsDefaultKmsKeyId.GetEbsDefaultKmsKeyIdRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetEbsDefaultKmsKeyId`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsDefaultKmsKeyId.GetEbsDefaultKmsKeyIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetEbsDefaultKmsKeyIdRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetEbsDefaultKmsKeyIdRequest` | `actionGetEbsDefaultKmsKeyIdRequestSchema` | `src/models/action-get-ebs-default-kms-key-id-request.ts` |

### modifyEbsDefaultKmsKeyId

- **Signature**: `modifyEbsDefaultKmsKeyId(request: EbsDefaultKmsKeyId.ModifyEbsDefaultKmsKeyIdRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyEbsDefaultKmsKeyId`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsDefaultKmsKeyId.ModifyEbsDefaultKmsKeyIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyEbsDefaultKmsKeyIdRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyEbsDefaultKmsKeyIdRequest` | `actionModifyEbsDefaultKmsKeyIdRequestSchema` | `src/models/action-modify-ebs-default-kms-key-id-request.ts` |

### resetEbsDefaultKmsKeyId

- **Signature**: `resetEbsDefaultKmsKeyId(request: EbsDefaultKmsKeyId.ResetEbsDefaultKmsKeyIdRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetEbsDefaultKmsKeyId`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsDefaultKmsKeyId.ResetEbsDefaultKmsKeyIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetEbsDefaultKmsKeyIdRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetEbsDefaultKmsKeyIdRequest` | `actionResetEbsDefaultKmsKeyIdRequestSchema` | `src/models/action-reset-ebs-default-kms-key-id-request.ts` |

