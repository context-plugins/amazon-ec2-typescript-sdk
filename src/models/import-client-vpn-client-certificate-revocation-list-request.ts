import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportClientVpnClientCertificateRevocationListRequest = {
  /** The ID of the Client VPN endpoint to which the client certificate revocation list applies. */
  clientVpnEndpointId: string;
  /**
   * The client certificate revocation list file. For more information, see Generate a Client
   * Certificate Revocation List in the Client VPN Administrator Guide.
   */
  certificateRevocationList: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importClientVpnClientCertificateRevocationListRequestSchema: Schema<ImportClientVpnClientCertificateRevocationListRequest> =
  s.object<ImportClientVpnClientCertificateRevocationListRequest>(
    {
      clientVpnEndpointId: s.string(),
      certificateRevocationList: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        certificateRevocationList: "CertificateRevocationList",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
