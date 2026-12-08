import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AddressTransferApi } from "./resources/address-transfer-api.js";
import { AllowedImagesSetting } from "./resources/allowed-images-setting.js";
import { Amis } from "./resources/amis.js";
import { ApplicationStatusCheck } from "./resources/application-status-check.js";
import { AwsNetworkPerformanceMetricSubscription } from "./resources/aws-network-performance-metric-subscription.js";
import { CapacityManagerDataExport } from "./resources/capacity-manager-data-export.js";
import { CapacityReservationApi } from "./resources/capacity-reservation-api.js";
import { CapacityReservationFleetApi } from "./resources/capacity-reservation-fleet-api.js";
import { CarrierGatewayApi } from "./resources/carrier-gateway-api.js";
import { ClientVpnEndpointApi } from "./resources/client-vpn-endpoint-api.js";
import { ClientVpnEndpointAuthorizationPolicy } from "./resources/client-vpn-endpoint-authorization-policy.js";
import { ClientVpnRouteApi } from "./resources/client-vpn-route-api.js";
import { ClientVpnTargetNetwork } from "./resources/client-vpn-target-network.js";
import { CoipPoolApi } from "./resources/coip-pool-api.js";
import { CustomerGatewayApi } from "./resources/customer-gateway-api.js";
import { DeclarativePoliciesReportApi } from "./resources/declarative-policies-report-api.js";
import { DhcpOption } from "./resources/dhcp-option.js";
import { EbsDefaultKmsKeyId } from "./resources/ebs-default-kms-key-id.js";
import { EbsEncryption } from "./resources/ebs-encryption.js";
import { EgressOnlyInternetGatewayApi } from "./resources/egress-only-internet-gateway-api.js";
import { ElasticIps } from "./resources/elastic-ips.js";
import { FastSnapshotRestore } from "./resources/fast-snapshot-restore.js";
import { Fleet } from "./resources/fleet.js";
import { FlowLogApi } from "./resources/flow-log-api.js";
import { FpgaImageApi } from "./resources/fpga-image-api.js";
import { FpgaImageAttributeApi } from "./resources/fpga-image-attribute-api.js";
import { ImageApi } from "./resources/image-api.js";
import { ImageAttributeApi } from "./resources/image-attribute-api.js";
import { ImageUsageReportApi } from "./resources/image-usage-report-api.js";
import { InstanceAttributeApi } from "./resources/instance-attribute-api.js";
import { InstanceConnectEndpoint } from "./resources/instance-connect-endpoint.js";
import { InstanceEventNotificationAttribute } from "./resources/instance-event-notification-attribute.js";
import { InstanceEventWindowApi } from "./resources/instance-event-window-api.js";
import { Instances } from "./resources/instances.js";
import { InternetGatewayApi } from "./resources/internet-gateway-api.js";
import { IpamApi } from "./resources/ipam-api.js";
import { IpamByoasn } from "./resources/ipam-byoasn.js";
import { IpamExternalResourceVerificationTokenApi } from "./resources/ipam-external-resource-verification-token-api.js";
import { IpamInternetRegistryAssociationApi } from "./resources/ipam-internet-registry-association-api.js";
import { IpamPolicyApi } from "./resources/ipam-policy-api.js";
import { IpamPoolAllocationApi } from "./resources/ipam-pool-allocation-api.js";
import { IpamPoolApi } from "./resources/ipam-pool-api.js";
import { IpamPrefixListResolverApi } from "./resources/ipam-prefix-list-resolver-api.js";
import { IpamPrefixListResolverTargetApi } from "./resources/ipam-prefix-list-resolver-target-api.js";
import { IpamResourceDiscoveryApi } from "./resources/ipam-resource-discovery-api.js";
import { IpamRoutingPolicyRegistrationApi } from "./resources/ipam-routing-policy-registration-api.js";
import { IpamScopeApi } from "./resources/ipam-scope-api.js";
import { Keypairs } from "./resources/keypairs.js";
import { LaunchTemplateVersionApi } from "./resources/launch-template-version-api.js";
import { LaunchTemplates } from "./resources/launch-templates.js";
import { LocalGatewayRouteApi } from "./resources/local-gateway-route-api.js";
import { LocalGatewayRouteTableApi } from "./resources/local-gateway-route-table-api.js";
import { LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi } from "./resources/local-gateway-route-table-virtual-interface-group-association-api.js";
import { LocalGatewayRouteTableVpcAssociationApi } from "./resources/local-gateway-route-table-vpc-association-api.js";
import { LocalGatewayVirtualInterfaceApi } from "./resources/local-gateway-virtual-interface-api.js";
import { LocalGatewayVirtualInterfaceGroupApi } from "./resources/local-gateway-virtual-interface-group-api.js";
import { ManagedPrefixListApi } from "./resources/managed-prefix-list-api.js";
import { NatGatewayApi } from "./resources/nat-gateway-api.js";
import { NetworkAclApi } from "./resources/network-acl-api.js";
import { NetworkInsightsAccessScopeApi } from "./resources/network-insights-access-scope-api.js";
import { NetworkInsightsPathApi } from "./resources/network-insights-path-api.js";
import { NetworkInterfaceApi } from "./resources/network-interface-api.js";
import { NetworkInterfaceAttribute } from "./resources/network-interface-attribute.js";
import { NetworkInterfacePermissionApi } from "./resources/network-interface-permission-api.js";
import { Operations } from "./resources/operations.js";
import { PlacementGroupApi } from "./resources/placement-group-api.js";
import { PublicIpv4PoolApi } from "./resources/public-ipv4-pool-api.js";
import { Regions } from "./resources/regions.js";
import { ReservedInstancesListingApi } from "./resources/reserved-instances-listing-api.js";
import { RouteServerApi } from "./resources/route-server-api.js";
import { RouteServerEndpointApi } from "./resources/route-server-endpoint-api.js";
import { RouteServerPeerApi } from "./resources/route-server-peer-api.js";
import { RouteServerPropagationApi } from "./resources/route-server-propagation-api.js";
import { RouteTableApi } from "./resources/route-table-api.js";
import { SecondaryNetworkApi } from "./resources/secondary-network-api.js";
import { SecondarySubnetApi } from "./resources/secondary-subnet-api.js";
import { SecurityGroups } from "./resources/security-groups.js";
import { SnapshotApi } from "./resources/snapshot-api.js";
import { SnapshotAttribute } from "./resources/snapshot-attribute.js";
import { SpotDatafeedSubscriptionApi } from "./resources/spot-datafeed-subscription-api.js";
import { SpotFleetRequest } from "./resources/spot-fleet-request.js";
import { SpotInstances } from "./resources/spot-instances.js";
import { SubnetApi } from "./resources/subnet-api.js";
import { SubnetCidrReservationApi } from "./resources/subnet-cidr-reservation-api.js";
import { TagApi } from "./resources/tag-api.js";
import { TrafficMirrorFilterApi } from "./resources/traffic-mirror-filter-api.js";
import { TrafficMirrorFilterRuleApi } from "./resources/traffic-mirror-filter-rule-api.js";
import { TrafficMirrorSessionApi } from "./resources/traffic-mirror-session-api.js";
import { TrafficMirrorTargetApi } from "./resources/traffic-mirror-target-api.js";
import { TransitGatewayApi } from "./resources/transit-gateway-api.js";
import { TransitGatewayClientVpnAttachmentApi } from "./resources/transit-gateway-client-vpn-attachment-api.js";
import { TransitGatewayConnectApi } from "./resources/transit-gateway-connect-api.js";
import { TransitGatewayConnectPeerApi } from "./resources/transit-gateway-connect-peer-api.js";
import { TransitGatewayMeteringPolicyApi } from "./resources/transit-gateway-metering-policy-api.js";
import { TransitGatewayMeteringPolicyEntryApi } from "./resources/transit-gateway-metering-policy-entry-api.js";
import { TransitGatewayMulticastDomainApi } from "./resources/transit-gateway-multicast-domain-api.js";
import { TransitGatewayMulticastDomainAssociationApi } from "./resources/transit-gateway-multicast-domain-association-api.js";
import { TransitGatewayPeeringAttachmentApi } from "./resources/transit-gateway-peering-attachment-api.js";
import { TransitGatewayPolicyTableApi } from "./resources/transit-gateway-policy-table-api.js";
import { TransitGatewayPolicyTableEntryApi } from "./resources/transit-gateway-policy-table-entry-api.js";
import { TransitGatewayPrefixListReferenceApi } from "./resources/transit-gateway-prefix-list-reference-api.js";
import { TransitGatewayRouteApi } from "./resources/transit-gateway-route-api.js";
import { TransitGatewayRouteTableAnnouncementApi } from "./resources/transit-gateway-route-table-announcement-api.js";
import { TransitGatewayRouteTableApi } from "./resources/transit-gateway-route-table-api.js";
import { TransitGatewayRouteTablePropagationApi } from "./resources/transit-gateway-route-table-propagation-api.js";
import { TransitGatewayVpcAttachmentApi } from "./resources/transit-gateway-vpc-attachment-api.js";
import { VerifiedAccessEndpointApi } from "./resources/verified-access-endpoint-api.js";
import { VerifiedAccessGroupApi } from "./resources/verified-access-group-api.js";
import { VerifiedAccessInstanceApi } from "./resources/verified-access-instance-api.js";
import { VerifiedAccessTrustProviderApi } from "./resources/verified-access-trust-provider-api.js";
import { VolumeApi } from "./resources/volume-api.js";
import { VpcApi } from "./resources/vpc-api.js";
import { VpcBlockPublicAccessExclusionApi } from "./resources/vpc-block-public-access-exclusion-api.js";
import { VpcClassicLinkApi } from "./resources/vpc-classic-link-api.js";
import { VpcClassicLinkDnsSupport } from "./resources/vpc-classic-link-dns-support.js";
import { VpcEncryptionControlApi } from "./resources/vpc-encryption-control-api.js";
import { VpcEndpointApi } from "./resources/vpc-endpoint-api.js";
import { VpcEndpointConnectionApi } from "./resources/vpc-endpoint-connection-api.js";
import { VpcEndpointConnectionNotification } from "./resources/vpc-endpoint-connection-notification.js";
import { VpcEndpointServiceConfiguration } from "./resources/vpc-endpoint-service-configuration.js";
import { VpcPeeringConnectionApi } from "./resources/vpc-peering-connection-api.js";
import { VpnConcentratorApi } from "./resources/vpn-concentrator-api.js";
import { VpnConnectionApi } from "./resources/vpn-connection-api.js";
import { VpnGatewayApi } from "./resources/vpn-gateway-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Elastic Compute Cloud. 4 operation(s).
 */
