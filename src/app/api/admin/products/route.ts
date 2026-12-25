import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getCatalog, saveCatalogProduct, type ProductInput } from "@/lib/catalog";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const products = await getCatalog();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as ProductInput;
    const product = await saveCatalogProduct(body);
    return NextResponse.json({ product });
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "SLUG_TAKEN") {
      return NextResponse.json(
        { error: "이미 사용 중인 상세 주소입니다." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "상품 정보를 저장하지 못했습니다." },
      { status: 400 }
    );
  }
}
