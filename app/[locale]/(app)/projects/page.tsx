"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Globe, Plus } from "lucide-react";

interface Project {
  id: string;
  name: string;
  domain: string;
  keywords: number;
  connected: boolean;
}

export default function ProjectsPage() {
  const t = useTranslations("Projects");
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: t("mainSite"),
      domain: "centrank.com",
      keywords: 24,
      connected: true,
    },
  ]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");

  function addProject() {
    if (!name.trim() || !domain.trim()) return toast.error(t("nameRequired"));
    setProjects((p) => [
      ...p,
      {
        id: String(Date.now()),
        name,
        domain,
        keywords: 0,
        connected: false,
      },
    ]);
    setName("");
    setDomain("");
    setOpen(false);
    toast.success(t("added"));
  }

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        action={
          <>
            <Button onClick={() => setOpen(true)}>
              <Plus className="size-4" /> {t("add")}
            </Button>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t("dialogTitle")}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t("name")}</Label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="My website"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("domain")}</Label>
                    <Input
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="example.com"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={addProject}>{t("addButton")}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Globe className="size-4 text-primary" />
                {p.name}
              </CardTitle>
              <div className="text-sm text-muted-foreground">{p.domain}</div>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div className="text-sm">
                <span className="font-medium">{p.keywords}</span> {t("keywords")}
              </div>
              {p.connected ? (
                <Badge className="bg-emerald-600">{t("connected")}</Badge>
              ) : (
                <Link href="/integrations">
                  <Badge variant="outline">{t("notConnected")}</Badge>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
