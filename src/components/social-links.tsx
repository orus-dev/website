import { Icon } from "./icon";

const profiles = [
  { name: "Instagram", href: "https://www.instagram.com/orusdev/" },
  { name: "GitHub", href: "https://github.com/orus-dev" },
];

export function SocialLinks() {
  return profiles.map(({ name, href }) => (
    <a
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 py-2 hover:text-primary"
    >
      {name}
      <Icon name="arrow" className="size-[17px] -rotate-45" />
    </a>
  ));
}
