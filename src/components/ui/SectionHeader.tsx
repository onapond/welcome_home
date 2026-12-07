import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeader({ label, title, align = "center", className }: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={cn(isCenter ? "text-center" : "text-left", className)}>
      <p className="text-xs font-semibold mb-3 text-primary">{label}</p>
      <h2 className="font-serif text-3xl font-bold text-primary">{title}</h2>
    </div>
  );
}
