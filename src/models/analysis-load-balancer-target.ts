import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisComponentSchema, type AnalysisComponent } from "./analysis-component.js";

export type AnalysisLoadBalancerTarget = {
  /** The IP address. */
  address?: string;
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  instance?: AnalysisComponent;
  /** The port on which the target is listening. */
  port?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLoadBalancerTargetSchema: Schema<AnalysisLoadBalancerTarget> =
  s.object<AnalysisLoadBalancerTarget>(
    {
      address: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      instance: s.optional(s.lazy(() => analysisComponentSchema)),
      port: s.optional(s.int()),
      _keysMap: {
        address: "Address",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        instance: "Instance",
        port: "Port",
      },
    },
    { additionalProperties: s.json() },
  );
