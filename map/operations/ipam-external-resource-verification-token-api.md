<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamExternalResourceVerificationTokenApi — operations

Accessor: `client.ipamExternalResourceVerificationTokenApi` · Source: `src/resources/ipam-external-resource-verification-token-api.ts` · 3 operations · Request types: namespace `IpamExternalResourceVerificationTokenApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpamExternalResourceVerificationToken

- **Signature**: `createIpamExternalResourceVerificationToken(request: IpamExternalResourceVerificationTokenApi.CreateIpamExternalResourceVerificationTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateIpamExternalResourceVerificationToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamExternalResourceVerificationTokenApi.CreateIpamExternalResourceVerificationTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateIpamExternalResourceVerificationTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateIpamExternalResourceVerificationTokenRequest` | `actionCreateIpamExternalResourceVerificationTokenRequestSchema` | `src/models/action-create-ipam-external-resource-verification-token-request.ts` |

### deleteIpamExternalResourceVerificationToken

- **Signature**: `deleteIpamExternalResourceVerificationToken(request: IpamExternalResourceVerificationTokenApi.DeleteIpamExternalResourceVerificationTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteIpamExternalResourceVerificationToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamExternalResourceVerificationTokenApi.DeleteIpamExternalResourceVerificationTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteIpamExternalResourceVerificationTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteIpamExternalResourceVerificationTokenRequest` | `actionDeleteIpamExternalResourceVerificationTokenRequestSchema` | `src/models/action-delete-ipam-external-resource-verification-token-request.ts` |

### describeIpamExternalResourceVerificationTokens

- **Signature**: `describeIpamExternalResourceVerificationTokens(request: IpamExternalResourceVerificationTokenApi.DescribeIpamExternalResourceVerificationTokensRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamExternalResourceVerificationTokens`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamExternalResourceVerificationTokenApi.DescribeIpamExternalResourceVerificationTokensRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamExternalResourceVerificationTokensRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamExternalResourceVerificationTokensRequest` | `actionDescribeIpamExternalResourceVerificationTokensRequestSchema` | `src/models/action-describe-ipam-external-resource-verification-tokens-request.ts` |

