import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprovisionIpamByoasnRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IPAM ID. */
  ipamId: string;
  /** An ASN. */
  asn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprovisionIpamByoasnRequestSchema: Schema<DeprovisionIpamByoasnRequest> =
  s.object<DeprovisionIpamByoasnRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      asn: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamId: "IpamId",
        asn: "Asn",
      },
    },
    { additionalProperties: s.json() },
  );
