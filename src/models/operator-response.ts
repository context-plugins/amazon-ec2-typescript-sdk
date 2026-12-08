import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OperatorResponse = {
  /** If true, the resource is managed by a service provider. */
  managed?: boolean;
  /**
   * If managed is true, then the principal is returned. The principal is the service provider that
   * manages the resource.
   */
  principal?: string;
  /**
   * If true, the resource is hidden by default based on the managed resource visibility settings
   * for the account.
   */
  hiddenByDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operatorResponseSchema: Schema<OperatorResponse> = s.object<OperatorResponse>(
  {
    managed: s.optional(s.boolean()),
    principal: s.optional(s.string()),
    hiddenByDefault: s.optional(s.boolean()),
    _keysMap: {
      managed: "Managed",
      principal: "Principal",
      hiddenByDefault: "HiddenByDefault",
    },
  },
  { additionalProperties: s.json() },
);
