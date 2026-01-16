/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { useState } from "react";
import AddUserModal from "../AddUserModal/AddUserModal";
import EditUserModal from "../EditUserModal/EditUserModal";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";

export default function UsersControl() {
  const [openAddUserModal, setOpenAddUserModal] = useState(false);
  const [openEditUserModal, setOpenEditUserModal] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { deleteItem: deleteUser, data: users } = useCrud({
    queryKey: "users",
    endpoint: "/users",
    enabled: true,
  });

  const filteredUsers = users?.filter(
    (user: any) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {openEditUserModal && (
        <EditUserModal
          user={user}
          openEditUserModal={openEditUserModal}
          setOpenEditUserModal={setOpenEditUserModal}
        />
      )}
      {openAddUserModal && (
        <AddUserModal
          openAddUserModal={openAddUserModal}
          setOpenAddUserModal={setOpenAddUserModal}
        />
      )}
      <div className="flex flex-col gap-10 p-2">
        <div className="flex items-center justify-between">
          <SectionHeader
            title="المستخدمين"
            description="جميع المستخدمين في نظامنا"
          />
          <button
            onClick={() => setOpenAddUserModal(true)}
            className="bg-primary text-white px-6 py-3 cursor-pointer hover:bg-primary-hover rounded-xl transition-all font-bold shadow-lg shadow-primary/20"
          >
            إضافة مستخدم
          </button>
        </div>

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن اسم، بريد، شركة، أو دور..."
        />
        <div className="overflow-x-auto rounded-xl border border-border-light shadow-sm bg-surface">
          <table className="w-full border-collapse">
            <thead className="bg-surface-elevated">
              <tr>
                <th className="p-4 text-right text-sm font-semibold text-text-muted">
                  الاسم
                </th>
                <th className="p-4 text-right text-sm font-semibold text-text-muted">
                  البريد الإلكتروني
                </th>
                <th className="p-4 text-right text-sm font-semibold text-text-muted">
                  الشركة
                </th>
                <th className="p-4 text-right text-sm font-semibold text-text-muted">
                  الدور
                </th>
                <th className="p-4 text-center text-sm font-semibold text-text-muted">
                  الإجراءات
                </th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredUsers?.map((user: any) => (
                  <motion.tr
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={user.id}
                    className="border-t border-border-light/50 hover:bg-surface-hover/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-text font-bold">
                      {user.name}
                    </td>

                    <td className="p-4 text-sm text-text-muted break-all">
                      {user.email}
                    </td>
                    <td className="p-4 text-sm text-text-muted">
                      {user.company?.name ? (
                        <span className="px-2 py-1 bg-surface rounded-lg border border-border-light/30">
                          {user.company.name}
                        </span>
                      ) : (
                        <span className="text-text-muted/50 italic">
                          لا توجد شركة
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold
                              ${
                                user.role === "ADMIN" &&
                                "bg-primary/10 text-primary"
                              }
                              ${
                                user.role === "USER" &&
                                "bg-yellow-500/10 text-yellow-500"
                              }
                              ${
                                user.role === "SUPER_ADMIN" &&
                                "bg-orange-500/10 text-orange-500"
                              }
                    `}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setOpenEditUserModal(true);
                            setUser(user);
                          }}
                          disabled={user.role === "SUPER_ADMIN"}
                          className="px-4 py-2 text-sm font-medium rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white disabled:opacity-30 disabled:hover:bg-primary/10 disabled:hover:text-primary transition-all"
                        >
                          تعديل
                        </button>
                        <button
                          disabled={user.role === "SUPER_ADMIN"}
                          onClick={() => deleteUser(user.id)}
                          className="px-4 py-2 text-sm font-medium rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white disabled:opacity-30 disabled:hover:bg-red-500/10 disabled:hover:text-red-500 transition-all"
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
