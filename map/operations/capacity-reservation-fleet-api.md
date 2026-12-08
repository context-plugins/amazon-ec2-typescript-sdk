<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityReservationFleetApi — operations

Accessor: `client.capacityReservationFleetApi` · Source: `src/resources/capacity-reservation-fleet-api.ts` · 4 operations · Request types: namespace `CapacityReservationFleetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCapacityReservationFleets

- **Signature**: `cancelCapacityReservationFleets(request: CapacityReservationFleetApi.CancelCapacityReservationFleetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelCapacityReservationFleets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationFleetApi.CancelCapacityReservationFleetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelCapacityReservationFleetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelCapacityReservationFleetsRequest` | `actionCancelCapacityReservationFleetsRequestSchema` | `src/models/action-cancel-capacity-reservation-fleets-request.ts` |

### createCapacityReservationFleet

- **Signature**: `createCapacityReservationFleet(request: CapacityReservationFleetApi.CreateCapacityReservationFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityReservationFleet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationFleetApi.CreateCapacityReservationFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityReservationFleetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityReservationFleetRequest` | `actionCreateCapacityReservationFleetRequestSchema` | `src/models/action-create-capacity-reservation-fleet-request.ts` |

### describeCapacityReservationFleets

- **Signature**: `describeCapacityReservationFleets(request: CapacityReservationFleetApi.DescribeCapacityReservationFleetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservationFleets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationFleetApi.DescribeCapacityReservationFleetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationFleetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationFleetsRequest` | `actionDescribeCapacityReservationFleetsRequestSchema` | `src/models/action-describe-capacity-reservation-fleets-request.ts` |

### modifyCapacityReservationFleet

- **Signature**: `modifyCapacityReservationFleet(request: CapacityReservationFleetApi.ModifyCapacityReservationFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyCapacityReservationFleet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationFleetApi.ModifyCapacityReservationFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyCapacityReservationFleetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyCapacityReservationFleetRequest` | `actionModifyCapacityReservationFleetRequestSchema` | `src/models/action-modify-capacity-reservation-fleet-request.ts` |

