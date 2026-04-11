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
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="TJI-grad-green-cyan" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
            <linearGradient id="TJI-grad-blue" x1="0.5" y1="1" x2="0.5" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
        </defs>
        <path d="M8 36 C18 52, 28 62, 28 62 L60 12" stroke="url(#TJI-grad-green-cyan)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 24 L60 12 L51 28" fill="url(#TJI-grad-green-cyan)" />
        <circle cx="33" cy="22" r="6" fill="url(#TJI-grad-blue)" />
        <path d="M24 36 L33 48 L42 36 L33 32Z" fill="url(#TJI-grad-blue)" />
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
