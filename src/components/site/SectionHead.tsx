import type { ReactNode } from "react";

/* kicker is accepted for old call sites but no longer rendered: the heading stands alone. */
interface SectionHeadProps {
  kicker?: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
  dark?: boolean;
}

export function SectionHead({ title, lead, action }: SectionHeadProps) {
  return (
    <div className="wrap" style={{ marginBottom: 48 }}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end lg:gap-12">
        <h2 className="m-display h-sec">{title}</h2>
        {lead ? <p className="lead">{lead}</p> : <span />}
        <div>{action}</div>
      </div>
    </div>
  );
}
