<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientVpnEndpointAuthorizationPolicy — operations

Accessor: `client.clientVpnEndpointAuthorizationPolicy` · Source: `src/resources/client-vpn-endpoint-authorization-policy.ts` · 3 operations · Request types: namespace `ClientVpnEndpointAuthorizationPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteClientVpnEndpointAuthorizationPolicy

- **Signature**: `deleteClientVpnEndpointAuthorizationPolicy(request: ClientVpnEndpointAuthorizationPolicy.DeleteClientVpnEndpointAuthorizationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteClientVpnEndpointAuthorizationPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointAuthorizationPolicy.DeleteClientVpnEndpointAuthorizationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteClientVpnEndpointAuthorizationPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteClientVpnEndpointAuthorizationPolicyRequest` | `actionDeleteClientVpnEndpointAuthorizationPolicyRequestSchema` | `src/models/action-delete-client-vpn-endpoint-authorization-policy-request.ts` |

### getClientVpnEndpointAuthorizationPolicy

- **Signature**: `getClientVpnEndpointAuthorizationPolicy(request: ClientVpnEndpointAuthorizationPolicy.GetClientVpnEndpointAuthorizationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetClientVpnEndpointAuthorizationPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointAuthorizationPolicy.GetClientVpnEndpointAuthorizationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetClientVpnEndpointAuthorizationPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetClientVpnEndpointAuthorizationPolicyRequest` | `actionGetClientVpnEndpointAuthorizationPolicyRequestSchema` | `src/models/action-get-client-vpn-endpoint-authorization-policy-request.ts` |

### modifyClientVpnEndpointAuthorizationPolicy

- **Signature**: `modifyClientVpnEndpointAuthorizationPolicy(request: ClientVpnEndpointAuthorizationPolicy.ModifyClientVpnEndpointAuthorizationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyClientVpnEndpointAuthorizationPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnEndpointAuthorizationPolicy.ModifyClientVpnEndpointAuthorizationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyClientVpnEndpointAuthorizationPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyClientVpnEndpointAuthorizationPolicyRequest` | `actionModifyClientVpnEndpointAuthorizationPolicyRequestSchema` | `src/models/action-modify-client-vpn-endpoint-authorization-policy-request.ts` |

