import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayExclusionModeSchema,
  type InternetGatewayExclusionMode,
} from "./internet-gateway-exclusion-mode.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateVpcBlockPublicAccessExclusionRequest = {
  /** @default "CreateVpcBlockPublicAccessExclusion" */
  action?: "CreateVpcBlockPublicAccessExclusion";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A subnet ID. */
  subnetId?: string;
  /** A VPC ID. */
  vpcId?: string;
  /**
   * The exclusion mode for internet gateway traffic. allow-bidirectional: Allow all internet
   * traffic to and from the excluded VPCs and subnets. allow-egress: Allow outbound internet
   * traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs
   * and subnets. Only applies when VPC Block Public Access is set to Bidirectional.
   */
  internetGatewayExclusionMode: InternetGatewayExclusionMode;
  /**
   * tag - The key/value combination of a tag assigned to the resource. Use the tag key in the
   * filter name and the tag value as the filter value. For example, to find all resources that have
   * a tag with the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA
   * for the filter value.
   */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpcBlockPublicAccessExclusionRequestSchema: Schema<ActionCreateVpcBlockPublicAccessExclusionRequest> =
  s.object<ActionCreateVpcBlockPublicAccessExclusionRequest>(
    {
      action: s.defaulted(
        s.literal("CreateVpcBlockPublicAccessExclusion"),
        "CreateVpcBlockPublicAccessExclusion",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      subnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      internetGatewayExclusionMode: internetGatewayExclusionModeSchema,
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        subnetId: "SubnetId",
        vpcId: "VpcId",
        internetGatewayExclusionMode: "InternetGatewayExclusionMode",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
