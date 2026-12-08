import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachNetworkInterfaceRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the attachment. */
  attachmentId: string;
  /**
   * Specifies whether to force a detachment. Use the Force parameter only as a last resort to
   * detach a network interface from a failed instance. If you use the Force parameter to detach a
   * network interface, you might not be able to attach a different network interface to the same
   * index on the instance without first stopping and starting the instance. If you force the
   * detachment of a network interface, the instance metadata might not get updated. This means that
   * the attributes associated with the detached network interface might still be visible. The
   * instance metadata will get updated when you stop
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachNetworkInterfaceRequestSchema: Schema<DetachNetworkInterfaceRequest> =
  s.object<DetachNetworkInterfaceRequest>(
    {
      dryRun: s.optional(s.boolean()),
      attachmentId: s.string(),
      force: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
        attachmentId: "AttachmentId",
        force: "Force",
      },
    },
    { additionalProperties: s.json() },
  );
