import { Bird, Cat, Dog, Fish, PawPrint, Rabbit, Turtle, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  dog: Dog,
  cat: Cat,
  bird: Bird,
  rabbit: Rabbit,
  fish: Fish,
  turtle: Turtle,
};

type Props = {
  kind: string;
  size?: number;
  color?: string;
};

/** Clean line icon for a pet species. */
export default function PetIcon({ kind, size = 32, color = "#2B6B63" }: Props) {
  const Icon = ICONS[kind] ?? PawPrint;
  return (
    <Icon
      size={size}
      color={color}
      strokeWidth={size >= 40 ? 1.4 : 1.7}
      role="img"
      aria-label={kind}
      style={{ display: "block", flex: "none" }}
    />
  );
}
