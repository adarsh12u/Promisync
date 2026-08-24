import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
};

function BaseIcon({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const icons: Record<string, (props: IconProps) => React.ReactNode> = {
  react: ({ className }) => (
    <BaseIcon className={className}>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        transform="rotate(120 12 12)"
      />
    </BaseIcon>
  ),
  nextjs: ({ className }) => (
    <BaseIcon className={className}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 7.5h1.8l5.7 8.2H17V7.5h-1.6v5.6L10.2 7.5H8V16.5H9.6V10.2L15 16.5"
        fill="currentColor"
      />
    </BaseIcon>
  ),
  typescript: ({ className }) => (
    <BaseIcon className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M7.2 10.2h9.6M12 10.2V17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </BaseIcon>
  ),
  tailwind: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M4.5 13c1.8-4.5 4.2-6.8 7.5-6.8 2.4 0 4 1.2 5.1 3.6 1-1.2 2.2-1.8 3.6-1.8 1.8 0 3.2 1.1 4.3 3.4-1.8 4.5-4.2 6.8-7.5 6.8-2.4 0-4-1.2-5.1-3.6-1 1.2-2.2 1.8-3.6 1.8-1.8 0-3.2-1.1-4.3-3.4Z"
        fill="currentColor"
        transform="scale(0.72) translate(4.5 4)"
      />
    </BaseIcon>
  ),
  nodejs: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M12 2.8 19.5 7v10L12 21.2 4.5 17V7L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M12 7.5v9M9.2 9.2 12 7.5l2.8 1.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </BaseIcon>
  ),
  nestjs: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M12 3.5c3.8 0 6.8 2.4 6.8 6.2 0 4.6-4.1 7.9-6.8 11-2.7-3.1-6.8-6.4-6.8-11 0-3.8 3-6.2 6.8-6.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="10" r="2" fill="currentColor" />
    </BaseIcon>
  ),
  express: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M4 12h16M7 8.5h7.5M7 15.5h10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </BaseIcon>
  ),
  api: ({ className }) => (
    <BaseIcon className={className}>
      <rect x="3.5" y="6" width="7" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <rect x="13.5" y="6" width="7" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </BaseIcon>
  ),
  graphql: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M12 4.2 19 8.2v7.6L12 19.8 5 15.8V8.2L12 4.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </BaseIcon>
  ),
  apple: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M15.2 5.2c-.8.9-2.1 1.5-3.2 1.4-.1-1.2.5-2.5 1.2-3.3.8-.9 2.2-1.5 3.3-1.5.1 1.3-.4 2.5-1.3 3.4ZM18.4 13.2c-.2-3 2.4-4.5 2.5-4.6-1.4-2-3.6-2.3-4.4-2.3-1.9-.2-3.6 1.1-4.5 1.1-.9 0-2.4-1.1-4-1-2 .1-3.9 1.2-4.9 3.1-2.1 3.7-.5 9.1 1.5 12.1 1 1.5 2.2 3.1 3.8 3 1.5-.1 2.1-1 4-1s2.4.9 4 .9 2.6-1.5 3.6-2.9c1.1-1.6 1.6-3.2 1.6-3.3-.1 0-3.1-1.2-3.2-5Z"
        fill="currentColor"
        transform="scale(0.78) translate(3.2 2)"
      />
    </BaseIcon>
  ),
  android: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M8 10.5h8v6.2a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-6.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M9.2 7.8 7.5 5.2M14.8 7.8 16.5 5.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8.5 9.2a3.5 3.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 12v3.5M17 12v3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </BaseIcon>
  ),
  postgres: ({ className }) => (
    <BaseIcon className={className}>
      <ellipse cx="12" cy="7" rx="6.5" ry="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M5.5 7v5.5c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3V7"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.5 12.5v4c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3v-4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </BaseIcon>
  ),
  mongodb: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M12 3.5c1.4 2 2.8 4.4 2.8 8.2 0 3.2-1.1 5.6-2.8 8.8-1.7-3.2-2.8-5.6-2.8-8.8 0-3.8 1.4-6.2 2.8-8.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M12 12.5v8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </BaseIcon>
  ),
  redis: ({ className }) => (
    <BaseIcon className={className}>
      <path d="M4 9.5 12 5.5l8 4-8 4-8-4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4 13.5 12 17.5l8-4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4 11.5 12 15.5l8-4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </BaseIcon>
  ),
  aws: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M6 15.5c1.8 1.5 4.4 2.5 7.4 2.5 2.4 0 4.6-.6 6.1-1.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8.5 8.5h2.2l1.1 4.2 1.2-4.2H15l-2.1 6.5h-2.1L8.5 8.5Z"
        fill="currentColor"
      />
    </BaseIcon>
  ),
  vercel: ({ className }) => (
    <BaseIcon className={className}>
      <path d="M12 4.5 20 18.5H4L12 4.5Z" fill="currentColor" />
    </BaseIcon>
  ),
  docker: ({ className }) => (
    <BaseIcon className={className}>
      <rect x="4" y="10" width="3.2" height="3.2" rx="0.4" stroke="currentColor" strokeWidth="1.2" />
      <rect x="8" y="10" width="3.2" height="3.2" rx="0.4" stroke="currentColor" strokeWidth="1.2" />
      <rect x="12" y="10" width="3.2" height="3.2" rx="0.4" stroke="currentColor" strokeWidth="1.2" />
      <rect x="8" y="6" width="3.2" height="3.2" rx="0.4" stroke="currentColor" strokeWidth="1.2" />
      <rect x="12" y="6" width="3.2" height="3.2" rx="0.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3.5 14.8h14.2c1.4 0 2.8-1.5 2.8-3.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </BaseIcon>
  ),
  cicd: ({ className }) => (
    <BaseIcon className={className}>
      <circle cx="6.5" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.5" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8.8 12h6.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14.5 10.2 16.8 12l-2.3 1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </BaseIcon>
  ),
  openai: ({ className }) => (
    <BaseIcon className={className}>
      <path
        d="M12 4.2c1.6-.9 3.6-.9 5.2 0v.1c1 1.7.7 3.8-.6 5.1L12 4.2Zm0 0L7.4 9.4C6.1 8.1 5.8 6 6.8 4.3c1.6-.9 3.6-.9 5.2 0Zm0 15.6c-1.6.9-3.6.9-5.2 0v-.1c-1-1.7-.7-3.8.6-5.1L12 19.8Zm0 0 4.6-5.2c1.3 1.3 1.6 3.4.6 5.1-1.6.9-3.6.9-5.2 0ZM4.8 8.7c0-1.8 1-3.4 2.6-4.3v.2C6.4 6.4 6.4 8.5 7.7 9.8L4.8 8.7Zm0 6.6 2.9-1.1c-1.3 1.3-1.3 3.4-.3 5.2-1.6-.9-2.6-2.5-2.6-4.1Zm14.4-6.6c0-1.6-1-3.2-2.6-4.1 1 1.8 1 3.9-.3 5.2l2.9-1.1Zm0 6.6c0 1.6-1 3.2-2.6 4.1 1-1.8 1-3.9.3-5.2l2.3 1.1Z"
        fill="currentColor"
      />
    </BaseIcon>
  ),
  llm: ({ className }) => (
    <BaseIcon className={className}>
      <rect x="4" y="5.5" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 10h8M8 13.5h5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </BaseIcon>
  ),
  agent: ({ className }) => (
    <BaseIcon className={className}>
      <circle cx="12" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.5 18.5c.9-2.8 2.9-4.2 5.5-4.2s4.6 1.4 5.5 4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="7.5" r="1.4" fill="currentColor" />
    </BaseIcon>
  ),
  automation: ({ className }) => (
    <BaseIcon className={className}>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.4 6.4l1.6 1.6M16 16l1.6 1.6M17.6 6.4 16 8M8 16l-1.6 1.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </BaseIcon>
  ),
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? icons.api;
  return <>{Icon({ className })}</>;
}
