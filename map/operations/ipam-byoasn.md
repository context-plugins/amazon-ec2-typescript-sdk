<!-- Generated file — do not edit; regenerated with the SDK. -->

# IpamByoasn — operations

Accessor: `client.ipamByoasn` · Source: `src/resources/ipam-byoasn.ts` · 3 operations · Request types: namespace `IpamByoasn`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateIpamByoasn

- **Signature**: `associateIpamByoasn(request: IpamByoasn.AssociateIpamByoasnRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateIpamByoasn`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamByoasn.AssociateIpamByoasnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateIpamByoasnRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateIpamByoasnRequest` | `actionAssociateIpamByoasnRequestSchema` | `src/models/action-associate-ipam-byoasn-request.ts` |

### describeIpamByoasn

- **Signature**: `describeIpamByoasn(request: IpamByoasn.DescribeIpamByoasnRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamByoasn`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamByoasn.DescribeIpamByoasnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamByoasnRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamByoasnRequest` | `actionDescribeIpamByoasnRequestSchema` | `src/models/action-describe-ipam-byoasn-request.ts` |

### disassociateIpamByoasn

- **Signature**: `disassociateIpamByoasn(request: IpamByoasn.DisassociateIpamByoasnRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateIpamByoasn`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `IpamByoasn.DisassociateIpamByoasnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateIpamByoasnRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateIpamByoasnRequest` | `actionDisassociateIpamByoasnRequestSchema` | `src/models/action-disassociate-ipam-byoasn-request.ts` |

