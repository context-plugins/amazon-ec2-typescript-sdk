<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEndpointServiceConfiguration — operations

Accessor: `client.vpcEndpointServiceConfiguration` · Source: `src/resources/vpc-endpoint-service-configuration.ts` · 4 operations · Request types: namespace `VpcEndpointServiceConfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcEndpointServiceConfiguration

- **Signature**: `createVpcEndpointServiceConfiguration(request: VpcEndpointServiceConfiguration.CreateVpcEndpointServiceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcEndpointServiceConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointServiceConfiguration.CreateVpcEndpointServiceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcEndpointServiceConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcEndpointServiceConfigurationRequest` | `actionCreateVpcEndpointServiceConfigurationRequestSchema` | `src/models/action-create-vpc-endpoint-service-configuration-request.ts` |

### deleteVpcEndpointServiceConfigurations

- **Signature**: `deleteVpcEndpointServiceConfigurations(request: VpcEndpointServiceConfiguration.DeleteVpcEndpointServiceConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcEndpointServiceConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointServiceConfiguration.DeleteVpcEndpointServiceConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcEndpointServiceConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcEndpointServiceConfigurationsRequest` | `actionDeleteVpcEndpointServiceConfigurationsRequestSchema` | `src/models/action-delete-vpc-endpoint-service-configurations-request.ts` |

### describeVpcEndpointServiceConfigurations

- **Signature**: `describeVpcEndpointServiceConfigurations(request: VpcEndpointServiceConfiguration.DescribeVpcEndpointServiceConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointServiceConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointServiceConfiguration.DescribeVpcEndpointServiceConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointServiceConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointServiceConfigurationsRequest` | `actionDescribeVpcEndpointServiceConfigurationsRequestSchema` | `src/models/action-describe-vpc-endpoint-service-configurations-request.ts` |

### modifyVpcEndpointServiceConfiguration

- **Signature**: `modifyVpcEndpointServiceConfiguration(request: VpcEndpointServiceConfiguration.ModifyVpcEndpointServiceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpointServiceConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointServiceConfiguration.ModifyVpcEndpointServiceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointServiceConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointServiceConfigurationRequest` | `actionModifyVpcEndpointServiceConfigurationRequestSchema` | `src/models/action-modify-vpc-endpoint-service-configuration-request.ts` |

