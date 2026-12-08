import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { elasticGpuHealthSchema, type ElasticGpuHealth } from "./elastic-gpu-health.js";
import { elasticGpuStateSchema, type ElasticGpuState } from "./elastic-gpu-state.js";
import { tagSchema, type Tag } from "./tag.js";

export type ElasticGpus = {
  /** The ID of the Elastic Graphics accelerator. */
  elasticGpuId?: string;
  /** The Availability Zone in the which the Elastic Graphics accelerator resides. */
  availabilityZone?: string;
  /** The type of Elastic Graphics accelerator. */
  elasticGpuType?: string;
  elasticGpuHealth?: ElasticGpuHealth;
  /** The state of the Elastic Graphics accelerator. */
  elasticGpuState?: ElasticGpuState;
  /** The ID of the instance to which the Elastic Graphics accelerator is attached. */
  instanceId?: string;
  /** The tags assigned to the Elastic Graphics accelerator. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticGpusSchema: Schema<ElasticGpus> = s.object<ElasticGpus>(
  {
    elasticGpuId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    elasticGpuType: s.optional(s.string()),
    elasticGpuHealth: s.optional(s.lazy(() => elasticGpuHealthSchema)),
    elasticGpuState: s.optional(s.lazy(() => elasticGpuStateSchema)),
    instanceId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      elasticGpuId: "ElasticGpuId",
      availabilityZone: "AvailabilityZone",
      elasticGpuType: "ElasticGpuType",
      elasticGpuHealth: "ElasticGpuHealth",
      elasticGpuState: "ElasticGpuState",
      instanceId: "InstanceId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
