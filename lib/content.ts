import {
  BriefcaseBusiness,
  CakeSlice,
  Coffee,
  Croissant,
  GlassWater,
  Grape,
  type LucideIcon,
} from "lucide-react";

export const contact = {
  name: "Muskau Café & Wine",
  type: "Kavárna, vinárna a bar v Brně-Králově Poli",
  address: "Palackého třída 3048/124, 612 00 Brno-Královo Pole",
  addressNote: "II. patro budovy Nové Semilasso",
  parking: "Veřejné parkoviště přímo v budově, vjezd z ulice Metodějova.",
  phone: "732 564 034",
  phoneHref: "tel:+420732564034",
  email: "muskaubrno@gmail.com",
  emailHref: "mailto:muskaubrno@gmail.com",
  hours: "Každý den 8:00-22:00",
  navigationHref:
    "https://www.google.com/maps/search/?api=1&query=Palack%C3%A9ho%20t%C5%99%C3%ADda%203048%2F124%2C%20Brno",
};

export const navItems = [
  { href: "#pribeh", label: "Příběh" },
  { href: "#menu", label: "Menu" },
  { href: "#vinoteka", label: "Vinotéka" },
  { href: "#akce", label: "Akce" },
  { href: "#kontakt", label: "Kontakt" },
];

export const images = {
  hero:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1800&auto=format&fit=crop",
  heroBg:
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=2200&auto=format&fit=crop",
  coffee:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
  brunch:
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop",
  wine:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1400&auto=format&fit=crop",
  interior:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1400&auto=format&fit=crop",
};

export const offerings: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Výběrová káva",
    description: "Ranní espresso, odpolední cappuccino i klidná chvilka u pracovního setkání.",
    icon: Coffee,
  },
  {
    title: "Brunch & snídaně",
    description: "Snídaně, brunch, quiche i tvarohové lívance pro pomalé i svižné dny.",
    icon: Croissant,
  },
  {
    title: "Domácí dezerty",
    description: "Zákusky, tiramisu a sladká domácí výroba, která patří ke kávě i vínu.",
    icon: CakeSlice,
  },
  {
    title: "Středomořské delikatesy",
    description: "Lehké chutě inspirované jižní Evropou, ideální k posezení a sdílení.",
    icon: GlassWater,
  },
  {
    title: "Vinotéka",
    description: "Desítky vín z Francie, Itálie, Španělska, Moravy i dalších vinařských zemí.",
    icon: Grape,
  },
  {
    title: "Akce na míru",
    description: "Uzavřené akce až pro 40 osob, od pracovních schůzek po rodinné oslavy.",
    icon: BriefcaseBusiness,
  },
];

export const reviews = [
  "Útulná kavárna s příjemným prostředím, kam se dobře chodí na klidné posezení.",
  "Hosté oceňují širokou nabídku vín, zákusků a snídaní v elegantním prostoru.",
  "Často se doporučuje tiramisu, tvarohové lívance a večerní sklenička vína.",
];
