"use client";

import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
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
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Website chính",
      domain: "centrank.com",
      keywords: 24,
      connected: true,
    },
  ]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");

  function addProject() {
    if (!name.trim() || !domain.trim())
      return toast.error("Nhập tên và tên miền");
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
    toast.success("Đã thêm website (demo — chưa lưu vào DB)");
  }

  return (
    <>
      <PageHeader
        title="Website"
        description="Quản lý các website bạn theo dõi. Mỗi website nối riêng với Google."
        action={
          <>
            <Button onClick={() => setOpen(true)}>
              <Plus className="size-4" /> Thêm website
            </Button>
            <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Thêm website mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Tên</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Website của tôi"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tên miền</Label>
                  <Input
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="example.com"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={addProject}>Thêm</Button>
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
                <span className="font-medium">{p.keywords}</span> từ khóa
              </div>
              {p.connected ? (
                <Badge className="bg-emerald-600">Đã nối Google</Badge>
              ) : (
                <Link href="/integrations">
                  <Badge variant="outline">Chưa nối</Badge>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
