import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type AllowedPrincipal = {
  /** The type of principal. */
  principalType?: PrincipalType;
  /** The Amazon Resource Name (ARN) of the principal. */
  principal?: string;
  /** The ID of the service permission. */
  servicePermissionId?: string;
  /** The tags. */
  tags?: Tag[];
  /** The ID of the service. */
  serviceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedPrincipalSchema: Schema<AllowedPrincipal> = s.object<AllowedPrincipal>(
  {
    principalType: s.optional(s.lazy(() => principalTypeSchema)),
    principal: s.optional(s.string()),
    servicePermissionId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    serviceId: s.optional(s.string()),
    _keysMap: {
      principalType: "PrincipalType",
      principal: "Principal",
      servicePermissionId: "ServicePermissionId",
      tags: "Tags",
      serviceId: "ServiceId",
    },
  },
  { additionalProperties: s.json() },
);
