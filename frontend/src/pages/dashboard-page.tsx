import { ApplicationTable } from "@/components/application-table";
import { Navbar } from "@/components/navbar";
import { StatsCards } from "@/components/stats-card";
import { useApplications } from "@/hooks/useApplications";
import { useDashboardStats } from "@/hooks/useStats";
import type { APPLICATION } from "@/types/application";
import { useState } from "react";

export function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const {
    applications,
    page,
    setPage,
    totalPages,
    loading,
    error,
    updateApplication,
    addApplication,
    removeApplication,
  } = useApplications(searchTerm);
  const {
    stats,
    loading: statsLoad,
    refetch: refetchStats,
  } = useDashboardStats();

  const handleAdd = async () => {
    await addApplication();
    await refetchStats();
  };
  const handleDelete = async () => {
    await removeApplication();
    await refetchStats();
  };
  const handleUpdate = (appID: string, changes: Partial<APPLICATION>) => {
    updateApplication(appID, changes);
    refetchStats();
  };
  return (
    <>
      <Navbar
        addApplication={handleAdd}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <div className="p-15 flex flex-col gap-6">
        <div>
          <h2 className="mb-2 font-extrabold">Dashboard</h2>
          <p className="text-gray-500">
            Track and manage your active job search.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-20">
          {stats.map((stat) => (
            <StatsCards key={stat.label} stat={stat} loading={statsLoad} />
          ))}
        </div>
        {error ? (
          <p className="text-center text-red-500">
            Failed to load applications.
          </p>
        ) : (
          <ApplicationTable
            applications={applications}
            loading={loading}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            searchTerm={searchTerm}
            page={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        )}
      </div>
    </>
  );
}
