import { Loader2 } from "lucide-react";

export default function Spinner({ className = "" }) {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <Loader2 className="h-8 w-8 animate-spin text-green-600" />
    </div>
  );
}
