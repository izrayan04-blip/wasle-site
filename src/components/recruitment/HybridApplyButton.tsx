"use client";

import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { applyProfile } from "./applyProfile";

export function HybridApplyButton() {
  return (
    <Button onClick={() => applyProfile("hybrid")} size="lg">
      Déposer une candidature libre <ArrowUpRight className="h-5 w-5" />
    </Button>
  );
}
