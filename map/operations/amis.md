<!-- Generated file — do not edit; regenerated with the SDK. -->

# Amis — operations

Accessor: `client.amis` · Source: `src/resources/amis.ts` · 3 operations · Request types: namespace `Amis`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createImage

- **Signature**: `createImage(request: Amis.CreateImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Amis.CreateImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateImageRequest` | `actionCreateImageRequestSchema` | `src/models/action-create-image-request.ts` |

### deregisterImage

- **Signature**: `deregisterImage(request: Amis.DeregisterImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeregisterImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Amis.DeregisterImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterImageRequest` | `actionDeregisterImageRequestSchema` | `src/models/action-deregister-image-request.ts` |

### describeImages

- **Signature**: `describeImages(request: Amis.DescribeImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImages`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Amis.DescribeImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImagesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImagesRequest` | `actionDescribeImagesRequestSchema` | `src/models/action-describe-images-request.ts` |

