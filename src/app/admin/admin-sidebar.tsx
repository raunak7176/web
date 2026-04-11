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
  <svg width="36" height="36" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="28" cy="28" r="27" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" />
    <path d="M18 29.5L27.3333 39L42 24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32 32L42 22L52 32" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="28" cy="20" r="4" fill="currentColor" />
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
