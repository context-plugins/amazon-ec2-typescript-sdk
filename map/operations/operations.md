<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 358 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptCapacityReservationBillingOwnership

- **Signature**: `acceptCapacityReservationBillingOwnership(request: Operations.AcceptCapacityReservationBillingOwnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptCapacityReservationBillingOwnership`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AcceptCapacityReservationBillingOwnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptCapacityReservationBillingOwnershipRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptCapacityReservationBillingOwnershipRequest` | `actionAcceptCapacityReservationBillingOwnershipRequestSchema` | `src/models/action-accept-capacity-reservation-billing-ownership-request.ts` |

### acceptReservedInstancesExchangeQuote

- **Signature**: `acceptReservedInstancesExchangeQuote(request: Operations.AcceptReservedInstancesExchangeQuoteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AcceptReservedInstancesExchangeQuote`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AcceptReservedInstancesExchangeQuoteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptReservedInstancesExchangeQuoteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptReservedInstancesExchangeQuoteRequest` | `actionAcceptReservedInstancesExchangeQuoteRequestSchema` | `src/models/action-accept-reserved-instances-exchange-quote-request.ts` |

### advertiseByoipCidr

- **Signature**: `advertiseByoipCidr(request: Operations.AdvertiseByoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AdvertiseByoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AdvertiseByoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAdvertiseByoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAdvertiseByoipCidrRequest` | `actionAdvertiseByoipCidrRequestSchema` | `src/models/action-advertise-byoip-cidr-request.ts` |

### allocateAddress2

- **Signature**: `allocateAddress2(request: Operations.AllocateAddress2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AllocateAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AllocateAddress2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAllocateAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAllocateAddressRequest` | `actionAllocateAddressRequestSchema` | `src/models/action-allocate-address-request.ts` |

### allocateHosts

- **Signature**: `allocateHosts(request: Operations.AllocateHostsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AllocateHosts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AllocateHostsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAllocateHostsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAllocateHostsRequest` | `actionAllocateHostsRequestSchema` | `src/models/action-allocate-hosts-request.ts` |

### allocateIpamPoolCidr

- **Signature**: `allocateIpamPoolCidr(request: Operations.AllocateIpamPoolCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AllocateIpamPoolCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AllocateIpamPoolCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAllocateIpamPoolCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAllocateIpamPoolCidrRequest` | `actionAllocateIpamPoolCidrRequestSchema` | `src/models/action-allocate-ipam-pool-cidr-request.ts` |

### assignIpv6Addresses

- **Signature**: `assignIpv6Addresses(request: Operations.AssignIpv6AddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssignIpv6Addresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssignIpv6AddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssignIpv6AddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssignIpv6AddressesRequest` | `actionAssignIpv6AddressesRequestSchema` | `src/models/action-assign-ipv6-addresses-request.ts` |

### assignPrivateIpAddresses

- **Signature**: `assignPrivateIpAddresses(request: Operations.AssignPrivateIpAddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssignPrivateIpAddresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssignPrivateIpAddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssignPrivateIpAddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssignPrivateIpAddressesRequest` | `actionAssignPrivateIpAddressesRequestSchema` | `src/models/action-assign-private-ip-addresses-request.ts` |

### assignPrivateNatGatewayAddress

- **Signature**: `assignPrivateNatGatewayAddress(request: Operations.AssignPrivateNatGatewayAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssignPrivateNatGatewayAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssignPrivateNatGatewayAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssignPrivateNatGatewayAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssignPrivateNatGatewayAddressRequest` | `actionAssignPrivateNatGatewayAddressRequestSchema` | `src/models/action-assign-private-nat-gateway-address-request.ts` |

### associateCapacityReservationBillingOwner

- **Signature**: `associateCapacityReservationBillingOwner(request: Operations.AssociateCapacityReservationBillingOwnerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateCapacityReservationBillingOwner`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateCapacityReservationBillingOwnerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateCapacityReservationBillingOwnerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateCapacityReservationBillingOwnerRequest` | `actionAssociateCapacityReservationBillingOwnerRequestSchema` | `src/models/action-associate-capacity-reservation-billing-owner-request.ts` |

### associateEnclaveCertificateIamRole

- **Signature**: `associateEnclaveCertificateIamRole(request: Operations.AssociateEnclaveCertificateIamRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateEnclaveCertificateIamRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateEnclaveCertificateIamRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateEnclaveCertificateIamRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateEnclaveCertificateIamRoleRequest` | `actionAssociateEnclaveCertificateIamRoleRequestSchema` | `src/models/action-associate-enclave-certificate-iam-role-request.ts` |

### associateIamInstanceProfile

- **Signature**: `associateIamInstanceProfile(request: Operations.AssociateIamInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateIamInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateIamInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateIamInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateIamInstanceProfileRequest` | `actionAssociateIamInstanceProfileRequestSchema` | `src/models/action-associate-iam-instance-profile-request.ts` |

### associateNatGatewayAddress

- **Signature**: `associateNatGatewayAddress(request: Operations.AssociateNatGatewayAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateNatGatewayAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateNatGatewayAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateNatGatewayAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateNatGatewayAddressRequest` | `actionAssociateNatGatewayAddressRequestSchema` | `src/models/action-associate-nat-gateway-address-request.ts` |

### associateSecurityGroupVpc

- **Signature**: `associateSecurityGroupVpc(request: Operations.AssociateSecurityGroupVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateSecurityGroupVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateSecurityGroupVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateSecurityGroupVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateSecurityGroupVpcRequest` | `actionAssociateSecurityGroupVpcRequestSchema` | `src/models/action-associate-security-group-vpc-request.ts` |

### associateSubnetCidrBlock

- **Signature**: `associateSubnetCidrBlock(request: Operations.AssociateSubnetCidrBlockRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateSubnetCidrBlock`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateSubnetCidrBlockRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateSubnetCidrBlockRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateSubnetCidrBlockRequest` | `actionAssociateSubnetCidrBlockRequestSchema` | `src/models/action-associate-subnet-cidr-block-request.ts` |

### associateTrunkInterface

- **Signature**: `associateTrunkInterface(request: Operations.AssociateTrunkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateTrunkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateTrunkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateTrunkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateTrunkInterfaceRequest` | `actionAssociateTrunkInterfaceRequestSchema` | `src/models/action-associate-trunk-interface-request.ts` |

### associateVpcCidrBlock

- **Signature**: `associateVpcCidrBlock(request: Operations.AssociateVpcCidrBlockRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateVpcCidrBlock`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AssociateVpcCidrBlockRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateVpcCidrBlockRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateVpcCidrBlockRequest` | `actionAssociateVpcCidrBlockRequestSchema` | `src/models/action-associate-vpc-cidr-block-request.ts` |

### attachClassicLinkVpc

- **Signature**: `attachClassicLinkVpc(request: Operations.AttachClassicLinkVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachClassicLinkVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AttachClassicLinkVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachClassicLinkVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachClassicLinkVpcRequest` | `actionAttachClassicLinkVpcRequestSchema` | `src/models/action-attach-classic-link-vpc-request.ts` |

### attachImageWatermark

- **Signature**: `attachImageWatermark(request: Operations.AttachImageWatermarkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AttachImageWatermark`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AttachImageWatermarkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachImageWatermarkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachImageWatermarkRequest` | `actionAttachImageWatermarkRequestSchema` | `src/models/action-attach-image-watermark-request.ts` |

### authorizeClientVpnIngress

- **Signature**: `authorizeClientVpnIngress(request: Operations.AuthorizeClientVpnIngressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AuthorizeClientVpnIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AuthorizeClientVpnIngressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAuthorizeClientVpnIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAuthorizeClientVpnIngressRequest` | `actionAuthorizeClientVpnIngressRequestSchema` | `src/models/action-authorize-client-vpn-ingress-request.ts` |

### authorizeSecurityGroupEgress

- **Signature**: `authorizeSecurityGroupEgress(request: Operations.AuthorizeSecurityGroupEgressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AuthorizeSecurityGroupEgress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AuthorizeSecurityGroupEgressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAuthorizeSecurityGroupEgressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAuthorizeSecurityGroupEgressRequest` | `actionAuthorizeSecurityGroupEgressRequestSchema` | `src/models/action-authorize-security-group-egress-request.ts` |

### authorizeSecurityGroupIngress

- **Signature**: `authorizeSecurityGroupIngress(request: Operations.AuthorizeSecurityGroupIngressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AuthorizeSecurityGroupIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.AuthorizeSecurityGroupIngressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAuthorizeSecurityGroupIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAuthorizeSecurityGroupIngressRequest` | `actionAuthorizeSecurityGroupIngressRequestSchema` | `src/models/action-authorize-security-group-ingress-request.ts` |

### bundleInstance

- **Signature**: `bundleInstance(request: Operations.BundleInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=BundleInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.BundleInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionBundleInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionBundleInstanceRequest` | `actionBundleInstanceRequestSchema` | `src/models/action-bundle-instance-request.ts` |

### cancelBundleTask

- **Signature**: `cancelBundleTask(request: Operations.CancelBundleTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelBundleTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelBundleTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelBundleTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelBundleTaskRequest` | `actionCancelBundleTaskRequestSchema` | `src/models/action-cancel-bundle-task-request.ts` |

### cancelConversionTask

- **Signature**: `cancelConversionTask(request: Operations.CancelConversionTaskRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelConversionTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelConversionTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelConversionTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelConversionTaskRequest` | `actionCancelConversionTaskRequestSchema` | `src/models/action-cancel-conversion-task-request.ts` |

### cancelExportTask

- **Signature**: `cancelExportTask(request: Operations.CancelExportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelExportTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelExportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelExportTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelExportTaskRequest` | `actionCancelExportTaskRequestSchema` | `src/models/action-cancel-export-task-request.ts` |

### cancelImageLaunchPermission

- **Signature**: `cancelImageLaunchPermission(request: Operations.CancelImageLaunchPermissionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelImageLaunchPermission`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelImageLaunchPermissionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelImageLaunchPermissionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelImageLaunchPermissionRequest` | `actionCancelImageLaunchPermissionRequestSchema` | `src/models/action-cancel-image-launch-permission-request.ts` |

### cancelImportTask

- **Signature**: `cancelImportTask(request: Operations.CancelImportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelImportTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelImportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelImportTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelImportTaskRequest` | `actionCancelImportTaskRequestSchema` | `src/models/action-cancel-import-task-request.ts` |

### cancelSpotInstanceRequests

- **Signature**: `cancelSpotInstanceRequests(request: Operations.CancelSpotInstanceRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelSpotInstanceRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CancelSpotInstanceRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelSpotInstanceRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelSpotInstanceRequestsRequest` | `actionCancelSpotInstanceRequestsRequestSchema` | `src/models/action-cancel-spot-instance-requests-request.ts` |

### confirmProductInstance

- **Signature**: `confirmProductInstance(request: Operations.ConfirmProductInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ConfirmProductInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ConfirmProductInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionConfirmProductInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionConfirmProductInstanceRequest` | `actionConfirmProductInstanceRequestSchema` | `src/models/action-confirm-product-instance-request.ts` |

### copyFpgaImage

- **Signature**: `copyFpgaImage(request: Operations.CopyFpgaImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CopyFpgaImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CopyFpgaImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyFpgaImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyFpgaImageRequest` | `actionCopyFpgaImageRequestSchema` | `src/models/action-copy-fpga-image-request.ts` |

### copyImage

- **Signature**: `copyImage(request: Operations.CopyImageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CopyImage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CopyImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyImageRequest` | `actionCopyImageRequestSchema` | `src/models/action-copy-image-request.ts` |

### copySnapshot

- **Signature**: `copySnapshot(request: Operations.CopySnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CopySnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CopySnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopySnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopySnapshotRequest` | `actionCopySnapshotRequestSchema` | `src/models/action-copy-snapshot-request.ts` |

### copyVolumes

- **Signature**: `copyVolumes(request: Operations.CopyVolumesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CopyVolumes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CopyVolumesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyVolumesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyVolumesRequest` | `actionCopyVolumesRequestSchema` | `src/models/action-copy-volumes-request.ts` |

### createCapacityReservationCancellationQuote

- **Signature**: `createCapacityReservationCancellationQuote(request: Operations.CreateCapacityReservationCancellationQuoteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityReservationCancellationQuote`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateCapacityReservationCancellationQuoteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityReservationCancellationQuoteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityReservationCancellationQuoteRequest` | `actionCreateCapacityReservationCancellationQuoteRequestSchema` | `src/models/action-create-capacity-reservation-cancellation-quote-request.ts` |

### createCapacityReservationDateChangeQuote

- **Signature**: `createCapacityReservationDateChangeQuote(request: Operations.CreateCapacityReservationDateChangeQuoteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCapacityReservationDateChangeQuote`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateCapacityReservationDateChangeQuoteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCapacityReservationDateChangeQuoteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCapacityReservationDateChangeQuoteRequest` | `actionCreateCapacityReservationDateChangeQuoteRequestSchema` | `src/models/action-create-capacity-reservation-date-change-quote-request.ts` |

### createCoipCidr

- **Signature**: `createCoipCidr(request: Operations.CreateCoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateCoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateCoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateCoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateCoipCidrRequest` | `actionCreateCoipCidrRequestSchema` | `src/models/action-create-coip-cidr-request.ts` |

### createDefaultSubnet

- **Signature**: `createDefaultSubnet(request: Operations.CreateDefaultSubnetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateDefaultSubnet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateDefaultSubnetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDefaultSubnetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDefaultSubnetRequest` | `actionCreateDefaultSubnetRequestSchema` | `src/models/action-create-default-subnet-request.ts` |

### createDefaultVpc

- **Signature**: `createDefaultVpc(request: Operations.CreateDefaultVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateDefaultVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateDefaultVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDefaultVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDefaultVpcRequest` | `actionCreateDefaultVpcRequestSchema` | `src/models/action-create-default-vpc-request.ts` |

### createDelegateMacVolumeOwnershipTask

- **Signature**: `createDelegateMacVolumeOwnershipTask(request: Operations.CreateDelegateMacVolumeOwnershipTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateDelegateMacVolumeOwnershipTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateDelegateMacVolumeOwnershipTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDelegateMacVolumeOwnershipTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDelegateMacVolumeOwnershipTaskRequest` | `actionCreateDelegateMacVolumeOwnershipTaskRequestSchema` | `src/models/action-create-delegate-mac-volume-ownership-task-request.ts` |

### createInstanceExportTask

- **Signature**: `createInstanceExportTask(request: Operations.CreateInstanceExportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateInstanceExportTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateInstanceExportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInstanceExportTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInstanceExportTaskRequest` | `actionCreateInstanceExportTaskRequestSchema` | `src/models/action-create-instance-export-task-request.ts` |

### createInterruptibleCapacityReservationAllocation

- **Signature**: `createInterruptibleCapacityReservationAllocation(request: Operations.CreateInterruptibleCapacityReservationAllocationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateInterruptibleCapacityReservationAllocation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateInterruptibleCapacityReservationAllocationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInterruptibleCapacityReservationAllocationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInterruptibleCapacityReservationAllocationRequest` | `actionCreateInterruptibleCapacityReservationAllocationRequestSchema` | `src/models/action-create-interruptible-capacity-reservation-allocation-request.ts` |

### createMacSystemIntegrityProtectionModificationTask

- **Signature**: `createMacSystemIntegrityProtectionModificationTask(request: Operations.CreateMacSystemIntegrityProtectionModificationTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateMacSystemIntegrityProtectionModificationTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateMacSystemIntegrityProtectionModificationTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateMacSystemIntegrityProtectionModificationTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateMacSystemIntegrityProtectionModificationTaskRequest` | `actionCreateMacSystemIntegrityProtectionModificationTaskRequestSchema` | `src/models/action-create-mac-system-integrity-protection-modification-task-request.ts` |

### createNetworkAclEntry

- **Signature**: `createNetworkAclEntry(request: Operations.CreateNetworkAclEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateNetworkAclEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateNetworkAclEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateNetworkAclEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateNetworkAclEntryRequest` | `actionCreateNetworkAclEntryRequestSchema` | `src/models/action-create-network-acl-entry-request.ts` |

### createReplaceRootVolumeTask

- **Signature**: `createReplaceRootVolumeTask(request: Operations.CreateReplaceRootVolumeTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateReplaceRootVolumeTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateReplaceRootVolumeTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateReplaceRootVolumeTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateReplaceRootVolumeTaskRequest` | `actionCreateReplaceRootVolumeTaskRequestSchema` | `src/models/action-create-replace-root-volume-task-request.ts` |

### createRestoreImageTask

- **Signature**: `createRestoreImageTask(request: Operations.CreateRestoreImageTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRestoreImageTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateRestoreImageTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRestoreImageTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRestoreImageTaskRequest` | `actionCreateRestoreImageTaskRequestSchema` | `src/models/action-create-restore-image-task-request.ts` |

### createRoute

- **Signature**: `createRoute(request: Operations.CreateRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRouteRequest` | `actionCreateRouteRequestSchema` | `src/models/action-create-route-request.ts` |

### createStoreImageTask

- **Signature**: `createStoreImageTask(request: Operations.CreateStoreImageTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateStoreImageTask`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateStoreImageTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateStoreImageTaskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateStoreImageTaskRequest` | `actionCreateStoreImageTaskRequestSchema` | `src/models/action-create-store-image-task-request.ts` |

### createVpnConnectionRoute

- **Signature**: `createVpnConnectionRoute(request: Operations.CreateVpnConnectionRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpnConnectionRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.CreateVpnConnectionRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpnConnectionRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpnConnectionRouteRequest` | `actionCreateVpnConnectionRouteRequestSchema` | `src/models/action-create-vpn-connection-route-request.ts` |

### deleteCoipCidr

- **Signature**: `deleteCoipCidr(request: Operations.DeleteCoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteCoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteCoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteCoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteCoipCidrRequest` | `actionDeleteCoipCidrRequestSchema` | `src/models/action-delete-coip-cidr-request.ts` |

### deleteNetworkAclEntry

- **Signature**: `deleteNetworkAclEntry(request: Operations.DeleteNetworkAclEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkAclEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteNetworkAclEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkAclEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkAclEntryRequest` | `actionDeleteNetworkAclEntryRequestSchema` | `src/models/action-delete-network-acl-entry-request.ts` |

### deleteNetworkInsightsAccessScopeAnalysis

- **Signature**: `deleteNetworkInsightsAccessScopeAnalysis(request: Operations.DeleteNetworkInsightsAccessScopeAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInsightsAccessScopeAnalysis`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteNetworkInsightsAccessScopeAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInsightsAccessScopeAnalysisRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInsightsAccessScopeAnalysisRequest` | `actionDeleteNetworkInsightsAccessScopeAnalysisRequestSchema` | `src/models/action-delete-network-insights-access-scope-analysis-request.ts` |

### deleteNetworkInsightsAnalysis

- **Signature**: `deleteNetworkInsightsAnalysis(request: Operations.DeleteNetworkInsightsAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteNetworkInsightsAnalysis`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteNetworkInsightsAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNetworkInsightsAnalysisRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNetworkInsightsAnalysisRequest` | `actionDeleteNetworkInsightsAnalysisRequestSchema` | `src/models/action-delete-network-insights-analysis-request.ts` |

### deleteQueuedReservedInstances

- **Signature**: `deleteQueuedReservedInstances(request: Operations.DeleteQueuedReservedInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteQueuedReservedInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteQueuedReservedInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteQueuedReservedInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteQueuedReservedInstancesRequest` | `actionDeleteQueuedReservedInstancesRequestSchema` | `src/models/action-delete-queued-reserved-instances-request.ts` |

### deleteRoute

- **Signature**: `deleteRoute(request: Operations.DeleteRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRouteRequest` | `actionDeleteRouteRequestSchema` | `src/models/action-delete-route-request.ts` |

### deleteVpnConnectionRoute

- **Signature**: `deleteVpnConnectionRoute(request: Operations.DeleteVpnConnectionRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpnConnectionRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeleteVpnConnectionRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpnConnectionRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpnConnectionRouteRequest` | `actionDeleteVpnConnectionRouteRequestSchema` | `src/models/action-delete-vpn-connection-route-request.ts` |

### deprovisionByoipCidr

- **Signature**: `deprovisionByoipCidr(request: Operations.DeprovisionByoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeprovisionByoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeprovisionByoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeprovisionByoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeprovisionByoipCidrRequest` | `actionDeprovisionByoipCidrRequestSchema` | `src/models/action-deprovision-byoip-cidr-request.ts` |

### deprovisionIpamByoasn

- **Signature**: `deprovisionIpamByoasn(request: Operations.DeprovisionIpamByoasnRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeprovisionIpamByoasn`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeprovisionIpamByoasnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeprovisionIpamByoasnRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeprovisionIpamByoasnRequest` | `actionDeprovisionIpamByoasnRequestSchema` | `src/models/action-deprovision-ipam-byoasn-request.ts` |

### deprovisionIpamPoolCidr

- **Signature**: `deprovisionIpamPoolCidr(request: Operations.DeprovisionIpamPoolCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeprovisionIpamPoolCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeprovisionIpamPoolCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeprovisionIpamPoolCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeprovisionIpamPoolCidrRequest` | `actionDeprovisionIpamPoolCidrRequestSchema` | `src/models/action-deprovision-ipam-pool-cidr-request.ts` |

### deprovisionPublicIpv4PoolCidr

- **Signature**: `deprovisionPublicIpv4PoolCidr(request: Operations.DeprovisionPublicIpv4PoolCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeprovisionPublicIpv4PoolCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeprovisionPublicIpv4PoolCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeprovisionPublicIpv4PoolCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeprovisionPublicIpv4PoolCidrRequest` | `actionDeprovisionPublicIpv4PoolCidrRequestSchema` | `src/models/action-deprovision-public-ipv4-pool-cidr-request.ts` |

### deregisterTransitGatewayMulticastGroupMembers

- **Signature**: `deregisterTransitGatewayMulticastGroupMembers(request: Operations.DeregisterTransitGatewayMulticastGroupMembersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeregisterTransitGatewayMulticastGroupMembers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeregisterTransitGatewayMulticastGroupMembersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterTransitGatewayMulticastGroupMembersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterTransitGatewayMulticastGroupMembersRequest` | `actionDeregisterTransitGatewayMulticastGroupMembersRequestSchema` | `src/models/action-deregister-transit-gateway-multicast-group-members-request.ts` |

### deregisterTransitGatewayMulticastGroupSources

- **Signature**: `deregisterTransitGatewayMulticastGroupSources(request: Operations.DeregisterTransitGatewayMulticastGroupSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeregisterTransitGatewayMulticastGroupSources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DeregisterTransitGatewayMulticastGroupSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterTransitGatewayMulticastGroupSourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterTransitGatewayMulticastGroupSourcesRequest` | `actionDeregisterTransitGatewayMulticastGroupSourcesRequestSchema` | `src/models/action-deregister-transit-gateway-multicast-group-sources-request.ts` |

### describeAccountAttributes

- **Signature**: `describeAccountAttributes(request: Operations.DescribeAccountAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAccountAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAccountAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountAttributesRequest` | `actionDescribeAccountAttributesRequestSchema` | `src/models/action-describe-account-attributes-request.ts` |

### describeAccountVpcEncryptionControl

- **Signature**: `describeAccountVpcEncryptionControl(request: Operations.DescribeAccountVpcEncryptionControlRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAccountVpcEncryptionControl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAccountVpcEncryptionControlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountVpcEncryptionControlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountVpcEncryptionControlRequest` | `actionDescribeAccountVpcEncryptionControlRequestSchema` | `src/models/action-describe-account-vpc-encryption-control-request.ts` |

### describeAddresses

- **Signature**: `describeAddresses(request: Operations.DescribeAddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAddresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAddressesRequest` | `actionDescribeAddressesRequestSchema` | `src/models/action-describe-addresses-request.ts` |

### describeAddressesAttribute

- **Signature**: `describeAddressesAttribute(request: Operations.DescribeAddressesAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAddressesAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAddressesAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAddressesAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAddressesAttributeRequest` | `actionDescribeAddressesAttributeRequestSchema` | `src/models/action-describe-addresses-attribute-request.ts` |

### describeAggregateIdFormat

- **Signature**: `describeAggregateIdFormat(request: Operations.DescribeAggregateIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAggregateIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAggregateIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAggregateIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAggregateIdFormatRequest` | `actionDescribeAggregateIdFormatRequestSchema` | `src/models/action-describe-aggregate-id-format-request.ts` |

### describeApplicationStatus

- **Signature**: `describeApplicationStatus(request: Operations.DescribeApplicationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeApplicationStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeApplicationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeApplicationStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeApplicationStatusRequest` | `actionDescribeApplicationStatusRequestSchema` | `src/models/action-describe-application-status-request.ts` |

### describeApplicationStatusCheckAssociations

- **Signature**: `describeApplicationStatusCheckAssociations(request: Operations.DescribeApplicationStatusCheckAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeApplicationStatusCheckAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeApplicationStatusCheckAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeApplicationStatusCheckAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeApplicationStatusCheckAssociationsRequest` | `actionDescribeApplicationStatusCheckAssociationsRequestSchema` | `src/models/action-describe-application-status-check-associations-request.ts` |

### describeAvailabilityZones

- **Signature**: `describeAvailabilityZones(request: Operations.DescribeAvailabilityZonesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAvailabilityZones`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAvailabilityZonesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAvailabilityZonesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAvailabilityZonesRequest` | `actionDescribeAvailabilityZonesRequestSchema` | `src/models/action-describe-availability-zones-request.ts` |

### describeBundleTasks

- **Signature**: `describeBundleTasks(request: Operations.DescribeBundleTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeBundleTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeBundleTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeBundleTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeBundleTasksRequest` | `actionDescribeBundleTasksRequestSchema` | `src/models/action-describe-bundle-tasks-request.ts` |

### describeByoipCidrs

- **Signature**: `describeByoipCidrs(request: Operations.DescribeByoipCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeByoipCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeByoipCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeByoipCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeByoipCidrsRequest` | `actionDescribeByoipCidrsRequestSchema` | `src/models/action-describe-byoip-cidrs-request.ts` |

### describeCapacityBlockExtensionHistory

- **Signature**: `describeCapacityBlockExtensionHistory(request: Operations.DescribeCapacityBlockExtensionHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityBlockExtensionHistory`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityBlockExtensionHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityBlockExtensionHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityBlockExtensionHistoryRequest` | `actionDescribeCapacityBlockExtensionHistoryRequestSchema` | `src/models/action-describe-capacity-block-extension-history-request.ts` |

### describeCapacityBlockExtensionOfferings

- **Signature**: `describeCapacityBlockExtensionOfferings(request: Operations.DescribeCapacityBlockExtensionOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityBlockExtensionOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityBlockExtensionOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityBlockExtensionOfferingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityBlockExtensionOfferingsRequest` | `actionDescribeCapacityBlockExtensionOfferingsRequestSchema` | `src/models/action-describe-capacity-block-extension-offerings-request.ts` |

### describeCapacityBlockOfferings

- **Signature**: `describeCapacityBlockOfferings(request: Operations.DescribeCapacityBlockOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityBlockOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityBlockOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityBlockOfferingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityBlockOfferingsRequest` | `actionDescribeCapacityBlockOfferingsRequestSchema` | `src/models/action-describe-capacity-block-offerings-request.ts` |

### describeCapacityBlockStatus

- **Signature**: `describeCapacityBlockStatus(request: Operations.DescribeCapacityBlockStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityBlockStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityBlockStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityBlockStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityBlockStatusRequest` | `actionDescribeCapacityBlockStatusRequestSchema` | `src/models/action-describe-capacity-block-status-request.ts` |

### describeCapacityBlocks

- **Signature**: `describeCapacityBlocks(request: Operations.DescribeCapacityBlocksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityBlocks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityBlocksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityBlocksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityBlocksRequest` | `actionDescribeCapacityBlocksRequestSchema` | `src/models/action-describe-capacity-blocks-request.ts` |

### describeCapacityReservationBillingRequests

- **Signature**: `describeCapacityReservationBillingRequests(request: Operations.DescribeCapacityReservationBillingRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservationBillingRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityReservationBillingRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationBillingRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationBillingRequestsRequest` | `actionDescribeCapacityReservationBillingRequestsRequestSchema` | `src/models/action-describe-capacity-reservation-billing-requests-request.ts` |

### describeCapacityReservationCancellationQuotes

- **Signature**: `describeCapacityReservationCancellationQuotes(request: Operations.DescribeCapacityReservationCancellationQuotesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservationCancellationQuotes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityReservationCancellationQuotesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationCancellationQuotesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationCancellationQuotesRequest` | `actionDescribeCapacityReservationCancellationQuotesRequestSchema` | `src/models/action-describe-capacity-reservation-cancellation-quotes-request.ts` |

### describeCapacityReservationDateChangeQuotes

- **Signature**: `describeCapacityReservationDateChangeQuotes(request: Operations.DescribeCapacityReservationDateChangeQuotesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservationDateChangeQuotes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityReservationDateChangeQuotesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationDateChangeQuotesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationDateChangeQuotesRequest` | `actionDescribeCapacityReservationDateChangeQuotesRequestSchema` | `src/models/action-describe-capacity-reservation-date-change-quotes-request.ts` |

### describeCapacityReservationTopology

- **Signature**: `describeCapacityReservationTopology(request: Operations.DescribeCapacityReservationTopologyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeCapacityReservationTopology`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeCapacityReservationTopologyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationTopologyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationTopologyRequest` | `actionDescribeCapacityReservationTopologyRequestSchema` | `src/models/action-describe-capacity-reservation-topology-request.ts` |

### describeClassicLinkInstances

- **Signature**: `describeClassicLinkInstances(request: Operations.DescribeClassicLinkInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClassicLinkInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeClassicLinkInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClassicLinkInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClassicLinkInstancesRequest` | `actionDescribeClassicLinkInstancesRequestSchema` | `src/models/action-describe-classic-link-instances-request.ts` |

### describeClientVpnAuthorizationRules

- **Signature**: `describeClientVpnAuthorizationRules(request: Operations.DescribeClientVpnAuthorizationRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClientVpnAuthorizationRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeClientVpnAuthorizationRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClientVpnAuthorizationRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClientVpnAuthorizationRulesRequest` | `actionDescribeClientVpnAuthorizationRulesRequestSchema` | `src/models/action-describe-client-vpn-authorization-rules-request.ts` |

### describeClientVpnConnections

- **Signature**: `describeClientVpnConnections(request: Operations.DescribeClientVpnConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeClientVpnConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeClientVpnConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeClientVpnConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeClientVpnConnectionsRequest` | `actionDescribeClientVpnConnectionsRequestSchema` | `src/models/action-describe-client-vpn-connections-request.ts` |

### describeConversionTasks

- **Signature**: `describeConversionTasks(request: Operations.DescribeConversionTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeConversionTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeConversionTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeConversionTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeConversionTasksRequest` | `actionDescribeConversionTasksRequestSchema` | `src/models/action-describe-conversion-tasks-request.ts` |

### describeElasticGpus

- **Signature**: `describeElasticGpus(request: Operations.DescribeElasticGpusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeElasticGpus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeElasticGpusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeElasticGpusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeElasticGpusRequest` | `actionDescribeElasticGpusRequestSchema` | `src/models/action-describe-elastic-gpus-request.ts` |

### describeExportImageTasks

- **Signature**: `describeExportImageTasks(request: Operations.DescribeExportImageTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeExportImageTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeExportImageTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeExportImageTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeExportImageTasksRequest` | `actionDescribeExportImageTasksRequestSchema` | `src/models/action-describe-export-image-tasks-request.ts` |

### describeExportTasks

- **Signature**: `describeExportTasks(request: Operations.DescribeExportTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeExportTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeExportTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeExportTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeExportTasksRequest` | `actionDescribeExportTasksRequestSchema` | `src/models/action-describe-export-tasks-request.ts` |

### describeFastLaunchImages

- **Signature**: `describeFastLaunchImages(request: Operations.DescribeFastLaunchImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFastLaunchImages`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeFastLaunchImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFastLaunchImagesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFastLaunchImagesRequest` | `actionDescribeFastLaunchImagesRequestSchema` | `src/models/action-describe-fast-launch-images-request.ts` |

### describeFleetHistory

- **Signature**: `describeFleetHistory(request: Operations.DescribeFleetHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFleetHistory`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeFleetHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFleetHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFleetHistoryRequest` | `actionDescribeFleetHistoryRequestSchema` | `src/models/action-describe-fleet-history-request.ts` |

### describeFleetInstances

- **Signature**: `describeFleetInstances(request: Operations.DescribeFleetInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFleetInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeFleetInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFleetInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFleetInstancesRequest` | `actionDescribeFleetInstancesRequestSchema` | `src/models/action-describe-fleet-instances-request.ts` |

### describeHostReservationOfferings

- **Signature**: `describeHostReservationOfferings(request: Operations.DescribeHostReservationOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeHostReservationOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeHostReservationOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeHostReservationOfferingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeHostReservationOfferingsRequest` | `actionDescribeHostReservationOfferingsRequestSchema` | `src/models/action-describe-host-reservation-offerings-request.ts` |

### describeHostReservations

- **Signature**: `describeHostReservations(request: Operations.DescribeHostReservationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeHostReservations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeHostReservationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeHostReservationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeHostReservationsRequest` | `actionDescribeHostReservationsRequestSchema` | `src/models/action-describe-host-reservations-request.ts` |

### describeHosts

- **Signature**: `describeHosts(request: Operations.DescribeHostsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeHosts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeHostsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeHostsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeHostsRequest` | `actionDescribeHostsRequestSchema` | `src/models/action-describe-hosts-request.ts` |

### describeIamInstanceProfileAssociations

- **Signature**: `describeIamInstanceProfileAssociations(request: Operations.DescribeIamInstanceProfileAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIamInstanceProfileAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeIamInstanceProfileAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIamInstanceProfileAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIamInstanceProfileAssociationsRequest` | `actionDescribeIamInstanceProfileAssociationsRequestSchema` | `src/models/action-describe-iam-instance-profile-associations-request.ts` |

### describeIdFormat

- **Signature**: `describeIdFormat(request: Operations.DescribeIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIdFormatRequest` | `actionDescribeIdFormatRequestSchema` | `src/models/action-describe-id-format-request.ts` |

### describeIdentityIdFormat

- **Signature**: `describeIdentityIdFormat(request: Operations.DescribeIdentityIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIdentityIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeIdentityIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIdentityIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIdentityIdFormatRequest` | `actionDescribeIdentityIdFormatRequestSchema` | `src/models/action-describe-identity-id-format-request.ts` |

### describeImageReferences

- **Signature**: `describeImageReferences(request: Operations.DescribeImageReferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImageReferences`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeImageReferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImageReferencesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImageReferencesRequest` | `actionDescribeImageReferencesRequestSchema` | `src/models/action-describe-image-references-request.ts` |

### describeImageUsageReportEntries

- **Signature**: `describeImageUsageReportEntries(request: Operations.DescribeImageUsageReportEntriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImageUsageReportEntries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeImageUsageReportEntriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImageUsageReportEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImageUsageReportEntriesRequest` | `actionDescribeImageUsageReportEntriesRequestSchema` | `src/models/action-describe-image-usage-report-entries-request.ts` |

### describeImportImageTasks

- **Signature**: `describeImportImageTasks(request: Operations.DescribeImportImageTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImportImageTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeImportImageTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImportImageTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImportImageTasksRequest` | `actionDescribeImportImageTasksRequestSchema` | `src/models/action-describe-import-image-tasks-request.ts` |

### describeImportSnapshotTasks

- **Signature**: `describeImportSnapshotTasks(request: Operations.DescribeImportSnapshotTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImportSnapshotTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeImportSnapshotTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImportSnapshotTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImportSnapshotTasksRequest` | `actionDescribeImportSnapshotTasksRequestSchema` | `src/models/action-describe-import-snapshot-tasks-request.ts` |

### describeInstanceCreditSpecifications

- **Signature**: `describeInstanceCreditSpecifications(request: Operations.DescribeInstanceCreditSpecificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceCreditSpecifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceCreditSpecificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceCreditSpecificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceCreditSpecificationsRequest` | `actionDescribeInstanceCreditSpecificationsRequestSchema` | `src/models/action-describe-instance-credit-specifications-request.ts` |

### describeInstanceImageMetadata

- **Signature**: `describeInstanceImageMetadata(request: Operations.DescribeInstanceImageMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceImageMetadata`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceImageMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceImageMetadataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceImageMetadataRequest` | `actionDescribeInstanceImageMetadataRequestSchema` | `src/models/action-describe-instance-image-metadata-request.ts` |

### describeInstanceSqlHaHistoryStates

- **Signature**: `describeInstanceSqlHaHistoryStates(request: Operations.DescribeInstanceSqlHaHistoryStatesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceSqlHaHistoryStates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceSqlHaHistoryStatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceSqlHaHistoryStatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceSqlHaHistoryStatesRequest` | `actionDescribeInstanceSqlHaHistoryStatesRequestSchema` | `src/models/action-describe-instance-sql-ha-history-states-request.ts` |

### describeInstanceSqlHaStates

- **Signature**: `describeInstanceSqlHaStates(request: Operations.DescribeInstanceSqlHaStatesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceSqlHaStates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceSqlHaStatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceSqlHaStatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceSqlHaStatesRequest` | `actionDescribeInstanceSqlHaStatesRequestSchema` | `src/models/action-describe-instance-sql-ha-states-request.ts` |

### describeInstanceStatus2

- **Signature**: `describeInstanceStatus2(request: Operations.DescribeInstanceStatus2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceStatus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceStatusRequest` | `actionDescribeInstanceStatusRequestSchema` | `src/models/action-describe-instance-status-request.ts` |

### describeInstanceTopology

- **Signature**: `describeInstanceTopology(request: Operations.DescribeInstanceTopologyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceTopology`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceTopologyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceTopologyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceTopologyRequest` | `actionDescribeInstanceTopologyRequestSchema` | `src/models/action-describe-instance-topology-request.ts` |

### describeInstanceTypeOfferings

- **Signature**: `describeInstanceTypeOfferings(request: Operations.DescribeInstanceTypeOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceTypeOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceTypeOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceTypeOfferingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceTypeOfferingsRequest` | `actionDescribeInstanceTypeOfferingsRequestSchema` | `src/models/action-describe-instance-type-offerings-request.ts` |

### describeInstanceTypes

- **Signature**: `describeInstanceTypes(request: Operations.DescribeInstanceTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeInstanceTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceTypesRequest` | `actionDescribeInstanceTypesRequestSchema` | `src/models/action-describe-instance-types-request.ts` |

### describeIpamResourceDiscoveryAssociations

- **Signature**: `describeIpamResourceDiscoveryAssociations(request: Operations.DescribeIpamResourceDiscoveryAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpamResourceDiscoveryAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeIpamResourceDiscoveryAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpamResourceDiscoveryAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpamResourceDiscoveryAssociationsRequest` | `actionDescribeIpamResourceDiscoveryAssociationsRequestSchema` | `src/models/action-describe-ipam-resource-discovery-associations-request.ts` |

### describeIpv6Pools

- **Signature**: `describeIpv6Pools(request: Operations.DescribeIpv6PoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeIpv6Pools`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeIpv6PoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeIpv6PoolsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeIpv6PoolsRequest` | `actionDescribeIpv6PoolsRequestSchema` | `src/models/action-describe-ipv6-pools-request.ts` |

### describeLocalGateways

- **Signature**: `describeLocalGateways(request: Operations.DescribeLocalGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLocalGateways`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeLocalGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLocalGatewaysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLocalGatewaysRequest` | `actionDescribeLocalGatewaysRequestSchema` | `src/models/action-describe-local-gateways-request.ts` |

### describeLockedSnapshots

- **Signature**: `describeLockedSnapshots(request: Operations.DescribeLockedSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLockedSnapshots`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeLockedSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLockedSnapshotsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLockedSnapshotsRequest` | `actionDescribeLockedSnapshotsRequestSchema` | `src/models/action-describe-locked-snapshots-request.ts` |

### describeMacHosts

- **Signature**: `describeMacHosts(request: Operations.DescribeMacHostsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeMacHosts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeMacHostsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeMacHostsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeMacHostsRequest` | `actionDescribeMacHostsRequestSchema` | `src/models/action-describe-mac-hosts-request.ts` |

### describeMacModificationTasks

- **Signature**: `describeMacModificationTasks(request: Operations.DescribeMacModificationTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeMacModificationTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeMacModificationTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeMacModificationTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeMacModificationTasksRequest` | `actionDescribeMacModificationTasksRequestSchema` | `src/models/action-describe-mac-modification-tasks-request.ts` |

### describeMovingAddresses

- **Signature**: `describeMovingAddresses(request: Operations.DescribeMovingAddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeMovingAddresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeMovingAddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeMovingAddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeMovingAddressesRequest` | `actionDescribeMovingAddressesRequestSchema` | `src/models/action-describe-moving-addresses-request.ts` |

### describeNetworkInsightsAccessScopeAnalyses

- **Signature**: `describeNetworkInsightsAccessScopeAnalyses(request: Operations.DescribeNetworkInsightsAccessScopeAnalysesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInsightsAccessScopeAnalyses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeNetworkInsightsAccessScopeAnalysesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInsightsAccessScopeAnalysesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInsightsAccessScopeAnalysesRequest` | `actionDescribeNetworkInsightsAccessScopeAnalysesRequestSchema` | `src/models/action-describe-network-insights-access-scope-analyses-request.ts` |

### describeNetworkInsightsAnalyses

- **Signature**: `describeNetworkInsightsAnalyses(request: Operations.DescribeNetworkInsightsAnalysesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeNetworkInsightsAnalyses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeNetworkInsightsAnalysesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNetworkInsightsAnalysesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNetworkInsightsAnalysesRequest` | `actionDescribeNetworkInsightsAnalysesRequestSchema` | `src/models/action-describe-network-insights-analyses-request.ts` |

### describeOutpostLags

- **Signature**: `describeOutpostLags(request: Operations.DescribeOutpostLagsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeOutpostLags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeOutpostLagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeOutpostLagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeOutpostLagsRequest` | `actionDescribeOutpostLagsRequestSchema` | `src/models/action-describe-outpost-lags-request.ts` |

### describePrefixLists

- **Signature**: `describePrefixLists(request: Operations.DescribePrefixListsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribePrefixLists`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribePrefixListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePrefixListsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePrefixListsRequest` | `actionDescribePrefixListsRequestSchema` | `src/models/action-describe-prefix-lists-request.ts` |

### describePrincipalIdFormat

- **Signature**: `describePrincipalIdFormat(request: Operations.DescribePrincipalIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribePrincipalIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribePrincipalIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePrincipalIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePrincipalIdFormatRequest` | `actionDescribePrincipalIdFormatRequestSchema` | `src/models/action-describe-principal-id-format-request.ts` |

### describeReplaceRootVolumeTasks

- **Signature**: `describeReplaceRootVolumeTasks(request: Operations.DescribeReplaceRootVolumeTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeReplaceRootVolumeTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeReplaceRootVolumeTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeReplaceRootVolumeTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeReplaceRootVolumeTasksRequest` | `actionDescribeReplaceRootVolumeTasksRequestSchema` | `src/models/action-describe-replace-root-volume-tasks-request.ts` |

### describeReservedInstances

- **Signature**: `describeReservedInstances(request: Operations.DescribeReservedInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeReservedInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeReservedInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeReservedInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeReservedInstancesRequest` | `actionDescribeReservedInstancesRequestSchema` | `src/models/action-describe-reserved-instances-request.ts` |

### describeReservedInstancesModifications

- **Signature**: `describeReservedInstancesModifications(request: Operations.DescribeReservedInstancesModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeReservedInstancesModifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeReservedInstancesModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeReservedInstancesModificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeReservedInstancesModificationsRequest` | `actionDescribeReservedInstancesModificationsRequestSchema` | `src/models/action-describe-reserved-instances-modifications-request.ts` |

### describeReservedInstancesOfferings

- **Signature**: `describeReservedInstancesOfferings(request: Operations.DescribeReservedInstancesOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeReservedInstancesOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeReservedInstancesOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeReservedInstancesOfferingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeReservedInstancesOfferingsRequest` | `actionDescribeReservedInstancesOfferingsRequestSchema` | `src/models/action-describe-reserved-instances-offerings-request.ts` |

### describeScheduledInstanceAvailability

- **Signature**: `describeScheduledInstanceAvailability(request: Operations.DescribeScheduledInstanceAvailabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeScheduledInstanceAvailability`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeScheduledInstanceAvailabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeScheduledInstanceAvailabilityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeScheduledInstanceAvailabilityRequest` | `actionDescribeScheduledInstanceAvailabilityRequestSchema` | `src/models/action-describe-scheduled-instance-availability-request.ts` |

### describeScheduledInstances

- **Signature**: `describeScheduledInstances(request: Operations.DescribeScheduledInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeScheduledInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeScheduledInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeScheduledInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeScheduledInstancesRequest` | `actionDescribeScheduledInstancesRequestSchema` | `src/models/action-describe-scheduled-instances-request.ts` |

### describeSecondaryInterfaces

- **Signature**: `describeSecondaryInterfaces(request: Operations.DescribeSecondaryInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecondaryInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSecondaryInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecondaryInterfacesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecondaryInterfacesRequest` | `actionDescribeSecondaryInterfacesRequestSchema` | `src/models/action-describe-secondary-interfaces-request.ts` |

### describeSecurityGroupReferences

- **Signature**: `describeSecurityGroupReferences(request: Operations.DescribeSecurityGroupReferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecurityGroupReferences`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSecurityGroupReferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecurityGroupReferencesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecurityGroupReferencesRequest` | `actionDescribeSecurityGroupReferencesRequestSchema` | `src/models/action-describe-security-group-references-request.ts` |

### describeSecurityGroupRules

- **Signature**: `describeSecurityGroupRules(request: Operations.DescribeSecurityGroupRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecurityGroupRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSecurityGroupRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecurityGroupRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecurityGroupRulesRequest` | `actionDescribeSecurityGroupRulesRequestSchema` | `src/models/action-describe-security-group-rules-request.ts` |

### describeSecurityGroupVpcAssociations

- **Signature**: `describeSecurityGroupVpcAssociations(request: Operations.DescribeSecurityGroupVpcAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSecurityGroupVpcAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSecurityGroupVpcAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSecurityGroupVpcAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSecurityGroupVpcAssociationsRequest` | `actionDescribeSecurityGroupVpcAssociationsRequestSchema` | `src/models/action-describe-security-group-vpc-associations-request.ts` |

### describeServiceLinkVirtualInterfaces

- **Signature**: `describeServiceLinkVirtualInterfaces(request: Operations.DescribeServiceLinkVirtualInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeServiceLinkVirtualInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeServiceLinkVirtualInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeServiceLinkVirtualInterfacesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeServiceLinkVirtualInterfacesRequest` | `actionDescribeServiceLinkVirtualInterfacesRequestSchema` | `src/models/action-describe-service-link-virtual-interfaces-request.ts` |

### describeSnapshotTierStatus

- **Signature**: `describeSnapshotTierStatus(request: Operations.DescribeSnapshotTierStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSnapshotTierStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSnapshotTierStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSnapshotTierStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSnapshotTierStatusRequest` | `actionDescribeSnapshotTierStatusRequestSchema` | `src/models/action-describe-snapshot-tier-status-request.ts` |

### describeSpotFleetInstances

- **Signature**: `describeSpotFleetInstances(request: Operations.DescribeSpotFleetInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotFleetInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSpotFleetInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotFleetInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotFleetInstancesRequest` | `actionDescribeSpotFleetInstancesRequestSchema` | `src/models/action-describe-spot-fleet-instances-request.ts` |

### describeSpotFleetRequestHistory

- **Signature**: `describeSpotFleetRequestHistory(request: Operations.DescribeSpotFleetRequestHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotFleetRequestHistory`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSpotFleetRequestHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotFleetRequestHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotFleetRequestHistoryRequest` | `actionDescribeSpotFleetRequestHistoryRequestSchema` | `src/models/action-describe-spot-fleet-request-history-request.ts` |

### describeSpotPriceHistory

- **Signature**: `describeSpotPriceHistory(request: Operations.DescribeSpotPriceHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotPriceHistory`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeSpotPriceHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotPriceHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotPriceHistoryRequest` | `actionDescribeSpotPriceHistoryRequestSchema` | `src/models/action-describe-spot-price-history-request.ts` |

### describeStaleSecurityGroups

- **Signature**: `describeStaleSecurityGroups(request: Operations.DescribeStaleSecurityGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStaleSecurityGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStaleSecurityGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStaleSecurityGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStaleSecurityGroupsRequest` | `actionDescribeStaleSecurityGroupsRequestSchema` | `src/models/action-describe-stale-security-groups-request.ts` |

### describeStoreImageTasks

- **Signature**: `describeStoreImageTasks(request: Operations.DescribeStoreImageTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStoreImageTasks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStoreImageTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStoreImageTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStoreImageTasksRequest` | `actionDescribeStoreImageTasksRequestSchema` | `src/models/action-describe-store-image-tasks-request.ts` |

### describeTransitGatewayAttachments

- **Signature**: `describeTransitGatewayAttachments(request: Operations.DescribeTransitGatewayAttachmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTransitGatewayAttachments`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeTransitGatewayAttachmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTransitGatewayAttachmentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTransitGatewayAttachmentsRequest` | `actionDescribeTransitGatewayAttachmentsRequestSchema` | `src/models/action-describe-transit-gateway-attachments-request.ts` |

### describeTrunkInterfaceAssociations

- **Signature**: `describeTrunkInterfaceAssociations(request: Operations.DescribeTrunkInterfaceAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTrunkInterfaceAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeTrunkInterfaceAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrunkInterfaceAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrunkInterfaceAssociationsRequest` | `actionDescribeTrunkInterfaceAssociationsRequestSchema` | `src/models/action-describe-trunk-interface-associations-request.ts` |

### describeVerifiedAccessInstanceLoggingConfigurations

- **Signature**: `describeVerifiedAccessInstanceLoggingConfigurations(request: Operations.DescribeVerifiedAccessInstanceLoggingConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVerifiedAccessInstanceLoggingConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVerifiedAccessInstanceLoggingConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest` | `actionDescribeVerifiedAccessInstanceLoggingConfigurationsRequestSchema` | `src/models/action-describe-verified-access-instance-logging-configurations-request.ts` |

### describeVolumeAttribute

- **Signature**: `describeVolumeAttribute(request: Operations.DescribeVolumeAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVolumeAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVolumeAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVolumeAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVolumeAttributeRequest` | `actionDescribeVolumeAttributeRequestSchema` | `src/models/action-describe-volume-attribute-request.ts` |

### describeVolumeStatus

- **Signature**: `describeVolumeStatus(request: Operations.DescribeVolumeStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVolumeStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVolumeStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVolumeStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVolumeStatusRequest` | `actionDescribeVolumeStatusRequestSchema` | `src/models/action-describe-volume-status-request.ts` |

### describeVolumesModifications

- **Signature**: `describeVolumesModifications(request: Operations.DescribeVolumesModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVolumesModifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVolumesModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVolumesModificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVolumesModificationsRequest` | `actionDescribeVolumesModificationsRequestSchema` | `src/models/action-describe-volumes-modifications-request.ts` |

### describeVpcAttribute

- **Signature**: `describeVpcAttribute(request: Operations.DescribeVpcAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVpcAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcAttributeRequest` | `actionDescribeVpcAttributeRequestSchema` | `src/models/action-describe-vpc-attribute-request.ts` |

### describeVpcBlockPublicAccessOptions

- **Signature**: `describeVpcBlockPublicAccessOptions(request: Operations.DescribeVpcBlockPublicAccessOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcBlockPublicAccessOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVpcBlockPublicAccessOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcBlockPublicAccessOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcBlockPublicAccessOptionsRequest` | `actionDescribeVpcBlockPublicAccessOptionsRequestSchema` | `src/models/action-describe-vpc-block-public-access-options-request.ts` |

### describeVpcEndpointAssociations

- **Signature**: `describeVpcEndpointAssociations(request: Operations.DescribeVpcEndpointAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVpcEndpointAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointAssociationsRequest` | `actionDescribeVpcEndpointAssociationsRequestSchema` | `src/models/action-describe-vpc-endpoint-associations-request.ts` |

### describeVpcEndpointServicePermissions

- **Signature**: `describeVpcEndpointServicePermissions(request: Operations.DescribeVpcEndpointServicePermissionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointServicePermissions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVpcEndpointServicePermissionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointServicePermissionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointServicePermissionsRequest` | `actionDescribeVpcEndpointServicePermissionsRequestSchema` | `src/models/action-describe-vpc-endpoint-service-permissions-request.ts` |

### describeVpcEndpointServices

- **Signature**: `describeVpcEndpointServices(request: Operations.DescribeVpcEndpointServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointServices`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeVpcEndpointServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointServicesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointServicesRequest` | `actionDescribeVpcEndpointServicesRequestSchema` | `src/models/action-describe-vpc-endpoint-services-request.ts` |

### detachClassicLinkVpc

- **Signature**: `detachClassicLinkVpc(request: Operations.DetachClassicLinkVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachClassicLinkVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DetachClassicLinkVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachClassicLinkVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachClassicLinkVpcRequest` | `actionDetachClassicLinkVpcRequestSchema` | `src/models/action-detach-classic-link-vpc-request.ts` |

### detachImageWatermark

- **Signature**: `detachImageWatermark(request: Operations.DetachImageWatermarkRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetachImageWatermark`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DetachImageWatermarkRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachImageWatermarkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachImageWatermarkRequest` | `actionDetachImageWatermarkRequestSchema` | `src/models/action-detach-image-watermark-request.ts` |

### disableApplicationStatusCheckSuppression

- **Signature**: `disableApplicationStatusCheckSuppression(request: Operations.DisableApplicationStatusCheckSuppressionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableApplicationStatusCheckSuppression`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableApplicationStatusCheckSuppressionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableApplicationStatusCheckSuppressionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableApplicationStatusCheckSuppressionRequest` | `actionDisableApplicationStatusCheckSuppressionRequestSchema` | `src/models/action-disable-application-status-check-suppression-request.ts` |

### disableCapacityManager

- **Signature**: `disableCapacityManager(request: Operations.DisableCapacityManagerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableCapacityManager`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableCapacityManagerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableCapacityManagerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableCapacityManagerRequest` | `actionDisableCapacityManagerRequestSchema` | `src/models/action-disable-capacity-manager-request.ts` |

### disableFastLaunch

- **Signature**: `disableFastLaunch(request: Operations.DisableFastLaunchRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableFastLaunch`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableFastLaunchRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableFastLaunchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableFastLaunchRequest` | `actionDisableFastLaunchRequestSchema` | `src/models/action-disable-fast-launch-request.ts` |

### disableImageBlockPublicAccess

- **Signature**: `disableImageBlockPublicAccess(request: Operations.DisableImageBlockPublicAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableImageBlockPublicAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableImageBlockPublicAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableImageBlockPublicAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableImageBlockPublicAccessRequest` | `actionDisableImageBlockPublicAccessRequestSchema` | `src/models/action-disable-image-block-public-access-request.ts` |

### disableImageDeprecation

- **Signature**: `disableImageDeprecation(request: Operations.DisableImageDeprecationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableImageDeprecation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableImageDeprecationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableImageDeprecationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableImageDeprecationRequest` | `actionDisableImageDeprecationRequestSchema` | `src/models/action-disable-image-deprecation-request.ts` |

### disableImageDeregistrationProtection

- **Signature**: `disableImageDeregistrationProtection(request: Operations.DisableImageDeregistrationProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableImageDeregistrationProtection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableImageDeregistrationProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableImageDeregistrationProtectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableImageDeregistrationProtectionRequest` | `actionDisableImageDeregistrationProtectionRequestSchema` | `src/models/action-disable-image-deregistration-protection-request.ts` |

### disableInstanceSqlHaStandbyDetections

- **Signature**: `disableInstanceSqlHaStandbyDetections(request: Operations.DisableInstanceSqlHaStandbyDetectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableInstanceSqlHaStandbyDetections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableInstanceSqlHaStandbyDetectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableInstanceSqlHaStandbyDetectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableInstanceSqlHaStandbyDetectionsRequest` | `actionDisableInstanceSqlHaStandbyDetectionsRequestSchema` | `src/models/action-disable-instance-sql-ha-standby-detections-request.ts` |

### disableIpamOrganizationAdminAccount

- **Signature**: `disableIpamOrganizationAdminAccount(request: Operations.DisableIpamOrganizationAdminAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableIpamOrganizationAdminAccount`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableIpamOrganizationAdminAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableIpamOrganizationAdminAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableIpamOrganizationAdminAccountRequest` | `actionDisableIpamOrganizationAdminAccountRequestSchema` | `src/models/action-disable-ipam-organization-admin-account-request.ts` |

### disableSerialConsoleAccess

- **Signature**: `disableSerialConsoleAccess(request: Operations.DisableSerialConsoleAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableSerialConsoleAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableSerialConsoleAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableSerialConsoleAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableSerialConsoleAccessRequest` | `actionDisableSerialConsoleAccessRequestSchema` | `src/models/action-disable-serial-console-access-request.ts` |

### disableSnapshotBlockPublicAccess

- **Signature**: `disableSnapshotBlockPublicAccess(request: Operations.DisableSnapshotBlockPublicAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableSnapshotBlockPublicAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableSnapshotBlockPublicAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableSnapshotBlockPublicAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableSnapshotBlockPublicAccessRequest` | `actionDisableSnapshotBlockPublicAccessRequestSchema` | `src/models/action-disable-snapshot-block-public-access-request.ts` |

### disableVgwRoutePropagation

- **Signature**: `disableVgwRoutePropagation(request: Operations.DisableVgwRoutePropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableVgwRoutePropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisableVgwRoutePropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableVgwRoutePropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableVgwRoutePropagationRequest` | `actionDisableVgwRoutePropagationRequestSchema` | `src/models/action-disable-vgw-route-propagation-request.ts` |

### disassociateAddress

- **Signature**: `disassociateAddress(request: Operations.DisassociateAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateAddressRequest` | `actionDisassociateAddressRequestSchema` | `src/models/action-disassociate-address-request.ts` |

### disassociateCapacityReservationBillingOwner

- **Signature**: `disassociateCapacityReservationBillingOwner(request: Operations.DisassociateCapacityReservationBillingOwnerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateCapacityReservationBillingOwner`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateCapacityReservationBillingOwnerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateCapacityReservationBillingOwnerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateCapacityReservationBillingOwnerRequest` | `actionDisassociateCapacityReservationBillingOwnerRequestSchema` | `src/models/action-disassociate-capacity-reservation-billing-owner-request.ts` |

### disassociateEnclaveCertificateIamRole

- **Signature**: `disassociateEnclaveCertificateIamRole(request: Operations.DisassociateEnclaveCertificateIamRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateEnclaveCertificateIamRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateEnclaveCertificateIamRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateEnclaveCertificateIamRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateEnclaveCertificateIamRoleRequest` | `actionDisassociateEnclaveCertificateIamRoleRequestSchema` | `src/models/action-disassociate-enclave-certificate-iam-role-request.ts` |

### disassociateIamInstanceProfile

- **Signature**: `disassociateIamInstanceProfile(request: Operations.DisassociateIamInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateIamInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateIamInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateIamInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateIamInstanceProfileRequest` | `actionDisassociateIamInstanceProfileRequestSchema` | `src/models/action-disassociate-iam-instance-profile-request.ts` |

### disassociateNatGatewayAddress

- **Signature**: `disassociateNatGatewayAddress(request: Operations.DisassociateNatGatewayAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateNatGatewayAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateNatGatewayAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateNatGatewayAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateNatGatewayAddressRequest` | `actionDisassociateNatGatewayAddressRequestSchema` | `src/models/action-disassociate-nat-gateway-address-request.ts` |

### disassociateSecurityGroupVpc

- **Signature**: `disassociateSecurityGroupVpc(request: Operations.DisassociateSecurityGroupVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateSecurityGroupVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateSecurityGroupVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateSecurityGroupVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateSecurityGroupVpcRequest` | `actionDisassociateSecurityGroupVpcRequestSchema` | `src/models/action-disassociate-security-group-vpc-request.ts` |

### disassociateSubnetCidrBlock

- **Signature**: `disassociateSubnetCidrBlock(request: Operations.DisassociateSubnetCidrBlockRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateSubnetCidrBlock`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateSubnetCidrBlockRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateSubnetCidrBlockRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateSubnetCidrBlockRequest` | `actionDisassociateSubnetCidrBlockRequestSchema` | `src/models/action-disassociate-subnet-cidr-block-request.ts` |

### disassociateTrunkInterface

- **Signature**: `disassociateTrunkInterface(request: Operations.DisassociateTrunkInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateTrunkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateTrunkInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateTrunkInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateTrunkInterfaceRequest` | `actionDisassociateTrunkInterfaceRequestSchema` | `src/models/action-disassociate-trunk-interface-request.ts` |

### disassociateVpcCidrBlock

- **Signature**: `disassociateVpcCidrBlock(request: Operations.DisassociateVpcCidrBlockRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateVpcCidrBlock`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DisassociateVpcCidrBlockRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateVpcCidrBlockRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateVpcCidrBlockRequest` | `actionDisassociateVpcCidrBlockRequestSchema` | `src/models/action-disassociate-vpc-cidr-block-request.ts` |

### enableApplicationStatusCheckSuppression

- **Signature**: `enableApplicationStatusCheckSuppression(request: Operations.EnableApplicationStatusCheckSuppressionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableApplicationStatusCheckSuppression`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableApplicationStatusCheckSuppressionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableApplicationStatusCheckSuppressionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableApplicationStatusCheckSuppressionRequest` | `actionEnableApplicationStatusCheckSuppressionRequestSchema` | `src/models/action-enable-application-status-check-suppression-request.ts` |

### enableCapacityManager

- **Signature**: `enableCapacityManager(request: Operations.EnableCapacityManagerRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableCapacityManager`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableCapacityManagerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableCapacityManagerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableCapacityManagerRequest` | `actionEnableCapacityManagerRequestSchema` | `src/models/action-enable-capacity-manager-request.ts` |

### enableFastLaunch

- **Signature**: `enableFastLaunch(request: Operations.EnableFastLaunchRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableFastLaunch`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableFastLaunchRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableFastLaunchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableFastLaunchRequest` | `actionEnableFastLaunchRequestSchema` | `src/models/action-enable-fast-launch-request.ts` |

### enableImageBlockPublicAccess

- **Signature**: `enableImageBlockPublicAccess(request: Operations.EnableImageBlockPublicAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableImageBlockPublicAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableImageBlockPublicAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableImageBlockPublicAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableImageBlockPublicAccessRequest` | `actionEnableImageBlockPublicAccessRequestSchema` | `src/models/action-enable-image-block-public-access-request.ts` |

### enableImageDeprecation

- **Signature**: `enableImageDeprecation(request: Operations.EnableImageDeprecationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableImageDeprecation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableImageDeprecationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableImageDeprecationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableImageDeprecationRequest` | `actionEnableImageDeprecationRequestSchema` | `src/models/action-enable-image-deprecation-request.ts` |

### enableImageDeregistrationProtection

- **Signature**: `enableImageDeregistrationProtection(request: Operations.EnableImageDeregistrationProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableImageDeregistrationProtection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableImageDeregistrationProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableImageDeregistrationProtectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableImageDeregistrationProtectionRequest` | `actionEnableImageDeregistrationProtectionRequestSchema` | `src/models/action-enable-image-deregistration-protection-request.ts` |

### enableInstanceSqlHaStandbyDetections

- **Signature**: `enableInstanceSqlHaStandbyDetections(request: Operations.EnableInstanceSqlHaStandbyDetectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableInstanceSqlHaStandbyDetections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableInstanceSqlHaStandbyDetectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableInstanceSqlHaStandbyDetectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableInstanceSqlHaStandbyDetectionsRequest` | `actionEnableInstanceSqlHaStandbyDetectionsRequestSchema` | `src/models/action-enable-instance-sql-ha-standby-detections-request.ts` |

### enableIpamOrganizationAdminAccount

- **Signature**: `enableIpamOrganizationAdminAccount(request: Operations.EnableIpamOrganizationAdminAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableIpamOrganizationAdminAccount`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableIpamOrganizationAdminAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableIpamOrganizationAdminAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableIpamOrganizationAdminAccountRequest` | `actionEnableIpamOrganizationAdminAccountRequestSchema` | `src/models/action-enable-ipam-organization-admin-account-request.ts` |

### enableReachabilityAnalyzerOrganizationSharing

- **Signature**: `enableReachabilityAnalyzerOrganizationSharing(request: Operations.EnableReachabilityAnalyzerOrganizationSharingRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableReachabilityAnalyzerOrganizationSharing`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableReachabilityAnalyzerOrganizationSharingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableReachabilityAnalyzerOrganizationSharingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableReachabilityAnalyzerOrganizationSharingRequest` | `actionEnableReachabilityAnalyzerOrganizationSharingRequestSchema` | `src/models/action-enable-reachability-analyzer-organization-sharing-request.ts` |

### enableSerialConsoleAccess

- **Signature**: `enableSerialConsoleAccess(request: Operations.EnableSerialConsoleAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableSerialConsoleAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableSerialConsoleAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableSerialConsoleAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableSerialConsoleAccessRequest` | `actionEnableSerialConsoleAccessRequestSchema` | `src/models/action-enable-serial-console-access-request.ts` |

### enableSnapshotBlockPublicAccess

- **Signature**: `enableSnapshotBlockPublicAccess(request: Operations.EnableSnapshotBlockPublicAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableSnapshotBlockPublicAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableSnapshotBlockPublicAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableSnapshotBlockPublicAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableSnapshotBlockPublicAccessRequest` | `actionEnableSnapshotBlockPublicAccessRequestSchema` | `src/models/action-enable-snapshot-block-public-access-request.ts` |

### enableVgwRoutePropagation

- **Signature**: `enableVgwRoutePropagation(request: Operations.EnableVgwRoutePropagationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableVgwRoutePropagation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableVgwRoutePropagationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableVgwRoutePropagationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableVgwRoutePropagationRequest` | `actionEnableVgwRoutePropagationRequestSchema` | `src/models/action-enable-vgw-route-propagation-request.ts` |

### enableVolumeIo

- **Signature**: `enableVolumeIo(request: Operations.EnableVolumeIoRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableVolumeIO`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EnableVolumeIoRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableVolumeIoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableVolumeIoRequest` | `actionEnableVolumeIoRequestSchema` | `src/models/action-enable-volume-io-request.ts` |

### exportClientVpnClientCertificateRevocationList

- **Signature**: `exportClientVpnClientCertificateRevocationList(request: Operations.ExportClientVpnClientCertificateRevocationListRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExportClientVpnClientCertificateRevocationList`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ExportClientVpnClientCertificateRevocationListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExportClientVpnClientCertificateRevocationListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExportClientVpnClientCertificateRevocationListRequest` | `actionExportClientVpnClientCertificateRevocationListRequestSchema` | `src/models/action-export-client-vpn-client-certificate-revocation-list-request.ts` |

### exportClientVpnClientConfiguration

- **Signature**: `exportClientVpnClientConfiguration(request: Operations.ExportClientVpnClientConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExportClientVpnClientConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ExportClientVpnClientConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExportClientVpnClientConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExportClientVpnClientConfigurationRequest` | `actionExportClientVpnClientConfigurationRequestSchema` | `src/models/action-export-client-vpn-client-configuration-request.ts` |

### exportVerifiedAccessInstanceClientConfiguration

- **Signature**: `exportVerifiedAccessInstanceClientConfiguration(request: Operations.ExportVerifiedAccessInstanceClientConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExportVerifiedAccessInstanceClientConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ExportVerifiedAccessInstanceClientConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExportVerifiedAccessInstanceClientConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExportVerifiedAccessInstanceClientConfigurationRequest` | `actionExportVerifiedAccessInstanceClientConfigurationRequestSchema` | `src/models/action-export-verified-access-instance-client-configuration-request.ts` |

### getActiveVpnTunnelStatus

- **Signature**: `getActiveVpnTunnelStatus(request: Operations.GetActiveVpnTunnelStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetActiveVpnTunnelStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetActiveVpnTunnelStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetActiveVpnTunnelStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetActiveVpnTunnelStatusRequest` | `actionGetActiveVpnTunnelStatusRequestSchema` | `src/models/action-get-active-vpn-tunnel-status-request.ts` |

### getAssociatedEnclaveCertificateIamRoles

- **Signature**: `getAssociatedEnclaveCertificateIamRoles(request: Operations.GetAssociatedEnclaveCertificateIamRolesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAssociatedEnclaveCertificateIamRoles`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetAssociatedEnclaveCertificateIamRolesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAssociatedEnclaveCertificateIamRolesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAssociatedEnclaveCertificateIamRolesRequest` | `actionGetAssociatedEnclaveCertificateIamRolesRequestSchema` | `src/models/action-get-associated-enclave-certificate-iam-roles-request.ts` |

### getAssociatedIpv6PoolCidrs

- **Signature**: `getAssociatedIpv6PoolCidrs(request: Operations.GetAssociatedIpv6PoolCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAssociatedIpv6PoolCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetAssociatedIpv6PoolCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAssociatedIpv6PoolCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAssociatedIpv6PoolCidrsRequest` | `actionGetAssociatedIpv6PoolCidrsRequestSchema` | `src/models/action-get-associated-ipv6-pool-cidrs-request.ts` |

### getAwsNetworkPerformanceData

- **Signature**: `getAwsNetworkPerformanceData(request: Operations.GetAwsNetworkPerformanceDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAwsNetworkPerformanceData`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetAwsNetworkPerformanceDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAwsNetworkPerformanceDataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAwsNetworkPerformanceDataRequest` | `actionGetAwsNetworkPerformanceDataRequestSchema` | `src/models/action-get-aws-network-performance-data-request.ts` |

### getCapacityManagerAttributes

- **Signature**: `getCapacityManagerAttributes(request: Operations.GetCapacityManagerAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityManagerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityManagerAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityManagerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityManagerAttributesRequest` | `actionGetCapacityManagerAttributesRequestSchema` | `src/models/action-get-capacity-manager-attributes-request.ts` |

### getCapacityManagerMetricData

- **Signature**: `getCapacityManagerMetricData(request: Operations.GetCapacityManagerMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityManagerMetricData`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityManagerMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityManagerMetricDataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityManagerMetricDataRequest` | `actionGetCapacityManagerMetricDataRequestSchema` | `src/models/action-get-capacity-manager-metric-data-request.ts` |

### getCapacityManagerMetricDimensions

- **Signature**: `getCapacityManagerMetricDimensions(request: Operations.GetCapacityManagerMetricDimensionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityManagerMetricDimensions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityManagerMetricDimensionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityManagerMetricDimensionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityManagerMetricDimensionsRequest` | `actionGetCapacityManagerMetricDimensionsRequestSchema` | `src/models/action-get-capacity-manager-metric-dimensions-request.ts` |

### getCapacityManagerMonitoredTagKeys

- **Signature**: `getCapacityManagerMonitoredTagKeys(request: Operations.GetCapacityManagerMonitoredTagKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityManagerMonitoredTagKeys`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityManagerMonitoredTagKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityManagerMonitoredTagKeysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityManagerMonitoredTagKeysRequest` | `actionGetCapacityManagerMonitoredTagKeysRequestSchema` | `src/models/action-get-capacity-manager-monitored-tag-keys-request.ts` |

### getCapacityManagerSupportabilityScores

- **Signature**: `getCapacityManagerSupportabilityScores(request: Operations.GetCapacityManagerSupportabilityScoresRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityManagerSupportabilityScores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityManagerSupportabilityScoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityManagerSupportabilityScoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityManagerSupportabilityScoresRequest` | `actionGetCapacityManagerSupportabilityScoresRequestSchema` | `src/models/action-get-capacity-manager-supportability-scores-request.ts` |

### getCapacityReservationUsage

- **Signature**: `getCapacityReservationUsage(request: Operations.GetCapacityReservationUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCapacityReservationUsage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCapacityReservationUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCapacityReservationUsageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCapacityReservationUsageRequest` | `actionGetCapacityReservationUsageRequestSchema` | `src/models/action-get-capacity-reservation-usage-request.ts` |

### getCoipPoolUsage

- **Signature**: `getCoipPoolUsage(request: Operations.GetCoipPoolUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCoipPoolUsage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCoipPoolUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCoipPoolUsageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCoipPoolUsageRequest` | `actionGetCoipPoolUsageRequestSchema` | `src/models/action-get-coip-pool-usage-request.ts` |

### getConsoleOutput

- **Signature**: `getConsoleOutput(request: Operations.GetConsoleOutputRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetConsoleOutput`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetConsoleOutputRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetConsoleOutputRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetConsoleOutputRequest` | `actionGetConsoleOutputRequestSchema` | `src/models/action-get-console-output-request.ts` |

### getConsoleScreenshot

- **Signature**: `getConsoleScreenshot(request: Operations.GetConsoleScreenshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetConsoleScreenshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetConsoleScreenshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetConsoleScreenshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetConsoleScreenshotRequest` | `actionGetConsoleScreenshotRequestSchema` | `src/models/action-get-console-screenshot-request.ts` |

### getDeclarativePoliciesReportSummary

- **Signature**: `getDeclarativePoliciesReportSummary(request: Operations.GetDeclarativePoliciesReportSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetDeclarativePoliciesReportSummary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetDeclarativePoliciesReportSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetDeclarativePoliciesReportSummaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetDeclarativePoliciesReportSummaryRequest` | `actionGetDeclarativePoliciesReportSummaryRequestSchema` | `src/models/action-get-declarative-policies-report-summary-request.ts` |

### getDefaultCreditSpecification

- **Signature**: `getDefaultCreditSpecification(request: Operations.GetDefaultCreditSpecificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetDefaultCreditSpecification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetDefaultCreditSpecificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetDefaultCreditSpecificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetDefaultCreditSpecificationRequest` | `actionGetDefaultCreditSpecificationRequestSchema` | `src/models/action-get-default-credit-specification-request.ts` |

### getEnabledIpamPolicy

- **Signature**: `getEnabledIpamPolicy(request: Operations.GetEnabledIpamPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetEnabledIpamPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetEnabledIpamPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetEnabledIpamPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetEnabledIpamPolicyRequest` | `actionGetEnabledIpamPolicyRequestSchema` | `src/models/action-get-enabled-ipam-policy-request.ts` |

### getFlowLogsIntegrationTemplate

- **Signature**: `getFlowLogsIntegrationTemplate(request: Operations.GetFlowLogsIntegrationTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetFlowLogsIntegrationTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetFlowLogsIntegrationTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetFlowLogsIntegrationTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetFlowLogsIntegrationTemplateRequest` | `actionGetFlowLogsIntegrationTemplateRequestSchema` | `src/models/action-get-flow-logs-integration-template-request.ts` |

### getGroupsForCapacityReservation

- **Signature**: `getGroupsForCapacityReservation(request: Operations.GetGroupsForCapacityReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetGroupsForCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetGroupsForCapacityReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetGroupsForCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetGroupsForCapacityReservationRequest` | `actionGetGroupsForCapacityReservationRequestSchema` | `src/models/action-get-groups-for-capacity-reservation-request.ts` |

### getHostReservationPurchasePreview

- **Signature**: `getHostReservationPurchasePreview(request: Operations.GetHostReservationPurchasePreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetHostReservationPurchasePreview`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetHostReservationPurchasePreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetHostReservationPurchasePreviewRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetHostReservationPurchasePreviewRequest` | `actionGetHostReservationPurchasePreviewRequestSchema` | `src/models/action-get-host-reservation-purchase-preview-request.ts` |

### getImageAncestry

- **Signature**: `getImageAncestry(request: Operations.GetImageAncestryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetImageAncestry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetImageAncestryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetImageAncestryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetImageAncestryRequest` | `actionGetImageAncestryRequestSchema` | `src/models/action-get-image-ancestry-request.ts` |

### getImageBlockPublicAccessState

- **Signature**: `getImageBlockPublicAccessState(request: Operations.GetImageBlockPublicAccessStateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetImageBlockPublicAccessState`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetImageBlockPublicAccessStateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetImageBlockPublicAccessStateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetImageBlockPublicAccessStateRequest` | `actionGetImageBlockPublicAccessStateRequestSchema` | `src/models/action-get-image-block-public-access-state-request.ts` |

### getImageFindings

- **Signature**: `getImageFindings(request: Operations.GetImageFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetImageFindings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetImageFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetImageFindingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetImageFindingsRequest` | `actionGetImageFindingsRequestSchema` | `src/models/action-get-image-findings-request.ts` |

### getInstanceMetadataDefaults

- **Signature**: `getInstanceMetadataDefaults(request: Operations.GetInstanceMetadataDefaultsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetInstanceMetadataDefaults`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetInstanceMetadataDefaultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetInstanceMetadataDefaultsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetInstanceMetadataDefaultsRequest` | `actionGetInstanceMetadataDefaultsRequestSchema` | `src/models/action-get-instance-metadata-defaults-request.ts` |

### getInstanceTpmEkPub

- **Signature**: `getInstanceTpmEkPub(request: Operations.GetInstanceTpmEkPubRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetInstanceTpmEkPub`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetInstanceTpmEkPubRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetInstanceTpmEkPubRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetInstanceTpmEkPubRequest` | `actionGetInstanceTpmEkPubRequestSchema` | `src/models/action-get-instance-tpm-ek-pub-request.ts` |

### getInstanceTypesFromInstanceRequirements

- **Signature**: `getInstanceTypesFromInstanceRequirements(request: Operations.GetInstanceTypesFromInstanceRequirementsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetInstanceTypesFromInstanceRequirements`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetInstanceTypesFromInstanceRequirementsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetInstanceTypesFromInstanceRequirementsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetInstanceTypesFromInstanceRequirementsRequest` | `actionGetInstanceTypesFromInstanceRequirementsRequestSchema` | `src/models/action-get-instance-types-from-instance-requirements-request.ts` |

### getInstanceUefiData

- **Signature**: `getInstanceUefiData(request: Operations.GetInstanceUefiDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetInstanceUefiData`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetInstanceUefiDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetInstanceUefiDataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetInstanceUefiDataRequest` | `actionGetInstanceUefiDataRequestSchema` | `src/models/action-get-instance-uefi-data-request.ts` |

### getIpamAddressHistory

- **Signature**: `getIpamAddressHistory(request: Operations.GetIpamAddressHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamAddressHistory`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamAddressHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamAddressHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamAddressHistoryRequest` | `actionGetIpamAddressHistoryRequestSchema` | `src/models/action-get-ipam-address-history-request.ts` |

### getIpamDiscoveredAccounts

- **Signature**: `getIpamDiscoveredAccounts(request: Operations.GetIpamDiscoveredAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamDiscoveredAccounts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamDiscoveredAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamDiscoveredAccountsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamDiscoveredAccountsRequest` | `actionGetIpamDiscoveredAccountsRequestSchema` | `src/models/action-get-ipam-discovered-accounts-request.ts` |

### getIpamDiscoveredPublicAddresses

- **Signature**: `getIpamDiscoveredPublicAddresses(request: Operations.GetIpamDiscoveredPublicAddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamDiscoveredPublicAddresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamDiscoveredPublicAddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamDiscoveredPublicAddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamDiscoveredPublicAddressesRequest` | `actionGetIpamDiscoveredPublicAddressesRequestSchema` | `src/models/action-get-ipam-discovered-public-addresses-request.ts` |

### getIpamDiscoveredResourceCidrs

- **Signature**: `getIpamDiscoveredResourceCidrs(request: Operations.GetIpamDiscoveredResourceCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamDiscoveredResourceCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamDiscoveredResourceCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamDiscoveredResourceCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamDiscoveredResourceCidrsRequest` | `actionGetIpamDiscoveredResourceCidrsRequestSchema` | `src/models/action-get-ipam-discovered-resource-cidrs-request.ts` |

### getIpamDiscoveredRoutes

- **Signature**: `getIpamDiscoveredRoutes(request: Operations.GetIpamDiscoveredRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamDiscoveredRoutes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamDiscoveredRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamDiscoveredRoutesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamDiscoveredRoutesRequest` | `actionGetIpamDiscoveredRoutesRequestSchema` | `src/models/action-get-ipam-discovered-routes-request.ts` |

### getIpamInternetRegistryAssociationAsns

- **Signature**: `getIpamInternetRegistryAssociationAsns(request: Operations.GetIpamInternetRegistryAssociationAsnsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamInternetRegistryAssociationAsns`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamInternetRegistryAssociationAsnsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamInternetRegistryAssociationAsnsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamInternetRegistryAssociationAsnsRequest` | `actionGetIpamInternetRegistryAssociationAsnsRequestSchema` | `src/models/action-get-ipam-internet-registry-association-asns-request.ts` |

### getIpamInternetRegistryAssociationCidrs

- **Signature**: `getIpamInternetRegistryAssociationCidrs(request: Operations.GetIpamInternetRegistryAssociationCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamInternetRegistryAssociationCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamInternetRegistryAssociationCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamInternetRegistryAssociationCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamInternetRegistryAssociationCidrsRequest` | `actionGetIpamInternetRegistryAssociationCidrsRequestSchema` | `src/models/action-get-ipam-internet-registry-association-cidrs-request.ts` |

### getIpamPolicyAllocationRules

- **Signature**: `getIpamPolicyAllocationRules(request: Operations.GetIpamPolicyAllocationRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPolicyAllocationRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPolicyAllocationRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPolicyAllocationRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPolicyAllocationRulesRequest` | `actionGetIpamPolicyAllocationRulesRequestSchema` | `src/models/action-get-ipam-policy-allocation-rules-request.ts` |

### getIpamPolicyOrganizationTargets

- **Signature**: `getIpamPolicyOrganizationTargets(request: Operations.GetIpamPolicyOrganizationTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPolicyOrganizationTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPolicyOrganizationTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPolicyOrganizationTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPolicyOrganizationTargetsRequest` | `actionGetIpamPolicyOrganizationTargetsRequestSchema` | `src/models/action-get-ipam-policy-organization-targets-request.ts` |

### getIpamPoolCidrs

- **Signature**: `getIpamPoolCidrs(request: Operations.GetIpamPoolCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPoolCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPoolCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPoolCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPoolCidrsRequest` | `actionGetIpamPoolCidrsRequestSchema` | `src/models/action-get-ipam-pool-cidrs-request.ts` |

### getIpamPrefixListResolverRules

- **Signature**: `getIpamPrefixListResolverRules(request: Operations.GetIpamPrefixListResolverRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPrefixListResolverRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPrefixListResolverRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPrefixListResolverRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPrefixListResolverRulesRequest` | `actionGetIpamPrefixListResolverRulesRequestSchema` | `src/models/action-get-ipam-prefix-list-resolver-rules-request.ts` |

### getIpamPrefixListResolverVersionEntries

- **Signature**: `getIpamPrefixListResolverVersionEntries(request: Operations.GetIpamPrefixListResolverVersionEntriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPrefixListResolverVersionEntries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPrefixListResolverVersionEntriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPrefixListResolverVersionEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPrefixListResolverVersionEntriesRequest` | `actionGetIpamPrefixListResolverVersionEntriesRequestSchema` | `src/models/action-get-ipam-prefix-list-resolver-version-entries-request.ts` |

### getIpamPrefixListResolverVersions

- **Signature**: `getIpamPrefixListResolverVersions(request: Operations.GetIpamPrefixListResolverVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamPrefixListResolverVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamPrefixListResolverVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamPrefixListResolverVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamPrefixListResolverVersionsRequest` | `actionGetIpamPrefixListResolverVersionsRequestSchema` | `src/models/action-get-ipam-prefix-list-resolver-versions-request.ts` |

### getIpamResourceCidrs

- **Signature**: `getIpamResourceCidrs(request: Operations.GetIpamResourceCidrsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamResourceCidrs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamResourceCidrsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamResourceCidrsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamResourceCidrsRequest` | `actionGetIpamResourceCidrsRequestSchema` | `src/models/action-get-ipam-resource-cidrs-request.ts` |

### getIpamRouteOriginAuthorizations

- **Signature**: `getIpamRouteOriginAuthorizations(request: Operations.GetIpamRouteOriginAuthorizationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamRouteOriginAuthorizations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamRouteOriginAuthorizationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamRouteOriginAuthorizationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamRouteOriginAuthorizationsRequest` | `actionGetIpamRouteOriginAuthorizationsRequestSchema` | `src/models/action-get-ipam-route-origin-authorizations-request.ts` |

### getIpamRouteProtectionFindings

- **Signature**: `getIpamRouteProtectionFindings(request: Operations.GetIpamRouteProtectionFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamRouteProtectionFindings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamRouteProtectionFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamRouteProtectionFindingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamRouteProtectionFindingsRequest` | `actionGetIpamRouteProtectionFindingsRequestSchema` | `src/models/action-get-ipam-route-protection-findings-request.ts` |

### getIpamRoutingPolicyRegistrationDeltas

- **Signature**: `getIpamRoutingPolicyRegistrationDeltas(request: Operations.GetIpamRoutingPolicyRegistrationDeltasRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetIpamRoutingPolicyRegistrationDeltas`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetIpamRoutingPolicyRegistrationDeltasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetIpamRoutingPolicyRegistrationDeltasRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetIpamRoutingPolicyRegistrationDeltasRequest` | `actionGetIpamRoutingPolicyRegistrationDeltasRequestSchema` | `src/models/action-get-ipam-routing-policy-registration-deltas-request.ts` |

### getLaunchTemplateData

- **Signature**: `getLaunchTemplateData(request: Operations.GetLaunchTemplateDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetLaunchTemplateData`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetLaunchTemplateDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetLaunchTemplateDataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetLaunchTemplateDataRequest` | `actionGetLaunchTemplateDataRequestSchema` | `src/models/action-get-launch-template-data-request.ts` |

### getManagedPrefixListAssociations

- **Signature**: `getManagedPrefixListAssociations(request: Operations.GetManagedPrefixListAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetManagedPrefixListAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetManagedPrefixListAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetManagedPrefixListAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetManagedPrefixListAssociationsRequest` | `actionGetManagedPrefixListAssociationsRequestSchema` | `src/models/action-get-managed-prefix-list-associations-request.ts` |

### getManagedPrefixListEntries

- **Signature**: `getManagedPrefixListEntries(request: Operations.GetManagedPrefixListEntriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetManagedPrefixListEntries`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetManagedPrefixListEntriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetManagedPrefixListEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetManagedPrefixListEntriesRequest` | `actionGetManagedPrefixListEntriesRequestSchema` | `src/models/action-get-managed-prefix-list-entries-request.ts` |

### getManagedResourceVisibility

- **Signature**: `getManagedResourceVisibility(request: Operations.GetManagedResourceVisibilityRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetManagedResourceVisibility`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetManagedResourceVisibilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetManagedResourceVisibilityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetManagedResourceVisibilityRequest` | `actionGetManagedResourceVisibilityRequestSchema` | `src/models/action-get-managed-resource-visibility-request.ts` |

### getNetworkInsightsAccessScopeAnalysisFindings

- **Signature**: `getNetworkInsightsAccessScopeAnalysisFindings(request: Operations.GetNetworkInsightsAccessScopeAnalysisFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetNetworkInsightsAccessScopeAnalysisFindings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetNetworkInsightsAccessScopeAnalysisFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetNetworkInsightsAccessScopeAnalysisFindingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetNetworkInsightsAccessScopeAnalysisFindingsRequest` | `actionGetNetworkInsightsAccessScopeAnalysisFindingsRequestSchema` | `src/models/action-get-network-insights-access-scope-analysis-findings-request.ts` |

### getNetworkInsightsAccessScopeContent

- **Signature**: `getNetworkInsightsAccessScopeContent(request: Operations.GetNetworkInsightsAccessScopeContentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetNetworkInsightsAccessScopeContent`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetNetworkInsightsAccessScopeContentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetNetworkInsightsAccessScopeContentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetNetworkInsightsAccessScopeContentRequest` | `actionGetNetworkInsightsAccessScopeContentRequestSchema` | `src/models/action-get-network-insights-access-scope-content-request.ts` |

### getPasswordData

- **Signature**: `getPasswordData(request: Operations.GetPasswordDataRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetPasswordData`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetPasswordDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetPasswordDataRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetPasswordDataRequest` | `actionGetPasswordDataRequestSchema` | `src/models/action-get-password-data-request.ts` |

### getReservedInstancesExchangeQuote

- **Signature**: `getReservedInstancesExchangeQuote(request: Operations.GetReservedInstancesExchangeQuoteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetReservedInstancesExchangeQuote`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetReservedInstancesExchangeQuoteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetReservedInstancesExchangeQuoteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetReservedInstancesExchangeQuoteRequest` | `actionGetReservedInstancesExchangeQuoteRequestSchema` | `src/models/action-get-reserved-instances-exchange-quote-request.ts` |

### getRouteServerAssociations

- **Signature**: `getRouteServerAssociations(request: Operations.GetRouteServerAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetRouteServerAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetRouteServerAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRouteServerAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRouteServerAssociationsRequest` | `actionGetRouteServerAssociationsRequestSchema` | `src/models/action-get-route-server-associations-request.ts` |

### getRouteServerRoutingDatabase

- **Signature**: `getRouteServerRoutingDatabase(request: Operations.GetRouteServerRoutingDatabaseRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetRouteServerRoutingDatabase`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetRouteServerRoutingDatabaseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRouteServerRoutingDatabaseRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRouteServerRoutingDatabaseRequest` | `actionGetRouteServerRoutingDatabaseRequestSchema` | `src/models/action-get-route-server-routing-database-request.ts` |

### getSerialConsoleAccessStatus

- **Signature**: `getSerialConsoleAccessStatus(request: Operations.GetSerialConsoleAccessStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetSerialConsoleAccessStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetSerialConsoleAccessStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSerialConsoleAccessStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSerialConsoleAccessStatusRequest` | `actionGetSerialConsoleAccessStatusRequestSchema` | `src/models/action-get-serial-console-access-status-request.ts` |

### getSnapshotBlockPublicAccessState

- **Signature**: `getSnapshotBlockPublicAccessState(request: Operations.GetSnapshotBlockPublicAccessStateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetSnapshotBlockPublicAccessState`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetSnapshotBlockPublicAccessStateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSnapshotBlockPublicAccessStateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSnapshotBlockPublicAccessStateRequest` | `actionGetSnapshotBlockPublicAccessStateRequestSchema` | `src/models/action-get-snapshot-block-public-access-state-request.ts` |

### getSpotPlacementScores

- **Signature**: `getSpotPlacementScores(request: Operations.GetSpotPlacementScoresRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetSpotPlacementScores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetSpotPlacementScoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSpotPlacementScoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSpotPlacementScoresRequest` | `actionGetSpotPlacementScoresRequestSchema` | `src/models/action-get-spot-placement-scores-request.ts` |

### getTransitGatewayAttachmentNatConfiguration

- **Signature**: `getTransitGatewayAttachmentNatConfiguration(request: Operations.GetTransitGatewayAttachmentNatConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayAttachmentNatConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetTransitGatewayAttachmentNatConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayAttachmentNatConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayAttachmentNatConfigurationRequest` | `actionGetTransitGatewayAttachmentNatConfigurationRequestSchema` | `src/models/action-get-transit-gateway-attachment-nat-configuration-request.ts` |

### getTransitGatewayAttachmentPropagations

- **Signature**: `getTransitGatewayAttachmentPropagations(request: Operations.GetTransitGatewayAttachmentPropagationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayAttachmentPropagations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetTransitGatewayAttachmentPropagationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayAttachmentPropagationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayAttachmentPropagationsRequest` | `actionGetTransitGatewayAttachmentPropagationsRequestSchema` | `src/models/action-get-transit-gateway-attachment-propagations-request.ts` |

### getTransitGatewayPolicyTableAssociations

- **Signature**: `getTransitGatewayPolicyTableAssociations(request: Operations.GetTransitGatewayPolicyTableAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayPolicyTableAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetTransitGatewayPolicyTableAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayPolicyTableAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayPolicyTableAssociationsRequest` | `actionGetTransitGatewayPolicyTableAssociationsRequestSchema` | `src/models/action-get-transit-gateway-policy-table-associations-request.ts` |

### getTransitGatewayRouteTableAssociations

- **Signature**: `getTransitGatewayRouteTableAssociations(request: Operations.GetTransitGatewayRouteTableAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetTransitGatewayRouteTableAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetTransitGatewayRouteTableAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTransitGatewayRouteTableAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTransitGatewayRouteTableAssociationsRequest` | `actionGetTransitGatewayRouteTableAssociationsRequestSchema` | `src/models/action-get-transit-gateway-route-table-associations-request.ts` |

### getVerifiedAccessEndpointPolicy

- **Signature**: `getVerifiedAccessEndpointPolicy(request: Operations.GetVerifiedAccessEndpointPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVerifiedAccessEndpointPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVerifiedAccessEndpointPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVerifiedAccessEndpointPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVerifiedAccessEndpointPolicyRequest` | `actionGetVerifiedAccessEndpointPolicyRequestSchema` | `src/models/action-get-verified-access-endpoint-policy-request.ts` |

### getVerifiedAccessEndpointTargets

- **Signature**: `getVerifiedAccessEndpointTargets(request: Operations.GetVerifiedAccessEndpointTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVerifiedAccessEndpointTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVerifiedAccessEndpointTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVerifiedAccessEndpointTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVerifiedAccessEndpointTargetsRequest` | `actionGetVerifiedAccessEndpointTargetsRequestSchema` | `src/models/action-get-verified-access-endpoint-targets-request.ts` |

### getVerifiedAccessGroupPolicy

- **Signature**: `getVerifiedAccessGroupPolicy(request: Operations.GetVerifiedAccessGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVerifiedAccessGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVerifiedAccessGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVerifiedAccessGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVerifiedAccessGroupPolicyRequest` | `actionGetVerifiedAccessGroupPolicyRequestSchema` | `src/models/action-get-verified-access-group-policy-request.ts` |

### getVpcResourcesBlockingEncryptionEnforcement

- **Signature**: `getVpcResourcesBlockingEncryptionEnforcement(request: Operations.GetVpcResourcesBlockingEncryptionEnforcementRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVpcResourcesBlockingEncryptionEnforcement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVpcResourcesBlockingEncryptionEnforcementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVpcResourcesBlockingEncryptionEnforcementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVpcResourcesBlockingEncryptionEnforcementRequest` | `actionGetVpcResourcesBlockingEncryptionEnforcementRequestSchema` | `src/models/action-get-vpc-resources-blocking-encryption-enforcement-request.ts` |

### getVpnConnectionDeviceSampleConfiguration

- **Signature**: `getVpnConnectionDeviceSampleConfiguration(request: Operations.GetVpnConnectionDeviceSampleConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVpnConnectionDeviceSampleConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVpnConnectionDeviceSampleConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVpnConnectionDeviceSampleConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVpnConnectionDeviceSampleConfigurationRequest` | `actionGetVpnConnectionDeviceSampleConfigurationRequestSchema` | `src/models/action-get-vpn-connection-device-sample-configuration-request.ts` |

### getVpnConnectionDeviceTypes

- **Signature**: `getVpnConnectionDeviceTypes(request: Operations.GetVpnConnectionDeviceTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVpnConnectionDeviceTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVpnConnectionDeviceTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVpnConnectionDeviceTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVpnConnectionDeviceTypesRequest` | `actionGetVpnConnectionDeviceTypesRequestSchema` | `src/models/action-get-vpn-connection-device-types-request.ts` |

### getVpnTunnelReplacementStatus

- **Signature**: `getVpnTunnelReplacementStatus(request: Operations.GetVpnTunnelReplacementStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetVpnTunnelReplacementStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetVpnTunnelReplacementStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetVpnTunnelReplacementStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetVpnTunnelReplacementStatusRequest` | `actionGetVpnTunnelReplacementStatusRequestSchema` | `src/models/action-get-vpn-tunnel-replacement-status-request.ts` |

### importClientVpnClientCertificateRevocationList

- **Signature**: `importClientVpnClientCertificateRevocationList(request: Operations.ImportClientVpnClientCertificateRevocationListRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportClientVpnClientCertificateRevocationList`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ImportClientVpnClientCertificateRevocationListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportClientVpnClientCertificateRevocationListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportClientVpnClientCertificateRevocationListRequest` | `actionImportClientVpnClientCertificateRevocationListRequestSchema` | `src/models/action-import-client-vpn-client-certificate-revocation-list-request.ts` |

### lockSnapshot

- **Signature**: `lockSnapshot(request: Operations.LockSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=LockSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.LockSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionLockSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionLockSnapshotRequest` | `actionLockSnapshotRequestSchema` | `src/models/action-lock-snapshot-request.ts` |

### modifyAccountVpcEncryptionControl

- **Signature**: `modifyAccountVpcEncryptionControl(request: Operations.ModifyAccountVpcEncryptionControlRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyAccountVpcEncryptionControl`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyAccountVpcEncryptionControlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyAccountVpcEncryptionControlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyAccountVpcEncryptionControlRequest` | `actionModifyAccountVpcEncryptionControlRequestSchema` | `src/models/action-modify-account-vpc-encryption-control-request.ts` |

### modifyAddressAttribute

- **Signature**: `modifyAddressAttribute(request: Operations.ModifyAddressAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyAddressAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyAddressAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyAddressAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyAddressAttributeRequest` | `actionModifyAddressAttributeRequestSchema` | `src/models/action-modify-address-attribute-request.ts` |

### modifyAvailabilityZoneGroup

- **Signature**: `modifyAvailabilityZoneGroup(request: Operations.ModifyAvailabilityZoneGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyAvailabilityZoneGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyAvailabilityZoneGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyAvailabilityZoneGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyAvailabilityZoneGroupRequest` | `actionModifyAvailabilityZoneGroupRequestSchema` | `src/models/action-modify-availability-zone-group-request.ts` |

### modifyDefaultCreditSpecification

- **Signature**: `modifyDefaultCreditSpecification(request: Operations.ModifyDefaultCreditSpecificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyDefaultCreditSpecification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyDefaultCreditSpecificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDefaultCreditSpecificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDefaultCreditSpecificationRequest` | `actionModifyDefaultCreditSpecificationRequestSchema` | `src/models/action-modify-default-credit-specification-request.ts` |

### modifyHosts

- **Signature**: `modifyHosts(request: Operations.ModifyHostsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyHosts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyHostsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyHostsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyHostsRequest` | `actionModifyHostsRequestSchema` | `src/models/action-modify-hosts-request.ts` |

### modifyIdFormat

- **Signature**: `modifyIdFormat(request: Operations.ModifyIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIdFormatRequest` | `actionModifyIdFormatRequestSchema` | `src/models/action-modify-id-format-request.ts` |

### modifyIdentityIdFormat

- **Signature**: `modifyIdentityIdFormat(request: Operations.ModifyIdentityIdFormatRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIdentityIdFormat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyIdentityIdFormatRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIdentityIdFormatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIdentityIdFormatRequest` | `actionModifyIdentityIdFormatRequestSchema` | `src/models/action-modify-identity-id-format-request.ts` |

### modifyInstanceCapacityReservationAttributes

- **Signature**: `modifyInstanceCapacityReservationAttributes(request: Operations.ModifyInstanceCapacityReservationAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceCapacityReservationAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceCapacityReservationAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceCapacityReservationAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceCapacityReservationAttributesRequest` | `actionModifyInstanceCapacityReservationAttributesRequestSchema` | `src/models/action-modify-instance-capacity-reservation-attributes-request.ts` |

### modifyInstanceCpuOptions

- **Signature**: `modifyInstanceCpuOptions(request: Operations.ModifyInstanceCpuOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceCpuOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceCpuOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceCpuOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceCpuOptionsRequest` | `actionModifyInstanceCpuOptionsRequestSchema` | `src/models/action-modify-instance-cpu-options-request.ts` |

### modifyInstanceCreditSpecification

- **Signature**: `modifyInstanceCreditSpecification(request: Operations.ModifyInstanceCreditSpecificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceCreditSpecification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceCreditSpecificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceCreditSpecificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceCreditSpecificationRequest` | `actionModifyInstanceCreditSpecificationRequestSchema` | `src/models/action-modify-instance-credit-specification-request.ts` |

### modifyInstanceEventStartTime

- **Signature**: `modifyInstanceEventStartTime(request: Operations.ModifyInstanceEventStartTimeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceEventStartTime`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceEventStartTimeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceEventStartTimeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceEventStartTimeRequest` | `actionModifyInstanceEventStartTimeRequestSchema` | `src/models/action-modify-instance-event-start-time-request.ts` |

### modifyInstanceMaintenanceOptions

- **Signature**: `modifyInstanceMaintenanceOptions(request: Operations.ModifyInstanceMaintenanceOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceMaintenanceOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceMaintenanceOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceMaintenanceOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceMaintenanceOptionsRequest` | `actionModifyInstanceMaintenanceOptionsRequestSchema` | `src/models/action-modify-instance-maintenance-options-request.ts` |

### modifyInstanceMetadataDefaults

- **Signature**: `modifyInstanceMetadataDefaults(request: Operations.ModifyInstanceMetadataDefaultsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceMetadataDefaults`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceMetadataDefaultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceMetadataDefaultsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceMetadataDefaultsRequest` | `actionModifyInstanceMetadataDefaultsRequestSchema` | `src/models/action-modify-instance-metadata-defaults-request.ts` |

### modifyInstanceMetadataOptions

- **Signature**: `modifyInstanceMetadataOptions(request: Operations.ModifyInstanceMetadataOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceMetadataOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceMetadataOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceMetadataOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceMetadataOptionsRequest` | `actionModifyInstanceMetadataOptionsRequestSchema` | `src/models/action-modify-instance-metadata-options-request.ts` |

### modifyInstanceNetworkPerformanceOptions

- **Signature**: `modifyInstanceNetworkPerformanceOptions(request: Operations.ModifyInstanceNetworkPerformanceOptionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceNetworkPerformanceOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstanceNetworkPerformanceOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceNetworkPerformanceOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceNetworkPerformanceOptionsRequest` | `actionModifyInstanceNetworkPerformanceOptionsRequestSchema` | `src/models/action-modify-instance-network-performance-options-request.ts` |

### modifyInstancePlacement

- **Signature**: `modifyInstancePlacement(request: Operations.ModifyInstancePlacementRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstancePlacement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyInstancePlacementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstancePlacementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstancePlacementRequest` | `actionModifyInstancePlacementRequestSchema` | `src/models/action-modify-instance-placement-request.ts` |

### modifyIpamPolicyAllocationRules

- **Signature**: `modifyIpamPolicyAllocationRules(request: Operations.ModifyIpamPolicyAllocationRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamPolicyAllocationRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyIpamPolicyAllocationRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamPolicyAllocationRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamPolicyAllocationRulesRequest` | `actionModifyIpamPolicyAllocationRulesRequestSchema` | `src/models/action-modify-ipam-policy-allocation-rules-request.ts` |

### modifyIpamResourceCidr

- **Signature**: `modifyIpamResourceCidr(request: Operations.ModifyIpamResourceCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyIpamResourceCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyIpamResourceCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpamResourceCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpamResourceCidrRequest` | `actionModifyIpamResourceCidrRequestSchema` | `src/models/action-modify-ipam-resource-cidr-request.ts` |

### modifyManagedResourceVisibility

- **Signature**: `modifyManagedResourceVisibility(request: Operations.ModifyManagedResourceVisibilityRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyManagedResourceVisibility`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyManagedResourceVisibilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyManagedResourceVisibilityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyManagedResourceVisibilityRequest` | `actionModifyManagedResourceVisibilityRequestSchema` | `src/models/action-modify-managed-resource-visibility-request.ts` |

### modifyPrivateDnsNameOptions

- **Signature**: `modifyPrivateDnsNameOptions(request: Operations.ModifyPrivateDnsNameOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyPrivateDnsNameOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyPrivateDnsNameOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyPrivateDnsNameOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyPrivateDnsNameOptionsRequest` | `actionModifyPrivateDnsNameOptionsRequestSchema` | `src/models/action-modify-private-dns-name-options-request.ts` |

### modifyPublicIpDnsNameOptions

- **Signature**: `modifyPublicIpDnsNameOptions(request: Operations.ModifyPublicIpDnsNameOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyPublicIpDnsNameOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyPublicIpDnsNameOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyPublicIpDnsNameOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyPublicIpDnsNameOptionsRequest` | `actionModifyPublicIpDnsNameOptionsRequestSchema` | `src/models/action-modify-public-ip-dns-name-options-request.ts` |

### modifyReservedInstances

- **Signature**: `modifyReservedInstances(request: Operations.ModifyReservedInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyReservedInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyReservedInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyReservedInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyReservedInstancesRequest` | `actionModifyReservedInstancesRequestSchema` | `src/models/action-modify-reserved-instances-request.ts` |

### modifySecurityGroupRules

- **Signature**: `modifySecurityGroupRules(request: Operations.ModifySecurityGroupRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifySecurityGroupRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifySecurityGroupRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifySecurityGroupRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifySecurityGroupRulesRequest` | `actionModifySecurityGroupRulesRequestSchema` | `src/models/action-modify-security-group-rules-request.ts` |

### modifySnapshotTier

- **Signature**: `modifySnapshotTier(request: Operations.ModifySnapshotTierRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifySnapshotTier`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifySnapshotTierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifySnapshotTierRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifySnapshotTierRequest` | `actionModifySnapshotTierRequestSchema` | `src/models/action-modify-snapshot-tier-request.ts` |

### modifySubnetAttribute

- **Signature**: `modifySubnetAttribute(request: Operations.ModifySubnetAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifySubnetAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifySubnetAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifySubnetAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifySubnetAttributeRequest` | `actionModifySubnetAttributeRequestSchema` | `src/models/action-modify-subnet-attribute-request.ts` |

### modifyTrafficMirrorFilterNetworkServices

- **Signature**: `modifyTrafficMirrorFilterNetworkServices(request: Operations.ModifyTrafficMirrorFilterNetworkServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTrafficMirrorFilterNetworkServices`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyTrafficMirrorFilterNetworkServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTrafficMirrorFilterNetworkServicesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTrafficMirrorFilterNetworkServicesRequest` | `actionModifyTrafficMirrorFilterNetworkServicesRequestSchema` | `src/models/action-modify-traffic-mirror-filter-network-services-request.ts` |

### modifyTransitGatewayAttachmentNatConfiguration

- **Signature**: `modifyTransitGatewayAttachmentNatConfiguration(request: Operations.ModifyTransitGatewayAttachmentNatConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTransitGatewayAttachmentNatConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyTransitGatewayAttachmentNatConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTransitGatewayAttachmentNatConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTransitGatewayAttachmentNatConfigurationRequest` | `actionModifyTransitGatewayAttachmentNatConfigurationRequestSchema` | `src/models/action-modify-transit-gateway-attachment-nat-configuration-request.ts` |

### modifyVerifiedAccessEndpointPolicy

- **Signature**: `modifyVerifiedAccessEndpointPolicy(request: Operations.ModifyVerifiedAccessEndpointPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessEndpointPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVerifiedAccessEndpointPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessEndpointPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessEndpointPolicyRequest` | `actionModifyVerifiedAccessEndpointPolicyRequestSchema` | `src/models/action-modify-verified-access-endpoint-policy-request.ts` |

### modifyVerifiedAccessGroupPolicy

- **Signature**: `modifyVerifiedAccessGroupPolicy(request: Operations.ModifyVerifiedAccessGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVerifiedAccessGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessGroupPolicyRequest` | `actionModifyVerifiedAccessGroupPolicyRequestSchema` | `src/models/action-modify-verified-access-group-policy-request.ts` |

### modifyVerifiedAccessInstanceLoggingConfiguration

- **Signature**: `modifyVerifiedAccessInstanceLoggingConfiguration(request: Operations.ModifyVerifiedAccessInstanceLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVerifiedAccessInstanceLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVerifiedAccessInstanceLoggingConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest` | `actionModifyVerifiedAccessInstanceLoggingConfigurationRequestSchema` | `src/models/action-modify-verified-access-instance-logging-configuration-request.ts` |

### modifyVolumeAttribute

- **Signature**: `modifyVolumeAttribute(request: Operations.ModifyVolumeAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVolumeAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVolumeAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVolumeAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVolumeAttributeRequest` | `actionModifyVolumeAttributeRequestSchema` | `src/models/action-modify-volume-attribute-request.ts` |

### modifyVpcAttribute

- **Signature**: `modifyVpcAttribute(request: Operations.ModifyVpcAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcAttributeRequest` | `actionModifyVpcAttributeRequestSchema` | `src/models/action-modify-vpc-attribute-request.ts` |

### modifyVpcBlockPublicAccessOptions

- **Signature**: `modifyVpcBlockPublicAccessOptions(request: Operations.ModifyVpcBlockPublicAccessOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcBlockPublicAccessOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcBlockPublicAccessOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcBlockPublicAccessOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcBlockPublicAccessOptionsRequest` | `actionModifyVpcBlockPublicAccessOptionsRequestSchema` | `src/models/action-modify-vpc-block-public-access-options-request.ts` |

### modifyVpcEndpointPayerResponsibility

- **Signature**: `modifyVpcEndpointPayerResponsibility(request: Operations.ModifyVpcEndpointPayerResponsibilityRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpointPayerResponsibility`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcEndpointPayerResponsibilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointPayerResponsibilityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointPayerResponsibilityRequest` | `actionModifyVpcEndpointPayerResponsibilityRequestSchema` | `src/models/action-modify-vpc-endpoint-payer-responsibility-request.ts` |

### modifyVpcEndpointServicePayerResponsibility

- **Signature**: `modifyVpcEndpointServicePayerResponsibility(request: Operations.ModifyVpcEndpointServicePayerResponsibilityRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpointServicePayerResponsibility`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcEndpointServicePayerResponsibilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointServicePayerResponsibilityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointServicePayerResponsibilityRequest` | `actionModifyVpcEndpointServicePayerResponsibilityRequestSchema` | `src/models/action-modify-vpc-endpoint-service-payer-responsibility-request.ts` |

### modifyVpcEndpointServicePermissions

- **Signature**: `modifyVpcEndpointServicePermissions(request: Operations.ModifyVpcEndpointServicePermissionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpointServicePermissions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcEndpointServicePermissionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointServicePermissionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointServicePermissionsRequest` | `actionModifyVpcEndpointServicePermissionsRequestSchema` | `src/models/action-modify-vpc-endpoint-service-permissions-request.ts` |

### modifyVpcPeeringConnectionOptions

- **Signature**: `modifyVpcPeeringConnectionOptions(request: Operations.ModifyVpcPeeringConnectionOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcPeeringConnectionOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcPeeringConnectionOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcPeeringConnectionOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcPeeringConnectionOptionsRequest` | `actionModifyVpcPeeringConnectionOptionsRequestSchema` | `src/models/action-modify-vpc-peering-connection-options-request.ts` |

### modifyVpcTenancy

- **Signature**: `modifyVpcTenancy(request: Operations.ModifyVpcTenancyRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcTenancy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpcTenancyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcTenancyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcTenancyRequest` | `actionModifyVpcTenancyRequestSchema` | `src/models/action-modify-vpc-tenancy-request.ts` |

### modifyVpnConnectionOptions

- **Signature**: `modifyVpnConnectionOptions(request: Operations.ModifyVpnConnectionOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpnConnectionOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpnConnectionOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpnConnectionOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpnConnectionOptionsRequest` | `actionModifyVpnConnectionOptionsRequestSchema` | `src/models/action-modify-vpn-connection-options-request.ts` |

### modifyVpnTunnelCertificate

- **Signature**: `modifyVpnTunnelCertificate(request: Operations.ModifyVpnTunnelCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpnTunnelCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpnTunnelCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpnTunnelCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpnTunnelCertificateRequest` | `actionModifyVpnTunnelCertificateRequestSchema` | `src/models/action-modify-vpn-tunnel-certificate-request.ts` |

### modifyVpnTunnelOptions

- **Signature**: `modifyVpnTunnelOptions(request: Operations.ModifyVpnTunnelOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpnTunnelOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ModifyVpnTunnelOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpnTunnelOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpnTunnelOptionsRequest` | `actionModifyVpnTunnelOptionsRequestSchema` | `src/models/action-modify-vpn-tunnel-options-request.ts` |

### monitorInstances

- **Signature**: `monitorInstances(request: Operations.MonitorInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=MonitorInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.MonitorInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionMonitorInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionMonitorInstancesRequest` | `actionMonitorInstancesRequestSchema` | `src/models/action-monitor-instances-request.ts` |

### moveAddressToVpc

- **Signature**: `moveAddressToVpc(request: Operations.MoveAddressToVpcRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=MoveAddressToVpc`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.MoveAddressToVpcRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionMoveAddressToVpcRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionMoveAddressToVpcRequest` | `actionMoveAddressToVpcRequestSchema` | `src/models/action-move-address-to-vpc-request.ts` |

### moveByoipCidrToIpam

- **Signature**: `moveByoipCidrToIpam(request: Operations.MoveByoipCidrToIpamRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=MoveByoipCidrToIpam`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.MoveByoipCidrToIpamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionMoveByoipCidrToIpamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionMoveByoipCidrToIpamRequest` | `actionMoveByoipCidrToIpamRequestSchema` | `src/models/action-move-byoip-cidr-to-ipam-request.ts` |

### moveCapacityReservationInstances

- **Signature**: `moveCapacityReservationInstances(request: Operations.MoveCapacityReservationInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=MoveCapacityReservationInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.MoveCapacityReservationInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionMoveCapacityReservationInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionMoveCapacityReservationInstancesRequest` | `actionMoveCapacityReservationInstancesRequestSchema` | `src/models/action-move-capacity-reservation-instances-request.ts` |

### provisionByoipCidr

- **Signature**: `provisionByoipCidr(request: Operations.ProvisionByoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ProvisionByoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ProvisionByoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionProvisionByoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionProvisionByoipCidrRequest` | `actionProvisionByoipCidrRequestSchema` | `src/models/action-provision-byoip-cidr-request.ts` |

### provisionIpamByoasn

- **Signature**: `provisionIpamByoasn(request: Operations.ProvisionIpamByoasnRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ProvisionIpamByoasn`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ProvisionIpamByoasnRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionProvisionIpamByoasnRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionProvisionIpamByoasnRequest` | `actionProvisionIpamByoasnRequestSchema` | `src/models/action-provision-ipam-byoasn-request.ts` |

### provisionIpamPoolCidr

- **Signature**: `provisionIpamPoolCidr(request: Operations.ProvisionIpamPoolCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ProvisionIpamPoolCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ProvisionIpamPoolCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionProvisionIpamPoolCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionProvisionIpamPoolCidrRequest` | `actionProvisionIpamPoolCidrRequestSchema` | `src/models/action-provision-ipam-pool-cidr-request.ts` |

### provisionPublicIpv4PoolCidr

- **Signature**: `provisionPublicIpv4PoolCidr(request: Operations.ProvisionPublicIpv4PoolCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ProvisionPublicIpv4PoolCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ProvisionPublicIpv4PoolCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionProvisionPublicIpv4PoolCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionProvisionPublicIpv4PoolCidrRequest` | `actionProvisionPublicIpv4PoolCidrRequestSchema` | `src/models/action-provision-public-ipv4-pool-cidr-request.ts` |

### purchaseCapacityBlock

- **Signature**: `purchaseCapacityBlock(request: Operations.PurchaseCapacityBlockRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PurchaseCapacityBlock`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PurchaseCapacityBlockRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPurchaseCapacityBlockRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPurchaseCapacityBlockRequest` | `actionPurchaseCapacityBlockRequestSchema` | `src/models/action-purchase-capacity-block-request.ts` |

### purchaseCapacityBlockExtension

- **Signature**: `purchaseCapacityBlockExtension(request: Operations.PurchaseCapacityBlockExtensionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PurchaseCapacityBlockExtension`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PurchaseCapacityBlockExtensionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPurchaseCapacityBlockExtensionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPurchaseCapacityBlockExtensionRequest` | `actionPurchaseCapacityBlockExtensionRequestSchema` | `src/models/action-purchase-capacity-block-extension-request.ts` |

### purchaseHostReservation

- **Signature**: `purchaseHostReservation(request: Operations.PurchaseHostReservationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PurchaseHostReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PurchaseHostReservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPurchaseHostReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPurchaseHostReservationRequest` | `actionPurchaseHostReservationRequestSchema` | `src/models/action-purchase-host-reservation-request.ts` |

### purchaseReservedInstancesOffering

- **Signature**: `purchaseReservedInstancesOffering(request: Operations.PurchaseReservedInstancesOfferingRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PurchaseReservedInstancesOffering`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PurchaseReservedInstancesOfferingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPurchaseReservedInstancesOfferingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPurchaseReservedInstancesOfferingRequest` | `actionPurchaseReservedInstancesOfferingRequestSchema` | `src/models/action-purchase-reserved-instances-offering-request.ts` |

### purchaseScheduledInstances

- **Signature**: `purchaseScheduledInstances(request: Operations.PurchaseScheduledInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PurchaseScheduledInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PurchaseScheduledInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPurchaseScheduledInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPurchaseScheduledInstancesRequest` | `actionPurchaseScheduledInstancesRequestSchema` | `src/models/action-purchase-scheduled-instances-request.ts` |

### rebootInstances2

- **Signature**: `rebootInstances2(request: Operations.RebootInstances2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RebootInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RebootInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRebootInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRebootInstancesRequest` | `actionRebootInstancesRequestSchema` | `src/models/action-reboot-instances-request.ts` |

### registerTransitGatewayMulticastGroupMembers

- **Signature**: `registerTransitGatewayMulticastGroupMembers(request: Operations.RegisterTransitGatewayMulticastGroupMembersRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RegisterTransitGatewayMulticastGroupMembers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RegisterTransitGatewayMulticastGroupMembersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterTransitGatewayMulticastGroupMembersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterTransitGatewayMulticastGroupMembersRequest` | `actionRegisterTransitGatewayMulticastGroupMembersRequestSchema` | `src/models/action-register-transit-gateway-multicast-group-members-request.ts` |

### registerTransitGatewayMulticastGroupSources

- **Signature**: `registerTransitGatewayMulticastGroupSources(request: Operations.RegisterTransitGatewayMulticastGroupSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RegisterTransitGatewayMulticastGroupSources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RegisterTransitGatewayMulticastGroupSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterTransitGatewayMulticastGroupSourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterTransitGatewayMulticastGroupSourcesRequest` | `actionRegisterTransitGatewayMulticastGroupSourcesRequestSchema` | `src/models/action-register-transit-gateway-multicast-group-sources-request.ts` |

### rejectCapacityReservationBillingOwnership

- **Signature**: `rejectCapacityReservationBillingOwnership(request: Operations.RejectCapacityReservationBillingOwnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RejectCapacityReservationBillingOwnership`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RejectCapacityReservationBillingOwnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectCapacityReservationBillingOwnershipRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectCapacityReservationBillingOwnershipRequest` | `actionRejectCapacityReservationBillingOwnershipRequestSchema` | `src/models/action-reject-capacity-reservation-billing-ownership-request.ts` |

### releaseAddress2

- **Signature**: `releaseAddress2(request: Operations.ReleaseAddress2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReleaseAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReleaseAddress2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReleaseAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReleaseAddressRequest` | `actionReleaseAddressRequestSchema` | `src/models/action-release-address-request.ts` |

### releaseHosts

- **Signature**: `releaseHosts(request: Operations.ReleaseHostsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReleaseHosts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReleaseHostsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReleaseHostsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReleaseHostsRequest` | `actionReleaseHostsRequestSchema` | `src/models/action-release-hosts-request.ts` |

### releaseIpamPoolAllocation

- **Signature**: `releaseIpamPoolAllocation(request: Operations.ReleaseIpamPoolAllocationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReleaseIpamPoolAllocation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReleaseIpamPoolAllocationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReleaseIpamPoolAllocationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReleaseIpamPoolAllocationRequest` | `actionReleaseIpamPoolAllocationRequestSchema` | `src/models/action-release-ipam-pool-allocation-request.ts` |

### replaceIamInstanceProfileAssociation

- **Signature**: `replaceIamInstanceProfileAssociation(request: Operations.ReplaceIamInstanceProfileAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceIamInstanceProfileAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceIamInstanceProfileAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceIamInstanceProfileAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceIamInstanceProfileAssociationRequest` | `actionReplaceIamInstanceProfileAssociationRequestSchema` | `src/models/action-replace-iam-instance-profile-association-request.ts` |

### replaceImageCriteriaInAllowedImagesSettings

- **Signature**: `replaceImageCriteriaInAllowedImagesSettings(request: Operations.ReplaceImageCriteriaInAllowedImagesSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceImageCriteriaInAllowedImagesSettings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceImageCriteriaInAllowedImagesSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceImageCriteriaInAllowedImagesSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceImageCriteriaInAllowedImagesSettingsRequest` | `actionReplaceImageCriteriaInAllowedImagesSettingsRequestSchema` | `src/models/action-replace-image-criteria-in-allowed-images-settings-request.ts` |

### replaceImageInstanceTypeSpecification

- **Signature**: `replaceImageInstanceTypeSpecification(request: Operations.ReplaceImageInstanceTypeSpecificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceImageInstanceTypeSpecification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceImageInstanceTypeSpecificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceImageInstanceTypeSpecificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceImageInstanceTypeSpecificationRequest` | `actionReplaceImageInstanceTypeSpecificationRequestSchema` | `src/models/action-replace-image-instance-type-specification-request.ts` |

### replaceNetworkAclAssociation

- **Signature**: `replaceNetworkAclAssociation(request: Operations.ReplaceNetworkAclAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceNetworkAclAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceNetworkAclAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceNetworkAclAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceNetworkAclAssociationRequest` | `actionReplaceNetworkAclAssociationRequestSchema` | `src/models/action-replace-network-acl-association-request.ts` |

### replaceNetworkAclEntry

- **Signature**: `replaceNetworkAclEntry(request: Operations.ReplaceNetworkAclEntryRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceNetworkAclEntry`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceNetworkAclEntryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceNetworkAclEntryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceNetworkAclEntryRequest` | `actionReplaceNetworkAclEntryRequestSchema` | `src/models/action-replace-network-acl-entry-request.ts` |

### replaceRoute

- **Signature**: `replaceRoute(request: Operations.ReplaceRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceRouteRequest` | `actionReplaceRouteRequestSchema` | `src/models/action-replace-route-request.ts` |

### replaceRouteTableAssociation

- **Signature**: `replaceRouteTableAssociation(request: Operations.ReplaceRouteTableAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceRouteTableAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceRouteTableAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceRouteTableAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceRouteTableAssociationRequest` | `actionReplaceRouteTableAssociationRequestSchema` | `src/models/action-replace-route-table-association-request.ts` |

### replaceTransitGatewayRoute

- **Signature**: `replaceTransitGatewayRoute(request: Operations.ReplaceTransitGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceTransitGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceTransitGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceTransitGatewayRouteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceTransitGatewayRouteRequest` | `actionReplaceTransitGatewayRouteRequestSchema` | `src/models/action-replace-transit-gateway-route-request.ts` |

### replaceVpnTunnel

- **Signature**: `replaceVpnTunnel(request: Operations.ReplaceVpnTunnelRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReplaceVpnTunnel`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReplaceVpnTunnelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReplaceVpnTunnelRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReplaceVpnTunnelRequest` | `actionReplaceVpnTunnelRequestSchema` | `src/models/action-replace-vpn-tunnel-request.ts` |

### reportInstanceStatus

- **Signature**: `reportInstanceStatus(request: Operations.ReportInstanceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ReportInstanceStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ReportInstanceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionReportInstanceStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionReportInstanceStatusRequest` | `actionReportInstanceStatusRequestSchema` | `src/models/action-report-instance-status-request.ts` |

### requestSpotFleet

- **Signature**: `requestSpotFleet(request: Operations.RequestSpotFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RequestSpotFleet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RequestSpotFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRequestSpotFleetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRequestSpotFleetRequest` | `actionRequestSpotFleetRequestSchema` | `src/models/action-request-spot-fleet-request.ts` |

### requestSpotInstances

- **Signature**: `requestSpotInstances(request: Operations.RequestSpotInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RequestSpotInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RequestSpotInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRequestSpotInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRequestSpotInstancesRequest` | `actionRequestSpotInstancesRequestSchema` | `src/models/action-request-spot-instances-request.ts` |

### resetAddressAttribute

- **Signature**: `resetAddressAttribute(request: Operations.ResetAddressAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ResetAddressAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ResetAddressAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetAddressAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetAddressAttributeRequest` | `actionResetAddressAttributeRequestSchema` | `src/models/action-reset-address-attribute-request.ts` |

### restoreAddressToClassic

- **Signature**: `restoreAddressToClassic(request: Operations.RestoreAddressToClassicRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreAddressToClassic`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RestoreAddressToClassicRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreAddressToClassicRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreAddressToClassicRequest` | `actionRestoreAddressToClassicRequestSchema` | `src/models/action-restore-address-to-classic-request.ts` |

### restoreManagedPrefixListVersion

- **Signature**: `restoreManagedPrefixListVersion(request: Operations.RestoreManagedPrefixListVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreManagedPrefixListVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RestoreManagedPrefixListVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreManagedPrefixListVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreManagedPrefixListVersionRequest` | `actionRestoreManagedPrefixListVersionRequestSchema` | `src/models/action-restore-managed-prefix-list-version-request.ts` |

### restoreSnapshotTier

- **Signature**: `restoreSnapshotTier(request: Operations.RestoreSnapshotTierRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RestoreSnapshotTier`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RestoreSnapshotTierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRestoreSnapshotTierRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRestoreSnapshotTierRequest` | `actionRestoreSnapshotTierRequestSchema` | `src/models/action-restore-snapshot-tier-request.ts` |

### revokeClientVpnIngress

- **Signature**: `revokeClientVpnIngress(request: Operations.RevokeClientVpnIngressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RevokeClientVpnIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RevokeClientVpnIngressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRevokeClientVpnIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRevokeClientVpnIngressRequest` | `actionRevokeClientVpnIngressRequestSchema` | `src/models/action-revoke-client-vpn-ingress-request.ts` |

### revokeSecurityGroupEgress

- **Signature**: `revokeSecurityGroupEgress(request: Operations.RevokeSecurityGroupEgressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RevokeSecurityGroupEgress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RevokeSecurityGroupEgressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRevokeSecurityGroupEgressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRevokeSecurityGroupEgressRequest` | `actionRevokeSecurityGroupEgressRequestSchema` | `src/models/action-revoke-security-group-egress-request.ts` |

### revokeSecurityGroupIngress

- **Signature**: `revokeSecurityGroupIngress(request: Operations.RevokeSecurityGroupIngressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RevokeSecurityGroupIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RevokeSecurityGroupIngressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRevokeSecurityGroupIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRevokeSecurityGroupIngressRequest` | `actionRevokeSecurityGroupIngressRequestSchema` | `src/models/action-revoke-security-group-ingress-request.ts` |

### runScheduledInstances

- **Signature**: `runScheduledInstances(request: Operations.RunScheduledInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RunScheduledInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RunScheduledInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRunScheduledInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRunScheduledInstancesRequest` | `actionRunScheduledInstancesRequestSchema` | `src/models/action-run-scheduled-instances-request.ts` |

### searchTransitGatewayMulticastGroups

- **Signature**: `searchTransitGatewayMulticastGroups(request: Operations.SearchTransitGatewayMulticastGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SearchTransitGatewayMulticastGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.SearchTransitGatewayMulticastGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSearchTransitGatewayMulticastGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSearchTransitGatewayMulticastGroupsRequest` | `actionSearchTransitGatewayMulticastGroupsRequestSchema` | `src/models/action-search-transit-gateway-multicast-groups-request.ts` |

### sendDiagnosticInterrupt

- **Signature**: `sendDiagnosticInterrupt(request: Operations.SendDiagnosticInterruptRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SendDiagnosticInterrupt`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.SendDiagnosticInterruptRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSendDiagnosticInterruptRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSendDiagnosticInterruptRequest` | `actionSendDiagnosticInterruptRequestSchema` | `src/models/action-send-diagnostic-interrupt-request.ts` |

### sendSshPublicKey

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendSshPublicKey(request: Operations.SendSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SendSshPublicKeyError>`
- **Wire**: `POST /#SendSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"`, an instance of `Operations.SendSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSendSshPublicKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSendSshPublicKey` | `xAmzTargetSendSshPublicKeySchema` | `src/models/xamz-target-send-ssh-public-key.ts` |

### sendSerialConsoleSshPublicKey

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendSerialConsoleSshPublicKey(request: Operations.SendSerialConsoleSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SendSerialConsoleSshPublicKeyError>`
- **Wire**: `POST /#SendSerialConsoleSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"`, an instance of `Operations.SendSerialConsoleSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendSerialConsoleSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### startNetworkInsightsAccessScopeAnalysis

- **Signature**: `startNetworkInsightsAccessScopeAnalysis(request: Operations.StartNetworkInsightsAccessScopeAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StartNetworkInsightsAccessScopeAnalysis`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.StartNetworkInsightsAccessScopeAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartNetworkInsightsAccessScopeAnalysisRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartNetworkInsightsAccessScopeAnalysisRequest` | `actionStartNetworkInsightsAccessScopeAnalysisRequestSchema` | `src/models/action-start-network-insights-access-scope-analysis-request.ts` |

### startNetworkInsightsAnalysis

- **Signature**: `startNetworkInsightsAnalysis(request: Operations.StartNetworkInsightsAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StartNetworkInsightsAnalysis`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.StartNetworkInsightsAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartNetworkInsightsAnalysisRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartNetworkInsightsAnalysisRequest` | `actionStartNetworkInsightsAnalysisRequestSchema` | `src/models/action-start-network-insights-analysis-request.ts` |

### startVpcEndpointServicePrivateDnsVerification

- **Signature**: `startVpcEndpointServicePrivateDnsVerification(request: Operations.StartVpcEndpointServicePrivateDnsVerificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StartVpcEndpointServicePrivateDnsVerification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.StartVpcEndpointServicePrivateDnsVerificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartVpcEndpointServicePrivateDnsVerificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartVpcEndpointServicePrivateDnsVerificationRequest` | `actionStartVpcEndpointServicePrivateDnsVerificationRequestSchema` | `src/models/action-start-vpc-endpoint-service-private-dns-verification-request.ts` |

### terminateClientVpnConnections

- **Signature**: `terminateClientVpnConnections(request: Operations.TerminateClientVpnConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=TerminateClientVpnConnections`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.TerminateClientVpnConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTerminateClientVpnConnectionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTerminateClientVpnConnectionsRequest` | `actionTerminateClientVpnConnectionsRequestSchema` | `src/models/action-terminate-client-vpn-connections-request.ts` |

### terminateInstances2

- **Signature**: `terminateInstances2(request: Operations.TerminateInstances2Request, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=TerminateInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.TerminateInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTerminateInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTerminateInstancesRequest` | `actionTerminateInstancesRequestSchema` | `src/models/action-terminate-instances-request.ts` |

### unassignIpv6Addresses

- **Signature**: `unassignIpv6Addresses(request: Operations.UnassignIpv6AddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UnassignIpv6Addresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UnassignIpv6AddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUnassignIpv6AddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUnassignIpv6AddressesRequest` | `actionUnassignIpv6AddressesRequestSchema` | `src/models/action-unassign-ipv6-addresses-request.ts` |

### unassignPrivateIpAddresses

- **Signature**: `unassignPrivateIpAddresses(request: Operations.UnassignPrivateIpAddressesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UnassignPrivateIpAddresses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UnassignPrivateIpAddressesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUnassignPrivateIpAddressesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUnassignPrivateIpAddressesRequest` | `actionUnassignPrivateIpAddressesRequestSchema` | `src/models/action-unassign-private-ip-addresses-request.ts` |

### unassignPrivateNatGatewayAddress

- **Signature**: `unassignPrivateNatGatewayAddress(request: Operations.UnassignPrivateNatGatewayAddressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UnassignPrivateNatGatewayAddress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UnassignPrivateNatGatewayAddressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUnassignPrivateNatGatewayAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUnassignPrivateNatGatewayAddressRequest` | `actionUnassignPrivateNatGatewayAddressRequestSchema` | `src/models/action-unassign-private-nat-gateway-address-request.ts` |

### unlockSnapshot

- **Signature**: `unlockSnapshot(request: Operations.UnlockSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UnlockSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UnlockSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUnlockSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUnlockSnapshotRequest` | `actionUnlockSnapshotRequestSchema` | `src/models/action-unlock-snapshot-request.ts` |

### unmonitorInstances

- **Signature**: `unmonitorInstances(request: Operations.UnmonitorInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UnmonitorInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UnmonitorInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUnmonitorInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUnmonitorInstancesRequest` | `actionUnmonitorInstancesRequestSchema` | `src/models/action-unmonitor-instances-request.ts` |

### updateCapacityManagerMonitoredTagKeys

- **Signature**: `updateCapacityManagerMonitoredTagKeys(request: Operations.UpdateCapacityManagerMonitoredTagKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateCapacityManagerMonitoredTagKeys`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateCapacityManagerMonitoredTagKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateCapacityManagerMonitoredTagKeysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateCapacityManagerMonitoredTagKeysRequest` | `actionUpdateCapacityManagerMonitoredTagKeysRequestSchema` | `src/models/action-update-capacity-manager-monitored-tag-keys-request.ts` |

### updateCapacityManagerOrganizationsAccess

- **Signature**: `updateCapacityManagerOrganizationsAccess(request: Operations.UpdateCapacityManagerOrganizationsAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateCapacityManagerOrganizationsAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateCapacityManagerOrganizationsAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateCapacityManagerOrganizationsAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateCapacityManagerOrganizationsAccessRequest` | `actionUpdateCapacityManagerOrganizationsAccessRequestSchema` | `src/models/action-update-capacity-manager-organizations-access-request.ts` |

### updateInterruptibleCapacityReservationAllocation

- **Signature**: `updateInterruptibleCapacityReservationAllocation(request: Operations.UpdateInterruptibleCapacityReservationAllocationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateInterruptibleCapacityReservationAllocation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateInterruptibleCapacityReservationAllocationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateInterruptibleCapacityReservationAllocationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateInterruptibleCapacityReservationAllocationRequest` | `actionUpdateInterruptibleCapacityReservationAllocationRequestSchema` | `src/models/action-update-interruptible-capacity-reservation-allocation-request.ts` |

### updateSecurityGroupRuleDescriptionsEgress

- **Signature**: `updateSecurityGroupRuleDescriptionsEgress(request: Operations.UpdateSecurityGroupRuleDescriptionsEgressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateSecurityGroupRuleDescriptionsEgress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateSecurityGroupRuleDescriptionsEgressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateSecurityGroupRuleDescriptionsEgressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateSecurityGroupRuleDescriptionsEgressRequest` | `actionUpdateSecurityGroupRuleDescriptionsEgressRequestSchema` | `src/models/action-update-security-group-rule-descriptions-egress-request.ts` |

### updateSecurityGroupRuleDescriptionsIngress

- **Signature**: `updateSecurityGroupRuleDescriptionsIngress(request: Operations.UpdateSecurityGroupRuleDescriptionsIngressRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateSecurityGroupRuleDescriptionsIngress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateSecurityGroupRuleDescriptionsIngressRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateSecurityGroupRuleDescriptionsIngressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateSecurityGroupRuleDescriptionsIngressRequest` | `actionUpdateSecurityGroupRuleDescriptionsIngressRequestSchema` | `src/models/action-update-security-group-rule-descriptions-ingress-request.ts` |

### validateSecurityGroupQuotasForInterface

- **Signature**: `validateSecurityGroupQuotasForInterface(request: Operations.ValidateSecurityGroupQuotasForInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ValidateSecurityGroupQuotasForInterface`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ValidateSecurityGroupQuotasForInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionValidateSecurityGroupQuotasForInterfaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionValidateSecurityGroupQuotasForInterfaceRequest` | `actionValidateSecurityGroupQuotasForInterfaceRequestSchema` | `src/models/action-validate-security-group-quotas-for-interface-request.ts` |

### withdrawByoipCidr

- **Signature**: `withdrawByoipCidr(request: Operations.WithdrawByoipCidrRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=WithdrawByoipCidr`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.WithdrawByoipCidrRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionWithdrawByoipCidrRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionWithdrawByoipCidrRequest` | `actionWithdrawByoipCidrRequestSchema` | `src/models/action-withdraw-byoip-cidr-request.ts` |

