import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Home, Inbox, Calendar } from "lucide-react";
import Logout from "@/HandleSignInUp/Logout";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export function AppSidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Logout();
    if (result.success) {
      setIsLoggedIn(false);
      if (isUser) {
        setIsUser?.(false);
      }
      if (isCompany) {
        setIsCompany?.(false);
      }
      navigate("/");
    } else {
      console.error("Sikertelen kijelentkezés:", result.message);
    }
  };
  // const handleCompanyLogout = async () => {
  //   const result = await LogoutCompany();
  //   if (result.success) {
  //     setIsLoggedIn(false);
  //     setIsCompany?.(false);
  //     //localStorage.setItem("isLoggedIn", "false");
  //     navigate("/");
  //   } else {
  //     console.error("Sikertelen kijelentkezés:", result.message);
  //   }
  // };
  const {
    isLoggedIn,
    setIsLoggedIn,
    isUser,
    isCompany,
    setIsUser,
    setIsCompany,
  } = useAuth();

  const items = [
    {
      title: "Kezdőlap",
      url: "/",
      icon: Home,
    },
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Calendar,
      showWhen: () => isUser || !isLoggedIn,
    },
    {
      title: "Dashboard",
      url: "/company/dashboard",
      icon: Calendar,
      showWhen: () => isLoggedIn && isCompany,
    },
    {
      title: "Adj új autót",
      url: "/dashboard/addcar",
      icon: Inbox,
      showWhen: () => isLoggedIn && isUser,
    },
    {
      title: "Ajanlat adas",
      url: "/company/dashboard/offer",
      icon: Inbox,
      showWhen: () => isLoggedIn && isCompany,
    },
    {
      title: "Bejelentkezés",
      url: "/login",
      icon: Inbox,
      showWhen: () => !isLoggedIn,
    },
    {
      title: "Ceg Bejelentkezés",
      url: "/loginCompany",
      icon: Inbox,
      showWhen: () => !isLoggedIn,
    },
    {
      title: "Kijelentkezés",
      action: handleLogout,
      icon: Inbox,
      showWhen: () => isLoggedIn && isUser,
    },
    {
      title: "Ceg kijelentkezés",
      action: handleLogout,
      icon: Inbox,
      showWhen: () => isLoggedIn && isCompany,
    },
  ];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menü</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items
                .filter((item) =>
                  typeof item.showWhen === "function" ? item.showWhen() : true
                )
                .map((item, index) => (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuButton asChild>
                      {item.action ? (
                        <button
                          onClick={item.action}
                          className="flex items-center gap-2 w-full text-left"
                        >
                          <item.icon className="w-4 h-4" />
                          {item.title}
                        </button>
                      ) : (
                        <a href={item.url} className="flex items-center gap-2">
                          <item.icon className="w-4 h-4" />
                          {item.title}
                        </a>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
