import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEventWindowDisassociationRequestSchema,
  type InstanceEventWindowDisassociationRequest,
} from "./instance-event-window-disassociation-request.js";

export type ActionDisassociateInstanceEventWindowRequest = {
  /** @default "DisassociateInstanceEventWindow" */
  action?: "DisassociateInstanceEventWindow";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDisassociateInstanceEventWindowRequestSchema: Schema<ActionDisassociateInstanceEventWindowRequest> =
  s.object<ActionDisassociateInstanceEventWindowRequest>(
    {
      action: s.defaulted(s.literal("DisassociateInstanceEventWindow"), "DisassociateInstanceEventWindow"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceEventWindowId: s.string(),
      associationTarget: instanceEventWindowDisassociationRequestSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceEventWindowId: "InstanceEventWindowId",
        associationTarget: "AssociationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
