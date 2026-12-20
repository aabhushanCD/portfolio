import type { CSSProperties } from "react";

function DiagramNode({
  title,
  rows,
}: {
  title: string;
  rows: { text: string; muted?: boolean }[];
}) {
  return (
    <div className="h-full rounded-[2px] border border-cobalt bg-paper">
      <p className="bg-cobalt px-3.5 py-2 font-sans text-sm font-semibold leading-[1.45] text-paper">
        {title}
      </p>
      <ul className="divide-y divide-line px-3.5 font-sans text-sm leading-[1.45]">
        {rows.map((row) => (
          <li
            key={row.text}
            className={`py-2.5 ${row.muted ? "text-ink-muted" : "text-ink"}`}
          >
            {row.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CambridgeDiagram() {
  return (
    <div
      data-motion="diagram"
      className="rounded-[2px] border border-line bg-surface p-4 sm:p-6"
    >
      <ol
        aria-label="CamBridge architecture: Android capture, transport, and Windows desktop"
        className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch md:gap-4"
      >
        <li
          className="diagram-stage"
          style={{ "--diagram-delay": "0ms" } as CSSProperties}
        >
          <DiagramNode
            title="Android phone"
            rows={[
              { text: "Kotlin app with live camera viewfinder" },
              { text: "Hardware H.264 encoding" },
              { text: "Resolution, frame rate, and camera controls" },
            ]}
          />
        </li>

        <li
          aria-hidden="true"
          className="diagram-stage flex items-center justify-center gap-2 md:flex-row"
          style={{ "--diagram-delay": "70ms" } as CSSProperties}
        >
          <span className="diagram-line hidden h-px flex-1 bg-cobalt md:block" />
          <span className="flex flex-col items-center gap-1.5 md:flex-row">
            <span className="text-center font-sans text-xs font-medium leading-[1.4] text-cobalt">
              USB, Wi-Fi or phone hotspot
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 rotate-90 text-cobalt md:rotate-0"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 12h15m-5-5 5 5-5 5" />
            </svg>
          </span>
          <span className="diagram-line diagram-line-end hidden h-px flex-1 bg-cobalt md:block" />
        </li>

        <li
          className="diagram-stage"
          style={{ "--diagram-delay": "140ms" } as CSSProperties}
        >
          <DiagramNode
            title="Windows desktop"
            rows={[
              { text: "Tauri 2 host with React and TypeScript UI" },
              { text: "Rust streaming and protocol core" },
              { text: "Fragmented MP4 recorder" },
              { text: "Virtual camera device (planned)", muted: true },
            ]}
          />
        </li>
      </ol>

      <dl className="diagram-notes mt-5 grid gap-2 border-t border-line pt-4 font-sans text-sm leading-[1.5] sm:grid-cols-2 sm:gap-6">
        <div>
          <dt className="font-semibold text-ink">Verified on a physical phone</dt>
          <dd className="text-ink-muted">
            1440×1080, about 30 fps, about 107 ms capture-to-preview.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Still in progress</dt>
          <dd className="text-ink-muted">
            Windows virtual-camera device and live audio monitoring.
          </dd>
        </div>
      </dl>
    </div>
  );
}
