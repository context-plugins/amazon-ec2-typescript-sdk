import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayExclusionModeSchema,
  type InternetGatewayExclusionMode,
} from "./internet-gateway-exclusion-mode.js";

export type ModifyVpcBlockPublicAccessExclusionRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of an exclusion. */
  exclusionId: string;
  /**
   * The exclusion mode for internet gateway traffic. allow-bidirectional: Allow all internet
   * traffic to and from the excluded VPCs and subnets. allow-egress: Allow outbound internet
   * traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs
   * and subnets. Only applies when VPC Block Public Access is set to Bidirectional.
   */
  internetGatewayExclusionMode: InternetGatewayExclusionMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcBlockPublicAccessExclusionRequestSchema: Schema<ModifyVpcBlockPublicAccessExclusionRequest> =
  s.object<ModifyVpcBlockPublicAccessExclusionRequest>(
    {
      dryRun: s.optional(s.boolean()),
      exclusionId: s.string(),
      internetGatewayExclusionMode: internetGatewayExclusionModeSchema,
      _keysMap: {
        dryRun: "DryRun",
        exclusionId: "ExclusionId",
        internetGatewayExclusionMode: "InternetGatewayExclusionMode",
      },
    },
    { additionalProperties: s.json() },
  );
