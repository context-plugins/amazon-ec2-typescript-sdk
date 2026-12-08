import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Spot Instance request type. Default: one-time */
export const TypeOnetime = {
  OneTime: "one-time",
  Persistent: "persistent",
} as const;
export type TypeOnetime = (typeof TypeOnetime)[keyof typeof TypeOnetime] | (string & {});

export const typeOnetimeSchema: EnumSchema<TypeOnetime> = s.enumOf<TypeOnetime>(TypeOnetime);
