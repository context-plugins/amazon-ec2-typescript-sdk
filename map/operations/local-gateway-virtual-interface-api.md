<!-- Generated file — do not edit; regenerated with the SDK. -->

# LocalGatewayVirtualInterfaceApi — operations

Accessor: `client.localGatewayVirtualInterfaceApi` · Source: `src/resources/local-gateway-virtual-interface-api.ts` · 3 operations · Request types: namespace `LocalGatewayVirtualInterfaceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLocalGatewayVirtualInterface

- **Signature**: `createLocalGatewayVirtualInterface(request: LocalGatewayVirtualInterfaceApi.CreateLocalGatewayVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLocalGatewayVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceApi.CreateLocalGatewayVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLocalGatewayVirtualInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLocalGatewayVirtualInterfaceRequest` | `actionCreateLocalGatewayVirtualInterfaceRequestSchema` | `src/models/action-create-local-gateway-virtual-interface-request.ts` |

### deleteLocalGatewayVirtualInterface

- **Signature**: `deleteLocalGatewayVirtualInterface(request: LocalGatewayVirtualInterfaceApi.DeleteLocalGatewayVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLocalGatewayVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceApi.DeleteLocalGatewayVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLocalGatewayVirtualInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLocalGatewayVirtualInterfaceRequest` | `actionDeleteLocalGatewayVirtualInterfaceRequestSchema` | `src/models/action-delete-local-gateway-virtual-interface-request.ts` |

### describeLocalGatewayVirtualInterfaces

- **Signature**: `describeLocalGatewayVirtualInterfaces(request: LocalGatewayVirtualInterfaceApi.DescribeLocalGatewayVirtualInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGatewayVirtualInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LocalGatewayVirtualInterfaceApi.DescribeLocalGatewayVirtualInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewayVirtualInterfacesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewayVirtualInterfacesRequest` | `actionDescribeLocalGatewayVirtualInterfacesRequestSchema` | `src/models/action-describe-local-gateway-virtual-interfaces-request.ts` |

