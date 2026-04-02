// Cloudflare Function - Analytics Endpoint
// Track usage without external services (privacy-friendly)

export async function onRequest(context) {
  const { request, env } = context;
  
  // Only allow POST requests
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }
  
  try {
    const body = await request.json();
    const { event, data } = body;
    
    // Log to console (Cloudflare Analytics will pick this up)
    console.log('Analytics Event:', {
      event,
      data,
      timestamp: new Date().toISOString(),
      cf: request.cf // Cloudflare metadata (country, colo, etc.)
    });
    
    return new Response(JSON.stringify({ success: true }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    });
    
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
