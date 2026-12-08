import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionsAllowedSchema, type ExclusionsAllowed } from "./exclusions-allowed.js";
import {
  internetGatewayBlockModeVpcBlockPublicAccessOptionsSchema,
  type InternetGatewayBlockModeVpcBlockPublicAccessOptions,
} from "./internet-gateway-block-mode-vpc-block-public-access-options.js";
import {
  managedByVpcBlockPublicAccessOptionsSchema,
  type ManagedByVpcBlockPublicAccessOptions,
} from "./managed-by-vpc-block-public-access-options.js";
import {
  stateVpcBlockPublicAccessOptionsSchema,
  type StateVpcBlockPublicAccessOptions,
} from "./state-vpc-block-public-access-options.js";

export type VpcBlockPublicAccessOptions = {
  /** An Amazon Web Services account ID. */
  awsAccountId?: string;
  /** An Amazon Web Services Region. */
  awsRegion?: string;
  /** The current state of VPC BPA. */
  state?: StateVpcBlockPublicAccessOptions;
  /**
   * The current mode of VPC BPA. off: VPC BPA is not enabled and traffic is allowed to and from
   * internet gateways and egress-only internet gateways in this Region. block-bidirectional: Block
   * all traffic to and from internet gateways and egress-only internet gateways in this Region
   * (except for excluded VPCs and subnets). block-ingress: Block all internet traffic to the VPCs
   * in this Region (except for VPCs or subnets which are excluded). Only traffic to and from NAT
   * gateways and egress-only internet gateways is allowed because these gateways only allow
   * outbound connections to be established.
   */
  internetGatewayBlockMode?: InternetGatewayBlockModeVpcBlockPublicAccessOptions;
  /** The reason for the current state. */
  reason?: string;
  /** The last time the VPC BPA mode was updated. */
  lastUpdateTimestamp?: Date;
  /**
   * The entity that manages the state of VPC BPA. Possible values include: account - The state is
   * managed by the account. declarative-policy - The state is managed by a declarative policy and
   * can't be modified by the account.
   */
  managedBy?: ManagedByVpcBlockPublicAccessOptions;
  /**
   * Determines if exclusions are allowed. If you have enabled VPC BPA at the Organization level,
   * exclusions may be not-allowed. Otherwise, they are allowed.
   */
  exclusionsAllowed?: ExclusionsAllowed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcBlockPublicAccessOptionsSchema: Schema<VpcBlockPublicAccessOptions> =
  s.object<VpcBlockPublicAccessOptions>(
    {
      awsAccountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVpcBlockPublicAccessOptionsSchema)),
      internetGatewayBlockMode: s.optional(
        s.lazy(() => internetGatewayBlockModeVpcBlockPublicAccessOptionsSchema),
      ),
      reason: s.optional(s.string()),
      lastUpdateTimestamp: s.optional(s.dateTime()),
      managedBy: s.optional(s.lazy(() => managedByVpcBlockPublicAccessOptionsSchema)),
      exclusionsAllowed: s.optional(s.lazy(() => exclusionsAllowedSchema)),
      _keysMap: {
        awsAccountId: "AwsAccountId",
        awsRegion: "AwsRegion",
        state: "State",
        internetGatewayBlockMode: "InternetGatewayBlockMode",
        reason: "Reason",
        lastUpdateTimestamp: "LastUpdateTimestamp",
        managedBy: "ManagedBy",
        exclusionsAllowed: "ExclusionsAllowed",
      },
    },
    { additionalProperties: s.json() },
  );
