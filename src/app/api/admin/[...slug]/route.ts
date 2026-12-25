import { NextResponse } from "next/server";
import {
  adminCredentialsConfigured,
  clearAdminCookie,
  isAdminRequest,
  setAdminCookie,
  verifyAdminLogin,
} from "@/lib/admin-auth";
import {
  getCatalog,
  getCatalogProduct,
  listProductPhotos,
  saveCatalogProduct,
  type ProductInput,
} from "@/lib/catalog";
import { type OrderStatus } from "@/lib/order";
import {
  deleteProductImage,
  findOrderById,
  listAllOrders,
  listUsers,
  saveProductImage,
  updateOrderStatus,
} from "@/lib/store";

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

const STATUSES: OrderStatus[] = ["pending_payment", "paid", "cancelled"];

type RouteContext = { params: Promise<{ slug: string[] }> };

function unauthorized() {
  return NextResponse.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
}

function notFound() {
  return NextResponse.json({ error: "요청한 주소를 찾을 수 없습니다." }, { status: 404 });
}

async function requireAdmin() {
  return (await isAdminRequest()) ? null : unauthorized();
}

function productSaveError(error: unknown) {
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

async function listCustomers() {
  const [users, orders] = await Promise.all([listUsers(), listAllOrders()]);
  const customers = users.map((user) => {
    const userOrders = orders.filter((order) => order.userId === user.id);
    return {
      ...user,
      orderCount: userOrders.length,
      lastOrderAt: userOrders[0]?.createdAt ?? null,
    };
  });

  const guests = orders
    .filter((order) => !order.userId)
    .reduce<
      {
        email: string;
        name: string;
        phone: string;
        orderCount: number;
        lastOrderAt: string;
      }[]
    >((list, order) => {
      const existing = list.find((item) => item.email === order.customer.email);
      if (existing) {
        existing.orderCount += 1;
        if (order.createdAt > existing.lastOrderAt) {
          existing.lastOrderAt = order.createdAt;
          existing.name = order.customer.name;
          existing.phone = order.customer.phone;
        }
        return list;
      }
      list.push({
        email: order.customer.email,
        name: order.customer.name,
        phone: order.customer.phone,
        orderCount: 1,
        lastOrderAt: order.createdAt,
      });
      return list;
    }, []);

  return NextResponse.json({ customers, guests });
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const [resource, id] = slug;

  if (resource === "me" && !id) {
    const denied = await requireAdmin();
    if (denied) return denied;
    return NextResponse.json({ admin: true });
  }

  const denied = await requireAdmin();
  if (denied) return denied;

  if (resource === "products" && !id) {
    const products = await getCatalog();
    return NextResponse.json({ products });
  }

  if (resource === "products" && id && slug[2] === "images") {
    const productId = Number(id);
    const product = Number.isInteger(productId)
      ? await getCatalogProduct(productId)
      : null;
    if (!product) {
      return NextResponse.json({ error: "상품을 찾을 수 없습니다." }, { status: 404 });
    }
    const images = await listProductPhotos(product);
    return NextResponse.json({ images });
  }

  if (resource === "orders" && !id) {
    const orders = await listAllOrders();
    return NextResponse.json({ orders });
  }

  if (resource === "orders" && id) {
    const order = await findOrderById(id);
    if (!order) {
      return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
    }
    return NextResponse.json({ order });
  }

  if (resource === "customers" && !id) {
    return listCustomers();
  }

  return notFound();
}

export async function POST(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const [resource, id] = slug;

  if (resource === "login" && !id) {
    try {
      if (!adminCredentialsConfigured()) {
        return NextResponse.json(
          { error: "관리자 계정이 설정되지 않았습니다." },
          { status: 500 }
        );
      }

      const body = (await request.json()) as { email?: string; password?: string };
      const email = body.email ?? "";
      const password = body.password ?? "";

      if (!email || !password) {
        return NextResponse.json(
          { error: "이메일과 비밀번호를 입력해 주세요." },
          { status: 400 }
        );
      }

      if (!verifyAdminLogin(email, password)) {
        return NextResponse.json(
          { error: "이메일 또는 비밀번호가 올바르지 않습니다." },
          { status: 401 }
        );
      }

      await setAdminCookie();
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { error: "로그인을 처리하지 못했습니다." },
        { status: 500 }
      );
    }
  }

  if (resource === "logout" && !id) {
    await clearAdminCookie();
    return NextResponse.json({ ok: true });
  }

  const denied = await requireAdmin();
  if (denied) return denied;

  if (resource === "products" && !id) {
    try {
      const body = (await request.json()) as ProductInput;
      const product = await saveCatalogProduct(body);
      return NextResponse.json({ product });
    } catch (error) {
      return productSaveError(error);
    }
  }

  if (resource === "products" && id && slug[2] === "images") {
    try {
      const productId = Number(id);
      const product = Number.isInteger(productId)
        ? await getCatalogProduct(productId)
        : null;
      if (!product) {
        return NextResponse.json({ error: "상품을 찾을 수 없습니다." }, { status: 404 });
      }

      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "사진 파일을 선택해 주세요." }, { status: 400 });
      }
      if (!IMAGE_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "jpg, png, webp 사진만 등록할 수 있습니다." },
          { status: 400 }
        );
      }
      if (file.size > MAX_IMAGE_BYTES) {
        return NextResponse.json(
          { error: "사진 용량은 4MB 이하로 올려 주세요." },
          { status: 400 }
        );
      }

      const bytes = Buffer.from(await file.arrayBuffer());
      const image = await saveProductImage({
        productId: product.id,
        mime: file.type,
        bytes,
      });

      let nextProduct = product;
      if (!product.imageName) {
        nextProduct = await saveCatalogProduct({
          ...product,
          imageName: `media:${image.id}`,
        });
      }

      return NextResponse.json({
        image: {
          id: image.id,
          src: `/media/${image.id}`,
          imageName: `media:${image.id}`,
          kind: "upload",
        },
        product: nextProduct,
      });
    } catch {
      return NextResponse.json(
        { error: "사진을 등록하지 못했습니다." },
        { status: 500 }
      );
    }
  }

  return notFound();
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { slug } = await params;
  const [resource, id] = slug;

  if (resource === "products" && id) {
    try {
      const productId = Number(id);
      if (!Number.isInteger(productId)) {
        return NextResponse.json({ error: "상품을 찾을 수 없습니다." }, { status: 404 });
      }

      const body = (await request.json()) as ProductInput;
      const product = await saveCatalogProduct({ ...body, id: productId });
      return NextResponse.json({ product });
    } catch (error) {
      return productSaveError(error);
    }
  }

  if (resource === "orders" && id) {
    const body = (await request.json()) as { status?: OrderStatus };
    if (!body.status || !STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "주문 상태를 확인해 주세요." }, { status: 400 });
    }

    const order = await updateOrderStatus(id, body.status);
    if (!order) {
      return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
    }
    return NextResponse.json({ order });
  }

  return notFound();
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { slug } = await params;
  const [resource, id] = slug;

  if (resource === "images" && id) {
    const deleted = await deleteProductImage(id);
    if (!deleted) {
      return NextResponse.json({ error: "사진을 찾을 수 없습니다." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  }

  return notFound();
}
