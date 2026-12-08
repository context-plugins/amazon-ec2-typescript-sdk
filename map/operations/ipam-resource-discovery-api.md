<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamResourceDiscoveryApi — operations

Accessor: `client.ipamResourceDiscoveryApi` · Source: `src/resources/ipam-resource-discovery-api.ts` · 6 operations · Request types: namespace `IpamResourceDiscoveryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateIpamResourceDiscovery

- **Signature**: `associateIpamResourceDiscovery(request: IpamResourceDiscoveryApi.AssociateIpamResourceDiscoveryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateIpamResourceDiscovery`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.AssociateIpamResourceDiscoveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateIpamResourceDiscoveryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateIpamResourceDiscoveryRequest` | `actionAssociateIpamResourceDiscoveryRequestSchema` | `src/models/action-associate-ipam-resource-discovery-request.ts` |

### createIpamResourceDiscovery

- **Signature**: `createIpamResourceDiscovery(request: IpamResourceDiscoveryApi.CreateIpamResourceDiscoveryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamResourceDiscovery`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.CreateIpamResourceDiscoveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamResourceDiscoveryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamResourceDiscoveryRequest` | `actionCreateIpamResourceDiscoveryRequestSchema` | `src/models/action-create-ipam-resource-discovery-request.ts` |

### deleteIpamResourceDiscovery

- **Signature**: `deleteIpamResourceDiscovery(request: IpamResourceDiscoveryApi.DeleteIpamResourceDiscoveryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamResourceDiscovery`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.DeleteIpamResourceDiscoveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamResourceDiscoveryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamResourceDiscoveryRequest` | `actionDeleteIpamResourceDiscoveryRequestSchema` | `src/models/action-delete-ipam-resource-discovery-request.ts` |

### describeIpamResourceDiscoveries

- **Signature**: `describeIpamResourceDiscoveries(request: IpamResourceDiscoveryApi.DescribeIpamResourceDiscoveriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamResourceDiscoveries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.DescribeIpamResourceDiscoveriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamResourceDiscoveriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamResourceDiscoveriesRequest` | `actionDescribeIpamResourceDiscoveriesRequestSchema` | `src/models/action-describe-ipam-resource-discoveries-request.ts` |

### disassociateIpamResourceDiscovery

- **Signature**: `disassociateIpamResourceDiscovery(request: IpamResourceDiscoveryApi.DisassociateIpamResourceDiscoveryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateIpamResourceDiscovery`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.DisassociateIpamResourceDiscoveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateIpamResourceDiscoveryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateIpamResourceDiscoveryRequest` | `actionDisassociateIpamResourceDiscoveryRequestSchema` | `src/models/action-disassociate-ipam-resource-discovery-request.ts` |

### modifyIpamResourceDiscovery

- **Signature**: `modifyIpamResourceDiscovery(request: IpamResourceDiscoveryApi.ModifyIpamResourceDiscoveryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamResourceDiscovery`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamResourceDiscoveryApi.ModifyIpamResourceDiscoveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamResourceDiscoveryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamResourceDiscoveryRequest` | `actionModifyIpamResourceDiscoveryRequestSchema` | `src/models/action-modify-ipam-resource-discovery-request.ts` |

