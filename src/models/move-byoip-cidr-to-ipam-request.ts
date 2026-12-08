import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MoveByoipCidrToIpamRequest = {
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

export const moveByoipCidrToIpamRequestSchema: Schema<MoveByoipCidrToIpamRequest> =
  s.object<MoveByoipCidrToIpamRequest>(
    {
      dryRun: s.optional(s.boolean()),
      cidr: s.string(),
      ipamPoolId: s.string(),
      ipamPoolOwner: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        cidr: "Cidr",
        ipamPoolId: "IpamPoolId",
        ipamPoolOwner: "IpamPoolOwner",
      },
    },
    { additionalProperties: s.json() },
  );
