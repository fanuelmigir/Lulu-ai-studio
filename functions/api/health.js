
export async function onRequest() {
  return new Response(
    JSON.stringify({
      name: "LULU AI STUDIO",
      status: "Backend ready",
      message: "Welcome to LULU AI STUDIO"
    }),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
}
