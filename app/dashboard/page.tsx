import CreateNewUserButton from "@/components/create-new-user-button";
import UsersTable from "@/components/users-table";

const DashboardPage = () => {
  return (
    <main className="h-full flex flex-col items-center justify-center">
      <div className="h-full w-full flex flex-col  p-4 bg-[#0a192f] text-white">
        <h1 className="mb-4 text-3xl font-bold text-sky-400">Users</h1>
        <div className="flex justify-between mb-4">
          <div></div>
          <CreateNewUserButton />
        </div>
        <UsersTable />
      </div>
    </main>
  );
};

export default DashboardPage;
