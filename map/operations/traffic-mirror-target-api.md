<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficMirrorTargetApi — operations

Accessor: `client.trafficMirrorTargetApi` · Source: `src/resources/traffic-mirror-target-api.ts` · 3 operations · Request types: namespace `TrafficMirrorTargetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrafficMirrorTarget

- **Signature**: `createTrafficMirrorTarget(request: TrafficMirrorTargetApi.CreateTrafficMirrorTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTrafficMirrorTarget`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorTargetApi.CreateTrafficMirrorTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTrafficMirrorTargetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTrafficMirrorTargetRequest` | `actionCreateTrafficMirrorTargetRequestSchema` | `src/models/action-create-traffic-mirror-target-request.ts` |

### deleteTrafficMirrorTarget

- **Signature**: `deleteTrafficMirrorTarget(request: TrafficMirrorTargetApi.DeleteTrafficMirrorTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTrafficMirrorTarget`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorTargetApi.DeleteTrafficMirrorTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTrafficMirrorTargetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTrafficMirrorTargetRequest` | `actionDeleteTrafficMirrorTargetRequestSchema` | `src/models/action-delete-traffic-mirror-target-request.ts` |

### describeTrafficMirrorTargets

- **Signature**: `describeTrafficMirrorTargets(request: TrafficMirrorTargetApi.DescribeTrafficMirrorTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTrafficMirrorTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorTargetApi.DescribeTrafficMirrorTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrafficMirrorTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrafficMirrorTargetsRequest` | `actionDescribeTrafficMirrorTargetsRequestSchema` | `src/models/action-describe-traffic-mirror-targets-request.ts` |

