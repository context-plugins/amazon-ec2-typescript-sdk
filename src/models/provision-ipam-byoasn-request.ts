import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asnAuthorizationContextSchema, type AsnAuthorizationContext } from "./asn-authorization-context.js";

export type ProvisionIpamByoasnRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** An IPAM ID. */
  ipamId: string;
  /** A public 2-byte or 4-byte ASN. */
  asn: string;
  asnAuthorizationContext: AsnAuthorizationContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionIpamByoasnRequestSchema: Schema<ProvisionIpamByoasnRequest> =
  s.object<ProvisionIpamByoasnRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      asn: s.string(),
      asnAuthorizationContext: asnAuthorizationContextSchema,
      _keysMap: {
        dryRun: "DryRun",
        ipamId: "IpamId",
        asn: "Asn",
        asnAuthorizationContext: "AsnAuthorizationContext",
      },
    },
    { additionalProperties: s.json() },
  );
