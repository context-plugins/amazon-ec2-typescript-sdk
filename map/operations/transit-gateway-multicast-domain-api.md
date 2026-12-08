<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayMulticastDomainApi — operations

Accessor: `client.transitGatewayMulticastDomainApi` · Source: `src/resources/transit-gateway-multicast-domain-api.ts` · 5 operations · Request types: namespace `TransitGatewayMulticastDomainApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTransitGatewayMulticastDomain

- **Signature**: `associateTransitGatewayMulticastDomain(request: TransitGatewayMulticastDomainApi.AssociateTransitGatewayMulticastDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateTransitGatewayMulticastDomain`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainApi.AssociateTransitGatewayMulticastDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateTransitGatewayMulticastDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateTransitGatewayMulticastDomainRequest` | `actionAssociateTransitGatewayMulticastDomainRequestSchema` | `src/models/action-associate-transit-gateway-multicast-domain-request.ts` |

### createTransitGatewayMulticastDomain

- **Signature**: `createTransitGatewayMulticastDomain(request: TransitGatewayMulticastDomainApi.CreateTransitGatewayMulticastDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayMulticastDomain`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainApi.CreateTransitGatewayMulticastDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayMulticastDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayMulticastDomainRequest` | `actionCreateTransitGatewayMulticastDomainRequestSchema` | `src/models/action-create-transit-gateway-multicast-domain-request.ts` |

### deleteTransitGatewayMulticastDomain

- **Signature**: `deleteTransitGatewayMulticastDomain(request: TransitGatewayMulticastDomainApi.DeleteTransitGatewayMulticastDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayMulticastDomain`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainApi.DeleteTransitGatewayMulticastDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayMulticastDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayMulticastDomainRequest` | `actionDeleteTransitGatewayMulticastDomainRequestSchema` | `src/models/action-delete-transit-gateway-multicast-domain-request.ts` |

### describeTransitGatewayMulticastDomains

- **Signature**: `describeTransitGatewayMulticastDomains(request: TransitGatewayMulticastDomainApi.DescribeTransitGatewayMulticastDomainsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayMulticastDomains`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainApi.DescribeTransitGatewayMulticastDomainsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayMulticastDomainsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayMulticastDomainsRequest` | `actionDescribeTransitGatewayMulticastDomainsRequestSchema` | `src/models/action-describe-transit-gateway-multicast-domains-request.ts` |

### disassociateTransitGatewayMulticastDomain

- **Signature**: `disassociateTransitGatewayMulticastDomain(request: TransitGatewayMulticastDomainApi.DisassociateTransitGatewayMulticastDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateTransitGatewayMulticastDomain`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayMulticastDomainApi.DisassociateTransitGatewayMulticastDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateTransitGatewayMulticastDomainRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateTransitGatewayMulticastDomainRequest` | `actionDisassociateTransitGatewayMulticastDomainRequestSchema` | `src/models/action-disassociate-transit-gateway-multicast-domain-request.ts` |

