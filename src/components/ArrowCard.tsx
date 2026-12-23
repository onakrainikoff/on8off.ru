import { formatDate, truncateText } from "@lib/utils"
import type { CollectionEntry } from "astro:content"

const collectionLabels: Record<string, string> = {
  blog: "Публикация",
  projects: "Проект",
  samples: "Пример",
}

type Props = {
  entry: CollectionEntry<"blog"> | CollectionEntry<"projects"> | CollectionEntry<"samples">
  pill?: boolean
}

export default function ArrowCard({ entry, pill }: Props) {

  const isExternal = Boolean(entry.data.externalUrl)
  const externalHost = entry.data.externalUrl
    ? new URL(entry.data.externalUrl).hostname.replace(/^www\./, "")
    : null
  const href = entry.data.externalUrl || `/${entry.collection}/${entry.slug}`

return (
  <a
    href={href}
    target={isExternal ? "_blank" : "_self"}
    rel={isExternal ? "noopener noreferrer" : undefined}
    class="group p-4 gap-3 flex items-center border rounded-lg hover:bg-black/5 hover:dark:bg-white/10 border-black/15 dark:border-white/20 transition-colors duration-300 ease-in-out"
  >
    <div class="w-full group-hover:text-black group-hover:dark:text-white blend">
      <div class="flex flex-wrap items-center gap-2">
        <div class="text-sm uppercase">
          {formatDate(entry.data.date)}
        </div>
        {externalHost && (
          <>
            <span>•</span>
            <span class="px-1.5 py-0.5 text-xs rounded bg-black/5 dark:bg-white/10 text-black/70 dark:text-white/70 lowercase">
              ↗ {externalHost}
            </span>
          </>
        )}
      </div>
      <div class="font-semibold mt-3 text-black dark:text-white line-clamp-2">
        {entry.data.title}
      </div>
      <div class="text-xs line-clamp-2">
        {entry.data.summary}
      </div>
      <ul class="flex flex-wrap mt-2 gap-1">
        {entry.data.tags.map((tag: string) => (
          <li class="text-xs uppercase py-0.5 px-1 rounded bg-black/5 dark:bg-white/10 text-black/75 dark:text-white/75">
            {tag}
          </li>
        ))}
      </ul>
    </div>
    <svg
      xmlns="http://w3.org"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={`stroke-current group-hover:stroke-black group-hover:dark:stroke-white ${
        isExternal ? "-rotate-45" : ""
      }`}
    >
      <line
        x1="5"
        y1="12"
        x2="19"
        y2="12"
        class="scale-x-0 group-hover:scale-x-100 translate-x-4 group-hover:translate-x-1 transition-all duration-300 ease-in-out"
      />
      <polyline
        points="12 5 19 12 12 19"
        class="translate-x-0 group-hover:translate-x-1 transition-all duration-300 ease-in-out"
      />
    </svg>
  </a>
)
}