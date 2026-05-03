/* eslint-disable no-unused-vars */
import axios from "axios";
import { useState, useEffect } from "react";

const useGetCall = (url, method = "GET") => {
    const [data, setData] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            try {
                setLoading(true);

                const res = await axios({
                    url,
                    method
                });

                if (isMounted) {
                    setData(res.data);
                }

            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [url, method]);
    return { data, loading, error };
}
export default useGetCall;