import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Link/router nhận biết ngôn ngữ (tự thêm tiền tố locale khi cần). */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
