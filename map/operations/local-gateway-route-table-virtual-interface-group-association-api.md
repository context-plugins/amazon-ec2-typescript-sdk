<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi — operations

Accessor: `client.localGatewayRouteTableVirtualInterfaceGroupAssociationApi` · Source: `src/resources/local-gateway-route-table-virtual-interface-group-association-api.ts` · 3 operations · Request types: namespace `LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayRouteTableVirtualInterfaceGroupAssociation

- **Signature**: `createLocalGatewayRouteTableVirtualInterfaceGroupAssociation(request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest` | `actionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema` | `src/models/action-create-local-gateway-route-table-virtual-interface-group-association-request.ts` |

### deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation

- **Signature**: `deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation(request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest` | `actionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema` | `src/models/action-delete-local-gateway-route-table-virtual-interface-group-association-request.ts` |

### describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations

- **Signature**: `describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest` | `actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestSchema` | `src/models/action-describe-local-gateway-route-table-virtual-interface-group-associations-request.ts` |

