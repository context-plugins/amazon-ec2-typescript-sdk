import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticInferenceAcceleratorAssociation = {
  /** The Amazon Resource Name (ARN) of the elastic inference accelerator. */
  elasticInferenceAcceleratorArn?: string;
  /** The ID of the association. */
  elasticInferenceAcceleratorAssociationId?: string;
  /** The state of the elastic inference accelerator. */
  elasticInferenceAcceleratorAssociationState?: string;
  /** The time at which the elastic inference accelerator is associated with an instance. */
  elasticInferenceAcceleratorAssociationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticInferenceAcceleratorAssociationSchema: Schema<ElasticInferenceAcceleratorAssociation> =
  s.object<ElasticInferenceAcceleratorAssociation>(
    {
      elasticInferenceAcceleratorArn: s.optional(s.string()),
      elasticInferenceAcceleratorAssociationId: s.optional(s.string()),
      elasticInferenceAcceleratorAssociationState: s.optional(s.string()),
      elasticInferenceAcceleratorAssociationTime: s.optional(s.dateTime()),
      _keysMap: {
        elasticInferenceAcceleratorArn: "ElasticInferenceAcceleratorArn",
        elasticInferenceAcceleratorAssociationId: "ElasticInferenceAcceleratorAssociationId",
        elasticInferenceAcceleratorAssociationState: "ElasticInferenceAcceleratorAssociationState",
        elasticInferenceAcceleratorAssociationTime: "ElasticInferenceAcceleratorAssociationTime",
      },
    },
    { additionalProperties: s.json() },
  );
