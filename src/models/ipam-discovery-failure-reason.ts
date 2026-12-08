import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeIpamDiscoveryFailureReasonSchema,
  type CodeIpamDiscoveryFailureReason,
} from "./code-ipam-discovery-failure-reason.js";

export type IpamDiscoveryFailureReason = {
  /**
   * The discovery failure code. assume-role-failure - IPAM could not assume the Amazon Web Services
   * IAM service-linked role. This could be because of any of the following: SLR has not been
   * created yet and IPAM is still creating it. You have opted-out of the IPAM home Region. Account
   * you are using as your IPAM account has been suspended. throttling-failure - IPAM account is
   * already using the allotted transactions per second and IPAM is receiving a throttling error
   * when assuming the Amazon Web Services IAM SLR. unauthorized-failure - Amazon Web Services
   * account making the request is not authorized.
   */
  code?: CodeIpamDiscoveryFailureReason;
  /** The discovery failure message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamDiscoveryFailureReasonSchema: Schema<IpamDiscoveryFailureReason> =
  s.object<IpamDiscoveryFailureReason>(
    {
      code: s.optional(s.lazy(() => codeIpamDiscoveryFailureReasonSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
