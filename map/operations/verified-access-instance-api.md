<!-- Generated file — do not edit; regenerated with the SDK. -->

# VerifiedAccessInstanceApi — operations

Accessor: `client.verifiedAccessInstanceApi` · Source: `src/resources/verified-access-instance-api.ts` · 4 operations · Request types: namespace `VerifiedAccessInstanceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVerifiedAccessInstance

- **Signature**: `createVerifiedAccessInstance(request: VerifiedAccessInstanceApi.CreateVerifiedAccessInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVerifiedAccessInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessInstanceApi.CreateVerifiedAccessInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVerifiedAccessInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVerifiedAccessInstanceRequest` | `actionCreateVerifiedAccessInstanceRequestSchema` | `src/models/action-create-verified-access-instance-request.ts` |

### deleteVerifiedAccessInstance

- **Signature**: `deleteVerifiedAccessInstance(request: VerifiedAccessInstanceApi.DeleteVerifiedAccessInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVerifiedAccessInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessInstanceApi.DeleteVerifiedAccessInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVerifiedAccessInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVerifiedAccessInstanceRequest` | `actionDeleteVerifiedAccessInstanceRequestSchema` | `src/models/action-delete-verified-access-instance-request.ts` |

### describeVerifiedAccessInstances

- **Signature**: `describeVerifiedAccessInstances(request: VerifiedAccessInstanceApi.DescribeVerifiedAccessInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVerifiedAccessInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessInstanceApi.DescribeVerifiedAccessInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVerifiedAccessInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVerifiedAccessInstancesRequest` | `actionDescribeVerifiedAccessInstancesRequestSchema` | `src/models/action-describe-verified-access-instances-request.ts` |

### modifyVerifiedAccessInstance

- **Signature**: `modifyVerifiedAccessInstance(request: VerifiedAccessInstanceApi.ModifyVerifiedAccessInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessInstanceApi.ModifyVerifiedAccessInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessInstanceRequest` | `actionModifyVerifiedAccessInstanceRequestSchema` | `src/models/action-modify-verified-access-instance-request.ts` |

