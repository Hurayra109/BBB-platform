import "server-only";

import { DB_CONTRACT } from "@/lib/db/contract";
import { isR2Configured, uploadFileToR2 } from "@/lib/storage/r2";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

function hasFile(file) {
  return file && typeof file.arrayBuffer === "function" && file.size > 0;
}

function getExtension(file) {
  const filename = file.name || "";
  const extension = filename.split(".").pop()?.toLowerCase();

  if (extension) return extension;

  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/gif") return "gif";

  return "jpg";
}

export function validateOptionalImageFile(file) {
  if (!hasFile(file)) {
    return {
      hasFile: false,
      ok: true,
      message: null,
    };
  }

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return {
      hasFile: true,
      ok: false,
      message: "Only JPG, PNG, WEBP, or GIF images are allowed.",
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      hasFile: true,
      ok: false,
      message: "Image must be 5MB or smaller.",
    };
  }

  return {
    hasFile: true,
    ok: true,
    message: null,
  };
}

export async function attachWorkflowImageIfPresent({
  supabase,
  file,
  profileId,
  ownerType,
  ownerId,
  purpose,
  folder,
  visibility = "private",
}) {
  const validation = validateOptionalImageFile(file);

  if (!validation.hasFile) {
    return null;
  }

  if (!validation.ok) {
    return validation.message;
  }

  if (!isR2Configured()) {
    return "Attachment skipped because Cloudflare R2 is not configured yet.";
  }

  const extension = getExtension(file);
  const objectKey = `${folder}/${ownerId}/${crypto.randomUUID()}.${extension}`;

  const uploaded = await uploadFileToR2({
    file,
    objectKey,
    visibility,
  });

  const { error } = await supabase.from(DB_CONTRACT.tables.mediaAssets).insert({
    uploaded_by_profile_id: profileId,
    owner_type: ownerType,
    owner_id: ownerId,
    purpose,
    storage_provider: uploaded.storage_provider,
    bucket_name: uploaded.bucket_name,
    object_key: uploaded.object_key,
    public_url: uploaded.public_url,
    original_filename: uploaded.original_filename,
    stored_filename: uploaded.stored_filename,
    mime_type: uploaded.mime_type,
    file_extension: uploaded.file_extension,
    file_size_bytes: uploaded.file_size_bytes,
    visibility,
    is_primary: false,
    display_order: 0,
  });

  if (error) {
    return `Attachment uploaded, but media metadata insert failed: ${error.message}`;
  }

  return null;
}