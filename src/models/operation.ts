import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to perform when evaluating this condition. */
export const Operation = {
  Equals: "equals",
  NotEquals: "not-equals",
  SubnetOf: "subnet-of",
} as const;
export type Operation = (typeof Operation)[keyof typeof Operation] | (string & {});

export const operationSchema: EnumSchema<Operation> = s.enumOf<Operation>(Operation);
