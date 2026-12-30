/**
 * Cloudflare Worker for KADALLA Admin Panel -> Cloudflare R2 Image Uploads
 *
 * Deploy steps:
 *   1. cd cloudflare-r2-worker
 *   2. Update bucket_name & PUBLIC_R2_URL in wrangler.toml
 *   3. Set secret: npx wrangler secret put UPLOAD_TOKEN
 *   4. Deploy: npx wrangler deploy
 */
export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/upload') {
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Optional Bearer token check
    if (env.UPLOAD_TOKEN) {
      const auth = request.headers.get('Authorization');
      if (auth !== `Bearer ${env.UPLOAD_TOKEN}`) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    try {
      const formData = await request.formData();
      const file = formData.get('file');
      const folder = String(formData.get('folder') || 'general').replace(/[^a-zA-Z0-9-_]/g, '');

      if (!file || typeof file === 'string') {
        return new Response(JSON.stringify({ error: 'Missing file field' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
      const key = `${folder}/${Date.now()}-${safeName}`;

      await env.KADALLA_IMAGES.put(key, await file.arrayBuffer(), {
        httpMetadata: {
          contentType: file.type || 'image/jpeg',
          cacheControl: 'public, max-age=31536000, immutable',
        },
      });

      const publicBase = (env.PUBLIC_R2_URL || '').replace(/\/$/, '');
      const publicUrl = `${publicBase}/${key}`;

      return new Response(JSON.stringify({ url: publicUrl, key }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (err) {
      return new Response(
        JSON.stringify({ error: err instanceof Error ? err.message : 'Upload failed' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
  },
};
