import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appleInternalSchema, type AppleInternal } from "./apple-internal.js";
import { baseSystemSchema, type BaseSystem } from "./base-system.js";
import { debuggingRestrictionsSchema, type DebuggingRestrictions } from "./debugging-restrictions.js";
import { dTraceRestrictionsSchema, type DTraceRestrictions } from "./dtrace-restrictions.js";
import { filesystemProtectionsSchema, type FilesystemProtections } from "./filesystem-protections.js";
import { kextSigningSchema, type KextSigning } from "./kext-signing.js";
import { nvramProtectionsSchema, type NvramProtections } from "./nvram-protections.js";
import {
  statusMacSystemIntegrityProtectionConfigurationSchema,
  type StatusMacSystemIntegrityProtectionConfiguration,
} from "./status-mac-system-integrity-protection-configuration.js";

export type MacSystemIntegrityProtectionConfiguration = {
  /** Indicates whether Apple Internal was enabled or disabled by the task. */
  appleInternal?: AppleInternal;
  /** Indicates whether Base System was enabled or disabled by the task. */
  baseSystem?: BaseSystem;
  /** Indicates whether Debugging Restrictions was enabled or disabled by the task. */
  debuggingRestrictions?: DebuggingRestrictions;
  /** Indicates whether Dtrace Restrictions was enabled or disabled by the task. */
  dTraceRestrictions?: DTraceRestrictions;
  /** Indicates whether Filesystem Protections was enabled or disabled by the task. */
  filesystemProtections?: FilesystemProtections;
  /** Indicates whether Kext Signing was enabled or disabled by the task. */
  kextSigning?: KextSigning;
  /** Indicates whether NVRAM Protections was enabled or disabled by the task. */
  nvramProtections?: NvramProtections;
  /** Indicates SIP was enabled or disabled by the task. */
  status?: StatusMacSystemIntegrityProtectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macSystemIntegrityProtectionConfigurationSchema: Schema<MacSystemIntegrityProtectionConfiguration> =
  s.object<MacSystemIntegrityProtectionConfiguration>(
    {
      appleInternal: s.optional(s.lazy(() => appleInternalSchema)),
      baseSystem: s.optional(s.lazy(() => baseSystemSchema)),
      debuggingRestrictions: s.optional(s.lazy(() => debuggingRestrictionsSchema)),
      dTraceRestrictions: s.optional(s.lazy(() => dTraceRestrictionsSchema)),
      filesystemProtections: s.optional(s.lazy(() => filesystemProtectionsSchema)),
      kextSigning: s.optional(s.lazy(() => kextSigningSchema)),
      nvramProtections: s.optional(s.lazy(() => nvramProtectionsSchema)),
      status: s.optional(s.lazy(() => statusMacSystemIntegrityProtectionConfigurationSchema)),
      _keysMap: {
        appleInternal: "AppleInternal",
        baseSystem: "BaseSystem",
        debuggingRestrictions: "DebuggingRestrictions",
        dTraceRestrictions: "DTraceRestrictions",
        filesystemProtections: "FilesystemProtections",
        kextSigning: "KextSigning",
        nvramProtections: "NvramProtections",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
