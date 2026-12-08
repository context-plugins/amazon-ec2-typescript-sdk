import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConsoleOutputResult = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The time at which the output was last updated. */
  timestamp?: Date;
  /**
   * The console output, base64-encoded. If you are using a command line tool, the tool decodes the
   * output for you.
   */
  output?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConsoleOutputResultSchema: Schema<GetConsoleOutputResult> = s.object<GetConsoleOutputResult>(
  {
    instanceId: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    output: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      timestamp: "Timestamp",
      output: "Output",
    },
  },
  { additionalProperties: s.json() },
);
