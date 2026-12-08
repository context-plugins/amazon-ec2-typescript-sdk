<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcClassicLinkDnsSupport — operations

Accessor: `client.vpcClassicLinkDnsSupport` · Source: `src/resources/vpc-classic-link-dns-support.ts` · 3 operations · Request types: namespace `VpcClassicLinkDnsSupport`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeVpcClassicLinkDnsSupport

- **Signature**: `describeVpcClassicLinkDnsSupport(request: VpcClassicLinkDnsSupport.DescribeVpcClassicLinkDnsSupportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcClassicLinkDnsSupport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkDnsSupport.DescribeVpcClassicLinkDnsSupportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcClassicLinkDnsSupportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcClassicLinkDnsSupportRequest` | `actionDescribeVpcClassicLinkDnsSupportRequestSchema` | `src/models/action-describe-vpc-classic-link-dns-support-request.ts` |

### disableVpcClassicLinkDnsSupport

- **Signature**: `disableVpcClassicLinkDnsSupport(request: VpcClassicLinkDnsSupport.DisableVpcClassicLinkDnsSupportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableVpcClassicLinkDnsSupport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkDnsSupport.DisableVpcClassicLinkDnsSupportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableVpcClassicLinkDnsSupportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableVpcClassicLinkDnsSupportRequest` | `actionDisableVpcClassicLinkDnsSupportRequestSchema` | `src/models/action-disable-vpc-classic-link-dns-support-request.ts` |

### enableVpcClassicLinkDnsSupport

- **Signature**: `enableVpcClassicLinkDnsSupport(request: VpcClassicLinkDnsSupport.EnableVpcClassicLinkDnsSupportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableVpcClassicLinkDnsSupport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkDnsSupport.EnableVpcClassicLinkDnsSupportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableVpcClassicLinkDnsSupportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableVpcClassicLinkDnsSupportRequest` | `actionEnableVpcClassicLinkDnsSupportRequestSchema` | `src/models/action-enable-vpc-classic-link-dns-support-request.ts` |

