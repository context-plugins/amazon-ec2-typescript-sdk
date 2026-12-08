import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionSchema, type Region } from "./region.js";

export type DescribeRegionsResult = {
  /** Information about the Regions. */
  regions?: Region[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegionsResultSchema: Schema<DescribeRegionsResult> = s.object<DescribeRegionsResult>(
  {
    regions: s.optional(s.array(s.lazy(() => regionSchema))),
    _keysMap: {
      regions: "Regions",
    },
  },
  { additionalProperties: s.json() },
);
