<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkInterfacePermissionApi — operations

Accessor: `client.networkInterfacePermissionApi` · Source: `src/resources/network-interface-permission-api.ts` · 3 operations · Request types: namespace `NetworkInterfacePermissionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNetworkInterfacePermission

- **Signature**: `createNetworkInterfacePermission(request: NetworkInterfacePermissionApi.CreateNetworkInterfacePermissionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkInterfacePermission`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfacePermissionApi.CreateNetworkInterfacePermissionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkInterfacePermissionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkInterfacePermissionRequest` | `actionCreateNetworkInterfacePermissionRequestSchema` | `src/models/action-create-network-interface-permission-request.ts` |

### deleteNetworkInterfacePermission

- **Signature**: `deleteNetworkInterfacePermission(request: NetworkInterfacePermissionApi.DeleteNetworkInterfacePermissionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInterfacePermission`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfacePermissionApi.DeleteNetworkInterfacePermissionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInterfacePermissionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInterfacePermissionRequest` | `actionDeleteNetworkInterfacePermissionRequestSchema` | `src/models/action-delete-network-interface-permission-request.ts` |

### describeNetworkInterfacePermissions

- **Signature**: `describeNetworkInterfacePermissions(request: NetworkInterfacePermissionApi.DescribeNetworkInterfacePermissionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInterfacePermissions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NetworkInterfacePermissionApi.DescribeNetworkInterfacePermissionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInterfacePermissionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInterfacePermissionsRequest` | `actionDescribeNetworkInterfacePermissionsRequestSchema` | `src/models/action-describe-network-interface-permissions-request.ts` |

