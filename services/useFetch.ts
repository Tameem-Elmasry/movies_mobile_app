import formatError from "@/utils/errorFormatter";
import { useEffect, useState } from "react";

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const result = await fetchFunction();
            setData(result);
            return result;
        } catch (err) {
            setError(
                err instanceof Error
                    ? formatError(err)
                    : "An unknown error occurred"
            );
        } finally {
            setIsLoading(false);
        }
    };

    const reset = () => {
        setData(null);
        setIsLoading(false);
        setError(null);
    };

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []);

    return { data, isLoading, error, refetch: fetchData, reset };
};

export default useFetch;
