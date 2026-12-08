<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkInsightsAccessScopeApi — operations

Accessor: `client.networkInsightsAccessScopeApi` · Source: `src/resources/network-insights-access-scope-api.ts` · 3 operations · Request types: namespace `NetworkInsightsAccessScopeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkInsightsAccessScope

- **Signature**: `createNetworkInsightsAccessScope(request: NetworkInsightsAccessScopeApi.CreateNetworkInsightsAccessScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkInsightsAccessScope`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsAccessScopeApi.CreateNetworkInsightsAccessScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkInsightsAccessScopeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkInsightsAccessScopeRequest` | `actionCreateNetworkInsightsAccessScopeRequestSchema` | `src/models/action-create-network-insights-access-scope-request.ts` |

### deleteNetworkInsightsAccessScope

- **Signature**: `deleteNetworkInsightsAccessScope(request: NetworkInsightsAccessScopeApi.DeleteNetworkInsightsAccessScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInsightsAccessScope`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsAccessScopeApi.DeleteNetworkInsightsAccessScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInsightsAccessScopeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInsightsAccessScopeRequest` | `actionDeleteNetworkInsightsAccessScopeRequestSchema` | `src/models/action-delete-network-insights-access-scope-request.ts` |

### describeNetworkInsightsAccessScopes

- **Signature**: `describeNetworkInsightsAccessScopes(request: NetworkInsightsAccessScopeApi.DescribeNetworkInsightsAccessScopesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInsightsAccessScopes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsAccessScopeApi.DescribeNetworkInsightsAccessScopesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInsightsAccessScopesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInsightsAccessScopesRequest` | `actionDescribeNetworkInsightsAccessScopesRequestSchema` | `src/models/action-describe-network-insights-access-scopes-request.ts` |

