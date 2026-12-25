import { NextResponse } from "next/server";
import {
  hashPassword,
  isValidEmail,
  normalizeEmail,
  setSessionCookie,
} from "@/lib/auth";
import { createUser, findUserByEmail, publicUser } from "@/lib/store";

export async function POST(request: Request) {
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
