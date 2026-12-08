<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEncryptionControlApi — operations

Accessor: `client.vpcEncryptionControlApi` · Source: `src/resources/vpc-encryption-control-api.ts` · 4 operations · Request types: namespace `VpcEncryptionControlApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcEncryptionControl

- **Signature**: `createVpcEncryptionControl(request: VpcEncryptionControlApi.CreateVpcEncryptionControlRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcEncryptionControl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEncryptionControlApi.CreateVpcEncryptionControlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcEncryptionControlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcEncryptionControlRequest` | `actionCreateVpcEncryptionControlRequestSchema` | `src/models/action-create-vpc-encryption-control-request.ts` |

### deleteVpcEncryptionControl

- **Signature**: `deleteVpcEncryptionControl(request: VpcEncryptionControlApi.DeleteVpcEncryptionControlRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcEncryptionControl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEncryptionControlApi.DeleteVpcEncryptionControlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcEncryptionControlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcEncryptionControlRequest` | `actionDeleteVpcEncryptionControlRequestSchema` | `src/models/action-delete-vpc-encryption-control-request.ts` |

### describeVpcEncryptionControls

- **Signature**: `describeVpcEncryptionControls(request: VpcEncryptionControlApi.DescribeVpcEncryptionControlsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEncryptionControls`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEncryptionControlApi.DescribeVpcEncryptionControlsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEncryptionControlsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEncryptionControlsRequest` | `actionDescribeVpcEncryptionControlsRequestSchema` | `src/models/action-describe-vpc-encryption-controls-request.ts` |

### modifyVpcEncryptionControl

- **Signature**: `modifyVpcEncryptionControl(request: VpcEncryptionControlApi.ModifyVpcEncryptionControlRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEncryptionControl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEncryptionControlApi.ModifyVpcEncryptionControlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEncryptionControlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEncryptionControlRequest` | `actionModifyVpcEncryptionControlRequestSchema` | `src/models/action-modify-vpc-encryption-control-request.ts` |

