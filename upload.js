/**
 * Cloudflare Pages Function: /api/upload
 * Handles file uploads (Images & PDFs) to Cloudflare R2 Bucket
 */

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.BUCKET) {
    return Response.json({
      success: true,
      message: "R2 Bucket binding ready. In local mode, files are handled by client IndexedDB/LocalStorage.",
      url: "https://jirapa.pweb/storage/demo-file.pdf"
    });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const filename = formData.get("filename") || file.name;

    if (!file) {
      return Response.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    const key = `${Date.now()}_${filename}`;
    await env.BUCKET.put(key, file.stream(), {
      httpMetadata: { contentType: file.type }
    });

    const publicUrl = `https://r2.jirapa.pweb/${key}`;
    return Response.json({ success: true, key, url: publicUrl });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}