import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateIpamByoasnRequest = {
  /** @default "AssociateIpamByoasn" */
  action?: "AssociateIpamByoasn";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A public 2-byte or 4-byte ASN. */
  asn: string;
  /** The BYOIP CIDR you want to associate with an ASN. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateIpamByoasnRequestSchema: Schema<ActionAssociateIpamByoasnRequest> =
  s.object<ActionAssociateIpamByoasnRequest>(
    {
      action: s.defaulted(s.literal("AssociateIpamByoasn"), "AssociateIpamByoasn"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      asn: s.string(),
      cidr: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        asn: "Asn",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
