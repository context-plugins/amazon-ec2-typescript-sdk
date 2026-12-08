<!-- Generated file — do not edit; regenerated with the SDK. -->

# SpotFleetRequest — operations

Accessor: `client.spotFleetRequest` · Source: `src/resources/spot-fleet-request.ts` · 3 operations · Request types: namespace `SpotFleetRequest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelSpotFleetRequests

- **Signature**: `cancelSpotFleetRequests(request: SpotFleetRequest.CancelSpotFleetRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelSpotFleetRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotFleetRequest.CancelSpotFleetRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelSpotFleetRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelSpotFleetRequestsRequest` | `actionCancelSpotFleetRequestsRequestSchema` | `src/models/action-cancel-spot-fleet-requests-request.ts` |

### describeSpotFleetRequests

- **Signature**: `describeSpotFleetRequests(request: SpotFleetRequest.DescribeSpotFleetRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotFleetRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotFleetRequest.DescribeSpotFleetRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotFleetRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotFleetRequestsRequest` | `actionDescribeSpotFleetRequestsRequestSchema` | `src/models/action-describe-spot-fleet-requests-request.ts` |

### modifySpotFleetRequest

- **Signature**: `modifySpotFleetRequest(request: SpotFleetRequest.ModifySpotFleetRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifySpotFleetRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotFleetRequest.ModifySpotFleetRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifySpotFleetRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifySpotFleetRequestRequest` | `actionModifySpotFleetRequestRequestSchema` | `src/models/action-modify-spot-fleet-request-request.ts` |

