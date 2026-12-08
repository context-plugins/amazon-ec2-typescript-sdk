<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkInsightsPathApi — operations

Accessor: `client.networkInsightsPathApi` · Source: `src/resources/network-insights-path-api.ts` · 3 operations · Request types: namespace `NetworkInsightsPathApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkInsightsPath

- **Signature**: `createNetworkInsightsPath(request: NetworkInsightsPathApi.CreateNetworkInsightsPathRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkInsightsPath`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsPathApi.CreateNetworkInsightsPathRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkInsightsPathRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkInsightsPathRequest` | `actionCreateNetworkInsightsPathRequestSchema` | `src/models/action-create-network-insights-path-request.ts` |

### deleteNetworkInsightsPath

- **Signature**: `deleteNetworkInsightsPath(request: NetworkInsightsPathApi.DeleteNetworkInsightsPathRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInsightsPath`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsPathApi.DeleteNetworkInsightsPathRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInsightsPathRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInsightsPathRequest` | `actionDeleteNetworkInsightsPathRequestSchema` | `src/models/action-delete-network-insights-path-request.ts` |

### describeNetworkInsightsPaths

- **Signature**: `describeNetworkInsightsPaths(request: NetworkInsightsPathApi.DescribeNetworkInsightsPathsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInsightsPaths`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInsightsPathApi.DescribeNetworkInsightsPathsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInsightsPathsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInsightsPathsRequest` | `actionDescribeNetworkInsightsPathsRequestSchema` | `src/models/action-describe-network-insights-paths-request.ts` |

