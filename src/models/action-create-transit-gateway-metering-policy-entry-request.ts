import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationTransitGatewayAttachmentTypeSchema,
  type DestinationTransitGatewayAttachmentType,
} from "./destination-transit-gateway-attachment-type.js";
import {
  meteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema,
  type MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi,
} from "./metered-account-amazon-elastic-compute-cloud-transit-gateway-metering-policy-entry-api.js";
import {
  sourceTransitGatewayAttachmentTypeSchema,
  type SourceTransitGatewayAttachmentType,
} from "./source-transit-gateway-attachment-type.js";

export type ActionCreateTransitGatewayMeteringPolicyEntryRequest = {
  /** @default "CreateTransitGatewayMeteringPolicyEntry" */
  action?: "CreateTransitGatewayMeteringPolicyEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway metering policy to add the entry to. */
  transitGatewayMeteringPolicyId: string;
  /**
   * The rule number for the metering policy entry. Rules are processed in order from lowest to
   * highest number.
   */
  policyRuleNumber: number;
  /** The ID of the source transit gateway attachment for traffic matching. */
  sourceTransitGatewayAttachmentId?: string;
  /**
   * The type of the source transit gateway attachment for traffic matching. Note that the
   * tgw-peering resource type has been deprecated. To configure metering policies for Connect, use
   * the transport attachment type.
   */
  sourceTransitGatewayAttachmentType?: SourceTransitGatewayAttachmentType;
  /** The source CIDR block for traffic matching. */
  sourceCidrBlock?: string;
  /** The source port range for traffic matching. */
  sourcePortRange?: string;
  /** The ID of the destination transit gateway attachment for traffic matching. */
  destinationTransitGatewayAttachmentId?: string;
  /**
   * The type of the destination transit gateway attachment for traffic matching. Note that the
   * tgw-peering resource type has been deprecated. To configure metering policies for Connect, use
   * the transport attachment type.
   */
  destinationTransitGatewayAttachmentType?: DestinationTransitGatewayAttachmentType;
  /** The destination CIDR block for traffic matching. */
  destinationCidrBlock?: string;
  /** The destination port range for traffic matching. */
  destinationPortRange?: string;
  /** The protocol for traffic matching (1, 6, 17, etc.). */
  protocol?: string;
  /** The Amazon Web Services account ID to which the metered traffic should be attributed. */
  meteredAccount: MeteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayMeteringPolicyEntryRequestSchema: Schema<ActionCreateTransitGatewayMeteringPolicyEntryRequest> =
  s.object<ActionCreateTransitGatewayMeteringPolicyEntryRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayMeteringPolicyEntry"),
        "CreateTransitGatewayMeteringPolicyEntry",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMeteringPolicyId: s.string(),
      policyRuleNumber: s.int(),
      sourceTransitGatewayAttachmentId: s.optional(s.string()),
      sourceTransitGatewayAttachmentType: s.optional(s.lazy(() => sourceTransitGatewayAttachmentTypeSchema)),
      sourceCidrBlock: s.optional(s.string()),
      sourcePortRange: s.optional(s.string()),
      destinationTransitGatewayAttachmentId: s.optional(s.string()),
      destinationTransitGatewayAttachmentType: s.optional(
        s.lazy(() => destinationTransitGatewayAttachmentTypeSchema),
      ),
      destinationCidrBlock: s.optional(s.string()),
      destinationPortRange: s.optional(s.string()),
      protocol: s.optional(s.string()),
      meteredAccount: meteredAccountAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        policyRuleNumber: "PolicyRuleNumber",
        sourceTransitGatewayAttachmentId: "SourceTransitGatewayAttachmentId",
        sourceTransitGatewayAttachmentType: "SourceTransitGatewayAttachmentType",
        sourceCidrBlock: "SourceCidrBlock",
        sourcePortRange: "SourcePortRange",
        destinationTransitGatewayAttachmentId: "DestinationTransitGatewayAttachmentId",
        destinationTransitGatewayAttachmentType: "DestinationTransitGatewayAttachmentType",
        destinationCidrBlock: "DestinationCidrBlock",
        destinationPortRange: "DestinationPortRange",
        protocol: "Protocol",
        meteredAccount: "MeteredAccount",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
