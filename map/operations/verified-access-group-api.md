<!-- Generated file — do not edit; regenerated with the SDK. -->

# VerifiedAccessGroupApi — operations

Accessor: `client.verifiedAccessGroupApi` · Source: `src/resources/verified-access-group-api.ts` · 4 operations · Request types: namespace `VerifiedAccessGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVerifiedAccessGroup

- **Signature**: `createVerifiedAccessGroup(request: VerifiedAccessGroupApi.CreateVerifiedAccessGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVerifiedAccessGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessGroupApi.CreateVerifiedAccessGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVerifiedAccessGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVerifiedAccessGroupRequest` | `actionCreateVerifiedAccessGroupRequestSchema` | `src/models/action-create-verified-access-group-request.ts` |

### deleteVerifiedAccessGroup

- **Signature**: `deleteVerifiedAccessGroup(request: VerifiedAccessGroupApi.DeleteVerifiedAccessGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVerifiedAccessGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessGroupApi.DeleteVerifiedAccessGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVerifiedAccessGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVerifiedAccessGroupRequest` | `actionDeleteVerifiedAccessGroupRequestSchema` | `src/models/action-delete-verified-access-group-request.ts` |

### describeVerifiedAccessGroups

- **Signature**: `describeVerifiedAccessGroups(request: VerifiedAccessGroupApi.DescribeVerifiedAccessGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVerifiedAccessGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessGroupApi.DescribeVerifiedAccessGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVerifiedAccessGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVerifiedAccessGroupsRequest` | `actionDescribeVerifiedAccessGroupsRequestSchema` | `src/models/action-describe-verified-access-groups-request.ts` |

### modifyVerifiedAccessGroup

- **Signature**: `modifyVerifiedAccessGroup(request: VerifiedAccessGroupApi.ModifyVerifiedAccessGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessGroupApi.ModifyVerifiedAccessGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessGroupRequest` | `actionModifyVerifiedAccessGroupRequestSchema` | `src/models/action-modify-verified-access-group-request.ts` |

