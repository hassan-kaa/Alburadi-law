import { createElement } from "react";
import { resolveIcon } from "@/lib/icons";
import type { LucideProps } from "lucide-react";

type Props = LucideProps & { name: string };

export default function DynamicIcon({ name, ...props }: Props) {
  return createElement(resolveIcon(name), props);
}
