import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceEventWindowAssociationRequest = {
  /**
   * The IDs of the instances to associate with the event window. If the instance is on a Dedicated
   * Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID
   * parameter.
   */
  instanceIds?: string[];
  /**
   * The instance tags to associate with the event window. Any instances associated with the tags
   * will be associated with the event window. Note that while you can't create tag keys beginning
   * with aws:, you can specify existing Amazon Web Services managed tag keys (with the aws: prefix)
   * when specifying them as targets to associate with the event window.
   */
  instanceTags?: Tag[];
  /** The IDs of the Dedicated Hosts to associate with the event window. */
  dedicatedHostIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceEventWindowAssociationRequestSchema: Schema<InstanceEventWindowAssociationRequest> =
  s.object<InstanceEventWindowAssociationRequest>(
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
