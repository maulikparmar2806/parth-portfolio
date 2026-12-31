"use client";

import { useState } from "react";
import { profile } from "../data/profile";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

function ChannelIcon({ kind }: { kind: "email" | "phone" | "linkedIn" }) {
  switch (kind) {
    case "email":
      return <MailIcon className="size-4.5" />;
    case "phone":
      return <PhoneIcon className="size-4.5" />;
    case "linkedIn":
      return <LinkedInIcon className="size-4.5" />;
  }
}

export function ContactChannels() {
  const { channels, copyLabel, copiedLabel } = profile.contact;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  }

  return (
    <address className="contact-channels">
      {Object.values(channels).map((channel) => {
        const isCopied = copiedKey === channel.key;
        const isExternal = channel.key === "linkedIn";

        return (
          <div className="channel-row" key={channel.key}>
            <a
              href={channel.href}
              className="channel-link"
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
            >
              <span className="channel-icon">
                <ChannelIcon kind={channel.key} />
              </span>
              <span className="channel-text">
                <span className="channel-title">{channel.title}</span>
                <span className="channel-value">{channel.label}</span>
              </span>
            </a>

            {channel.copyable ? (
              <button
                type="button"
                className="channel-copy"
                data-copied={isCopied ? "true" : "false"}
                onClick={() => copyValue(channel.key, channel.label)}
                aria-label={`${isCopied ? copiedLabel : copyLabel} ${channel.title}`}
              >
                {isCopied ? (
                  <>
                    <CheckIcon className="size-3.5" />
                    <span className="channel-copy-label">{copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-3.5" />
                    <span className="channel-copy-label">{copyLabel}</span>
                  </>
                )}
              </button>
            ) : (
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-arrow"
                aria-label={`Open ${channel.title}`}
              >
                <ArrowUpRightIcon className="size-4.5" />
              </a>
            )}
          </div>
        );
      })}
    </address>
  );
}
