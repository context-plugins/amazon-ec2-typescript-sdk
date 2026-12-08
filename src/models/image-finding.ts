import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityLabelSchema, type SeverityLabel } from "./severity-label.js";

export type ImageFinding = {
  /**
   * Specifies whether a fix is available for the finding. This value is true when Amazon Inspector
   * reports a full or partial fix for the finding.
   */
  fixAvailable?: boolean;
  /** The Amazon Inspector score for the finding. */
  score?: number;
  /**
   * The date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), when
   * Amazon Inspector first observed the finding.
   */
  firstObservedAt?: Date;
  /**
   * The date and time, in the ISO 8601 format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ), when
   * Amazon Inspector last updated the finding.
   */
  updatedAt?: Date;
  /** The title of the finding. */
  title?: string;
  /**
   * The file paths in the AMI that are affected by the finding. Amazon EC2 returns up to 10 file
   * paths for each finding.
   */
  paths?: string[];
  /**
   * The severity of the finding. The valid values are the following Amazon Inspector severity
   * levels, which correspond to CVSS score ranges: informational - CVSS score of 0. low - CVSS
   * score of 0.1 to 3.9. medium - CVSS score of 4.0 to 6.9. high - CVSS score of 7.0 to 8.9.
   * critical - CVSS score of 9.0 to 10.0. For more information, see Software package vulnerability
   * severity in the Amazon Inspector User Guide.
   */
  severityLabel?: SeverityLabel;
  /** The ID of the Amazon EBS snapshot of the AMI in which the finding was detected. */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFindingSchema: Schema<ImageFinding> = s.object<ImageFinding>(
  {
    fixAvailable: s.optional(s.boolean()),
    score: s.optional(s.float64()),
    firstObservedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    title: s.optional(s.string()),
    paths: s.optional(s.array(s.string())),
    severityLabel: s.optional(s.lazy(() => severityLabelSchema)),
    snapshotId: s.optional(s.string()),
    _keysMap: {
      fixAvailable: "FixAvailable",
      score: "Score",
      firstObservedAt: "FirstObservedAt",
      updatedAt: "UpdatedAt",
      title: "Title",
      paths: "Paths",
      severityLabel: "SeverityLabel",
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
