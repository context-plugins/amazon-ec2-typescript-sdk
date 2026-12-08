import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attachment state. Note that the initiating state has been deprecated. */
export const StateTransitGatewayAttachment = {
  Initiating: "initiating",
  InitiatingRequest: "initiatingRequest",
  PendingAcceptance: "pendingAcceptance",
  RollingBack: "rollingBack",
  Pending: "pending",
  Available: "available",
  Modifying: "modifying",
  Deleting: "deleting",
  Deleted: "deleted",
  Failed: "failed",
  Rejected: "rejected",
  Rejecting: "rejecting",
  Failing: "failing",
} as const;
export type StateTransitGatewayAttachment =
  | (typeof StateTransitGatewayAttachment)[keyof typeof StateTransitGatewayAttachment]
  | (string & {});

export const stateTransitGatewayAttachmentSchema: EnumSchema<StateTransitGatewayAttachment> =
  s.enumOf<StateTransitGatewayAttachment>(StateTransitGatewayAttachment);
