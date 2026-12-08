import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptCapacityReservationBillingOwnershipRequestSchema,
  type ActionAcceptCapacityReservationBillingOwnershipRequest,
} from "../models/action-accept-capacity-reservation-billing-ownership-request.js";
import {
  actionAcceptReservedInstancesExchangeQuoteRequestSchema,
  type ActionAcceptReservedInstancesExchangeQuoteRequest,
} from "../models/action-accept-reserved-instances-exchange-quote-request.js";
import {
  actionAdvertiseByoipCidrRequestSchema,
  type ActionAdvertiseByoipCidrRequest,
} from "../models/action-advertise-byoip-cidr-request.js";
import {
  actionAllocateAddressRequestSchema,
  type ActionAllocateAddressRequest,
} from "../models/action-allocate-address-request.js";
import {
  actionAllocateHostsRequestSchema,
  type ActionAllocateHostsRequest,
} from "../models/action-allocate-hosts-request.js";
import {
  actionAllocateIpamPoolCidrRequestSchema,
  type ActionAllocateIpamPoolCidrRequest,
} from "../models/action-allocate-ipam-pool-cidr-request.js";
import {
  actionAssignIpv6AddressesRequestSchema,
  type ActionAssignIpv6AddressesRequest,
} from "../models/action-assign-ipv6-addresses-request.js";
import {
  actionAssignPrivateIpAddressesRequestSchema,
  type ActionAssignPrivateIpAddressesRequest,
} from "../models/action-assign-private-ip-addresses-request.js";
import {
  actionAssignPrivateNatGatewayAddressRequestSchema,
  type ActionAssignPrivateNatGatewayAddressRequest,
} from "../models/action-assign-private-nat-gateway-address-request.js";
import {
  actionAssociateCapacityReservationBillingOwnerRequestSchema,
  type ActionAssociateCapacityReservationBillingOwnerRequest,
} from "../models/action-associate-capacity-reservation-billing-owner-request.js";
import {
  actionAssociateEnclaveCertificateIamRoleRequestSchema,
  type ActionAssociateEnclaveCertificateIamRoleRequest,
} from "../models/action-associate-enclave-certificate-iam-role-request.js";
import {
  actionAssociateIamInstanceProfileRequestSchema,
  type ActionAssociateIamInstanceProfileRequest,
} from "../models/action-associate-iam-instance-profile-request.js";
import {
  actionAssociateNatGatewayAddressRequestSchema,
  type ActionAssociateNatGatewayAddressRequest,
} from "../models/action-associate-nat-gateway-address-request.js";
import {
  actionAssociateSecurityGroupVpcRequestSchema,
  type ActionAssociateSecurityGroupVpcRequest,
} from "../models/action-associate-security-group-vpc-request.js";
import {
  actionAssociateSubnetCidrBlockRequestSchema,
  type ActionAssociateSubnetCidrBlockRequest,
} from "../models/action-associate-subnet-cidr-block-request.js";
import {
  actionAssociateTrunkInterfaceRequestSchema,
  type ActionAssociateTrunkInterfaceRequest,
} from "../models/action-associate-trunk-interface-request.js";
import {
  actionAssociateVpcCidrBlockRequestSchema,
  type ActionAssociateVpcCidrBlockRequest,
} from "../models/action-associate-vpc-cidr-block-request.js";
import {
  actionAttachClassicLinkVpcRequestSchema,
  type ActionAttachClassicLinkVpcRequest,
} from "../models/action-attach-classic-link-vpc-request.js";
import {
  actionAttachImageWatermarkRequestSchema,
  type ActionAttachImageWatermarkRequest,
} from "../models/action-attach-image-watermark-request.js";
import {
  actionAuthorizeClientVpnIngressRequestSchema,
  type ActionAuthorizeClientVpnIngressRequest,
} from "../models/action-authorize-client-vpn-ingress-request.js";
import {
  actionAuthorizeSecurityGroupEgressRequestSchema,
  type ActionAuthorizeSecurityGroupEgressRequest,
} from "../models/action-authorize-security-group-egress-request.js";
import {
  actionAuthorizeSecurityGroupIngressRequestSchema,
  type ActionAuthorizeSecurityGroupIngressRequest,
} from "../models/action-authorize-security-group-ingress-request.js";
import {
  actionBundleInstanceRequestSchema,
  type ActionBundleInstanceRequest,
} from "../models/action-bundle-instance-request.js";
import {
  actionCancelBundleTaskRequestSchema,
  type ActionCancelBundleTaskRequest,
} from "../models/action-cancel-bundle-task-request.js";
import {
  actionCancelConversionTaskRequestSchema,
  type ActionCancelConversionTaskRequest,
} from "../models/action-cancel-conversion-task-request.js";
import {
  actionCancelExportTaskRequestSchema,
  type ActionCancelExportTaskRequest,
} from "../models/action-cancel-export-task-request.js";
import {
  actionCancelImageLaunchPermissionRequestSchema,
  type ActionCancelImageLaunchPermissionRequest,
} from "../models/action-cancel-image-launch-permission-request.js";
import {
  actionCancelImportTaskRequestSchema,
  type ActionCancelImportTaskRequest,
} from "../models/action-cancel-import-task-request.js";
import {
  actionCancelSpotInstanceRequestsRequestSchema,
  type ActionCancelSpotInstanceRequestsRequest,
} from "../models/action-cancel-spot-instance-requests-request.js";
import {
  actionConfirmProductInstanceRequestSchema,
  type ActionConfirmProductInstanceRequest,
} from "../models/action-confirm-product-instance-request.js";
import {
  actionCopyFpgaImageRequestSchema,
  type ActionCopyFpgaImageRequest,
} from "../models/action-copy-fpga-image-request.js";
import {
  actionCopyImageRequestSchema,
  type ActionCopyImageRequest,
} from "../models/action-copy-image-request.js";
import {
  actionCopySnapshotRequestSchema,
  type ActionCopySnapshotRequest,
} from "../models/action-copy-snapshot-request.js";
import {
  actionCopyVolumesRequestSchema,
  type ActionCopyVolumesRequest,
} from "../models/action-copy-volumes-request.js";
import {
  actionCreateCapacityReservationCancellationQuoteRequestSchema,
  type ActionCreateCapacityReservationCancellationQuoteRequest,
} from "../models/action-create-capacity-reservation-cancellation-quote-request.js";
import {
  actionCreateCapacityReservationDateChangeQuoteRequestSchema,
  type ActionCreateCapacityReservationDateChangeQuoteRequest,
} from "../models/action-create-capacity-reservation-date-change-quote-request.js";
import {
  actionCreateCoipCidrRequestSchema,
  type ActionCreateCoipCidrRequest,
} from "../models/action-create-coip-cidr-request.js";
import {
  actionCreateDefaultSubnetRequestSchema,
  type ActionCreateDefaultSubnetRequest,
} from "../models/action-create-default-subnet-request.js";
import {
  actionCreateDefaultVpcRequestSchema,
  type ActionCreateDefaultVpcRequest,
} from "../models/action-create-default-vpc-request.js";
import {
  actionCreateDelegateMacVolumeOwnershipTaskRequestSchema,
  type ActionCreateDelegateMacVolumeOwnershipTaskRequest,
} from "../models/action-create-delegate-mac-volume-ownership-task-request.js";
import {
  actionCreateInstanceExportTaskRequestSchema,
  type ActionCreateInstanceExportTaskRequest,
} from "../models/action-create-instance-export-task-request.js";
import {
  actionCreateInterruptibleCapacityReservationAllocationRequestSchema,
  type ActionCreateInterruptibleCapacityReservationAllocationRequest,
} from "../models/action-create-interruptible-capacity-reservation-allocation-request.js";
import {
  actionCreateMacSystemIntegrityProtectionModificationTaskRequestSchema,
  type ActionCreateMacSystemIntegrityProtectionModificationTaskRequest,
} from "../models/action-create-mac-system-integrity-protection-modification-task-request.js";
import {
  actionCreateNetworkAclEntryRequestSchema,
  type ActionCreateNetworkAclEntryRequest,
} from "../models/action-create-network-acl-entry-request.js";
import {
  actionCreateReplaceRootVolumeTaskRequestSchema,
  type ActionCreateReplaceRootVolumeTaskRequest,
} from "../models/action-create-replace-root-volume-task-request.js";
import {
  actionCreateRestoreImageTaskRequestSchema,
  type ActionCreateRestoreImageTaskRequest,
} from "../models/action-create-restore-image-task-request.js";
import {
  actionCreateRouteRequestSchema,
  type ActionCreateRouteRequest,
} from "../models/action-create-route-request.js";
import {
  actionCreateStoreImageTaskRequestSchema,
  type ActionCreateStoreImageTaskRequest,
} from "../models/action-create-store-image-task-request.js";
import {
  actionCreateVpnConnectionRouteRequestSchema,
  type ActionCreateVpnConnectionRouteRequest,
} from "../models/action-create-vpn-connection-route-request.js";
import {
  actionDeleteCoipCidrRequestSchema,
  type ActionDeleteCoipCidrRequest,
} from "../models/action-delete-coip-cidr-request.js";
import {
  actionDeleteNetworkAclEntryRequestSchema,
  type ActionDeleteNetworkAclEntryRequest,
} from "../models/action-delete-network-acl-entry-request.js";
import {
  actionDeleteNetworkInsightsAccessScopeAnalysisRequestSchema,
  type ActionDeleteNetworkInsightsAccessScopeAnalysisRequest,
} from "../models/action-delete-network-insights-access-scope-analysis-request.js";
import {
  actionDeleteNetworkInsightsAnalysisRequestSchema,
  type ActionDeleteNetworkInsightsAnalysisRequest,
} from "../models/action-delete-network-insights-analysis-request.js";
import {
  actionDeleteQueuedReservedInstancesRequestSchema,
  type ActionDeleteQueuedReservedInstancesRequest,
} from "../models/action-delete-queued-reserved-instances-request.js";
import {
  actionDeleteRouteRequestSchema,
  type ActionDeleteRouteRequest,
} from "../models/action-delete-route-request.js";
import {
  actionDeleteVpnConnectionRouteRequestSchema,
  type ActionDeleteVpnConnectionRouteRequest,
} from "../models/action-delete-vpn-connection-route-request.js";
import {
  actionDeprovisionByoipCidrRequestSchema,
  type ActionDeprovisionByoipCidrRequest,
} from "../models/action-deprovision-byoip-cidr-request.js";
import {
  actionDeprovisionIpamByoasnRequestSchema,
  type ActionDeprovisionIpamByoasnRequest,
} from "../models/action-deprovision-ipam-byoasn-request.js";
import {
  actionDeprovisionIpamPoolCidrRequestSchema,
  type ActionDeprovisionIpamPoolCidrRequest,
} from "../models/action-deprovision-ipam-pool-cidr-request.js";
import {
  actionDeprovisionPublicIpv4PoolCidrRequestSchema,
  type ActionDeprovisionPublicIpv4PoolCidrRequest,
} from "../models/action-deprovision-public-ipv4-pool-cidr-request.js";
import {
  actionDeregisterTransitGatewayMulticastGroupMembersRequestSchema,
  type ActionDeregisterTransitGatewayMulticastGroupMembersRequest,
} from "../models/action-deregister-transit-gateway-multicast-group-members-request.js";
import {
  actionDeregisterTransitGatewayMulticastGroupSourcesRequestSchema,
  type ActionDeregisterTransitGatewayMulticastGroupSourcesRequest,
} from "../models/action-deregister-transit-gateway-multicast-group-sources-request.js";
import {
  actionDescribeAccountAttributesRequestSchema,
  type ActionDescribeAccountAttributesRequest,
} from "../models/action-describe-account-attributes-request.js";
import {
  actionDescribeAccountVpcEncryptionControlRequestSchema,
  type ActionDescribeAccountVpcEncryptionControlRequest,
} from "../models/action-describe-account-vpc-encryption-control-request.js";
import {
  actionDescribeAddressesAttributeRequestSchema,
  type ActionDescribeAddressesAttributeRequest,
} from "../models/action-describe-addresses-attribute-request.js";
import {
  actionDescribeAddressesRequestSchema,
  type ActionDescribeAddressesRequest,
} from "../models/action-describe-addresses-request.js";
import {
  actionDescribeAggregateIdFormatRequestSchema,
  type ActionDescribeAggregateIdFormatRequest,
} from "../models/action-describe-aggregate-id-format-request.js";
import {
  actionDescribeApplicationStatusCheckAssociationsRequestSchema,
  type ActionDescribeApplicationStatusCheckAssociationsRequest,
} from "../models/action-describe-application-status-check-associations-request.js";
import {
  actionDescribeApplicationStatusRequestSchema,
  type ActionDescribeApplicationStatusRequest,
} from "../models/action-describe-application-status-request.js";
import {
  actionDescribeAvailabilityZonesRequestSchema,
  type ActionDescribeAvailabilityZonesRequest,
} from "../models/action-describe-availability-zones-request.js";
import {
  actionDescribeBundleTasksRequestSchema,
  type ActionDescribeBundleTasksRequest,
} from "../models/action-describe-bundle-tasks-request.js";
import {
  actionDescribeByoipCidrsRequestSchema,
  type ActionDescribeByoipCidrsRequest,
} from "../models/action-describe-byoip-cidrs-request.js";
import {
  actionDescribeCapacityBlockExtensionHistoryRequestSchema,
  type ActionDescribeCapacityBlockExtensionHistoryRequest,
} from "../models/action-describe-capacity-block-extension-history-request.js";
import {
  actionDescribeCapacityBlockExtensionOfferingsRequestSchema,
  type ActionDescribeCapacityBlockExtensionOfferingsRequest,
} from "../models/action-describe-capacity-block-extension-offerings-request.js";
import {
  actionDescribeCapacityBlockOfferingsRequestSchema,
  type ActionDescribeCapacityBlockOfferingsRequest,
} from "../models/action-describe-capacity-block-offerings-request.js";
import {
  actionDescribeCapacityBlockStatusRequestSchema,
  type ActionDescribeCapacityBlockStatusRequest,
} from "../models/action-describe-capacity-block-status-request.js";
import {
  actionDescribeCapacityBlocksRequestSchema,
  type ActionDescribeCapacityBlocksRequest,
} from "../models/action-describe-capacity-blocks-request.js";
import {
  actionDescribeCapacityReservationBillingRequestsRequestSchema,
  type ActionDescribeCapacityReservationBillingRequestsRequest,
} from "../models/action-describe-capacity-reservation-billing-requests-request.js";
import {
  actionDescribeCapacityReservationCancellationQuotesRequestSchema,
  type ActionDescribeCapacityReservationCancellationQuotesRequest,
} from "../models/action-describe-capacity-reservation-cancellation-quotes-request.js";
import {
  actionDescribeCapacityReservationDateChangeQuotesRequestSchema,
  type ActionDescribeCapacityReservationDateChangeQuotesRequest,
} from "../models/action-describe-capacity-reservation-date-change-quotes-request.js";
import {
  actionDescribeCapacityReservationTopologyRequestSchema,
  type ActionDescribeCapacityReservationTopologyRequest,
} from "../models/action-describe-capacity-reservation-topology-request.js";
import {
  actionDescribeClassicLinkInstancesRequestSchema,
  type ActionDescribeClassicLinkInstancesRequest,
} from "../models/action-describe-classic-link-instances-request.js";
import {
  actionDescribeClientVpnAuthorizationRulesRequestSchema,
  type ActionDescribeClientVpnAuthorizationRulesRequest,
} from "../models/action-describe-client-vpn-authorization-rules-request.js";
import {
  actionDescribeClientVpnConnectionsRequestSchema,
  type ActionDescribeClientVpnConnectionsRequest,
} from "../models/action-describe-client-vpn-connections-request.js";
import {
  actionDescribeConversionTasksRequestSchema,
  type ActionDescribeConversionTasksRequest,
} from "../models/action-describe-conversion-tasks-request.js";
import {
  actionDescribeElasticGpusRequestSchema,
  type ActionDescribeElasticGpusRequest,
} from "../models/action-describe-elastic-gpus-request.js";
import {
  actionDescribeExportImageTasksRequestSchema,
  type ActionDescribeExportImageTasksRequest,
} from "../models/action-describe-export-image-tasks-request.js";
import {
  actionDescribeExportTasksRequestSchema,
  type ActionDescribeExportTasksRequest,
} from "../models/action-describe-export-tasks-request.js";
import {
  actionDescribeFastLaunchImagesRequestSchema,
  type ActionDescribeFastLaunchImagesRequest,
} from "../models/action-describe-fast-launch-images-request.js";
import {
  actionDescribeFleetHistoryRequestSchema,
  type ActionDescribeFleetHistoryRequest,
} from "../models/action-describe-fleet-history-request.js";
import {
  actionDescribeFleetInstancesRequestSchema,
  type ActionDescribeFleetInstancesRequest,
} from "../models/action-describe-fleet-instances-request.js";
import {
  actionDescribeHostReservationOfferingsRequestSchema,
  type ActionDescribeHostReservationOfferingsRequest,
} from "../models/action-describe-host-reservation-offerings-request.js";
import {
  actionDescribeHostReservationsRequestSchema,
  type ActionDescribeHostReservationsRequest,
} from "../models/action-describe-host-reservations-request.js";
import {
  actionDescribeHostsRequestSchema,
  type ActionDescribeHostsRequest,
} from "../models/action-describe-hosts-request.js";
import {
  actionDescribeIamInstanceProfileAssociationsRequestSchema,
  type ActionDescribeIamInstanceProfileAssociationsRequest,
} from "../models/action-describe-iam-instance-profile-associations-request.js";
import {
  actionDescribeIdFormatRequestSchema,
  type ActionDescribeIdFormatRequest,
} from "../models/action-describe-id-format-request.js";
import {
  actionDescribeIdentityIdFormatRequestSchema,
  type ActionDescribeIdentityIdFormatRequest,
} from "../models/action-describe-identity-id-format-request.js";
import {
  actionDescribeImageReferencesRequestSchema,
  type ActionDescribeImageReferencesRequest,
} from "../models/action-describe-image-references-request.js";
import {
  actionDescribeImageUsageReportEntriesRequestSchema,
  type ActionDescribeImageUsageReportEntriesRequest,
} from "../models/action-describe-image-usage-report-entries-request.js";
import {
  actionDescribeImportImageTasksRequestSchema,
  type ActionDescribeImportImageTasksRequest,
} from "../models/action-describe-import-image-tasks-request.js";
import {
  actionDescribeImportSnapshotTasksRequestSchema,
  type ActionDescribeImportSnapshotTasksRequest,
} from "../models/action-describe-import-snapshot-tasks-request.js";
import {
  actionDescribeInstanceCreditSpecificationsRequestSchema,
  type ActionDescribeInstanceCreditSpecificationsRequest,
} from "../models/action-describe-instance-credit-specifications-request.js";
import {
  actionDescribeInstanceImageMetadataRequestSchema,
  type ActionDescribeInstanceImageMetadataRequest,
} from "../models/action-describe-instance-image-metadata-request.js";
import {
  actionDescribeInstanceSqlHaHistoryStatesRequestSchema,
  type ActionDescribeInstanceSqlHaHistoryStatesRequest,
} from "../models/action-describe-instance-sql-ha-history-states-request.js";
import {
  actionDescribeInstanceSqlHaStatesRequestSchema,
  type ActionDescribeInstanceSqlHaStatesRequest,
} from "../models/action-describe-instance-sql-ha-states-request.js";
import {
  actionDescribeInstanceStatusRequestSchema,
  type ActionDescribeInstanceStatusRequest,
} from "../models/action-describe-instance-status-request.js";
import {
  actionDescribeInstanceTopologyRequestSchema,
  type ActionDescribeInstanceTopologyRequest,
} from "../models/action-describe-instance-topology-request.js";
import {
  actionDescribeInstanceTypeOfferingsRequestSchema,
  type ActionDescribeInstanceTypeOfferingsRequest,
} from "../models/action-describe-instance-type-offerings-request.js";
import {
  actionDescribeInstanceTypesRequestSchema,
  type ActionDescribeInstanceTypesRequest,
} from "../models/action-describe-instance-types-request.js";
import {
  actionDescribeIpamResourceDiscoveryAssociationsRequestSchema,
  type ActionDescribeIpamResourceDiscoveryAssociationsRequest,
} from "../models/action-describe-ipam-resource-discovery-associations-request.js";
import {
  actionDescribeIpv6PoolsRequestSchema,
  type ActionDescribeIpv6PoolsRequest,
} from "../models/action-describe-ipv6-pools-request.js";
import {
  actionDescribeLocalGatewaysRequestSchema,
  type ActionDescribeLocalGatewaysRequest,
} from "../models/action-describe-local-gateways-request.js";
import {
  actionDescribeLockedSnapshotsRequestSchema,
  type ActionDescribeLockedSnapshotsRequest,
} from "../models/action-describe-locked-snapshots-request.js";
import {
  actionDescribeMacHostsRequestSchema,
  type ActionDescribeMacHostsRequest,
} from "../models/action-describe-mac-hosts-request.js";
import {
  actionDescribeMacModificationTasksRequestSchema,
  type ActionDescribeMacModificationTasksRequest,
} from "../models/action-describe-mac-modification-tasks-request.js";
import {
  actionDescribeMovingAddressesRequestSchema,
  type ActionDescribeMovingAddressesRequest,
} from "../models/action-describe-moving-addresses-request.js";
import {
  actionDescribeNetworkInsightsAccessScopeAnalysesRequestSchema,
  type ActionDescribeNetworkInsightsAccessScopeAnalysesRequest,
} from "../models/action-describe-network-insights-access-scope-analyses-request.js";
import {
  actionDescribeNetworkInsightsAnalysesRequestSchema,
  type ActionDescribeNetworkInsightsAnalysesRequest,
} from "../models/action-describe-network-insights-analyses-request.js";
import {
  actionDescribeOutpostLagsRequestSchema,
  type ActionDescribeOutpostLagsRequest,
} from "../models/action-describe-outpost-lags-request.js";
import {
  actionDescribePrefixListsRequestSchema,
  type ActionDescribePrefixListsRequest,
} from "../models/action-describe-prefix-lists-request.js";
import {
  actionDescribePrincipalIdFormatRequestSchema,
  type ActionDescribePrincipalIdFormatRequest,
} from "../models/action-describe-principal-id-format-request.js";
import {
  actionDescribeReplaceRootVolumeTasksRequestSchema,
  type ActionDescribeReplaceRootVolumeTasksRequest,
} from "../models/action-describe-replace-root-volume-tasks-request.js";
import {
  actionDescribeReservedInstancesModificationsRequestSchema,
  type ActionDescribeReservedInstancesModificationsRequest,
} from "../models/action-describe-reserved-instances-modifications-request.js";
import {
  actionDescribeReservedInstancesOfferingsRequestSchema,
  type ActionDescribeReservedInstancesOfferingsRequest,
} from "../models/action-describe-reserved-instances-offerings-request.js";
import {
  actionDescribeReservedInstancesRequestSchema,
  type ActionDescribeReservedInstancesRequest,
} from "../models/action-describe-reserved-instances-request.js";
import {
  actionDescribeScheduledInstanceAvailabilityRequestSchema,
  type ActionDescribeScheduledInstanceAvailabilityRequest,
} from "../models/action-describe-scheduled-instance-availability-request.js";
import {
  actionDescribeScheduledInstancesRequestSchema,
  type ActionDescribeScheduledInstancesRequest,
} from "../models/action-describe-scheduled-instances-request.js";
import {
  actionDescribeSecondaryInterfacesRequestSchema,
  type ActionDescribeSecondaryInterfacesRequest,
} from "../models/action-describe-secondary-interfaces-request.js";
import {
  actionDescribeSecurityGroupReferencesRequestSchema,
  type ActionDescribeSecurityGroupReferencesRequest,
} from "../models/action-describe-security-group-references-request.js";
import {
  actionDescribeSecurityGroupRulesRequestSchema,
  type ActionDescribeSecurityGroupRulesRequest,
} from "../models/action-describe-security-group-rules-request.js";
import {
  actionDescribeSecurityGroupVpcAssociationsRequestSchema,
  type ActionDescribeSecurityGroupVpcAssociationsRequest,
} from "../models/action-describe-security-group-vpc-associations-request.js";
import {
  actionDescribeServiceLinkVirtualInterfacesRequestSchema,
  type ActionDescribeServiceLinkVirtualInterfacesRequest,
} from "../models/action-describe-service-link-virtual-interfaces-request.js";
import {
  actionDescribeSnapshotTierStatusRequestSchema,
  type ActionDescribeSnapshotTierStatusRequest,
} from "../models/action-describe-snapshot-tier-status-request.js";
import {
  actionDescribeSpotFleetInstancesRequestSchema,
  type ActionDescribeSpotFleetInstancesRequest,
} from "../models/action-describe-spot-fleet-instances-request.js";
import {
  actionDescribeSpotFleetRequestHistoryRequestSchema,
  type ActionDescribeSpotFleetRequestHistoryRequest,
} from "../models/action-describe-spot-fleet-request-history-request.js";
import {
  actionDescribeSpotPriceHistoryRequestSchema,
  type ActionDescribeSpotPriceHistoryRequest,
} from "../models/action-describe-spot-price-history-request.js";
import {
  actionDescribeStaleSecurityGroupsRequestSchema,
  type ActionDescribeStaleSecurityGroupsRequest,
} from "../models/action-describe-stale-security-groups-request.js";
import {
  actionDescribeStoreImageTasksRequestSchema,
  type ActionDescribeStoreImageTasksRequest,
} from "../models/action-describe-store-image-tasks-request.js";
import {
  actionDescribeTransitGatewayAttachmentsRequestSchema,
  type ActionDescribeTransitGatewayAttachmentsRequest,
} from "../models/action-describe-transit-gateway-attachments-request.js";
import {
  actionDescribeTrunkInterfaceAssociationsRequestSchema,
  type ActionDescribeTrunkInterfaceAssociationsRequest,
} from "../models/action-describe-trunk-interface-associations-request.js";
import {
  actionDescribeVerifiedAccessInstanceLoggingConfigurationsRequestSchema,
  type ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest,
} from "../models/action-describe-verified-access-instance-logging-configurations-request.js";
import {
  actionDescribeVolumeAttributeRequestSchema,
  type ActionDescribeVolumeAttributeRequest,
} from "../models/action-describe-volume-attribute-request.js";
import {
  actionDescribeVolumeStatusRequestSchema,
  type ActionDescribeVolumeStatusRequest,
} from "../models/action-describe-volume-status-request.js";
import {
  actionDescribeVolumesModificationsRequestSchema,
  type ActionDescribeVolumesModificationsRequest,
} from "../models/action-describe-volumes-modifications-request.js";
import {
  actionDescribeVpcAttributeRequestSchema,
  type ActionDescribeVpcAttributeRequest,
} from "../models/action-describe-vpc-attribute-request.js";
import {
  actionDescribeVpcBlockPublicAccessOptionsRequestSchema,
  type ActionDescribeVpcBlockPublicAccessOptionsRequest,
} from "../models/action-describe-vpc-block-public-access-options-request.js";
import {
  actionDescribeVpcEndpointAssociationsRequestSchema,
  type ActionDescribeVpcEndpointAssociationsRequest,
} from "../models/action-describe-vpc-endpoint-associations-request.js";
import {
  actionDescribeVpcEndpointServicePermissionsRequestSchema,
  type ActionDescribeVpcEndpointServicePermissionsRequest,
} from "../models/action-describe-vpc-endpoint-service-permissions-request.js";
import {
  actionDescribeVpcEndpointServicesRequestSchema,
  type ActionDescribeVpcEndpointServicesRequest,
} from "../models/action-describe-vpc-endpoint-services-request.js";
import {
  actionDetachClassicLinkVpcRequestSchema,
  type ActionDetachClassicLinkVpcRequest,
} from "../models/action-detach-classic-link-vpc-request.js";
import {
  actionDetachImageWatermarkRequestSchema,
  type ActionDetachImageWatermarkRequest,
} from "../models/action-detach-image-watermark-request.js";
import {
  actionDisableApplicationStatusCheckSuppressionRequestSchema,
  type ActionDisableApplicationStatusCheckSuppressionRequest,
} from "../models/action-disable-application-status-check-suppression-request.js";
import {
  actionDisableCapacityManagerRequestSchema,
  type ActionDisableCapacityManagerRequest,
} from "../models/action-disable-capacity-manager-request.js";
import {
  actionDisableFastLaunchRequestSchema,
  type ActionDisableFastLaunchRequest,
} from "../models/action-disable-fast-launch-request.js";
import {
  actionDisableImageBlockPublicAccessRequestSchema,
  type ActionDisableImageBlockPublicAccessRequest,
} from "../models/action-disable-image-block-public-access-request.js";
import {
  actionDisableImageDeprecationRequestSchema,
  type ActionDisableImageDeprecationRequest,
} from "../models/action-disable-image-deprecation-request.js";
import {
  actionDisableImageDeregistrationProtectionRequestSchema,
  type ActionDisableImageDeregistrationProtectionRequest,
} from "../models/action-disable-image-deregistration-protection-request.js";
import {
  actionDisableInstanceSqlHaStandbyDetectionsRequestSchema,
  type ActionDisableInstanceSqlHaStandbyDetectionsRequest,
} from "../models/action-disable-instance-sql-ha-standby-detections-request.js";
import {
  actionDisableIpamOrganizationAdminAccountRequestSchema,
  type ActionDisableIpamOrganizationAdminAccountRequest,
} from "../models/action-disable-ipam-organization-admin-account-request.js";
import {
  actionDisableSerialConsoleAccessRequestSchema,
  type ActionDisableSerialConsoleAccessRequest,
} from "../models/action-disable-serial-console-access-request.js";
import {
  actionDisableSnapshotBlockPublicAccessRequestSchema,
  type ActionDisableSnapshotBlockPublicAccessRequest,
} from "../models/action-disable-snapshot-block-public-access-request.js";
import {
  actionDisableVgwRoutePropagationRequestSchema,
  type ActionDisableVgwRoutePropagationRequest,
} from "../models/action-disable-vgw-route-propagation-request.js";
import {
  actionDisassociateAddressRequestSchema,
  type ActionDisassociateAddressRequest,
} from "../models/action-disassociate-address-request.js";
import {
  actionDisassociateCapacityReservationBillingOwnerRequestSchema,
  type ActionDisassociateCapacityReservationBillingOwnerRequest,
} from "../models/action-disassociate-capacity-reservation-billing-owner-request.js";
import {
  actionDisassociateEnclaveCertificateIamRoleRequestSchema,
  type ActionDisassociateEnclaveCertificateIamRoleRequest,
} from "../models/action-disassociate-enclave-certificate-iam-role-request.js";
import {
  actionDisassociateIamInstanceProfileRequestSchema,
  type ActionDisassociateIamInstanceProfileRequest,
} from "../models/action-disassociate-iam-instance-profile-request.js";
import {
  actionDisassociateNatGatewayAddressRequestSchema,
  type ActionDisassociateNatGatewayAddressRequest,
} from "../models/action-disassociate-nat-gateway-address-request.js";
import {
  actionDisassociateSecurityGroupVpcRequestSchema,
  type ActionDisassociateSecurityGroupVpcRequest,
} from "../models/action-disassociate-security-group-vpc-request.js";
import {
  actionDisassociateSubnetCidrBlockRequestSchema,
  type ActionDisassociateSubnetCidrBlockRequest,
} from "../models/action-disassociate-subnet-cidr-block-request.js";
import {
  actionDisassociateTrunkInterfaceRequestSchema,
  type ActionDisassociateTrunkInterfaceRequest,
} from "../models/action-disassociate-trunk-interface-request.js";
import {
  actionDisassociateVpcCidrBlockRequestSchema,
  type ActionDisassociateVpcCidrBlockRequest,
} from "../models/action-disassociate-vpc-cidr-block-request.js";
import {
  actionEnableApplicationStatusCheckSuppressionRequestSchema,
  type ActionEnableApplicationStatusCheckSuppressionRequest,
} from "../models/action-enable-application-status-check-suppression-request.js";
import {
  actionEnableCapacityManagerRequestSchema,
  type ActionEnableCapacityManagerRequest,
} from "../models/action-enable-capacity-manager-request.js";
import {
  actionEnableFastLaunchRequestSchema,
  type ActionEnableFastLaunchRequest,
} from "../models/action-enable-fast-launch-request.js";
import {
  actionEnableImageBlockPublicAccessRequestSchema,
  type ActionEnableImageBlockPublicAccessRequest,
} from "../models/action-enable-image-block-public-access-request.js";
import {
  actionEnableImageDeprecationRequestSchema,
  type ActionEnableImageDeprecationRequest,
} from "../models/action-enable-image-deprecation-request.js";
import {
  actionEnableImageDeregistrationProtectionRequestSchema,
  type ActionEnableImageDeregistrationProtectionRequest,
} from "../models/action-enable-image-deregistration-protection-request.js";
import {
  actionEnableInstanceSqlHaStandbyDetectionsRequestSchema,
  type ActionEnableInstanceSqlHaStandbyDetectionsRequest,
} from "../models/action-enable-instance-sql-ha-standby-detections-request.js";
import {
  actionEnableIpamOrganizationAdminAccountRequestSchema,
  type ActionEnableIpamOrganizationAdminAccountRequest,
} from "../models/action-enable-ipam-organization-admin-account-request.js";
import {
  actionEnableReachabilityAnalyzerOrganizationSharingRequestSchema,
  type ActionEnableReachabilityAnalyzerOrganizationSharingRequest,
} from "../models/action-enable-reachability-analyzer-organization-sharing-request.js";
import {
  actionEnableSerialConsoleAccessRequestSchema,
  type ActionEnableSerialConsoleAccessRequest,
} from "../models/action-enable-serial-console-access-request.js";
import {
  actionEnableSnapshotBlockPublicAccessRequestSchema,
  type ActionEnableSnapshotBlockPublicAccessRequest,
} from "../models/action-enable-snapshot-block-public-access-request.js";
import {
  actionEnableVgwRoutePropagationRequestSchema,
  type ActionEnableVgwRoutePropagationRequest,
} from "../models/action-enable-vgw-route-propagation-request.js";
import {
  actionEnableVolumeIoRequestSchema,
  type ActionEnableVolumeIoRequest,
} from "../models/action-enable-volume-io-request.js";
import {
  actionExportClientVpnClientCertificateRevocationListRequestSchema,
  type ActionExportClientVpnClientCertificateRevocationListRequest,
} from "../models/action-export-client-vpn-client-certificate-revocation-list-request.js";
import {
  actionExportClientVpnClientConfigurationRequestSchema,
  type ActionExportClientVpnClientConfigurationRequest,
} from "../models/action-export-client-vpn-client-configuration-request.js";
import {
  actionExportVerifiedAccessInstanceClientConfigurationRequestSchema,
  type ActionExportVerifiedAccessInstanceClientConfigurationRequest,
} from "../models/action-export-verified-access-instance-client-configuration-request.js";
import {
  actionGetActiveVpnTunnelStatusRequestSchema,
  type ActionGetActiveVpnTunnelStatusRequest,
} from "../models/action-get-active-vpn-tunnel-status-request.js";
import {
  actionGetAssociatedEnclaveCertificateIamRolesRequestSchema,
  type ActionGetAssociatedEnclaveCertificateIamRolesRequest,
} from "../models/action-get-associated-enclave-certificate-iam-roles-request.js";
import {
  actionGetAssociatedIpv6PoolCidrsRequestSchema,
  type ActionGetAssociatedIpv6PoolCidrsRequest,
} from "../models/action-get-associated-ipv6-pool-cidrs-request.js";
import {
  actionGetAwsNetworkPerformanceDataRequestSchema,
  type ActionGetAwsNetworkPerformanceDataRequest,
} from "../models/action-get-aws-network-performance-data-request.js";
import {
  actionGetCapacityManagerAttributesRequestSchema,
  type ActionGetCapacityManagerAttributesRequest,
} from "../models/action-get-capacity-manager-attributes-request.js";
import {
  actionGetCapacityManagerMetricDataRequestSchema,
  type ActionGetCapacityManagerMetricDataRequest,
} from "../models/action-get-capacity-manager-metric-data-request.js";
import {
  actionGetCapacityManagerMetricDimensionsRequestSchema,
  type ActionGetCapacityManagerMetricDimensionsRequest,
} from "../models/action-get-capacity-manager-metric-dimensions-request.js";
import {
  actionGetCapacityManagerMonitoredTagKeysRequestSchema,
  type ActionGetCapacityManagerMonitoredTagKeysRequest,
} from "../models/action-get-capacity-manager-monitored-tag-keys-request.js";
import {
  actionGetCapacityManagerSupportabilityScoresRequestSchema,
  type ActionGetCapacityManagerSupportabilityScoresRequest,
} from "../models/action-get-capacity-manager-supportability-scores-request.js";
import {
  actionGetCapacityReservationUsageRequestSchema,
  type ActionGetCapacityReservationUsageRequest,
} from "../models/action-get-capacity-reservation-usage-request.js";
import {
  actionGetCoipPoolUsageRequestSchema,
  type ActionGetCoipPoolUsageRequest,
} from "../models/action-get-coip-pool-usage-request.js";
import {
  actionGetConsoleOutputRequestSchema,
  type ActionGetConsoleOutputRequest,
} from "../models/action-get-console-output-request.js";
import {
  actionGetConsoleScreenshotRequestSchema,
  type ActionGetConsoleScreenshotRequest,
} from "../models/action-get-console-screenshot-request.js";
import {
  actionGetDeclarativePoliciesReportSummaryRequestSchema,
  type ActionGetDeclarativePoliciesReportSummaryRequest,
} from "../models/action-get-declarative-policies-report-summary-request.js";
import {
  actionGetDefaultCreditSpecificationRequestSchema,
  type ActionGetDefaultCreditSpecificationRequest,
} from "../models/action-get-default-credit-specification-request.js";
import {
  actionGetEnabledIpamPolicyRequestSchema,
  type ActionGetEnabledIpamPolicyRequest,
} from "../models/action-get-enabled-ipam-policy-request.js";
import {
  actionGetFlowLogsIntegrationTemplateRequestSchema,
  type ActionGetFlowLogsIntegrationTemplateRequest,
} from "../models/action-get-flow-logs-integration-template-request.js";
import {
  actionGetGroupsForCapacityReservationRequestSchema,
  type ActionGetGroupsForCapacityReservationRequest,
} from "../models/action-get-groups-for-capacity-reservation-request.js";
import {
  actionGetHostReservationPurchasePreviewRequestSchema,
  type ActionGetHostReservationPurchasePreviewRequest,
} from "../models/action-get-host-reservation-purchase-preview-request.js";
import {
  actionGetImageAncestryRequestSchema,
  type ActionGetImageAncestryRequest,
} from "../models/action-get-image-ancestry-request.js";
import {
  actionGetImageBlockPublicAccessStateRequestSchema,
  type ActionGetImageBlockPublicAccessStateRequest,
} from "../models/action-get-image-block-public-access-state-request.js";
import {
  actionGetImageFindingsRequestSchema,
  type ActionGetImageFindingsRequest,
} from "../models/action-get-image-findings-request.js";
import {
  actionGetInstanceMetadataDefaultsRequestSchema,
  type ActionGetInstanceMetadataDefaultsRequest,
} from "../models/action-get-instance-metadata-defaults-request.js";
import {
  actionGetInstanceTpmEkPubRequestSchema,
  type ActionGetInstanceTpmEkPubRequest,
} from "../models/action-get-instance-tpm-ek-pub-request.js";
import {
  actionGetInstanceTypesFromInstanceRequirementsRequestSchema,
  type ActionGetInstanceTypesFromInstanceRequirementsRequest,
} from "../models/action-get-instance-types-from-instance-requirements-request.js";
import {
  actionGetInstanceUefiDataRequestSchema,
  type ActionGetInstanceUefiDataRequest,
} from "../models/action-get-instance-uefi-data-request.js";
import {
  actionGetIpamAddressHistoryRequestSchema,
  type ActionGetIpamAddressHistoryRequest,
} from "../models/action-get-ipam-address-history-request.js";
import {
  actionGetIpamDiscoveredAccountsRequestSchema,
  type ActionGetIpamDiscoveredAccountsRequest,
} from "../models/action-get-ipam-discovered-accounts-request.js";
import {
  actionGetIpamDiscoveredPublicAddressesRequestSchema,
  type ActionGetIpamDiscoveredPublicAddressesRequest,
} from "../models/action-get-ipam-discovered-public-addresses-request.js";
import {
  actionGetIpamDiscoveredResourceCidrsRequestSchema,
  type ActionGetIpamDiscoveredResourceCidrsRequest,
} from "../models/action-get-ipam-discovered-resource-cidrs-request.js";
import {
  actionGetIpamDiscoveredRoutesRequestSchema,
  type ActionGetIpamDiscoveredRoutesRequest,
} from "../models/action-get-ipam-discovered-routes-request.js";
import {
  actionGetIpamInternetRegistryAssociationAsnsRequestSchema,
  type ActionGetIpamInternetRegistryAssociationAsnsRequest,
} from "../models/action-get-ipam-internet-registry-association-asns-request.js";
import {
  actionGetIpamInternetRegistryAssociationCidrsRequestSchema,
  type ActionGetIpamInternetRegistryAssociationCidrsRequest,
} from "../models/action-get-ipam-internet-registry-association-cidrs-request.js";
import {
  actionGetIpamPolicyAllocationRulesRequestSchema,
  type ActionGetIpamPolicyAllocationRulesRequest,
} from "../models/action-get-ipam-policy-allocation-rules-request.js";
import {
  actionGetIpamPolicyOrganizationTargetsRequestSchema,
  type ActionGetIpamPolicyOrganizationTargetsRequest,
} from "../models/action-get-ipam-policy-organization-targets-request.js";
import {
  actionGetIpamPoolCidrsRequestSchema,
  type ActionGetIpamPoolCidrsRequest,
} from "../models/action-get-ipam-pool-cidrs-request.js";
import {
  actionGetIpamPrefixListResolverRulesRequestSchema,
  type ActionGetIpamPrefixListResolverRulesRequest,
} from "../models/action-get-ipam-prefix-list-resolver-rules-request.js";
import {
  actionGetIpamPrefixListResolverVersionEntriesRequestSchema,
  type ActionGetIpamPrefixListResolverVersionEntriesRequest,
} from "../models/action-get-ipam-prefix-list-resolver-version-entries-request.js";
import {
  actionGetIpamPrefixListResolverVersionsRequestSchema,
  type ActionGetIpamPrefixListResolverVersionsRequest,
} from "../models/action-get-ipam-prefix-list-resolver-versions-request.js";
import {
  actionGetIpamResourceCidrsRequestSchema,
  type ActionGetIpamResourceCidrsRequest,
} from "../models/action-get-ipam-resource-cidrs-request.js";
import {
  actionGetIpamRouteOriginAuthorizationsRequestSchema,
  type ActionGetIpamRouteOriginAuthorizationsRequest,
} from "../models/action-get-ipam-route-origin-authorizations-request.js";
import {
  actionGetIpamRouteProtectionFindingsRequestSchema,
  type ActionGetIpamRouteProtectionFindingsRequest,
} from "../models/action-get-ipam-route-protection-findings-request.js";
import {
  actionGetIpamRoutingPolicyRegistrationDeltasRequestSchema,
  type ActionGetIpamRoutingPolicyRegistrationDeltasRequest,
} from "../models/action-get-ipam-routing-policy-registration-deltas-request.js";
import {
  actionGetLaunchTemplateDataRequestSchema,
  type ActionGetLaunchTemplateDataRequest,
} from "../models/action-get-launch-template-data-request.js";
import {
  actionGetManagedPrefixListAssociationsRequestSchema,
  type ActionGetManagedPrefixListAssociationsRequest,
} from "../models/action-get-managed-prefix-list-associations-request.js";
import {
  actionGetManagedPrefixListEntriesRequestSchema,
  type ActionGetManagedPrefixListEntriesRequest,
} from "../models/action-get-managed-prefix-list-entries-request.js";
import {
  actionGetManagedResourceVisibilityRequestSchema,
  type ActionGetManagedResourceVisibilityRequest,
} from "../models/action-get-managed-resource-visibility-request.js";
import {
  actionGetNetworkInsightsAccessScopeAnalysisFindingsRequestSchema,
  type ActionGetNetworkInsightsAccessScopeAnalysisFindingsRequest,
} from "../models/action-get-network-insights-access-scope-analysis-findings-request.js";
import {
  actionGetNetworkInsightsAccessScopeContentRequestSchema,
  type ActionGetNetworkInsightsAccessScopeContentRequest,
} from "../models/action-get-network-insights-access-scope-content-request.js";
import {
  actionGetPasswordDataRequestSchema,
  type ActionGetPasswordDataRequest,
} from "../models/action-get-password-data-request.js";
import {
  actionGetReservedInstancesExchangeQuoteRequestSchema,
  type ActionGetReservedInstancesExchangeQuoteRequest,
} from "../models/action-get-reserved-instances-exchange-quote-request.js";
import {
  actionGetRouteServerAssociationsRequestSchema,
  type ActionGetRouteServerAssociationsRequest,
} from "../models/action-get-route-server-associations-request.js";
import {
  actionGetRouteServerRoutingDatabaseRequestSchema,
  type ActionGetRouteServerRoutingDatabaseRequest,
} from "../models/action-get-route-server-routing-database-request.js";
import {
  actionGetSerialConsoleAccessStatusRequestSchema,
  type ActionGetSerialConsoleAccessStatusRequest,
} from "../models/action-get-serial-console-access-status-request.js";
import {
  actionGetSnapshotBlockPublicAccessStateRequestSchema,
  type ActionGetSnapshotBlockPublicAccessStateRequest,
} from "../models/action-get-snapshot-block-public-access-state-request.js";
import {
  actionGetSpotPlacementScoresRequestSchema,
  type ActionGetSpotPlacementScoresRequest,
} from "../models/action-get-spot-placement-scores-request.js";
import {
  actionGetTransitGatewayAttachmentNatConfigurationRequestSchema,
  type ActionGetTransitGatewayAttachmentNatConfigurationRequest,
} from "../models/action-get-transit-gateway-attachment-nat-configuration-request.js";
import {
  actionGetTransitGatewayAttachmentPropagationsRequestSchema,
  type ActionGetTransitGatewayAttachmentPropagationsRequest,
} from "../models/action-get-transit-gateway-attachment-propagations-request.js";
import {
  actionGetTransitGatewayPolicyTableAssociationsRequestSchema,
  type ActionGetTransitGatewayPolicyTableAssociationsRequest,
} from "../models/action-get-transit-gateway-policy-table-associations-request.js";
import {
  actionGetTransitGatewayRouteTableAssociationsRequestSchema,
  type ActionGetTransitGatewayRouteTableAssociationsRequest,
} from "../models/action-get-transit-gateway-route-table-associations-request.js";
import {
  actionGetVerifiedAccessEndpointPolicyRequestSchema,
  type ActionGetVerifiedAccessEndpointPolicyRequest,
} from "../models/action-get-verified-access-endpoint-policy-request.js";
import {
  actionGetVerifiedAccessEndpointTargetsRequestSchema,
  type ActionGetVerifiedAccessEndpointTargetsRequest,
} from "../models/action-get-verified-access-endpoint-targets-request.js";
import {
  actionGetVerifiedAccessGroupPolicyRequestSchema,
  type ActionGetVerifiedAccessGroupPolicyRequest,
} from "../models/action-get-verified-access-group-policy-request.js";
import {
  actionGetVpcResourcesBlockingEncryptionEnforcementRequestSchema,
  type ActionGetVpcResourcesBlockingEncryptionEnforcementRequest,
} from "../models/action-get-vpc-resources-blocking-encryption-enforcement-request.js";
import {
  actionGetVpnConnectionDeviceSampleConfigurationRequestSchema,
  type ActionGetVpnConnectionDeviceSampleConfigurationRequest,
} from "../models/action-get-vpn-connection-device-sample-configuration-request.js";
import {
  actionGetVpnConnectionDeviceTypesRequestSchema,
  type ActionGetVpnConnectionDeviceTypesRequest,
} from "../models/action-get-vpn-connection-device-types-request.js";
import {
  actionGetVpnTunnelReplacementStatusRequestSchema,
  type ActionGetVpnTunnelReplacementStatusRequest,
} from "../models/action-get-vpn-tunnel-replacement-status-request.js";
import {
  actionImportClientVpnClientCertificateRevocationListRequestSchema,
  type ActionImportClientVpnClientCertificateRevocationListRequest,
} from "../models/action-import-client-vpn-client-certificate-revocation-list-request.js";
import {
  actionLockSnapshotRequestSchema,
  type ActionLockSnapshotRequest,
} from "../models/action-lock-snapshot-request.js";
import {
  actionModifyAccountVpcEncryptionControlRequestSchema,
  type ActionModifyAccountVpcEncryptionControlRequest,
} from "../models/action-modify-account-vpc-encryption-control-request.js";
import {
  actionModifyAddressAttributeRequestSchema,
  type ActionModifyAddressAttributeRequest,
} from "../models/action-modify-address-attribute-request.js";
import {
  actionModifyAvailabilityZoneGroupRequestSchema,
  type ActionModifyAvailabilityZoneGroupRequest,
} from "../models/action-modify-availability-zone-group-request.js";
import {
  actionModifyDefaultCreditSpecificationRequestSchema,
  type ActionModifyDefaultCreditSpecificationRequest,
} from "../models/action-modify-default-credit-specification-request.js";
import {
  actionModifyHostsRequestSchema,
  type ActionModifyHostsRequest,
} from "../models/action-modify-hosts-request.js";
import {
  actionModifyIdFormatRequestSchema,
  type ActionModifyIdFormatRequest,
} from "../models/action-modify-id-format-request.js";
import {
  actionModifyIdentityIdFormatRequestSchema,
  type ActionModifyIdentityIdFormatRequest,
} from "../models/action-modify-identity-id-format-request.js";
import {
  actionModifyInstanceCapacityReservationAttributesRequestSchema,
  type ActionModifyInstanceCapacityReservationAttributesRequest,
} from "../models/action-modify-instance-capacity-reservation-attributes-request.js";
import {
  actionModifyInstanceCpuOptionsRequestSchema,
  type ActionModifyInstanceCpuOptionsRequest,
} from "../models/action-modify-instance-cpu-options-request.js";
import {
  actionModifyInstanceCreditSpecificationRequestSchema,
  type ActionModifyInstanceCreditSpecificationRequest,
} from "../models/action-modify-instance-credit-specification-request.js";
import {
  actionModifyInstanceEventStartTimeRequestSchema,
  type ActionModifyInstanceEventStartTimeRequest,
} from "../models/action-modify-instance-event-start-time-request.js";
import {
  actionModifyInstanceMaintenanceOptionsRequestSchema,
  type ActionModifyInstanceMaintenanceOptionsRequest,
} from "../models/action-modify-instance-maintenance-options-request.js";
import {
  actionModifyInstanceMetadataDefaultsRequestSchema,
  type ActionModifyInstanceMetadataDefaultsRequest,
} from "../models/action-modify-instance-metadata-defaults-request.js";
import {
  actionModifyInstanceMetadataOptionsRequestSchema,
  type ActionModifyInstanceMetadataOptionsRequest,
} from "../models/action-modify-instance-metadata-options-request.js";
import {
  actionModifyInstanceNetworkPerformanceOptionsRequestSchema,
  type ActionModifyInstanceNetworkPerformanceOptionsRequest,
} from "../models/action-modify-instance-network-performance-options-request.js";
import {
  actionModifyInstancePlacementRequestSchema,
  type ActionModifyInstancePlacementRequest,
} from "../models/action-modify-instance-placement-request.js";
import {
  actionModifyIpamPolicyAllocationRulesRequestSchema,
  type ActionModifyIpamPolicyAllocationRulesRequest,
} from "../models/action-modify-ipam-policy-allocation-rules-request.js";
import {
  actionModifyIpamResourceCidrRequestSchema,
  type ActionModifyIpamResourceCidrRequest,
} from "../models/action-modify-ipam-resource-cidr-request.js";
import {
  actionModifyManagedResourceVisibilityRequestSchema,
  type ActionModifyManagedResourceVisibilityRequest,
} from "../models/action-modify-managed-resource-visibility-request.js";
import {
  actionModifyPrivateDnsNameOptionsRequestSchema,
  type ActionModifyPrivateDnsNameOptionsRequest,
} from "../models/action-modify-private-dns-name-options-request.js";
import {
  actionModifyPublicIpDnsNameOptionsRequestSchema,
  type ActionModifyPublicIpDnsNameOptionsRequest,
} from "../models/action-modify-public-ip-dns-name-options-request.js";
import {
  actionModifyReservedInstancesRequestSchema,
  type ActionModifyReservedInstancesRequest,
} from "../models/action-modify-reserved-instances-request.js";
import {
  actionModifySecurityGroupRulesRequestSchema,
  type ActionModifySecurityGroupRulesRequest,
} from "../models/action-modify-security-group-rules-request.js";
import {
  actionModifySnapshotTierRequestSchema,
  type ActionModifySnapshotTierRequest,
} from "../models/action-modify-snapshot-tier-request.js";
import {
  actionModifySubnetAttributeRequestSchema,
  type ActionModifySubnetAttributeRequest,
} from "../models/action-modify-subnet-attribute-request.js";
import {
  actionModifyTrafficMirrorFilterNetworkServicesRequestSchema,
  type ActionModifyTrafficMirrorFilterNetworkServicesRequest,
} from "../models/action-modify-traffic-mirror-filter-network-services-request.js";
import {
  actionModifyTransitGatewayAttachmentNatConfigurationRequestSchema,
  type ActionModifyTransitGatewayAttachmentNatConfigurationRequest,
} from "../models/action-modify-transit-gateway-attachment-nat-configuration-request.js";
import {
  actionModifyVerifiedAccessEndpointPolicyRequestSchema,
  type ActionModifyVerifiedAccessEndpointPolicyRequest,
} from "../models/action-modify-verified-access-endpoint-policy-request.js";
import {
  actionModifyVerifiedAccessGroupPolicyRequestSchema,
  type ActionModifyVerifiedAccessGroupPolicyRequest,
} from "../models/action-modify-verified-access-group-policy-request.js";
import {
  actionModifyVerifiedAccessInstanceLoggingConfigurationRequestSchema,
  type ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest,
} from "../models/action-modify-verified-access-instance-logging-configuration-request.js";
import {
  actionModifyVolumeAttributeRequestSchema,
  type ActionModifyVolumeAttributeRequest,
} from "../models/action-modify-volume-attribute-request.js";
import {
  actionModifyVpcAttributeRequestSchema,
  type ActionModifyVpcAttributeRequest,
} from "../models/action-modify-vpc-attribute-request.js";
import {
  actionModifyVpcBlockPublicAccessOptionsRequestSchema,
  type ActionModifyVpcBlockPublicAccessOptionsRequest,
} from "../models/action-modify-vpc-block-public-access-options-request.js";
import {
  actionModifyVpcEndpointPayerResponsibilityRequestSchema,
  type ActionModifyVpcEndpointPayerResponsibilityRequest,
} from "../models/action-modify-vpc-endpoint-payer-responsibility-request.js";
import {
  actionModifyVpcEndpointServicePayerResponsibilityRequestSchema,
  type ActionModifyVpcEndpointServicePayerResponsibilityRequest,
} from "../models/action-modify-vpc-endpoint-service-payer-responsibility-request.js";
import {
  actionModifyVpcEndpointServicePermissionsRequestSchema,
  type ActionModifyVpcEndpointServicePermissionsRequest,
} from "../models/action-modify-vpc-endpoint-service-permissions-request.js";
import {
  actionModifyVpcPeeringConnectionOptionsRequestSchema,
  type ActionModifyVpcPeeringConnectionOptionsRequest,
} from "../models/action-modify-vpc-peering-connection-options-request.js";
import {
  actionModifyVpcTenancyRequestSchema,
  type ActionModifyVpcTenancyRequest,
} from "../models/action-modify-vpc-tenancy-request.js";
import {
  actionModifyVpnConnectionOptionsRequestSchema,
  type ActionModifyVpnConnectionOptionsRequest,
} from "../models/action-modify-vpn-connection-options-request.js";
import {
  actionModifyVpnTunnelCertificateRequestSchema,
  type ActionModifyVpnTunnelCertificateRequest,
} from "../models/action-modify-vpn-tunnel-certificate-request.js";
import {
  actionModifyVpnTunnelOptionsRequestSchema,
  type ActionModifyVpnTunnelOptionsRequest,
} from "../models/action-modify-vpn-tunnel-options-request.js";
import {
  actionMonitorInstancesRequestSchema,
  type ActionMonitorInstancesRequest,
} from "../models/action-monitor-instances-request.js";
import {
  actionMoveAddressToVpcRequestSchema,
  type ActionMoveAddressToVpcRequest,
} from "../models/action-move-address-to-vpc-request.js";
import {
  actionMoveByoipCidrToIpamRequestSchema,
  type ActionMoveByoipCidrToIpamRequest,
} from "../models/action-move-byoip-cidr-to-ipam-request.js";
import {
  actionMoveCapacityReservationInstancesRequestSchema,
  type ActionMoveCapacityReservationInstancesRequest,
} from "../models/action-move-capacity-reservation-instances-request.js";
import {
  actionProvisionByoipCidrRequestSchema,
  type ActionProvisionByoipCidrRequest,
} from "../models/action-provision-byoip-cidr-request.js";
import {
  actionProvisionIpamByoasnRequestSchema,
  type ActionProvisionIpamByoasnRequest,
} from "../models/action-provision-ipam-byoasn-request.js";
import {
  actionProvisionIpamPoolCidrRequestSchema,
  type ActionProvisionIpamPoolCidrRequest,
} from "../models/action-provision-ipam-pool-cidr-request.js";
import {
  actionProvisionPublicIpv4PoolCidrRequestSchema,
  type ActionProvisionPublicIpv4PoolCidrRequest,
} from "../models/action-provision-public-ipv4-pool-cidr-request.js";
import {
  actionPurchaseCapacityBlockExtensionRequestSchema,
  type ActionPurchaseCapacityBlockExtensionRequest,
} from "../models/action-purchase-capacity-block-extension-request.js";
import {
  actionPurchaseCapacityBlockRequestSchema,
  type ActionPurchaseCapacityBlockRequest,
} from "../models/action-purchase-capacity-block-request.js";
import {
  actionPurchaseHostReservationRequestSchema,
  type ActionPurchaseHostReservationRequest,
} from "../models/action-purchase-host-reservation-request.js";
import {
  actionPurchaseReservedInstancesOfferingRequestSchema,
  type ActionPurchaseReservedInstancesOfferingRequest,
} from "../models/action-purchase-reserved-instances-offering-request.js";
import {
  actionPurchaseScheduledInstancesRequestSchema,
  type ActionPurchaseScheduledInstancesRequest,
} from "../models/action-purchase-scheduled-instances-request.js";
import {
  actionRebootInstancesRequestSchema,
  type ActionRebootInstancesRequest,
} from "../models/action-reboot-instances-request.js";
import {
  actionRegisterTransitGatewayMulticastGroupMembersRequestSchema,
  type ActionRegisterTransitGatewayMulticastGroupMembersRequest,
} from "../models/action-register-transit-gateway-multicast-group-members-request.js";
import {
  actionRegisterTransitGatewayMulticastGroupSourcesRequestSchema,
  type ActionRegisterTransitGatewayMulticastGroupSourcesRequest,
} from "../models/action-register-transit-gateway-multicast-group-sources-request.js";
import {
  actionRejectCapacityReservationBillingOwnershipRequestSchema,
  type ActionRejectCapacityReservationBillingOwnershipRequest,
} from "../models/action-reject-capacity-reservation-billing-ownership-request.js";
import {
  actionReleaseAddressRequestSchema,
  type ActionReleaseAddressRequest,
} from "../models/action-release-address-request.js";
import {
  actionReleaseHostsRequestSchema,
  type ActionReleaseHostsRequest,
} from "../models/action-release-hosts-request.js";
import {
  actionReleaseIpamPoolAllocationRequestSchema,
  type ActionReleaseIpamPoolAllocationRequest,
} from "../models/action-release-ipam-pool-allocation-request.js";
import {
  actionReplaceIamInstanceProfileAssociationRequestSchema,
  type ActionReplaceIamInstanceProfileAssociationRequest,
} from "../models/action-replace-iam-instance-profile-association-request.js";
import {
  actionReplaceImageCriteriaInAllowedImagesSettingsRequestSchema,
  type ActionReplaceImageCriteriaInAllowedImagesSettingsRequest,
} from "../models/action-replace-image-criteria-in-allowed-images-settings-request.js";
import {
  actionReplaceImageInstanceTypeSpecificationRequestSchema,
  type ActionReplaceImageInstanceTypeSpecificationRequest,
} from "../models/action-replace-image-instance-type-specification-request.js";
import {
  actionReplaceNetworkAclAssociationRequestSchema,
  type ActionReplaceNetworkAclAssociationRequest,
} from "../models/action-replace-network-acl-association-request.js";
import {
  actionReplaceNetworkAclEntryRequestSchema,
  type ActionReplaceNetworkAclEntryRequest,
} from "../models/action-replace-network-acl-entry-request.js";
import {
  actionReplaceRouteRequestSchema,
  type ActionReplaceRouteRequest,
} from "../models/action-replace-route-request.js";
import {
  actionReplaceRouteTableAssociationRequestSchema,
  type ActionReplaceRouteTableAssociationRequest,
} from "../models/action-replace-route-table-association-request.js";
import {
  actionReplaceTransitGatewayRouteRequestSchema,
  type ActionReplaceTransitGatewayRouteRequest,
} from "../models/action-replace-transit-gateway-route-request.js";
import {
  actionReplaceVpnTunnelRequestSchema,
  type ActionReplaceVpnTunnelRequest,
} from "../models/action-replace-vpn-tunnel-request.js";
import {
  actionReportInstanceStatusRequestSchema,
  type ActionReportInstanceStatusRequest,
} from "../models/action-report-instance-status-request.js";
import {
  actionRequestSpotFleetRequestSchema,
  type ActionRequestSpotFleetRequest,
} from "../models/action-request-spot-fleet-request.js";
import {
  actionRequestSpotInstancesRequestSchema,
  type ActionRequestSpotInstancesRequest,
} from "../models/action-request-spot-instances-request.js";
import {
  actionResetAddressAttributeRequestSchema,
  type ActionResetAddressAttributeRequest,
} from "../models/action-reset-address-attribute-request.js";
import {
  actionRestoreAddressToClassicRequestSchema,
  type ActionRestoreAddressToClassicRequest,
} from "../models/action-restore-address-to-classic-request.js";
import {
  actionRestoreManagedPrefixListVersionRequestSchema,
  type ActionRestoreManagedPrefixListVersionRequest,
} from "../models/action-restore-managed-prefix-list-version-request.js";
import {
  actionRestoreSnapshotTierRequestSchema,
  type ActionRestoreSnapshotTierRequest,
} from "../models/action-restore-snapshot-tier-request.js";
import {
  actionRevokeClientVpnIngressRequestSchema,
  type ActionRevokeClientVpnIngressRequest,
} from "../models/action-revoke-client-vpn-ingress-request.js";
import {
  actionRevokeSecurityGroupEgressRequestSchema,
  type ActionRevokeSecurityGroupEgressRequest,
} from "../models/action-revoke-security-group-egress-request.js";
import {
  actionRevokeSecurityGroupIngressRequestSchema,
  type ActionRevokeSecurityGroupIngressRequest,
} from "../models/action-revoke-security-group-ingress-request.js";
import {
  actionRunScheduledInstancesRequestSchema,
  type ActionRunScheduledInstancesRequest,
} from "../models/action-run-scheduled-instances-request.js";
import {
  actionSearchTransitGatewayMulticastGroupsRequestSchema,
  type ActionSearchTransitGatewayMulticastGroupsRequest,
} from "../models/action-search-transit-gateway-multicast-groups-request.js";
import {
  actionSendDiagnosticInterruptRequestSchema,
  type ActionSendDiagnosticInterruptRequest,
} from "../models/action-send-diagnostic-interrupt-request.js";
import {
  actionStartNetworkInsightsAccessScopeAnalysisRequestSchema,
  type ActionStartNetworkInsightsAccessScopeAnalysisRequest,
} from "../models/action-start-network-insights-access-scope-analysis-request.js";
import {
  actionStartNetworkInsightsAnalysisRequestSchema,
  type ActionStartNetworkInsightsAnalysisRequest,
} from "../models/action-start-network-insights-analysis-request.js";
import {
  actionStartVpcEndpointServicePrivateDnsVerificationRequestSchema,
  type ActionStartVpcEndpointServicePrivateDnsVerificationRequest,
} from "../models/action-start-vpc-endpoint-service-private-dns-verification-request.js";
import {
  actionTerminateClientVpnConnectionsRequestSchema,
  type ActionTerminateClientVpnConnectionsRequest,
} from "../models/action-terminate-client-vpn-connections-request.js";
import {
  actionTerminateInstancesRequestSchema,
  type ActionTerminateInstancesRequest,
} from "../models/action-terminate-instances-request.js";
import {
  actionUnassignIpv6AddressesRequestSchema,
  type ActionUnassignIpv6AddressesRequest,
} from "../models/action-unassign-ipv6-addresses-request.js";
import {
  actionUnassignPrivateIpAddressesRequestSchema,
  type ActionUnassignPrivateIpAddressesRequest,
} from "../models/action-unassign-private-ip-addresses-request.js";
import {
  actionUnassignPrivateNatGatewayAddressRequestSchema,
  type ActionUnassignPrivateNatGatewayAddressRequest,
} from "../models/action-unassign-private-nat-gateway-address-request.js";
import {
  actionUnlockSnapshotRequestSchema,
  type ActionUnlockSnapshotRequest,
} from "../models/action-unlock-snapshot-request.js";
import {
  actionUnmonitorInstancesRequestSchema,
  type ActionUnmonitorInstancesRequest,
} from "../models/action-unmonitor-instances-request.js";
import {
  actionUpdateCapacityManagerMonitoredTagKeysRequestSchema,
  type ActionUpdateCapacityManagerMonitoredTagKeysRequest,
} from "../models/action-update-capacity-manager-monitored-tag-keys-request.js";
import {
  actionUpdateCapacityManagerOrganizationsAccessRequestSchema,
  type ActionUpdateCapacityManagerOrganizationsAccessRequest,
} from "../models/action-update-capacity-manager-organizations-access-request.js";
import {
  actionUpdateInterruptibleCapacityReservationAllocationRequestSchema,
  type ActionUpdateInterruptibleCapacityReservationAllocationRequest,
} from "../models/action-update-interruptible-capacity-reservation-allocation-request.js";
import {
  actionUpdateSecurityGroupRuleDescriptionsEgressRequestSchema,
  type ActionUpdateSecurityGroupRuleDescriptionsEgressRequest,
} from "../models/action-update-security-group-rule-descriptions-egress-request.js";
import {
  actionUpdateSecurityGroupRuleDescriptionsIngressRequestSchema,
  type ActionUpdateSecurityGroupRuleDescriptionsIngressRequest,
} from "../models/action-update-security-group-rule-descriptions-ingress-request.js";
import {
  actionValidateSecurityGroupQuotasForInterfaceRequestSchema,
  type ActionValidateSecurityGroupQuotasForInterfaceRequest,
} from "../models/action-validate-security-group-quotas-for-interface-request.js";
import {
  actionWithdrawByoipCidrRequestSchema,
  type ActionWithdrawByoipCidrRequest,
} from "../models/action-withdraw-byoip-cidr-request.js";
import {
  xAmzTargetSendSshPublicKeySchema,
  type XAmzTargetSendSshPublicKey,
} from "../models/xamz-target-send-ssh-public-key.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Capacity Reservation Billing Ownership
   *
   * @remarks
   * Accepts a request to assign billing of the available capacity of a shared Capacity Reservation
   * to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity
   * Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptCapacityReservationBillingOwnership(
    request: Operations.AcceptCapacityReservationBillingOwnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptCapacityReservationBillingOwnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAcceptCapacityReservationBillingOwnershipRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Accept Reserved Instances Exchange Quote
   *
   * @remarks
   * Accepts the Convertible Reserved Instance exchange quote described in the
   * GetReservedInstancesExchangeQuote call.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptReservedInstancesExchangeQuote(
    request: Operations.AcceptReservedInstancesExchangeQuoteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptReservedInstancesExchangeQuote"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAcceptReservedInstancesExchangeQuoteRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Advertise Byoip Cidr
   *
   * @remarks
   * Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web
   * Services resources through bring your own IP addresses (BYOIP). You can perform this operation
   * at most once every 10 seconds, even if you specify different address ranges each time. We
   * recommend that you stop advertising the BYOIP CIDR from other locations when you advertise it
   * from Amazon Web Services. To minimize down time, you can configure your Amazon Web Services
   * resources to use an address from a BYOIP CIDR before it is advertised, and then simultaneously
   * stop advertising it from the current location and start advertising it through Amazon Web
   * Services. It can take a few minutes before traffic to the specified addresses starts routing to
   * Amazon Web Services because of BGP propagation delays.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  advertiseByoipCidr(
    request: Operations.AdvertiseByoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AdvertiseByoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAdvertiseByoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Allocate Address
   *
   * @remarks
   * Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the
   * Elastic IP address you can associate it with an instance or network interface. After you
   * release an Elastic IP address, it is released to the IP address pool and can be allocated to a
   * different Amazon Web Services account. You can allocate an Elastic IP address from one of the
   * following address pools: Amazon's pool of IPv4 addresses Public IPv4 address range that you own
   * and bring to your Amazon Web Services account using Bring Your Own IP Addresses (BYOIP) An IPv4
   * IPAM pool with an Amazon-provided or BYOIP public IPv4 address range IPv4 addresses from your
   * on-premises network made available for use with an Outpost using a customer-owned IP address
   * pool (CoIP pool) For more information, see Elastic IP Addresses in the Amazon EC2 User Guide.
   * If you release an Elastic IP address, you might be able to recover it. You cannot recover an
   * Elastic IP address that you released after it is allocated to another Amazon Web Services
   * account. To attempt to recover an Elastic IP address that you released, specify it in this
   * operation. You can allocate a carrier IP address which is a public IP address from
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  allocateAddress2(
    request: Operations.AllocateAddress2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AllocateAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAllocateAddressRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Allocate Hosts
   *
   * @remarks
   * Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type
   * or instance family, the Availability Zone in which to allocate the host, and the number of
   * hosts to allocate.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  allocateHosts(
    request: Operations.AllocateHostsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AllocateHosts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAllocateHostsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Allocate Ipam Pool Cidr
   *
   * @remarks
   * Allocate a CIDR from an IPAM pool. The Region you use should be the IPAM pool locale. The
   * locale is the Amazon Web Services Region where this IPAM pool is available for allocations. In
   * IPAM, an allocation is a CIDR assignment from an IPAM pool to another IPAM pool or to a
   * resource. For more information, see Allocate CIDRs in the Amazon VPC IPAM User Guide. This
   * action creates an allocation with strong consistency. The returned CIDR will not overlap with
   * any other allocations from the same pool.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  allocateIpamPoolCidr(
    request: Operations.AllocateIpamPoolCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AllocateIpamPoolCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAllocateIpamPoolCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Assign Ipv6Addresses
   *
   * @remarks
   * Assigns the specified IPv6 addresses to the specified network interface. You can specify
   * specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically
   * assigned from the subnet's IPv6 CIDR block range. You can assign as many IPv6 addresses to a
   * network interface as you can assign private IPv4 addresses, and the limit varies by instance
   * type. You must specify either the IPv6 addresses or the IPv6 address count in the request. You
   * can optionally use Prefix Delegation on the network interface. You must specify either the IPV6
   * Prefix Delegation prefixes, or the IPv6 Prefix Delegation count. For information, see Assigning
   * prefixes to network interfaces in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assignIpv6Addresses(
    request: Operations.AssignIpv6AddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssignIpv6Addresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssignIpv6AddressesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Assign Private Ip Addresses
   *
   * @remarks
   * Assigns the specified secondary private IP addresses to the specified network interface. You
   * can specify specific secondary IP addresses, or you can specify the number of secondary IP
   * addresses to be automatically assigned from the subnet's CIDR block range. The number of
   * secondary IP addresses that you can assign to an instance varies by instance type. For more
   * information about Elastic IP addresses, see Elastic IP Addresses in the Amazon EC2 User Guide.
   * When you move a secondary private IP address to another network interface, any Elastic IP
   * address that is associated with the IP address is also moved. Remapping an IP address is an
   * asynchronous operation. When you move an IP address from one network interface to another,
   * check network/interfaces/macs/mac/local-ipv4s in the instance metadata to confirm that the
   * remapping is complete. You must specify either the IP addresses or the IP address count in the
   * request. You can optionally use Prefix Delegation on the network interface. You must specify
   * either the IPv4 Prefix Delegation prefixes, or the IPv4 Prefix Delegation count. For
   * information, see Assigning prefixes to network interfaces in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assignPrivateIpAddresses(
    request: Operations.AssignPrivateIpAddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssignPrivateIpAddresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssignPrivateIpAddressesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Assign Private Nat Gateway Address
   *
   * @remarks
   * Assigns private IPv4 addresses to a private NAT gateway. For more information, see Work with
   * NAT gateways in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assignPrivateNatGatewayAddress(
    request: Operations.AssignPrivateNatGatewayAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssignPrivateNatGatewayAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssignPrivateNatGatewayAddressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Capacity Reservation Billing Owner
   *
   * @remarks
   * Initiates a request to assign billing of the unused capacity of a shared Capacity Reservation
   * to a consumer account that is consolidated under the same Amazon Web Services organizations
   * payer account. For more information, see Billing assignment for shared Amazon EC2 Capacity
   * Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateCapacityReservationBillingOwner(
    request: Operations.AssociateCapacityReservationBillingOwnerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateCapacityReservationBillingOwner"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAssociateCapacityReservationBillingOwnerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Enclave Certificate Iam Role
   *
   * @remarks
   * Associates an Identity and Access Management (IAM) role with an Certificate Manager (ACM)
   * certificate. This enables the certificate to be used by the ACM for Nitro Enclaves application
   * inside an enclave. For more information, see Certificate Manager for Nitro Enclaves in the
   * Amazon Web Services Nitro Enclaves User Guide. When the IAM role is associated with the ACM
   * certificate, the certificate, certificate chain, and encrypted private key are placed in an
   * Amazon S3 location that only the associated IAM role can access. The private key of the
   * certificate is encrypted with an Amazon Web Services managed key that has an attached
   * attestation-based key policy. To enable the IAM role to access the Amazon S3 object, you must
   * grant it permission to call s3:GetObject on the Amazon S3 bucket returned by the command. To
   * enable the IAM role to access the KMS key, you must grant it permission to call kms:Decrypt on
   * the KMS key returned by the command. For more information, see Grant the role permission to
   * access the certificate and encryption key in the Amazon Web Services Nitro Enclaves User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateEnclaveCertificateIamRole(
    request: Operations.AssociateEnclaveCertificateIamRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateEnclaveCertificateIamRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAssociateEnclaveCertificateIamRoleRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Iam Instance Profile
   *
   * @remarks
   * Associates an IAM instance profile with a running or stopped instance. You cannot associate
   * more than one IAM instance profile with an instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateIamInstanceProfile(
    request: Operations.AssociateIamInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateIamInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateIamInstanceProfileRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Nat Gateway Address
   *
   * @remarks
   * Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway.
   * For more information, see Work with NAT gateways in the Amazon VPC User Guide. By default, you
   * can associate up to 2 Elastic IP addresses per public NAT gateway. You can increase the limit
   * by requesting a quota adjustment. For more information, see Elastic IP address quotas in the
   * Amazon VPC User Guide. When you associate an EIP or secondary EIPs with a public NAT gateway,
   * the network border group of the EIPs must match the network border group of the Availability
   * Zone (AZ) that the public NAT gateway is in. If it's not the same, the EIP will fail to
   * associate. You can see the network border group for the subnet's AZ by viewing the details of
   * the subnet. Similarly, you can view the network border group of an EIP by viewing the details
   * of the EIP address. For more information about network border groups and EIPs, see Allocate an
   * Elastic IP address in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateNatGatewayAddress(
    request: Operations.AssociateNatGatewayAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateNatGatewayAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateNatGatewayAddressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Security Group Vpc
   *
   * @remarks
   * Associates a security group with another VPC in the same Region. This enables you to use the
   * same security group with network interfaces and instances in the specified VPC. The VPC you
   * want to associate the security group with must be in the same Region. You can associate the
   * security group with another VPC if your account owns the VPC or if the VPC was shared with you.
   * You must own the security group. You cannot use this feature with default security groups. You
   * cannot use this feature with the default VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSecurityGroupVpc(
    request: Operations.AssociateSecurityGroupVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateSecurityGroupVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateSecurityGroupVpcRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Subnet Cidr Block
   *
   * @remarks
   * Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with
   * your subnet.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSubnetCidrBlock(
    request: Operations.AssociateSubnetCidrBlockRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateSubnetCidrBlock"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateSubnetCidrBlockRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Trunk Interface
   *
   * @remarks
   * Associates a branch network interface with a trunk network interface. Before you create the
   * association, use CreateNetworkInterface command and set the interface type to trunk. You must
   * also create a network interface for each branch network interface that you want to associate
   * with the trunk network interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTrunkInterface(
    request: Operations.AssociateTrunkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateTrunkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateTrunkInterfaceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Associate Vpc Cidr Block
   *
   * @remarks
   * Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an
   * Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you
   * provisioned through bring your own IP addresses (BYOIP). You must specify one of the following
   * in the request: an IPv4 CIDR block, an IPv6 pool, or an Amazon-provided IPv6 CIDR block. For
   * more information about associating CIDR blocks with your VPC and applicable restrictions, see
   * IP addressing for your VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateVpcCidrBlock(
    request: Operations.AssociateVpcCidrBlockRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateVpcCidrBlock"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateVpcCidrBlockRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Attach Classic Link Vpc
   *
   * @remarks
   * This action is deprecated. Links an EC2-Classic instance to a ClassicLink-enabled VPC through
   * one or more of the VPC security groups. You cannot link an EC2-Classic instance to more than
   * one VPC at a time. You can only link an instance that's in the running state. An instance is
   * automatically unlinked from a VPC when it's stopped - you can link it to the VPC again when you
   * restart it. After you've linked an instance, you cannot change the VPC security groups that are
   * associated with it. To change the security groups, you must first unlink the instance, and then
   * link it again. Linking your instance to a VPC is sometimes referred to as attaching your
   * instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachClassicLinkVpc(
    request: Operations.AttachClassicLinkVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachClassicLinkVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachClassicLinkVpcRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Attach Image Watermark
   *
   * @remarks
   * Attaches a watermark to a non-public AMI. The watermark is a structured identifier that
   * automatically propagates to all derivative images created through CreateImage, and CopyImage.
   * Only the AMI owner can attach watermarks. Watermarks cannot be added to public AMIs.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachImageWatermark(
    request: Operations.AttachImageWatermarkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachImageWatermark"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachImageWatermarkRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Authorize Client Vpn Ingress
   *
   * @remarks
   * Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as
   * firewall rules that grant access to networks. You must configure ingress authorization rules to
   * enable clients to access resources in Amazon Web Services or on-premises networks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authorizeClientVpnIngress(
    request: Operations.AuthorizeClientVpnIngressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AuthorizeClientVpnIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAuthorizeClientVpnIngressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Authorize Security Group Egress
   *
   * @remarks
   * Adds the specified outbound (egress) rules to a security group. An outbound rule permits
   * instances to send traffic to the specified IPv4 or IPv6 address ranges, the IP address ranges
   * specified by a prefix list, or the instances that are associated with a source security group.
   * For more information, see Security group rules. You must specify exactly one of the following
   * destinations: an IPv4 or IPv6 address range, a prefix list, or a security group. You must
   * specify a protocol for each rule (for example, TCP). If the protocol is TCP or UDP, you must
   * also specify a port or port range. If the protocol is ICMP or ICMPv6, you must also specify the
   * ICMP type and code. Rule changes are propagated to instances associated with the security group
   * as quickly as possible. However, a small delay might occur. For examples of rules that you can
   * add to security groups for specific access scenarios, see Security group rules for different
   * use cases in the Amazon EC2 User Guide. For information about security group quotas, see Amazon
   * VPC quotas in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authorizeSecurityGroupEgress(
    request: Operations.AuthorizeSecurityGroupEgressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AuthorizeSecurityGroupEgress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAuthorizeSecurityGroupEgressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Authorize Security Group Ingress
   *
   * @remarks
   * Adds the specified inbound (ingress) rules to a security group. An inbound rule permits
   * instances to receive traffic from the specified IPv4 or IPv6 address range, the IP address
   * ranges that are specified by a prefix list, or the instances that are associated with a
   * destination security group. For more information, see Security group rules. You must specify
   * exactly one of the following sources: an IPv4 or IPv6 address range, a prefix list, or a
   * security group. You must specify a protocol for each rule (for example, TCP). If the protocol
   * is TCP or UDP, you must also specify a port or port range. If the protocol is ICMP or ICMPv6,
   * you must also specify the ICMP/ICMPv6 type and code. Rule changes are propagated to instances
   * associated with the security group as quickly as possible. However, a small delay might occur.
   * For examples of rules that you can add to security groups for specific access scenarios, see
   * Security group rules for different use cases in the Amazon EC2 User Guide. For more information
   * about security group quotas, see Amazon VPC quotas in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authorizeSecurityGroupIngress(
    request: Operations.AuthorizeSecurityGroupIngressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AuthorizeSecurityGroupIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAuthorizeSecurityGroupIngressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Bundle Instance
   *
   * @remarks
   * Bundles an Amazon instance store-backed Windows instance. During bundling, only the root device
   * volume (C:\) is bundled. Data on other instance store volumes is not preserved. BundleInstance
   * is no longer supported. To create an AMI, use CreateImage instead. For more information about
   * creating an Amazon EBS-backed AMI, see Create an Amazon EBS-backed AMI in the Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bundleInstance(
    request: Operations.BundleInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=BundleInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionBundleInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Bundle Task
   *
   * @remarks
   * Cancels a bundling operation for an instance store-backed Windows instance. CancelBundleTask is
   * no longer supported because BundleInstance, the operation it cancels, is no longer supported.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelBundleTask(
    request: Operations.CancelBundleTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelBundleTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelBundleTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Conversion Task
   *
   * @remarks
   * Cancels an active conversion task. The task can be the import of an instance or volume. The
   * action removes all artifacts of the conversion, including a partially uploaded volume or
   * instance. If the conversion is complete or is in the process of transferring the final disk
   * image, the command fails and returns an exception.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelConversionTask(
    request: Operations.CancelConversionTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelConversionTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelConversionTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Export Task
   *
   * @remarks
   * Cancels an active export task. The request removes all artifacts of the export, including any
   * partially-created Amazon S3 objects. If the export task is complete or is in the process of
   * transferring the final disk image, the command fails and returns an error.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelExportTask(
    request: Operations.CancelExportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelExportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelExportTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Image Launch Permission
   *
   * @remarks
   * Removes your Amazon Web Services account from the launch permissions for the specified AMI. For
   * more information, see Cancel having an AMI shared with your Amazon Web Services account in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelImageLaunchPermission(
    request: Operations.CancelImageLaunchPermissionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelImageLaunchPermission"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCancelImageLaunchPermissionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Import Task
   *
   * @remarks
   * Cancels an in-process import virtual machine or import snapshot task.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelImportTask(
    request: Operations.CancelImportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelImportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelImportTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Cancel Spot Instance Requests
   *
   * @remarks
   * Cancels one or more Spot Instance requests. Canceling a Spot Instance request does not
   * terminate running Spot Instances associated with the request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSpotInstanceRequests(
    request: Operations.CancelSpotInstanceRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelSpotInstanceRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCancelSpotInstanceRequestsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Confirm Product Instance
   *
   * @remarks
   * Determines whether a product code is associated with an instance. This action can only be used
   * by the owner of the product code. It is useful when a product code owner must verify whether
   * another user's instance is eligible for support.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmProductInstance(
    request: Operations.ConfirmProductInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ConfirmProductInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionConfirmProductInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Copy Fpga Image
   *
   * @remarks
   * Copies the specified Amazon FPGA Image (AFI) to the current Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyFpgaImage(
    request: Operations.CopyFpgaImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyFpgaImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyFpgaImageRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Copy Image
   *
   * @remarks
   * Initiates an AMI copy operation. You must specify the source AMI ID and both the source and
   * destination locations. The copy operation must be initiated in the destination Region.
   * CopyImage supports the following source to destination copies: Region to Region Region to
   * Outpost Parent Region to Local Zone Local Zone to parent Region Between Local Zones with the
   * same parent Region (only supported for certain Local Zones) CopyImage does not support the
   * following source to destination copies: Local Zone to non-parent Regions Between Local Zones
   * with different parent Regions Local Zone to Outpost Outpost to Local Zone Outpost to Region
   * Between Outposts Within same Outpost Cross-partition copies (use CreateStoreImageTask instead)
   * Destination specification Region to Region: The destination Region is the Region in which you
   * initiate the copy operation. Region to Outpost: Specify the destination using the
   * DestinationOutpostArn parameter (the ARN of the Outpost) Region to Local Zone, and Local Zone
   * to Local Zone copies: Specify the destination using the DestinationAvailabilityZone parameter
   * (the name of the destination Local Zone) or DestinationAvailabilityZoneId parameter (the ID of
   * the dest
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyImage(
    request: Operations.CopyImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyImageRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Copy Snapshot
   *
   * @remarks
   * Creates an exact copy of an Amazon EBS snapshot. The location of the source snapshot determines
   * whether you can copy it or not, and the allowed destinations for the snapshot copy. If the
   * source snapshot is in a Region, you can copy it within that Region, to another Region, to an
   * Outpost associated with that Region, or to a Local Zone in that Region. If the source snapshot
   * is in a Local Zone, you can copy it within that Local Zone, to another Local Zone in the same
   * zone group, or to the parent Region of the Local Zone. If the source snapshot is on an Outpost,
   * you can't copy it. When copying snapshots to a Region, the encryption outcome for the snapshot
   * copy depends on the Amazon EBS encryption by default setting for the destination Region, the
   * encryption status of the source snapshot, and the encryption parameters you specify in the
   * request. For more information, see Encryption and snapshot copying. Snapshots copied to an
   * Outpost must be encrypted. Unencrypted snapshots are not supported on Outposts. For more
   * information, Amazon EBS local snapshots on Outposts. Snapshots copies have an arbitrary source
   * volume ID. Do not use this volume ID for any purpose. For more information, see C
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copySnapshot(
    request: Operations.CopySnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopySnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopySnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Copy Volumes
   *
   * @remarks
   * Creates a crash-consistent, point-in-time copy of an existing Amazon EBS volume within the same
   * Availability Zone. The volume copy can be attached to an Amazon EC2 instance once it reaches
   * the available state. For more information, see Copy an Amazon EBS volume.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyVolumes(
    request: Operations.CopyVolumesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyVolumes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyVolumesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Capacity Reservation Cancellation Quote
   *
   * @remarks
   * Generates a cancellation quote for a future-dated Capacity Reservation that is within its
   * commitment duration. The quote includes the cancellation terms and a quote ID that you can pass
   * to the CancelCapacityReservation action. Cancellation quotes are valid for 24 hours.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservationCancellationQuote(
    request: Operations.CreateCapacityReservationCancellationQuoteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityReservationCancellationQuote"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateCapacityReservationCancellationQuoteRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Capacity Reservation Date Change Quote
   *
   * @remarks
   * Generates a quote for changing the start date of a future-dated Capacity Reservation that has
   * not yet been delivered. The quote includes the new start date, the resulting commitment end
   * date, and a quote ID. Pass the quote ID to ModifyCapacityReservation to apply the change. The
   * cumulative pushout across all changes is limited to 30 days from the Capacity Reservation's
   * original start date. Quotes are valid for 24 hours, and always expire at least one hour before
   * the start date.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservationDateChangeQuote(
    request: Operations.CreateCapacityReservationDateChangeQuoteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityReservationDateChangeQuote"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateCapacityReservationDateChangeQuoteRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Coip Cidr
   *
   * @remarks
   * Creates a range of customer-owned IP addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCoipCidr(
    request: Operations.CreateCoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateCoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Default Subnet
   *
   * @remarks
   * Creates a default subnet with a size /20 IPv4 CIDR block in the specified Availability Zone in
   * your default VPC. You can have only one default subnet per Availability Zone. For more
   * information, see Create a default subnet in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDefaultSubnet(
    request: Operations.CreateDefaultSubnetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDefaultSubnet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDefaultSubnetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Default Vpc
   *
   * @remarks
   * Creates a default VPC with a size /16 IPv4 CIDR block and a default subnet in each Availability
   * Zone. For more information about the components of a default VPC, see Default VPCs in the
   * Amazon VPC User Guide. You cannot specify the components of the default VPC yourself. If you
   * deleted your previous default VPC, you can create a default VPC. You cannot have more than one
   * default VPC per Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDefaultVpc(
    request: Operations.CreateDefaultVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDefaultVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDefaultVpcRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Delegate Mac Volume Ownership Task
   *
   * @remarks
   * Delegates ownership of the Amazon EBS root volume for an Apple silicon Mac instance to an
   * administrative user.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDelegateMacVolumeOwnershipTask(
    request: Operations.CreateDelegateMacVolumeOwnershipTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDelegateMacVolumeOwnershipTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateDelegateMacVolumeOwnershipTaskRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Instance Export Task
   *
   * @remarks
   * Exports a running or stopped instance to an Amazon S3 bucket. For information about the
   * prerequisites for your Amazon S3 bucket, supported operating systems, image formats, and known
   * limitations for the types of instances you can export, see Exporting an instance as a VM Using
   * VM Import/Export in the VM Import/Export User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstanceExportTask(
    request: Operations.CreateInstanceExportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInstanceExportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateInstanceExportTaskRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Interruptible Capacity Reservation Allocation
   *
   * @remarks
   * Creates an interruptible Capacity Reservation by specifying the number of unused instances you
   * want to allocate from your source reservation. This helps you make unused capacity available
   * for other workloads within your account while maintaining control to reclaim it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInterruptibleCapacityReservationAllocation(
    request: Operations.CreateInterruptibleCapacityReservationAllocationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInterruptibleCapacityReservationAllocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateInterruptibleCapacityReservationAllocationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Mac System Integrity Protection Modification Task
   *
   * @remarks
   * Creates a System Integrity Protection (SIP) modification task to configure the SIP settings for
   * an x86 Mac instance or Apple silicon Mac instance. For more information, see Configure SIP for
   * Amazon EC2 instances in the Amazon EC2 User Guide. When you configure the SIP settings for your
   * instance, you can either enable or disable all SIP settings, or you can specify a custom SIP
   * configuration that selectively enables or disables specific SIP settings. If you implement a
   * custom configuration, connect to the instance and verify the settings to ensure that your
   * requirements are properly implemented and functioning as intended. SIP configurations might
   * change with macOS updates. We recommend that you review custom SIP settings after any macOS
   * version upgrade to ensure continued compatibility and proper functionality of your security
   * configurations. To enable or disable all SIP settings, use the
   * MacSystemIntegrityProtectionStatus parameter only. For example, to enable all SIP settings,
   * specify the following: MacSystemIntegrityProtectionStatus=enabled To specify a custom
   * configuration that selectively enables or disables specific SIP settings, use the
   * MacSystemIntegrityProtectionStatus par
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMacSystemIntegrityProtectionModificationTask(
    request: Operations.CreateMacSystemIntegrityProtectionModificationTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateMacSystemIntegrityProtectionModificationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateMacSystemIntegrityProtectionModificationTaskRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Network Acl Entry
   *
   * @remarks
   * Creates an entry (a rule) in a network ACL with the specified rule number. Each network ACL has
   * a set of numbered ingress rules and a separate set of numbered egress rules. When determining
   * whether a packet should be allowed in or out of a subnet associated with the ACL, we process
   * the entries in the ACL according to the rule numbers, in ascending order. Each network ACL has
   * a set of ingress rules and a separate set of egress rules. We recommend that you leave room
   * between the rule numbers (for example, 100, 110, 120, ...), and not number them one right after
   * the other (for example, 101, 102, 103, ...). This makes it easier to add a rule between
   * existing ones without having to renumber the rules. After you add an entry, you can't modify
   * it; you must either replace it, or create an entry and delete the old one. For more information
   * about network ACLs, see Network ACLs in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkAclEntry(
    request: Operations.CreateNetworkAclEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkAclEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateNetworkAclEntryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Replace Root Volume Task
   *
   * @remarks
   * Replaces the EBS-backed root volume for a running instance with a new volume that is restored
   * to the original root volume's launch state, that is restored to a specific snapshot taken from
   * the original root volume, that is restored from an AMI that has the same key characteristics as
   * that of the instance, or that is replaced by a specified volume. For more information, see
   * Replace a root volume in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplaceRootVolumeTask(
    request: Operations.CreateReplaceRootVolumeTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateReplaceRootVolumeTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateReplaceRootVolumeTaskRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Restore Image Task
   *
   * @remarks
   * Starts a task that restores an AMI from an Amazon S3 object that was previously created by
   * using CreateStoreImageTask. To use this API, you must have the required permissions. For more
   * information, see Permissions for storing and restoring AMIs using S3 in the Amazon EC2 User
   * Guide. For more information, see Store and restore an AMI using S3 in the Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRestoreImageTask(
    request: Operations.CreateRestoreImageTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRestoreImageTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRestoreImageTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Route
   *
   * @remarks
   * Creates a route in a route table within a VPC. You must specify either a destination CIDR block
   * or a prefix list ID. You must also specify exactly one of the resources from the parameter
   * list. When determining how to route traffic, we use the route with the most specific match. For
   * example, traffic is destined for the IPv4 address 192.0.2.3, and the route table includes the
   * following two IPv4 routes: 192.0.2.0/24 (goes to some target A) 192.0.2.0/28 (goes to some
   * target B) Both routes apply to the traffic destined for 192.0.2.3. However, the second route in
   * the list covers a smaller number of IP addresses and is therefore more specific, so we use that
   * route to determine where to target the traffic. For more information about route tables, see
   * Route tables in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoute(
    request: Operations.CreateRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRouteRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Store Image Task
   *
   * @remarks
   * Stores an AMI as a single object in an Amazon S3 bucket. To use this API, you must have the
   * required permissions. For more information, see Permissions for storing and restoring AMIs
   * using S3 in the Amazon EC2 User Guide. For more information, see Store and restore an AMI using
   * S3 in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStoreImageTask(
    request: Operations.CreateStoreImageTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateStoreImageTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateStoreImageTaskRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Vpn Connection Route
   *
   * @remarks
   * Creates a static route associated with a VPN connection between an existing virtual private
   * gateway and a VPN customer gateway. The static route allows traffic to be routed from the
   * virtual private gateway to the VPN customer gateway. For more information, see Amazon Web
   * Services Site-to-Site VPN in the Amazon Web Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpnConnectionRoute(
    request: Operations.CreateVpnConnectionRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpnConnectionRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateVpnConnectionRouteRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Coip Cidr
   *
   * @remarks
   * Deletes a range of customer-owned IP addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCoipCidr(
    request: Operations.DeleteCoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteCoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteCoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Network Acl Entry
   *
   * @remarks
   * Deletes the specified ingress or egress entry (rule) from the specified network ACL.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkAclEntry(
    request: Operations.DeleteNetworkAclEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkAclEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteNetworkAclEntryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Network Insights Access Scope Analysis
   *
   * @remarks
   * Deletes the specified Network Access Scope analysis.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInsightsAccessScopeAnalysis(
    request: Operations.DeleteNetworkInsightsAccessScopeAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInsightsAccessScopeAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDeleteNetworkInsightsAccessScopeAnalysisRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Network Insights Analysis
   *
   * @remarks
   * Deletes the specified network insights analysis.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInsightsAnalysis(
    request: Operations.DeleteNetworkInsightsAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInsightsAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteNetworkInsightsAnalysisRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Queued Reserved Instances
   *
   * @remarks
   * Deletes the queued purchases for the specified Reserved Instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteQueuedReservedInstances(
    request: Operations.DeleteQueuedReservedInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteQueuedReservedInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteQueuedReservedInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Route
   *
   * @remarks
   * Deletes the specified route from the specified route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoute(
    request: Operations.DeleteRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRouteRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Vpn Connection Route
   *
   * @remarks
   * Deletes the specified static route associated with a VPN connection between an existing virtual
   * private gateway and a VPN customer gateway. The static route allows traffic to be routed from
   * the virtual private gateway to the VPN customer gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpnConnectionRoute(
    request: Operations.DeleteVpnConnectionRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpnConnectionRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteVpnConnectionRouteRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deprovision Byoip Cidr
   *
   * @remarks
   * Releases the specified address range that you provisioned for use with your Amazon Web Services
   * resources through bring your own IP addresses (BYOIP) and deletes the corresponding address
   * pool. Before you can release an address range, you must stop advertising it and you must not
   * have any IP addresses allocated from its address range.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deprovisionByoipCidr(
    request: Operations.DeprovisionByoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeprovisionByoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeprovisionByoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deprovision Ipam Byoasn
   *
   * @remarks
   * Deprovisions your Autonomous System Number (ASN) from your Amazon Web Services account. This
   * action can only be called after any BYOIP CIDR associations are removed from your Amazon Web
   * Services account with DisassociateIpamByoasn. For more information, see Tutorial: Bring your
   * ASN to IPAM in the Amazon VPC IPAM guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deprovisionIpamByoasn(
    request: Operations.DeprovisionIpamByoasnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeprovisionIpamByoasn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeprovisionIpamByoasnRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deprovision Ipam Pool Cidr
   *
   * @remarks
   * Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that
   * has a source pool, the CIDR is recycled back into the source pool. For more information, see
   * Deprovision pool CIDRs in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deprovisionIpamPoolCidr(
    request: Operations.DeprovisionIpamPoolCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeprovisionIpamPoolCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeprovisionIpamPoolCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deprovision Public Ipv4Pool Cidr
   *
   * @remarks
   * Deprovision a CIDR from a public IPv4 pool.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deprovisionPublicIpv4PoolCidr(
    request: Operations.DeprovisionPublicIpv4PoolCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeprovisionPublicIpv4PoolCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeprovisionPublicIpv4PoolCidrRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deregister Transit Gateway Multicast Group Members
   *
   * @remarks
   * Deregisters the specified members (network interfaces) from the transit gateway multicast
   * group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterTransitGatewayMulticastGroupMembers(
    request: Operations.DeregisterTransitGatewayMulticastGroupMembersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterTransitGatewayMulticastGroupMembers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDeregisterTransitGatewayMulticastGroupMembersRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Deregister Transit Gateway Multicast Group Sources
   *
   * @remarks
   * Deregisters the specified sources (network interfaces) from the transit gateway multicast
   * group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterTransitGatewayMulticastGroupSources(
    request: Operations.DeregisterTransitGatewayMulticastGroupSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterTransitGatewayMulticastGroupSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDeregisterTransitGatewayMulticastGroupSourcesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Account Attributes
   *
   * @remarks
   * Describes attributes of your Amazon Web Services account. The following are the supported
   * account attributes: default-vpc: The ID of the default VPC for your account, or none.
   * max-instances: This attribute is no longer supported. The returned value does not reflect your
   * actual vCPU limit for running On-Demand Instances. For more information, see On-Demand Instance
   * Limits in the Amazon Elastic Compute Cloud User Guide. max-elastic-ips: The maximum number of
   * Elastic IP addresses that you can allocate. supported-platforms: This attribute is deprecated.
   * vpc-max-elastic-ips: The maximum number of Elastic IP addresses that you can allocate.
   * vpc-max-security-groups-per-interface: The maximum number of security groups that you can
   * assign to a network interface. The order of the elements in the response, including those
   * within nested structures, might vary. Applications should not assume the elements appear in a
   * particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccountAttributes(
    request: Operations.DescribeAccountAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAccountAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Account Vpc Encryption Control
   *
   * @remarks
   * Describes the account-level VPC Encryption Control configuration for your account. VPC
   * Encryption Control enables you to enforce encryption for all data in transit within and between
   * VPCs to meet compliance requirements. For more information, see Enforce VPC encryption in
   * transit in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccountVpcEncryptionControl(
    request: Operations.DescribeAccountVpcEncryptionControlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountVpcEncryptionControl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeAccountVpcEncryptionControlRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Addresses
   *
   * @remarks
   * Describes the specified Elastic IP addresses or all of your Elastic IP addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAddresses(
    request: Operations.DescribeAddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAddresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAddressesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Addresses Attribute
   *
   * @remarks
   * Describes the attributes of the specified Elastic IP addresses. For requirements, see Using
   * reverse DNS for email applications.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAddressesAttribute(
    request: Operations.DescribeAddressesAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAddressesAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAddressesAttributeRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Aggregate Id Format
   *
   * @remarks
   * Describes the longer ID format settings for all resource types in a specific Region. This
   * request is useful for performing a quick audit to determine whether a specific Region is fully
   * opted in for longer IDs (17-character IDs). This request only returns information about
   * resource types that support longer IDs. The following resource types support longer IDs: bundle
   * | conversion-task | customer-gateway | dhcp-options | elastic-ip-allocation |
   * elastic-ip-association | export-task | flow-log | image | import-task | instance |
   * internet-gateway | network-acl | network-acl-association | network-interface |
   * network-interface-attachment | prefix-list | reservation | route-table |
   * route-table-association | security-group | snapshot | subnet | subnet-cidr-block-association |
   * volume | vpc | vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection |
   * vpn-connection | vpn-gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAggregateIdFormat(
    request: Operations.DescribeAggregateIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAggregateIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAggregateIdFormatRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Application Status
   *
   * @remarks
   * Describes the aggregated application health status for the specified instances. The following
   * rules apply: The instance-level status is derived from all application status checks with the
   * aggregation setting set to included. Use DescribeApplicationStatusChecks to view the
   * configuration of individual checks. Use EnableApplicationStatusCheckSuppression to temporarily
   * suppress health check results from affecting the instance-level status.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeApplicationStatus(
    request: Operations.DescribeApplicationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeApplicationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeApplicationStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Application Status Check Associations
   *
   * @remarks
   * Describes the associations for one or more application status checks. For more information, see
   * Application status checks. To avoid timeouts and retrieve complete results, use the pagination
   * parameters. The order of the elements in the response, including those within nested
   * structures, might vary.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeApplicationStatusCheckAssociations(
    request: Operations.DescribeApplicationStatusCheckAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeApplicationStatusCheckAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeApplicationStatusCheckAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Availability Zones
   *
   * @remarks
   * Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you.
   * For more information about Availability Zones, Local Zones, and Wavelength Zones, see Regions
   * and zones in the Amazon EC2 User Guide. The order of the elements in the response, including
   * those within nested structures, might vary. Applications should not assume the elements appear
   * in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAvailabilityZones(
    request: Operations.DescribeAvailabilityZonesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAvailabilityZones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAvailabilityZonesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Bundle Tasks
   *
   * @remarks
   * Describes the specified bundle tasks or all of your bundle tasks. Completed bundle tasks are
   * listed for only a limited time. If your bundle task is no longer in the list, you can still
   * register an AMI from it. Just use RegisterImage with the Amazon S3 bucket name and image
   * manifest name you provided to the bundle task. The order of the elements in the response,
   * including those within nested structures, might vary. Applications should not assume the
   * elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBundleTasks(
    request: Operations.DescribeBundleTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeBundleTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeBundleTasksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Byoip Cidrs
   *
   * @remarks
   * Describes the IP address ranges that were provisioned for use with Amazon Web Services
   * resources through through bring your own IP addresses (BYOIP).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeByoipCidrs(
    request: Operations.DescribeByoipCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeByoipCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeByoipCidrsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Block Extension History
   *
   * @remarks
   * Describes the events for the specified Capacity Block extension during the specified time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityBlockExtensionHistory(
    request: Operations.DescribeCapacityBlockExtensionHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityBlockExtensionHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityBlockExtensionHistoryRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Block Extension Offerings
   *
   * @remarks
   * Describes Capacity Block extension offerings available for purchase in the Amazon Web Services
   * Region that you're currently using.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityBlockExtensionOfferings(
    request: Operations.DescribeCapacityBlockExtensionOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityBlockExtensionOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityBlockExtensionOfferingsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Block Offerings
   *
   * @remarks
   * Describes Capacity Block offerings available for purchase in the Amazon Web Services Region
   * that you're currently using. With Capacity Blocks, you can purchase a specific GPU instance
   * type or EC2 UltraServer for a period of time. To search for an available Capacity Block
   * offering, you specify a reservation duration and instance count.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityBlockOfferings(
    request: Operations.DescribeCapacityBlockOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityBlockOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeCapacityBlockOfferingsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Block Status
   *
   * @remarks
   * Describes the availability of capacity for the specified Capacity blocks, or all of your
   * Capacity Blocks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityBlockStatus(
    request: Operations.DescribeCapacityBlockStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityBlockStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeCapacityBlockStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Blocks
   *
   * @remarks
   * Describes details about Capacity Blocks in the Amazon Web Services Region that you're currently
   * using.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityBlocks(
    request: Operations.DescribeCapacityBlocksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityBlocks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeCapacityBlocksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Reservation Billing Requests
   *
   * @remarks
   * Describes a request to assign the billing of the unused capacity of a Capacity Reservation. For
   * more information, see Billing assignment for shared Amazon EC2 Capacity Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservationBillingRequests(
    request: Operations.DescribeCapacityReservationBillingRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservationBillingRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityReservationBillingRequestsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Reservation Cancellation Quotes
   *
   * @remarks
   * Describes one or more Capacity Reservation cancellation quotes. The results describe only the
   * quotes that you have previously generated by using the
   * CreateCapacityReservationCancellationQuote action.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservationCancellationQuotes(
    request: Operations.DescribeCapacityReservationCancellationQuotesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservationCancellationQuotes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityReservationCancellationQuotesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Reservation Date Change Quotes
   *
   * @remarks
   * Describes one or more Capacity Reservation date change quotes that you generated by using the
   * CreateCapacityReservationDateChangeQuote operation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservationDateChangeQuotes(
    request: Operations.DescribeCapacityReservationDateChangeQuotesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservationDateChangeQuotes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityReservationDateChangeQuotesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Reservation Topology
   *
   * @remarks
   * Describes a tree-based hierarchy that represents the physical host placement of your pending or
   * active Capacity Reservations within an Availability Zone or Local Zone. You can use this
   * information to determine the relative proximity of your capacity within the Amazon Web Services
   * network before it is launched and use this information to allocate capacity together to support
   * your tightly coupled workloads. Capacity Reservation topology is supported for specific
   * instance types only. For more information, see Prerequisites for Amazon EC2 instance topology
   * in the Amazon EC2 User Guide. The Amazon EC2 API follows an eventual consistency model due to
   * the distributed nature of the system supporting it. As a result, when you call the
   * DescribeCapacityReservationTopology API command immediately after launching instances, the
   * response might return a null value for capacityBlockId because the data might not have fully
   * propagated across all subsystems. For more information, see Eventual consistency in the Amazon
   * EC2 API in the Amazon EC2 Developer Guide. For more information, see Amazon EC2 topology in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservationTopology(
    request: Operations.DescribeCapacityReservationTopologyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservationTopology"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeCapacityReservationTopologyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Classic Link Instances
   *
   * @remarks
   * This action is deprecated. Describes your linked EC2-Classic instances. This request only
   * returns information about EC2-Classic instances linked to a VPC through ClassicLink. You cannot
   * use this request to return information about other instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClassicLinkInstances(
    request: Operations.DescribeClassicLinkInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClassicLinkInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeClassicLinkInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Client Vpn Authorization Rules
   *
   * @remarks
   * Describes the authorization rules for a specified Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClientVpnAuthorizationRules(
    request: Operations.DescribeClientVpnAuthorizationRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClientVpnAuthorizationRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeClientVpnAuthorizationRulesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Client Vpn Connections
   *
   * @remarks
   * Describes active client connections and connections that have been terminated within the last
   * 60 minutes for the specified Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClientVpnConnections(
    request: Operations.DescribeClientVpnConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClientVpnConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeClientVpnConnectionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Conversion Tasks
   *
   * @remarks
   * Describes the specified conversion tasks or all your conversion tasks. For more information,
   * see the VM Import/Export User Guide. For information about the import manifest referenced by
   * this API action, see VM Import Manifest.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConversionTasks(
    request: Operations.DescribeConversionTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeConversionTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeConversionTasksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Elastic Gpus
   *
   * @remarks
   * Amazon Elastic Graphics reached end of life on January 8, 2024. Describes the Elastic Graphics
   * accelerator associated with your instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeElasticGpus(
    request: Operations.DescribeElasticGpusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeElasticGpus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeElasticGpusRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Export Image Tasks
   *
   * @remarks
   * Describes the specified export image tasks or all of your export image tasks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExportImageTasks(
    request: Operations.DescribeExportImageTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeExportImageTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeExportImageTasksRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Export Tasks
   *
   * @remarks
   * Describes the specified export instance tasks or all of your export instance tasks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExportTasks(
    request: Operations.DescribeExportTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeExportTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeExportTasksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Fast Launch Images
   *
   * @remarks
   * Describe details for Windows AMIs that are configured for Windows fast launch.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFastLaunchImages(
    request: Operations.DescribeFastLaunchImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFastLaunchImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeFastLaunchImagesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Fleet History
   *
   * @remarks
   * Describes the events for the specified EC2 Fleet during the specified time. EC2 Fleet events
   * are delayed by up to 30 seconds before they can be described. This ensures that you can query
   * by the last evaluated time and not miss a recorded event. EC2 Fleet events are available for 48
   * hours. For more information, see Monitor fleet events using Amazon EventBridge in the Amazon
   * EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetHistory(
    request: Operations.DescribeFleetHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFleetHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeFleetHistoryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Instances
   *
   * @remarks
   * Describes the running instances for the specified EC2 Fleet. Currently, DescribeFleetInstances
   * does not support fleets of type instant. Instead, use DescribeFleets, specifying the instant
   * fleet ID in the request. For more information, see Describe your EC2 Fleet in the Amazon EC2
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetInstances(
    request: Operations.DescribeFleetInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFleetInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeFleetInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Host Reservation Offerings
   *
   * @remarks
   * Describes the Dedicated Host reservations that are available to purchase. The results describe
   * all of the Dedicated Host reservation offerings, including offerings that might not match the
   * instance family and Region of your Dedicated Hosts. When purchasing an offering, ensure that
   * the instance family and Region of the offering matches that of the Dedicated Hosts with which
   * it is to be associated. For more information about supported instance types, see Dedicated
   * Hosts in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeHostReservationOfferings(
    request: Operations.DescribeHostReservationOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeHostReservationOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeHostReservationOfferingsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Host Reservations
   *
   * @remarks
   * Describes reservations that are associated with Dedicated Hosts in your account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeHostReservations(
    request: Operations.DescribeHostReservationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeHostReservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeHostReservationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Hosts
   *
   * @remarks
   * Describes the specified Dedicated Hosts or all your Dedicated Hosts. The results describe only
   * the Dedicated Hosts in the Region you're currently using. All listed instances consume capacity
   * on your Dedicated Host. Dedicated Hosts that have recently been released are listed with the
   * state released.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeHosts(
    request: Operations.DescribeHostsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeHosts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeHostsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Iam Instance Profile Associations
   *
   * @remarks
   * Describes your IAM instance profile associations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIamInstanceProfileAssociations(
    request: Operations.DescribeIamInstanceProfileAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIamInstanceProfileAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeIamInstanceProfileAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Id Format
   *
   * @remarks
   * Describes the ID format settings for your resources on a per-Region basis, for example, to view
   * which resource types are enabled for longer IDs. This request only returns information about
   * resource types whose ID formats can be modified; it does not return information about other
   * resource types. The following resource types support longer IDs: bundle | conversion-task |
   * customer-gateway | dhcp-options | elastic-ip-allocation | elastic-ip-association | export-task
   * | flow-log | image | import-task | instance | internet-gateway | network-acl |
   * network-acl-association | network-interface | network-interface-attachment | prefix-list |
   * reservation | route-table | route-table-association | security-group | snapshot | subnet |
   * subnet-cidr-block-association | volume | vpc | vpc-cidr-block-association | vpc-endpoint |
   * vpc-peering-connection | vpn-connection | vpn-gateway. These settings apply to the IAM user who
   * makes the request; they do not apply to the entire Amazon Web Services account. By default, an
   * IAM user defaults to the same settings as the root user, unless they explicitly override the
   * settings by running the ModifyIdFormat command. Resources created with longer IDs are visible
   * to
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdFormat(
    request: Operations.DescribeIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIdFormatRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Identity Id Format
   *
   * @remarks
   * Describes the ID format settings for resources for the specified IAM user, IAM role, or root
   * user. For example, you can view the resource types that are enabled for longer IDs. This
   * request only returns information about resource types whose ID formats can be modified; it does
   * not return information about other resource types. For more information, see Resource IDs in
   * the Amazon Elastic Compute Cloud User Guide. The following resource types support longer IDs:
   * bundle | conversion-task | customer-gateway | dhcp-options | elastic-ip-allocation |
   * elastic-ip-association | export-task | flow-log | image | import-task | instance |
   * internet-gateway | network-acl | network-acl-association | network-interface |
   * network-interface-attachment | prefix-list | reservation | route-table |
   * route-table-association | security-group | snapshot | subnet | subnet-cidr-block-association |
   * volume | vpc | vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection |
   * vpn-connection | vpn-gateway. These settings apply to the principal specified in the request.
   * They do not apply to the principal that makes the request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentityIdFormat(
    request: Operations.DescribeIdentityIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIdentityIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeIdentityIdFormatRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Image References
   *
   * @remarks
   * Describes your Amazon Web Services resources that are referencing the specified images. For
   * more information, see Identify your resources referencing specified AMIs in the Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageReferences(
    request: Operations.DescribeImageReferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImageReferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeImageReferencesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Image Usage Report Entries
   *
   * @remarks
   * Describes the entries in image usage reports, showing how your images are used across other
   * Amazon Web Services accounts. For more information, see View your AMI usage in the Amazon EC2
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageUsageReportEntries(
    request: Operations.DescribeImageUsageReportEntriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImageUsageReportEntries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeImageUsageReportEntriesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Import Image Tasks
   *
   * @remarks
   * Displays details about an import virtual machine or import snapshot tasks that are already
   * created.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImportImageTasks(
    request: Operations.DescribeImportImageTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImportImageTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeImportImageTasksRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Import Snapshot Tasks
   *
   * @remarks
   * Describes your import snapshot tasks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImportSnapshotTasks(
    request: Operations.DescribeImportSnapshotTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImportSnapshotTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeImportSnapshotTasksRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Credit Specifications
   *
   * @remarks
   * Describes the credit option for CPU usage of the specified burstable performance instances. The
   * credit options are standard and unlimited. If you do not specify an instance ID, Amazon EC2
   * returns burstable performance instances with the unlimited credit option, as well as instances
   * that were previously configured as T2, T3, and T3a with the unlimited credit option. For
   * example, if you resize a T2 instance, while it is configured as unlimited, to an M4 instance,
   * Amazon EC2 returns the M4 instance. If you specify one or more instance IDs, Amazon EC2 returns
   * the credit option (standard or unlimited) of those instances. If you specify an instance ID
   * that is not a burstable performance instance, Amazon EC2 returns the standard credit option.
   * Recently terminated instances might appear in the returned results. This interval is usually
   * less than one hour. If an Availability Zone is experiencing a service disruption and you
   * specify instance IDs in the affected zone, or do not specify any instance IDs at all, the call
   * fails. If you specify only instance IDs in an unaffected zone, the call works normally. For
   * more information, see Burstable performance instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceCreditSpecifications(
    request: Operations.DescribeInstanceCreditSpecificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceCreditSpecifications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeInstanceCreditSpecificationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Image Metadata
   *
   * @remarks
   * Describes the AMI that was used to launch an instance, even if the AMI is deprecated,
   * deregistered, made private (no longer public or shared with your account), or not allowed. If
   * you specify instance IDs, the output includes information for only the specified instances. If
   * you specify filters, the output includes information for only those instances that meet the
   * filter criteria. If you do not specify instance IDs or filters, the output includes information
   * for all instances, which can affect performance. If you specify an instance ID that is not
   * valid, an instance that doesn't exist, or an instance that you do not own, an error
   * (InvalidInstanceID.NotFound) is returned. Recently terminated instances might appear in the
   * returned results. This interval is usually less than one hour. In the rare case where an
   * Availability Zone is experiencing a service disruption and you specify instance IDs that are in
   * the affected Availability Zone, or do not specify any instance IDs at all, the call fails. If
   * you specify only instance IDs that are in an unaffected Availability Zone, the call works
   * normally. The order of the elements in the response, including those within nested structures,
   * might
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceImageMetadata(
    request: Operations.DescribeInstanceImageMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceImageMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceImageMetadataRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Sql Ha History States
   *
   * @remarks
   * Describes the historical SQL Server High Availability states for Amazon EC2 instances that are
   * enabled for Amazon EC2 High Availability for SQL Server monitoring.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceSqlHaHistoryStates(
    request: Operations.DescribeInstanceSqlHaHistoryStatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceSqlHaHistoryStates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeInstanceSqlHaHistoryStatesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Sql Ha States
   *
   * @remarks
   * Describes the SQL Server High Availability states for Amazon EC2 instances that are enabled for
   * Amazon EC2 High Availability for SQL Server monitoring.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceSqlHaStates(
    request: Operations.DescribeInstanceSqlHaStatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceSqlHaStates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceSqlHaStatesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Status
   *
   * @remarks
   * Describes the status of the specified instances or all of your instances. By default, only
   * running instances are described, unless you specifically indicate to return the status of all
   * instances. Instance status includes the following components: Status checks - Amazon EC2
   * performs status checks on running EC2 instances to identify hardware and software issues. For
   * more information, see Status checks for your instances and Troubleshoot instances with failed
   * status checks in the Amazon EC2 User Guide. Application status checks - Amazon EC2 reports
   * application-level health status for instances, indicating whether applications running on the
   * instance are functioning properly. Scheduled events - Amazon EC2 can schedule events (such as
   * reboot, stop, or terminate) for your instances related to hardware issues, software updates, or
   * system maintenance. For more information, see Scheduled events for your instances in the Amazon
   * EC2 User Guide. Instance state - You can manage your instances from the moment you launch them
   * through their termination. For more information, see Instance lifecycle in the Amazon EC2 User
   * Guide. The Amazon EC2 API follows an eventual consistency model. This means t
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceStatus2(
    request: Operations.DescribeInstanceStatus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeInstanceStatusRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Topology
   *
   * @remarks
   * Describes a tree-based hierarchy that represents the physical host placement of your EC2
   * instances within an Availability Zone or Local Zone. You can use this information to determine
   * the relative proximity of your EC2 instances within the Amazon Web Services network to support
   * your tightly coupled workloads. Instance topology is supported for specific instance types
   * only. For more information, see Prerequisites for Amazon EC2 instance topology in the Amazon
   * EC2 User Guide. The Amazon EC2 API follows an eventual consistency model due to the distributed
   * nature of the system supporting it. As a result, when you call the DescribeInstanceTopology API
   * command immediately after launching instances, the response might return a null value for
   * capacityBlockId because the data might not have fully propagated across all subsystems. For
   * more information, see Eventual consistency in the Amazon EC2 API in the Amazon EC2 Developer
   * Guide. For more information, see Amazon EC2 topology in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceTopology(
    request: Operations.DescribeInstanceTopologyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceTopology"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceTopologyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Type Offerings
   *
   * @remarks
   * Lists the instance types that are offered for the specified location. If no location is
   * specified, the default is to list the instance types that are offered in the current Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceTypeOfferings(
    request: Operations.DescribeInstanceTypeOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceTypeOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceTypeOfferingsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Instance Types
   *
   * @remarks
   * Describes the specified instance types. By default, all instance types for the current Region
   * are described. Alternatively, you can filter the results. To include instance types that are
   * not supported in the current Region, set IncludeUnsupportedInRegion to true.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceTypes(
    request: Operations.DescribeInstanceTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeInstanceTypesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Ipam Resource Discovery Associations
   *
   * @remarks
   * Describes resource discovery association with an Amazon VPC IPAM. An associated resource
   * discovery is a resource discovery that has been associated with an IPAM..
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamResourceDiscoveryAssociations(
    request: Operations.DescribeIpamResourceDiscoveryAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamResourceDiscoveryAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeIpamResourceDiscoveryAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Ipv6Pools
   *
   * @remarks
   * Describes your IPv6 address pools.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpv6Pools(
    request: Operations.DescribeIpv6PoolsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpv6Pools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIpv6PoolsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Local Gateways
   *
   * @remarks
   * Describes one or more local gateways. By default, all local gateways are described.
   * Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGateways(
    request: Operations.DescribeLocalGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLocalGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLocalGatewaysRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Locked Snapshots
   *
   * @remarks
   * Describes the lock status for a snapshot.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLockedSnapshots(
    request: Operations.DescribeLockedSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLockedSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLockedSnapshotsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Mac Hosts
   *
   * @remarks
   * Describes the specified EC2 Mac Dedicated Host or all of your EC2 Mac Dedicated Hosts.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMacHosts(
    request: Operations.DescribeMacHostsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeMacHosts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeMacHostsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Mac Modification Tasks
   *
   * @remarks
   * Describes a System Integrity Protection (SIP) modification task or volume ownership delegation
   * task for an Amazon EC2 Mac instance. For more information, see Configure SIP for Amazon EC2
   * instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMacModificationTasks(
    request: Operations.DescribeMacModificationTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeMacModificationTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeMacModificationTasksRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Moving Addresses
   *
   * @remarks
   * This action is deprecated. Describes your Elastic IP addresses that are being moved from or
   * being restored to the EC2-Classic platform. This request does not return information about any
   * other Elastic IP addresses in your account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMovingAddresses(
    request: Operations.DescribeMovingAddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeMovingAddresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeMovingAddressesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Network Insights Access Scope Analyses
   *
   * @remarks
   * Describes the specified Network Access Scope analyses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInsightsAccessScopeAnalyses(
    request: Operations.DescribeNetworkInsightsAccessScopeAnalysesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInsightsAccessScopeAnalyses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeNetworkInsightsAccessScopeAnalysesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Network Insights Analyses
   *
   * @remarks
   * Describes one or more of your network insights analyses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInsightsAnalyses(
    request: Operations.DescribeNetworkInsightsAnalysesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInsightsAnalyses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeNetworkInsightsAnalysesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Outpost Lags
   *
   * @remarks
   * Describes the Outposts link aggregation groups (LAGs). LAGs are only available for
   * second-generation Outposts racks at this time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOutpostLags(
    request: Operations.DescribeOutpostLagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeOutpostLags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeOutpostLagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Prefix Lists
   *
   * @remarks
   * Describes available Amazon Web Services services in a prefix list format, which includes the
   * prefix list name and prefix list ID of the service and the IP address range for the service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePrefixLists(
    request: Operations.DescribePrefixListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePrefixLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribePrefixListsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Principal Id Format
   *
   * @remarks
   * Describes the ID format settings for the root user and all IAM roles and IAM users that have
   * explicitly specified a longer ID (17-character ID) preference. By default, all IAM roles and
   * IAM users default to the same ID settings as the root user, unless they explicitly override the
   * settings. This request is useful for identifying those IAM users and IAM roles that have
   * overridden the default ID settings. The following resource types support longer IDs: bundle |
   * conversion-task | customer-gateway | dhcp-options | elastic-ip-allocation |
   * elastic-ip-association | export-task | flow-log | image | import-task | instance |
   * internet-gateway | network-acl | network-acl-association | network-interface |
   * network-interface-attachment | prefix-list | reservation | route-table |
   * route-table-association | security-group | snapshot | subnet | subnet-cidr-block-association |
   * volume | vpc | vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection |
   * vpn-connection | vpn-gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePrincipalIdFormat(
    request: Operations.DescribePrincipalIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePrincipalIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribePrincipalIdFormatRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Replace Root Volume Tasks
   *
   * @remarks
   * Describes a root volume replacement task. For more information, see Replace a root volume in
   * the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplaceRootVolumeTasks(
    request: Operations.DescribeReplaceRootVolumeTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeReplaceRootVolumeTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeReplaceRootVolumeTasksRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Instances
   *
   * @remarks
   * Describes one or more of the Reserved Instances that you purchased. For more information about
   * Reserved Instances, see Reserved Instances in the Amazon EC2 User Guide. The order of the
   * elements in the response, including those within nested structures, might vary. Applications
   * should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReservedInstances(
    request: Operations.DescribeReservedInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeReservedInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeReservedInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Instances Modifications
   *
   * @remarks
   * Describes the modifications made to your Reserved Instances. If no parameter is specified,
   * information about all your Reserved Instances modification requests is returned. If a
   * modification ID is specified, only information about the specific modification is returned. For
   * more information, see Modify Reserved Instances in the Amazon EC2 User Guide. The order of the
   * elements in the response, including those within nested structures, might vary. Applications
   * should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReservedInstancesModifications(
    request: Operations.DescribeReservedInstancesModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeReservedInstancesModifications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeReservedInstancesModificationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Instances Offerings
   *
   * @remarks
   * Describes Reserved Instance offerings that are available for purchase. With Reserved Instances,
   * you purchase the right to launch instances for a period of time. During that time period, you
   * do not receive insufficient capacity errors, and you pay a lower usage rate than the rate
   * charged for On-Demand instances for the actual time used. If you have listed your own Reserved
   * Instances for sale in the Reserved Instance Marketplace, they will be excluded from these
   * results. This is to ensure that you do not purchase your own Reserved Instances. For more
   * information, see Sell in the Reserved Instance Marketplace in the Amazon EC2 User Guide. The
   * order of the elements in the response, including those within nested structures, might vary.
   * Applications should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReservedInstancesOfferings(
    request: Operations.DescribeReservedInstancesOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeReservedInstancesOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeReservedInstancesOfferingsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Scheduled Instance Availability
   *
   * @remarks
   * Finds available schedules that meet the specified criteria. You can search for an available
   * schedule no more than 3 months in advance. You must meet the minimum required duration of 1,200
   * hours per year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule
   * is 24 hours, and the minimum monthly schedule is 100 hours. After you find a schedule that
   * meets your needs, call PurchaseScheduledInstances to purchase Scheduled Instances with that
   * schedule.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeScheduledInstanceAvailability(
    request: Operations.DescribeScheduledInstanceAvailabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeScheduledInstanceAvailability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeScheduledInstanceAvailabilityRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Scheduled Instances
   *
   * @remarks
   * Describes the specified Scheduled Instances or all your Scheduled Instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeScheduledInstances(
    request: Operations.DescribeScheduledInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeScheduledInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeScheduledInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Secondary Interfaces
   *
   * @remarks
   * Describes one or more of your secondary interfaces.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecondaryInterfaces(
    request: Operations.DescribeSecondaryInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecondaryInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSecondaryInterfacesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Security Group References
   *
   * @remarks
   * Describes the VPCs on the other side of a VPC peering or Transit Gateway connection that are
   * referencing the security groups you've specified in this request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityGroupReferences(
    request: Operations.DescribeSecurityGroupReferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecurityGroupReferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeSecurityGroupReferencesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Security Group Rules
   *
   * @remarks
   * Describes one or more of your security group rules.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityGroupRules(
    request: Operations.DescribeSecurityGroupRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecurityGroupRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSecurityGroupRulesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Security Group Vpc Associations
   *
   * @remarks
   * Describes security group VPC associations made with AssociateSecurityGroupVpc.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityGroupVpcAssociations(
    request: Operations.DescribeSecurityGroupVpcAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSecurityGroupVpcAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeSecurityGroupVpcAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Service Link Virtual Interfaces
   *
   * @remarks
   * Describes the Outpost service link virtual interfaces.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeServiceLinkVirtualInterfaces(
    request: Operations.DescribeServiceLinkVirtualInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeServiceLinkVirtualInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeServiceLinkVirtualInterfacesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Snapshot Tier Status
   *
   * @remarks
   * Describes the storage tier status of one or more Amazon EBS snapshots.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSnapshotTierStatus(
    request: Operations.DescribeSnapshotTierStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSnapshotTierStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSnapshotTierStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Spot Fleet Instances
   *
   * @remarks
   * Describes the running instances for the specified Spot Fleet.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotFleetInstances(
    request: Operations.DescribeSpotFleetInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotFleetInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSpotFleetInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Spot Fleet Request History
   *
   * @remarks
   * Describes the events for the specified Spot Fleet request during the specified time. Spot Fleet
   * events are delayed by up to 30 seconds before they can be described. This ensures that you can
   * query by the last evaluated time and not miss a recorded event. Spot Fleet events are available
   * for 48 hours. For more information, see Monitor fleet events using Amazon EventBridge in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotFleetRequestHistory(
    request: Operations.DescribeSpotFleetRequestHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotFleetRequestHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeSpotFleetRequestHistoryRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Spot Price History
   *
   * @remarks
   * Describes the Spot price history. For more information, see Spot Instance pricing history in
   * the Amazon EC2 User Guide. When you specify a start and end time, the operation returns the
   * prices of the instance types within that time range. It also returns the last price change
   * before the start time, which is the effective price as of the start time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotPriceHistory(
    request: Operations.DescribeSpotPriceHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotPriceHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSpotPriceHistoryRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Stale Security Groups
   *
   * @remarks
   * Describes the stale security group rules for security groups referenced across a VPC peering
   * connection, transit gateway connection, or with a security group VPC association. Rules are
   * stale when they reference a deleted security group. Rules can also be stale if they reference a
   * security group in a peer VPC for which the VPC peering connection has been deleted, across a
   * transit gateway where the transit gateway has been deleted (or the transit gateway security
   * group referencing feature has been disabled), or if a security group VPC association has been
   * disassociated.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStaleSecurityGroups(
    request: Operations.DescribeStaleSecurityGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStaleSecurityGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeStaleSecurityGroupsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Store Image Tasks
   *
   * @remarks
   * Describes the progress of the AMI store tasks. You can describe the store tasks for specified
   * AMIs. If you don't specify the AMIs, you get a paginated list of store tasks from the last 31
   * days. For each AMI task, the response indicates if the task is InProgress, Completed, or
   * Failed. For tasks InProgress, the response shows the estimated progress as a percentage. Tasks
   * are listed in reverse chronological order. Currently, only tasks from the past 31 days can be
   * viewed. To use this API, you must have the required permissions. For more information, see
   * Permissions for storing and restoring AMIs using S3 in the Amazon EC2 User Guide. For more
   * information, see Store and restore an AMI using S3 in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStoreImageTasks(
    request: Operations.DescribeStoreImageTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStoreImageTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStoreImageTasksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Transit Gateway Attachments
   *
   * @remarks
   * Describes one or more attachments between resources and transit gateways. By default, all
   * attachments are described. Alternatively, you can filter the results by attachment ID,
   * attachment state, resource ID, or resource owner.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayAttachments(
    request: Operations.DescribeTransitGatewayAttachmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayAttachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeTransitGatewayAttachmentsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Trunk Interface Associations
   *
   * @remarks
   * Describes one or more network interface trunk associations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrunkInterfaceAssociations(
    request: Operations.DescribeTrunkInterfaceAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrunkInterfaceAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeTrunkInterfaceAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Verified Access Instance Logging Configurations
   *
   * @remarks
   * Describes the specified Amazon Web Services Verified Access instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVerifiedAccessInstanceLoggingConfigurations(
    request: Operations.DescribeVerifiedAccessInstanceLoggingConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVerifiedAccessInstanceLoggingConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeVerifiedAccessInstanceLoggingConfigurationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Volume Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified volume. You can specify only one attribute
   * at a time. For more information about EBS volumes, see Amazon EBS volumes in the Amazon EBS
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVolumeAttribute(
    request: Operations.DescribeVolumeAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVolumeAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVolumeAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Volume Status
   *
   * @remarks
   * Describes the status of the specified volumes. Volume status provides the result of the checks
   * performed on your volumes to determine events that can impair the performance of your volumes.
   * The performance of a volume can be affected if an issue occurs on the volume's underlying host.
   * If the volume's underlying host experiences a power outage or system issue, after the system is
   * restored, there could be data inconsistencies on the volume. Volume events notify you if this
   * occurs. Volume actions notify you if any action needs to be taken in response to the event. The
   * DescribeVolumeStatus operation provides the following information about the specified volumes:
   * Status: Reflects the current status of the volume. The possible values are ok, impaired ,
   * warning, or insufficient-data. If all checks pass, the overall status of the volume is ok. If
   * the check fails, the overall status is impaired. If the status is insufficient-data, then the
   * checks might still be taking place on your volume at the time. We recommend that you retry the
   * request. For more information about volume status, see Monitor the status of your volumes in
   * the Amazon EBS User Guide. Events: Reflect the cause of a volume st
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVolumeStatus(
    request: Operations.DescribeVolumeStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVolumeStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVolumeStatusRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Volumes Modifications
   *
   * @remarks
   * Describes the most recent volume modification request for the specified EBS volumes. For more
   * information, see Monitor the progress of volume modifications in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVolumesModifications(
    request: Operations.DescribeVolumesModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVolumesModifications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVolumesModificationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified VPC. You can specify only one attribute at a
   * time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcAttribute(
    request: Operations.DescribeVpcAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpcAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Block Public Access Options
   *
   * @remarks
   * Describe VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to
   * block resources in VPCs and subnets that you own in a Region from reaching or being reached
   * from the internet through internet gateways and egress-only internet gateways. To learn more
   * about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcBlockPublicAccessOptions(
    request: Operations.DescribeVpcBlockPublicAccessOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcBlockPublicAccessOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeVpcBlockPublicAccessOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Endpoint Associations
   *
   * @remarks
   * Describes the VPC resources, VPC endpoint services, Amazon Lattice services, or service
   * networks associated with the VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointAssociations(
    request: Operations.DescribeVpcEndpointAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeVpcEndpointAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Endpoint Service Permissions
   *
   * @remarks
   * Describes the principals (service consumers) that are permitted to discover your VPC endpoint
   * service. Principal ARNs with path components aren't supported.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointServicePermissions(
    request: Operations.DescribeVpcEndpointServicePermissionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointServicePermissions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeVpcEndpointServicePermissionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Endpoint Services
   *
   * @remarks
   * Describes available services to which you can create a VPC endpoint. When the service provider
   * and the consumer have different accounts in multiple Availability Zones, and the consumer views
   * the VPC endpoint service information, the response only includes the common Availability Zones.
   * For example, when the service provider account uses us-east-1a and us-east-1c and the consumer
   * uses us-east-1a and us-east-1b, the response includes the VPC endpoint services in the common
   * Availability Zone, us-east-1a.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointServices(
    request: Operations.DescribeVpcEndpointServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVpcEndpointServicesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Detach Classic Link Vpc
   *
   * @remarks
   * This action is deprecated. Unlinks (detaches) a linked EC2-Classic instance from a VPC. After
   * the instance has been unlinked, the VPC security groups are no longer associated with it. An
   * instance is automatically unlinked from a VPC when it's stopped.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachClassicLinkVpc(
    request: Operations.DetachClassicLinkVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachClassicLinkVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachClassicLinkVpcRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Detach Image Watermark
   *
   * @remarks
   * Removes a watermark from the specified AMI. This is an idempotent operation. It succeeds even
   * if the watermark does not exist on the image. Removing a watermark from an image does not
   * affect derivative images that already carry the watermark. Only the AMI owner can detach
   * watermarks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachImageWatermark(
    request: Operations.DetachImageWatermarkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachImageWatermark"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachImageWatermarkRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Application Status Check Suppression
   *
   * @remarks
   * Disables suppression of application status checks for the specified instances. After
   * suppression is disabled, health check results resume affecting the instance-level application
   * status. You can specify a maximum of 100 instance IDs for each request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableApplicationStatusCheckSuppression(
    request: Operations.DisableApplicationStatusCheckSuppressionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableApplicationStatusCheckSuppression"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisableApplicationStatusCheckSuppressionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Capacity Manager
   *
   * @remarks
   * Disables EC2 Capacity Manager for your account. This stops data ingestion and removes access to
   * capacity analytics and optimization recommendations. Previously collected data is retained but
   * no new data will be processed.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableCapacityManager(
    request: Operations.DisableCapacityManagerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableCapacityManager"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableCapacityManagerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Fast Launch
   *
   * @remarks
   * Discontinue Windows fast launch for a Windows AMI, and clean up existing pre-provisioned
   * snapshots. After you disable Windows fast launch, the AMI uses the standard launch process for
   * each new instance. Amazon EC2 must remove all pre-provisioned snapshots before you can enable
   * Windows fast launch again. You can only change these settings for Windows AMIs that you own or
   * that have been shared with you.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableFastLaunch(
    request: Operations.DisableFastLaunchRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableFastLaunch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableFastLaunchRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Image Block Public Access
   *
   * @remarks
   * Disables block public access for AMIs at the account level in the specified Amazon Web Services
   * Region. This removes the block public access restriction from your account. With the
   * restriction removed, you can publicly share your AMIs in the specified Amazon Web Services
   * Region. For more information, see Block public access to your AMIs in the Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableImageBlockPublicAccess(
    request: Operations.DisableImageBlockPublicAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableImageBlockPublicAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableImageBlockPublicAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Image Deprecation
   *
   * @remarks
   * Cancels the deprecation of the specified AMI. For more information, see Deprecate an Amazon EC2
   * AMI in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableImageDeprecation(
    request: Operations.DisableImageDeprecationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableImageDeprecation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableImageDeprecationRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Image Deregistration Protection
   *
   * @remarks
   * Disables deregistration protection for an AMI. When deregistration protection is disabled, the
   * AMI can be deregistered. If you chose to include a 24-hour cooldown period when you enabled
   * deregistration protection for the AMI, then, when you disable deregistration protection, you
   * won’t immediately be able to deregister the AMI. For more information, see Protect an Amazon
   * EC2 AMI from deregistration in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableImageDeregistrationProtection(
    request: Operations.DisableImageDeregistrationProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableImageDeregistrationProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisableImageDeregistrationProtectionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Instance Sql Ha Standby Detections
   *
   * @remarks
   * Disable Amazon EC2 instances running in an SQL Server High Availability cluster from SQL Server
   * High Availability instance standby detection monitoring. Once disabled, Amazon Web Services no
   * longer monitors the metadata for the instances to determine whether they are active or standby
   * nodes in the SQL Server High Availability cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableInstanceSqlHaStandbyDetections(
    request: Operations.DisableInstanceSqlHaStandbyDetectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableInstanceSqlHaStandbyDetections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisableInstanceSqlHaStandbyDetectionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Ipam Organization Admin Account
   *
   * @remarks
   * Disable the IPAM account. For more information, see Enable integration with Organizations in
   * the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableIpamOrganizationAdminAccount(
    request: Operations.DisableIpamOrganizationAdminAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableIpamOrganizationAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisableIpamOrganizationAdminAccountRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Serial Console Access
   *
   * @remarks
   * Disables access to the EC2 serial console of all instances for your account. By default, access
   * to the EC2 serial console is disabled for your account. For more information, see Manage
   * account access to the EC2 serial console in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableSerialConsoleAccess(
    request: Operations.DisableSerialConsoleAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableSerialConsoleAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableSerialConsoleAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Snapshot Block Public Access
   *
   * @remarks
   * Disables the block public access for snapshots setting at the account level for the specified
   * Amazon Web Services Region. After you disable block public access for snapshots in a Region,
   * users can publicly share snapshots in that Region. Enabling block public access for snapshots
   * in block-all-sharing mode does not change the permissions for snapshots that are already
   * publicly shared. Instead, it prevents these snapshots from be publicly visible and publicly
   * accessible. Therefore, the attributes for these snapshots still indicate that they are publicly
   * shared, even though they are not publicly available. If you disable block public access , these
   * snapshots will become publicly available again. For more information, see Block public access
   * for snapshots in the Amazon EBS User Guide .
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableSnapshotBlockPublicAccess(
    request: Operations.DisableSnapshotBlockPublicAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableSnapshotBlockPublicAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisableSnapshotBlockPublicAccessRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disable Vgw Route Propagation
   *
   * @remarks
   * Disables a virtual private gateway (VGW) from propagating routes to a specified route table of
   * a VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableVgwRoutePropagation(
    request: Operations.DisableVgwRoutePropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableVgwRoutePropagation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableVgwRoutePropagationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Address
   *
   * @remarks
   * Disassociates an Elastic IP address from the instance or network interface it's associated
   * with. This is an idempotent operation. If you perform the operation more than once, Amazon EC2
   * doesn't return an error. An address cannot be disassociated if the all of the following
   * conditions are met: Network interface has a publicDualStackDnsName publicDnsName Public IPv4
   * address is the primary public IPv4 address Network interface only has one remaining public IPv4
   * address
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateAddress(
    request: Operations.DisassociateAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisassociateAddressRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Capacity Reservation Billing Owner
   *
   * @remarks
   * Cancels a pending request to assign billing of the unused capacity of a Capacity Reservation to
   * a consumer account, or revokes a request that has already been accepted. For more information,
   * see Billing assignment for shared Amazon EC2 Capacity Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateCapacityReservationBillingOwner(
    request: Operations.DisassociateCapacityReservationBillingOwnerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateCapacityReservationBillingOwner"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisassociateCapacityReservationBillingOwnerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Enclave Certificate Iam Role
   *
   * @remarks
   * Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM
   * role from an ACM certificate removes the Amazon S3 object that contains the certificate,
   * certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM
   * role's permission to use the KMS key used to encrypt the private key. This effectively revokes
   * the role's permission to use the certificate.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateEnclaveCertificateIamRole(
    request: Operations.DisassociateEnclaveCertificateIamRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateEnclaveCertificateIamRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisassociateEnclaveCertificateIamRoleRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Iam Instance Profile
   *
   * @remarks
   * Disassociates an IAM instance profile from a running or stopped instance. Use
   * DescribeIamInstanceProfileAssociations to get the association ID.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateIamInstanceProfile(
    request: Operations.DisassociateIamInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateIamInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateIamInstanceProfileRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Nat Gateway Address
   *
   * @remarks
   * Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot
   * disassociate your primary EIP. For more information, see Edit secondary IP address associations
   * in the Amazon VPC User Guide. While disassociating is in progress, you cannot
   * associate/disassociate additional EIPs while the connections are being drained. You are,
   * however, allowed to delete the NAT gateway. An EIP is released only at the end of
   * MaxDrainDurationSeconds. It stays associated and supports the existing connections but does not
   * support any new connections (new connections are distributed across the remaining associated
   * EIPs). As the existing connections drain out, the EIPs (and the corresponding private IP
   * addresses mapped to them) are released.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateNatGatewayAddress(
    request: Operations.DisassociateNatGatewayAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateNatGatewayAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateNatGatewayAddressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Security Group Vpc
   *
   * @remarks
   * Disassociates a security group from a VPC. You cannot disassociate the security group if any
   * Elastic network interfaces in the associated VPC are still associated with the security group.
   * Note that the disassociation is asynchronous and you can check the status of the request with
   * DescribeSecurityGroupVpcAssociations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateSecurityGroupVpc(
    request: Operations.DisassociateSecurityGroupVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateSecurityGroupVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateSecurityGroupVpcRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Subnet Cidr Block
   *
   * @remarks
   * Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block
   * only. You must detach or delete all gateways and resources that are associated with the CIDR
   * block before you can disassociate it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateSubnetCidrBlock(
    request: Operations.DisassociateSubnetCidrBlockRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateSubnetCidrBlock"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateSubnetCidrBlockRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Trunk Interface
   *
   * @remarks
   * Removes an association between a branch network interface with a trunk network interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTrunkInterface(
    request: Operations.DisassociateTrunkInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateTrunkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateTrunkInterfaceRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Vpc Cidr Block
   *
   * @remarks
   * Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its
   * association ID. You can get the association ID by using DescribeVpcs. You must detach or delete
   * all gateways and resources that are associated with the CIDR block before you can disassociate
   * it. You cannot disassociate the CIDR block with which you originally created the VPC (the
   * primary CIDR block).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateVpcCidrBlock(
    request: Operations.DisassociateVpcCidrBlockRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateVpcCidrBlock"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisassociateVpcCidrBlockRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Application Status Check Suppression
   *
   * @remarks
   * Suppresses application status checks for the specified instances. While suppressed, health
   * checks continue to run but do not affect the instance-level application status. The following
   * rules apply: You can specify a maximum of 100 instance IDs for each request. Use
   * DisableApplicationStatusCheckSuppression to resume normal health check reporting. If you do not
   * specify DurationSeconds, suppression continues indefinitely until you call
   * DisableApplicationStatusCheckSuppression.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableApplicationStatusCheckSuppression(
    request: Operations.EnableApplicationStatusCheckSuppressionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableApplicationStatusCheckSuppression"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableApplicationStatusCheckSuppressionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Capacity Manager
   *
   * @remarks
   * Enables EC2 Capacity Manager for your account. This starts data ingestion for your EC2 capacity
   * usage across On-Demand, Spot, and Capacity Reservations. Initial data processing may take
   * several hours to complete.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableCapacityManager(
    request: Operations.EnableCapacityManagerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableCapacityManager"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableCapacityManagerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Fast Launch
   *
   * @remarks
   * When you enable Windows fast launch for a Windows AMI, images are pre-provisioned, using
   * snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon
   * EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates
   * a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are
   * automatically replenished as they are used, depending on your settings for launch frequency.
   * You can only change these settings for Windows AMIs that you own or that have been shared with
   * you.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableFastLaunch(
    request: Operations.EnableFastLaunchRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableFastLaunch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableFastLaunchRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Image Block Public Access
   *
   * @remarks
   * Enables block public access for AMIs at the account level in the specified Amazon Web Services
   * Region. This prevents the public sharing of your AMIs. However, if you already have public
   * AMIs, they will remain publicly available. The API can take up to 10 minutes to configure this
   * setting. During this time, if you run GetImageBlockPublicAccessState, the response will be
   * unblocked. When the API has completed the configuration, the response will be
   * block-new-sharing. For more information, see Block public access to your AMIs in the Amazon EC2
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableImageBlockPublicAccess(
    request: Operations.EnableImageBlockPublicAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableImageBlockPublicAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableImageBlockPublicAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Image Deprecation
   *
   * @remarks
   * Enables deprecation of the specified AMI at the specified date and time. For more information,
   * see Deprecate an AMI in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableImageDeprecation(
    request: Operations.EnableImageDeprecationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableImageDeprecation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableImageDeprecationRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Image Deregistration Protection
   *
   * @remarks
   * Enables deregistration protection for an AMI. When deregistration protection is enabled, the
   * AMI can't be deregistered. To allow the AMI to be deregistered, you must first disable
   * deregistration protection. For more information, see Protect an Amazon EC2 AMI from
   * deregistration in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableImageDeregistrationProtection(
    request: Operations.EnableImageDeregistrationProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableImageDeregistrationProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableImageDeregistrationProtectionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Instance Sql Ha Standby Detections
   *
   * @remarks
   * Enable Amazon EC2 instances running in an SQL Server High Availability cluster for SQL Server
   * High Availability instance standby detection monitoring. Once enabled, Amazon Web Services
   * monitors the metadata for the instances to determine whether they are active or standby nodes
   * in the SQL Server High Availability cluster. If the instances are determined to be standby
   * failover nodes, Amazon Web Services automatically applies SQL Server licensing fee waiver for
   * those instances. To register an instance, it must be running a Windows SQL Server
   * license-included AMI and have the Amazon Web Services Systems Manager agent installed and
   * running. Only Windows Server 2019 and later and SQL Server (Standard and Enterprise editions)
   * 2017 and later are supported. For more information, see Prerequisites for using SQL Server High
   * Availability instance standby detection.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableInstanceSqlHaStandbyDetections(
    request: Operations.EnableInstanceSqlHaStandbyDetectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableInstanceSqlHaStandbyDetections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableInstanceSqlHaStandbyDetectionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Ipam Organization Admin Account
   *
   * @remarks
   * Enable an Organizations member account as the IPAM admin account. You cannot select the
   * Organizations management account as the IPAM admin account. For more information, see Enable
   * integration with Organizations in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableIpamOrganizationAdminAccount(
    request: Operations.EnableIpamOrganizationAdminAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableIpamOrganizationAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableIpamOrganizationAdminAccountRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Reachability Analyzer Organization Sharing
   *
   * @remarks
   * Establishes a trust relationship between Reachability Analyzer and Organizations. This
   * operation must be performed by the management account for the organization. After you establish
   * a trust relationship, a user in the management account or a delegated administrator account can
   * run a cross-account analysis using resources from the member accounts.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableReachabilityAnalyzerOrganizationSharing(
    request: Operations.EnableReachabilityAnalyzerOrganizationSharingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableReachabilityAnalyzerOrganizationSharing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableReachabilityAnalyzerOrganizationSharingRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Serial Console Access
   *
   * @remarks
   * Enables access to the EC2 serial console of all instances for your account. By default, access
   * to the EC2 serial console is disabled for your account. For more information, see Manage
   * account access to the EC2 serial console in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableSerialConsoleAccess(
    request: Operations.EnableSerialConsoleAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableSerialConsoleAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableSerialConsoleAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Snapshot Block Public Access
   *
   * @remarks
   * Enables or modifies the block public access for snapshots setting at the account level for the
   * specified Amazon Web Services Region. After you enable block public access for snapshots in a
   * Region, users can no longer request public sharing for snapshots in that Region. Snapshots that
   * are already publicly shared are either treated as private or they remain publicly shared,
   * depending on the State that you specify. Enabling block public access for snapshots in block
   * all sharing mode does not change the permissions for snapshots that are already publicly
   * shared. Instead, it prevents these snapshots from be publicly visible and publicly accessible.
   * Therefore, the attributes for these snapshots still indicate that they are publicly shared,
   * even though they are not publicly available. If you later disable block public access or change
   * the mode to block new sharing, these snapshots will become publicly available again. For more
   * information, see Block public access for snapshots in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableSnapshotBlockPublicAccess(
    request: Operations.EnableSnapshotBlockPublicAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableSnapshotBlockPublicAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionEnableSnapshotBlockPublicAccessRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Vgw Route Propagation
   *
   * @remarks
   * Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a
   * VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableVgwRoutePropagation(
    request: Operations.EnableVgwRoutePropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableVgwRoutePropagation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableVgwRoutePropagationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Volume IO
   *
   * @remarks
   * Enables I/O operations for a volume that had I/O operations disabled because the data on the
   * volume was potentially inconsistent.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableVolumeIo(
    request: Operations.EnableVolumeIoRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableVolumeIO"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableVolumeIoRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Export Client Vpn Client Certificate Revocation List
   *
   * @remarks
   * Downloads the client certificate revocation list for the specified Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportClientVpnClientCertificateRevocationList(
    request: Operations.ExportClientVpnClientCertificateRevocationListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExportClientVpnClientCertificateRevocationList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionExportClientVpnClientCertificateRevocationListRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Export Client Vpn Client Configuration
   *
   * @remarks
   * Downloads the contents of the Client VPN endpoint configuration file for the specified Client
   * VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and
   * certificate information clients need to establish a connection with the Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportClientVpnClientConfiguration(
    request: Operations.ExportClientVpnClientConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExportClientVpnClientConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionExportClientVpnClientConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Export Verified Access Instance Client Configuration
   *
   * @remarks
   * Exports the client configuration for a Verified Access instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportVerifiedAccessInstanceClientConfiguration(
    request: Operations.ExportVerifiedAccessInstanceClientConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExportVerifiedAccessInstanceClientConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionExportVerifiedAccessInstanceClientConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Active Vpn Tunnel Status
   *
   * @remarks
   * Returns the currently negotiated security parameters for an active VPN tunnel, including IKE
   * version, DH groups, encryption algorithms, and integrity algorithms.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getActiveVpnTunnelStatus(
    request: Operations.GetActiveVpnTunnelStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetActiveVpnTunnelStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetActiveVpnTunnelStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Associated Enclave Certificate Iam Roles
   *
   * @remarks
   * Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also
   * returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate,
   * certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key
   * that's used to encrypt the private key.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAssociatedEnclaveCertificateIamRoles(
    request: Operations.GetAssociatedEnclaveCertificateIamRolesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAssociatedEnclaveCertificateIamRoles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetAssociatedEnclaveCertificateIamRolesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Associated Ipv6Pool Cidrs
   *
   * @remarks
   * Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAssociatedIpv6PoolCidrs(
    request: Operations.GetAssociatedIpv6PoolCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAssociatedIpv6PoolCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetAssociatedIpv6PoolCidrsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Aws Network Performance Data
   *
   * @remarks
   * Gets network performance data.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAwsNetworkPerformanceData(
    request: Operations.GetAwsNetworkPerformanceDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAwsNetworkPerformanceData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetAwsNetworkPerformanceDataRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Manager Attributes
   *
   * @remarks
   * Retrieves the current configuration and status of EC2 Capacity Manager for your account,
   * including enablement status, Organizations access settings, and data ingestion status.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityManagerAttributes(
    request: Operations.GetCapacityManagerAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityManagerAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetCapacityManagerAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Manager Metric Data
   *
   * @remarks
   * Retrieves capacity usage metrics for your EC2 resources. Returns time-series data for metrics
   * like unused capacity, utilization rates, and costs across On-Demand, Spot, and Capacity
   * Reservations. Data can be grouped and filtered by various dimensions such as region, account,
   * and instance family.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityManagerMetricData(
    request: Operations.GetCapacityManagerMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityManagerMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetCapacityManagerMetricDataRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Manager Metric Dimensions
   *
   * @remarks
   * Retrieves the available dimension values for capacity metrics within a specified time range.
   * This is useful for discovering what accounts, regions, instance families, and other dimensions
   * have data available for filtering and grouping.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityManagerMetricDimensions(
    request: Operations.GetCapacityManagerMetricDimensionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityManagerMetricDimensions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetCapacityManagerMetricDimensionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Manager Monitored Tag Keys
   *
   * @remarks
   * Retrieves the tag keys that are currently being monitored by EC2 Capacity Manager. Monitored
   * tag keys are included as dimensions in capacity metric data, enabling you to group and filter
   * metrics by tag values.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityManagerMonitoredTagKeys(
    request: Operations.GetCapacityManagerMonitoredTagKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityManagerMonitoredTagKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetCapacityManagerMonitoredTagKeysRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Manager Supportability Scores
   *
   * @remarks
   * Scores how well each instance type and Availability Zone combination can support a capacity
   * request, based on current Amazon EC2 capacity. The response includes a score for each
   * combination and an aggregate score for all combinations in the request. This action doesn't
   * launch or reserve instances, and a score doesn't guarantee that a later launch will succeed.
   * Call this action in the Region where you turned on Capacity Manager. A single request can
   * include Availability Zones in any Region. Real-time supportability checks are available only to
   * Amazon Web Services Support customers on the Unified Operations plan. For more information, see
   * Check supportability in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityManagerSupportabilityScores(
    request: Operations.GetCapacityManagerSupportabilityScoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityManagerSupportabilityScores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetCapacityManagerSupportabilityScoresRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Capacity Reservation Usage
   *
   * @remarks
   * Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it
   * shows usage information for the Capacity Reservation owner and each Amazon Web Services account
   * that is currently using the shared capacity. If the Capacity Reservation is not shared, it
   * shows only the Capacity Reservation owner's usage.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityReservationUsage(
    request: Operations.GetCapacityReservationUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCapacityReservationUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetCapacityReservationUsageRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Coip Pool Usage
   *
   * @remarks
   * Describes the allocations from the specified customer-owned address pool.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoipPoolUsage(
    request: Operations.GetCoipPoolUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCoipPoolUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetCoipPoolUsageRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Console Output
   *
   * @remarks
   * Gets the console output for the specified instance. For Linux instances, the instance console
   * output displays the exact console output that would normally be displayed on a physical monitor
   * attached to a computer. For Windows instances, the instance console output includes the last
   * three system event log errors. For more information, see Instance console output in the Amazon
   * EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConsoleOutput(
    request: Operations.GetConsoleOutputRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetConsoleOutput"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetConsoleOutputRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Console Screenshot
   *
   * @remarks
   * Retrieve a JPG-format screenshot of a running instance to help with troubleshooting. The
   * returned content is Base64-encoded. For more information, see Instance console output in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConsoleScreenshot(
    request: Operations.GetConsoleScreenshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetConsoleScreenshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetConsoleScreenshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Declarative Policies Report Summary
   *
   * @remarks
   * Retrieves a summary of the account status report. To view the full report, download it from the
   * Amazon S3 bucket where it was saved. Reports are accessible only when they have the complete
   * status. Reports with other statuses (running, cancelled, or error) are not available in the S3
   * bucket. For more information about downloading objects from an S3 bucket, see Downloading
   * objects in the Amazon Simple Storage Service User Guide. For more information, see Generating
   * the account status report for declarative policies in the Amazon Web Services Organizations
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDeclarativePoliciesReportSummary(
    request: Operations.GetDeclarativePoliciesReportSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetDeclarativePoliciesReportSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetDeclarativePoliciesReportSummaryRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Default Credit Specification
   *
   * @remarks
   * Describes the default credit option for CPU usage of a burstable performance instance family.
   * For more information, see Burstable performance instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDefaultCreditSpecification(
    request: Operations.GetDefaultCreditSpecificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetDefaultCreditSpecification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetDefaultCreditSpecificationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Enabled Ipam Policy
   *
   * @remarks
   * Gets the enabled IPAM policy. An IPAM policy is a set of rules that define how public IPv4
   * addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule maps an
   * Amazon Web Services service to IPAM pools that the service will use to get IP addresses. A
   * single policy can have multiple rules and be applied to multiple Amazon Web Services Regions.
   * If the IPAM pool run out of addresses then the services fallback to Amazon-provided IP
   * addresses. A policy can be applied to an individual Amazon Web Services account or an entity
   * within Amazon Web Services Organizations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnabledIpamPolicy(
    request: Operations.GetEnabledIpamPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetEnabledIpamPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetEnabledIpamPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Flow Logs Integration Template
   *
   * @remarks
   * Generates a CloudFormation template that streamlines and automates the integration of VPC flow
   * logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow
   * logs data. Based on the information that you provide, we configure resources in the template to
   * do the following: Create a table in Athena that maps fields to a custom log format Create a
   * Lambda function that updates the table with new partitions on a daily, weekly, or monthly basis
   * Create a table partitioned between two timestamps in the past Create a set of named queries in
   * Athena that you can use to get started quickly GetFlowLogsIntegrationTemplate does not support
   * integration between Amazon Web Services Transit Gateway Flow Logs or Amazon Web Services Cloud
   * WAN Flow Logs and Amazon Athena.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowLogsIntegrationTemplate(
    request: Operations.GetFlowLogsIntegrationTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetFlowLogsIntegrationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetFlowLogsIntegrationTemplateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Groups For Capacity Reservation
   *
   * @remarks
   * Lists the resource groups to which a Capacity Reservation has been added.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGroupsForCapacityReservation(
    request: Operations.GetGroupsForCapacityReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetGroupsForCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetGroupsForCapacityReservationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Host Reservation Purchase Preview
   *
   * @remarks
   * Preview a reservation purchase with configurations that match those of your Dedicated Host. You
   * must have active Dedicated Hosts in your account before you purchase a reservation. This is a
   * preview of the PurchaseHostReservation action and does not result in the offering being
   * purchased.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHostReservationPurchasePreview(
    request: Operations.GetHostReservationPurchasePreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetHostReservationPurchasePreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetHostReservationPurchasePreviewRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Image Ancestry
   *
   * @remarks
   * Retrieves the ancestry chain of the specified AMI, tracing its lineage back to the root AMI.
   * For more information, see AMI ancestry in Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImageAncestry(
    request: Operations.GetImageAncestryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetImageAncestry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetImageAncestryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Image Block Public Access State
   *
   * @remarks
   * Gets the current state of block public access for AMIs at the account level in the specified
   * Amazon Web Services Region. For more information, see Block public access to your AMIs in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImageBlockPublicAccessState(
    request: Operations.GetImageBlockPublicAccessStateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetImageBlockPublicAccessState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetImageBlockPublicAccessStateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Image Findings
   *
   * @remarks
   * Describes the Amazon Inspector vulnerability findings for the specified AMI. You can get
   * findings for AMIs that you own, AMIs that are shared with you, and public AMIs. Amazon
   * Inspector returns findings only for AMIs that it has scanned.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImageFindings(
    request: Operations.GetImageFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetImageFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetImageFindingsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Instance Metadata Defaults
   *
   * @remarks
   * Gets the default instance metadata service (IMDS) settings that are set at the account level in
   * the specified Amazon Web Services Region. For more information, see Order of precedence for
   * instance metadata options in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceMetadataDefaults(
    request: Operations.GetInstanceMetadataDefaultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetInstanceMetadataDefaults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetInstanceMetadataDefaultsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Instance Tpm Ek Pub
   *
   * @remarks
   * Gets the public endorsement key associated with the Nitro Trusted Platform Module (NitroTPM)
   * for the specified instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceTpmEkPub(
    request: Operations.GetInstanceTpmEkPubRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetInstanceTpmEkPub"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetInstanceTpmEkPubRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Instance Types From Instance Requirements
   *
   * @remarks
   * Returns a list of instance types with the specified instance attributes. You can use the
   * response to preview the instance types without launching instances. Note that the response does
   * not consider capacity. When you specify multiple parameters, you get instance types that
   * satisfy all of the specified parameters. If you specify multiple values for a parameter, you
   * get instance types that satisfy any of the specified values. For more information, see Preview
   * instance types with specified attributes, Specify attributes for instance type selection for
   * EC2 Fleet or Spot Fleet, and Spot placement score in the Amazon EC2 User Guide, and Creating
   * mixed instance groups using attribute-based instance type selection in the Amazon EC2 Auto
   * Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceTypesFromInstanceRequirements(
    request: Operations.GetInstanceTypesFromInstanceRequirementsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetInstanceTypesFromInstanceRequirements"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetInstanceTypesFromInstanceRequirementsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Instance Uefi Data
   *
   * @remarks
   * A binary representation of the UEFI variable store. Only non-volatile variables are stored.
   * This is a base64 encoded and zlib compressed binary value that must be properly encoded. When
   * you use register-image to create an AMI, you can create an exact copy of your variable store by
   * passing the UEFI data in the UefiData parameter. You can modify the UEFI data by using the
   * python-uefivars tool on GitHub. You can use the tool to convert the UEFI data into a
   * human-readable format (JSON), which you can inspect and modify, and then convert back into the
   * binary format to use with register-image. For more information, see UEFI Secure Boot in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceUefiData(
    request: Operations.GetInstanceUefiDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetInstanceUefiData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetInstanceUefiDataRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Address History
   *
   * @remarks
   * Retrieve historical information about a CIDR within an IPAM scope. For more information, see
   * View the history of IP addresses in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamAddressHistory(
    request: Operations.GetIpamAddressHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamAddressHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetIpamAddressHistoryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Discovered Accounts
   *
   * @remarks
   * Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is
   * monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services
   * Organizations, all accounts in the organization are discovered accounts. Only the IPAM account
   * can get all discovered accounts in the organization.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamDiscoveredAccounts(
    request: Operations.GetIpamDiscoveredAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamDiscoveredAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetIpamDiscoveredAccountsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Discovered Public Addresses
   *
   * @remarks
   * Gets the public IP addresses that have been discovered by IPAM.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamDiscoveredPublicAddresses(
    request: Operations.GetIpamDiscoveredPublicAddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamDiscoveredPublicAddresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamDiscoveredPublicAddressesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Discovered Resource Cidrs
   *
   * @remarks
   * Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered
   * resource is a resource CIDR monitored under a resource discovery. The following resources can
   * be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamDiscoveredResourceCidrs(
    request: Operations.GetIpamDiscoveredResourceCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamDiscoveredResourceCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetIpamDiscoveredResourceCidrsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Discovered Routes
   *
   * @remarks
   * Retrieves Border Gateway Protocol (BGP) routes discovered by IPAM resource discovery for a
   * specified Region. Use this operation to view the Bring Your Own IP (BYOIP) address ranges that
   * are currently advertised through BGP. We recommend using pagination to ensure that the
   * operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamDiscoveredRoutes(
    request: Operations.GetIpamDiscoveredRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamDiscoveredRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetIpamDiscoveredRoutesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Internet Registry Association Asns
   *
   * @remarks
   * Retrieves Autonomous System Numbers (ASNs) registered with an internet registry for an IPAM
   * internet registry association. We recommend using pagination to ensure that the operation
   * returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamInternetRegistryAssociationAsns(
    request: Operations.GetIpamInternetRegistryAssociationAsnsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamInternetRegistryAssociationAsns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamInternetRegistryAssociationAsnsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Internet Registry Association Cidrs
   *
   * @remarks
   * Retrieves IP address CIDRs registered with an internet registry for an IPAM internet registry
   * association. We recommend using pagination to ensure that the operation returns quickly and
   * successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamInternetRegistryAssociationCidrs(
    request: Operations.GetIpamInternetRegistryAssociationCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamInternetRegistryAssociationCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamInternetRegistryAssociationCidrsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Policy Allocation Rules
   *
   * @remarks
   * Gets the allocation rules for an IPAM policy. An IPAM policy is a set of rules that define how
   * public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each rule
   * maps an Amazon Web Services service to IPAM pools that the service will use to get IP
   * addresses. A single policy can have multiple rules and be applied to multiple Amazon Web
   * Services Regions. If the IPAM pool run out of addresses then the services fallback to
   * Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services
   * account or an entity within Amazon Web Services Organizations. Allocation rules are optional
   * configurations within an IPAM policy that map Amazon Web Services resource types to specific
   * IPAM pools. If no rules are defined, the resource types default to using Amazon-provided IP
   * addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPolicyAllocationRules(
    request: Operations.GetIpamPolicyAllocationRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPolicyAllocationRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetIpamPolicyAllocationRulesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Policy Organization Targets
   *
   * @remarks
   * Gets the Amazon Web Services Organizations targets for an IPAM policy. An IPAM policy is a set
   * of rules that define how public IPv4 addresses from IPAM pools are allocated to Amazon Web
   * Services resources. Each rule maps an Amazon Web Services service to IPAM pools that the
   * service will use to get IP addresses. A single policy can have multiple rules and be applied to
   * multiple Amazon Web Services Regions. If the IPAM pool run out of addresses then the services
   * fallback to Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web
   * Services account or an entity within Amazon Web Services Organizations. A target can be an
   * individual Amazon Web Services account or an entity within an Amazon Web Services Organization
   * to which an IPAM policy can be applied.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPolicyOrganizationTargets(
    request: Operations.GetIpamPolicyOrganizationTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPolicyOrganizationTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamPolicyOrganizationTargetsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Pool Cidrs
   *
   * @remarks
   * Get the CIDRs provisioned to an IPAM pool.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPoolCidrs(
    request: Operations.GetIpamPoolCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPoolCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetIpamPoolCidrsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Prefix List Resolver Rules
   *
   * @remarks
   * Retrieves the CIDR selection rules for an IPAM prefix list resolver. Use this operation to view
   * the business logic that determines which CIDRs are selected for synchronization with prefix
   * lists.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPrefixListResolverRules(
    request: Operations.GetIpamPrefixListResolverRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPrefixListResolverRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetIpamPrefixListResolverRulesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Prefix List Resolver Version Entries
   *
   * @remarks
   * Retrieves the CIDR entries for a specific version of an IPAM prefix list resolver. This shows
   * the actual CIDRs that were selected and synchronized at a particular point in time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPrefixListResolverVersionEntries(
    request: Operations.GetIpamPrefixListResolverVersionEntriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPrefixListResolverVersionEntries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamPrefixListResolverVersionEntriesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Prefix List Resolver Versions
   *
   * @remarks
   * Retrieves version information for an IPAM prefix list resolver. Each version is a snapshot of
   * what CIDRs matched your rules at that moment in time. The version number increments every time
   * the CIDR list changes due to infrastructure changes. Version example: Initial State (Version 1)
   * Production environment: vpc-prod-web (10.1.0.0/16) - tagged env=prod vpc-prod-db (10.2.0.0/16)
   * - tagged env=prod Resolver rule: Include all VPCs tagged env=prod Version 1 CIDRs: 10.1.0.0/16,
   * 10.2.0.0/16 Infrastructure Change (Version 2) New VPC added: vpc-prod-api (10.3.0.0/16) -
   * tagged env=prod IPAM automatically detects the change and creates a new version. Version 2
   * CIDRs: 10.1.0.0/16, 10.2.0.0/16, 10.3.0.0/16
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPrefixListResolverVersions(
    request: Operations.GetIpamPrefixListResolverVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPrefixListResolverVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamPrefixListResolverVersionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Resource Cidrs
   *
   * @remarks
   * Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more
   * than one resource discovery, the resource CIDRs across all of the resource discoveries is
   * returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor
   * resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamResourceCidrs(
    request: Operations.GetIpamResourceCidrsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamResourceCidrs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetIpamResourceCidrsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Route Origin Authorizations
   *
   * @remarks
   * Retrieves the current Route Origin Authorizations (ROAs) published to the RPKI for an IPAM
   * internet registry association. We recommend using pagination to ensure that the operation
   * returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamRouteOriginAuthorizations(
    request: Operations.GetIpamRouteOriginAuthorizationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamRouteOriginAuthorizations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamRouteOriginAuthorizationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Route Protection Findings
   *
   * @remarks
   * Retrieves route protection findings for an IPAM. Route protection findings show the Resource
   * Public Key Infrastructure (RPKI) validation status of your Bring Your Own IP (BYOIP) routes.
   * Findings identify routes that have valid, invalid, or unknown validation states. We recommend
   * using pagination to ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamRouteProtectionFindings(
    request: Operations.GetIpamRouteProtectionFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamRouteProtectionFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetIpamRouteProtectionFindingsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ipam Routing Policy Registration Deltas
   *
   * @remarks
   * Retrieves the history of routing policy registration changes for an IPAM internet registry
   * association. We recommend using pagination to ensure that the operation returns quickly and
   * successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamRoutingPolicyRegistrationDeltas(
    request: Operations.GetIpamRoutingPolicyRegistrationDeltasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamRoutingPolicyRegistrationDeltas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetIpamRoutingPolicyRegistrationDeltasRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Launch Template Data
   *
   * @remarks
   * Retrieves the configuration data of the specified instance. You can use this data to create a
   * launch template. This action calls on other describe actions to get instance information.
   * Depending on your instance configuration, you may need to allow the following actions in your
   * IAM policy: DescribeSpotInstanceRequests, DescribeInstanceCreditSpecifications,
   * DescribeVolumes, and DescribeInstanceAttribute. Or, you can allow describe* depending on your
   * instance requirements.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLaunchTemplateData(
    request: Operations.GetLaunchTemplateDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetLaunchTemplateData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetLaunchTemplateDataRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Managed Prefix List Associations
   *
   * @remarks
   * Gets information about the resources that are associated with the specified managed prefix
   * list.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getManagedPrefixListAssociations(
    request: Operations.GetManagedPrefixListAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetManagedPrefixListAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetManagedPrefixListAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Managed Prefix List Entries
   *
   * @remarks
   * Gets information about the entries for a specified managed prefix list.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getManagedPrefixListEntries(
    request: Operations.GetManagedPrefixListEntriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetManagedPrefixListEntries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetManagedPrefixListEntriesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Managed Resource Visibility
   *
   * @remarks
   * Retrieves the managed resource visibility configuration for the account. The response indicates
   * whether managed resources are hidden or visible by default.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getManagedResourceVisibility(
    request: Operations.GetManagedResourceVisibilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetManagedResourceVisibility"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetManagedResourceVisibilityRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Network Insights Access Scope Analysis Findings
   *
   * @remarks
   * Gets the findings for the specified Network Access Scope analysis.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkInsightsAccessScopeAnalysisFindings(
    request: Operations.GetNetworkInsightsAccessScopeAnalysisFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetNetworkInsightsAccessScopeAnalysisFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetNetworkInsightsAccessScopeAnalysisFindingsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Network Insights Access Scope Content
   *
   * @remarks
   * Gets the content for the specified Network Access Scope.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkInsightsAccessScopeContent(
    request: Operations.GetNetworkInsightsAccessScopeContentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetNetworkInsightsAccessScopeContent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetNetworkInsightsAccessScopeContentRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Password Data
   *
   * @remarks
   * Retrieves the encrypted administrator password for a running Windows instance. The Windows
   * password is generated at boot by the EC2Config service or EC2Launch scripts (Windows Server
   * 2016 and later). This usually only happens the first time an instance is launched. For more
   * information, see EC2Config and EC2Launch in the Amazon EC2 User Guide. For the EC2Config
   * service, the password is not generated for rebundled AMIs unless Ec2SetPassword is enabled
   * before bundling. The password is encrypted using the key pair that you specified when you
   * launched the instance. You must provide the corresponding key pair file. When you launch an
   * instance, password generation and encryption may take a few minutes. If you try to retrieve the
   * password before it's available, the output returns an empty string. We recommend that you wait
   * up to 15 minutes after launching an instance before trying to retrieve the generated password.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPasswordData(
    request: Operations.GetPasswordDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetPasswordData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetPasswordDataRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Reserved Instances Exchange Quote
   *
   * @remarks
   * Returns a quote and exchange information for exchanging one or more specified Convertible
   * Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be
   * performed, the reason is returned in the response. Use AcceptReservedInstancesExchangeQuote to
   * perform the exchange.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getReservedInstancesExchangeQuote(
    request: Operations.GetReservedInstancesExchangeQuoteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetReservedInstancesExchangeQuote"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetReservedInstancesExchangeQuoteRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Route Server Associations
   *
   * @remarks
   * Gets information about the associations for the specified route server. A route server
   * association is the connection established between a route server and a VPC. For more
   * information see Dynamic routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteServerAssociations(
    request: Operations.GetRouteServerAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRouteServerAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetRouteServerAssociationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Route Server Routing Database
   *
   * @remarks
   * Gets the routing database for the specified route server. The Routing Information Base (RIB)
   * serves as a database that stores all the routing information and network topology data
   * collected by a router or routing system, such as routes learned from BGP peers. The RIB is
   * constantly updated as new routing information is received or existing routes change. This
   * ensures that the route server always has the most current view of the network topology and can
   * make optimal routing decisions. Amazon VPC Route Server simplifies routing for traffic between
   * workloads that are deployed within a VPC and its internet gateways. With this feature, VPC
   * Route Server dynamically updates VPC and internet gateway route tables with your preferred IPv4
   * or IPv6 routes to achieve routing fault tolerance for those workloads. This enables you to
   * automatically reroute traffic within a VPC, which increases the manageability of VPC routing
   * and interoperability with third-party workloads. Route server supports the follow route table
   * types: VPC route tables not associated with subnets Subnet route tables Internet gateway route
   * tables Route server does not support route tables associated with virtual private gateway
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteServerRoutingDatabase(
    request: Operations.GetRouteServerRoutingDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRouteServerRoutingDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetRouteServerRoutingDatabaseRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Serial Console Access Status
   *
   * @remarks
   * Retrieves the access status of your account to the EC2 serial console of all instances. By
   * default, access to the EC2 serial console is disabled for your account. For more information,
   * see Manage account access to the EC2 serial console in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSerialConsoleAccessStatus(
    request: Operations.GetSerialConsoleAccessStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSerialConsoleAccessStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetSerialConsoleAccessStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Snapshot Block Public Access State
   *
   * @remarks
   * Gets the current state of block public access for snapshots setting for the account and Region.
   * For more information, see Block public access for snapshots in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSnapshotBlockPublicAccessState(
    request: Operations.GetSnapshotBlockPublicAccessStateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSnapshotBlockPublicAccessState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetSnapshotBlockPublicAccessStateRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Spot Placement Scores
   *
   * @remarks
   * Calculates the Spot placement score for a Region or Availability Zone based on the specified
   * target capacity and compute requirements. You can specify your compute requirements either by
   * using InstanceRequirementsWithMetadata and letting Amazon EC2 choose the optimal instance types
   * to fulfill your Spot request, or you can specify the instance types by using InstanceTypes. For
   * more information, see Spot placement score in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSpotPlacementScores(
    request: Operations.GetSpotPlacementScoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSpotPlacementScores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetSpotPlacementScoresRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Attachment Nat Configuration
   *
   * @remarks
   * Describes the NAT configuration for the specified transit gateway attachment. Only the owner of
   * the transit gateway can describe the NAT configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayAttachmentNatConfiguration(
    request: Operations.GetTransitGatewayAttachmentNatConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayAttachmentNatConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetTransitGatewayAttachmentNatConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Attachment Propagations
   *
   * @remarks
   * Lists the route tables to which the specified resource attachment propagates routes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayAttachmentPropagations(
    request: Operations.GetTransitGatewayAttachmentPropagationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayAttachmentPropagations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetTransitGatewayAttachmentPropagationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Policy Table Associations
   *
   * @remarks
   * Gets a list of the transit gateway policy table associations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayPolicyTableAssociations(
    request: Operations.GetTransitGatewayPolicyTableAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayPolicyTableAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetTransitGatewayPolicyTableAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Route Table Associations
   *
   * @remarks
   * Gets information about the associations for the specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayRouteTableAssociations(
    request: Operations.GetTransitGatewayRouteTableAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayRouteTableAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetTransitGatewayRouteTableAssociationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Verified Access Endpoint Policy
   *
   * @remarks
   * Get the Verified Access policy associated with the endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVerifiedAccessEndpointPolicy(
    request: Operations.GetVerifiedAccessEndpointPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVerifiedAccessEndpointPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetVerifiedAccessEndpointPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Verified Access Endpoint Targets
   *
   * @remarks
   * Gets the targets for the specified network CIDR endpoint for Verified Access.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVerifiedAccessEndpointTargets(
    request: Operations.GetVerifiedAccessEndpointTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVerifiedAccessEndpointTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetVerifiedAccessEndpointTargetsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Verified Access Group Policy
   *
   * @remarks
   * Shows the contents of the Verified Access policy associated with the group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVerifiedAccessGroupPolicy(
    request: Operations.GetVerifiedAccessGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVerifiedAccessGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetVerifiedAccessGroupPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Vpc Resources Blocking Encryption Enforcement
   *
   * @remarks
   * Gets information about resources in a VPC that are blocking encryption enforcement. For more
   * information, see Enforce VPC encryption in transit in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcResourcesBlockingEncryptionEnforcement(
    request: Operations.GetVpcResourcesBlockingEncryptionEnforcementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVpcResourcesBlockingEncryptionEnforcement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetVpcResourcesBlockingEncryptionEnforcementRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Vpn Connection Device Sample Configuration
   *
   * @remarks
   * Download an Amazon Web Services-provided sample configuration file to be used with the customer
   * gateway device specified for your Site-to-Site VPN connection.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpnConnectionDeviceSampleConfiguration(
    request: Operations.GetVpnConnectionDeviceSampleConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVpnConnectionDeviceSampleConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetVpnConnectionDeviceSampleConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Vpn Connection Device Types
   *
   * @remarks
   * Obtain a list of customer gateway devices for which sample configuration files can be provided.
   * The request has no additional parameters. You can also see the list of device types with sample
   * configuration files available under Your customer gateway device in the Amazon Web Services
   * Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpnConnectionDeviceTypes(
    request: Operations.GetVpnConnectionDeviceTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVpnConnectionDeviceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetVpnConnectionDeviceTypesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Vpn Tunnel Replacement Status
   *
   * @remarks
   * Get details of available tunnel endpoint maintenance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpnTunnelReplacementStatus(
    request: Operations.GetVpnTunnelReplacementStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetVpnTunnelReplacementStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetVpnTunnelReplacementStatusRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Import Client Vpn Client Certificate Revocation List
   *
   * @remarks
   * Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a
   * client certificate revocation list overwrites the existing client certificate revocation list.
   * Uploading a client certificate revocation list resets existing client connections.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importClientVpnClientCertificateRevocationList(
    request: Operations.ImportClientVpnClientCertificateRevocationListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportClientVpnClientCertificateRevocationList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionImportClientVpnClientCertificateRevocationListRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Lock Snapshot
   *
   * @remarks
   * Locks an Amazon EBS snapshot in either governance or compliance mode to protect it against
   * accidental or malicious deletions for a specific duration. A locked snapshot can't be deleted.
   * You can also use this action to modify the lock settings for a snapshot that is already locked.
   * The allowed modifications depend on the lock mode and lock state: If the snapshot is locked in
   * governance mode, you can modify the lock mode and the lock duration or lock expiration date. If
   * the snapshot is locked in compliance mode and it is in the cooling-off period, you can modify
   * the lock mode and the lock duration or lock expiration date. If the snapshot is locked in
   * compliance mode and the cooling-off period has lapsed, you can only increase the lock duration
   * or extend the lock expiration date.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lockSnapshot(
    request: Operations.LockSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=LockSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionLockSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Account Vpc Encryption Control
   *
   * @remarks
   * Modifies the account-level VPC Encryption Control configuration. This sets the encryption
   * control mode and resource exclusions that apply to the VPCs in your account. VPC Encryption
   * Control enables you to enforce encryption for all data in transit within and between VPCs to
   * meet compliance requirements. For more information, see Enforce VPC encryption in transit in
   * the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyAccountVpcEncryptionControl(
    request: Operations.ModifyAccountVpcEncryptionControlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyAccountVpcEncryptionControl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyAccountVpcEncryptionControlRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Address Attribute
   *
   * @remarks
   * Modifies an attribute of the specified Elastic IP address. For requirements, see Using reverse
   * DNS for email applications.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyAddressAttribute(
    request: Operations.ModifyAddressAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyAddressAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyAddressAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Availability Zone Group
   *
   * @remarks
   * Changes the opt-in status of the specified zone group for your account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyAvailabilityZoneGroup(
    request: Operations.ModifyAvailabilityZoneGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyAvailabilityZoneGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyAvailabilityZoneGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Default Credit Specification
   *
   * @remarks
   * Modifies the default credit option for CPU usage of burstable performance instances. The
   * default credit option is set at the account level per Amazon Web Services Region, and is
   * specified per instance family. All new burstable performance instances in the account launch
   * using the default credit option. ModifyDefaultCreditSpecification is an asynchronous operation,
   * which works at an Amazon Web Services Region level and modifies the credit option for each
   * Availability Zone. All zones in a Region are updated within five minutes. But if instances are
   * launched during this operation, they might not get the new credit option until the zone is
   * updated. To verify whether the update has occurred, you can call GetDefaultCreditSpecification
   * and check DefaultCreditSpecification for updates. For more information, see Burstable
   * performance instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDefaultCreditSpecification(
    request: Operations.ModifyDefaultCreditSpecificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDefaultCreditSpecification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyDefaultCreditSpecificationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Hosts
   *
   * @remarks
   * Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any
   * instances that you launch with a tenancy of host but without a specific host ID are placed onto
   * any available Dedicated Host in your account that has auto-placement enabled. When
   * auto-placement is disabled, you need to provide a host ID to have the instance launch onto a
   * specific host. If no host ID is provided, the instance is launched onto a suitable host with
   * auto-placement enabled. You can also use this API action to modify a Dedicated Host to support
   * either multiple instance types in an instance family, or to support a specific instance type
   * only.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyHosts(
    request: Operations.ModifyHostsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyHosts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyHostsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Id Format
   *
   * @remarks
   * Modifies the ID format for the specified resource on a per-Region basis. You can specify that
   * resources should receive longer IDs (17-character IDs) when they are created. This request can
   * only be used to modify longer ID settings for resource types that are within the opt-in period.
   * Resources currently in their opt-in period include: bundle | conversion-task | customer-gateway
   * | dhcp-options | elastic-ip-allocation | elastic-ip-association | export-task | flow-log |
   * image | import-task | internet-gateway | network-acl | network-acl-association |
   * network-interface | network-interface-attachment | prefix-list | route-table |
   * route-table-association | security-group | subnet | subnet-cidr-block-association | vpc |
   * vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection | vpn-connection |
   * vpn-gateway. This setting applies to the IAM user who makes the request; it does not apply to
   * the entire Amazon Web Services account. By default, an IAM user defaults to the same settings
   * as the root user. If you're using this action as the root user, then these settings apply to
   * the entire account, unless an IAM user explicitly overrides these settings for themselves. For
   * more information
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIdFormat(
    request: Operations.ModifyIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIdFormatRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Identity Id Format
   *
   * @remarks
   * Modifies the ID format of a resource for a specified IAM user, IAM role, or the root user for
   * an account; or all IAM users, IAM roles, and the root user for an account. You can specify that
   * resources should receive longer IDs (17-character IDs) when they are created. This request can
   * only be used to modify longer ID settings for resource types that are within the opt-in period.
   * Resources currently in their opt-in period include: bundle | conversion-task | customer-gateway
   * | dhcp-options | elastic-ip-allocation | elastic-ip-association | export-task | flow-log |
   * image | import-task | internet-gateway | network-acl | network-acl-association |
   * network-interface | network-interface-attachment | prefix-list | route-table |
   * route-table-association | security-group | subnet | subnet-cidr-block-association | vpc |
   * vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection | vpn-connection |
   * vpn-gateway. For more information, see Resource IDs in the Amazon Elastic Compute Cloud User
   * Guide. This setting applies to the principal specified in the request; it does not apply to the
   * principal that makes the request. Resources created with longer IDs are visible to all IAM
   * roles and users,
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIdentityIdFormat(
    request: Operations.ModifyIdentityIdFormatRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIdentityIdFormat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIdentityIdFormatRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Capacity Reservation Attributes
   *
   * @remarks
   * Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure
   * an instance to target a specific Capacity Reservation, run in any open Capacity Reservation
   * with matching attributes, run in On-Demand Instance capacity, or only run in a Capacity
   * Reservation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceCapacityReservationAttributes(
    request: Operations.ModifyInstanceCapacityReservationAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceCapacityReservationAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyInstanceCapacityReservationAttributesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Cpu Options
   *
   * @remarks
   * By default, all vCPUs for the instance type are active when you launch an instance. When you
   * configure the number of active vCPUs for the instance, it can help you save on licensing costs
   * and optimize performance. The base cost of the instance remains unchanged. The number of active
   * vCPUs equals the number of threads per CPU core multiplied by the number of cores. The instance
   * must be in a Stopped state before you make changes. Some instance type options do not support
   * this capability. For more information, see Supported CPU options in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceCpuOptions(
    request: Operations.ModifyInstanceCpuOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceCpuOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceCpuOptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Credit Specification
   *
   * @remarks
   * Modifies the credit option for CPU usage on a running or stopped burstable performance
   * instance. The credit options are standard and unlimited. For more information, see Burstable
   * performance instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceCreditSpecification(
    request: Operations.ModifyInstanceCreditSpecificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceCreditSpecification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyInstanceCreditSpecificationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Event Start Time
   *
   * @remarks
   * Modifies the start time for a scheduled Amazon EC2 instance event.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceEventStartTime(
    request: Operations.ModifyInstanceEventStartTimeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceEventStartTime"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceEventStartTimeRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Maintenance Options
   *
   * @remarks
   * Modifies the recovery behavior of your instance to disable simplified automatic recovery or set
   * the recovery behavior to default. The default configuration will not enable simplified
   * automatic recovery for an unsupported instance type. For more information, see Simplified
   * automatic recovery. Modifies the reboot migration behavior during a user-initiated reboot of an
   * instance that has a pending system-reboot event. For more information, see Enable or disable
   * reboot migration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceMaintenanceOptions(
    request: Operations.ModifyInstanceMaintenanceOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceMaintenanceOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyInstanceMaintenanceOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Metadata Defaults
   *
   * @remarks
   * Modifies the default instance metadata service (IMDS) settings at the account level in the
   * specified Amazon Web Services Region. To remove a parameter's account-level default setting,
   * specify no-preference. If an account-level setting is cleared with no-preference, then the
   * instance launch considers the other instance metadata settings. For more information, see Order
   * of precedence for instance metadata options in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceMetadataDefaults(
    request: Operations.ModifyInstanceMetadataDefaultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceMetadataDefaults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceMetadataDefaultsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Metadata Options
   *
   * @remarks
   * Modify the instance metadata parameters on a running or stopped instance. When you modify the
   * parameters on a stopped instance, they are applied when the instance is started. When you
   * modify the parameters on a running instance, the API responds with a state of “pending”. After
   * the parameter modifications are successfully applied to the instance, the state of the
   * modifications changes from “pending” to “applied” in subsequent describe-instances API calls.
   * For more information, see Instance metadata and user data in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceMetadataOptions(
    request: Operations.ModifyInstanceMetadataOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceMetadataOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceMetadataOptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Network Performance Options
   *
   * @remarks
   * Change the configuration of the network performance options for an existing instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceNetworkPerformanceOptions(
    request: Operations.ModifyInstanceNetworkPerformanceOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceNetworkPerformanceOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyInstanceNetworkPerformanceOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Instance Placement
   *
   * @remarks
   * Modifies the placement attributes for a specified instance. You can do the following: Modify
   * the affinity between an instance and a Dedicated Host. When affinity is set to host and the
   * instance is not associated with a specific Dedicated Host, the next time the instance is
   * started, it is automatically associated with the host on which it lands. If the instance is
   * restarted or rebooted, this relationship persists. Change the Dedicated Host with which an
   * instance is associated. Change the instance tenancy of an instance. Move an instance to or from
   * a placement group. At least one attribute for affinity, host ID, tenancy, or placement group
   * name must be specified in the request. Affinity and tenancy can be modified in the same
   * request. To modify the host ID, tenancy, placement group, or partition for an instance, the
   * instance must be in the stopped state.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstancePlacement(
    request: Operations.ModifyInstancePlacementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstancePlacement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyInstancePlacementRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Ipam Policy Allocation Rules
   *
   * @remarks
   * Modifies the allocation rules in an IPAM policy. An IPAM policy is a set of rules that define
   * how public IPv4 addresses from IPAM pools are allocated to Amazon Web Services resources. Each
   * rule maps an Amazon Web Services service to IPAM pools that the service will use to get IP
   * addresses. A single policy can have multiple rules and be applied to multiple Amazon Web
   * Services Regions. If the IPAM pool run out of addresses then the services fallback to
   * Amazon-provided IP addresses. A policy can be applied to an individual Amazon Web Services
   * account or an entity within Amazon Web Services Organizations. Allocation rules are optional
   * configurations within an IPAM policy that map Amazon Web Services resource types to specific
   * IPAM pools. If no rules are defined, the resource types default to using Amazon-provided IP
   * addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamPolicyAllocationRules(
    request: Operations.ModifyIpamPolicyAllocationRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamPolicyAllocationRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyIpamPolicyAllocationRulesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Ipam Resource Cidr
   *
   * @remarks
   * Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and
   * ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be
   * tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any
   * pool it has an allocation in. For more information, see Move resource CIDRs between scopes and
   * Change the monitoring state of resource CIDRs in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamResourceCidr(
    request: Operations.ModifyIpamResourceCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamResourceCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIpamResourceCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Managed Resource Visibility
   *
   * @remarks
   * Modifies the managed resource visibility configuration for the account. Use this operation to
   * control whether managed resources are hidden or visible by default. Visibility settings are
   * account-wide and affect all IAM principals uniformly. Hidden resources remain fully operational
   * and billable.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyManagedResourceVisibility(
    request: Operations.ModifyManagedResourceVisibilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyManagedResourceVisibility"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyManagedResourceVisibilityRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Private Dns Name Options
   *
   * @remarks
   * Modifies the options for instance hostnames for the specified instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyPrivateDnsNameOptions(
    request: Operations.ModifyPrivateDnsNameOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyPrivateDnsNameOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyPrivateDnsNameOptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Public Ip Dns Name Options
   *
   * @remarks
   * Modify public hostname options for a network interface. For more information, see EC2 instance
   * hostnames, DNS names, and domains in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyPublicIpDnsNameOptions(
    request: Operations.ModifyPublicIpDnsNameOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyPublicIpDnsNameOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyPublicIpDnsNameOptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Reserved Instances
   *
   * @remarks
   * Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance
   * count, or instance type. The Reserved Instances to be modified must be identical, except for
   * Availability Zone, network platform, and instance type. For more information, see Modify
   * Reserved Instances in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReservedInstances(
    request: Operations.ModifyReservedInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyReservedInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyReservedInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Security Group Rules
   *
   * @remarks
   * Modifies the rules of a security group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifySecurityGroupRules(
    request: Operations.ModifySecurityGroupRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifySecurityGroupRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifySecurityGroupRulesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Snapshot Tier
   *
   * @remarks
   * Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full
   * snapshot that includes all of the blocks of data that were written to the volume at the time
   * the snapshot was created, and moved from the standard tier to the archive tier. For more
   * information, see Archive Amazon EBS snapshots in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifySnapshotTier(
    request: Operations.ModifySnapshotTierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifySnapshotTier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifySnapshotTierRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Subnet Attribute
   *
   * @remarks
   * Modifies a subnet attribute. You can only modify one attribute at a time. Use this action to
   * modify subnets on Amazon Web Services Outposts. To modify a subnet on an Outpost rack, set both
   * MapCustomerOwnedIpOnLaunch and CustomerOwnedIpv4Pool. These two parameters act as a single
   * attribute. To modify a subnet on an Outpost server, set either EnableLniAtDeviceIndex or
   * DisableLniAtDeviceIndex. For more information about Amazon Web Services Outposts, see the
   * following: Outpost servers Outpost racks
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifySubnetAttribute(
    request: Operations.ModifySubnetAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifySubnetAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifySubnetAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Traffic Mirror Filter Network Services
   *
   * @remarks
   * Allows or restricts mirroring network services. By default, Amazon DNS network services are not
   * eligible for Traffic Mirror. Use AddNetworkServices to add network services to a Traffic Mirror
   * filter. When a network service is added to the Traffic Mirror filter, all traffic related to
   * that network service will be mirrored. When you no longer want to mirror network services, use
   * RemoveNetworkServices to remove the network services from the Traffic Mirror filter.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTrafficMirrorFilterNetworkServices(
    request: Operations.ModifyTrafficMirrorFilterNetworkServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTrafficMirrorFilterNetworkServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyTrafficMirrorFilterNetworkServicesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Transit Gateway Attachment Nat Configuration
   *
   * @remarks
   * Modifies the NAT configuration for the specified transit gateway attachment. Use this operation
   * to do the following: Enable or disable NAT gateway support for the attachment. Specify whether
   * the transit gateway installs routes for the NAT CIDRs. Replace the NAT gateway rules for the
   * attachment. Only the owner of the transit gateway can modify the NAT configuration. With NAT
   * gateway support enabled, the transit gateway translates addresses in each rule's
   * MatchSourceCidr range to the corresponding addresses in its NatCidr range. The transit gateway
   * applies changes asynchronously. To check the result, use
   * GetTransitGatewayAttachmentNatConfiguration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGatewayAttachmentNatConfiguration(
    request: Operations.ModifyTransitGatewayAttachmentNatConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGatewayAttachmentNatConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyTransitGatewayAttachmentNatConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Verified Access Endpoint Policy
   *
   * @remarks
   * Modifies the specified Amazon Web Services Verified Access endpoint policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessEndpointPolicy(
    request: Operations.ModifyVerifiedAccessEndpointPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessEndpointPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVerifiedAccessEndpointPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Verified Access Group Policy
   *
   * @remarks
   * Modifies the specified Amazon Web Services Verified Access group policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessGroupPolicy(
    request: Operations.ModifyVerifiedAccessGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVerifiedAccessGroupPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Verified Access Instance Logging Configuration
   *
   * @remarks
   * Modifies the logging configuration for the specified Amazon Web Services Verified Access
   * instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessInstanceLoggingConfiguration(
    request: Operations.ModifyVerifiedAccessInstanceLoggingConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessInstanceLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVerifiedAccessInstanceLoggingConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Volume Attribute
   *
   * @remarks
   * Modifies a volume attribute. By default, all I/O operations for the volume are suspended when
   * the data on the volume is determined to be potentially inconsistent, to prevent undetectable,
   * latent data corruption. The I/O access to the volume can be resumed by first enabling I/O
   * access and then checking the data consistency on your volume. You can change the default
   * behavior to resume I/O operations. We recommend that you change this only for boot volumes or
   * for volumes that are stateless or disposable.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVolumeAttribute(
    request: Operations.ModifyVolumeAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVolumeAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVolumeAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Attribute
   *
   * @remarks
   * Modifies the specified attribute of the specified VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcAttribute(
    request: Operations.ModifyVpcAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVpcAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Block Public Access Options
   *
   * @remarks
   * Modify VPC Block Public Access (BPA) options. VPC Block Public Access (BPA) enables you to
   * block resources in VPCs and subnets that you own in a Region from reaching or being reached
   * from the internet through internet gateways and egress-only internet gateways. To learn more
   * about VPC BPA, see Block public access to VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcBlockPublicAccessOptions(
    request: Operations.ModifyVpcBlockPublicAccessOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcBlockPublicAccessOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVpcBlockPublicAccessOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Endpoint Payer Responsibility
   *
   * @remarks
   * Modifies the billing account for VPC endpoint usage/charges.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpointPayerResponsibility(
    request: Operations.ModifyVpcEndpointPayerResponsibilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpointPayerResponsibility"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVpcEndpointPayerResponsibilityRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Endpoint Service Payer Responsibility
   *
   * @remarks
   * Modifies the payer responsibility for your VPC endpoint service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpointServicePayerResponsibility(
    request: Operations.ModifyVpcEndpointServicePayerResponsibilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpointServicePayerResponsibility"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVpcEndpointServicePayerResponsibilityRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Endpoint Service Permissions
   *
   * @remarks
   * Modifies the permissions for your VPC endpoint service. You can add or remove permissions for
   * service consumers (Amazon Web Services accounts, users, and IAM roles) to connect to your
   * endpoint service. Principal ARNs with path components aren't supported. If you grant
   * permissions to all principals, the service is public. Any users who know the name of a public
   * service can send a request to attach an endpoint. If the service does not require manual
   * approval, attachments are automatically approved.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpointServicePermissions(
    request: Operations.ModifyVpcEndpointServicePermissionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpointServicePermissions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVpcEndpointServicePermissionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Peering Connection Options
   *
   * @remarks
   * Modifies the VPC peering connection options on one side of a VPC peering connection. If the
   * peered VPCs are in the same Amazon Web Services account, you can enable DNS resolution for
   * queries from the local VPC. This ensures that queries from the local VPC resolve to private IP
   * addresses in the peer VPC. This option is not available if the peered VPCs are in different
   * Amazon Web Services accounts or different Regions. For peered VPCs in different Amazon Web
   * Services accounts, each Amazon Web Services account owner must initiate a separate request to
   * modify the peering connection options. For inter-region peering connections, you must use the
   * Region for the requester VPC to modify the requester VPC peering options and the Region for the
   * accepter VPC to modify the accepter VPC peering options. To verify which VPCs are the accepter
   * and the requester for a VPC peering connection, use the DescribeVpcPeeringConnections command.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcPeeringConnectionOptions(
    request: Operations.ModifyVpcPeeringConnectionOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcPeeringConnectionOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVpcPeeringConnectionOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpc Tenancy
   *
   * @remarks
   * Modifies the instance tenancy attribute of the specified VPC. You can change the instance
   * tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to
   * dedicated. After you modify the tenancy of the VPC, any new instances that you launch into the
   * VPC have a tenancy of default, unless you specify otherwise during launch. The tenancy of any
   * existing instances in the VPC is not affected. For more information, see Dedicated Instances in
   * the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcTenancy(
    request: Operations.ModifyVpcTenancyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcTenancy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVpcTenancyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpn Connection Options
   *
   * @remarks
   * Modifies the connection options for your Site-to-Site VPN connection. When you modify the VPN
   * connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not
   * change, and the tunnel options do not change. Your VPN connection will be temporarily
   * unavailable for a brief period while the VPN connection is updated.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpnConnectionOptions(
    request: Operations.ModifyVpnConnectionOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpnConnectionOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyVpnConnectionOptionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpn Tunnel Certificate
   *
   * @remarks
   * Modifies the VPN tunnel endpoint certificate.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpnTunnelCertificate(
    request: Operations.ModifyVpnTunnelCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpnTunnelCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyVpnTunnelCertificateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Vpn Tunnel Options
   *
   * @remarks
   * Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection.
   * You can modify multiple options for a tunnel in a single request, but you can only modify one
   * tunnel at a time. For more information, see Site-to-Site VPN tunnel options for your
   * Site-to-Site VPN connection in the Amazon Web Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpnTunnelOptions(
    request: Operations.ModifyVpnTunnelOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpnTunnelOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVpnTunnelOptionsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Monitor Instances
   *
   * @remarks
   * Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For
   * more information, see Monitor your instances using CloudWatch in the Amazon EC2 User Guide. To
   * disable detailed monitoring, see UnmonitorInstances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorInstances(
    request: Operations.MonitorInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=MonitorInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionMonitorInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Move Address To Vpc
   *
   * @remarks
   * This action is deprecated. Moves an Elastic IP address from the EC2-Classic platform to the
   * EC2-VPC platform. The Elastic IP address must be allocated to your account for more than 24
   * hours, and it must not be associated with an instance. After the Elastic IP address is moved,
   * it is no longer available for use in the EC2-Classic platform. You cannot move an Elastic IP
   * address that was originally allocated for use in the EC2-VPC platform to the EC2-Classic
   * platform.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveAddressToVpc(
    request: Operations.MoveAddressToVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=MoveAddressToVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionMoveAddressToVpcRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Move Byoip Cidr To Ipam
   *
   * @remarks
   * Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool. If you already have a BYOIPv4 CIDR with
   * Amazon Web Services, you can move the CIDR to IPAM from a public IPv4 pool. You cannot move an
   * IPv6 CIDR to IPAM. If you are bringing a new IP address to Amazon Web Services for the first
   * time, complete the steps in Tutorial: BYOIP address CIDRs to IPAM.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveByoipCidrToIpam(
    request: Operations.MoveByoipCidrToIpamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=MoveByoipCidrToIpam"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionMoveByoipCidrToIpamRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Move Capacity Reservation Instances
   *
   * @remarks
   * Move available capacity from a source Capacity Reservation to a destination Capacity
   * Reservation. The source Capacity Reservation and the destination Capacity Reservation must be
   * active, owned by your Amazon Web Services account, and share the following: Instance type
   * Platform Availability Zone Tenancy Placement group Capacity Reservation end time - At specific
   * time or Manually.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveCapacityReservationInstances(
    request: Operations.MoveCapacityReservationInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=MoveCapacityReservationInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionMoveCapacityReservationInstancesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Provision Byoip Cidr
   *
   * @remarks
   * Provisions an IPv4 or IPv6 address range for use with your Amazon Web Services resources
   * through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the
   * address range is provisioned, it is ready to be advertised. Amazon Web Services verifies that
   * you own the address range and are authorized to advertise it. You must ensure that the address
   * range is registered to you and that you created an RPKI ROA to authorize Amazon ASNs 16509 and
   * 14618 to advertise the address range. For the Amazon Web Services GovCloud (US) Regions,
   * authorize only ASN 8987. For the Amazon Web Services European Sovereign Cloud, authorize ASNs
   * 16509 and 214101. For more information, see Bring your own IP addresses (BYOIP) in the Amazon
   * EC2 User Guide. Provisioning an address range is an asynchronous operation, so the call returns
   * immediately, but the address range is not ready to use until its status changes from
   * pending-provision to provisioned. For more information, see Onboard your address range.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  provisionByoipCidr(
    request: Operations.ProvisionByoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ProvisionByoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionProvisionByoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Provision Ipam Byoasn
   *
   * @remarks
   * Provisions your Autonomous System Number (ASN) for use in your Amazon Web Services account.
   * This action requires authorization context for Amazon to bring the ASN to an Amazon Web
   * Services account. For more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC
   * IPAM guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  provisionIpamByoasn(
    request: Operations.ProvisionIpamByoasnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ProvisionIpamByoasn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionProvisionIpamByoasnRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Provision Ipam Pool Cidr
   *
   * @remarks
   * Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level
   * pool or to transfer a CIDR from a top-level pool to a pool within it. For more information, see
   * Provision CIDRs to pools in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  provisionIpamPoolCidr(
    request: Operations.ProvisionIpamPoolCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ProvisionIpamPoolCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionProvisionIpamPoolCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Provision Public Ipv4Pool Cidr
   *
   * @remarks
   * Provision a CIDR to a public IPv4 pool. For more information about IPAM, see What is IPAM? in
   * the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  provisionPublicIpv4PoolCidr(
    request: Operations.ProvisionPublicIpv4PoolCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ProvisionPublicIpv4PoolCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionProvisionPublicIpv4PoolCidrRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Purchase Capacity Block
   *
   * @remarks
   * Purchase the Capacity Block for use with your account. With Capacity Blocks you ensure GPU
   * capacity is available for machine learning (ML) workloads. You must specify the ID of the
   * Capacity Block offering you are purchasing.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  purchaseCapacityBlock(
    request: Operations.PurchaseCapacityBlockRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PurchaseCapacityBlock"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPurchaseCapacityBlockRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Purchase Capacity Block Extension
   *
   * @remarks
   * Purchase the Capacity Block extension for use with your account. You must specify the ID of the
   * Capacity Block extension offering you are purchasing.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  purchaseCapacityBlockExtension(
    request: Operations.PurchaseCapacityBlockExtensionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PurchaseCapacityBlockExtension"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPurchaseCapacityBlockExtensionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Purchase Host Reservation
   *
   * @remarks
   * Purchase a reservation with configurations that match those of your Dedicated Host. You must
   * have active Dedicated Hosts in your account before you purchase a reservation. This action
   * results in the specified reservation being purchased and charged to your account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  purchaseHostReservation(
    request: Operations.PurchaseHostReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PurchaseHostReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPurchaseHostReservationRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Purchase Reserved Instances Offering
   *
   * @remarks
   * Purchases a Reserved Instance for use with your account. With Reserved Instances, you pay a
   * lower hourly rate compared to On-Demand instance pricing. Use
   * DescribeReservedInstancesOfferings to get a list of Reserved Instance offerings that match your
   * specifications. After you've purchased a Reserved Instance, you can check for your new Reserved
   * Instance with DescribeReservedInstances. To queue a purchase for a future date and time,
   * specify a purchase time. If you do not specify a purchase time, the default is the current
   * time. For more information, see Reserved Instances and Sell in the Reserved Instance
   * Marketplace in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  purchaseReservedInstancesOffering(
    request: Operations.PurchaseReservedInstancesOfferingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PurchaseReservedInstancesOffering"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionPurchaseReservedInstancesOfferingRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Purchase Scheduled Instances
   *
   * @remarks
   * You can no longer purchase Scheduled Instances. Purchases the Scheduled Instances with the
   * specified schedule. Scheduled Instances enable you to purchase Amazon EC2 compute capacity by
   * the hour for a one-year term. Before you can purchase a Scheduled Instance, you must call
   * DescribeScheduledInstanceAvailability to check for available schedules and obtain a purchase
   * token. After you purchase a Scheduled Instance, you must call RunScheduledInstances during each
   * scheduled time period. After you purchase a Scheduled Instance, you can't cancel, modify, or
   * resell your purchase.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  purchaseScheduledInstances(
    request: Operations.PurchaseScheduledInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PurchaseScheduledInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPurchaseScheduledInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Reboot Instances
   *
   * @remarks
   * Requests a reboot of the specified instances. This operation is asynchronous; it only queues a
   * request to reboot the specified instances. The operation succeeds if the instances are valid
   * and belong to you. Requests to reboot terminated instances are ignored. If an instance does not
   * cleanly shut down within a few minutes, Amazon EC2 performs a hard reboot. For more information
   * about troubleshooting, see Troubleshoot an unreachable instance in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootInstances2(
    request: Operations.RebootInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RebootInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRebootInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Register Transit Gateway Multicast Group Members
   *
   * @remarks
   * Registers members (network interfaces) with the transit gateway multicast group. A member is a
   * network interface associated with a supported EC2 instance that receives multicast traffic. For
   * more information, see Multicast on transit gateways in the Amazon Web Services Transit Gateways
   * Guide. After you add the members, use SearchTransitGatewayMulticastGroups to verify that the
   * members were added to the transit gateway multicast group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerTransitGatewayMulticastGroupMembers(
    request: Operations.RegisterTransitGatewayMulticastGroupMembersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterTransitGatewayMulticastGroupMembers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRegisterTransitGatewayMulticastGroupMembersRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Register Transit Gateway Multicast Group Sources
   *
   * @remarks
   * Registers sources (network interfaces) with the specified transit gateway multicast group. A
   * multicast source is a network interface attached to a supported instance that sends multicast
   * traffic. For more information about supported instances, see Multicast on transit gateways in
   * the Amazon Web Services Transit Gateways Guide. After you add the source, use
   * SearchTransitGatewayMulticastGroups to verify that the source was added to the multicast group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerTransitGatewayMulticastGroupSources(
    request: Operations.RegisterTransitGatewayMulticastGroupSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterTransitGatewayMulticastGroupSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRegisterTransitGatewayMulticastGroupSourcesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Reject Capacity Reservation Billing Ownership
   *
   * @remarks
   * Rejects a request to assign billing of the available capacity of a shared Capacity Reservation
   * to your account. For more information, see Billing assignment for shared Amazon EC2 Capacity
   * Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectCapacityReservationBillingOwnership(
    request: Operations.RejectCapacityReservationBillingOwnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectCapacityReservationBillingOwnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRejectCapacityReservationBillingOwnershipRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Release Address
   *
   * @remarks
   * Releases the specified Elastic IP address. [Default VPC] Releasing an Elastic IP address
   * automatically disassociates it from any instance that it's associated with. Alternatively, you
   * can disassociate an Elastic IP address without releasing it. [Nondefault VPC] You must
   * disassociate the Elastic IP address before you can release it. Otherwise, Amazon EC2 returns an
   * error (InvalidIPAddress.InUse). After releasing an Elastic IP address, it is released to the IP
   * address pool. Be sure to update your DNS records and any servers or devices that communicate
   * with the address. If you attempt to release an Elastic IP address that you already released,
   * you'll get an AuthFailure error if the address is already allocated to another Amazon Web
   * Services account. After you release an Elastic IP address, you might be able to recover it. For
   * more information, see Release an Elastic IP address.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  releaseAddress2(
    request: Operations.ReleaseAddress2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReleaseAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReleaseAddressRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Release Hosts
   *
   * @remarks
   * When you no longer want to use an On-Demand Dedicated Host it can be released. On-Demand
   * billing is stopped and the host goes into released state. The host ID of Dedicated Hosts that
   * have been released can no longer be specified in another request, for example, to modify the
   * host. You must stop or terminate all instances on a host before it can be released. When
   * Dedicated Hosts are released, it may take some time for them to stop counting toward your limit
   * and you may receive capacity errors when trying to allocate new Dedicated Hosts. Wait a few
   * minutes and then try again. Released hosts still appear in a DescribeHosts response.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  releaseHosts(
    request: Operations.ReleaseHostsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReleaseHosts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReleaseHostsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Release Ipam Pool Allocation
   *
   * @remarks
   * Release an allocation within an IPAM pool. The Region you use should be the IPAM pool locale.
   * The locale is the Amazon Web Services Region where this IPAM pool is available for allocations.
   * You can only use this action to release manual allocations. To remove an allocation for a
   * resource without deleting the resource, set its monitored state to false using
   * ModifyIpamResourceCidr. For more information, see Release an allocation in the Amazon VPC IPAM
   * User Guide. All EC2 API actions follow an eventual consistency model.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  releaseIpamPoolAllocation(
    request: Operations.ReleaseIpamPoolAllocationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReleaseIpamPoolAllocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionReleaseIpamPoolAllocationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Iam Instance Profile Association
   *
   * @remarks
   * Replaces an IAM instance profile for the specified running instance. You can use this action to
   * change the IAM instance profile that's associated with an instance without having to
   * disassociate the existing IAM instance profile first. Use
   * DescribeIamInstanceProfileAssociations to get the association ID.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceIamInstanceProfileAssociation(
    request: Operations.ReplaceIamInstanceProfileAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceIamInstanceProfileAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionReplaceIamInstanceProfileAssociationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Image Criteria In Allowed Images Settings
   *
   * @remarks
   * Sets or replaces the criteria for Allowed AMIs. The ImageCriteria can include up to: 10
   * ImageCriterion The Allowed AMIs feature does not restrict the AMIs owned by your account.
   * Regardless of the criteria you set, the AMIs created by your account will always be
   * discoverable and usable by users in your account. For more information, see Control the
   * discovery and use of AMIs in Amazon EC2 with Allowed AMIs in Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceImageCriteriaInAllowedImagesSettings(
    request: Operations.ReplaceImageCriteriaInAllowedImagesSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceImageCriteriaInAllowedImagesSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionReplaceImageCriteriaInAllowedImagesSettingsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Image Instance Type Specification
   *
   * @remarks
   * Replaces or removes the instance type specification for an AMI. The instance type specification
   * defines which instance types are compatible with the AMI. When you launch an instance using
   * RunInstances, Amazon EC2 validates the requested instance type against the AMI's instance type
   * specification. If the instance type is not compatible, the request fails with an
   * InvalidParameterCombination error. You can specify supported instance types, unsupported
   * instance types, or both. The evaluation logic is as follows: No specification set – all
   * instance types are allowed. Only UnsupportedInstanceTypes set – All instance types are allowed
   * except those that match the unsupported list. SupportedInstanceTypes set – The instance type
   * must match the supported list and must not match the unsupported list. Instance type entries
   * support wildcard patterns using * (for example, t3.* matches all t3 sizes). To remove an
   * existing instance type specification, omit the InstanceTypeSpecification parameter or set it to
   * null. To set the instance type specification, you must be the AMI owner. You cannot set an
   * instance type specification on an AMI that is listed in Amazon Web Services Marketplace, and
   * you canno
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceImageInstanceTypeSpecification(
    request: Operations.ReplaceImageInstanceTypeSpecificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceImageInstanceTypeSpecification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionReplaceImageInstanceTypeSpecificationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Network Acl Association
   *
   * @remarks
   * Changes which network ACL a subnet is associated with. By default when you create a subnet,
   * it's automatically associated with the default network ACL. For more information, see Network
   * ACLs in the Amazon VPC User Guide. This is an idempotent operation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceNetworkAclAssociation(
    request: Operations.ReplaceNetworkAclAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceNetworkAclAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionReplaceNetworkAclAssociationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Network Acl Entry
   *
   * @remarks
   * Replaces an entry (rule) in a network ACL. For more information, see Network ACLs in the Amazon
   * VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceNetworkAclEntry(
    request: Operations.ReplaceNetworkAclEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceNetworkAclEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReplaceNetworkAclEntryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Route
   *
   * @remarks
   * Replaces an existing route within a route table in a VPC. You must specify either a destination
   * CIDR block or a prefix list ID. You must also specify exactly one of the resources from the
   * parameter list, or reset the local route to its default target. For more information, see Route
   * tables in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceRoute(
    request: Operations.ReplaceRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReplaceRouteRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Route Table Association
   *
   * @remarks
   * Changes the route table associated with a given subnet, internet gateway, or virtual private
   * gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the
   * new route table. For more information about route tables, see Route tables in the Amazon VPC
   * User Guide. You can also use this operation to change which table is the main route table in
   * the VPC. Specify the main route table's association ID and the route table ID of the new main
   * route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceRouteTableAssociation(
    request: Operations.ReplaceRouteTableAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceRouteTableAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionReplaceRouteTableAssociationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Transit Gateway Route
   *
   * @remarks
   * Replaces the specified route in the specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceTransitGatewayRoute(
    request: Operations.ReplaceTransitGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceTransitGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionReplaceTransitGatewayRouteRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Replace Vpn Tunnel
   *
   * @remarks
   * Trigger replacement of specified VPN tunnel.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceVpnTunnel(
    request: Operations.ReplaceVpnTunnelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReplaceVpnTunnel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReplaceVpnTunnelRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Report Instance Status
   *
   * @remarks
   * Submits feedback about the status of an instance. The instance must be in the running state. If
   * your experience with the instance differs from the instance status returned by
   * DescribeInstanceStatus, use ReportInstanceStatus to report your experience with the instance.
   * Amazon EC2 collects this information to improve the accuracy of status checks. Use of this
   * action does not change the value returned by DescribeInstanceStatus.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reportInstanceStatus(
    request: Operations.ReportInstanceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReportInstanceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReportInstanceStatusRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Request Spot Fleet
   *
   * @remarks
   * Creates a Spot Fleet request. The Spot Fleet request specifies the total target capacity and
   * the On-Demand target capacity. Amazon EC2 calculates the difference between the total capacity
   * and On-Demand capacity, and launches the difference as Spot capacity. You can submit a single
   * request that includes multiple launch specifications that vary by instance type, AMI,
   * Availability Zone, or subnet. By default, the Spot Fleet requests Spot Instances in the Spot
   * Instance pool where the price per unit is the lowest. Each launch specification can include its
   * own instance weighting that reflects the value of the instance type to your application
   * workload. Alternatively, you can specify that the Spot Fleet distribute the target capacity
   * across the Spot pools included in its launch specifications. By ensuring that the Spot
   * Instances in your Spot Fleet are in different Spot pools, you can improve the availability of
   * your fleet. You can specify tags for the Spot Fleet request and instances launched by the
   * fleet. You cannot tag other resource types in a Spot Fleet request because only the
   * spot-fleet-request and instance resource types are supported. For more information, see Spot
   * Fleet requests
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  requestSpotFleet(
    request: Operations.RequestSpotFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RequestSpotFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRequestSpotFleetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Request Spot Instances
   *
   * @remarks
   * Creates a Spot Instance request. For more information, see Work with Spot Instance in the
   * Amazon EC2 User Guide. We strongly discourage using the RequestSpotInstances API because it is
   * a legacy API with no planned investment. For options for requesting Spot Instances, see Which
   * is the best Spot request method to use? in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  requestSpotInstances(
    request: Operations.RequestSpotInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RequestSpotInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRequestSpotInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Reset Address Attribute
   *
   * @remarks
   * Resets the attribute of the specified IP address. For requirements, see Using reverse DNS for
   * email applications.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetAddressAttribute(
    request: Operations.ResetAddressAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetAddressAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetAddressAttributeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Restore Address To Classic
   *
   * @remarks
   * This action is deprecated. Restores an Elastic IP address that was previously moved to the
   * EC2-VPC platform back to the EC2-Classic platform. You cannot move an Elastic IP address that
   * was originally allocated for use in EC2-VPC. The Elastic IP address must not be associated with
   * an instance or network interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreAddressToClassic(
    request: Operations.RestoreAddressToClassicRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreAddressToClassic"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRestoreAddressToClassicRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Restore Managed Prefix List Version
   *
   * @remarks
   * Restores the entries from a previous version of a managed prefix list to a new version of the
   * prefix list.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreManagedPrefixListVersion(
    request: Operations.RestoreManagedPrefixListVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreManagedPrefixListVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRestoreManagedPrefixListVersionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Restore Snapshot Tier
   *
   * @remarks
   * Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the
   * restore period or restore type for a snapshot that was previously temporarily restored. For
   * more information see Restore an archived snapshot and modify the restore period or restore type
   * for a temporarily restored snapshot in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreSnapshotTier(
    request: Operations.RestoreSnapshotTierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreSnapshotTier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRestoreSnapshotTierRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Revoke Client Vpn Ingress
   *
   * @remarks
   * Removes an ingress authorization rule from a Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeClientVpnIngress(
    request: Operations.RevokeClientVpnIngressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RevokeClientVpnIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRevokeClientVpnIngressRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Revoke Security Group Egress
   *
   * @remarks
   * Removes the specified outbound (egress) rules from the specified security group. You can
   * specify rules using either rule IDs or security group rule properties. If you use rule
   * properties, the values that you specify (for example, ports) must match the existing rule's
   * values exactly. Each rule has a protocol, from and to ports, and destination (CIDR range,
   * security group, or prefix list). For the TCP and UDP protocols, you must also specify the
   * destination port or range of ports. For the ICMP protocol, you must also specify the ICMP type
   * and code. If the security group rule has a description, you do not need to specify the
   * description to revoke the rule. For a default VPC, if the values you specify do not match the
   * existing rule's values, no error is returned, and the output describes the security group rules
   * that were not revoked. Amazon Web Services recommends that you describe the security group to
   * verify that the rules were removed. Rule changes are propagated to instances within the
   * security group as quickly as possible. However, a small delay might occur.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeSecurityGroupEgress(
    request: Operations.RevokeSecurityGroupEgressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RevokeSecurityGroupEgress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRevokeSecurityGroupEgressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Revoke Security Group Ingress
   *
   * @remarks
   * Removes the specified inbound (ingress) rules from a security group. You can specify rules
   * using either rule IDs or security group rule properties. If you use rule properties, the values
   * that you specify (for example, ports) must match the existing rule's values exactly. Each rule
   * has a protocol, from and to ports, and source (CIDR range, security group, or prefix list). For
   * the TCP and UDP protocols, you must also specify the destination port or range of ports. For
   * the ICMP protocol, you must also specify the ICMP type and code. If the security group rule has
   * a description, you do not need to specify the description to revoke the rule. For a default
   * VPC, if the values you specify do not match the existing rule's values, no error is returned,
   * and the output describes the security group rules that were not revoked. For a non-default VPC,
   * if the values you specify do not match the existing rule's values, an
   * InvalidPermission.NotFound client error is returned, and no rules are revoked. Amazon Web
   * Services recommends that you describe the security group to verify that the rules were removed.
   * Rule changes are propagated to instances within the security group as quickly as possible. Howe
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeSecurityGroupIngress(
    request: Operations.RevokeSecurityGroupIngressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RevokeSecurityGroupIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRevokeSecurityGroupIngressRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Run Scheduled Instances
   *
   * @remarks
   * Launches the specified Scheduled Instances. Before you can launch a Scheduled Instance, you
   * must purchase it and obtain an identifier using PurchaseScheduledInstances. You must launch a
   * Scheduled Instance during its scheduled time period. You can't stop or reboot a Scheduled
   * Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the
   * current scheduled time period ends, you can launch it again after a few minutes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runScheduledInstances(
    request: Operations.RunScheduledInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RunScheduledInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRunScheduledInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Search Transit Gateway Multicast Groups
   *
   * @remarks
   * Searches one or more transit gateway multicast groups and returns the group membership
   * information.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchTransitGatewayMulticastGroups(
    request: Operations.SearchTransitGatewayMulticastGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SearchTransitGatewayMulticastGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionSearchTransitGatewayMulticastGroupsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Send Diagnostic Interrupt
   *
   * @remarks
   * Sends a diagnostic interrupt to the specified Amazon EC2 instance to trigger a kernel panic (on
   * Linux instances), or a blue screen/stop error (on Windows instances). For instances based on
   * Intel and AMD processors, the interrupt is received as a non-maskable interrupt (NMI). In
   * general, the operating system crashes and reboots when a kernel panic or stop error is
   * triggered. The operating system can also be configured to perform diagnostic tasks, such as
   * generating a memory dump file, loading a secondary kernel, or obtaining a call trace. Before
   * sending a diagnostic interrupt to your instance, ensure that its operating system is configured
   * to perform the required diagnostic tasks. For more information about configuring your operating
   * system to generate a crash dump when a kernel panic or stop error occurs, see Send a diagnostic
   * interrupt (for advanced users) in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendDiagnosticInterrupt(
    request: Operations.SendDiagnosticInterruptRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SendDiagnosticInterrupt"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSendDiagnosticInterruptRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Send SSHPublic Key
   *
   * @remarks
   * Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key
   * remains for 60 seconds. For more information, see Connect to your Linux instance using EC2
   * Instance Connect in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendSshPublicKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendSshPublicKey(
    request: Operations.SendSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SendSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SendSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSendSshPublicKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SendSshPublicKeyError,
      },
      options,
    );
  }

  /**
   * Send Serial Console SSHPublic Key
   *
   * @remarks
   * Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which
   * gives you 60 seconds to establish a serial console connection to the instance using SSH. For
   * more information, see EC2 Serial Console in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendSerialConsoleSshPublicKeyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendSerialConsoleSshPublicKey(
    request: Operations.SendSerialConsoleSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SendSerialConsoleSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SendSerialConsoleSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SendSerialConsoleSshPublicKeyError,
      },
      options,
    );
  }

  /**
   * Start Network Insights Access Scope Analysis
   *
   * @remarks
   * Starts analyzing the specified Network Access Scope.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNetworkInsightsAccessScopeAnalysis(
    request: Operations.StartNetworkInsightsAccessScopeAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartNetworkInsightsAccessScopeAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionStartNetworkInsightsAccessScopeAnalysisRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Start Network Insights Analysis
   *
   * @remarks
   * Starts analyzing the specified path. If the path is reachable, the operation returns the
   * shortest feasible path.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNetworkInsightsAnalysis(
    request: Operations.StartNetworkInsightsAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartNetworkInsightsAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionStartNetworkInsightsAnalysisRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Start Vpc Endpoint Service Private Dns Verification
   *
   * @remarks
   * Initiates the verification process to prove that the service provider owns the private DNS name
   * domain for the endpoint service. The service provider must successfully perform the
   * verification before the consumer can use the name to access the service. Before the service
   * provider runs this command, they must add a record to the DNS server.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startVpcEndpointServicePrivateDnsVerification(
    request: Operations.StartVpcEndpointServicePrivateDnsVerificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartVpcEndpointServicePrivateDnsVerification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionStartVpcEndpointServicePrivateDnsVerificationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Terminate Client Vpn Connections
   *
   * @remarks
   * Terminates active Client VPN endpoint connections. This action can be used to terminate a
   * specific client connection, or up to five connections established by a specific user.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateClientVpnConnections(
    request: Operations.TerminateClientVpnConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TerminateClientVpnConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionTerminateClientVpnConnectionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Terminate Instances
   *
   * @remarks
   * Terminates (deletes) the specified instances. This operation is idempotent; if you terminate an
   * instance more than once, each call succeeds. Terminating an instance is permanent and
   * irreversible. After you terminate an instance, you can no longer connect to it, and it can't be
   * recovered. All attached Amazon EBS volumes that are configured to be deleted on termination are
   * also permanently deleted and can't be recovered. All data stored on instance store volumes is
   * permanently lost. For more information, see How instance termination works. Before you
   * terminate an instance, ensure that you have backed up all data that you need to retain after
   * the termination to persistent storage. If you specify multiple instances and the request fails
   * (for example, because of a single incorrect instance ID), none of the instances are terminated.
   * If you terminate multiple instances across multiple Availability Zones, and one or more of the
   * specified instances are enabled for termination protection, the request fails with the
   * following results: The specified instances that are in the same Availability Zone as the
   * protected instance are not terminated. The specified instances that are in different Avail
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateInstances2(
    request: Operations.TerminateInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TerminateInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTerminateInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Unassign Ipv6Addresses
   *
   * @remarks
   * Unassigns the specified IPv6 addresses or Prefix Delegation prefixes from a network interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unassignIpv6Addresses(
    request: Operations.UnassignIpv6AddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UnassignIpv6Addresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUnassignIpv6AddressesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Unassign Private Ip Addresses
   *
   * @remarks
   * Unassigns the specified secondary private IP addresses or IPv4 Prefix Delegation prefixes from
   * a network interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unassignPrivateIpAddresses(
    request: Operations.UnassignPrivateIpAddressesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UnassignPrivateIpAddresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUnassignPrivateIpAddressesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Unassign Private Nat Gateway Address
   *
   * @remarks
   * Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your
   * primary private IP. For more information, see Edit secondary IP address associations in the
   * Amazon VPC User Guide. While unassigning is in progress, you cannot assign/unassign additional
   * IP addresses while the connections are being drained. You are, however, allowed to delete the
   * NAT gateway. A private IP address will only be released at the end of MaxDrainDurationSeconds.
   * The private IP addresses stay associated and support the existing connections, but do not
   * support any new connections (new connections are distributed across the remaining assigned
   * private IP address). After the existing connections drain out, the private IP addresses are
   * released.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unassignPrivateNatGatewayAddress(
    request: Operations.UnassignPrivateNatGatewayAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UnassignPrivateNatGatewayAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUnassignPrivateNatGatewayAddressRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Unlock Snapshot
   *
   * @remarks
   * Unlocks a snapshot that is locked in governance mode or that is locked in compliance mode but
   * still in the cooling-off period. You can't unlock a snapshot that is locked in compliance mode
   * after the cooling-off period has expired.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unlockSnapshot(
    request: Operations.UnlockSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UnlockSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUnlockSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Unmonitor Instances
   *
   * @remarks
   * Disables detailed monitoring for a running instance. For more information, see Monitoring your
   * instances and volumes in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unmonitorInstances(
    request: Operations.UnmonitorInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UnmonitorInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUnmonitorInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Capacity Manager Monitored Tag Keys
   *
   * @remarks
   * Activates or deactivates tag keys for monitoring by EC2 Capacity Manager. Activated tag keys
   * are included as dimensions in capacity metric data, enabling you to group and filter metrics by
   * tag values.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCapacityManagerMonitoredTagKeys(
    request: Operations.UpdateCapacityManagerMonitoredTagKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateCapacityManagerMonitoredTagKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUpdateCapacityManagerMonitoredTagKeysRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Capacity Manager Organizations Access
   *
   * @remarks
   * Updates the Organizations access setting for EC2 Capacity Manager. This controls whether
   * Capacity Manager can aggregate data from all accounts in your Amazon Web Services Organization
   * or only from the current account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCapacityManagerOrganizationsAccess(
    request: Operations.UpdateCapacityManagerOrganizationsAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateCapacityManagerOrganizationsAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUpdateCapacityManagerOrganizationsAccessRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Interruptible Capacity Reservation Allocation
   *
   * @remarks
   * Modifies the number of instances allocated to an interruptible reservation, allowing you to add
   * more capacity or reclaim capacity to your source Capacity Reservation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInterruptibleCapacityReservationAllocation(
    request: Operations.UpdateInterruptibleCapacityReservationAllocationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateInterruptibleCapacityReservationAllocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUpdateInterruptibleCapacityReservationAllocationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Security Group Rule Descriptions Egress
   *
   * @remarks
   * Updates the description of an egress (outbound) security group rule. You can replace an
   * existing description, or add a description to a rule that did not have one previously. You can
   * remove a description for a security group rule by omitting the description parameter in the
   * request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSecurityGroupRuleDescriptionsEgress(
    request: Operations.UpdateSecurityGroupRuleDescriptionsEgressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateSecurityGroupRuleDescriptionsEgress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUpdateSecurityGroupRuleDescriptionsEgressRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Security Group Rule Descriptions Ingress
   *
   * @remarks
   * Updates the description of an ingress (inbound) security group rule. You can replace an
   * existing description, or add a description to a rule that did not have one previously. You can
   * remove a description for a security group rule by omitting the description parameter in the
   * request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSecurityGroupRuleDescriptionsIngress(
    request: Operations.UpdateSecurityGroupRuleDescriptionsIngressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateSecurityGroupRuleDescriptionsIngress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionUpdateSecurityGroupRuleDescriptionsIngressRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Validate Security Group Quotas For Interface
   *
   * @remarks
   * Validates whether the specified security groups can be associated with a single network
   * interface. The operation checks Amazon Virtual Private Cloud (Amazon VPC) quotas. It checks
   * inbound or outbound rules per security group and security groups per network interface. Only
   * authorized Amazon Web Services services can call this operation. For more information about
   * security group quotas, see Amazon VPC quotas in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateSecurityGroupQuotasForInterface(
    request: Operations.ValidateSecurityGroupQuotasForInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ValidateSecurityGroupQuotasForInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionValidateSecurityGroupQuotasForInterfaceRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Withdraw Byoip Cidr
   *
   * @remarks
   * Stops advertising an address range that is provisioned as an address pool. You can perform this
   * operation at most once every 10 seconds, even if you specify different address ranges each
   * time. It can take a few minutes before traffic to the specified addresses stops routing to
   * Amazon Web Services because of BGP propagation delays.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  withdrawByoipCidr(
    request: Operations.WithdrawByoipCidrRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=WithdrawByoipCidr"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionWithdrawByoipCidrRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptCapacityReservationBillingOwnershipRequestParams = {
    body2: ActionAcceptCapacityReservationBillingOwnershipRequest;
  };

  export type AcceptReservedInstancesExchangeQuoteRequestParams = {
    body2: ActionAcceptReservedInstancesExchangeQuoteRequest;
  };

  export type AdvertiseByoipCidrRequestParams = {
    body2: ActionAdvertiseByoipCidrRequest;
  };

  export type AllocateAddress2Request = {
    body2: ActionAllocateAddressRequest;
  };

  export type AllocateHostsRequestParams = {
    body2: ActionAllocateHostsRequest;
  };

  export type AllocateIpamPoolCidrRequestParams = {
    body2: ActionAllocateIpamPoolCidrRequest;
  };

  export type AssignIpv6AddressesRequestParams = {
    body2: ActionAssignIpv6AddressesRequest;
  };

  export type AssignPrivateIpAddressesRequestParams = {
    body2: ActionAssignPrivateIpAddressesRequest;
  };

  export type AssignPrivateNatGatewayAddressRequestParams = {
    body2: ActionAssignPrivateNatGatewayAddressRequest;
  };

  export type AssociateCapacityReservationBillingOwnerRequestParams = {
    body2: ActionAssociateCapacityReservationBillingOwnerRequest;
  };

  export type AssociateEnclaveCertificateIamRoleRequestParams = {
    body2: ActionAssociateEnclaveCertificateIamRoleRequest;
  };

  export type AssociateIamInstanceProfileRequestParams = {
    body2: ActionAssociateIamInstanceProfileRequest;
  };

  export type AssociateNatGatewayAddressRequestParams = {
    body2: ActionAssociateNatGatewayAddressRequest;
  };

  export type AssociateSecurityGroupVpcRequestParams = {
    body2: ActionAssociateSecurityGroupVpcRequest;
  };

  export type AssociateSubnetCidrBlockRequestParams = {
    body2: ActionAssociateSubnetCidrBlockRequest;
  };

  export type AssociateTrunkInterfaceRequestParams = {
    body2: ActionAssociateTrunkInterfaceRequest;
  };

  export type AssociateVpcCidrBlockRequestParams = {
    body2: ActionAssociateVpcCidrBlockRequest;
  };

  export type AttachClassicLinkVpcRequestParams = {
    body2: ActionAttachClassicLinkVpcRequest;
  };

  export type AttachImageWatermarkRequestParams = {
    body2: ActionAttachImageWatermarkRequest;
  };

  export type AuthorizeClientVpnIngressRequestParams = {
    body2: ActionAuthorizeClientVpnIngressRequest;
  };

  export type AuthorizeSecurityGroupEgressRequestParams = {
    body2: ActionAuthorizeSecurityGroupEgressRequest;
  };

  export type AuthorizeSecurityGroupIngressRequestParams = {
    body2: ActionAuthorizeSecurityGroupIngressRequest;
  };

  export type BundleInstanceRequestParams = {
    body2: ActionBundleInstanceRequest;
  };

  export type CancelBundleTaskRequestParams = {
    body2: ActionCancelBundleTaskRequest;
  };

  export type CancelConversionTaskRequest = {
    body2: ActionCancelConversionTaskRequest;
  };

  export type CancelExportTaskRequestParams = {
    body2: ActionCancelExportTaskRequest;
  };

  export type CancelImageLaunchPermissionRequestParams = {
    body2: ActionCancelImageLaunchPermissionRequest;
  };

  export type CancelImportTaskRequestParams = {
    body2: ActionCancelImportTaskRequest;
  };

  export type CancelSpotInstanceRequestsRequestParams = {
    body2: ActionCancelSpotInstanceRequestsRequest;
  };

  export type ConfirmProductInstanceRequestParams = {
    body2: ActionConfirmProductInstanceRequest;
  };

  export type CopyFpgaImageRequestParams = {
    body2: ActionCopyFpgaImageRequest;
  };

  export type CopyImageRequestParams = {
    body2: ActionCopyImageRequest;
  };

  export type CopySnapshotRequestParams = {
    body2: ActionCopySnapshotRequest;
  };

  export type CopyVolumesRequestParams = {
    body2: ActionCopyVolumesRequest;
  };

  export type CreateCapacityReservationCancellationQuoteRequestParams = {
    body2: ActionCreateCapacityReservationCancellationQuoteRequest;
  };

  export type CreateCapacityReservationDateChangeQuoteRequestParams = {
    body2: ActionCreateCapacityReservationDateChangeQuoteRequest;
  };

  export type CreateCoipCidrRequestParams = {
    body2: ActionCreateCoipCidrRequest;
  };

  export type CreateDefaultSubnetRequestParams = {
    body2: ActionCreateDefaultSubnetRequest;
  };

  export type CreateDefaultVpcRequestParams = {
    body2: ActionCreateDefaultVpcRequest;
  };

  export type CreateDelegateMacVolumeOwnershipTaskRequestParams = {
    body2: ActionCreateDelegateMacVolumeOwnershipTaskRequest;
  };

  export type CreateInstanceExportTaskRequestParams = {
    body2: ActionCreateInstanceExportTaskRequest;
  };

  export type CreateInterruptibleCapacityReservationAllocationRequestParams = {
    body2: ActionCreateInterruptibleCapacityReservationAllocationRequest;
  };

  export type CreateMacSystemIntegrityProtectionModificationTaskRequestParams = {
    body2: ActionCreateMacSystemIntegrityProtectionModificationTaskRequest;
  };

  export type CreateNetworkAclEntryRequestParams = {
    body2: ActionCreateNetworkAclEntryRequest;
  };

  export type CreateReplaceRootVolumeTaskRequestParams = {
    body2: ActionCreateReplaceRootVolumeTaskRequest;
  };

  export type CreateRestoreImageTaskRequestParams = {
    body2: ActionCreateRestoreImageTaskRequest;
  };

  export type CreateRouteRequestParams = {
    body2: ActionCreateRouteRequest;
  };

  export type CreateStoreImageTaskRequestParams = {
    body2: ActionCreateStoreImageTaskRequest;
  };

  export type CreateVpnConnectionRouteRequestParams = {
    body2: ActionCreateVpnConnectionRouteRequest;
  };

  export type DeleteCoipCidrRequestParams = {
    body2: ActionDeleteCoipCidrRequest;
  };

  export type DeleteNetworkAclEntryRequestParams = {
    body2: ActionDeleteNetworkAclEntryRequest;
  };

  export type DeleteNetworkInsightsAccessScopeAnalysisRequestParams = {
    body2: ActionDeleteNetworkInsightsAccessScopeAnalysisRequest;
  };

  export type DeleteNetworkInsightsAnalysisRequestParams = {
    body2: ActionDeleteNetworkInsightsAnalysisRequest;
  };

  export type DeleteQueuedReservedInstancesRequestParams = {
    body2: ActionDeleteQueuedReservedInstancesRequest;
  };

  export type DeleteRouteRequestParams = {
    body2: ActionDeleteRouteRequest;
  };

  export type DeleteVpnConnectionRouteRequestParams = {
    body2: ActionDeleteVpnConnectionRouteRequest;
  };

  export type DeprovisionByoipCidrRequestParams = {
    body2: ActionDeprovisionByoipCidrRequest;
  };

  export type DeprovisionIpamByoasnRequestParams = {
    body2: ActionDeprovisionIpamByoasnRequest;
  };

  export type DeprovisionIpamPoolCidrRequestParams = {
    body2: ActionDeprovisionIpamPoolCidrRequest;
  };

  export type DeprovisionPublicIpv4PoolCidrRequestParams = {
    body2: ActionDeprovisionPublicIpv4PoolCidrRequest;
  };

  export type DeregisterTransitGatewayMulticastGroupMembersRequestParams = {
    body2: ActionDeregisterTransitGatewayMulticastGroupMembersRequest;
  };

  export type DeregisterTransitGatewayMulticastGroupSourcesRequestParams = {
    body2: ActionDeregisterTransitGatewayMulticastGroupSourcesRequest;
  };

  export type DescribeAccountAttributesRequestParams = {
    body2: ActionDescribeAccountAttributesRequest;
  };

  export type DescribeAccountVpcEncryptionControlRequestParams = {
    body2: ActionDescribeAccountVpcEncryptionControlRequest;
  };

  export type DescribeAddressesRequestParams = {
    body2: ActionDescribeAddressesRequest;
  };

  export type DescribeAddressesAttributeRequestParams = {
    body2: ActionDescribeAddressesAttributeRequest;
  };

  export type DescribeAggregateIdFormatRequestParams = {
    body2: ActionDescribeAggregateIdFormatRequest;
  };

  export type DescribeApplicationStatusRequestParams = {
    body2: ActionDescribeApplicationStatusRequest;
  };

  export type DescribeApplicationStatusCheckAssociationsRequestParams = {
    body2: ActionDescribeApplicationStatusCheckAssociationsRequest;
  };

  export type DescribeAvailabilityZonesRequestParams = {
    body2: ActionDescribeAvailabilityZonesRequest;
  };

  export type DescribeBundleTasksRequestParams = {
    body2: ActionDescribeBundleTasksRequest;
  };

  export type DescribeByoipCidrsRequestParams = {
    body2: ActionDescribeByoipCidrsRequest;
  };

  export type DescribeCapacityBlockExtensionHistoryRequestParams = {
    body2: ActionDescribeCapacityBlockExtensionHistoryRequest;
  };

  export type DescribeCapacityBlockExtensionOfferingsRequestParams = {
    body2: ActionDescribeCapacityBlockExtensionOfferingsRequest;
  };

  export type DescribeCapacityBlockOfferingsRequestParams = {
    body2: ActionDescribeCapacityBlockOfferingsRequest;
  };

  export type DescribeCapacityBlockStatusRequestParams = {
    body2: ActionDescribeCapacityBlockStatusRequest;
  };

  export type DescribeCapacityBlocksRequestParams = {
    body2: ActionDescribeCapacityBlocksRequest;
  };

  export type DescribeCapacityReservationBillingRequestsRequestParams = {
    body2: ActionDescribeCapacityReservationBillingRequestsRequest;
  };

  export type DescribeCapacityReservationCancellationQuotesRequestParams = {
    body2: ActionDescribeCapacityReservationCancellationQuotesRequest;
  };

  export type DescribeCapacityReservationDateChangeQuotesRequestParams = {
    body2: ActionDescribeCapacityReservationDateChangeQuotesRequest;
  };

  export type DescribeCapacityReservationTopologyRequestParams = {
    body2: ActionDescribeCapacityReservationTopologyRequest;
  };

  export type DescribeClassicLinkInstancesRequestParams = {
    body2: ActionDescribeClassicLinkInstancesRequest;
  };

  export type DescribeClientVpnAuthorizationRulesRequestParams = {
    body2: ActionDescribeClientVpnAuthorizationRulesRequest;
  };

  export type DescribeClientVpnConnectionsRequestParams = {
    body2: ActionDescribeClientVpnConnectionsRequest;
  };

  export type DescribeConversionTasksRequestParams = {
    body2: ActionDescribeConversionTasksRequest;
  };

  export type DescribeElasticGpusRequestParams = {
    body2: ActionDescribeElasticGpusRequest;
  };

  export type DescribeExportImageTasksRequestParams = {
    body2: ActionDescribeExportImageTasksRequest;
  };

  export type DescribeExportTasksRequestParams = {
    body2: ActionDescribeExportTasksRequest;
  };

  export type DescribeFastLaunchImagesRequestParams = {
    body2: ActionDescribeFastLaunchImagesRequest;
  };

  export type DescribeFleetHistoryRequestParams = {
    body2: ActionDescribeFleetHistoryRequest;
  };

  export type DescribeFleetInstancesRequestParams = {
    body2: ActionDescribeFleetInstancesRequest;
  };

  export type DescribeHostReservationOfferingsRequestParams = {
    body2: ActionDescribeHostReservationOfferingsRequest;
  };

  export type DescribeHostReservationsRequestParams = {
    body2: ActionDescribeHostReservationsRequest;
  };

  export type DescribeHostsRequestParams = {
    body2: ActionDescribeHostsRequest;
  };

  export type DescribeIamInstanceProfileAssociationsRequestParams = {
    body2: ActionDescribeIamInstanceProfileAssociationsRequest;
  };

  export type DescribeIdFormatRequestParams = {
    body2: ActionDescribeIdFormatRequest;
  };

  export type DescribeIdentityIdFormatRequestParams = {
    body2: ActionDescribeIdentityIdFormatRequest;
  };

  export type DescribeImageReferencesRequestParams = {
    body2: ActionDescribeImageReferencesRequest;
  };

  export type DescribeImageUsageReportEntriesRequestParams = {
    body2: ActionDescribeImageUsageReportEntriesRequest;
  };

  export type DescribeImportImageTasksRequestParams = {
    body2: ActionDescribeImportImageTasksRequest;
  };

  export type DescribeImportSnapshotTasksRequestParams = {
    body2: ActionDescribeImportSnapshotTasksRequest;
  };

  export type DescribeInstanceCreditSpecificationsRequestParams = {
    body2: ActionDescribeInstanceCreditSpecificationsRequest;
  };

  export type DescribeInstanceImageMetadataRequestParams = {
    body2: ActionDescribeInstanceImageMetadataRequest;
  };

  export type DescribeInstanceSqlHaHistoryStatesRequestParams = {
    body2: ActionDescribeInstanceSqlHaHistoryStatesRequest;
  };

  export type DescribeInstanceSqlHaStatesRequestParams = {
    body2: ActionDescribeInstanceSqlHaStatesRequest;
  };

  export type DescribeInstanceStatus2Request = {
    body2: ActionDescribeInstanceStatusRequest;
  };

  export type DescribeInstanceTopologyRequestParams = {
    body2: ActionDescribeInstanceTopologyRequest;
  };

  export type DescribeInstanceTypeOfferingsRequestParams = {
    body2: ActionDescribeInstanceTypeOfferingsRequest;
  };

  export type DescribeInstanceTypesRequestParams = {
    body2: ActionDescribeInstanceTypesRequest;
  };

  export type DescribeIpamResourceDiscoveryAssociationsRequestParams = {
    body2: ActionDescribeIpamResourceDiscoveryAssociationsRequest;
  };

  export type DescribeIpv6PoolsRequestParams = {
    body2: ActionDescribeIpv6PoolsRequest;
  };

  export type DescribeLocalGatewaysRequestParams = {
    body2: ActionDescribeLocalGatewaysRequest;
  };

  export type DescribeLockedSnapshotsRequestParams = {
    body2: ActionDescribeLockedSnapshotsRequest;
  };

  export type DescribeMacHostsRequestParams = {
    body2: ActionDescribeMacHostsRequest;
  };

  export type DescribeMacModificationTasksRequestParams = {
    body2: ActionDescribeMacModificationTasksRequest;
  };

  export type DescribeMovingAddressesRequestParams = {
    body2: ActionDescribeMovingAddressesRequest;
  };

  export type DescribeNetworkInsightsAccessScopeAnalysesRequestParams = {
    body2: ActionDescribeNetworkInsightsAccessScopeAnalysesRequest;
  };

  export type DescribeNetworkInsightsAnalysesRequestParams = {
    body2: ActionDescribeNetworkInsightsAnalysesRequest;
  };

  export type DescribeOutpostLagsRequestParams = {
    body2: ActionDescribeOutpostLagsRequest;
  };

  export type DescribePrefixListsRequestParams = {
    body2: ActionDescribePrefixListsRequest;
  };

  export type DescribePrincipalIdFormatRequestParams = {
    body2: ActionDescribePrincipalIdFormatRequest;
  };

  export type DescribeReplaceRootVolumeTasksRequestParams = {
    body2: ActionDescribeReplaceRootVolumeTasksRequest;
  };

  export type DescribeReservedInstancesRequestParams = {
    body2: ActionDescribeReservedInstancesRequest;
  };

  export type DescribeReservedInstancesModificationsRequestParams = {
    body2: ActionDescribeReservedInstancesModificationsRequest;
  };

  export type DescribeReservedInstancesOfferingsRequestParams = {
    body2: ActionDescribeReservedInstancesOfferingsRequest;
  };

  export type DescribeScheduledInstanceAvailabilityRequestParams = {
    body2: ActionDescribeScheduledInstanceAvailabilityRequest;
  };

  export type DescribeScheduledInstancesRequestParams = {
    body2: ActionDescribeScheduledInstancesRequest;
  };

  export type DescribeSecondaryInterfacesRequestParams = {
    body2: ActionDescribeSecondaryInterfacesRequest;
  };

  export type DescribeSecurityGroupReferencesRequestParams = {
    body2: ActionDescribeSecurityGroupReferencesRequest;
  };

  export type DescribeSecurityGroupRulesRequestParams = {
    body2: ActionDescribeSecurityGroupRulesRequest;
  };

  export type DescribeSecurityGroupVpcAssociationsRequestParams = {
    body2: ActionDescribeSecurityGroupVpcAssociationsRequest;
  };

  export type DescribeServiceLinkVirtualInterfacesRequestParams = {
    body2: ActionDescribeServiceLinkVirtualInterfacesRequest;
  };

  export type DescribeSnapshotTierStatusRequestParams = {
    body2: ActionDescribeSnapshotTierStatusRequest;
  };

  export type DescribeSpotFleetInstancesRequestParams = {
    body2: ActionDescribeSpotFleetInstancesRequest;
  };

  export type DescribeSpotFleetRequestHistoryRequestParams = {
    body2: ActionDescribeSpotFleetRequestHistoryRequest;
  };

  export type DescribeSpotPriceHistoryRequestParams = {
    body2: ActionDescribeSpotPriceHistoryRequest;
  };

  export type DescribeStaleSecurityGroupsRequestParams = {
    body2: ActionDescribeStaleSecurityGroupsRequest;
  };

  export type DescribeStoreImageTasksRequestParams = {
    body2: ActionDescribeStoreImageTasksRequest;
  };

  export type DescribeTransitGatewayAttachmentsRequestParams = {
    body2: ActionDescribeTransitGatewayAttachmentsRequest;
  };

  export type DescribeTrunkInterfaceAssociationsRequestParams = {
    body2: ActionDescribeTrunkInterfaceAssociationsRequest;
  };

  export type DescribeVerifiedAccessInstanceLoggingConfigurationsRequestParams = {
    body2: ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRequest;
  };

  export type DescribeVolumeAttributeRequestParams = {
    body2: ActionDescribeVolumeAttributeRequest;
  };

  export type DescribeVolumeStatusRequestParams = {
    body2: ActionDescribeVolumeStatusRequest;
  };

  export type DescribeVolumesModificationsRequestParams = {
    body2: ActionDescribeVolumesModificationsRequest;
  };

  export type DescribeVpcAttributeRequestParams = {
    body2: ActionDescribeVpcAttributeRequest;
  };

  export type DescribeVpcBlockPublicAccessOptionsRequestParams = {
    body2: ActionDescribeVpcBlockPublicAccessOptionsRequest;
  };

  export type DescribeVpcEndpointAssociationsRequestParams = {
    body2: ActionDescribeVpcEndpointAssociationsRequest;
  };

  export type DescribeVpcEndpointServicePermissionsRequestParams = {
    body2: ActionDescribeVpcEndpointServicePermissionsRequest;
  };

  export type DescribeVpcEndpointServicesRequestParams = {
    body2: ActionDescribeVpcEndpointServicesRequest;
  };

  export type DetachClassicLinkVpcRequestParams = {
    body2: ActionDetachClassicLinkVpcRequest;
  };

  export type DetachImageWatermarkRequestParams = {
    body2: ActionDetachImageWatermarkRequest;
  };

  export type DisableApplicationStatusCheckSuppressionRequestParams = {
    body2: ActionDisableApplicationStatusCheckSuppressionRequest;
  };

  export type DisableCapacityManagerRequestParams = {
    body2: ActionDisableCapacityManagerRequest;
  };

  export type DisableFastLaunchRequestParams = {
    body2: ActionDisableFastLaunchRequest;
  };

  export type DisableImageBlockPublicAccessRequestParams = {
    body2: ActionDisableImageBlockPublicAccessRequest;
  };

  export type DisableImageDeprecationRequestParams = {
    body2: ActionDisableImageDeprecationRequest;
  };

  export type DisableImageDeregistrationProtectionRequestParams = {
    body2: ActionDisableImageDeregistrationProtectionRequest;
  };

  export type DisableInstanceSqlHaStandbyDetectionsRequestParams = {
    body2: ActionDisableInstanceSqlHaStandbyDetectionsRequest;
  };

  export type DisableIpamOrganizationAdminAccountRequestParams = {
    body2: ActionDisableIpamOrganizationAdminAccountRequest;
  };

  export type DisableSerialConsoleAccessRequestParams = {
    body2: ActionDisableSerialConsoleAccessRequest;
  };

  export type DisableSnapshotBlockPublicAccessRequestParams = {
    body2: ActionDisableSnapshotBlockPublicAccessRequest;
  };

  export type DisableVgwRoutePropagationRequestParams = {
    body2: ActionDisableVgwRoutePropagationRequest;
  };

  export type DisassociateAddressRequestParams = {
    body2: ActionDisassociateAddressRequest;
  };

  export type DisassociateCapacityReservationBillingOwnerRequestParams = {
    body2: ActionDisassociateCapacityReservationBillingOwnerRequest;
  };

  export type DisassociateEnclaveCertificateIamRoleRequestParams = {
    body2: ActionDisassociateEnclaveCertificateIamRoleRequest;
  };

  export type DisassociateIamInstanceProfileRequestParams = {
    body2: ActionDisassociateIamInstanceProfileRequest;
  };

  export type DisassociateNatGatewayAddressRequestParams = {
    body2: ActionDisassociateNatGatewayAddressRequest;
  };

  export type DisassociateSecurityGroupVpcRequestParams = {
    body2: ActionDisassociateSecurityGroupVpcRequest;
  };

  export type DisassociateSubnetCidrBlockRequestParams = {
    body2: ActionDisassociateSubnetCidrBlockRequest;
  };

  export type DisassociateTrunkInterfaceRequestParams = {
    body2: ActionDisassociateTrunkInterfaceRequest;
  };

  export type DisassociateVpcCidrBlockRequestParams = {
    body2: ActionDisassociateVpcCidrBlockRequest;
  };

  export type EnableApplicationStatusCheckSuppressionRequestParams = {
    body2: ActionEnableApplicationStatusCheckSuppressionRequest;
  };

  export type EnableCapacityManagerRequestParams = {
    body2: ActionEnableCapacityManagerRequest;
  };

  export type EnableFastLaunchRequestParams = {
    body2: ActionEnableFastLaunchRequest;
  };

  export type EnableImageBlockPublicAccessRequestParams = {
    body2: ActionEnableImageBlockPublicAccessRequest;
  };

  export type EnableImageDeprecationRequestParams = {
    body2: ActionEnableImageDeprecationRequest;
  };

  export type EnableImageDeregistrationProtectionRequestParams = {
    body2: ActionEnableImageDeregistrationProtectionRequest;
  };

  export type EnableInstanceSqlHaStandbyDetectionsRequestParams = {
    body2: ActionEnableInstanceSqlHaStandbyDetectionsRequest;
  };

  export type EnableIpamOrganizationAdminAccountRequestParams = {
    body2: ActionEnableIpamOrganizationAdminAccountRequest;
  };

  export type EnableReachabilityAnalyzerOrganizationSharingRequestParams = {
    body2: ActionEnableReachabilityAnalyzerOrganizationSharingRequest;
  };

  export type EnableSerialConsoleAccessRequestParams = {
    body2: ActionEnableSerialConsoleAccessRequest;
  };

  export type EnableSnapshotBlockPublicAccessRequestParams = {
    body2: ActionEnableSnapshotBlockPublicAccessRequest;
  };

  export type EnableVgwRoutePropagationRequestParams = {
    body2: ActionEnableVgwRoutePropagationRequest;
  };

  export type EnableVolumeIoRequestParams = {
    body2: ActionEnableVolumeIoRequest;
  };

  export type ExportClientVpnClientCertificateRevocationListRequestParams = {
    body2: ActionExportClientVpnClientCertificateRevocationListRequest;
  };

  export type ExportClientVpnClientConfigurationRequestParams = {
    body2: ActionExportClientVpnClientConfigurationRequest;
  };

  export type ExportVerifiedAccessInstanceClientConfigurationRequestParams = {
    body2: ActionExportVerifiedAccessInstanceClientConfigurationRequest;
  };

  export type GetActiveVpnTunnelStatusRequestParams = {
    body2: ActionGetActiveVpnTunnelStatusRequest;
  };

  export type GetAssociatedEnclaveCertificateIamRolesRequestParams = {
    body2: ActionGetAssociatedEnclaveCertificateIamRolesRequest;
  };

  export type GetAssociatedIpv6PoolCidrsRequestParams = {
    body2: ActionGetAssociatedIpv6PoolCidrsRequest;
  };

  export type GetAwsNetworkPerformanceDataRequestParams = {
    body2: ActionGetAwsNetworkPerformanceDataRequest;
  };

  export type GetCapacityManagerAttributesRequestParams = {
    body2: ActionGetCapacityManagerAttributesRequest;
  };

  export type GetCapacityManagerMetricDataRequestParams = {
    body2: ActionGetCapacityManagerMetricDataRequest;
  };

  export type GetCapacityManagerMetricDimensionsRequestParams = {
    body2: ActionGetCapacityManagerMetricDimensionsRequest;
  };

  export type GetCapacityManagerMonitoredTagKeysRequestParams = {
    body2: ActionGetCapacityManagerMonitoredTagKeysRequest;
  };

  export type GetCapacityManagerSupportabilityScoresRequestParams = {
    body2: ActionGetCapacityManagerSupportabilityScoresRequest;
  };

  export type GetCapacityReservationUsageRequestParams = {
    body2: ActionGetCapacityReservationUsageRequest;
  };

  export type GetCoipPoolUsageRequestParams = {
    body2: ActionGetCoipPoolUsageRequest;
  };

  export type GetConsoleOutputRequestParams = {
    body2: ActionGetConsoleOutputRequest;
  };

  export type GetConsoleScreenshotRequestParams = {
    body2: ActionGetConsoleScreenshotRequest;
  };

  export type GetDeclarativePoliciesReportSummaryRequestParams = {
    body2: ActionGetDeclarativePoliciesReportSummaryRequest;
  };

  export type GetDefaultCreditSpecificationRequestParams = {
    body2: ActionGetDefaultCreditSpecificationRequest;
  };

  export type GetEnabledIpamPolicyRequestParams = {
    body2: ActionGetEnabledIpamPolicyRequest;
  };

  export type GetFlowLogsIntegrationTemplateRequestParams = {
    body2: ActionGetFlowLogsIntegrationTemplateRequest;
  };

  export type GetGroupsForCapacityReservationRequestParams = {
    body2: ActionGetGroupsForCapacityReservationRequest;
  };

  export type GetHostReservationPurchasePreviewRequestParams = {
    body2: ActionGetHostReservationPurchasePreviewRequest;
  };

  export type GetImageAncestryRequestParams = {
    body2: ActionGetImageAncestryRequest;
  };

  export type GetImageBlockPublicAccessStateRequestParams = {
    body2: ActionGetImageBlockPublicAccessStateRequest;
  };

  export type GetImageFindingsRequestParams = {
    body2: ActionGetImageFindingsRequest;
  };

  export type GetInstanceMetadataDefaultsRequestParams = {
    body2: ActionGetInstanceMetadataDefaultsRequest;
  };

  export type GetInstanceTpmEkPubRequestParams = {
    body2: ActionGetInstanceTpmEkPubRequest;
  };

  export type GetInstanceTypesFromInstanceRequirementsRequestParams = {
    body2: ActionGetInstanceTypesFromInstanceRequirementsRequest;
  };

  export type GetInstanceUefiDataRequestParams = {
    body2: ActionGetInstanceUefiDataRequest;
  };

  export type GetIpamAddressHistoryRequestParams = {
    body2: ActionGetIpamAddressHistoryRequest;
  };

  export type GetIpamDiscoveredAccountsRequestParams = {
    body2: ActionGetIpamDiscoveredAccountsRequest;
  };

  export type GetIpamDiscoveredPublicAddressesRequestParams = {
    body2: ActionGetIpamDiscoveredPublicAddressesRequest;
  };

  export type GetIpamDiscoveredResourceCidrsRequestParams = {
    body2: ActionGetIpamDiscoveredResourceCidrsRequest;
  };

  export type GetIpamDiscoveredRoutesRequestParams = {
    body2: ActionGetIpamDiscoveredRoutesRequest;
  };

  export type GetIpamInternetRegistryAssociationAsnsRequestParams = {
    body2: ActionGetIpamInternetRegistryAssociationAsnsRequest;
  };

  export type GetIpamInternetRegistryAssociationCidrsRequestParams = {
    body2: ActionGetIpamInternetRegistryAssociationCidrsRequest;
  };

  export type GetIpamPolicyAllocationRulesRequestParams = {
    body2: ActionGetIpamPolicyAllocationRulesRequest;
  };

  export type GetIpamPolicyOrganizationTargetsRequestParams = {
    body2: ActionGetIpamPolicyOrganizationTargetsRequest;
  };

  export type GetIpamPoolCidrsRequestParams = {
    body2: ActionGetIpamPoolCidrsRequest;
  };

  export type GetIpamPrefixListResolverRulesRequestParams = {
    body2: ActionGetIpamPrefixListResolverRulesRequest;
  };

  export type GetIpamPrefixListResolverVersionEntriesRequestParams = {
    body2: ActionGetIpamPrefixListResolverVersionEntriesRequest;
  };

  export type GetIpamPrefixListResolverVersionsRequestParams = {
    body2: ActionGetIpamPrefixListResolverVersionsRequest;
  };

  export type GetIpamResourceCidrsRequestParams = {
    body2: ActionGetIpamResourceCidrsRequest;
  };

  export type GetIpamRouteOriginAuthorizationsRequestParams = {
    body2: ActionGetIpamRouteOriginAuthorizationsRequest;
  };

  export type GetIpamRouteProtectionFindingsRequestParams = {
    body2: ActionGetIpamRouteProtectionFindingsRequest;
  };

  export type GetIpamRoutingPolicyRegistrationDeltasRequestParams = {
    body2: ActionGetIpamRoutingPolicyRegistrationDeltasRequest;
  };

  export type GetLaunchTemplateDataRequestParams = {
    body2: ActionGetLaunchTemplateDataRequest;
  };

  export type GetManagedPrefixListAssociationsRequestParams = {
    body2: ActionGetManagedPrefixListAssociationsRequest;
  };

  export type GetManagedPrefixListEntriesRequestParams = {
    body2: ActionGetManagedPrefixListEntriesRequest;
  };

  export type GetManagedResourceVisibilityRequestParams = {
    body2: ActionGetManagedResourceVisibilityRequest;
  };

  export type GetNetworkInsightsAccessScopeAnalysisFindingsRequestParams = {
    body2: ActionGetNetworkInsightsAccessScopeAnalysisFindingsRequest;
  };

  export type GetNetworkInsightsAccessScopeContentRequestParams = {
    body2: ActionGetNetworkInsightsAccessScopeContentRequest;
  };

  export type GetPasswordDataRequestParams = {
    body2: ActionGetPasswordDataRequest;
  };

  export type GetReservedInstancesExchangeQuoteRequestParams = {
    body2: ActionGetReservedInstancesExchangeQuoteRequest;
  };

  export type GetRouteServerAssociationsRequestParams = {
    body2: ActionGetRouteServerAssociationsRequest;
  };

  export type GetRouteServerRoutingDatabaseRequestParams = {
    body2: ActionGetRouteServerRoutingDatabaseRequest;
  };

  export type GetSerialConsoleAccessStatusRequestParams = {
    body2: ActionGetSerialConsoleAccessStatusRequest;
  };

  export type GetSnapshotBlockPublicAccessStateRequestParams = {
    body2: ActionGetSnapshotBlockPublicAccessStateRequest;
  };

  export type GetSpotPlacementScoresRequestParams = {
    body2: ActionGetSpotPlacementScoresRequest;
  };

  export type GetTransitGatewayAttachmentNatConfigurationRequestParams = {
    body2: ActionGetTransitGatewayAttachmentNatConfigurationRequest;
  };

  export type GetTransitGatewayAttachmentPropagationsRequestParams = {
    body2: ActionGetTransitGatewayAttachmentPropagationsRequest;
  };

  export type GetTransitGatewayPolicyTableAssociationsRequestParams = {
    body2: ActionGetTransitGatewayPolicyTableAssociationsRequest;
  };

  export type GetTransitGatewayRouteTableAssociationsRequestParams = {
    body2: ActionGetTransitGatewayRouteTableAssociationsRequest;
  };

  export type GetVerifiedAccessEndpointPolicyRequestParams = {
    body2: ActionGetVerifiedAccessEndpointPolicyRequest;
  };

  export type GetVerifiedAccessEndpointTargetsRequestParams = {
    body2: ActionGetVerifiedAccessEndpointTargetsRequest;
  };

  export type GetVerifiedAccessGroupPolicyRequestParams = {
    body2: ActionGetVerifiedAccessGroupPolicyRequest;
  };

  export type GetVpcResourcesBlockingEncryptionEnforcementRequestParams = {
    body2: ActionGetVpcResourcesBlockingEncryptionEnforcementRequest;
  };

  export type GetVpnConnectionDeviceSampleConfigurationRequestParams = {
    body2: ActionGetVpnConnectionDeviceSampleConfigurationRequest;
  };

  export type GetVpnConnectionDeviceTypesRequestParams = {
    body2: ActionGetVpnConnectionDeviceTypesRequest;
  };

  export type GetVpnTunnelReplacementStatusRequestParams = {
    body2: ActionGetVpnTunnelReplacementStatusRequest;
  };

  export type ImportClientVpnClientCertificateRevocationListRequestParams = {
    body2: ActionImportClientVpnClientCertificateRevocationListRequest;
  };

  export type LockSnapshotRequestParams = {
    body2: ActionLockSnapshotRequest;
  };

  export type ModifyAccountVpcEncryptionControlRequestParams = {
    body2: ActionModifyAccountVpcEncryptionControlRequest;
  };

  export type ModifyAddressAttributeRequestParams = {
    body2: ActionModifyAddressAttributeRequest;
  };

  export type ModifyAvailabilityZoneGroupRequestParams = {
    body2: ActionModifyAvailabilityZoneGroupRequest;
  };

  export type ModifyDefaultCreditSpecificationRequestParams = {
    body2: ActionModifyDefaultCreditSpecificationRequest;
  };

  export type ModifyHostsRequestParams = {
    body2: ActionModifyHostsRequest;
  };

  export type ModifyIdFormatRequestParams = {
    body2: ActionModifyIdFormatRequest;
  };

  export type ModifyIdentityIdFormatRequestParams = {
    body2: ActionModifyIdentityIdFormatRequest;
  };

  export type ModifyInstanceCapacityReservationAttributesRequestParams = {
    body2: ActionModifyInstanceCapacityReservationAttributesRequest;
  };

  export type ModifyInstanceCpuOptionsRequestParams = {
    body2: ActionModifyInstanceCpuOptionsRequest;
  };

  export type ModifyInstanceCreditSpecificationRequestParams = {
    body2: ActionModifyInstanceCreditSpecificationRequest;
  };

  export type ModifyInstanceEventStartTimeRequestParams = {
    body2: ActionModifyInstanceEventStartTimeRequest;
  };

  export type ModifyInstanceMaintenanceOptionsRequestParams = {
    body2: ActionModifyInstanceMaintenanceOptionsRequest;
  };

  export type ModifyInstanceMetadataDefaultsRequestParams = {
    body2: ActionModifyInstanceMetadataDefaultsRequest;
  };

  export type ModifyInstanceMetadataOptionsRequestParams = {
    body2: ActionModifyInstanceMetadataOptionsRequest;
  };

  export type ModifyInstanceNetworkPerformanceOptionsRequest = {
    body2: ActionModifyInstanceNetworkPerformanceOptionsRequest;
  };

  export type ModifyInstancePlacementRequestParams = {
    body2: ActionModifyInstancePlacementRequest;
  };

  export type ModifyIpamPolicyAllocationRulesRequestParams = {
    body2: ActionModifyIpamPolicyAllocationRulesRequest;
  };

  export type ModifyIpamResourceCidrRequestParams = {
    body2: ActionModifyIpamResourceCidrRequest;
  };

  export type ModifyManagedResourceVisibilityRequestParams = {
    body2: ActionModifyManagedResourceVisibilityRequest;
  };

  export type ModifyPrivateDnsNameOptionsRequestParams = {
    body2: ActionModifyPrivateDnsNameOptionsRequest;
  };

  export type ModifyPublicIpDnsNameOptionsRequestParams = {
    body2: ActionModifyPublicIpDnsNameOptionsRequest;
  };

  export type ModifyReservedInstancesRequestParams = {
    body2: ActionModifyReservedInstancesRequest;
  };

  export type ModifySecurityGroupRulesRequestParams = {
    body2: ActionModifySecurityGroupRulesRequest;
  };

  export type ModifySnapshotTierRequestParams = {
    body2: ActionModifySnapshotTierRequest;
  };

  export type ModifySubnetAttributeRequestParams = {
    body2: ActionModifySubnetAttributeRequest;
  };

  export type ModifyTrafficMirrorFilterNetworkServicesRequestParams = {
    body2: ActionModifyTrafficMirrorFilterNetworkServicesRequest;
  };

  export type ModifyTransitGatewayAttachmentNatConfigurationRequestParams = {
    body2: ActionModifyTransitGatewayAttachmentNatConfigurationRequest;
  };

  export type ModifyVerifiedAccessEndpointPolicyRequestParams = {
    body2: ActionModifyVerifiedAccessEndpointPolicyRequest;
  };

  export type ModifyVerifiedAccessGroupPolicyRequestParams = {
    body2: ActionModifyVerifiedAccessGroupPolicyRequest;
  };

  export type ModifyVerifiedAccessInstanceLoggingConfigurationRequestParams = {
    body2: ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest;
  };

  export type ModifyVolumeAttributeRequestParams = {
    body2: ActionModifyVolumeAttributeRequest;
  };

  export type ModifyVpcAttributeRequestParams = {
    body2: ActionModifyVpcAttributeRequest;
  };

  export type ModifyVpcBlockPublicAccessOptionsRequestParams = {
    body2: ActionModifyVpcBlockPublicAccessOptionsRequest;
  };

  export type ModifyVpcEndpointPayerResponsibilityRequestParams = {
    body2: ActionModifyVpcEndpointPayerResponsibilityRequest;
  };

  export type ModifyVpcEndpointServicePayerResponsibilityRequestParams = {
    body2: ActionModifyVpcEndpointServicePayerResponsibilityRequest;
  };

  export type ModifyVpcEndpointServicePermissionsRequestParams = {
    body2: ActionModifyVpcEndpointServicePermissionsRequest;
  };

  export type ModifyVpcPeeringConnectionOptionsRequestParams = {
    body2: ActionModifyVpcPeeringConnectionOptionsRequest;
  };

  export type ModifyVpcTenancyRequestParams = {
    body2: ActionModifyVpcTenancyRequest;
  };

  export type ModifyVpnConnectionOptionsRequestParams = {
    body2: ActionModifyVpnConnectionOptionsRequest;
  };

  export type ModifyVpnTunnelCertificateRequestParams = {
    body2: ActionModifyVpnTunnelCertificateRequest;
  };

  export type ModifyVpnTunnelOptionsRequestParams = {
    body2: ActionModifyVpnTunnelOptionsRequest;
  };

  export type MonitorInstancesRequestParams = {
    body2: ActionMonitorInstancesRequest;
  };

  export type MoveAddressToVpcRequestParams = {
    body2: ActionMoveAddressToVpcRequest;
  };

  export type MoveByoipCidrToIpamRequestParams = {
    body2: ActionMoveByoipCidrToIpamRequest;
  };

  export type MoveCapacityReservationInstancesRequestParams = {
    body2: ActionMoveCapacityReservationInstancesRequest;
  };

  export type ProvisionByoipCidrRequestParams = {
    body2: ActionProvisionByoipCidrRequest;
  };

  export type ProvisionIpamByoasnRequestParams = {
    body2: ActionProvisionIpamByoasnRequest;
  };

  export type ProvisionIpamPoolCidrRequestParams = {
    body2: ActionProvisionIpamPoolCidrRequest;
  };

  export type ProvisionPublicIpv4PoolCidrRequestParams = {
    body2: ActionProvisionPublicIpv4PoolCidrRequest;
  };

  export type PurchaseCapacityBlockRequestParams = {
    body2: ActionPurchaseCapacityBlockRequest;
  };

  export type PurchaseCapacityBlockExtensionRequestParams = {
    body2: ActionPurchaseCapacityBlockExtensionRequest;
  };

  export type PurchaseHostReservationRequestParams = {
    body2: ActionPurchaseHostReservationRequest;
  };

  export type PurchaseReservedInstancesOfferingRequestParams = {
    body2: ActionPurchaseReservedInstancesOfferingRequest;
  };

  export type PurchaseScheduledInstancesRequestParams = {
    body2: ActionPurchaseScheduledInstancesRequest;
  };

  export type RebootInstances2Request = {
    body2: ActionRebootInstancesRequest;
  };

  export type RegisterTransitGatewayMulticastGroupMembersRequestParams = {
    body2: ActionRegisterTransitGatewayMulticastGroupMembersRequest;
  };

  export type RegisterTransitGatewayMulticastGroupSourcesRequestParams = {
    body2: ActionRegisterTransitGatewayMulticastGroupSourcesRequest;
  };

  export type RejectCapacityReservationBillingOwnershipRequestParams = {
    body2: ActionRejectCapacityReservationBillingOwnershipRequest;
  };

  export type ReleaseAddress2Request = {
    body2: ActionReleaseAddressRequest;
  };

  export type ReleaseHostsRequestParams = {
    body2: ActionReleaseHostsRequest;
  };

  export type ReleaseIpamPoolAllocationRequestParams = {
    body2: ActionReleaseIpamPoolAllocationRequest;
  };

  export type ReplaceIamInstanceProfileAssociationRequestParams = {
    body2: ActionReplaceIamInstanceProfileAssociationRequest;
  };

  export type ReplaceImageCriteriaInAllowedImagesSettingsRequestParams = {
    body2: ActionReplaceImageCriteriaInAllowedImagesSettingsRequest;
  };

  export type ReplaceImageInstanceTypeSpecificationRequestParams = {
    body2: ActionReplaceImageInstanceTypeSpecificationRequest;
  };

  export type ReplaceNetworkAclAssociationRequestParams = {
    body2: ActionReplaceNetworkAclAssociationRequest;
  };

  export type ReplaceNetworkAclEntryRequestParams = {
    body2: ActionReplaceNetworkAclEntryRequest;
  };

  export type ReplaceRouteRequestParams = {
    body2: ActionReplaceRouteRequest;
  };

  export type ReplaceRouteTableAssociationRequestParams = {
    body2: ActionReplaceRouteTableAssociationRequest;
  };

  export type ReplaceTransitGatewayRouteRequestParams = {
    body2: ActionReplaceTransitGatewayRouteRequest;
  };

  export type ReplaceVpnTunnelRequestParams = {
    body2: ActionReplaceVpnTunnelRequest;
  };

  export type ReportInstanceStatusRequestParams = {
    body2: ActionReportInstanceStatusRequest;
  };

  export type RequestSpotFleetRequestParams = {
    body2: ActionRequestSpotFleetRequest;
  };

  export type RequestSpotInstancesRequestParams = {
    body2: ActionRequestSpotInstancesRequest;
  };

  export type ResetAddressAttributeRequestParams = {
    body2: ActionResetAddressAttributeRequest;
  };

  export type RestoreAddressToClassicRequestParams = {
    body2: ActionRestoreAddressToClassicRequest;
  };

  export type RestoreManagedPrefixListVersionRequestParams = {
    body2: ActionRestoreManagedPrefixListVersionRequest;
  };

  export type RestoreSnapshotTierRequestParams = {
    body2: ActionRestoreSnapshotTierRequest;
  };

  export type RevokeClientVpnIngressRequestParams = {
    body2: ActionRevokeClientVpnIngressRequest;
  };

  export type RevokeSecurityGroupEgressRequestParams = {
    body2: ActionRevokeSecurityGroupEgressRequest;
  };

  export type RevokeSecurityGroupIngressRequestParams = {
    body2: ActionRevokeSecurityGroupIngressRequest;
  };

  export type RunScheduledInstancesRequestParams = {
    body2: ActionRunScheduledInstancesRequest;
  };

  export type SearchTransitGatewayMulticastGroupsRequestParams = {
    body2: ActionSearchTransitGatewayMulticastGroupsRequest;
  };

  export type SendDiagnosticInterruptRequestParams = {
    body2: ActionSendDiagnosticInterruptRequest;
  };

  export type SendSshPublicKeyRequestParams = {
    xAmzTarget: XAmzTargetSendSshPublicKey;
  };

  export class SendSshPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendSshPublicKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SendSerialConsoleSshPublicKeyRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class SendSerialConsoleSshPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendSerialConsoleSshPublicKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartNetworkInsightsAccessScopeAnalysisRequestParams = {
    body2: ActionStartNetworkInsightsAccessScopeAnalysisRequest;
  };

  export type StartNetworkInsightsAnalysisRequestParams = {
    body2: ActionStartNetworkInsightsAnalysisRequest;
  };

  export type StartVpcEndpointServicePrivateDnsVerificationRequestParams = {
    body2: ActionStartVpcEndpointServicePrivateDnsVerificationRequest;
  };

  export type TerminateClientVpnConnectionsRequestParams = {
    body2: ActionTerminateClientVpnConnectionsRequest;
  };

  export type TerminateInstances2Request = {
    body2: ActionTerminateInstancesRequest;
  };

  export type UnassignIpv6AddressesRequestParams = {
    body2: ActionUnassignIpv6AddressesRequest;
  };

  export type UnassignPrivateIpAddressesRequestParams = {
    body2: ActionUnassignPrivateIpAddressesRequest;
  };

  export type UnassignPrivateNatGatewayAddressRequestParams = {
    body2: ActionUnassignPrivateNatGatewayAddressRequest;
  };

  export type UnlockSnapshotRequestParams = {
    body2: ActionUnlockSnapshotRequest;
  };

  export type UnmonitorInstancesRequestParams = {
    body2: ActionUnmonitorInstancesRequest;
  };

  export type UpdateCapacityManagerMonitoredTagKeysRequestParams = {
    body2: ActionUpdateCapacityManagerMonitoredTagKeysRequest;
  };

  export type UpdateCapacityManagerOrganizationsAccessRequestParams = {
    body2: ActionUpdateCapacityManagerOrganizationsAccessRequest;
  };

  export type UpdateInterruptibleCapacityReservationAllocationRequestParams = {
    body2: ActionUpdateInterruptibleCapacityReservationAllocationRequest;
  };

  export type UpdateSecurityGroupRuleDescriptionsEgressRequestParams = {
    body2: ActionUpdateSecurityGroupRuleDescriptionsEgressRequest;
  };

  export type UpdateSecurityGroupRuleDescriptionsIngressRequestParams = {
    body2: ActionUpdateSecurityGroupRuleDescriptionsIngressRequest;
  };

  export type ValidateSecurityGroupQuotasForInterfaceRequestParams = {
    body2: ActionValidateSecurityGroupQuotasForInterfaceRequest;
  };

  export type WithdrawByoipCidrRequestParams = {
    body2: ActionWithdrawByoipCidrRequest;
  };
}
