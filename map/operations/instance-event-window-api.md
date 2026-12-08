<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceEventWindowApi — operations

Accessor: `client.instanceEventWindowApi` · Source: `src/resources/instance-event-window-api.ts` · 6 operations · Request types: namespace `InstanceEventWindowApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateInstanceEventWindow

- **Signature**: `associateInstanceEventWindow(request: InstanceEventWindowApi.AssociateInstanceEventWindowRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateInstanceEventWindow`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.AssociateInstanceEventWindowRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateInstanceEventWindowRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateInstanceEventWindowRequest` | `actionAssociateInstanceEventWindowRequestSchema` | `src/models/action-associate-instance-event-window-request.ts` |

### createInstanceEventWindow

- **Signature**: `createInstanceEventWindow(request: InstanceEventWindowApi.CreateInstanceEventWindowRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateInstanceEventWindow`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.CreateInstanceEventWindowRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInstanceEventWindowRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInstanceEventWindowRequest` | `actionCreateInstanceEventWindowRequestSchema` | `src/models/action-create-instance-event-window-request.ts` |

### deleteInstanceEventWindow

- **Signature**: `deleteInstanceEventWindow(request: InstanceEventWindowApi.DeleteInstanceEventWindowRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteInstanceEventWindow`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.DeleteInstanceEventWindowRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteInstanceEventWindowRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteInstanceEventWindowRequest` | `actionDeleteInstanceEventWindowRequestSchema` | `src/models/action-delete-instance-event-window-request.ts` |

### describeInstanceEventWindows

- **Signature**: `describeInstanceEventWindows(request: InstanceEventWindowApi.DescribeInstanceEventWindowsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceEventWindows`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.DescribeInstanceEventWindowsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceEventWindowsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceEventWindowsRequest` | `actionDescribeInstanceEventWindowsRequestSchema` | `src/models/action-describe-instance-event-windows-request.ts` |

### disassociateInstanceEventWindow

- **Signature**: `disassociateInstanceEventWindow(request: InstanceEventWindowApi.DisassociateInstanceEventWindowRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateInstanceEventWindow`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.DisassociateInstanceEventWindowRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateInstanceEventWindowRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateInstanceEventWindowRequest` | `actionDisassociateInstanceEventWindowRequestSchema` | `src/models/action-disassociate-instance-event-window-request.ts` |

### modifyInstanceEventWindow

- **Signature**: `modifyInstanceEventWindow(request: InstanceEventWindowApi.ModifyInstanceEventWindowRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyInstanceEventWindow`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventWindowApi.ModifyInstanceEventWindowRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyInstanceEventWindowRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyInstanceEventWindowRequest` | `actionModifyInstanceEventWindowRequestSchema` | `src/models/action-modify-instance-event-window-request.ts` |

