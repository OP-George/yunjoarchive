import { getSessionUserId } from "@/lib/auth";
import { findUserById, publicUser } from "@/lib/store";

export async function getCurrentUser() {
  const userId = await getSessionUserId();
  if (!userId) return null;
  const user = await findUserById(userId);
  return user ? publicUser(user) : null;
}
