<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientVpnTargetNetwork — operations

Accessor: `client.clientVpnTargetNetwork` · Source: `src/resources/client-vpn-target-network.ts` · 3 operations · Request types: namespace `ClientVpnTargetNetwork`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateClientVpnTargetNetwork

- **Signature**: `associateClientVpnTargetNetwork(request: ClientVpnTargetNetwork.AssociateClientVpnTargetNetworkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateClientVpnTargetNetwork`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnTargetNetwork.AssociateClientVpnTargetNetworkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateClientVpnTargetNetworkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateClientVpnTargetNetworkRequest` | `actionAssociateClientVpnTargetNetworkRequestSchema` | `src/models/action-associate-client-vpn-target-network-request.ts` |

### describeClientVpnTargetNetworks

- **Signature**: `describeClientVpnTargetNetworks(request: ClientVpnTargetNetwork.DescribeClientVpnTargetNetworksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClientVpnTargetNetworks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnTargetNetwork.DescribeClientVpnTargetNetworksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClientVpnTargetNetworksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClientVpnTargetNetworksRequest` | `actionDescribeClientVpnTargetNetworksRequestSchema` | `src/models/action-describe-client-vpn-target-networks-request.ts` |

### disassociateClientVpnTargetNetwork

- **Signature**: `disassociateClientVpnTargetNetwork(request: ClientVpnTargetNetwork.DisassociateClientVpnTargetNetworkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateClientVpnTargetNetwork`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ClientVpnTargetNetwork.DisassociateClientVpnTargetNetworkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateClientVpnTargetNetworkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateClientVpnTargetNetworkRequest` | `actionDisassociateClientVpnTargetNetworkRequestSchema` | `src/models/action-disassociate-client-vpn-target-network-request.ts` |

