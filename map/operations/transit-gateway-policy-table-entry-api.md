<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayPolicyTableEntryApi — operations

Accessor: `client.transitGatewayPolicyTableEntryApi` · Source: `src/resources/transit-gateway-policy-table-entry-api.ts` · 4 operations · Request types: namespace `TransitGatewayPolicyTableEntryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayPolicyTableEntry

- **Signature**: `createTransitGatewayPolicyTableEntry(request: TransitGatewayPolicyTableEntryApi.CreateTransitGatewayPolicyTableEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayPolicyTableEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableEntryApi.CreateTransitGatewayPolicyTableEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayPolicyTableEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayPolicyTableEntryRequest` | `actionCreateTransitGatewayPolicyTableEntryRequestSchema` | `src/models/action-create-transit-gateway-policy-table-entry-request.ts` |

### deleteTransitGatewayPolicyTableEntry

- **Signature**: `deleteTransitGatewayPolicyTableEntry(request: TransitGatewayPolicyTableEntryApi.DeleteTransitGatewayPolicyTableEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayPolicyTableEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableEntryApi.DeleteTransitGatewayPolicyTableEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayPolicyTableEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayPolicyTableEntryRequest` | `actionDeleteTransitGatewayPolicyTableEntryRequestSchema` | `src/models/action-delete-transit-gateway-policy-table-entry-request.ts` |

### getTransitGatewayPolicyTableEntries

- **Signature**: `getTransitGatewayPolicyTableEntries(request: TransitGatewayPolicyTableEntryApi.GetTransitGatewayPolicyTableEntriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayPolicyTableEntries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableEntryApi.GetTransitGatewayPolicyTableEntriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayPolicyTableEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayPolicyTableEntriesRequest` | `actionGetTransitGatewayPolicyTableEntriesRequestSchema` | `src/models/action-get-transit-gateway-policy-table-entries-request.ts` |

### modifyTransitGatewayPolicyTableEntry

- **Signature**: `modifyTransitGatewayPolicyTableEntry(request: TransitGatewayPolicyTableEntryApi.ModifyTransitGatewayPolicyTableEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGatewayPolicyTableEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPolicyTableEntryApi.ModifyTransitGatewayPolicyTableEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayPolicyTableEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayPolicyTableEntryRequest` | `actionModifyTransitGatewayPolicyTableEntryRequestSchema` | `src/models/action-modify-transit-gateway-policy-table-entry-request.ts` |

