import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  isActive: boolean;
}

export function StatusBadge({ isActive }: StatusBadgeProps) {
  return isActive ? (
    <Badge
      variant="outline"
      className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100"
    >
      Active
    </Badge>
  ) : (
    <Badge
      variant="outline"
      className="bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-100"
    >
      Inactive
    </Badge>
  );
}
