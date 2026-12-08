import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticGpuAssociation = {
  /** The ID of the Elastic Graphics accelerator. */
  elasticGpuId?: string;
  /** The ID of the association. */
  elasticGpuAssociationId?: string;
  /** The state of the association between the instance and the Elastic Graphics accelerator. */
  elasticGpuAssociationState?: string;
  /** The time the Elastic Graphics accelerator was associated with the instance. */
  elasticGpuAssociationTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticGpuAssociationSchema: Schema<ElasticGpuAssociation> = s.object<ElasticGpuAssociation>(
  {
    elasticGpuId: s.optional(s.string()),
    elasticGpuAssociationId: s.optional(s.string()),
    elasticGpuAssociationState: s.optional(s.string()),
    elasticGpuAssociationTime: s.optional(s.string()),
    _keysMap: {
      elasticGpuId: "ElasticGpuId",
      elasticGpuAssociationId: "ElasticGpuAssociationId",
      elasticGpuAssociationState: "ElasticGpuAssociationState",
      elasticGpuAssociationTime: "ElasticGpuAssociationTime",
    },
  },
  { additionalProperties: s.json() },
);
