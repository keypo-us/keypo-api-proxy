import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { getKeyDataByUser } from "../app/utils/key-utils";

export function ManageSecretsTab() {
  const { user } = usePrivy();
  const [data, setData] = useState<object[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.wallet?.address) return;
      setLoading(true);
      setError(null);
      try {
        const result = await getKeyDataByUser(user.wallet.address);
        setData(result);
      } catch {
        setError("Failed to fetch key data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user?.wallet?.address]);

  if (loading) return (
    <div className="flex items-center">
      Loading
      <span className="dot-ellipsis">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </div>
  );
  if (error) return <div>{error}</div>;
  if (!data) return <div>No data found.</div>;

  return (
    <pre className="text-left whitespace-pre-wrap break-all text-xs">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
 