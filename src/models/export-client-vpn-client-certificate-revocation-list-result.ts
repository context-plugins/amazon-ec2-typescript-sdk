import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientCertificateRevocationListStatusSchema,
  type ClientCertificateRevocationListStatus,
} from "./client-certificate-revocation-list-status.js";

export type ExportClientVpnClientCertificateRevocationListResult = {
  /** Information about the client certificate revocation list. */
  certificateRevocationList?: string;
  status?: ClientCertificateRevocationListStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportClientVpnClientCertificateRevocationListResultSchema: Schema<ExportClientVpnClientCertificateRevocationListResult> =
  s.object<ExportClientVpnClientCertificateRevocationListResult>(
    {
      certificateRevocationList: s.optional(s.string()),
      status: s.optional(s.lazy(() => clientCertificateRevocationListStatusSchema)),
      _keysMap: {
        certificateRevocationList: "CertificateRevocationList",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
