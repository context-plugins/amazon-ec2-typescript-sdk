import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamExternalResourceVerificationTokenSchema,
  type IpamExternalResourceVerificationToken,
} from "./ipam-external-resource-verification-token.js";

export type DeleteIpamExternalResourceVerificationTokenResult = {
  ipamExternalResourceVerificationToken?: IpamExternalResourceVerificationToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamExternalResourceVerificationTokenResultSchema: Schema<DeleteIpamExternalResourceVerificationTokenResult> =
  s.object<DeleteIpamExternalResourceVerificationTokenResult>(
    {
      ipamExternalResourceVerificationToken: s.optional(
        s.lazy(() => ipamExternalResourceVerificationTokenSchema),
      ),
      _keysMap: {
        ipamExternalResourceVerificationToken: "IpamExternalResourceVerificationToken",
      },
    },
    { additionalProperties: s.json() },
  );
