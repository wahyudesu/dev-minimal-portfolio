"use client";

import { useEffect } from "react";
import { registerPortfolioTools } from "@/lib/webmcp";

/** Exposes the portfolio's read-only facts to browser agents through WebMCP. */
export function AgentTools() {
  useEffect(() => registerPortfolioTools(), []);
  return null;
}
