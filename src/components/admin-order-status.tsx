"use client";

import { useState } from "react";
import { type OrderRecord, type OrderStatus } from "@/lib/order";

export function AdminOrderStatus({ order }: { order: OrderRecord }) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  const save = async () => {
    setPending(true);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json()) as { error?: string };
      setMessage(response.ok ? "상태를 저장했습니다." : data.error ?? "저장하지 못했습니다.");
    } catch {
      setMessage("저장하지 못했습니다.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={status}
        onChange={(event) => setStatus(event.target.value as OrderStatus)}
        className="border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.78rem] outline-none"
      >
        <option value="pending_payment">결제 대기</option>
        <option value="paid">결제 완료</option>
        <option value="cancelled">취소</option>
      </select>
      <button
        type="button"
        disabled={pending}
        onClick={() => void save()}
        className="bg-foreground px-4 py-2 text-[0.75rem] text-white disabled:opacity-40"
      >
        상태 저장
      </button>
      {message ? <p className="text-[0.75rem] text-[color:var(--muted)]">{message}</p> : null}
    </div>
  );
}
