"use client";

import { Alert, Dropdown, Modal, Pagination } from "antd";
import { MoreHorizontal } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import Reveal from "@/components/common/Reveal";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";
import type { UserProfileType } from "@/features/users/types/user.types";
import useScrollReveal from "@/hooks/useScrollReveal";

import useManagedUserEditor, {
  type ManagedUserEditDialog,
} from "../hooks/useManagedUserEditor";
import useManagedUsers from "../hooks/useManagedUsers";
import ManagedUsersSkeleton from "../skeleton/ManagedUsersSkeleton";
import ManagedUserDetailsDrawer from "./user-dialogs/ManagedUserDetailsDrawer";
import ManagedUserEditor from "./user-dialogs/ManagedUserEditor";
import ManagedUserMobileList from "./user-list/ManagedUserMobileList";
import ManagedUserTable from "./user-list/ManagedUserTable";
import ManagedUserToolbar from "./user-list/ManagedUserToolbar";

export default function ManagedUsersContent() {
  const {
    items,
    total,
    error,
    errorStatus,
    accessDenied,
    loading,
    hasLoadedOnce,
    pageIndex,
    pageSize,
    keyword,
    role,
    changePage,
    search,
    changeRole,
    retry,
  } = useManagedUsers();

  const editor = useManagedUserEditor((mode) => {
    if (mode === "delete" && items.length === 1 && pageIndex > 1) {
      changePage(pageIndex - 1);
      return;
    }

    retry();
  });

  const { ref: usersResultsRef, visible: usersResultsVisible } =
    useScrollReveal<HTMLDivElement>({
      threshold: 0,
      rootMargin: "0px 0px -16px 0px",
      once: true,
    });

  const { dialog } = editor;

  const editDialog: ManagedUserEditDialog | null =
    dialog?.mode === "create" || dialog?.mode === "edit" ? dialog : null;

  function renderUserActions(user: UserProfileType) {
    return (
      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{
          items: [
            { key: "details", label: "Chi tiết" },
            { key: "edit", label: "Chỉnh sửa" },
            { key: "delete", label: "Xóa người dùng", danger: true },
          ],
          onClick: ({ key }) => {
            if (key === "details" || key === "edit" || key === "delete") {
              editor.openDialog({ mode: key, user });
            }
          },
        }}
      >
        <AppButton
          type="text"
          htmlType="button"
          aria-label={`Thao tác với ${user.name}`}
          aria-haspopup="menu"
          icon={<MoreHorizontal size={18} aria-hidden="true" />}
          className="size-11! shrink-0"
        />
      </Dropdown>
    );
  }

  const listProps = {
    items,
    renderActions: renderUserActions,
  };

  if (!hasLoadedOnce) {
    return (
      <div ref={usersResultsRef} className="grid min-w-0 gap-4">
        <ManagedUsersSkeleton />
      </div>
    );
  }

  return (
    <div ref={usersResultsRef} className="grid min-w-0 gap-4">
      {!accessDenied && (
        <ManagedUserToolbar
          keyword={keyword}
          role={role}
          total={loading || error ? null : total}
          onSearch={search}
          onRoleChange={changeRole}
          onCreate={() => editor.openDialog({ mode: "create" })}
        />
      )}

      {loading ? (
        <ManagedUsersSkeleton resultsOnly />
      ) : error ? (
        <AdminErrorState message={error} status={errorStatus} onRetry={retry} />
      ) : (
        <Reveal
          animation="up"
          visible={usersResultsVisible}
          duration={0.35}
          from={{ opacity: 0, y: 12 }}
          className="min-w-0"
        >
          <div className="grid min-w-0 gap-4">
            <ManagedUserTable {...listProps} />
            <ManagedUserMobileList {...listProps} />

            {total > pageSize && (
              <nav
                aria-label="Phân trang danh sách người dùng"
                className="mt-2 flex justify-center sm:justify-end"
              >
                <Pagination
                  current={pageIndex}
                  pageSize={pageSize}
                  total={total}
                  showSizeChanger={false}
                  hideOnSinglePage
                  responsive
                  onChange={changePage}
                />
              </nav>
            )}
          </div>
        </Reveal>
      )}

      {!accessDenied && editDialog && (
        <ManagedUserEditor
          key={editDialog.mode === "create" ? "create" : editDialog.user.id}
          dialog={editDialog}
          pending={editor.pending}
          error={editor.error}
          onClose={editor.close}
          onSubmit={editor.submit}
        />
      )}

      <ManagedUserDetailsDrawer
        user={!accessDenied && dialog?.mode === "details" ? dialog.user : null}
        onClose={editor.close}
        onEdit={(user) => editor.openDialog({ mode: "edit", user })}
        onDelete={(user) => editor.openDialog({ mode: "delete", user })}
      />

      <Modal
        open={!accessDenied && dialog?.mode === "delete"}
        title="Xóa người dùng"
        okText="Xóa người dùng"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
        cancelButtonProps={{ disabled: editor.pending }}
        confirmLoading={editor.pending}
        closable={!editor.pending}
        keyboard={!editor.pending}
        mask={{ closable: !editor.pending }}
        wrapClassName="overscroll-y-contain"
        onCancel={editor.close}
        onOk={editor.confirmDelete}
      >
        {dialog?.mode === "delete" && (
          <>
            <p>
              Bạn có muốn xóa tài khoản <strong>{dialog.user.name}</strong>?
            </p>

            {editor.error && (
              <Alert type="error" showIcon title={editor.error} />
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
