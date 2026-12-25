import { NextResponse } from "next/server";
import { type CartItem } from "@/lib/cart";
import { type CheckoutInfo, type OrderRecord } from "@/lib/order";
import { getCatalog } from "@/lib/catalog";
import { getCurrentUser } from "@/lib/session";
import { site } from "@/lib/site";
import {
  createOrder,
  createOrderId,
  findOrderById,
  listOrdersByUser,
} from "@/lib/store";

type RouteContext = { params: Promise<{ id?: string[] }> };

function isCheckoutInfo(value: CheckoutInfo | undefined): value is CheckoutInfo {
  if (!value) return false;
  return Boolean(
    value.name?.trim() &&
      value.phone?.trim() &&
      value.email?.trim() &&
      value.postalCode?.trim() &&
      value.address?.trim() &&
      value.addressDetail?.trim()
  );
}

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }

  const { id } = await params;
  if (!id || id.length === 0) {
    const orders = await listOrdersByUser(user.id);
    return NextResponse.json({ orders });
  }

  if (id.length !== 1) {
    return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
  }

  const order = await findOrderById(id[0]);
  if (!order || order.userId !== user.id) {
    return NextResponse.json({ error: "주문을 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({ order });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { id } = await params;
  if (id && id.length > 0) {
    return NextResponse.json({ error: "요청한 주소를 찾을 수 없습니다." }, { status: 404 });
  }

  try {
    const body = (await request.json()) as {
      items?: CartItem[];
      customer?: CheckoutInfo;
    };
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0 || !isCheckoutInfo(body.customer)) {
      return NextResponse.json(
        { error: "주문 상품과 배송 정보를 확인해 주세요." },
        { status: 400 }
      );
    }

    const catalog = await getCatalog();
    const normalized: CartItem[] = [];

    for (const item of items) {
      const product = catalog.find((entry) => entry.id === item.id);
      if (!product || product.hidden || product.price == null || product.soldOut) {
        return NextResponse.json(
          { error: "주문할 수 없는 상품이 있습니다." },
          { status: 400 }
        );
      }
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return NextResponse.json(
          { error: "수량을 확인해 주세요." },
          { status: 400 }
        );
      }
      normalized.push({
        id: product.id,
        title: product.title,
        detailSlug: product.detailSlug,
        imageSrc: product.imageSrc,
        price: product.price,
        quantity,
      });
    }

    const subtotal = normalized.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shipping =
      subtotal >= site.shipping.freeThreshold ? 0 : site.shipping.fee;
    const user = await getCurrentUser();

    const order: OrderRecord = {
      id: createOrderId(),
      userId: user?.id ?? null,
      status: "pending_payment",
      items: normalized,
      customer: {
        name: body.customer.name.trim(),
        phone: body.customer.phone.trim(),
        email: body.customer.email.trim(),
        postalCode: body.customer.postalCode.trim(),
        address: body.customer.address.trim(),
        addressDetail: body.customer.addressDetail.trim(),
        memo: body.customer.memo?.trim() ?? "",
      },
      subtotal,
      shipping,
      total: subtotal + shipping,
      createdAt: new Date().toISOString(),
    };

    await createOrder(order);
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "주문을 저장하지 못했습니다." },
      { status: 500 }
    );
  }
}
