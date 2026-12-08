<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamPrefixListResolverApi — operations

Accessor: `client.ipamPrefixListResolverApi` · Source: `src/resources/ipam-prefix-list-resolver-api.ts` · 4 operations · Request types: namespace `IpamPrefixListResolverApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamPrefixListResolver

- **Signature**: `createIpamPrefixListResolver(request: IpamPrefixListResolverApi.CreateIpamPrefixListResolverRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamPrefixListResolver`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverApi.CreateIpamPrefixListResolverRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamPrefixListResolverRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamPrefixListResolverRequest` | `actionCreateIpamPrefixListResolverRequestSchema` | `src/models/action-create-ipam-prefix-list-resolver-request.ts` |

### deleteIpamPrefixListResolver

- **Signature**: `deleteIpamPrefixListResolver(request: IpamPrefixListResolverApi.DeleteIpamPrefixListResolverRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamPrefixListResolver`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverApi.DeleteIpamPrefixListResolverRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamPrefixListResolverRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamPrefixListResolverRequest` | `actionDeleteIpamPrefixListResolverRequestSchema` | `src/models/action-delete-ipam-prefix-list-resolver-request.ts` |

### describeIpamPrefixListResolvers

- **Signature**: `describeIpamPrefixListResolvers(request: IpamPrefixListResolverApi.DescribeIpamPrefixListResolversRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamPrefixListResolvers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverApi.DescribeIpamPrefixListResolversRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamPrefixListResolversRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamPrefixListResolversRequest` | `actionDescribeIpamPrefixListResolversRequestSchema` | `src/models/action-describe-ipam-prefix-list-resolvers-request.ts` |

### modifyIpamPrefixListResolver

- **Signature**: `modifyIpamPrefixListResolver(request: IpamPrefixListResolverApi.ModifyIpamPrefixListResolverRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamPrefixListResolver`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPrefixListResolverApi.ModifyIpamPrefixListResolverRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamPrefixListResolverRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamPrefixListResolverRequest` | `actionModifyIpamPrefixListResolverRequestSchema` | `src/models/action-modify-ipam-prefix-list-resolver-request.ts` |

