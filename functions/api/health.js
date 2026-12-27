
export async function onRequestGet() {
  return Response.json({
    app: "Lulu AI Studio",
    status: "Backend ready",
    message: "Lulu AI Studio is running successfully!"
  });
}
