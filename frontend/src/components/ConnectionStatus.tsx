import { useEffect, useState } from "react";
import { checkHealth } from "@/lib/api";

export default function ConnectionStatus() {
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    checkHealth().then(setOk);
  }, []);

  return (
    <div className="text-xs text-gray-500">
      {ok === null ? "Checking..." : ok ? "Backend Connected" : "Backend Offline"}
    </div>
  );
}
