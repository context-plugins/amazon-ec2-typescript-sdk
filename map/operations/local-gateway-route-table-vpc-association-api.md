<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayRouteTableVpcAssociationApi — operations

Accessor: `client.localGatewayRouteTableVpcAssociationApi` · Source: `src/resources/local-gateway-route-table-vpc-association-api.ts` · 3 operations · Request types: namespace `LocalGatewayRouteTableVpcAssociationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayRouteTableVpcAssociation

- **Signature**: `createLocalGatewayRouteTableVpcAssociation(request: LocalGatewayRouteTableVpcAssociationApi.CreateLocalGatewayRouteTableVpcAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayRouteTableVpcAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVpcAssociationApi.CreateLocalGatewayRouteTableVpcAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayRouteTableVpcAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayRouteTableVpcAssociationRequest` | `actionCreateLocalGatewayRouteTableVpcAssociationRequestSchema` | `src/models/action-create-local-gateway-route-table-vpc-association-request.ts` |

### deleteLocalGatewayRouteTableVpcAssociation

- **Signature**: `deleteLocalGatewayRouteTableVpcAssociation(request: LocalGatewayRouteTableVpcAssociationApi.DeleteLocalGatewayRouteTableVpcAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayRouteTableVpcAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVpcAssociationApi.DeleteLocalGatewayRouteTableVpcAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayRouteTableVpcAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayRouteTableVpcAssociationRequest` | `actionDeleteLocalGatewayRouteTableVpcAssociationRequestSchema` | `src/models/action-delete-local-gateway-route-table-vpc-association-request.ts` |

### describeLocalGatewayRouteTableVpcAssociations

- **Signature**: `describeLocalGatewayRouteTableVpcAssociations(request: LocalGatewayRouteTableVpcAssociationApi.DescribeLocalGatewayRouteTableVpcAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGatewayRouteTableVpcAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayRouteTableVpcAssociationApi.DescribeLocalGatewayRouteTableVpcAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest` | `actionDescribeLocalGatewayRouteTableVpcAssociationsRequestSchema` | `src/models/action-describe-local-gateway-route-table-vpc-associations-request.ts` |

