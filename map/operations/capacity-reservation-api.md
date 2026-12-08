<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityReservationApi — operations

Accessor: `client.capacityReservationApi` · Source: `src/resources/capacity-reservation-api.ts` · 5 operations · Request types: namespace `CapacityReservationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCapacityReservation

- **Signature**: `cancelCapacityReservation(request: CapacityReservationApi.CancelCapacityReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationApi.CancelCapacityReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelCapacityReservationRequest` | `actionCancelCapacityReservationRequestSchema` | `src/models/action-cancel-capacity-reservation-request.ts` |

### createCapacityReservation

- **Signature**: `createCapacityReservation(request: CapacityReservationApi.CreateCapacityReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationApi.CreateCapacityReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityReservationRequest` | `actionCreateCapacityReservationRequestSchema` | `src/models/action-create-capacity-reservation-request.ts` |

### createCapacityReservationBySplitting

- **Signature**: `createCapacityReservationBySplitting(request: CapacityReservationApi.CreateCapacityReservationBySplittingRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityReservationBySplitting`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationApi.CreateCapacityReservationBySplittingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityReservationBySplittingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityReservationBySplittingRequest` | `actionCreateCapacityReservationBySplittingRequestSchema` | `src/models/action-create-capacity-reservation-by-splitting-request.ts` |

### describeCapacityReservations

- **Signature**: `describeCapacityReservations(request: CapacityReservationApi.DescribeCapacityReservationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationApi.DescribeCapacityReservationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationsRequest` | `actionDescribeCapacityReservationsRequestSchema` | `src/models/action-describe-capacity-reservations-request.ts` |

### modifyCapacityReservation

- **Signature**: `modifyCapacityReservation(request: CapacityReservationApi.ModifyCapacityReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CapacityReservationApi.ModifyCapacityReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyCapacityReservationRequest` | `actionModifyCapacityReservationRequestSchema` | `src/models/action-modify-capacity-reservation-request.ts` |

