"use client";

import { useActionState, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { addProject, type AddState } from "./actions";

/** Nút + hộp thoại thêm website (lưu vào DB qua server action). */
export function AddProjectDialog() {
  const t = useTranslations("Projects");
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState<AddState, FormData>(
    addProject,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      setOpen(false);
      toast.success(t("saved"));
    }
  }, [state, t]);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" /> {t("add")}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("dialogTitle")}</DialogTitle>
          </DialogHeader>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label>{t("name")}</Label>
              <Input name="name" placeholder="My website" required />
            </div>
            <div className="space-y-2">
              <Label>{t("domain")}</Label>
              <Input name="domain" placeholder="example.com" required />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={pending}>
                {t("addButton")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
