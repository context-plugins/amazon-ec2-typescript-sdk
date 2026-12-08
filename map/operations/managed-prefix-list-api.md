<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedPrefixListApi — operations

Accessor: `client.managedPrefixListApi` · Source: `src/resources/managed-prefix-list-api.ts` · 4 operations · Request types: namespace `ManagedPrefixListApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createManagedPrefixList

- **Signature**: `createManagedPrefixList(request: ManagedPrefixListApi.CreateManagedPrefixListRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateManagedPrefixList`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedPrefixListApi.CreateManagedPrefixListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateManagedPrefixListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateManagedPrefixListRequest` | `actionCreateManagedPrefixListRequestSchema` | `src/models/action-create-managed-prefix-list-request.ts` |

### deleteManagedPrefixList

- **Signature**: `deleteManagedPrefixList(request: ManagedPrefixListApi.DeleteManagedPrefixListRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteManagedPrefixList`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedPrefixListApi.DeleteManagedPrefixListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteManagedPrefixListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteManagedPrefixListRequest` | `actionDeleteManagedPrefixListRequestSchema` | `src/models/action-delete-managed-prefix-list-request.ts` |

### describeManagedPrefixLists

- **Signature**: `describeManagedPrefixLists(request: ManagedPrefixListApi.DescribeManagedPrefixListsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeManagedPrefixLists`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedPrefixListApi.DescribeManagedPrefixListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeManagedPrefixListsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeManagedPrefixListsRequest` | `actionDescribeManagedPrefixListsRequestSchema` | `src/models/action-describe-managed-prefix-lists-request.ts` |

### modifyManagedPrefixList

- **Signature**: `modifyManagedPrefixList(request: ManagedPrefixListApi.ModifyManagedPrefixListRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyManagedPrefixList`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedPrefixListApi.ModifyManagedPrefixListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyManagedPrefixListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyManagedPrefixListRequest` | `actionModifyManagedPrefixListRequestSchema` | `src/models/action-modify-managed-prefix-list-request.ts` |

