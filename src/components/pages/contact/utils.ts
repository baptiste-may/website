import type { CollectionEntry } from "astro:content";
import { parseToRgba, readableColor } from "color2k";

type ContactLink = CollectionEntry<"contactLinks">["data"];

const isColor = (value: string) => {
  try {
    parseToRgba(value);
    return true;
  } catch {
    return false;
  }
};

const textColor = (link: ContactLink) =>
  isColor(link.background) ? readableColor(link.background) : "var(--color-base-content)";

export const maskStyle = (maskImage: string) =>
  [
    `mask-image: ${maskImage}`,
    `-webkit-mask-image: ${maskImage}`,
    "mask-repeat: no-repeat",
    "-webkit-mask-repeat: no-repeat",
    "mask-position: center",
    "-webkit-mask-position: center",
    "mask-size: contain",
    "-webkit-mask-size: contain",
    "background-color: currentColor",
  ].join("; ");

export const linkStyle = (link: ContactLink) =>
  [
    `border-color: ${link.border}`,
    `background-color: ${link.background}`,
    `color: ${textColor(link)}`,
  ].join("; ");
