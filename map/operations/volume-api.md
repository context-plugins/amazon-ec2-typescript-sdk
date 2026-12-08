<!-- Generated file — do not edit; regenerated with the SDK. -->

# VolumeApi — operations

Accessor: `client.volumeApi` · Source: `src/resources/volume-api.ts` · 9 operations · Request types: namespace `VolumeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachVolume

- **Signature**: `attachVolume(request: VolumeApi.AttachVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.AttachVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachVolumeRequest` | `actionAttachVolumeRequestSchema` | `src/models/action-attach-volume-request.ts` |

### createVolume

- **Signature**: `createVolume(request: VolumeApi.CreateVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.CreateVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVolumeRequest` | `actionCreateVolumeRequestSchema` | `src/models/action-create-volume-request.ts` |

### deleteVolume

- **Signature**: `deleteVolume(request: VolumeApi.DeleteVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.DeleteVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVolumeRequest` | `actionDeleteVolumeRequestSchema` | `src/models/action-delete-volume-request.ts` |

### describeVolumes

- **Signature**: `describeVolumes(request: VolumeApi.DescribeVolumesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVolumes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.DescribeVolumesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVolumesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVolumesRequest` | `actionDescribeVolumesRequestSchema` | `src/models/action-describe-volumes-request.ts` |

### detachVolume

- **Signature**: `detachVolume(request: VolumeApi.DetachVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.DetachVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachVolumeRequest` | `actionDetachVolumeRequestSchema` | `src/models/action-detach-volume-request.ts` |

### importVolume

- **Signature**: `importVolume(request: VolumeApi.ImportVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.ImportVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportVolumeRequest` | `actionImportVolumeRequestSchema` | `src/models/action-import-volume-request.ts` |

### listVolumesInRecycleBin

- **Signature**: `listVolumesInRecycleBin(request: VolumeApi.ListVolumesInRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListVolumesInRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.ListVolumesInRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListVolumesInRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListVolumesInRecycleBinRequest` | `actionListVolumesInRecycleBinRequestSchema` | `src/models/action-list-volumes-in-recycle-bin-request.ts` |

### modifyVolume

- **Signature**: `modifyVolume(request: VolumeApi.ModifyVolumeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVolume`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.ModifyVolumeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVolumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVolumeRequest` | `actionModifyVolumeRequestSchema` | `src/models/action-modify-volume-request.ts` |

### restoreVolumeFromRecycleBin

- **Signature**: `restoreVolumeFromRecycleBin(request: VolumeApi.RestoreVolumeFromRecycleBinRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreVolumeFromRecycleBin`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VolumeApi.RestoreVolumeFromRecycleBinRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreVolumeFromRecycleBinRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreVolumeFromRecycleBinRequest` | `actionRestoreVolumeFromRecycleBinRequestSchema` | `src/models/action-restore-volume-from-recycle-bin-request.ts` |

