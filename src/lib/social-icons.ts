import type { IconType } from "react-icons";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const icons: Record<string, IconType> = {
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  YouTube: FaYoutube,
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  X: FaXTwitter,
  Discord: FaDiscord,
  Telegram: FaTelegram,
  Website: FaGlobe,
};

export const socialPlatforms = Object.keys(icons);

export function getSocialIcon(platform: string) {
  return icons[platform] ?? FaGlobe;
}
