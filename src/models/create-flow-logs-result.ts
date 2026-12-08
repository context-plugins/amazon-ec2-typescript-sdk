import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type CreateFlowLogsResult = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The IDs of the flow logs. */
  flowLogIds?: string[];
  /** Information about the flow logs that could not be created successfully. */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlowLogsResultSchema: Schema<CreateFlowLogsResult> = s.object<CreateFlowLogsResult>(
  {
    clientToken: s.optional(s.string()),
    flowLogIds: s.optional(s.array(s.string())),
    unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
    _keysMap: {
      clientToken: "ClientToken",
      flowLogIds: "FlowLogIds",
      unsuccessful: "Unsuccessful",
    },
  },
  { additionalProperties: s.json() },
);
