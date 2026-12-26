import type { IconType } from "react-icons";
import {
  FaBookOpen,
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaFolderOpen,
  FaGear,
  FaGraduationCap,
  FaHouse,
  FaLink,
  FaScrewdriverWrench,
  FaUser,
  FaVideo,
} from "react-icons/fa6";

type NavigationItem = { label: string; href: string; icon: IconType };

export const navigation: { title: string; items: NavigationItem[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin", icon: FaHouse },
      { label: "Messages", href: "/admin/messages", icon: FaEnvelope },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Projects", href: "/admin/projects", icon: FaFolderOpen },
      { label: "Experience", href: "/admin/experience", icon: FaBriefcase },
      { label: "Skills", href: "/admin/skills", icon: FaCode },
      {
        label: "Services",
        href: "/admin/services",
        icon: FaScrewdriverWrench,
      },
      { label: "Education", href: "/admin/education", icon: FaGraduationCap },
      { label: "Courses", href: "/admin/courses", icon: FaBookOpen },
      { label: "Videos", href: "/admin/videos", icon: FaVideo },
    ],
  },
  {
    title: "Website",
    items: [
      { label: "Profile", href: "/admin/profile", icon: FaUser },
      { label: "Social links", href: "/admin/social-links", icon: FaLink },
      { label: "Settings", href: "/admin/settings", icon: FaGear },
    ],
  },
];
