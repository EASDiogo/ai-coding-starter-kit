import { Badge } from "@/components/ui/badge";
import type { UserRole } from "@/lib/types";

const roleConfig: Record<UserRole, { label: string; className: string }> = {
  admin: {
    label: "Admin",
    className: "bg-red-100 text-red-800 border-red-200 hover:bg-red-100",
  },
  accountant: {
    label: "Accountant",
    className: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100",
  },
  client: {
    label: "Client",
    className: "bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-100",
  },
};

interface RoleBadgeProps {
  role: UserRole;
}

export function RoleBadge({ role }: RoleBadgeProps) {
  const config = roleConfig[role];
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
