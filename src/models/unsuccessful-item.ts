import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemErrorSchema, type UnsuccessfulItemError } from "./unsuccessful-item-error.js";

export type UnsuccessfulItem = {
  error?: UnsuccessfulItemError;
  /** The ID of the resource. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsuccessfulItemSchema: Schema<UnsuccessfulItem> = s.object<UnsuccessfulItem>(
  {
    error: s.optional(s.lazy(() => unsuccessfulItemErrorSchema)),
    resourceId: s.optional(s.string()),
    _keysMap: {
      error: "Error",
      resourceId: "ResourceId",
    },
  },
  { additionalProperties: s.json() },
);
