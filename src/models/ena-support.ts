import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Elastic Network Adapter (ENA) is supported. */
export const EnaSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
  Required: "required",
} as const;
export type EnaSupport = (typeof EnaSupport)[keyof typeof EnaSupport] | (string & {});

export const enaSupportSchema: EnumSchema<EnaSupport> = s.enumOf<EnaSupport>(EnaSupport);
