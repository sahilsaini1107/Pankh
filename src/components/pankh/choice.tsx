import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Radix doesn't allow an empty item value.
const none = "none";

/** A dropdown that always has a selected option. */
export function Choice({
  value,
  onChange,
  options,
  className,
  align,
  ...trigger
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
  align?: "start" | "end";
  id?: string;
  "aria-label"?: string;
}) {
  return (
    <Select
      value={value || none}
      onValueChange={(v) => onChange(v === none ? "" : v)}
    >
      <SelectTrigger className={cn("choice", className)} {...trigger}>
        {/* Passing the label shows it before the page's scripts load. */}
        <SelectValue>
          {options.find((o) => o.value === value)?.label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent align={align}>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value || none}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
