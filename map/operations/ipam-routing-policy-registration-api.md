<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamRoutingPolicyRegistrationApi — operations

Accessor: `client.ipamRoutingPolicyRegistrationApi` · Source: `src/resources/ipam-routing-policy-registration-api.ts` · 5 operations · Request types: namespace `IpamRoutingPolicyRegistrationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchModifyIpamRoutingPolicyRegistrations

- **Signature**: `batchModifyIpamRoutingPolicyRegistrations(request: IpamRoutingPolicyRegistrationApi.BatchModifyIpamRoutingPolicyRegistrationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=BatchModifyIpamRoutingPolicyRegistrations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamRoutingPolicyRegistrationApi.BatchModifyIpamRoutingPolicyRegistrationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionBatchModifyIpamRoutingPolicyRegistrationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionBatchModifyIpamRoutingPolicyRegistrationsRequest` | `actionBatchModifyIpamRoutingPolicyRegistrationsRequestSchema` | `src/models/action-batch-modify-ipam-routing-policy-registrations-request.ts` |

### createIpamRoutingPolicyRegistration

- **Signature**: `createIpamRoutingPolicyRegistration(request: IpamRoutingPolicyRegistrationApi.CreateIpamRoutingPolicyRegistrationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamRoutingPolicyRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamRoutingPolicyRegistrationApi.CreateIpamRoutingPolicyRegistrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamRoutingPolicyRegistrationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamRoutingPolicyRegistrationRequest` | `actionCreateIpamRoutingPolicyRegistrationRequestSchema` | `src/models/action-create-ipam-routing-policy-registration-request.ts` |

### deleteIpamRoutingPolicyRegistration

- **Signature**: `deleteIpamRoutingPolicyRegistration(request: IpamRoutingPolicyRegistrationApi.DeleteIpamRoutingPolicyRegistrationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamRoutingPolicyRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamRoutingPolicyRegistrationApi.DeleteIpamRoutingPolicyRegistrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamRoutingPolicyRegistrationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamRoutingPolicyRegistrationRequest` | `actionDeleteIpamRoutingPolicyRegistrationRequestSchema` | `src/models/action-delete-ipam-routing-policy-registration-request.ts` |

### getIpamRoutingPolicyRegistrations

- **Signature**: `getIpamRoutingPolicyRegistrations(request: IpamRoutingPolicyRegistrationApi.GetIpamRoutingPolicyRegistrationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamRoutingPolicyRegistrations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamRoutingPolicyRegistrationApi.GetIpamRoutingPolicyRegistrationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamRoutingPolicyRegistrationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamRoutingPolicyRegistrationsRequest` | `actionGetIpamRoutingPolicyRegistrationsRequestSchema` | `src/models/action-get-ipam-routing-policy-registrations-request.ts` |

### modifyIpamRoutingPolicyRegistration

- **Signature**: `modifyIpamRoutingPolicyRegistration(request: IpamRoutingPolicyRegistrationApi.ModifyIpamRoutingPolicyRegistrationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamRoutingPolicyRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamRoutingPolicyRegistrationApi.ModifyIpamRoutingPolicyRegistrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamRoutingPolicyRegistrationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamRoutingPolicyRegistrationRequest` | `actionModifyIpamRoutingPolicyRegistrationRequestSchema` | `src/models/action-modify-ipam-routing-policy-registration-request.ts` |

