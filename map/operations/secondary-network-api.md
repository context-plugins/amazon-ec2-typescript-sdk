<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecondaryNetworkApi — operations

Accessor: `client.secondaryNetworkApi` · Source: `src/resources/secondary-network-api.ts` · 3 operations · Request types: namespace `SecondaryNetworkApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecondaryNetwork

- **Signature**: `createSecondaryNetwork(request: SecondaryNetworkApi.CreateSecondaryNetworkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSecondaryNetwork`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondaryNetworkApi.CreateSecondaryNetworkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSecondaryNetworkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSecondaryNetworkRequest` | `actionCreateSecondaryNetworkRequestSchema` | `src/models/action-create-secondary-network-request.ts` |

### deleteSecondaryNetwork

- **Signature**: `deleteSecondaryNetwork(request: SecondaryNetworkApi.DeleteSecondaryNetworkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSecondaryNetwork`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondaryNetworkApi.DeleteSecondaryNetworkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSecondaryNetworkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSecondaryNetworkRequest` | `actionDeleteSecondaryNetworkRequestSchema` | `src/models/action-delete-secondary-network-request.ts` |

### describeSecondaryNetworks

- **Signature**: `describeSecondaryNetworks(request: SecondaryNetworkApi.DescribeSecondaryNetworksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecondaryNetworks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondaryNetworkApi.DescribeSecondaryNetworksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecondaryNetworksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecondaryNetworksRequest` | `actionDescribeSecondaryNetworksRequestSchema` | `src/models/action-describe-secondary-networks-request.ts` |

