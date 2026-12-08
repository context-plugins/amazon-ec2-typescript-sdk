<!-- Generated file — do not edit; regenerated with the SDK. -->

# Instances — operations

Accessor: `client.instances` · Source: `src/resources/instances.ts` · 8 operations · Request types: namespace `Instances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeInstanceStatus

- **Signature**: `describeInstanceStatus(request: Instances.DescribeInstanceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.DescribeInstanceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceStatusRequest` | `actionDescribeInstanceStatusRequestSchema` | `src/models/action-describe-instance-status-request.ts` |

### describeInstances

- **Signature**: `describeInstances(request: Instances.DescribeInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.DescribeInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstancesRequest` | `actionDescribeInstancesRequestSchema` | `src/models/action-describe-instances-request.ts` |

### importInstance

- **Signature**: `importInstance(request: Instances.ImportInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ImportInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.ImportInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportInstanceRequest` | `actionImportInstanceRequestSchema` | `src/models/action-import-instance-request.ts` |

### rebootInstances

- **Signature**: `rebootInstances(request: Instances.RebootInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RebootInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.RebootInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRebootInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRebootInstancesRequest` | `actionRebootInstancesRequestSchema` | `src/models/action-reboot-instances-request.ts` |

### runInstances

- **Signature**: `runInstances(request: Instances.RunInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RunInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.RunInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRunInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRunInstancesRequest` | `actionRunInstancesRequestSchema` | `src/models/action-run-instances-request.ts` |

### startInstances

- **Signature**: `startInstances(request: Instances.StartInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StartInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.StartInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartInstancesRequest` | `actionStartInstancesRequestSchema` | `src/models/action-start-instances-request.ts` |

### stopInstances

- **Signature**: `stopInstances(request: Instances.StopInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StopInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.StopInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStopInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStopInstancesRequest` | `actionStopInstancesRequestSchema` | `src/models/action-stop-instances-request.ts` |

### terminateInstances

- **Signature**: `terminateInstances(request: Instances.TerminateInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=TerminateInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Instances.TerminateInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTerminateInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTerminateInstancesRequest` | `actionTerminateInstancesRequestSchema` | `src/models/action-terminate-instances-request.ts` |

