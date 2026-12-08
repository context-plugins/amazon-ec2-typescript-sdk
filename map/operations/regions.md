<!-- Generated file — do not edit; regenerated with the SDK. -->

# Regions — operations

Accessor: `client.regions` · Source: `src/resources/regions.ts` · 2 operations · Request types: namespace `Regions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeAvailabilityZones2

- **Signature**: `describeAvailabilityZones2(request: Regions.DescribeAvailabilityZones2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAvailabilityZones`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Regions.DescribeAvailabilityZones2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAvailabilityZonesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAvailabilityZonesRequest` | `actionDescribeAvailabilityZonesRequestSchema` | `src/models/action-describe-availability-zones-request.ts` |

### describeRegions

- **Signature**: `describeRegions(request: Regions.DescribeRegionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeRegions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Regions.DescribeRegionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRegionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRegionsRequest` | `actionDescribeRegionsRequestSchema` | `src/models/action-describe-regions-request.ts` |

