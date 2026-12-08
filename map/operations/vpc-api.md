<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcApi — operations

Accessor: `client.vpcApi` · Source: `src/resources/vpc-api.ts` · 3 operations · Request types: namespace `VpcApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpc

- **Signature**: `createVpc(request: VpcApi.CreateVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcApi.CreateVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcRequest` | `actionCreateVpcRequestSchema` | `src/models/action-create-vpc-request.ts` |

### deleteVpc

- **Signature**: `deleteVpc(request: VpcApi.DeleteVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcApi.DeleteVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcRequest` | `actionDeleteVpcRequestSchema` | `src/models/action-delete-vpc-request.ts` |

### describeVpcs

- **Signature**: `describeVpcs(request: VpcApi.DescribeVpcsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcApi.DescribeVpcsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcsRequest` | `actionDescribeVpcsRequestSchema` | `src/models/action-describe-vpcs-request.ts` |

