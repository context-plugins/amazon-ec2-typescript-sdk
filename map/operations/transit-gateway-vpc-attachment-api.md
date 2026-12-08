<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayVpcAttachmentApi — operations

Accessor: `client.transitGatewayVpcAttachmentApi` · Source: `src/resources/transit-gateway-vpc-attachment-api.ts` · 6 operations · Request types: namespace `TransitGatewayVpcAttachmentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptTransitGatewayVpcAttachment

- **Signature**: `acceptTransitGatewayVpcAttachment(request: TransitGatewayVpcAttachmentApi.AcceptTransitGatewayVpcAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptTransitGatewayVpcAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.AcceptTransitGatewayVpcAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptTransitGatewayVpcAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptTransitGatewayVpcAttachmentRequest` | `actionAcceptTransitGatewayVpcAttachmentRequestSchema` | `src/models/action-accept-transit-gateway-vpc-attachment-request.ts` |

### createTransitGatewayVpcAttachment

- **Signature**: `createTransitGatewayVpcAttachment(request: TransitGatewayVpcAttachmentApi.CreateTransitGatewayVpcAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayVpcAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.CreateTransitGatewayVpcAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayVpcAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayVpcAttachmentRequest` | `actionCreateTransitGatewayVpcAttachmentRequestSchema` | `src/models/action-create-transit-gateway-vpc-attachment-request.ts` |

### deleteTransitGatewayVpcAttachment

- **Signature**: `deleteTransitGatewayVpcAttachment(request: TransitGatewayVpcAttachmentApi.DeleteTransitGatewayVpcAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayVpcAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.DeleteTransitGatewayVpcAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayVpcAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayVpcAttachmentRequest` | `actionDeleteTransitGatewayVpcAttachmentRequestSchema` | `src/models/action-delete-transit-gateway-vpc-attachment-request.ts` |

### describeTransitGatewayVpcAttachments

- **Signature**: `describeTransitGatewayVpcAttachments(request: TransitGatewayVpcAttachmentApi.DescribeTransitGatewayVpcAttachmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayVpcAttachments`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.DescribeTransitGatewayVpcAttachmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayVpcAttachmentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayVpcAttachmentsRequest` | `actionDescribeTransitGatewayVpcAttachmentsRequestSchema` | `src/models/action-describe-transit-gateway-vpc-attachments-request.ts` |

### modifyTransitGatewayVpcAttachment

- **Signature**: `modifyTransitGatewayVpcAttachment(request: TransitGatewayVpcAttachmentApi.ModifyTransitGatewayVpcAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGatewayVpcAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.ModifyTransitGatewayVpcAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayVpcAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayVpcAttachmentRequest` | `actionModifyTransitGatewayVpcAttachmentRequestSchema` | `src/models/action-modify-transit-gateway-vpc-attachment-request.ts` |

### rejectTransitGatewayVpcAttachment

- **Signature**: `rejectTransitGatewayVpcAttachment(request: TransitGatewayVpcAttachmentApi.RejectTransitGatewayVpcAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectTransitGatewayVpcAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayVpcAttachmentApi.RejectTransitGatewayVpcAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectTransitGatewayVpcAttachmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectTransitGatewayVpcAttachmentRequest` | `actionRejectTransitGatewayVpcAttachmentRequestSchema` | `src/models/action-reject-transit-gateway-vpc-attachment-request.ts` |

