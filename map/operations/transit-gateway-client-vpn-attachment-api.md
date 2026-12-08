<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayClientVpnAttachmentApi — operations

Accessor: `client.transitGatewayClientVpnAttachmentApi` · Source: `src/resources/transit-gateway-client-vpn-attachment-api.ts` · 3 operations · Request types: namespace `TransitGatewayClientVpnAttachmentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptTransitGatewayClientVpnAttachment

- **Signature**: `acceptTransitGatewayClientVpnAttachment(request: TransitGatewayClientVpnAttachmentApi.AcceptTransitGatewayClientVpnAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptTransitGatewayClientVpnAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayClientVpnAttachmentApi.AcceptTransitGatewayClientVpnAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptTransitGatewayClientVpnAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptTransitGatewayClientVpnAttachmentRequest` | `actionAcceptTransitGatewayClientVpnAttachmentRequestSchema` | `src/models/action-accept-transit-gateway-client-vpn-attachment-request.ts` |

### deleteTransitGatewayClientVpnAttachment

- **Signature**: `deleteTransitGatewayClientVpnAttachment(request: TransitGatewayClientVpnAttachmentApi.DeleteTransitGatewayClientVpnAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayClientVpnAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayClientVpnAttachmentApi.DeleteTransitGatewayClientVpnAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayClientVpnAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayClientVpnAttachmentRequest` | `actionDeleteTransitGatewayClientVpnAttachmentRequestSchema` | `src/models/action-delete-transit-gateway-client-vpn-attachment-request.ts` |

### rejectTransitGatewayClientVpnAttachment

- **Signature**: `rejectTransitGatewayClientVpnAttachment(request: TransitGatewayClientVpnAttachmentApi.RejectTransitGatewayClientVpnAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectTransitGatewayClientVpnAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayClientVpnAttachmentApi.RejectTransitGatewayClientVpnAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectTransitGatewayClientVpnAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectTransitGatewayClientVpnAttachmentRequest` | `actionRejectTransitGatewayClientVpnAttachmentRequestSchema` | `src/models/action-reject-transit-gateway-client-vpn-attachment-request.ts` |

