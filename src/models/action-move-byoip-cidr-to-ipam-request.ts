import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionMoveByoipCidrToIpamRequest = {
  /** @default "MoveByoipCidrToIpam" */
  action?: "MoveByoipCidrToIpam";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The BYOIP CIDR. */
  cidr: string;
  /** The IPAM pool ID. */
  ipamPoolId: string;
  /** The Amazon Web Services account ID of the owner of the IPAM pool. */
  ipamPoolOwner: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionMoveByoipCidrToIpamRequestSchema: Schema<ActionMoveByoipCidrToIpamRequest> =
  s.object<ActionMoveByoipCidrToIpamRequest>(
    {
      action: s.defaulted(s.literal("MoveByoipCidrToIpam"), "MoveByoipCidrToIpam"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      cidr: s.string(),
      ipamPoolId: s.string(),
      ipamPoolOwner: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        cidr: "Cidr",
        ipamPoolId: "IpamPoolId",
        ipamPoolOwner: "IpamPoolOwner",
      },
    },
    { additionalProperties: s.json() },
  );
