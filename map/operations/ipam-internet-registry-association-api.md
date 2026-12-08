<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamInternetRegistryAssociationApi — operations

Accessor: `client.ipamInternetRegistryAssociationApi` · Source: `src/resources/ipam-internet-registry-association-api.ts` · 4 operations · Request types: namespace `IpamInternetRegistryAssociationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamInternetRegistryAssociation

- **Signature**: `createIpamInternetRegistryAssociation(request: IpamInternetRegistryAssociationApi.CreateIpamInternetRegistryAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamInternetRegistryAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamInternetRegistryAssociationApi.CreateIpamInternetRegistryAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamInternetRegistryAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamInternetRegistryAssociationRequest` | `actionCreateIpamInternetRegistryAssociationRequestSchema` | `src/models/action-create-ipam-internet-registry-association-request.ts` |

### deleteIpamInternetRegistryAssociation

- **Signature**: `deleteIpamInternetRegistryAssociation(request: IpamInternetRegistryAssociationApi.DeleteIpamInternetRegistryAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamInternetRegistryAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamInternetRegistryAssociationApi.DeleteIpamInternetRegistryAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamInternetRegistryAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamInternetRegistryAssociationRequest` | `actionDeleteIpamInternetRegistryAssociationRequestSchema` | `src/models/action-delete-ipam-internet-registry-association-request.ts` |

### describeIpamInternetRegistryAssociations

- **Signature**: `describeIpamInternetRegistryAssociations(request: IpamInternetRegistryAssociationApi.DescribeIpamInternetRegistryAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamInternetRegistryAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamInternetRegistryAssociationApi.DescribeIpamInternetRegistryAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamInternetRegistryAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamInternetRegistryAssociationsRequest` | `actionDescribeIpamInternetRegistryAssociationsRequestSchema` | `src/models/action-describe-ipam-internet-registry-associations-request.ts` |

### enableIpamInternetRegistryAssociation

- **Signature**: `enableIpamInternetRegistryAssociation(request: IpamInternetRegistryAssociationApi.EnableIpamInternetRegistryAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableIpamInternetRegistryAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamInternetRegistryAssociationApi.EnableIpamInternetRegistryAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableIpamInternetRegistryAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableIpamInternetRegistryAssociationRequest` | `actionEnableIpamInternetRegistryAssociationRequestSchema` | `src/models/action-enable-ipam-internet-registry-association-request.ts` |

