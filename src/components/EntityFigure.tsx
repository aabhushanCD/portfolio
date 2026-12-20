import type { CSSProperties } from "react";
import { hero } from "@/content/portfolio";

type EntityNodeProps = {
  x: number;
  y: number;
  w: number;
  label: string;
  note?: string;
  delay?: number;
  noteSize?: number;
};

function EntityNode({
  x,
  y,
  w,
  label,
  note,
  delay = 0,
  noteSize = 13,
}: EntityNodeProps) {
  const h = note ? 50 : 26;

  return (
    <g
      className="entity-node"
      style={{ "--node-delay": `${delay}ms` } as CSSProperties}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill="var(--color-surface)"
        stroke="var(--color-cobalt)"
        strokeWidth={1.25}
      />
      <path
        d={`M${x + 2} ${y} H${x + w - 2} Q${x + w} ${y} ${x + w} ${y + 2} V${y + 26} H${x} V${y + 2} Q${x} ${y} ${x + 2} ${y} Z`}
        fill="var(--color-cobalt)"
      />
      {note && (
        <line
          x1={x}
          x2={x + w}
          y1={y + 26}
          y2={y + 26}
          stroke="var(--color-line)"
          strokeWidth={1}
        />
      )}
      <text
        x={x + 10}
        y={y + 18}
        className="font-sans"
        fontSize={15}
        fontWeight={600}
        fill="var(--color-paper)"
      >
        {label}
      </text>
      {note && (
        <text
          x={x + 10}
          y={y + 43}
          className="font-sans"
          fontSize={noteSize}
          fill="var(--color-ink-muted)"
        >
          {note}
        </text>
      )}
    </g>
  );
}

type Relation = {
  delay: 120 | 200 | 280;
  d: string;
  extras: string[];
};

function Relations({ relations }: { relations: Relation[] }) {
  return (
    <>
      {relations.map((relation) => (
        <g
          key={relation.d}
          fill="none"
          stroke="var(--color-cobalt)"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={
            { "--line-delay": `${relation.delay}ms` } as CSSProperties
          }
        >
          <path className="relation-line" pathLength={1} d={relation.d} />
          {relation.extras.map((d) => (
            <path key={d} className="relation-line" pathLength={1} d={d} />
          ))}
        </g>
      ))}
    </>
  );
}

const wideNodes: EntityNodeProps[] = [
  { x: 16, y: 213, w: 142, label: "user", note: "sign in" },
  { x: 222, y: 45, w: 144, label: "course", note: "video" },
  { x: 222, y: 213, w: 144, label: "room", note: "presence" },
  { x: 222, y: 381, w: 144, label: "post", note: "likes" },
  { x: 438, y: 22, w: 150, label: "quiz" },
  { x: 438, y: 92, w: 150, label: "discussion" },
  { x: 438, y: 225, w: 150, label: "message" },
  { x: 438, y: 393, w: 150, label: "comment" },
];

const wideRelations: Relation[] = [
  {
    delay: 120,
    d: "M158 238 H184 Q190 238 190 232 V76 Q190 70 196 70 H212",
    extras: [
      "M168 232 V244",
      "M212 70 L222 64",
      "M212 70 H222",
      "M212 70 L222 76",
    ],
  },
  {
    delay: 200,
    d: "M158 238 H212",
    extras: [
      "M168 232 V244",
      "M212 238 L222 232",
      "M212 238 H222",
      "M212 238 L222 244",
    ],
  },
  {
    delay: 280,
    d: "M158 238 H184 Q190 238 190 244 V400 Q190 406 196 406 H212",
    extras: [
      "M168 232 V244",
      "M212 406 L222 400",
      "M212 406 H222",
      "M212 406 L222 412",
    ],
  },
  {
    delay: 280,
    d: "M366 70 H388 Q394 70 394 64 V41 Q394 35 400 35 H428",
    extras: [
      "M376 64 V76",
      "M428 35 L438 29",
      "M428 35 H438",
      "M428 35 L438 41",
    ],
  },
  {
    delay: 280,
    d: "M366 70 H388 Q394 70 394 76 V99 Q394 105 400 105 H428",
    extras: [
      "M376 64 V76",
      "M428 105 L438 99",
      "M428 105 H438",
      "M428 105 L438 111",
    ],
  },
  {
    delay: 280,
    d: "M366 238 H428",
    extras: [
      "M376 232 V244",
      "M428 238 L438 232",
      "M428 238 H438",
      "M428 238 L438 244",
    ],
  },
  {
    delay: 280,
    d: "M366 406 H428",
    extras: [
      "M376 400 V412",
      "M428 406 L438 400",
      "M428 406 H438",
      "M428 406 L438 412",
    ],
  },
];

