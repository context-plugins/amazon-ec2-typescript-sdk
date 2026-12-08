import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFlowLogsIntegrationTemplateResult = {
  /** The generated CloudFormation template. */
  result?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFlowLogsIntegrationTemplateResultSchema: Schema<GetFlowLogsIntegrationTemplateResult> =
  s.object<GetFlowLogsIntegrationTemplateResult>(
    {
      result: s.optional(s.string()),
      _keysMap: {
        result: "Result",
      },
    },
    { additionalProperties: s.json() },
  );
