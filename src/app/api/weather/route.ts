function gone() {
  return new Response(null, {
    status: 410,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function GET() {
  return gone();
}

export async function HEAD() {
  return gone();
}
