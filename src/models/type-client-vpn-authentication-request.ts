import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of client authentication to be used. */
export const TypeClientVpnAuthenticationRequest = {
  CertificateAuthentication: "certificate-authentication",
  DirectoryServiceAuthentication: "directory-service-authentication",
  FederatedAuthentication: "federated-authentication",
} as const;
export type TypeClientVpnAuthenticationRequest =
  | (typeof TypeClientVpnAuthenticationRequest)[keyof typeof TypeClientVpnAuthenticationRequest]
  | (string & {});

export const typeClientVpnAuthenticationRequestSchema: EnumSchema<TypeClientVpnAuthenticationRequest> =
  s.enumOf<TypeClientVpnAuthenticationRequest>(TypeClientVpnAuthenticationRequest);
