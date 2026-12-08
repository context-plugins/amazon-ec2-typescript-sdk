import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprovisionByoipCidrRequest = {
  /**
   * The address range, in CIDR notation. The prefix must be the same prefix that you specified when
   * you provisioned the address range.
   */
  cidr: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprovisionByoipCidrRequestSchema: Schema<DeprovisionByoipCidrRequest> =
  s.object<DeprovisionByoipCidrRequest>(
    {
      cidr: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        cidr: "Cidr",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
