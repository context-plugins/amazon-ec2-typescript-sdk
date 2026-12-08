<!-- Generated file — do not edit; regenerated with the SDK. -->

# ElasticIps — operations

Accessor: `client.elasticIps` · Source: `src/resources/elastic-ips.ts` · 3 operations · Request types: namespace `ElasticIps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### allocateAddress

- **Signature**: `allocateAddress(request: ElasticIps.AllocateAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AllocateAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ElasticIps.AllocateAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAllocateAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAllocateAddressRequest` | `actionAllocateAddressRequestSchema` | `src/models/action-allocate-address-request.ts` |

### associateAddress

- **Signature**: `associateAddress(request: ElasticIps.AssociateAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ElasticIps.AssociateAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateAddressRequest` | `actionAssociateAddressRequestSchema` | `src/models/action-associate-address-request.ts` |

### releaseAddress

- **Signature**: `releaseAddress(request: ElasticIps.ReleaseAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReleaseAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ElasticIps.ReleaseAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReleaseAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReleaseAddressRequest` | `actionReleaseAddressRequestSchema` | `src/models/action-release-address-request.ts` |