export class AmazonEc2Client {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #addressTransferApi?: AddressTransferApi;
  #allowedImagesSetting?: AllowedImagesSetting;
  #amis?: Amis;
  #applicationStatusCheck?: ApplicationStatusCheck;
  #awsNetworkPerformanceMetricSubscription?: AwsNetworkPerformanceMetricSubscription;
  #capacityManagerDataExport?: CapacityManagerDataExport;
  #capacityReservationApi?: CapacityReservationApi;
  #capacityReservationFleetApi?: CapacityReservationFleetApi;
  #carrierGatewayApi?: CarrierGatewayApi;
  #clientVpnEndpointApi?: ClientVpnEndpointApi;
  #clientVpnEndpointAuthorizationPolicy?: ClientVpnEndpointAuthorizationPolicy;
  #clientVpnRouteApi?: ClientVpnRouteApi;
  #clientVpnTargetNetwork?: ClientVpnTargetNetwork;
  #coipPoolApi?: CoipPoolApi;
  #customerGatewayApi?: CustomerGatewayApi;
  #declarativePoliciesReportApi?: DeclarativePoliciesReportApi;
  #dhcpOption?: DhcpOption;
  #ebsDefaultKmsKeyId?: EbsDefaultKmsKeyId;
  #ebsEncryption?: EbsEncryption;
  #egressOnlyInternetGatewayApi?: EgressOnlyInternetGatewayApi;
  #elasticIps?: ElasticIps;
  #fastSnapshotRestore?: FastSnapshotRestore;
  #fleet?: Fleet;
  #flowLogApi?: FlowLogApi;
  #fpgaImageApi?: FpgaImageApi;
  #fpgaImageAttributeApi?: FpgaImageAttributeApi;
  #imageApi?: ImageApi;
  #imageAttributeApi?: ImageAttributeApi;
  #imageUsageReportApi?: ImageUsageReportApi;
  #instanceAttributeApi?: InstanceAttributeApi;
  #instanceConnectEndpoint?: InstanceConnectEndpoint;
  #instanceEventNotificationAttribute?: InstanceEventNotificationAttribute;
  #instanceEventWindowApi?: InstanceEventWindowApi;
  #instances?: Instances;
  #internetGatewayApi?: InternetGatewayApi;
  #ipamApi?: IpamApi;
  #ipamByoasn?: IpamByoasn;
  #ipamExternalResourceVerificationTokenApi?: IpamExternalResourceVerificationTokenApi;
  #ipamInternetRegistryAssociationApi?: IpamInternetRegistryAssociationApi;
  #ipamPolicyApi?: IpamPolicyApi;
  #ipamPoolAllocationApi?: IpamPoolAllocationApi;
  #ipamPoolApi?: IpamPoolApi;
  #ipamPrefixListResolverApi?: IpamPrefixListResolverApi;
  #ipamPrefixListResolverTargetApi?: IpamPrefixListResolverTargetApi;
  #ipamResourceDiscoveryApi?: IpamResourceDiscoveryApi;
  #ipamRoutingPolicyRegistrationApi?: IpamRoutingPolicyRegistrationApi;
  #ipamScopeApi?: IpamScopeApi;
  #keypairs?: Keypairs;
  #launchTemplateVersionApi?: LaunchTemplateVersionApi;
  #launchTemplates?: LaunchTemplates;
  #localGatewayRouteApi?: LocalGatewayRouteApi;
  #localGatewayRouteTableApi?: LocalGatewayRouteTableApi;
  #localGatewayRouteTableVirtualInterfaceGroupAssociationApi?: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi;
  #localGatewayRouteTableVpcAssociationApi?: LocalGatewayRouteTableVpcAssociationApi;
  #localGatewayVirtualInterfaceApi?: LocalGatewayVirtualInterfaceApi;
  #localGatewayVirtualInterfaceGroupApi?: LocalGatewayVirtualInterfaceGroupApi;
  #managedPrefixListApi?: ManagedPrefixListApi;
  #natGatewayApi?: NatGatewayApi;
  #networkAclApi?: NetworkAclApi;
  #networkInsightsAccessScopeApi?: NetworkInsightsAccessScopeApi;
  #networkInsightsPathApi?: NetworkInsightsPathApi;
  #networkInterfaceApi?: NetworkInterfaceApi;
  #networkInterfaceAttribute?: NetworkInterfaceAttribute;
  #networkInterfacePermissionApi?: NetworkInterfacePermissionApi;
  #operations?: Operations;
  #placementGroupApi?: PlacementGroupApi;
  #publicIpv4PoolApi?: PublicIpv4PoolApi;
  #regions?: Regions;
  #reservedInstancesListingApi?: ReservedInstancesListingApi;
  #routeServerApi?: RouteServerApi;
  #routeServerEndpointApi?: RouteServerEndpointApi;
  #routeServerPeerApi?: RouteServerPeerApi;
  #routeServerPropagationApi?: RouteServerPropagationApi;
  #routeTableApi?: RouteTableApi;
  #secondaryNetworkApi?: SecondaryNetworkApi;
  #secondarySubnetApi?: SecondarySubnetApi;
  #securityGroups?: SecurityGroups;
  #snapshotApi?: SnapshotApi;
  #snapshotAttribute?: SnapshotAttribute;
  #spotDatafeedSubscriptionApi?: SpotDatafeedSubscriptionApi;
  #spotFleetRequest?: SpotFleetRequest;
  #spotInstances?: SpotInstances;
  #subnetApi?: SubnetApi;
  #subnetCidrReservationApi?: SubnetCidrReservationApi;
  #tagApi?: TagApi;
  #trafficMirrorFilterApi?: TrafficMirrorFilterApi;
  #trafficMirrorFilterRuleApi?: TrafficMirrorFilterRuleApi;
  #trafficMirrorSessionApi?: TrafficMirrorSessionApi;
  #trafficMirrorTargetApi?: TrafficMirrorTargetApi;
  #transitGatewayApi?: TransitGatewayApi;
  #transitGatewayClientVpnAttachmentApi?: TransitGatewayClientVpnAttachmentApi;
  #transitGatewayConnectApi?: TransitGatewayConnectApi;
  #transitGatewayConnectPeerApi?: TransitGatewayConnectPeerApi;
  #transitGatewayMeteringPolicyApi?: TransitGatewayMeteringPolicyApi;
  #transitGatewayMeteringPolicyEntryApi?: TransitGatewayMeteringPolicyEntryApi;
  #transitGatewayMulticastDomainApi?: TransitGatewayMulticastDomainApi;
  #transitGatewayMulticastDomainAssociationApi?: TransitGatewayMulticastDomainAssociationApi;
  #transitGatewayPeeringAttachmentApi?: TransitGatewayPeeringAttachmentApi;
  #transitGatewayPolicyTableApi?: TransitGatewayPolicyTableApi;
  #transitGatewayPolicyTableEntryApi?: TransitGatewayPolicyTableEntryApi;
  #transitGatewayPrefixListReferenceApi?: TransitGatewayPrefixListReferenceApi;
  #transitGatewayRouteApi?: TransitGatewayRouteApi;
  #transitGatewayRouteTableAnnouncementApi?: TransitGatewayRouteTableAnnouncementApi;
  #transitGatewayRouteTableApi?: TransitGatewayRouteTableApi;
  #transitGatewayRouteTablePropagationApi?: TransitGatewayRouteTablePropagationApi;
  #transitGatewayVpcAttachmentApi?: TransitGatewayVpcAttachmentApi;
  #verifiedAccessEndpointApi?: VerifiedAccessEndpointApi;
  #verifiedAccessGroupApi?: VerifiedAccessGroupApi;
  #verifiedAccessInstanceApi?: VerifiedAccessInstanceApi;
  #verifiedAccessTrustProviderApi?: VerifiedAccessTrustProviderApi;
  #volumeApi?: VolumeApi;
  #vpcApi?: VpcApi;
  #vpcBlockPublicAccessExclusionApi?: VpcBlockPublicAccessExclusionApi;
  #vpcClassicLinkApi?: VpcClassicLinkApi;
  #vpcClassicLinkDnsSupport?: VpcClassicLinkDnsSupport;
  #vpcEncryptionControlApi?: VpcEncryptionControlApi;
  #vpcEndpointApi?: VpcEndpointApi;
  #vpcEndpointConnectionApi?: VpcEndpointConnectionApi;
  #vpcEndpointConnectionNotification?: VpcEndpointConnectionNotification;
  #vpcEndpointServiceConfiguration?: VpcEndpointServiceConfiguration;
  #vpcPeeringConnectionApi?: VpcPeeringConnectionApi;
  #vpnConcentratorApi?: VpnConcentratorApi;
  #vpnConnectionApi?: VpnConnectionApi;
  #vpnGatewayApi?: VpnGatewayApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EC2_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEc2Client/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get addressTransferApi(): AddressTransferApi {
    return (this.#addressTransferApi ??= new AddressTransferApi(this.#rawClient, this.#servers, this.#auth));
  }

