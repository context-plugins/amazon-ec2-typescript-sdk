<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayPeeringAttachmentApi — operations

Accessor: `client.transitGatewayPeeringAttachmentApi` · Source: `src/resources/transit-gateway-peering-attachment-api.ts` · 5 operations · Request types: namespace `TransitGatewayPeeringAttachmentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptTransitGatewayPeeringAttachment

- **Signature**: `acceptTransitGatewayPeeringAttachment(request: TransitGatewayPeeringAttachmentApi.AcceptTransitGatewayPeeringAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptTransitGatewayPeeringAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPeeringAttachmentApi.AcceptTransitGatewayPeeringAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptTransitGatewayPeeringAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptTransitGatewayPeeringAttachmentRequest` | `actionAcceptTransitGatewayPeeringAttachmentRequestSchema` | `src/models/action-accept-transit-gateway-peering-attachment-request.ts` |

### createTransitGatewayPeeringAttachment

- **Signature**: `createTransitGatewayPeeringAttachment(request: TransitGatewayPeeringAttachmentApi.CreateTransitGatewayPeeringAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayPeeringAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPeeringAttachmentApi.CreateTransitGatewayPeeringAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayPeeringAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayPeeringAttachmentRequest` | `actionCreateTransitGatewayPeeringAttachmentRequestSchema` | `src/models/action-create-transit-gateway-peering-attachment-request.ts` |

### deleteTransitGatewayPeeringAttachment

- **Signature**: `deleteTransitGatewayPeeringAttachment(request: TransitGatewayPeeringAttachmentApi.DeleteTransitGatewayPeeringAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayPeeringAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPeeringAttachmentApi.DeleteTransitGatewayPeeringAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayPeeringAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayPeeringAttachmentRequest` | `actionDeleteTransitGatewayPeeringAttachmentRequestSchema` | `src/models/action-delete-transit-gateway-peering-attachment-request.ts` |

### describeTransitGatewayPeeringAttachments

- **Signature**: `describeTransitGatewayPeeringAttachments(request: TransitGatewayPeeringAttachmentApi.DescribeTransitGatewayPeeringAttachmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayPeeringAttachments`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPeeringAttachmentApi.DescribeTransitGatewayPeeringAttachmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayPeeringAttachmentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayPeeringAttachmentsRequest` | `actionDescribeTransitGatewayPeeringAttachmentsRequestSchema` | `src/models/action-describe-transit-gateway-peering-attachments-request.ts` |

### rejectTransitGatewayPeeringAttachment

- **Signature**: `rejectTransitGatewayPeeringAttachment(request: TransitGatewayPeeringAttachmentApi.RejectTransitGatewayPeeringAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectTransitGatewayPeeringAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayPeeringAttachmentApi.RejectTransitGatewayPeeringAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectTransitGatewayPeeringAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectTransitGatewayPeeringAttachmentRequest` | `actionRejectTransitGatewayPeeringAttachmentRequestSchema` | `src/models/action-reject-transit-gateway-peering-attachment-request.ts` |

