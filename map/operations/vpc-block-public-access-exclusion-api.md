<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcBlockPublicAccessExclusionApi — operations

Accessor: `client.vpcBlockPublicAccessExclusionApi` · Source: `src/resources/vpc-block-public-access-exclusion-api.ts` · 4 operations · Request types: namespace `VpcBlockPublicAccessExclusionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcBlockPublicAccessExclusion

- **Signature**: `createVpcBlockPublicAccessExclusion(request: VpcBlockPublicAccessExclusionApi.CreateVpcBlockPublicAccessExclusionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcBlockPublicAccessExclusion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcBlockPublicAccessExclusionApi.CreateVpcBlockPublicAccessExclusionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcBlockPublicAccessExclusionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcBlockPublicAccessExclusionRequest` | `actionCreateVpcBlockPublicAccessExclusionRequestSchema` | `src/models/action-create-vpc-block-public-access-exclusion-request.ts` |

### deleteVpcBlockPublicAccessExclusion

- **Signature**: `deleteVpcBlockPublicAccessExclusion(request: VpcBlockPublicAccessExclusionApi.DeleteVpcBlockPublicAccessExclusionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcBlockPublicAccessExclusion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcBlockPublicAccessExclusionApi.DeleteVpcBlockPublicAccessExclusionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcBlockPublicAccessExclusionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcBlockPublicAccessExclusionRequest` | `actionDeleteVpcBlockPublicAccessExclusionRequestSchema` | `src/models/action-delete-vpc-block-public-access-exclusion-request.ts` |

### describeVpcBlockPublicAccessExclusions

- **Signature**: `describeVpcBlockPublicAccessExclusions(request: VpcBlockPublicAccessExclusionApi.DescribeVpcBlockPublicAccessExclusionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcBlockPublicAccessExclusions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcBlockPublicAccessExclusionApi.DescribeVpcBlockPublicAccessExclusionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcBlockPublicAccessExclusionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcBlockPublicAccessExclusionsRequest` | `actionDescribeVpcBlockPublicAccessExclusionsRequestSchema` | `src/models/action-describe-vpc-block-public-access-exclusions-request.ts` |

### modifyVpcBlockPublicAccessExclusion

- **Signature**: `modifyVpcBlockPublicAccessExclusion(request: VpcBlockPublicAccessExclusionApi.ModifyVpcBlockPublicAccessExclusionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcBlockPublicAccessExclusion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcBlockPublicAccessExclusionApi.ModifyVpcBlockPublicAccessExclusionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcBlockPublicAccessExclusionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcBlockPublicAccessExclusionRequest` | `actionModifyVpcBlockPublicAccessExclusionRequestSchema` | `src/models/action-modify-vpc-block-public-access-exclusion-request.ts` |

