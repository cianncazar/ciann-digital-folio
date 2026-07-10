import type { IconType } from "react-icons";
import {
  SiGithub, SiLinkedin, SiX, SiInstagram, SiFacebook, SiYoutube,
  SiDribbble, SiBehance, SiFigma, SiDiscord, SiTiktok, SiMedium,
  SiDevdotto, SiCodepen, SiPinterest, SiTwitch, SiReddit, SiWhatsapp,
  SiTelegram, SiTwitter, SiStackoverflow, SiGitlab, SiNpm,
} from "react-icons/si";
import { FiMail, FiGlobe, FiLink } from "react-icons/fi";

const ICON_MAP: Record<string, IconType> = {
  github: SiGithub,
  gitlab: SiGitlab,
  linkedin: SiLinkedin,
  x: SiX,
  twitter: SiTwitter,
  instagram: SiInstagram,
  facebook: SiFacebook,
  youtube: SiYoutube,
  dribbble: SiDribbble,
  behance: SiBehance,
  figma: SiFigma,
  discord: SiDiscord,
  tiktok: SiTiktok,
  medium: SiMedium,
  "dev.to": SiDevdotto,
  devto: SiDevdotto,
  codepen: SiCodepen,
  pinterest: SiPinterest,
  twitch: SiTwitch,
  reddit: SiReddit,
  whatsapp: SiWhatsapp,
  telegram: SiTelegram,
  stackoverflow: SiStackoverflow,
  npm: SiNpm,
  email: FiMail,
  mail: FiMail,
  website: FiGlobe,
  portfolio: FiGlobe,
  link: FiLink,
};

export function getSocialIcon(label: string): IconType {
  const key = label.toLowerCase().trim();
  return ICON_MAP[key] ?? FiLink;
}
