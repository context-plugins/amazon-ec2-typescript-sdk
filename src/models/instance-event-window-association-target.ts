import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceEventWindowAssociationTarget = {
  /** The IDs of the instances associated with the event window. */
  instanceIds?: string[];
  /**
   * The instance tags associated with the event window. Any instances associated with the tags will
   * be associated with the event window. Note that while you can't create tag keys beginning with
   * aws:, you can specify existing Amazon Web Services managed tag keys (with the aws: prefix) when
   * specifying them as targets to associate with the event window.
   */
  tags?: Tag[];
  /** The IDs of the Dedicated Hosts associated with the event window. */
  dedicatedHostIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowAssociationTargetSchema: Schema<InstanceEventWindowAssociationTarget> =
  s.object<InstanceEventWindowAssociationTarget>(
    {
      instanceIds: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      dedicatedHostIds: s.optional(s.array(s.string())),
      _keysMap: {
        instanceIds: "InstanceIds",
        tags: "Tags",
        dedicatedHostIds: "DedicatedHostIds",
      },
    },
    { additionalProperties: s.json() },
  );
