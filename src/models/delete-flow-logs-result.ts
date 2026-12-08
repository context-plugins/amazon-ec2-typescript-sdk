import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type DeleteFlowLogsResult = {
  /** Information about the flow logs that could not be deleted successfully. */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowLogsResultSchema: Schema<DeleteFlowLogsResult> = s.object<DeleteFlowLogsResult>(
  {
    unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
    _keysMap: {
      unsuccessful: "Unsuccessful",
    },
  },
  { additionalProperties: s.json() },
);
