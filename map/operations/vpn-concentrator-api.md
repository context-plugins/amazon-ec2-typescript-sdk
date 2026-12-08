<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpnConcentratorApi — operations

Accessor: `client.vpnConcentratorApi` · Source: `src/resources/vpn-concentrator-api.ts` · 3 operations · Request types: namespace `VpnConcentratorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpnConcentrator

- **Signature**: `createVpnConcentrator(request: VpnConcentratorApi.CreateVpnConcentratorRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpnConcentrator`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConcentratorApi.CreateVpnConcentratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpnConcentratorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpnConcentratorRequest` | `actionCreateVpnConcentratorRequestSchema` | `src/models/action-create-vpn-concentrator-request.ts` |

### deleteVpnConcentrator

- **Signature**: `deleteVpnConcentrator(request: VpnConcentratorApi.DeleteVpnConcentratorRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpnConcentrator`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConcentratorApi.DeleteVpnConcentratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpnConcentratorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpnConcentratorRequest` | `actionDeleteVpnConcentratorRequestSchema` | `src/models/action-delete-vpn-concentrator-request.ts` |

### describeVpnConcentrators

- **Signature**: `describeVpnConcentrators(request: VpnConcentratorApi.DescribeVpnConcentratorsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpnConcentrators`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpnConcentratorApi.DescribeVpnConcentratorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpnConcentratorsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpnConcentratorsRequest` | `actionDescribeVpnConcentratorsRequestSchema` | `src/models/action-describe-vpn-concentrators-request.ts` |

