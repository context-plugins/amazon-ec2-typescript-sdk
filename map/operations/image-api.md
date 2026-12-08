<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImageApi — operations

Accessor: `client.imageApi` · Source: `src/resources/image-api.ts` · 10 operations · Request types: namespace `ImageApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createImage2

- **Signature**: `createImage2(request: ImageApi.CreateImage2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.CreateImage2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateImageRequest` | `actionCreateImageRequestSchema` | `src/models/action-create-image-request.ts` |

### deregisterImage2

- **Signature**: `deregisterImage2(request: ImageApi.DeregisterImage2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeregisterImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.DeregisterImage2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterImageRequest` | `actionDeregisterImageRequestSchema` | `src/models/action-deregister-image-request.ts` |

### describeImages2

- **Signature**: `describeImages2(request: ImageApi.DescribeImages2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImages`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.DescribeImages2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImagesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImagesRequest` | `actionDescribeImagesRequestSchema` | `src/models/action-describe-images-request.ts` |

### disableImage

- **Signature**: `disableImage(request: ImageApi.DisableImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.DisableImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableImageRequest` | `actionDisableImageRequestSchema` | `src/models/action-disable-image-request.ts` |

### enableImage

- **Signature**: `enableImage(request: ImageApi.EnableImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.EnableImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableImageRequest` | `actionEnableImageRequestSchema` | `src/models/action-enable-image-request.ts` |

### exportImage

- **Signature**: `exportImage(request: ImageApi.ExportImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExportImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.ExportImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExportImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExportImageRequest` | `actionExportImageRequestSchema` | `src/models/action-export-image-request.ts` |

### importImage

- **Signature**: `importImage(request: ImageApi.ImportImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.ImportImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportImageRequest` | `actionImportImageRequestSchema` | `src/models/action-import-image-request.ts` |

### listImagesInRecycleBin

- **Signature**: `listImagesInRecycleBin(request: ImageApi.ListImagesInRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListImagesInRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.ListImagesInRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListImagesInRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListImagesInRecycleBinRequest` | `actionListImagesInRecycleBinRequestSchema` | `src/models/action-list-images-in-recycle-bin-request.ts` |

### registerImage

- **Signature**: `registerImage(request: ImageApi.RegisterImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RegisterImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.RegisterImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterImageRequest` | `actionRegisterImageRequestSchema` | `src/models/action-register-image-request.ts` |

### restoreImageFromRecycleBin

- **Signature**: `restoreImageFromRecycleBin(request: ImageApi.RestoreImageFromRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreImageFromRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageApi.RestoreImageFromRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreImageFromRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreImageFromRecycleBinRequest` | `actionRestoreImageFromRecycleBinRequestSchema` | `src/models/action-restore-image-from-recycle-bin-request.ts` |

