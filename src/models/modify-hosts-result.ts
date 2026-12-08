import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type ModifyHostsResult = {
  /** The IDs of the Dedicated Hosts that were successfully modified. */
  successful?: string[];
  /**
   * The IDs of the Dedicated Hosts that could not be modified. Check whether the setting you
   * requested can be used.
   */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyHostsResultSchema: Schema<ModifyHostsResult> = s.object<ModifyHostsResult>(
  {
    successful: s.optional(s.array(s.string())),
    unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
    _keysMap: {
      successful: "Successful",
      unsuccessful: "Unsuccessful",
    },
  },
  { additionalProperties: s.json() },
);
