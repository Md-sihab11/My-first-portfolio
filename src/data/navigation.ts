export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/#education" },
<<<<<<< HEAD
  // { label: "Articles", href: "/articles" },
  // { label: "Resources", href: "/resources" },
  // { label: "Study Abroad", href: "/study-abroad" },
=======
  { label: "Articles", href: "/articles" },
  { label: "Resources", href: "/resources" },
  { label: "Study Abroad", href: "/study-abroad" },
>>>>>>> a347ecbfb9bfa95b9db680de3e663782a7ee1a27
  { label: "Contact", href: "/contact" },
];

