import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importInstanceTaskDetailsSchema,
  type ImportInstanceTaskDetails,
} from "./import-instance-task-details.js";
import { importVolumeTaskDetailsSchema, type ImportVolumeTaskDetails } from "./import-volume-task-details.js";
import { stateConversionTaskSchema, type StateConversionTask } from "./state-conversion-task.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConversionTaskAmazonElasticComputeCloudOperationsApi = {
  /** The ID of the conversion task. */
  conversionTaskId?: string;
  /**
   * The time when the task expires. If the upload isn't complete before the expiration time, we
   * automatically cancel the task.
   */
  expirationTime?: string;
  importInstance?: ImportInstanceTaskDetails;
  importVolume?: ImportVolumeTaskDetails;
  /** The state of the conversion task. */
  state?: StateConversionTask;
  /** The status message related to the conversion task. */
  statusMessage?: string;
  /** Any tags assigned to the task. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversionTaskAmazonElasticComputeCloudOperationsApiSchema: Schema<ConversionTaskAmazonElasticComputeCloudOperationsApi> =
  s.object<ConversionTaskAmazonElasticComputeCloudOperationsApi>(
    {
      conversionTaskId: s.optional(s.string()),
      expirationTime: s.optional(s.string()),
      importInstance: s.optional(s.lazy(() => importInstanceTaskDetailsSchema)),
      importVolume: s.optional(s.lazy(() => importVolumeTaskDetailsSchema)),
      state: s.optional(s.lazy(() => stateConversionTaskSchema)),
      statusMessage: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        conversionTaskId: "ConversionTaskId",
        expirationTime: "ExpirationTime",
        importInstance: "ImportInstance",
        importVolume: "ImportVolume",
        state: "State",
        statusMessage: "StatusMessage",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
