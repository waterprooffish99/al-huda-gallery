// Health check API route to verify backend functionality

export async function GET() {
  return new Response(
    JSON.stringify({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'al-huda-gallery-frontend-api'
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}