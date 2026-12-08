import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcEncryptionControlExclusionSchema,
  type VpcEncryptionControlExclusion,
} from "./vpc-encryption-control-exclusion.js";

export type VpcEncryptionControlExclusions = {
  internetGateway?: VpcEncryptionControlExclusion;
  egressOnlyInternetGateway?: VpcEncryptionControlExclusion;
  natGateway?: VpcEncryptionControlExclusion;
  virtualPrivateGateway?: VpcEncryptionControlExclusion;
  vpcPeering?: VpcEncryptionControlExclusion;
  lambda?: VpcEncryptionControlExclusion;
  vpcLattice?: VpcEncryptionControlExclusion;
  elasticFileSystem?: VpcEncryptionControlExclusion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEncryptionControlExclusionsSchema: Schema<VpcEncryptionControlExclusions> =
  s.object<VpcEncryptionControlExclusions>(
    {
      internetGateway: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      egressOnlyInternetGateway: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      natGateway: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      virtualPrivateGateway: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      vpcPeering: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      lambda: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      vpcLattice: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      elasticFileSystem: s.optional(s.lazy(() => vpcEncryptionControlExclusionSchema)),
      _keysMap: {
        internetGateway: "InternetGateway",
        egressOnlyInternetGateway: "EgressOnlyInternetGateway",
        natGateway: "NatGateway",
        virtualPrivateGateway: "VirtualPrivateGateway",
        vpcPeering: "VpcPeering",
        lambda: "Lambda",
        vpcLattice: "VpcLattice",
        elasticFileSystem: "ElasticFileSystem",
      },
    },
    { additionalProperties: s.json() },
  );
