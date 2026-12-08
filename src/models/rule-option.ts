import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleOption = {
  /** The Suricata keyword. */
  keyword?: string;
  /** The settings for the keyword. */
  settings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleOptionSchema: Schema<RuleOption> = s.object<RuleOption>(
  {
    keyword: s.optional(s.string()),
    settings: s.optional(s.array(s.string())),
    _keysMap: {
      keyword: "Keyword",
      settings: "Settings",
    },
  },
  { additionalProperties: s.json() },
);
