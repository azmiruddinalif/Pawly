import type { ReactNode } from "react";
import type { BlockId } from "@/lib/blocks";
import { getHiddenBlocks } from "@/lib/content";

/** A page section the admin can hide from the dashboard (Page sections). */
export default async function Block({ id, children }: { id: BlockId; children: ReactNode }) {
  const hidden = await getHiddenBlocks();
  return hidden.includes(id) ? null : <>{children}</>;
}
