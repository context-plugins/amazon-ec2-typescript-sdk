import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages access to the serial console. Possible values include: account - Access
 * is managed by the account. declarative-policy - Access is managed by a declarative policy and
 * can't be modified by the account.
 */
export const ManagedByGetSerialConsoleAccessStatusResult = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedByGetSerialConsoleAccessStatusResult =
  | (typeof ManagedByGetSerialConsoleAccessStatusResult)[keyof typeof ManagedByGetSerialConsoleAccessStatusResult]
  | (string & {});

export const managedByGetSerialConsoleAccessStatusResultSchema: EnumSchema<ManagedByGetSerialConsoleAccessStatusResult> =
  s.enumOf<ManagedByGetSerialConsoleAccessStatusResult>(ManagedByGetSerialConsoleAccessStatusResult);
