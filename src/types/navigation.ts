export const drawerName = "navigation-drawer";

export type NavigationLink = {
  to: string;
  label: string;
  icon: string;
  hideLabel?: boolean;
  positionLeft?: boolean;
};

export const navigationLinks: NavigationLink[] = [
  { to: "/", label: "Accueil", icon: "home" },
  { to: "/jobs", label: "Expériences", icon: "case-minimalistic" },
  { to: "/projects", label: "Projets", icon: "telescope" },
  { to: "/contact", label: "Contact", icon: "pen", positionLeft: true },
  { to: "/info", label: "Informations", icon: "info-circle", hideLabel: true, positionLeft: true },
];
