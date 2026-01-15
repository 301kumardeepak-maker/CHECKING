import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

export default function FeatureCard({ icon: Icon, title, description, href, className }) {
  const CardWrapper = href ? Link : "div";
  const props = href ? { to: href } : {};

  return (
    <CardWrapper
      {...props}
      className={cn(
        "group flex flex-col p-6 rounded-2xl bg-card card-shadow",
        "transition-all duration-300 hover:card-shadow-lg hover:-translate-y-1",
        href && "cursor-pointer",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary mb-4">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </CardWrapper>
  );
}
