<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayMulticastDomainAssociationApi — operations

Accessor: `client.transitGatewayMulticastDomainAssociationApi` · Source: `src/resources/transit-gateway-multicast-domain-association-api.ts` · 3 operations · Request types: namespace `TransitGatewayMulticastDomainAssociationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptTransitGatewayMulticastDomainAssociations

- **Signature**: `acceptTransitGatewayMulticastDomainAssociations(request: TransitGatewayMulticastDomainAssociationApi.AcceptTransitGatewayMulticastDomainAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptTransitGatewayMulticastDomainAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainAssociationApi.AcceptTransitGatewayMulticastDomainAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptTransitGatewayMulticastDomainAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptTransitGatewayMulticastDomainAssociationsRequest` | `actionAcceptTransitGatewayMulticastDomainAssociationsRequestSchema` | `src/models/action-accept-transit-gateway-multicast-domain-associations-request.ts` |

### getTransitGatewayMulticastDomainAssociations

- **Signature**: `getTransitGatewayMulticastDomainAssociations(request: TransitGatewayMulticastDomainAssociationApi.GetTransitGatewayMulticastDomainAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayMulticastDomainAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainAssociationApi.GetTransitGatewayMulticastDomainAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayMulticastDomainAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayMulticastDomainAssociationsRequest` | `actionGetTransitGatewayMulticastDomainAssociationsRequestSchema` | `src/models/action-get-transit-gateway-multicast-domain-associations-request.ts` |

### rejectTransitGatewayMulticastDomainAssociations

- **Signature**: `rejectTransitGatewayMulticastDomainAssociations(request: TransitGatewayMulticastDomainAssociationApi.RejectTransitGatewayMulticastDomainAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectTransitGatewayMulticastDomainAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainAssociationApi.RejectTransitGatewayMulticastDomainAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectTransitGatewayMulticastDomainAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectTransitGatewayMulticastDomainAssociationsRequest` | `actionRejectTransitGatewayMulticastDomainAssociationsRequestSchema` | `src/models/action-reject-transit-gateway-multicast-domain-associations-request.ts` |

