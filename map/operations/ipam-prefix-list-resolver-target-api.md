<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamPrefixListResolverTargetApi — operations

Accessor: `client.ipamPrefixListResolverTargetApi` · Source: `src/resources/ipam-prefix-list-resolver-target-api.ts` · 4 operations · Request types: namespace `IpamPrefixListResolverTargetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamPrefixListResolverTarget

- **Signature**: `createIpamPrefixListResolverTarget(request: IpamPrefixListResolverTargetApi.CreateIpamPrefixListResolverTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamPrefixListResolverTarget`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverTargetApi.CreateIpamPrefixListResolverTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamPrefixListResolverTargetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamPrefixListResolverTargetRequest` | `actionCreateIpamPrefixListResolverTargetRequestSchema` | `src/models/action-create-ipam-prefix-list-resolver-target-request.ts` |

### deleteIpamPrefixListResolverTarget

- **Signature**: `deleteIpamPrefixListResolverTarget(request: IpamPrefixListResolverTargetApi.DeleteIpamPrefixListResolverTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamPrefixListResolverTarget`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverTargetApi.DeleteIpamPrefixListResolverTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamPrefixListResolverTargetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamPrefixListResolverTargetRequest` | `actionDeleteIpamPrefixListResolverTargetRequestSchema` | `src/models/action-delete-ipam-prefix-list-resolver-target-request.ts` |

### describeIpamPrefixListResolverTargets

- **Signature**: `describeIpamPrefixListResolverTargets(request: IpamPrefixListResolverTargetApi.DescribeIpamPrefixListResolverTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamPrefixListResolverTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverTargetApi.DescribeIpamPrefixListResolverTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamPrefixListResolverTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamPrefixListResolverTargetsRequest` | `actionDescribeIpamPrefixListResolverTargetsRequestSchema` | `src/models/action-describe-ipam-prefix-list-resolver-targets-request.ts` |

### modifyIpamPrefixListResolverTarget

- **Signature**: `modifyIpamPrefixListResolverTarget(request: IpamPrefixListResolverTargetApi.ModifyIpamPrefixListResolverTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamPrefixListResolverTarget`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverTargetApi.ModifyIpamPrefixListResolverTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamPrefixListResolverTargetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamPrefixListResolverTargetRequest` | `actionModifyIpamPrefixListResolverTargetRequestSchema` | `src/models/action-modify-ipam-prefix-list-resolver-target-request.ts` |

