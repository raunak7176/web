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
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="TJI-logo-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
        </defs>
        <path d="M25 50 L45 70 L85 30" stroke="url(#TJI-logo-grad)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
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
