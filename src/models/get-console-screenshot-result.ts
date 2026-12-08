import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConsoleScreenshotResult = {
  /** The data that comprises the image. */
  imageData?: string;
  /** The ID of the instance. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConsoleScreenshotResultSchema: Schema<GetConsoleScreenshotResult> =
  s.object<GetConsoleScreenshotResult>(
    {
      imageData: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      _keysMap: {
        imageData: "ImageData",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
