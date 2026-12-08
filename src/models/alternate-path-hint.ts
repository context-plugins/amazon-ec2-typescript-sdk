import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlternatePathHint = {
  /** The ID of the component. */
  componentId?: string;
  /** The Amazon Resource Name (ARN) of the component. */
  componentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alternatePathHintSchema: Schema<AlternatePathHint> = s.object<AlternatePathHint>(
  {
    componentId: s.optional(s.string()),
    componentArn: s.optional(s.string()),
    _keysMap: {
      componentId: "ComponentId",
      componentArn: "ComponentArn",
    },
  },
  { additionalProperties: s.json() },
);
