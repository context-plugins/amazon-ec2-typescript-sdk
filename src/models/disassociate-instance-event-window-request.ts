import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEventWindowDisassociationRequestSchema,
  type InstanceEventWindowDisassociationRequest,
} from "./instance-event-window-disassociation-request.js";

export type DisassociateInstanceEventWindowRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the event window. */
  instanceEventWindowId: string;
  associationTarget: InstanceEventWindowDisassociationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateInstanceEventWindowRequestSchema: Schema<DisassociateInstanceEventWindowRequest> =
  s.object<DisassociateInstanceEventWindowRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceEventWindowId: s.string(),
      associationTarget: instanceEventWindowDisassociationRequestSchema,
      _keysMap: {
        dryRun: "DryRun",
        instanceEventWindowId: "InstanceEventWindowId",
        associationTarget: "AssociationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
