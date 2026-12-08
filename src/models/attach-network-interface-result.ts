import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachNetworkInterfaceResult = {
  /** The ID of the network interface attachment. */
  attachmentId?: string;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachNetworkInterfaceResultSchema: Schema<AttachNetworkInterfaceResult> =
  s.object<AttachNetworkInterfaceResult>(
    {
      attachmentId: s.optional(s.string()),
      networkCardIndex: s.optional(s.int()),
      _keysMap: {
        attachmentId: "AttachmentId",
        networkCardIndex: "NetworkCardIndex",
      },
    },
    { additionalProperties: s.json() },
  );
