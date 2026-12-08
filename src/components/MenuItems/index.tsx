import { Link } from "@tanstack/react-router";

interface MenuItem {
  label: string;
  href: string;
}

interface Menu {
  title: string;
  items: MenuItem[];
}

const styleItems: MenuItem[] = ["Casual", "Esporte", "Moderno", "Futurista"].map(
  (label) => ({ label, href: `/products/category/${label.toLowerCase()}` }),
);

const menus: Menu[] = [
  { title: "Masculino", items: styleItems },
  { title: "Feminino", items: styleItems },
  {
    title: "Outlet",
    items: [
      { label: "Masculino", href: "/products/category/masculino" },
      { label: "Feminino", href: "/products/category/feminino" },
    ],
  },
  {
    title: "Sobre",
    items: [
      { label: "Quem Somos", href: "/about" },
      { label: "Missão", href: "/about" },
    ],
  },
];

export const MenuItems = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-8">
      {menus.map(({ title, items }) => (
        <nav key={title}>
          <ul className="flex flex-col gap-4">
            <li>
              <p className="font-normal text-surface-alt text-xl">{title}</p>
            </li>
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="font-medium hover:text-text-tertiary transition-colors text-xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
  );
};
