<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayPrefixListReferenceApi — operations

Accessor: `client.transitGatewayPrefixListReferenceApi` · Source: `src/resources/transit-gateway-prefix-list-reference-api.ts` · 4 operations · Request types: namespace `TransitGatewayPrefixListReferenceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayPrefixListReference

- **Signature**: `createTransitGatewayPrefixListReference(request: TransitGatewayPrefixListReferenceApi.CreateTransitGatewayPrefixListReferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayPrefixListReference`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPrefixListReferenceApi.CreateTransitGatewayPrefixListReferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayPrefixListReferenceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayPrefixListReferenceRequest` | `actionCreateTransitGatewayPrefixListReferenceRequestSchema` | `src/models/action-create-transit-gateway-prefix-list-reference-request.ts` |

### deleteTransitGatewayPrefixListReference

- **Signature**: `deleteTransitGatewayPrefixListReference(request: TransitGatewayPrefixListReferenceApi.DeleteTransitGatewayPrefixListReferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayPrefixListReference`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPrefixListReferenceApi.DeleteTransitGatewayPrefixListReferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayPrefixListReferenceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayPrefixListReferenceRequest` | `actionDeleteTransitGatewayPrefixListReferenceRequestSchema` | `src/models/action-delete-transit-gateway-prefix-list-reference-request.ts` |

### getTransitGatewayPrefixListReferences

- **Signature**: `getTransitGatewayPrefixListReferences(request: TransitGatewayPrefixListReferenceApi.GetTransitGatewayPrefixListReferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayPrefixListReferences`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPrefixListReferenceApi.GetTransitGatewayPrefixListReferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayPrefixListReferencesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayPrefixListReferencesRequest` | `actionGetTransitGatewayPrefixListReferencesRequestSchema` | `src/models/action-get-transit-gateway-prefix-list-references-request.ts` |

### modifyTransitGatewayPrefixListReference

- **Signature**: `modifyTransitGatewayPrefixListReference(request: TransitGatewayPrefixListReferenceApi.ModifyTransitGatewayPrefixListReferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGatewayPrefixListReference`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPrefixListReferenceApi.ModifyTransitGatewayPrefixListReferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayPrefixListReferenceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayPrefixListReferenceRequest` | `actionModifyTransitGatewayPrefixListReferenceRequestSchema` | `src/models/action-modify-transit-gateway-prefix-list-reference-request.ts` |

