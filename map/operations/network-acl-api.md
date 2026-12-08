<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkAclApi — operations

Accessor: `client.networkAclApi` · Source: `src/resources/network-acl-api.ts` · 3 operations · Request types: namespace `NetworkAclApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkAcl

- **Signature**: `createNetworkAcl(request: NetworkAclApi.CreateNetworkAclRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkAcl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkAclApi.CreateNetworkAclRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkAclRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkAclRequest` | `actionCreateNetworkAclRequestSchema` | `src/models/action-create-network-acl-request.ts` |

### deleteNetworkAcl

- **Signature**: `deleteNetworkAcl(request: NetworkAclApi.DeleteNetworkAclRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkAcl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkAclApi.DeleteNetworkAclRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkAclRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkAclRequest` | `actionDeleteNetworkAclRequestSchema` | `src/models/action-delete-network-acl-request.ts` |

### describeNetworkAcls

- **Signature**: `describeNetworkAcls(request: NetworkAclApi.DescribeNetworkAclsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkAcls`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkAclApi.DescribeNetworkAclsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkAclsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkAclsRequest` | `actionDescribeNetworkAclsRequestSchema` | `src/models/action-describe-network-acls-request.ts` |

