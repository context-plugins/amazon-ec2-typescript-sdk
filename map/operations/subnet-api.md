<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubnetApi — operations

Accessor: `client.subnetApi` · Source: `src/resources/subnet-api.ts` · 3 operations · Request types: namespace `SubnetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubnet

- **Signature**: `createSubnet(request: SubnetApi.CreateSubnetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSubnet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetApi.CreateSubnetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSubnetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSubnetRequest` | `actionCreateSubnetRequestSchema` | `src/models/action-create-subnet-request.ts` |

### deleteSubnet

- **Signature**: `deleteSubnet(request: SubnetApi.DeleteSubnetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSubnet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetApi.DeleteSubnetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSubnetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSubnetRequest` | `actionDeleteSubnetRequestSchema` | `src/models/action-delete-subnet-request.ts` |

### describeSubnets

- **Signature**: `describeSubnets(request: SubnetApi.DescribeSubnetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSubnets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SubnetApi.DescribeSubnetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSubnetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSubnetsRequest` | `actionDescribeSubnetsRequestSchema` | `src/models/action-describe-subnets-request.ts` |

