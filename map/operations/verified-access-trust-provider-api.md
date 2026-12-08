<!-- Generated file — do not edit; regenerated with the SDK. -->

# VerifiedAccessTrustProviderApi — operations

Accessor: `client.verifiedAccessTrustProviderApi` · Source: `src/resources/verified-access-trust-provider-api.ts` · 6 operations · Request types: namespace `VerifiedAccessTrustProviderApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachVerifiedAccessTrustProvider

- **Signature**: `attachVerifiedAccessTrustProvider(request: VerifiedAccessTrustProviderApi.AttachVerifiedAccessTrustProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachVerifiedAccessTrustProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.AttachVerifiedAccessTrustProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachVerifiedAccessTrustProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachVerifiedAccessTrustProviderRequest` | `actionAttachVerifiedAccessTrustProviderRequestSchema` | `src/models/action-attach-verified-access-trust-provider-request.ts` |

### createVerifiedAccessTrustProvider

- **Signature**: `createVerifiedAccessTrustProvider(request: VerifiedAccessTrustProviderApi.CreateVerifiedAccessTrustProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVerifiedAccessTrustProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.CreateVerifiedAccessTrustProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVerifiedAccessTrustProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVerifiedAccessTrustProviderRequest` | `actionCreateVerifiedAccessTrustProviderRequestSchema` | `src/models/action-create-verified-access-trust-provider-request.ts` |

### deleteVerifiedAccessTrustProvider

- **Signature**: `deleteVerifiedAccessTrustProvider(request: VerifiedAccessTrustProviderApi.DeleteVerifiedAccessTrustProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVerifiedAccessTrustProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.DeleteVerifiedAccessTrustProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVerifiedAccessTrustProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVerifiedAccessTrustProviderRequest` | `actionDeleteVerifiedAccessTrustProviderRequestSchema` | `src/models/action-delete-verified-access-trust-provider-request.ts` |

### describeVerifiedAccessTrustProviders

- **Signature**: `describeVerifiedAccessTrustProviders(request: VerifiedAccessTrustProviderApi.DescribeVerifiedAccessTrustProvidersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVerifiedAccessTrustProviders`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.DescribeVerifiedAccessTrustProvidersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVerifiedAccessTrustProvidersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVerifiedAccessTrustProvidersRequest` | `actionDescribeVerifiedAccessTrustProvidersRequestSchema` | `src/models/action-describe-verified-access-trust-providers-request.ts` |

### detachVerifiedAccessTrustProvider

- **Signature**: `detachVerifiedAccessTrustProvider(request: VerifiedAccessTrustProviderApi.DetachVerifiedAccessTrustProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachVerifiedAccessTrustProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.DetachVerifiedAccessTrustProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachVerifiedAccessTrustProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachVerifiedAccessTrustProviderRequest` | `actionDetachVerifiedAccessTrustProviderRequestSchema` | `src/models/action-detach-verified-access-trust-provider-request.ts` |

### modifyVerifiedAccessTrustProvider

- **Signature**: `modifyVerifiedAccessTrustProvider(request: VerifiedAccessTrustProviderApi.ModifyVerifiedAccessTrustProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessTrustProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VerifiedAccessTrustProviderApi.ModifyVerifiedAccessTrustProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessTrustProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessTrustProviderRequest` | `actionModifyVerifiedAccessTrustProviderRequestSchema` | `src/models/action-modify-verified-access-trust-provider-request.ts` |

