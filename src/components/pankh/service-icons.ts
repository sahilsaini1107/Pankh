import {
  Cable,
  CodeXml,
  Compass,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Keyed by service group. */
export const serviceIcons: Record<string, LucideIcon> = {
  automate: Workflow,
  connect: Cable,
  build: CodeXml,
  run: ShieldCheck,
  advise: Compass,
};
