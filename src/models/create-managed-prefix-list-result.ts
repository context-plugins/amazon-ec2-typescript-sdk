import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedPrefixListSchema, type ManagedPrefixList } from "./managed-prefix-list.js";

export type CreateManagedPrefixListResult = {
  prefixList?: ManagedPrefixList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedPrefixListResultSchema: Schema<CreateManagedPrefixListResult> =
  s.object<CreateManagedPrefixListResult>(
    {
      prefixList: s.optional(s.lazy(() => managedPrefixListSchema)),
      _keysMap: {
        prefixList: "PrefixList",
      },
    },
    { additionalProperties: s.json() },
  );
