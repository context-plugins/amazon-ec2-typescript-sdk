import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateAuthenticationSchema,
  type CertificateAuthentication,
} from "./certificate-authentication.js";
import {
  directoryServiceAuthenticationSchema,
  type DirectoryServiceAuthentication,
} from "./directory-service-authentication.js";
import { federatedAuthenticationSchema, type FederatedAuthentication } from "./federated-authentication.js";
import { typeSchema, type Type } from "./type.js";

export type ClientVpnAuthentication = {
  /** The authentication type used. */
  type?: Type;
  activeDirectory?: DirectoryServiceAuthentication;
  mutualAuthentication?: CertificateAuthentication;
  federatedAuthentication?: FederatedAuthentication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnAuthenticationSchema: Schema<ClientVpnAuthentication> =
  s.object<ClientVpnAuthentication>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
      activeDirectory: s.optional(s.lazy(() => directoryServiceAuthenticationSchema)),
      mutualAuthentication: s.optional(s.lazy(() => certificateAuthenticationSchema)),
      federatedAuthentication: s.optional(s.lazy(() => federatedAuthenticationSchema)),
      _keysMap: {
        type: "Type",
        activeDirectory: "ActiveDirectory",
        mutualAuthentication: "MutualAuthentication",
        federatedAuthentication: "FederatedAuthentication",
      },
    },
    { additionalProperties: s.json() },
  );
