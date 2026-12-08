import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idFormatSchema, type IdFormat } from "./id-format.js";

export type PrincipalIdFormat = {
  /** PrincipalIdFormatARN description */
  arn?: string;
  /** PrincipalIdFormatStatuses description */
  statuses?: IdFormat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const principalIdFormatSchema: Schema<PrincipalIdFormat> = s.object<PrincipalIdFormat>(
  {
    arn: s.optional(s.string()),
    statuses: s.optional(s.array(s.lazy(() => idFormatSchema))),
    _keysMap: {
      arn: "Arn",
      statuses: "Statuses",
    },
  },
  { additionalProperties: s.json() },
);
