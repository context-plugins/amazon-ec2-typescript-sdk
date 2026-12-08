import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idFormatSchema, type IdFormat } from "./id-format.js";

export type DescribeIdentityIdFormatResult = {
  /** Information about the ID format for the resources. */
  statuses?: IdFormat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityIdFormatResultSchema: Schema<DescribeIdentityIdFormatResult> =
  s.object<DescribeIdentityIdFormatResult>(
    {
      statuses: s.optional(s.array(s.lazy(() => idFormatSchema))),
      _keysMap: {
        statuses: "Statuses",
      },
    },
    { additionalProperties: s.json() },
  );
