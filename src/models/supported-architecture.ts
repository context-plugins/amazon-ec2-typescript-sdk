import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedArchitecture = {
  I386: "i386",
  X8664: "x86_64",
  Arm64: "arm64",
  X8664Mac: "x86_64_mac",
  Arm64Mac: "arm64_mac",
} as const;
export type SupportedArchitecture =
  | (typeof SupportedArchitecture)[keyof typeof SupportedArchitecture]
  | (string & {});

export const supportedArchitectureSchema: EnumSchema<SupportedArchitecture> =
  s.enumOf<SupportedArchitecture>(SupportedArchitecture);
