import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services service associated with the IP address. */
export const Service = {
  NatGateway: "nat-gateway",
  DatabaseMigrationService: "database-migration-service",
  Redshift: "redshift",
  ElasticContainerService: "elastic-container-service",
  RelationalDatabaseService: "relational-database-service",
  SiteToSiteVpn: "site-to-site-vpn",
  LoadBalancer: "load-balancer",
  GlobalAccelerator: "global-accelerator",
  Cloudfront: "cloudfront",
  Other: "other",
} as const;
export type Service = (typeof Service)[keyof typeof Service] | (string & {});

export const serviceSchema: EnumSchema<Service> = s.enumOf<Service>(Service);
