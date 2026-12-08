import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packetHeaderStatementRequestSchema,
  type PacketHeaderStatementRequest,
} from "./packet-header-statement-request.js";
import {
  resourceStatementRequestSchema,
  type ResourceStatementRequest,
} from "./resource-statement-request.js";

export type PathStatementRequest = {
  packetHeaderStatement?: PacketHeaderStatementRequest;
  resourceStatement?: ResourceStatementRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathStatementRequestSchema: Schema<PathStatementRequest> = s.object<PathStatementRequest>(
  {
    packetHeaderStatement: s.optional(s.lazy(() => packetHeaderStatementRequestSchema)),
    resourceStatement: s.optional(s.lazy(() => resourceStatementRequestSchema)),
    _keysMap: {
      packetHeaderStatement: "PacketHeaderStatement",
      resourceStatement: "ResourceStatement",
    },
  },
  { additionalProperties: s.json() },
);
