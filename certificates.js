/**
 * Cloudflare Pages Function: /api/certificates
 */

export async function onRequestGet(context) {
  const { env } = context;
  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM certificates ORDER BY issue_date DESC"
      ).all();
      return Response.json({ success: true, data: results });
    } catch (err) {
      return Response.json({ success: false, error: err.message }, { status: 500 });
    }
  }

  return Response.json({
    success: true,
    message: "Cloudflare D1 certificates endpoint ready."
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const body = await request.json();
    if (!env.DB) {
      return Response.json({ success: true, message: "Mock certificate saved" });
    }

    const { id, titleTh, titleEn, issuerTh, issuerEn, issueDate, credentialId, pdfUrl } = body;
    await env.DB.prepare(
      `INSERT INTO certificates (id, title_th, title_en, issuer_th, issuer_en, issue_date, credential_id, pdf_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id || ('cert-' + Date.now()),
      titleTh,
      titleEn,
      issuerTh,
      issuerEn,
      issueDate,
      credentialId,
      pdfUrl
    ).run();

    return Response.json({ success: true, id });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}