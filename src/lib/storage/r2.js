import "server-only";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

function getEnv(name) {
  return process.env[name] || "";
}

export function isR2Configured() {
  return Boolean(
    getEnv("R2_ACCOUNT_ID") &&
      getEnv("R2_ACCESS_KEY_ID") &&
      getEnv("R2_SECRET_ACCESS_KEY") &&
      getEnv("R2_BUCKET_NAME")
  );
}

function getR2Client() {
  return new S3Client({
    region: "auto",
    endpoint: `https://${getEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: getEnv("R2_ACCESS_KEY_ID"),
      secretAccessKey: getEnv("R2_SECRET_ACCESS_KEY"),
    },
  });
}

function getFileExtension(filename = "") {
  const parts = filename.split(".");
  const extension = parts.length > 1 ? parts.pop().toLowerCase() : "";

  return extension || "jpg";
}

function buildPublicUrl(objectKey, visibility) {
  const publicBaseUrl = getEnv("R2_PUBLIC_BASE_URL").replace(/\/$/, "");

  if (visibility !== "public") return null;
  if (!publicBaseUrl) return null;

  return `${publicBaseUrl}/${objectKey}`;
}

export async function uploadFileToR2({ file, objectKey, visibility = "private" }) {
  if (!isR2Configured()) {
    throw new Error("Cloudflare R2 environment variables are not configured.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const body = Buffer.from(arrayBuffer);

  const contentType = file.type || "application/octet-stream";
  const bucketName = getEnv("R2_BUCKET_NAME");

  const client = getR2Client();

  await client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: objectKey,
      Body: body,
      ContentType: contentType,
      CacheControl:
        visibility === "public" ? "public, max-age=31536000, immutable" : undefined,
    })
  );

  const storedFilename = objectKey.split("/").pop();

  return {
    storage_provider: "cloudflare_r2",
    bucket_name: bucketName,
    object_key: objectKey,
    public_url: buildPublicUrl(objectKey, visibility),
    original_filename: file.name || storedFilename,
    stored_filename: storedFilename,
    mime_type: contentType,
    file_extension: getFileExtension(file.name || storedFilename),
    file_size_bytes: body.length,
  };
}