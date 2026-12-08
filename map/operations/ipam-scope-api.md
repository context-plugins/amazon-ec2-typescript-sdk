<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamScopeApi — operations

Accessor: `client.ipamScopeApi` · Source: `src/resources/ipam-scope-api.ts` · 4 operations · Request types: namespace `IpamScopeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamScope

- **Signature**: `createIpamScope(request: IpamScopeApi.CreateIpamScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamScope`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamScopeApi.CreateIpamScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamScopeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamScopeRequest` | `actionCreateIpamScopeRequestSchema` | `src/models/action-create-ipam-scope-request.ts` |

### deleteIpamScope

- **Signature**: `deleteIpamScope(request: IpamScopeApi.DeleteIpamScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamScope`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamScopeApi.DeleteIpamScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamScopeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamScopeRequest` | `actionDeleteIpamScopeRequestSchema` | `src/models/action-delete-ipam-scope-request.ts` |

### describeIpamScopes

- **Signature**: `describeIpamScopes(request: IpamScopeApi.DescribeIpamScopesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamScopes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamScopeApi.DescribeIpamScopesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamScopesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamScopesRequest` | `actionDescribeIpamScopesRequestSchema` | `src/models/action-describe-ipam-scopes-request.ts` |

### modifyIpamScope

- **Signature**: `modifyIpamScope(request: IpamScopeApi.ModifyIpamScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamScope`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamScopeApi.ModifyIpamScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamScopeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamScopeRequest` | `actionModifyIpamScopeRequestSchema` | `src/models/action-modify-ipam-scope-request.ts` |

