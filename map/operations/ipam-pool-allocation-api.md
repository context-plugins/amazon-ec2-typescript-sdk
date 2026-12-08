<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamPoolAllocationApi — operations

Accessor: `client.ipamPoolAllocationApi` · Source: `src/resources/ipam-pool-allocation-api.ts` · 3 operations · Request types: namespace `IpamPoolAllocationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeIpamPoolAllocations

- **Signature**: `describeIpamPoolAllocations(request: IpamPoolAllocationApi.DescribeIpamPoolAllocationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamPoolAllocations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolAllocationApi.DescribeIpamPoolAllocationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamPoolAllocationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamPoolAllocationsRequest` | `actionDescribeIpamPoolAllocationsRequestSchema` | `src/models/action-describe-ipam-pool-allocations-request.ts` |

### getIpamPoolAllocations

- **Signature**: `getIpamPoolAllocations(request: IpamPoolAllocationApi.GetIpamPoolAllocationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPoolAllocations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolAllocationApi.GetIpamPoolAllocationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPoolAllocationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPoolAllocationsRequest` | `actionGetIpamPoolAllocationsRequestSchema` | `src/models/action-get-ipam-pool-allocations-request.ts` |

### modifyIpamPoolAllocation

- **Signature**: `modifyIpamPoolAllocation(request: IpamPoolAllocationApi.ModifyIpamPoolAllocationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamPoolAllocation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPoolAllocationApi.ModifyIpamPoolAllocationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamPoolAllocationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamPoolAllocationRequest` | `actionModifyIpamPoolAllocationRequestSchema` | `src/models/action-modify-ipam-pool-allocation-request.ts` |

