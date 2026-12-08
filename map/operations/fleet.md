<!-- Generated file — do not edit; regenerated with the SDK. -->

# Fleet — operations

Accessor: `client.fleet` · Source: `src/resources/fleet.ts` · 4 operations · Request types: namespace `Fleet`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFleet

- **Signature**: `createFleet(request: Fleet.CreateFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateFleet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Fleet.CreateFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateFleetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateFleetRequest` | `actionCreateFleetRequestSchema` | `src/models/action-create-fleet-request.ts` |

### deleteFleets

- **Signature**: `deleteFleets(request: Fleet.DeleteFleetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteFleets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Fleet.DeleteFleetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteFleetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteFleetsRequest` | `actionDeleteFleetsRequestSchema` | `src/models/action-delete-fleets-request.ts` |

### describeFleets

- **Signature**: `describeFleets(request: Fleet.DescribeFleetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFleets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Fleet.DescribeFleetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFleetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFleetsRequest` | `actionDescribeFleetsRequestSchema` | `src/models/action-describe-fleets-request.ts` |

### modifyFleet

- **Signature**: `modifyFleet(request: Fleet.ModifyFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyFleet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Fleet.ModifyFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyFleetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyFleetRequest` | `actionModifyFleetRequestSchema` | `src/models/action-modify-fleet-request.ts` |

