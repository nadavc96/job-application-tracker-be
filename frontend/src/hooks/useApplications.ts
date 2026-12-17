import { getApplications } from "@/lib/api/applications";
import type { APPLICATION } from "@/types/application";
import { useCallback, useEffect, useState } from "react";

export function useApplications(search: string) {
  const [applications, setApplications] = useState<APPLICATION[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getApplications(page, debouncedSearch);
      setApplications(data.items);
      setTotal(data.total);
      setLimit(data.limit);
      setError(null);
    } catch {
      setError("Failed to load applications.");
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const addApplication = useCallback(async () => {
    if (page !== 1) setPage(1);
    else await fetchApplications();
  }, [page, fetchApplications]);

  const removeApplication = useCallback(async () => {
    if (applications.length === 1 && page > 1) setPage(page - 1);
    else await fetchApplications();
  }, [applications.length, page, fetchApplications]);

  const updateApplication = useCallback(
    (appID: string, changes: Partial<APPLICATION>) =>
      setApplications((prev) =>
        prev.map((a) => (a.appID === appID ? { ...a, ...changes } : a)),
      ),
    [],
  );

  return {
    applications,
    total,
    page,
    setPage,
    totalPages,
    loading,
    error,
    addApplication,
    removeApplication,
    updateApplication,
  };
}
