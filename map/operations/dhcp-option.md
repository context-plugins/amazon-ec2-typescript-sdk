<!-- Generated file — do not edit; regenerated with the SDK. -->

# DhcpOption — operations

Accessor: `client.dhcpOption` · Source: `src/resources/dhcp-option.ts` · 4 operations · Request types: namespace `DhcpOption`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateDhcpOptions

- **Signature**: `associateDhcpOptions(request: DhcpOption.AssociateDhcpOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateDhcpOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DhcpOption.AssociateDhcpOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateDhcpOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateDhcpOptionsRequest` | `actionAssociateDhcpOptionsRequestSchema` | `src/models/action-associate-dhcp-options-request.ts` |

### createDhcpOptions

- **Signature**: `createDhcpOptions(request: DhcpOption.CreateDhcpOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateDhcpOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DhcpOption.CreateDhcpOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDhcpOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDhcpOptionsRequest` | `actionCreateDhcpOptionsRequestSchema` | `src/models/action-create-dhcp-options-request.ts` |

### deleteDhcpOptions

- **Signature**: `deleteDhcpOptions(request: DhcpOption.DeleteDhcpOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteDhcpOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DhcpOption.DeleteDhcpOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDhcpOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDhcpOptionsRequest` | `actionDeleteDhcpOptionsRequestSchema` | `src/models/action-delete-dhcp-options-request.ts` |

### describeDhcpOptions

- **Signature**: `describeDhcpOptions(request: DhcpOption.DescribeDhcpOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeDhcpOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DhcpOption.DescribeDhcpOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDhcpOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDhcpOptionsRequest` | `actionDescribeDhcpOptionsRequestSchema` | `src/models/action-describe-dhcp-options-request.ts` |

