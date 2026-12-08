<!-- Generated file — do not edit; regenerated with the SDK. -->

# PublicIpv4PoolApi — operations

Accessor: `client.publicIpv4PoolApi` · Source: `src/resources/public-ipv4-pool-api.ts` · 3 operations · Request types: namespace `PublicIpv4PoolApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPublicIpv4Pool

- **Signature**: `createPublicIpv4Pool(request: PublicIpv4PoolApi.CreatePublicIpv4PoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreatePublicIpv4Pool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PublicIpv4PoolApi.CreatePublicIpv4PoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreatePublicIpv4PoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreatePublicIpv4PoolRequest` | `actionCreatePublicIpv4PoolRequestSchema` | `src/models/action-create-public-ipv4-pool-request.ts` |

### deletePublicIpv4Pool

- **Signature**: `deletePublicIpv4Pool(request: PublicIpv4PoolApi.DeletePublicIpv4PoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeletePublicIpv4Pool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PublicIpv4PoolApi.DeletePublicIpv4PoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeletePublicIpv4PoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeletePublicIpv4PoolRequest` | `actionDeletePublicIpv4PoolRequestSchema` | `src/models/action-delete-public-ipv4-pool-request.ts` |

### describePublicIpv4Pools

- **Signature**: `describePublicIpv4Pools(request: PublicIpv4PoolApi.DescribePublicIpv4PoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribePublicIpv4Pools`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PublicIpv4PoolApi.DescribePublicIpv4PoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePublicIpv4PoolsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePublicIpv4PoolsRequest` | `actionDescribePublicIpv4PoolsRequestSchema` | `src/models/action-describe-public-ipv4-pools-request.ts` |

