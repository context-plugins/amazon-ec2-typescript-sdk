import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type InstanceState = {
  /**
   * The state of the instance as a 16-bit unsigned integer. The high byte is all of the bits
   * between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical
   * values are used for internal purposes and should be ignored. The low byte is all of the bits
   * between 2^0 and (2^8)-1, which equals decimal values between 0 and 255. The valid values for
   * instance-state-code will all be in the range of the low byte and they are: 0 : pending 16 :
   * running 32 : shutting-down 48 : terminated 64 : stopping 80 : stopped You can ignore the high
   * byte value by zeroing out all of the bits abo
   */
  code?: number;
  /** The current state of the instance. */
  name?: Name;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStateSchema: Schema<InstanceState> = s.object<InstanceState>(
  {
    code: s.optional(s.int()),
    name: s.optional(s.lazy(() => nameSchema)),
    _keysMap: {
      code: "Code",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
