import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource discovery status. active - Connection or permissions required to read the results of
 * the resource discovery are intact. not-found - Connection or permissions required to read the
 * results of the resource discovery are broken. This may happen if the owner of the resource
 * discovery stopped sharing it or deleted the resource discovery. Verify the resource discovery
 * still exists and the Amazon Web Services RAM resource share is still intact.
 */
export const ResourceDiscoveryStatus = {
  Active: "active",
  NotFound: "not-found",
} as const;
export type ResourceDiscoveryStatus =
  | (typeof ResourceDiscoveryStatus)[keyof typeof ResourceDiscoveryStatus]
  | (string & {});

export const resourceDiscoveryStatusSchema: EnumSchema<ResourceDiscoveryStatus> =
  s.enumOf<ResourceDiscoveryStatus>(ResourceDiscoveryStatus);
