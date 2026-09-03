"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";

type IconComponent = LucideIcon | React.ComponentType<{ size?: number; className?: string }>;

type SocialLinkProps = {
  icon: IconComponent;
  href: string;
  label: string;
  external?: boolean;
};

export default function SocialLink({ icon: Icon, href, label, external = true }: SocialLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="social-link"
    >
      <Icon size={18} />
      <span className="social-tooltip" role="tooltip">
        {label}
      </span>
    </a>
  );
}
