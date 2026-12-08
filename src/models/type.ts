import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The authentication type used. */
export const Type = {
  CertificateAuthentication: "certificate-authentication",
  DirectoryServiceAuthentication: "directory-service-authentication",
  FederatedAuthentication: "federated-authentication",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
