import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationStatusSchema, type AssociationStatus } from "./association-status.js";

export type AssociateClientVpnTargetNetworkResult = {
  /** The unique ID of the target network association. */
  associationId?: string;
  status?: AssociationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateClientVpnTargetNetworkResultSchema: Schema<AssociateClientVpnTargetNetworkResult> =
  s.object<AssociateClientVpnTargetNetworkResult>(
    {
      associationId: s.optional(s.string()),
      status: s.optional(s.lazy(() => associationStatusSchema)),
      _keysMap: {
        associationId: "AssociationId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
