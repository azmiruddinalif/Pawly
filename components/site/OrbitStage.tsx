import {
  Bird,
  Bone,
  Cat,
  Dog,
  Egg,
  Feather,
  Fish,
  PawPrint,
  Rabbit,
  Rat,
  Shell,
  Snail,
  Squirrel,
  Turtle,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/** Outer ring: the pets people keep. Inner ring: smaller companions and care details. */
const OUTER: LucideIcon[] = [Dog, Cat, Bird, Rabbit, Fish, Turtle, Rat, Squirrel];
const INNER: LucideIcon[] = [PawPrint, Snail, Feather, Bone, Shell, Egg];

function Ring({ icons, className }: { icons: LucideIcon[]; className: string }) {
  return (
    <div className={`orbit ${className}`}>
      {icons.map((Icon, i) => (
        <span key={i} className="orbit-item" style={{ "--a": `${(360 / icons.length) * i}deg` } as CSSProperties}>
          <span className="orbit-icon">
            <Icon size={22} strokeWidth={1.6} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** A phone at the centre of a soft circle, with pet icons orbiting around it. */
export default function OrbitStage({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="orbit-stage" data-rv="" suppressHydrationWarning>
      <div className="orbit-art" role="img" aria-label={label}>
        <div className="orbit-disc" />
        <Ring icons={OUTER} className="orbit-outer" />
        <Ring icons={INNER} className="orbit-inner" />
      </div>
      <div className="orbit-phone">{children}</div>
    </div>
  );
}
