<!-- Generated file — do not edit; regenerated with the SDK. -->

# EbsEncryption — operations

Accessor: `client.ebsEncryption` · Source: `src/resources/ebs-encryption.ts` · 3 operations · Request types: namespace `EbsEncryption`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableEbsEncryptionByDefault

- **Signature**: `disableEbsEncryptionByDefault(request: EbsEncryption.DisableEbsEncryptionByDefaultRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableEbsEncryptionByDefault`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsEncryption.DisableEbsEncryptionByDefaultRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableEbsEncryptionByDefaultRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableEbsEncryptionByDefaultRequest` | `actionDisableEbsEncryptionByDefaultRequestSchema` | `src/models/action-disable-ebs-encryption-by-default-request.ts` |

### enableEbsEncryptionByDefault

- **Signature**: `enableEbsEncryptionByDefault(request: EbsEncryption.EnableEbsEncryptionByDefaultRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableEbsEncryptionByDefault`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsEncryption.EnableEbsEncryptionByDefaultRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableEbsEncryptionByDefaultRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableEbsEncryptionByDefaultRequest` | `actionEnableEbsEncryptionByDefaultRequestSchema` | `src/models/action-enable-ebs-encryption-by-default-request.ts` |

### getEbsEncryptionByDefault

- **Signature**: `getEbsEncryptionByDefault(request: EbsEncryption.GetEbsEncryptionByDefaultRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetEbsEncryptionByDefault`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EbsEncryption.GetEbsEncryptionByDefaultRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetEbsEncryptionByDefaultRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetEbsEncryptionByDefaultRequest` | `actionGetEbsEncryptionByDefaultRequestSchema` | `src/models/action-get-ebs-encryption-by-default-request.ts` |

