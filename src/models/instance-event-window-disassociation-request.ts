import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceEventWindowDisassociationRequest = {
  /** The IDs of the instances to disassociate from the event window. */
  instanceIds?: string[];
  /**
   * The instance tags to disassociate from the event window. Any instances associated with the tags
   * will be disassociated from the event window.
   */
  instanceTags?: Tag[];
  /** The IDs of the Dedicated Hosts to disassociate from the event window. */
  dedicatedHostIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowDisassociationRequestSchema: Schema<InstanceEventWindowDisassociationRequest> =
  s.object<InstanceEventWindowDisassociationRequest>(
    {
      instanceIds: s.optional(s.array(s.string())),
      instanceTags: s.optional(s.array(s.lazy(() => tagSchema))),
      dedicatedHostIds: s.optional(s.array(s.string())),
      _keysMap: {
        instanceIds: "InstanceIds",
        instanceTags: "InstanceTags",
        dedicatedHostIds: "DedicatedHostIds",
      },
    },
    { additionalProperties: s.json() },
  );
