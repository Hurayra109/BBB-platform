import "server-only";

import { DB_CONTRACT } from "@/lib/db/contract";
import { isR2Configured, uploadFileToR2 } from "@/lib/storage/r2";
import { validateOptionalImageFile } from "@/lib/storage/workflow-media";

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

export async function uploadBusinessImageIfPresent({
  supabase,
  file,
  profileId,
  businessId,
  purpose,
  folder,
  altText,
}) {
  if (!hasFile(file)) {
    return null;
  }

  const validation = validateOptionalImageFile(file);

  if (!validation.ok) {
    return validation.message;
  }

  if (!isR2Configured()) {
    return "Cloudflare R2 is not configured yet.";
  }

  const extension = getExtension(file);
  const objectKey = `businesses/${businessId}/${folder}/${crypto.randomUUID()}.${extension}`;

  const uploaded = await uploadFileToR2({
    file,
    objectKey,
    visibility: "public",
  });

  await supabase
    .from(DB_CONTRACT.tables.mediaAssets)
    .update({
      is_primary: false,
    })
    .eq("owner_type", "business")
    .eq("owner_id", businessId)
    .eq("purpose", purpose)
    .eq("is_primary", true);

  const { error } = await supabase.from(DB_CONTRACT.tables.mediaAssets).insert({
    uploaded_by_profile_id: profileId,
    owner_type: "business",
    owner_id: businessId,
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
    alt_text: altText || null,
    visibility: "public",
    is_primary: true,
    display_order: 0,
  });

  if (error) {
    return `Image uploaded, but media metadata insert failed: ${error.message}`;
  }

  return null;
}