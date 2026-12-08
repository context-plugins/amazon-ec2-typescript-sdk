import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hypervisor type of the image. Only xen is supported. ovm is not supported. */
export const Hypervisor = {
  Ovm: "ovm",
  Xen: "xen",
} as const;
export type Hypervisor = (typeof Hypervisor)[keyof typeof Hypervisor] | (string & {});

export const hypervisorSchema: EnumSchema<Hypervisor> = s.enumOf<Hypervisor>(Hypervisor);
