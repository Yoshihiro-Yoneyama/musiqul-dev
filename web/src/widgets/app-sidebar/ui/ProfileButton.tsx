"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { EditProfileDialog } from "@/features/save-profile";
import * as styles from "./AppSidebar.css";

export function ProfileButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={styles.navItem} onClick={() => setOpen(true)} aria-haspopup="dialog">
        プロフィール
      </button>
      <EditProfileDialog
        open={open}
        onClose={() => setOpen(false)}
        onSaved={() => {
          setOpen(false);
          router.refresh();
        }}
      />
    </>
  );
}
