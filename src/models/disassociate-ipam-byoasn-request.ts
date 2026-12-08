import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateIpamByoasnRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A public 2-byte or 4-byte ASN. */
  asn: string;
  /** A BYOIP CIDR. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateIpamByoasnRequestSchema: Schema<DisassociateIpamByoasnRequest> =
  s.object<DisassociateIpamByoasnRequest>(
    {
      dryRun: s.optional(s.boolean()),
      asn: s.string(),
      cidr: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        asn: "Asn",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
