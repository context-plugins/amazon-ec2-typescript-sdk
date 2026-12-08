<!-- Generated file — do not edit; regenerated with the SDK. -->

# AddressTransferApi — operations

Accessor: `client.addressTransferApi` · Source: `src/resources/address-transfer-api.ts` · 4 operations · Request types: namespace `AddressTransferApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptAddressTransfer

- **Signature**: `acceptAddressTransfer(request: AddressTransferApi.AcceptAddressTransferRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptAddressTransfer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AddressTransferApi.AcceptAddressTransferRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptAddressTransferRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptAddressTransferRequest` | `actionAcceptAddressTransferRequestSchema` | `src/models/action-accept-address-transfer-request.ts` |

### describeAddressTransfers

- **Signature**: `describeAddressTransfers(request: AddressTransferApi.DescribeAddressTransfersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAddressTransfers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AddressTransferApi.DescribeAddressTransfersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAddressTransfersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAddressTransfersRequest` | `actionDescribeAddressTransfersRequestSchema` | `src/models/action-describe-address-transfers-request.ts` |

### disableAddressTransfer

- **Signature**: `disableAddressTransfer(request: AddressTransferApi.DisableAddressTransferRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableAddressTransfer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AddressTransferApi.DisableAddressTransferRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableAddressTransferRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableAddressTransferRequest` | `actionDisableAddressTransferRequestSchema` | `src/models/action-disable-address-transfer-request.ts` |

### enableAddressTransfer

- **Signature**: `enableAddressTransfer(request: AddressTransferApi.EnableAddressTransferRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableAddressTransfer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AddressTransferApi.EnableAddressTransferRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableAddressTransferRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableAddressTransferRequest` | `actionEnableAddressTransferRequestSchema` | `src/models/action-enable-address-transfer-request.ts` |

