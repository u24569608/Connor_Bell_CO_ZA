import { NextRequest, NextResponse } from "next/server";

const documentHosts = new Set([
  "document.connorbell.co.za",
  "documents.connorbell.co.za",
]);

export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0];

  if (documentHosts.has(host ?? "") && request.nextUrl.pathname !== "/final-academic-record.pdf") {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
