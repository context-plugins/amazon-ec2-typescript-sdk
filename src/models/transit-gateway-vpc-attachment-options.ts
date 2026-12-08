import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applianceModeSupportSchema, type ApplianceModeSupport } from "./appliance-mode-support.js";
import {
  dnsSupportTransitGatewayOptionsSchema,
  type DnsSupportTransitGatewayOptions,
} from "./dns-support-transit-gateway-options.js";
import { ipv6SupportSchema, type Ipv6Support } from "./ipv6-support.js";
import {
  securityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema,
  type SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi,
} from "./security-group-referencing-support-amazon-elastic-compute-cloud-transit-gateway-vpc-attachment-api.js";

export type TransitGatewayVpcAttachmentOptions = {
  /** Indicates whether DNS support is enabled. */
  dnsSupport?: DnsSupportTransitGatewayOptions;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is enabled by default. For more information about
   * security group referencing, see Security group referencing in the Amazon Web Services Transit
   * Gateways Guide.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi;
  /** Indicates whether IPv6 support is disabled. */
  ipv6Support?: Ipv6Support;
  /** Indicates whether appliance mode support is enabled. */
  applianceModeSupport?: ApplianceModeSupport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayVpcAttachmentOptionsSchema: Schema<TransitGatewayVpcAttachmentOptions> =
  s.object<TransitGatewayVpcAttachmentOptions>(
    {
      dnsSupport: s.optional(s.lazy(() => dnsSupportTransitGatewayOptionsSchema)),
      securityGroupReferencingSupport: s.optional(
        s.lazy(() =>
          securityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema,
        ),
      ),
      ipv6Support: s.optional(s.lazy(() => ipv6SupportSchema)),
      applianceModeSupport: s.optional(s.lazy(() => applianceModeSupportSchema)),
      _keysMap: {
        dnsSupport: "DnsSupport",
        securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
        ipv6Support: "Ipv6Support",
        applianceModeSupport: "ApplianceModeSupport",
      },
    },
    { additionalProperties: s.json() },
  );
