import React from "react";
import { DiscordLogoIcon, GitHubLogoIcon } from "@radix-ui/react-icons";
import Image from "next/image";

const socialLinkClassName =
  "text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

const Footer = () => {
  return (
    <footer className="flex w-full flex-col items-center gap-5 border-t border-border bg-card/40 px-5 py-10 text-center">
      <Image
        src="/icon.png"
        alt="Crunchyplay logo"
        width={64}
        height={64}
        suppressHydrationWarning
      />
      <div className="flex items-center gap-5">
        <a
          href="https://github.com/Dovakiin0/Kitsune"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Kitsune on GitHub"
          className={socialLinkClassName}
        >
          <GitHubLogoIcon suppressHydrationWarning width="24" height="24" />
        </a>
        <a
          href="https://discord.gg/6yAJ3XDHTt"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Kitsune on Discord"
          className={socialLinkClassName}
        >
          <DiscordLogoIcon suppressHydrationWarning width="24" height="24" />
        </a>
      </div>
      <p className="max-w-md text-sm text-muted-foreground">
        Crunchyplay does not store any files on the server, we only link to the
        media which is hosted on 3rd party services.
      </p>
      <p className="text-sm text-muted-foreground">&copy; Crunchyplay</p>
    </footer>
  );
};

export default Footer;
