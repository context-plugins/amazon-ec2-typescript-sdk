<!-- Generated file — do not edit; regenerated with the SDK. -->

# CoipPoolApi — operations

Accessor: `client.coipPoolApi` · Source: `src/resources/coip-pool-api.ts` · 3 operations · Request types: namespace `CoipPoolApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCoipPool

- **Signature**: `createCoipPool(request: CoipPoolApi.CreateCoipPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCoipPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CoipPoolApi.CreateCoipPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCoipPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCoipPoolRequest` | `actionCreateCoipPoolRequestSchema` | `src/models/action-create-coip-pool-request.ts` |

### deleteCoipPool

- **Signature**: `deleteCoipPool(request: CoipPoolApi.DeleteCoipPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteCoipPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CoipPoolApi.DeleteCoipPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteCoipPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteCoipPoolRequest` | `actionDeleteCoipPoolRequestSchema` | `src/models/action-delete-coip-pool-request.ts` |

### describeCoipPools

- **Signature**: `describeCoipPools(request: CoipPoolApi.DescribeCoipPoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCoipPools`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CoipPoolApi.DescribeCoipPoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCoipPoolsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCoipPoolsRequest` | `actionDescribeCoipPoolsRequestSchema` | `src/models/action-describe-coip-pools-request.ts` |

