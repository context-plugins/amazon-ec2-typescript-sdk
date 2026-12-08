<!-- Generated file — do not edit; regenerated with the SDK. -->

# FpgaImageApi — operations

Accessor: `client.fpgaImageApi` · Source: `src/resources/fpga-image-api.ts` · 3 operations · Request types: namespace `FpgaImageApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFpgaImage

- **Signature**: `createFpgaImage(request: FpgaImageApi.CreateFpgaImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateFpgaImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageApi.CreateFpgaImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateFpgaImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateFpgaImageRequest` | `actionCreateFpgaImageRequestSchema` | `src/models/action-create-fpga-image-request.ts` |

### deleteFpgaImage

- **Signature**: `deleteFpgaImage(request: FpgaImageApi.DeleteFpgaImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteFpgaImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageApi.DeleteFpgaImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteFpgaImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteFpgaImageRequest` | `actionDeleteFpgaImageRequestSchema` | `src/models/action-delete-fpga-image-request.ts` |

### describeFpgaImages

- **Signature**: `describeFpgaImages(request: FpgaImageApi.DescribeFpgaImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFpgaImages`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FpgaImageApi.DescribeFpgaImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFpgaImagesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFpgaImagesRequest` | `actionDescribeFpgaImagesRequestSchema` | `src/models/action-describe-fpga-images-request.ts` |

