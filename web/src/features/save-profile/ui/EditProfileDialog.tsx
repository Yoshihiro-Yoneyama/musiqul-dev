"use client";

import { useEffect, useState } from "react";
import { fetchMe, type PlayerProfile } from "@/entities/player";
import { Dialog } from "@/shared/ui/dialog";
import { ErrorMessage } from "@/shared/ui/error-message";
import { ProfileForm } from "./ProfileForm";

type EditProfileDialogProps = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
};

/** Figma の Component 9（580:7635） */
export function EditProfileDialog({ open, onClose, onSaved }: EditProfileDialogProps) {
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetchMe(controller.signal)
      .then((me) => {
        setProfile(me.profile);
        setError(null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("プロフィールを読み込めませんでした。時間をおいて再度お試しください。");
      });
    return () => {
      controller.abort();
      setProfile(null);
    };
  }, [open]);

  return (
    <Dialog open={open} title="プロフィールの編集" onClose={onClose}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {profile && <ProfileForm initialProfile={profile} variant="dialog" onSaved={onSaved} onCancel={onClose} />}
    </Dialog>
  );
}
