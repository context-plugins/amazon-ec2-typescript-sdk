import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appleInternalMacSystemIntegrityProtectionConfigurationRequestSchema,
  type AppleInternalMacSystemIntegrityProtectionConfigurationRequest,
} from "./apple-internal-mac-system-integrity-protection-configuration-request.js";
import {
  baseSystemMacSystemIntegrityProtectionConfigurationRequestSchema,
  type BaseSystemMacSystemIntegrityProtectionConfigurationRequest,
} from "./base-system-mac-system-integrity-protection-configuration-request.js";
import {
  debuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema,
  type DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest,
} from "./debugging-restrictions-mac-system-integrity-protection-configuration-request.js";
import {
  dTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema,
  type DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest,
} from "./dtrace-restrictions-mac-system-integrity-protection-configuration-request.js";
import {
  filesystemProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema,
  type FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest,
} from "./filesystem-protections-mac-system-integrity-protection-configuration-request.js";
import {
  kextSigningMacSystemIntegrityProtectionConfigurationRequestSchema,
  type KextSigningMacSystemIntegrityProtectionConfigurationRequest,
} from "./kext-signing-mac-system-integrity-protection-configuration-request.js";
import {
  nvramProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema,
  type NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest,
} from "./nvram-protections-mac-system-integrity-protection-configuration-request.js";

export type MacSystemIntegrityProtectionConfigurationRequest = {
  /** Enables or disables Apple Internal. */
  appleInternal?: AppleInternalMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Base System. */
  baseSystem?: BaseSystemMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Debugging Restrictions. */
  debuggingRestrictions?: DebuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Dtrace Restrictions. */
  dTraceRestrictions?: DTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Filesystem Protections. */
  filesystemProtections?: FilesystemProtectionsMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Kext Signing. */
  kextSigning?: KextSigningMacSystemIntegrityProtectionConfigurationRequest;
  /** Enables or disables Nvram Protections. */
  nvramProtections?: NvramProtectionsMacSystemIntegrityProtectionConfigurationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macSystemIntegrityProtectionConfigurationRequestSchema: Schema<MacSystemIntegrityProtectionConfigurationRequest> =
  s.object<MacSystemIntegrityProtectionConfigurationRequest>(
    {
      appleInternal: s.optional(
        s.lazy(() => appleInternalMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      baseSystem: s.optional(s.lazy(() => baseSystemMacSystemIntegrityProtectionConfigurationRequestSchema)),
      debuggingRestrictions: s.optional(
        s.lazy(() => debuggingRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      dTraceRestrictions: s.optional(
        s.lazy(() => dTraceRestrictionsMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      filesystemProtections: s.optional(
        s.lazy(() => filesystemProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      kextSigning: s.optional(
        s.lazy(() => kextSigningMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      nvramProtections: s.optional(
        s.lazy(() => nvramProtectionsMacSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      _keysMap: {
        appleInternal: "AppleInternal",
        baseSystem: "BaseSystem",
        debuggingRestrictions: "DebuggingRestrictions",
        dTraceRestrictions: "DTraceRestrictions",
        filesystemProtections: "FilesystemProtections",
        kextSigning: "KextSigning",
        nvramProtections: "NvramProtections",
      },
    },
    { additionalProperties: s.json() },
  );
