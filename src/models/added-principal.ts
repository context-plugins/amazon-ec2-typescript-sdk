import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";

export type AddedPrincipal = {
  /** The type of principal. */
  principalType?: PrincipalType;
  /** The Amazon Resource Name (ARN) of the principal. */
  principal?: string;
  /** The ID of the service permission. */
  servicePermissionId?: string;
  /** The ID of the service. */
  serviceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addedPrincipalSchema: Schema<AddedPrincipal> = s.object<AddedPrincipal>(
  {
    principalType: s.optional(s.lazy(() => principalTypeSchema)),
    principal: s.optional(s.string()),
    servicePermissionId: s.optional(s.string()),
    serviceId: s.optional(s.string()),
    _keysMap: {
      principalType: "PrincipalType",
      principal: "Principal",
      servicePermissionId: "ServicePermissionId",
      serviceId: "ServiceId",
    },
  },
  { additionalProperties: s.json() },
);
