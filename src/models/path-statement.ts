import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packetHeaderStatementSchema, type PacketHeaderStatement } from "./packet-header-statement.js";
import { resourceStatementSchema, type ResourceStatement } from "./resource-statement.js";

export type PathStatement = {
  packetHeaderStatement?: PacketHeaderStatement;
  resourceStatement?: ResourceStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathStatementSchema: Schema<PathStatement> = s.object<PathStatement>(
  {
    packetHeaderStatement: s.optional(s.lazy(() => packetHeaderStatementSchema)),
    resourceStatement: s.optional(s.lazy(() => resourceStatementSchema)),
    _keysMap: {
      packetHeaderStatement: "PacketHeaderStatement",
      resourceStatement: "ResourceStatement",
    },
  },
  { additionalProperties: s.json() },
);
