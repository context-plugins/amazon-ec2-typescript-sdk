import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateAuthenticationRequestSchema,
  type CertificateAuthenticationRequest,
} from "./certificate-authentication-request.js";
import {
  directoryServiceAuthenticationRequestSchema,
  type DirectoryServiceAuthenticationRequest,
} from "./directory-service-authentication-request.js";
import {
  federatedAuthenticationRequestSchema,
  type FederatedAuthenticationRequest,
} from "./federated-authentication-request.js";
import {
  typeClientVpnAuthenticationRequestSchema,
  type TypeClientVpnAuthenticationRequest,
} from "./type-client-vpn-authentication-request.js";

export type ClientVpnAuthenticationRequest = {
  /** The type of client authentication to be used. */
  type?: TypeClientVpnAuthenticationRequest;
  activeDirectory?: DirectoryServiceAuthenticationRequest;
  mutualAuthentication?: CertificateAuthenticationRequest;
  federatedAuthentication?: FederatedAuthenticationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnAuthenticationRequestSchema: Schema<ClientVpnAuthenticationRequest> =
  s.object<ClientVpnAuthenticationRequest>(
    {
      type: s.optional(s.lazy(() => typeClientVpnAuthenticationRequestSchema)),
      activeDirectory: s.optional(s.lazy(() => directoryServiceAuthenticationRequestSchema)),
      mutualAuthentication: s.optional(s.lazy(() => certificateAuthenticationRequestSchema)),
      federatedAuthentication: s.optional(s.lazy(() => federatedAuthenticationRequestSchema)),
      _keysMap: {
        type: "Type",
        activeDirectory: "ActiveDirectory",
        mutualAuthentication: "MutualAuthentication",
        federatedAuthentication: "FederatedAuthentication",
      },
    },
    { additionalProperties: s.json() },
  );
