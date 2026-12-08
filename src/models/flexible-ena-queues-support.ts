import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether changing the number of ENA queues is supported. */
export const FlexibleEnaQueuesSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type FlexibleEnaQueuesSupport =
  | (typeof FlexibleEnaQueuesSupport)[keyof typeof FlexibleEnaQueuesSupport]
  | (string & {});

export const flexibleEnaQueuesSupportSchema: EnumSchema<FlexibleEnaQueuesSupport> =
  s.enumOf<FlexibleEnaQueuesSupport>(FlexibleEnaQueuesSupport);
