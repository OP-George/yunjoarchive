import { NextResponse } from "next/server";
import {
  clearSessionCookie,
  hashPassword,
  isValidEmail,
  normalizeEmail,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { getCurrentUser } from "@/lib/session";
import {
  createUser,
  findUserByEmail,
  publicUser,
} from "@/lib/store";

type RouteContext = { params: Promise<{ slug: string[] }> };

function notFound() {
  return NextResponse.json({ error: "요청한 주소를 찾을 수 없습니다." }, { status: 404 });
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  if (slug.length === 1 && slug[0] === "me") {
    const user = await getCurrentUser();
    return NextResponse.json({ user });
  }
  return notFound();
}

export async function POST(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const action = slug.length === 1 ? slug[0] : "";

  if (action === "logout") {
    await clearSessionCookie();
    return NextResponse.json({ ok: true });
  }

  if (action === "login") {
    try {
      const body = (await request.json()) as { email?: string; password?: string };
      const email = normalizeEmail(body.email ?? "");
      const password = body.password ?? "";

      if (!isValidEmail(email) || !password) {
        return NextResponse.json(
          { error: "이메일과 비밀번호를 입력해 주세요." },
          { status: 400 }
        );
      }

      const user = await findUserByEmail(email);
      if (!user || !(await verifyPassword(password, user.passwordHash))) {
        return NextResponse.json(
          { error: "이메일 또는 비밀번호가 올바르지 않습니다." },
          { status: 401 }
        );
      }

      await setSessionCookie(user.id);
      return NextResponse.json({ user: publicUser(user) });
    } catch {
      return NextResponse.json(
        { error: "로그인을 처리하지 못했습니다." },
        { status: 500 }
      );
    }
  }

  if (action === "signup") {
    try {
      const body = (await request.json()) as {
        name?: string;
        email?: string;
        password?: string;
      };
      const name = body.name?.trim() ?? "";
      const email = normalizeEmail(body.email ?? "");
      const password = body.password ?? "";

      if (!name || !isValidEmail(email) || password.length < 8) {
        return NextResponse.json(
          { error: "이름, 이메일, 8자 이상 비밀번호를 입력해 주세요." },
          { status: 400 }
        );
      }

      if (await findUserByEmail(email)) {
        return NextResponse.json(
          { error: "이미 가입된 이메일입니다." },
          { status: 409 }
        );
      }

      const user = await createUser({
        email,
        name,
        passwordHash: await hashPassword(password),
      });
      await setSessionCookie(user.id);
      return NextResponse.json({ user: publicUser(user) });
    } catch (error) {
      if (error instanceof Error && error.message === "EMAIL_TAKEN") {
        return NextResponse.json(
          { error: "이미 가입된 이메일입니다." },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "회원가입을 처리하지 못했습니다." },
        { status: 500 }
      );
    }
  }

  return notFound();
}
