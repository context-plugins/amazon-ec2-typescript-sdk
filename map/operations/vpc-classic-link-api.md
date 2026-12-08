<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcClassicLinkApi — operations

Accessor: `client.vpcClassicLinkApi` · Source: `src/resources/vpc-classic-link-api.ts` · 3 operations · Request types: namespace `VpcClassicLinkApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeVpcClassicLink

- **Signature**: `describeVpcClassicLink(request: VpcClassicLinkApi.DescribeVpcClassicLinkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcClassicLink`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkApi.DescribeVpcClassicLinkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcClassicLinkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcClassicLinkRequest` | `actionDescribeVpcClassicLinkRequestSchema` | `src/models/action-describe-vpc-classic-link-request.ts` |

### disableVpcClassicLink

- **Signature**: `disableVpcClassicLink(request: VpcClassicLinkApi.DisableVpcClassicLinkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableVpcClassicLink`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkApi.DisableVpcClassicLinkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableVpcClassicLinkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableVpcClassicLinkRequest` | `actionDisableVpcClassicLinkRequestSchema` | `src/models/action-disable-vpc-classic-link-request.ts` |

### enableVpcClassicLink

- **Signature**: `enableVpcClassicLink(request: VpcClassicLinkApi.EnableVpcClassicLinkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableVpcClassicLink`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcClassicLinkApi.EnableVpcClassicLinkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableVpcClassicLinkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableVpcClassicLinkRequest` | `actionEnableVpcClassicLinkRequestSchema` | `src/models/action-enable-vpc-classic-link-request.ts` |

