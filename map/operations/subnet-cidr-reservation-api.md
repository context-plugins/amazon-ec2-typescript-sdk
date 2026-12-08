<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubnetCidrReservationApi — operations

Accessor: `client.subnetCidrReservationApi` · Source: `src/resources/subnet-cidr-reservation-api.ts` · 3 operations · Request types: namespace `SubnetCidrReservationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubnetCidrReservation

- **Signature**: `createSubnetCidrReservation(request: SubnetCidrReservationApi.CreateSubnetCidrReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSubnetCidrReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetCidrReservationApi.CreateSubnetCidrReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSubnetCidrReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSubnetCidrReservationRequest` | `actionCreateSubnetCidrReservationRequestSchema` | `src/models/action-create-subnet-cidr-reservation-request.ts` |

### deleteSubnetCidrReservation

- **Signature**: `deleteSubnetCidrReservation(request: SubnetCidrReservationApi.DeleteSubnetCidrReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSubnetCidrReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetCidrReservationApi.DeleteSubnetCidrReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSubnetCidrReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSubnetCidrReservationRequest` | `actionDeleteSubnetCidrReservationRequestSchema` | `src/models/action-delete-subnet-cidr-reservation-request.ts` |

### getSubnetCidrReservations

- **Signature**: `getSubnetCidrReservations(request: SubnetCidrReservationApi.GetSubnetCidrReservationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetSubnetCidrReservations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetCidrReservationApi.GetSubnetCidrReservationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSubnetCidrReservationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSubnetCidrReservationsRequest` | `actionGetSubnetCidrReservationsRequestSchema` | `src/models/action-get-subnet-cidr-reservations-request.ts` |

