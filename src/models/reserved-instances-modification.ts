import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservedInstancesIdSchema, type ReservedInstancesId } from "./reserved-instances-id.js";
import {
  reservedInstancesModificationResultSchema,
  type ReservedInstancesModificationResult,
} from "./reserved-instances-modification-result.js";

export type ReservedInstancesModification = {
  /**
   * A unique, case-sensitive key supplied by the client to ensure that the request is idempotent.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** The time when the modification request was created. */
  createDate?: Date;
  /** The time for the modification to become effective. */
  effectiveDate?: Date;
  /** Contains target configurations along with their corresponding new Reserved Instance IDs. */
  modificationResults?: ReservedInstancesModificationResult[];
  /** The IDs of one or more Reserved Instances. */
  reservedInstancesIds?: ReservedInstancesId[];
  /** A unique ID for the Reserved Instance modification. */
  reservedInstancesModificationId?: string;
  /** The status of the Reserved Instances modification request. */
  status?: string;
  /** The reason for the status. */
  statusMessage?: string;
  /** The time when the modification request was last updated. */
  updateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesModificationSchema: Schema<ReservedInstancesModification> =
  s.object<ReservedInstancesModification>(
    {
      clientToken: s.optional(s.string()),
      createDate: s.optional(s.dateTime()),
      effectiveDate: s.optional(s.dateTime()),
      modificationResults: s.optional(s.array(s.lazy(() => reservedInstancesModificationResultSchema))),
      reservedInstancesIds: s.optional(s.array(s.lazy(() => reservedInstancesIdSchema))),
      reservedInstancesModificationId: s.optional(s.string()),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      updateDate: s.optional(s.dateTime()),
      _keysMap: {
        clientToken: "ClientToken",
        createDate: "CreateDate",
        effectiveDate: "EffectiveDate",
        modificationResults: "ModificationResults",
        reservedInstancesIds: "ReservedInstancesIds",
        reservedInstancesModificationId: "ReservedInstancesModificationId",
        status: "Status",
        statusMessage: "StatusMessage",
        updateDate: "UpdateDate",
      },
    },
    { additionalProperties: s.json() },
  );