  get allowedImagesSetting(): AllowedImagesSetting {
    return (this.#allowedImagesSetting ??= new AllowedImagesSetting(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get amis(): Amis {
    return (this.#amis ??= new Amis(this.#rawClient, this.#servers, this.#auth));
  }

  get applicationStatusCheck(): ApplicationStatusCheck {
    return (this.#applicationStatusCheck ??= new ApplicationStatusCheck(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get awsNetworkPerformanceMetricSubscription(): AwsNetworkPerformanceMetricSubscription {
    return (this.#awsNetworkPerformanceMetricSubscription ??= new AwsNetworkPerformanceMetricSubscription(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get capacityManagerDataExport(): CapacityManagerDataExport {
    return (this.#capacityManagerDataExport ??= new CapacityManagerDataExport(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get capacityReservationApi(): CapacityReservationApi {
    return (this.#capacityReservationApi ??= new CapacityReservationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get capacityReservationFleetApi(): CapacityReservationFleetApi {
    return (this.#capacityReservationFleetApi ??= new CapacityReservationFleetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get carrierGatewayApi(): CarrierGatewayApi {
    return (this.#carrierGatewayApi ??= new CarrierGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get clientVpnEndpointApi(): ClientVpnEndpointApi {
    return (this.#clientVpnEndpointApi ??= new ClientVpnEndpointApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get clientVpnEndpointAuthorizationPolicy(): ClientVpnEndpointAuthorizationPolicy {
    return (this.#clientVpnEndpointAuthorizationPolicy ??= new ClientVpnEndpointAuthorizationPolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get clientVpnRouteApi(): ClientVpnRouteApi {
    return (this.#clientVpnRouteApi ??= new ClientVpnRouteApi(this.#rawClient, this.#servers, this.#auth));
  }

  get clientVpnTargetNetwork(): ClientVpnTargetNetwork {
    return (this.#clientVpnTargetNetwork ??= new ClientVpnTargetNetwork(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get coipPoolApi(): CoipPoolApi {
    return (this.#coipPoolApi ??= new CoipPoolApi(this.#rawClient, this.#servers, this.#auth));
  }

  get customerGatewayApi(): CustomerGatewayApi {
    return (this.#customerGatewayApi ??= new CustomerGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get declarativePoliciesReportApi(): DeclarativePoliciesReportApi {
    return (this.#declarativePoliciesReportApi ??= new DeclarativePoliciesReportApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dhcpOption(): DhcpOption {
    return (this.#dhcpOption ??= new DhcpOption(this.#rawClient, this.#servers, this.#auth));
  }

  get ebsDefaultKmsKeyId(): EbsDefaultKmsKeyId {
    return (this.#ebsDefaultKmsKeyId ??= new EbsDefaultKmsKeyId(this.#rawClient, this.#servers, this.#auth));
  }

  get ebsEncryption(): EbsEncryption {
    return (this.#ebsEncryption ??= new EbsEncryption(this.#rawClient, this.#servers, this.#auth));
  }

  get egressOnlyInternetGatewayApi(): EgressOnlyInternetGatewayApi {
    return (this.#egressOnlyInternetGatewayApi ??= new EgressOnlyInternetGatewayApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get elasticIps(): ElasticIps {
    return (this.#elasticIps ??= new ElasticIps(this.#rawClient, this.#servers, this.#auth));
  }

  get fastSnapshotRestore(): FastSnapshotRestore {
    return (this.#fastSnapshotRestore ??= new FastSnapshotRestore(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get fleet(): Fleet {
    return (this.#fleet ??= new Fleet(this.#rawClient, this.#servers, this.#auth));
  }

  get flowLogApi(): FlowLogApi {
    return (this.#flowLogApi ??= new FlowLogApi(this.#rawClient, this.#servers, this.#auth));
  }

  get fpgaImageApi(): FpgaImageApi {
    return (this.#fpgaImageApi ??= new FpgaImageApi(this.#rawClient, this.#servers, this.#auth));
  }

  get fpgaImageAttributeApi(): FpgaImageAttributeApi {
    return (this.#fpgaImageAttributeApi ??= new FpgaImageAttributeApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get imageApi(): ImageApi {
    return (this.#imageApi ??= new ImageApi(this.#rawClient, this.#servers, this.#auth));
  }

  get imageAttributeApi(): ImageAttributeApi {
    return (this.#imageAttributeApi ??= new ImageAttributeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get imageUsageReportApi(): ImageUsageReportApi {
    return (this.#imageUsageReportApi ??= new ImageUsageReportApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instanceAttributeApi(): InstanceAttributeApi {
    return (this.#instanceAttributeApi ??= new InstanceAttributeApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instanceConnectEndpoint(): InstanceConnectEndpoint {
    return (this.#instanceConnectEndpoint ??= new InstanceConnectEndpoint(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instanceEventNotificationAttribute(): InstanceEventNotificationAttribute {
    return (this.#instanceEventNotificationAttribute ??= new InstanceEventNotificationAttribute(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instanceEventWindowApi(): InstanceEventWindowApi {
    return (this.#instanceEventWindowApi ??= new InstanceEventWindowApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instances(): Instances {
    return (this.#instances ??= new Instances(this.#rawClient, this.#servers, this.#auth));
  }

  get internetGatewayApi(): InternetGatewayApi {
    return (this.#internetGatewayApi ??= new InternetGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get ipamApi(): IpamApi {
    return (this.#ipamApi ??= new IpamApi(this.#rawClient, this.#servers, this.#auth));
  }

  get ipamByoasn(): IpamByoasn {
    return (this.#ipamByoasn ??= new IpamByoasn(this.#rawClient, this.#servers, this.#auth));
  }

  get ipamExternalResourceVerificationTokenApi(): IpamExternalResourceVerificationTokenApi {
    return (this.#ipamExternalResourceVerificationTokenApi ??= new IpamExternalResourceVerificationTokenApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamInternetRegistryAssociationApi(): IpamInternetRegistryAssociationApi {
    return (this.#ipamInternetRegistryAssociationApi ??= new IpamInternetRegistryAssociationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamPolicyApi(): IpamPolicyApi {
    return (this.#ipamPolicyApi ??= new IpamPolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get ipamPoolAllocationApi(): IpamPoolAllocationApi {
    return (this.#ipamPoolAllocationApi ??= new IpamPoolAllocationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamPoolApi(): IpamPoolApi {
    return (this.#ipamPoolApi ??= new IpamPoolApi(this.#rawClient, this.#servers, this.#auth));
  }

  get ipamPrefixListResolverApi(): IpamPrefixListResolverApi {
    return (this.#ipamPrefixListResolverApi ??= new IpamPrefixListResolverApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamPrefixListResolverTargetApi(): IpamPrefixListResolverTargetApi {
    return (this.#ipamPrefixListResolverTargetApi ??= new IpamPrefixListResolverTargetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamResourceDiscoveryApi(): IpamResourceDiscoveryApi {
    return (this.#ipamResourceDiscoveryApi ??= new IpamResourceDiscoveryApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamRoutingPolicyRegistrationApi(): IpamRoutingPolicyRegistrationApi {
    return (this.#ipamRoutingPolicyRegistrationApi ??= new IpamRoutingPolicyRegistrationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ipamScopeApi(): IpamScopeApi {
    return (this.#ipamScopeApi ??= new IpamScopeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get keypairs(): Keypairs {
    return (this.#keypairs ??= new Keypairs(this.#rawClient, this.#servers, this.#auth));
  }

  get launchTemplateVersionApi(): LaunchTemplateVersionApi {
    return (this.#launchTemplateVersionApi ??= new LaunchTemplateVersionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get launchTemplates(): LaunchTemplates {
    return (this.#launchTemplates ??= new LaunchTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get localGatewayRouteApi(): LocalGatewayRouteApi {
    return (this.#localGatewayRouteApi ??= new LocalGatewayRouteApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get localGatewayRouteTableApi(): LocalGatewayRouteTableApi {
    return (this.#localGatewayRouteTableApi ??= new LocalGatewayRouteTableApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get localGatewayRouteTableVirtualInterfaceGroupAssociationApi(): LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi {
    return (this.#localGatewayRouteTableVirtualInterfaceGroupAssociationApi ??=
      new LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi(
        this.#rawClient,
        this.#servers,
        this.#auth,
      ));
  }

  get localGatewayRouteTableVpcAssociationApi(): LocalGatewayRouteTableVpcAssociationApi {
    return (this.#localGatewayRouteTableVpcAssociationApi ??= new LocalGatewayRouteTableVpcAssociationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get localGatewayVirtualInterfaceApi(): LocalGatewayVirtualInterfaceApi {
    return (this.#localGatewayVirtualInterfaceApi ??= new LocalGatewayVirtualInterfaceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get localGatewayVirtualInterfaceGroupApi(): LocalGatewayVirtualInterfaceGroupApi {
    return (this.#localGatewayVirtualInterfaceGroupApi ??= new LocalGatewayVirtualInterfaceGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get managedPrefixListApi(): ManagedPrefixListApi {
    return (this.#managedPrefixListApi ??= new ManagedPrefixListApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get natGatewayApi(): NatGatewayApi {
    return (this.#natGatewayApi ??= new NatGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get networkAclApi(): NetworkAclApi {
    return (this.#networkAclApi ??= new NetworkAclApi(this.#rawClient, this.#servers, this.#auth));
  }

  get networkInsightsAccessScopeApi(): NetworkInsightsAccessScopeApi {
    return (this.#networkInsightsAccessScopeApi ??= new NetworkInsightsAccessScopeApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get networkInsightsPathApi(): NetworkInsightsPathApi {
    return (this.#networkInsightsPathApi ??= new NetworkInsightsPathApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get networkInterfaceApi(): NetworkInterfaceApi {
    return (this.#networkInterfaceApi ??= new NetworkInterfaceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get networkInterfaceAttribute(): NetworkInterfaceAttribute {
    return (this.#networkInterfaceAttribute ??= new NetworkInterfaceAttribute(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get networkInterfacePermissionApi(): NetworkInterfacePermissionApi {
    return (this.#networkInterfacePermissionApi ??= new NetworkInterfacePermissionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get placementGroupApi(): PlacementGroupApi {
    return (this.#placementGroupApi ??= new PlacementGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get publicIpv4PoolApi(): PublicIpv4PoolApi {
    return (this.#publicIpv4PoolApi ??= new PublicIpv4PoolApi(this.#rawClient, this.#servers, this.#auth));
  }

  get regions(): Regions {
    return (this.#regions ??= new Regions(this.#rawClient, this.#servers, this.#auth));
  }

  get reservedInstancesListingApi(): ReservedInstancesListingApi {
    return (this.#reservedInstancesListingApi ??= new ReservedInstancesListingApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get routeServerApi(): RouteServerApi {
    return (this.#routeServerApi ??= new RouteServerApi(this.#rawClient, this.#servers, this.#auth));
  }

  get routeServerEndpointApi(): RouteServerEndpointApi {
    return (this.#routeServerEndpointApi ??= new RouteServerEndpointApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get routeServerPeerApi(): RouteServerPeerApi {
    return (this.#routeServerPeerApi ??= new RouteServerPeerApi(this.#rawClient, this.#servers, this.#auth));
  }

  get routeServerPropagationApi(): RouteServerPropagationApi {
    return (this.#routeServerPropagationApi ??= new RouteServerPropagationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get routeTableApi(): RouteTableApi {
    return (this.#routeTableApi ??= new RouteTableApi(this.#rawClient, this.#servers, this.#auth));
  }

  get secondaryNetworkApi(): SecondaryNetworkApi {
    return (this.#secondaryNetworkApi ??= new SecondaryNetworkApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get secondarySubnetApi(): SecondarySubnetApi {
    return (this.#secondarySubnetApi ??= new SecondarySubnetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get securityGroups(): SecurityGroups {
    return (this.#securityGroups ??= new SecurityGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get snapshotApi(): SnapshotApi {
    return (this.#snapshotApi ??= new SnapshotApi(this.#rawClient, this.#servers, this.#auth));
  }

  get snapshotAttribute(): SnapshotAttribute {
    return (this.#snapshotAttribute ??= new SnapshotAttribute(this.#rawClient, this.#servers, this.#auth));
  }

  get spotDatafeedSubscriptionApi(): SpotDatafeedSubscriptionApi {
    return (this.#spotDatafeedSubscriptionApi ??= new SpotDatafeedSubscriptionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get spotFleetRequest(): SpotFleetRequest {
    return (this.#spotFleetRequest ??= new SpotFleetRequest(this.#rawClient, this.#servers, this.#auth));
  }

  get spotInstances(): SpotInstances {
    return (this.#spotInstances ??= new SpotInstances(this.#rawClient, this.#servers, this.#auth));
  }

  get subnetApi(): SubnetApi {
    return (this.#subnetApi ??= new SubnetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get subnetCidrReservationApi(): SubnetCidrReservationApi {
    return (this.#subnetCidrReservationApi ??= new SubnetCidrReservationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tagApi(): TagApi {
    return (this.#tagApi ??= new TagApi(this.#rawClient, this.#servers, this.#auth));
  }

  get trafficMirrorFilterApi(): TrafficMirrorFilterApi {
    return (this.#trafficMirrorFilterApi ??= new TrafficMirrorFilterApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get trafficMirrorFilterRuleApi(): TrafficMirrorFilterRuleApi {
    return (this.#trafficMirrorFilterRuleApi ??= new TrafficMirrorFilterRuleApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get trafficMirrorSessionApi(): TrafficMirrorSessionApi {
    return (this.#trafficMirrorSessionApi ??= new TrafficMirrorSessionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get trafficMirrorTargetApi(): TrafficMirrorTargetApi {
    return (this.#trafficMirrorTargetApi ??= new TrafficMirrorTargetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayApi(): TransitGatewayApi {
    return (this.#transitGatewayApi ??= new TransitGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get transitGatewayClientVpnAttachmentApi(): TransitGatewayClientVpnAttachmentApi {
    return (this.#transitGatewayClientVpnAttachmentApi ??= new TransitGatewayClientVpnAttachmentApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayConnectApi(): TransitGatewayConnectApi {
    return (this.#transitGatewayConnectApi ??= new TransitGatewayConnectApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayConnectPeerApi(): TransitGatewayConnectPeerApi {
    return (this.#transitGatewayConnectPeerApi ??= new TransitGatewayConnectPeerApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayMeteringPolicyApi(): TransitGatewayMeteringPolicyApi {
    return (this.#transitGatewayMeteringPolicyApi ??= new TransitGatewayMeteringPolicyApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayMeteringPolicyEntryApi(): TransitGatewayMeteringPolicyEntryApi {
    return (this.#transitGatewayMeteringPolicyEntryApi ??= new TransitGatewayMeteringPolicyEntryApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayMulticastDomainApi(): TransitGatewayMulticastDomainApi {
    return (this.#transitGatewayMulticastDomainApi ??= new TransitGatewayMulticastDomainApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayMulticastDomainAssociationApi(): TransitGatewayMulticastDomainAssociationApi {
    return (this.#transitGatewayMulticastDomainAssociationApi ??=
      new TransitGatewayMulticastDomainAssociationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get transitGatewayPeeringAttachmentApi(): TransitGatewayPeeringAttachmentApi {
    return (this.#transitGatewayPeeringAttachmentApi ??= new TransitGatewayPeeringAttachmentApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayPolicyTableApi(): TransitGatewayPolicyTableApi {
    return (this.#transitGatewayPolicyTableApi ??= new TransitGatewayPolicyTableApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayPolicyTableEntryApi(): TransitGatewayPolicyTableEntryApi {
    return (this.#transitGatewayPolicyTableEntryApi ??= new TransitGatewayPolicyTableEntryApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayPrefixListReferenceApi(): TransitGatewayPrefixListReferenceApi {
    return (this.#transitGatewayPrefixListReferenceApi ??= new TransitGatewayPrefixListReferenceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayRouteApi(): TransitGatewayRouteApi {
    return (this.#transitGatewayRouteApi ??= new TransitGatewayRouteApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayRouteTableAnnouncementApi(): TransitGatewayRouteTableAnnouncementApi {
    return (this.#transitGatewayRouteTableAnnouncementApi ??= new TransitGatewayRouteTableAnnouncementApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayRouteTableApi(): TransitGatewayRouteTableApi {
    return (this.#transitGatewayRouteTableApi ??= new TransitGatewayRouteTableApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayRouteTablePropagationApi(): TransitGatewayRouteTablePropagationApi {
    return (this.#transitGatewayRouteTablePropagationApi ??= new TransitGatewayRouteTablePropagationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayVpcAttachmentApi(): TransitGatewayVpcAttachmentApi {
    return (this.#transitGatewayVpcAttachmentApi ??= new TransitGatewayVpcAttachmentApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get verifiedAccessEndpointApi(): VerifiedAccessEndpointApi {
    return (this.#verifiedAccessEndpointApi ??= new VerifiedAccessEndpointApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get verifiedAccessGroupApi(): VerifiedAccessGroupApi {
    return (this.#verifiedAccessGroupApi ??= new VerifiedAccessGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get verifiedAccessInstanceApi(): VerifiedAccessInstanceApi {
    return (this.#verifiedAccessInstanceApi ??= new VerifiedAccessInstanceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get verifiedAccessTrustProviderApi(): VerifiedAccessTrustProviderApi {
    return (this.#verifiedAccessTrustProviderApi ??= new VerifiedAccessTrustProviderApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get volumeApi(): VolumeApi {
    return (this.#volumeApi ??= new VolumeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcApi(): VpcApi {
    return (this.#vpcApi ??= new VpcApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcBlockPublicAccessExclusionApi(): VpcBlockPublicAccessExclusionApi {
    return (this.#vpcBlockPublicAccessExclusionApi ??= new VpcBlockPublicAccessExclusionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcClassicLinkApi(): VpcClassicLinkApi {
    return (this.#vpcClassicLinkApi ??= new VpcClassicLinkApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcClassicLinkDnsSupport(): VpcClassicLinkDnsSupport {
    return (this.#vpcClassicLinkDnsSupport ??= new VpcClassicLinkDnsSupport(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcEncryptionControlApi(): VpcEncryptionControlApi {
    return (this.#vpcEncryptionControlApi ??= new VpcEncryptionControlApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcEndpointApi(): VpcEndpointApi {
    return (this.#vpcEndpointApi ??= new VpcEndpointApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcEndpointConnectionApi(): VpcEndpointConnectionApi {
    return (this.#vpcEndpointConnectionApi ??= new VpcEndpointConnectionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcEndpointConnectionNotification(): VpcEndpointConnectionNotification {
    return (this.#vpcEndpointConnectionNotification ??= new VpcEndpointConnectionNotification(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcEndpointServiceConfiguration(): VpcEndpointServiceConfiguration {
    return (this.#vpcEndpointServiceConfiguration ??= new VpcEndpointServiceConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcPeeringConnectionApi(): VpcPeeringConnectionApi {
    return (this.#vpcPeeringConnectionApi ??= new VpcPeeringConnectionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpnConcentratorApi(): VpnConcentratorApi {
    return (this.#vpnConcentratorApi ??= new VpnConcentratorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpnConnectionApi(): VpnConnectionApi {
    return (this.#vpnConnectionApi ??= new VpnConnectionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vpnGatewayApi(): VpnGatewayApi {
    return (this.#vpnGatewayApi ??= new VpnGatewayApi(this.#rawClient, this.#servers, this.#auth));
  }
}