const tallNodes: EntityNodeProps[] = [
  { x: 8, y: 8, w: 136, label: "user", note: "sign in" },
  { x: 64, y: 104, w: 132, label: "course", note: "video" },
  { x: 44, y: 174, w: 124, label: "quiz" },
  { x: 180, y: 174, w: 128, label: "discussion" },
  { x: 64, y: 244, w: 132, label: "room", note: "presence" },
  { x: 94, y: 314, w: 132, label: "message" },
  { x: 64, y: 384, w: 132, label: "post", note: "likes" },
  { x: 94, y: 454, w: 132, label: "comment" },
];

const tallRelations: Relation[] = [
  {
    delay: 120,
    d: "M76 58 V70 Q76 76 70 76 H34 Q28 76 28 82 V123 Q28 129 34 129 H54",
    extras: [
      "M70 68 H82",
      "M54 129 L64 123",
      "M54 129 H64",
      "M54 129 L64 135",
    ],
  },
  {
    delay: 200,
    d: "M76 58 V70 Q76 76 70 76 H34 Q28 76 28 82 V263 Q28 269 34 269 H54",
    extras: [
      "M70 68 H82",
      "M54 269 L64 263",
      "M54 269 H64",
      "M54 269 L64 275",
    ],
  },
  {
    delay: 280,
    d: "M76 58 V70 Q76 76 70 76 H34 Q28 76 28 82 V403 Q28 409 34 409 H54",
    extras: [
      "M70 68 H82",
      "M54 409 L64 403",
      "M54 409 H64",
      "M54 409 L64 415",
    ],
  },
  {
    delay: 280,
    d: "M130 154 V160 H106 V166",
    extras: [
      "M124 160 H136",
      "M106 166 L100 174",
      "M106 166 V174",
      "M106 166 L112 174",
    ],
  },
  {
    delay: 280,
    d: "M130 154 V160 H244 V166",
    extras: [
      "M124 160 H136",
      "M244 166 L238 174",
      "M244 166 V174",
      "M244 166 L250 174",
    ],
  },
  {
    delay: 280,
    d: "M130 294 V306",
    extras: [
      "M124 300 H136",
      "M130 306 L124 314",
      "M130 306 V314",
      "M130 306 L136 314",
    ],
  },
  {
    delay: 280,
    d: "M130 434 V446",
    extras: [
      "M124 440 H136",
      "M130 446 L124 454",
      "M130 446 V454",
      "M130 446 L136 454",
    ],
  },
];

const description =
  "Entity sketch: a user has many courses, rooms, and posts; courses have quizzes and discussions; rooms have messages; posts have comments.";

export default function EntityFigure() {
  return (
    <figure data-motion="figure">
      <svg
        viewBox="0 0 620 470"
        role="img"
        aria-labelledby="entity-wide-title entity-wide-desc"
        className="hidden h-auto w-full md:block"
      >
        <title id="entity-wide-title">
          Entity sketch of the three projects
        </title>
        <desc id="entity-wide-desc">{description}</desc>
        <Relations relations={wideRelations} />
        {wideNodes.map((node, index) => (
          <EntityNode key={node.label} {...node} delay={220 + index * 35} />
        ))}
      </svg>

      <svg
        viewBox="0 0 340 490"
        role="img"
        aria-labelledby="entity-tall-title entity-tall-desc"
        className="block h-auto w-full max-w-[328px] md:hidden"
      >
        <title id="entity-tall-title">
          Entity sketch of the three projects
        </title>
        <desc id="entity-tall-desc">{description}</desc>
        <Relations relations={tallRelations} />
        {tallNodes.map((node, index) => (
          <EntityNode
            key={node.label}
            {...node}
            delay={220 + index * 35}
            noteSize={14.8}
          />
        ))}
      </svg>

      <figcaption className="mt-4 max-w-[52ch] font-sans text-sm leading-[1.45] text-ink-muted">
        <span className="font-semibold text-ink">{hero.captionLabel}</span>{" "}
        {hero.caption}
      </figcaption>
    </figure>
  );
}
