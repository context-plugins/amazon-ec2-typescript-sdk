<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayMeteringPolicyEntryApi — operations

Accessor: `client.transitGatewayMeteringPolicyEntryApi` · Source: `src/resources/transit-gateway-metering-policy-entry-api.ts` · 3 operations · Request types: namespace `TransitGatewayMeteringPolicyEntryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayMeteringPolicyEntry

- **Signature**: `createTransitGatewayMeteringPolicyEntry(request: TransitGatewayMeteringPolicyEntryApi.CreateTransitGatewayMeteringPolicyEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayMeteringPolicyEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyEntryApi.CreateTransitGatewayMeteringPolicyEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayMeteringPolicyEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayMeteringPolicyEntryRequest` | `actionCreateTransitGatewayMeteringPolicyEntryRequestSchema` | `src/models/action-create-transit-gateway-metering-policy-entry-request.ts` |

### deleteTransitGatewayMeteringPolicyEntry

- **Signature**: `deleteTransitGatewayMeteringPolicyEntry(request: TransitGatewayMeteringPolicyEntryApi.DeleteTransitGatewayMeteringPolicyEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayMeteringPolicyEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyEntryApi.DeleteTransitGatewayMeteringPolicyEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayMeteringPolicyEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayMeteringPolicyEntryRequest` | `actionDeleteTransitGatewayMeteringPolicyEntryRequestSchema` | `src/models/action-delete-transit-gateway-metering-policy-entry-request.ts` |

### getTransitGatewayMeteringPolicyEntries

- **Signature**: `getTransitGatewayMeteringPolicyEntries(request: TransitGatewayMeteringPolicyEntryApi.GetTransitGatewayMeteringPolicyEntriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayMeteringPolicyEntries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMeteringPolicyEntryApi.GetTransitGatewayMeteringPolicyEntriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayMeteringPolicyEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayMeteringPolicyEntriesRequest` | `actionGetTransitGatewayMeteringPolicyEntriesRequestSchema` | `src/models/action-get-transit-gateway-metering-policy-entries-request.ts` |

