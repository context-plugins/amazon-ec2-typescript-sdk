import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TotalLocalStorageGb = {
  /**
   * The minimum amount of total local storage, in GB. If this parameter is not specified, there is
   * no minimum limit.
   */
  min?: number;
  /**
   * The maximum amount of total local storage, in GB. If this parameter is not specified, there is
   * no maximum limit.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalLocalStorageGbSchema: Schema<TotalLocalStorageGb> = s.object<TotalLocalStorageGb>(
  {
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    _keysMap: {
      min: "Min",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
