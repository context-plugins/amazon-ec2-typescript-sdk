<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficMirrorSessionApi — operations

Accessor: `client.trafficMirrorSessionApi` · Source: `src/resources/traffic-mirror-session-api.ts` · 4 operations · Request types: namespace `TrafficMirrorSessionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrafficMirrorSession

- **Signature**: `createTrafficMirrorSession(request: TrafficMirrorSessionApi.CreateTrafficMirrorSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTrafficMirrorSession`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorSessionApi.CreateTrafficMirrorSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTrafficMirrorSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTrafficMirrorSessionRequest` | `actionCreateTrafficMirrorSessionRequestSchema` | `src/models/action-create-traffic-mirror-session-request.ts` |

### deleteTrafficMirrorSession

- **Signature**: `deleteTrafficMirrorSession(request: TrafficMirrorSessionApi.DeleteTrafficMirrorSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTrafficMirrorSession`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorSessionApi.DeleteTrafficMirrorSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTrafficMirrorSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTrafficMirrorSessionRequest` | `actionDeleteTrafficMirrorSessionRequestSchema` | `src/models/action-delete-traffic-mirror-session-request.ts` |

### describeTrafficMirrorSessions

- **Signature**: `describeTrafficMirrorSessions(request: TrafficMirrorSessionApi.DescribeTrafficMirrorSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTrafficMirrorSessions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorSessionApi.DescribeTrafficMirrorSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrafficMirrorSessionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrafficMirrorSessionsRequest` | `actionDescribeTrafficMirrorSessionsRequestSchema` | `src/models/action-describe-traffic-mirror-sessions-request.ts` |

### modifyTrafficMirrorSession

- **Signature**: `modifyTrafficMirrorSession(request: TrafficMirrorSessionApi.ModifyTrafficMirrorSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTrafficMirrorSession`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorSessionApi.ModifyTrafficMirrorSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTrafficMirrorSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTrafficMirrorSessionRequest` | `actionModifyTrafficMirrorSessionRequestSchema` | `src/models/action-modify-traffic-mirror-session-request.ts` |

