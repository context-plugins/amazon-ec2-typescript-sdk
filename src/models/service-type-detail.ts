import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceTypeSchema, type ServiceType } from "./service-type.js";

export type ServiceTypeDetail = {
  /** The type of service. */
  serviceType?: ServiceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceTypeDetailSchema: Schema<ServiceTypeDetail> = s.object<ServiceTypeDetail>(
  {
    serviceType: s.optional(s.lazy(() => serviceTypeSchema)),
    _keysMap: {
      serviceType: "ServiceType",
    },
  },
  { additionalProperties: s.json() },
);
