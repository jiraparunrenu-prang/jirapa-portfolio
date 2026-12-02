/**
 * Cloudflare Pages Function: /api/projects
 * Supports GET (list projects), POST (create project), DELETE (delete project)
 */

export async function onRequestGet(context) {
  const { env } = context;
  
  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM projects ORDER BY created_at DESC"
      ).all();
      return Response.json({ success: true, data: results });
    } catch (err) {
      return Response.json({ success: false, error: err.message }, { status: 500 });
    }
  }

  // Fallback demo response if D1 is not yet bound
  return Response.json({
    success: true,
    message: "Cloudflare D1 binding ready. Set up DB binding in wrangler.toml.",
    source: "edge-function-mock"
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const body = await request.json();
    if (!env.DB) {
      return Response.json({ success: true, message: "Mock saved", data: body });
    }

    const { id, titleTh, titleEn, category, descTh, descEn, tags, githubUrl, demoUrl, imageUrl } = body;
    await env.DB.prepare(
      `INSERT INTO projects (id, title_th, title_en, category, desc_th, desc_en, tags, github_url, demo_url, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id || ('proj-' + Date.now()),
      titleTh,
      titleEn,
      category,
      descTh,
      descEn,
      JSON.stringify(tags || []),
      githubUrl,
      demoUrl,
      imageUrl
    ).run();

    return Response.json({ success: true, id });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const id = url.searchParams.get("id");

  if (!id) {
    return Response.json({ success: false, error: "Missing project id" }, { status: 400 });
  }

  if (env.DB) {
    await env.DB.prepare("DELETE FROM projects WHERE id = ?").bind(id).run();
  }

  return Response.json({ success: true, id });
}