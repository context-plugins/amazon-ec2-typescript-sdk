import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayBlockModeSchema,
  type InternetGatewayBlockMode,
} from "./internet-gateway-block-mode.js";

export type ModifyVpcBlockPublicAccessOptionsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The mode of VPC BPA. off: VPC BPA is not enabled and traffic is allowed to and from internet
   * gateways and egress-only internet gateways in this Region. block-bidirectional: Block all
   * traffic to and from internet gateways and egress-only internet gateways in this Region (except
   * for excluded VPCs and subnets). block-ingress: Block all internet traffic to the VPCs in this
   * Region (except for VPCs or subnets which are excluded). Only traffic to and from NAT gateways
   * and egress-only internet gateways is allowed because these gateways only allow outbound
   * connections to be established.
   */
  internetGatewayBlockMode: InternetGatewayBlockMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcBlockPublicAccessOptionsRequestSchema: Schema<ModifyVpcBlockPublicAccessOptionsRequest> =
  s.object<ModifyVpcBlockPublicAccessOptionsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      internetGatewayBlockMode: internetGatewayBlockModeSchema,
      _keysMap: {
        dryRun: "DryRun",
        internetGatewayBlockMode: "InternetGatewayBlockMode",
      },
    },
    { additionalProperties: s.json() },
  );
