import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service that manages the elastic IP address. The only option supported today is alb. */
export const ServiceManaged = {
  Alb: "alb",
  Nlb: "nlb",
  Rnat: "rnat",
  Rds: "rds",
} as const;
export type ServiceManaged = (typeof ServiceManaged)[keyof typeof ServiceManaged] | (string & {});

export const serviceManagedSchema: EnumSchema<ServiceManaged> = s.enumOf<ServiceManaged>(ServiceManaged);
