import { randomUUID } from "node:crypto";
import type { UploadApiResponse } from "cloudinary";
import { cloudinary } from "@/lib/cloudinary";
import {
  MAX_UPLOAD_MB,
  uploadKinds,
  type UploadKind,
} from "@/lib/upload-rules";

/** A problem with an uploaded file that is safe to show to the admin. */
export class UploadError extends Error {}

async function upload(file: File, folder: string, kind: UploadKind) {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const rule = uploadKinds[kind];

  if (!rule.extensions.includes(extension)) {
    throw new UploadError(
      `"${file.name}" cannot be used here. Allowed: ${rule.extensions.join(", ")}.`,
    );
  }

  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    throw new UploadError(
      `"${file.name}" is too large. The limit is ${MAX_UPLOAD_MB} MB.`,
    );
  }

  if (!process.env.CLOUDINARY_API_SECRET) {
    throw new UploadError(
      "File storage is not set up here. Add the CLOUDINARY settings to upload files.",
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `portfolio/${folder}`,
            // Cloudinary keeps the name of a raw file as it is, so a PDF needs
            // its extension. It adds the right one to images by itself.
            public_id:
              kind === "pdf" ? `${randomUUID()}.${extension}` : randomUUID(),
            resource_type: kind === "pdf" ? "raw" : "image",
          },
          (error, response) =>
            response ? resolve(response) : reject(error ?? new Error()),
        )
        .end(buffer);
    });

    return result.secure_url;
  } catch (error) {
    console.error("Upload failed", error);
    throw new UploadError("The file could not be uploaded. Please try again.");
  }
}

/**
 * What a file field should change in the database:
 * a new address, null to clear it, or undefined to leave it as it is.
 */
export async function readFileField(
  form: FormData,
  name: string,
  folder: string,
  kind: UploadKind = "image",
): Promise<string | null | undefined> {
  const file = form.get(name);

  if (file instanceof File && file.size > 0) {
    return upload(file, folder, kind);
  }

  return form.get(`remove-${name}`) === "on" ? null : undefined;
}
