<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityGroups — operations

Accessor: `client.securityGroups` · Source: `src/resources/security-groups.ts` · 6 operations · Request types: namespace `SecurityGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### applySecurityGroupsToClientVpnTargetNetwork

- **Signature**: `applySecurityGroupsToClientVpnTargetNetwork(request: SecurityGroups.ApplySecurityGroupsToClientVpnTargetNetworkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ApplySecurityGroupsToClientVpnTargetNetwork`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.ApplySecurityGroupsToClientVpnTargetNetworkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionApplySecurityGroupsToClientVpnTargetNetworkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionApplySecurityGroupsToClientVpnTargetNetworkRequest` | `actionApplySecurityGroupsToClientVpnTargetNetworkRequestSchema` | `src/models/action-apply-security-groups-to-client-vpn-target-network-request.ts` |

### authorizeSecurityGroupIngress2

- **Signature**: `authorizeSecurityGroupIngress2(request: SecurityGroups.AuthorizeSecurityGroupIngress2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AuthorizeSecurityGroupIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.AuthorizeSecurityGroupIngress2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAuthorizeSecurityGroupIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAuthorizeSecurityGroupIngressRequest` | `actionAuthorizeSecurityGroupIngressRequestSchema` | `src/models/action-authorize-security-group-ingress-request.ts` |

### createSecurityGroup

- **Signature**: `createSecurityGroup(request: SecurityGroups.CreateSecurityGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSecurityGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.CreateSecurityGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSecurityGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSecurityGroupRequest` | `actionCreateSecurityGroupRequestSchema` | `src/models/action-create-security-group-request.ts` |

### deleteSecurityGroup

- **Signature**: `deleteSecurityGroup(request: SecurityGroups.DeleteSecurityGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSecurityGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.DeleteSecurityGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSecurityGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSecurityGroupRequest` | `actionDeleteSecurityGroupRequestSchema` | `src/models/action-delete-security-group-request.ts` |

### describeSecurityGroups

- **Signature**: `describeSecurityGroups(request: SecurityGroups.DescribeSecurityGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecurityGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.DescribeSecurityGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecurityGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecurityGroupsRequest` | `actionDescribeSecurityGroupsRequestSchema` | `src/models/action-describe-security-groups-request.ts` |

### getSecurityGroupsForVpc

- **Signature**: `getSecurityGroupsForVpc(request: SecurityGroups.GetSecurityGroupsForVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetSecurityGroupsForVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SecurityGroups.GetSecurityGroupsForVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSecurityGroupsForVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSecurityGroupsForVpcRequest` | `actionGetSecurityGroupsForVpcRequestSchema` | `src/models/action-get-security-groups-for-vpc-request.ts` |

