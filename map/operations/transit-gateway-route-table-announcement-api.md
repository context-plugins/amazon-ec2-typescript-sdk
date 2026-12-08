<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayRouteTableAnnouncementApi — operations

Accessor: `client.transitGatewayRouteTableAnnouncementApi` · Source: `src/resources/transit-gateway-route-table-announcement-api.ts` · 3 operations · Request types: namespace `TransitGatewayRouteTableAnnouncementApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransitGatewayRouteTableAnnouncement

- **Signature**: `createTransitGatewayRouteTableAnnouncement(request: TransitGatewayRouteTableAnnouncementApi.CreateTransitGatewayRouteTableAnnouncementRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTransitGatewayRouteTableAnnouncement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableAnnouncementApi.CreateTransitGatewayRouteTableAnnouncementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTransitGatewayRouteTableAnnouncementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTransitGatewayRouteTableAnnouncementRequest` | `actionCreateTransitGatewayRouteTableAnnouncementRequestSchema` | `src/models/action-create-transit-gateway-route-table-announcement-request.ts` |

### deleteTransitGatewayRouteTableAnnouncement

- **Signature**: `deleteTransitGatewayRouteTableAnnouncement(request: TransitGatewayRouteTableAnnouncementApi.DeleteTransitGatewayRouteTableAnnouncementRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTransitGatewayRouteTableAnnouncement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableAnnouncementApi.DeleteTransitGatewayRouteTableAnnouncementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTransitGatewayRouteTableAnnouncementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTransitGatewayRouteTableAnnouncementRequest` | `actionDeleteTransitGatewayRouteTableAnnouncementRequestSchema` | `src/models/action-delete-transit-gateway-route-table-announcement-request.ts` |

### describeTransitGatewayRouteTableAnnouncements

- **Signature**: `describeTransitGatewayRouteTableAnnouncements(request: TransitGatewayRouteTableAnnouncementApi.DescribeTransitGatewayRouteTableAnnouncementsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayRouteTableAnnouncements`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TransitGatewayRouteTableAnnouncementApi.DescribeTransitGatewayRouteTableAnnouncementsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayRouteTableAnnouncementsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayRouteTableAnnouncementsRequest` | `actionDescribeTransitGatewayRouteTableAnnouncementsRequestSchema` | `src/models/action-describe-transit-gateway-route-table-announcements-request.ts` |

