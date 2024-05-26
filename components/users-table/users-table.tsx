import { getSearchBarTextState, isLoggedInState } from "@/store";
import { useRecoilState, useRecoilValue } from "recoil";
import { useEffect, useState } from "react";
import getAllUsersAction from "@/actions/get-all-users-action";
import BlockUserAction from "@/actions/block-user-action";
import DeleteUserAction from "@/actions/delete-user-action";

interface User {
  id: number;
  name: string | null;
  client_id: string;
  hashed_password: string;
  salt: string;
  created_at: Date;
  updated_at: Date;
  is_admin: boolean;
  is_blocked: boolean;
}

const UsersTableComp = () => {
  const searchString = useRecoilValue(getSearchBarTextState);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(isLoggedInState);
  const [users, setUsers] = useState<User[]>([]);
  setIsLoggedIn(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await getAllUsersAction();
      if (response.status === 200) {
        setUsers(response.data);
      } else {
        console.error("Failed to fetch users:", response);
      }
    };

    fetchUsers();
  }, []);

  const handleBlockUser = async (userId: number, isBlocked: boolean) => {
    const response = await BlockUserAction(userId, !isBlocked);
    if (response.status === 200) {
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === userId ? { ...user, is_blocked: !isBlocked } : user
        )
      );
    } else {
      console.error("Failed to block/unblock user:", response);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    const response = await DeleteUserAction(userId);
    if (response.status === 200) {
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
    } else {
      console.error("Failed to delete user:", response);
    }
  };

  return (
    <div className="relative overflow-auto">
      <table className="w-full">
        <thead className="sticky top-0 z-10 bg-[#1f2937] w-full">
          <tr>
            <th className="px-4 py-3 font-medium">Database ID</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Client ID</th>
            <th className="px-4 py-3 font-medium">Hashed Password</th>
            <th className="px-4 py-3 font-medium">Salt</th>
            <th className="px-4 py-3 font-medium">Created</th>
            <th className="px-4 py-3 font-medium">Updated</th>
            <th className="px-4 py-3 font-medium">Admin</th>
            <th className="px-4 py-3 font-medium">Block</th>
            <th className="px-4 py-3 font-medium">Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-4 py-3">{user.id}</td>
              <td className="px-4 py-3">{user.name}</td>
              <td className="px-4 py-3">{user.client_id}</td>
              <td className="px-4 py-3">{user.hashed_password}</td>
              <td className="px-4 py-3">{user.salt}</td>
              <td className="px-4 py-3">{user.created_at.toString()}</td>
              <td className="px-4 py-3">{user.updated_at.toString()}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-center">
                  {user.is_admin ? (
                    <div className="h-4 w-4 rounded-full bg-green-900" />
                  ) : (
                    <div className="h-4 w-4 rounded-full bg-red-900" />
                  )}
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  className="text-sky-500 hover:text-sky-300"
                  onClick={() => handleBlockUser(user.id, user.is_blocked)}
                >
                  {user.is_blocked ? "UNBLOCK" : "BLOCK"}
                </button>
              </td>
              <td className="px-4 py-3">
                <button
                  className="text-sky-500 hover:text-sky-300"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTableComp;
