<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamPolicyApi — operations

Accessor: `client.ipamPolicyApi` · Source: `src/resources/ipam-policy-api.ts` · 5 operations · Request types: namespace `IpamPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamPolicy

- **Signature**: `createIpamPolicy(request: IpamPolicyApi.CreateIpamPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPolicyApi.CreateIpamPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamPolicyRequest` | `actionCreateIpamPolicyRequestSchema` | `src/models/action-create-ipam-policy-request.ts` |

### deleteIpamPolicy

- **Signature**: `deleteIpamPolicy(request: IpamPolicyApi.DeleteIpamPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPolicyApi.DeleteIpamPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamPolicyRequest` | `actionDeleteIpamPolicyRequestSchema` | `src/models/action-delete-ipam-policy-request.ts` |

### describeIpamPolicies

- **Signature**: `describeIpamPolicies(request: IpamPolicyApi.DescribeIpamPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPolicyApi.DescribeIpamPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamPoliciesRequest` | `actionDescribeIpamPoliciesRequestSchema` | `src/models/action-describe-ipam-policies-request.ts` |

### disableIpamPolicy

- **Signature**: `disableIpamPolicy(request: IpamPolicyApi.DisableIpamPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableIpamPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPolicyApi.DisableIpamPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableIpamPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableIpamPolicyRequest` | `actionDisableIpamPolicyRequestSchema` | `src/models/action-disable-ipam-policy-request.ts` |

### enableIpamPolicy

- **Signature**: `enableIpamPolicy(request: IpamPolicyApi.EnableIpamPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableIpamPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamPolicyApi.EnableIpamPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableIpamPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableIpamPolicyRequest` | `actionEnableIpamPolicyRequestSchema` | `src/models/action-enable-ipam-policy-request.ts` |

