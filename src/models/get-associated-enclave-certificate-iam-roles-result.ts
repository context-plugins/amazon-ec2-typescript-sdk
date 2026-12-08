import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associatedRoleSchema, type AssociatedRole } from "./associated-role.js";

export type GetAssociatedEnclaveCertificateIamRolesResult = {
  /** Information about the associated IAM roles. */
  associatedRoles?: AssociatedRole[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssociatedEnclaveCertificateIamRolesResultSchema: Schema<GetAssociatedEnclaveCertificateIamRolesResult> =
  s.object<GetAssociatedEnclaveCertificateIamRolesResult>(
    {
      associatedRoles: s.optional(s.array(s.lazy(() => associatedRoleSchema))),
      _keysMap: {
        associatedRoles: "AssociatedRoles",
      },
    },
    { additionalProperties: s.json() },
  );
