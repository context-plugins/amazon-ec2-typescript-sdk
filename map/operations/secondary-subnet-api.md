<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecondarySubnetApi — operations

Accessor: `client.secondarySubnetApi` · Source: `src/resources/secondary-subnet-api.ts` · 3 operations · Request types: namespace `SecondarySubnetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecondarySubnet

- **Signature**: `createSecondarySubnet(request: SecondarySubnetApi.CreateSecondarySubnetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSecondarySubnet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondarySubnetApi.CreateSecondarySubnetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSecondarySubnetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSecondarySubnetRequest` | `actionCreateSecondarySubnetRequestSchema` | `src/models/action-create-secondary-subnet-request.ts` |

### deleteSecondarySubnet

- **Signature**: `deleteSecondarySubnet(request: SecondarySubnetApi.DeleteSecondarySubnetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSecondarySubnet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondarySubnetApi.DeleteSecondarySubnetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSecondarySubnetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSecondarySubnetRequest` | `actionDeleteSecondarySubnetRequestSchema` | `src/models/action-delete-secondary-subnet-request.ts` |

### describeSecondarySubnets

- **Signature**: `describeSecondarySubnets(request: SecondarySubnetApi.DescribeSecondarySubnetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecondarySubnets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecondarySubnetApi.DescribeSecondarySubnetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecondarySubnetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecondarySubnetsRequest` | `actionDescribeSecondarySubnetsRequestSchema` | `src/models/action-describe-secondary-subnets-request.ts` |

