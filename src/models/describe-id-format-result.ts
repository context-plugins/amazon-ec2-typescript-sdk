import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idFormatSchema, type IdFormat } from "./id-format.js";

export type DescribeIdFormatResult = {
  /** Information about the ID format for the resource. */
  statuses?: IdFormat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdFormatResultSchema: Schema<DescribeIdFormatResult> = s.object<DescribeIdFormatResult>(
  {
    statuses: s.optional(s.array(s.lazy(() => idFormatSchema))),
    _keysMap: {
      statuses: "Statuses",
    },
  },
  { additionalProperties: s.json() },
);
