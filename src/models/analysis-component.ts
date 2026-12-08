import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisComponent = {
  /** The ID of the component. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the component. */
  arn?: string;
  /** The name of the analysis component. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisComponentSchema: Schema<AnalysisComponent> = s.object<AnalysisComponent>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
