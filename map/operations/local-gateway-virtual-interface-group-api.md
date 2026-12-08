<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayVirtualInterfaceGroupApi — operations

Accessor: `client.localGatewayVirtualInterfaceGroupApi` · Source: `src/resources/local-gateway-virtual-interface-group-api.ts` · 3 operations · Request types: namespace `LocalGatewayVirtualInterfaceGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayVirtualInterfaceGroup

- **Signature**: `createLocalGatewayVirtualInterfaceGroup(request: LocalGatewayVirtualInterfaceGroupApi.CreateLocalGatewayVirtualInterfaceGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayVirtualInterfaceGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceGroupApi.CreateLocalGatewayVirtualInterfaceGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayVirtualInterfaceGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayVirtualInterfaceGroupRequest` | `actionCreateLocalGatewayVirtualInterfaceGroupRequestSchema` | `src/models/action-create-local-gateway-virtual-interface-group-request.ts` |

### deleteLocalGatewayVirtualInterfaceGroup

- **Signature**: `deleteLocalGatewayVirtualInterfaceGroup(request: LocalGatewayVirtualInterfaceGroupApi.DeleteLocalGatewayVirtualInterfaceGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayVirtualInterfaceGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceGroupApi.DeleteLocalGatewayVirtualInterfaceGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayVirtualInterfaceGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayVirtualInterfaceGroupRequest` | `actionDeleteLocalGatewayVirtualInterfaceGroupRequestSchema` | `src/models/action-delete-local-gateway-virtual-interface-group-request.ts` |

### describeLocalGatewayVirtualInterfaceGroups

- **Signature**: `describeLocalGatewayVirtualInterfaceGroups(request: LocalGatewayVirtualInterfaceGroupApi.DescribeLocalGatewayVirtualInterfaceGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGatewayVirtualInterfaceGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceGroupApi.DescribeLocalGatewayVirtualInterfaceGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewayVirtualInterfaceGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewayVirtualInterfaceGroupsRequest` | `actionDescribeLocalGatewayVirtualInterfaceGroupsRequestSchema` | `src/models/action-describe-local-gateway-virtual-interface-groups-request.ts` |

