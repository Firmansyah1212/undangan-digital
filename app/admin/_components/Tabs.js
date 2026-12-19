import Link from "next/link";

export default function Tabs({ id, active }) {
  const items = [
    ["detail", "Detail & media", `/admin/invitations/${id}`],
    ["rsvp", "RSVP & ucapan", `/admin/invitations/${id}/rsvp`],
    ["tamu", "Link tamu", `/admin/invitations/${id}/tamu`],
  ];
  return (
    <div className="ad-tabs">
      {items.map(([key, label, href]) => (
        <Link key={key} href={href} className={active === key ? "on" : ""}>
          {label}
        </Link>
      ))}
    </div>
  );
}
