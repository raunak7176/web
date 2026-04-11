"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Award,
  BookUser,
  KeySquare,
  GraduationCap,
  Users,
  Settings,
  LogOut,
  BookOpen,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/jobs", label: "Jobs", icon: Briefcase },
  { href: "/admin/results", label: "Results", icon: Award },
  { href: "/admin/admit-cards", label: "Admit Cards", icon: BookUser },
  { href: "/admin/answer-keys", label: "Answer Keys", icon: KeySquare },
  { href: "/admin/syllabus", label: "Syllabus", icon: BookOpen },
  { href: "/admin/other-exams", label: "Other Exams", icon: GraduationCap },
  { href: "/admin/users", label: "Users", icon: Users },
];

const TrueJobsLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="3" />
        <path d="M18 36L28 46L54 20" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <g stroke="currentColor" fill="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="32" cy="20" r="4" />
            <path d="M25 28L32 35" />
            <path d="M32 35L46 21" />
            <path d="M41 16L46 21L41 26" fill="none" />
        </g>
    </svg>
);


export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/admin" className="flex items-center gap-2">
          <TrueJobsLogo className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground">
            True Jobs Admin
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-grow">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href) && (item.href === "/admin" ? pathname === item.href : true)}
                  className="w-full justify-start"
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton className="w-full justify-start">
               <Settings className="h-5 w-5 mr-3" />
               <span>Settings</span>
             </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton className="w-full justify-start">
               <LogOut className="h-5 w-5 mr-3" />
               <span>Logout</span>
             </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
