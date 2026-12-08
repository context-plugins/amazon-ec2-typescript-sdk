import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkServiceSchema, type NetworkService } from "./network-service.js";
import { tagSchema, type Tag } from "./tag.js";
import { trafficMirrorFilterRuleSchema, type TrafficMirrorFilterRule } from "./traffic-mirror-filter-rule.js";

export type TrafficMirrorFilter = {
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId?: string;
  /** Information about the ingress rules that are associated with the Traffic Mirror filter. */
  ingressFilterRules?: TrafficMirrorFilterRule[];
  /** Information about the egress rules that are associated with the Traffic Mirror filter. */
  egressFilterRules?: TrafficMirrorFilterRule[];
  /** The network service traffic that is associated with the Traffic Mirror filter. */
  networkServices?: NetworkService[];
  /** The description of the Traffic Mirror filter. */
  description?: string;
  /** The tags assigned to the Traffic Mirror filter. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficMirrorFilterSchema: Schema<TrafficMirrorFilter> = s.object<TrafficMirrorFilter>(
  {
    trafficMirrorFilterId: s.optional(s.string()),
    ingressFilterRules: s.optional(s.array(s.lazy(() => trafficMirrorFilterRuleSchema))),
    egressFilterRules: s.optional(s.array(s.lazy(() => trafficMirrorFilterRuleSchema))),
    networkServices: s.optional(s.array(s.lazy(() => networkServiceSchema))),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      trafficMirrorFilterId: "TrafficMirrorFilterId",
      ingressFilterRules: "IngressFilterRules",
      egressFilterRules: "EgressFilterRules",
      networkServices: "NetworkServices",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
