<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReservedInstancesListingApi — operations

Accessor: `client.reservedInstancesListingApi` · Source: `src/resources/reserved-instances-listing-api.ts` · 3 operations · Request types: namespace `ReservedInstancesListingApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelReservedInstancesListing

- **Signature**: `cancelReservedInstancesListing(request: ReservedInstancesListingApi.CancelReservedInstancesListingRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelReservedInstancesListing`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ReservedInstancesListingApi.CancelReservedInstancesListingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelReservedInstancesListingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelReservedInstancesListingRequest` | `actionCancelReservedInstancesListingRequestSchema` | `src/models/action-cancel-reserved-instances-listing-request.ts` |

### createReservedInstancesListing

- **Signature**: `createReservedInstancesListing(request: ReservedInstancesListingApi.CreateReservedInstancesListingRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateReservedInstancesListing`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ReservedInstancesListingApi.CreateReservedInstancesListingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateReservedInstancesListingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateReservedInstancesListingRequest` | `actionCreateReservedInstancesListingRequestSchema` | `src/models/action-create-reserved-instances-listing-request.ts` |

### describeReservedInstancesListings

- **Signature**: `describeReservedInstancesListings(request: ReservedInstancesListingApi.DescribeReservedInstancesListingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeReservedInstancesListings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ReservedInstancesListingApi.DescribeReservedInstancesListingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeReservedInstancesListingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeReservedInstancesListingsRequest` | `actionDescribeReservedInstancesListingsRequestSchema` | `src/models/action-describe-reserved-instances-listings-request.ts` |

