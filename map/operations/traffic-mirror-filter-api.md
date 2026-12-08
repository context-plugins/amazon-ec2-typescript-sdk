<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficMirrorFilterApi — operations

Accessor: `client.trafficMirrorFilterApi` · Source: `src/resources/traffic-mirror-filter-api.ts` · 3 operations · Request types: namespace `TrafficMirrorFilterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrafficMirrorFilter

- **Signature**: `createTrafficMirrorFilter(request: TrafficMirrorFilterApi.CreateTrafficMirrorFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTrafficMirrorFilter`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterApi.CreateTrafficMirrorFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTrafficMirrorFilterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTrafficMirrorFilterRequest` | `actionCreateTrafficMirrorFilterRequestSchema` | `src/models/action-create-traffic-mirror-filter-request.ts` |

### deleteTrafficMirrorFilter

- **Signature**: `deleteTrafficMirrorFilter(request: TrafficMirrorFilterApi.DeleteTrafficMirrorFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTrafficMirrorFilter`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterApi.DeleteTrafficMirrorFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTrafficMirrorFilterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTrafficMirrorFilterRequest` | `actionDeleteTrafficMirrorFilterRequestSchema` | `src/models/action-delete-traffic-mirror-filter-request.ts` |

### describeTrafficMirrorFilters

- **Signature**: `describeTrafficMirrorFilters(request: TrafficMirrorFilterApi.DescribeTrafficMirrorFiltersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTrafficMirrorFilters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterApi.DescribeTrafficMirrorFiltersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrafficMirrorFiltersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrafficMirrorFiltersRequest` | `actionDescribeTrafficMirrorFiltersRequestSchema` | `src/models/action-describe-traffic-mirror-filters-request.ts` |

