import { useEffect, useState } from "react";

// reusable hook to handling data fetching logic
function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                const result: T = await response.json();
                setData(result);
            } catch {
                setError("something went wrong");
            }
            finally {
                setLoading(false);
            }
        }
        fetchData()

    }, [url])
    return {data, loading, error};
}

export default useFetch;