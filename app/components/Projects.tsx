"use client";
import { useRef, useState, useEffect } from "react";
import {
  ChevronDown,
  Gamepad2,
  ArrowUpRight,
  ArrowRight,
  Check,
  Receipt,
  CalendarDays,
  BookOpen,
  Users,
} from "lucide-react";
import Link from "next/link";
import { projects } from "../../lib/portfolio";
import BlurText from "./bits/BlurText";
import SpotlightCard from "./bits/SpotlightCard";
import WaveBackdrop from "./WaveBackdrop";
import { drawTown } from "../../lib/drawTown";
function money(cents: number) {
  return (
    "₱" +
    (cents / 100).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
function Expense() {
  const examples = [
    ["Lunch", "Food", 180],
    ["Bus fare", "Transport", 65],
    ["Printer paper", "Supplies", 300],
  ] as const;
  const [index, setIndex] = useState(0);
  const [name, category, cost] = examples[index];
  const [amount, setAmount] = useState(String(cost));
  return (
    <>
      <div className="steps">
        <Receipt />
        Message <ArrowRight /> Expense log
      </div>
      <div className="fields">
        <label>
          Expense
          <select
            value={index}
            onChange={(e) => {
              const n = Number(e.target.value);
              setIndex(n);
              setAmount(String(examples[n][2]));
            }}
          >
            {examples.map(([item], i) => (
              <option key={item} value={i}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <Amount value={amount} onChange={setAmount} />
      </div>
      <output>
        {valid(amount) ? (
          <>
            <span>
              “I spent {money(Math.round(+amount * 100))} on{" "}
              {name.toLowerCase()}.”
            </span>
            <span className="line">
              {category}
              <strong>{money(Math.round(+amount * 100))}</strong>
            </span>
          </>
        ) : (
          "Enter an amount above zero with up to two decimal places."
        )}
      </output>
    </>
  );
}
function valid(value: string) {
  return /^\d{1,7}(\.\d{1,2})?$/.test(value) && Number(value) > 0;
}
function Amount({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label>
      Amount (PHP)
      <input
        value={value}
        maxLength={10}
        inputMode="decimal"
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!valid(value)}
      />
    </label>
  );
}
function Scheduler() {
  const [ana, setAna] = useState("Morning"),
    [kai, setKai] = useState("Evening");
  const shifts = ["Morning", "Evening", "Either", "Off"];
  const available = [ana, kai];
  const team = ["Ana", "Kai"];
  const assigned = new Set<number>();
  return (
    <>
      <div className="steps">
        <CalendarDays />
        Availability <ArrowRight /> Shift plan
      </div>
      <div className="fields">
        {[setAna, setKai].map((set, i) => (
          <label key={team[i]}>
            {team[i]}
            <select value={available[i]} onChange={(e) => set(e.target.value)}>
              {shifts.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <output>
        {shifts.slice(0, 2).map((shift) => {
          let index = available.indexOf(shift);
          if (index === -1)
            index = available.findIndex(
              (a, i) => a === "Either" && !assigned.has(i),
            );
          assigned.add(index);
          return (
            <span key={shift} className="line">
              {shift}
              <strong className={index < 0 ? "missing" : ""}>
                {team[index] || "Uncovered"}
              </strong>
            </span>
          );
        })}
      </output>
    </>
  );
}
function Documents() {
  const questions = [
    ["When do we open?", "9 am on weekdays.", "Office hours, page 2"],
    [
      "How do I book a room?",
      "Use the team calendar.",
      "Meeting rooms, page 5",
    ],
    [
      "Can I bring a dog?",
      "The handbook doesn’t say.",
      "Ask the office manager before bringing a pet.",
    ],
  ];
  const [index, setIndex] = useState(0);
  return (
    <>
      <div className="steps">
        <BookOpen />
        Question <ArrowRight /> Source
      </div>
      <label>
        Ask the sample handbook
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {questions.map(([q], i) => (
            <option value={i} key={q}>
              {q}
            </option>
          ))}
        </select>
      </label>
      <output>
        {questions[index][1]}
        <small>{questions[index][2]}</small>
      </output>
    </>
  );
}
function Bills() {
  const [sum, setSum] = useState("100"),
    [count, setCount] = useState(3);
  const cents = Math.round(+sum * 100);
  return (
    <>
      <div className="steps">
        <Users />
        Shared bill <ArrowRight /> Balances
      </div>
      <div className="fields">
        <Amount value={sum} onChange={setSum} />
        <label>
          People
          <select value={count} onChange={(e) => setCount(+e.target.value)}>
            {[2, 3, 4].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <output>
        {valid(sum)
          ? ["Ana", "Kai", "Sam", "Lee"].slice(0, count).map((name, i) => (
              <span className="line" key={name}>
                {name}
                <strong>
                  {money(
                    Math.floor(cents / count) + (i < cents % count ? 1 : 0),
                  )}
                </strong>
              </span>
            ))
          : "Enter a positive amount with up to two decimal places."}
      </output>
    </>
  );
}
const tasks = [
  {
    type: "finance",
    label: "Log expenses",
    name: "CashDash.ai",
    text: "Turn a short message into an expense record. Pick an item and change its price to see how the expense gets categorized.",
    Preview: Expense,
    Icon: Receipt,
  },
  {
    type: "workflow",
    label: "Plan shifts",
    name: "HR Scheduler",
    text: "Give the scheduler two people’s availability. Try setting both to mornings and see which shift needs cover.",
    Preview: Scheduler,
    Icon: CalendarDays,
  },
  {
    type: "rag",
    label: "Ask a question",
    name: "Document Q&A",
    text: "Get answers with a reference to the source. This example uses a fictional office handbook so you can see what happens when a policy is missing.",
    Preview: Documents,
    Icon: BookOpen,
  },
  {
    type: "testing",
    label: "Split bills",
    name: "Household Bills",
    text: "See who owes what on a shared bill. Change the total or the number of people to check how the last cent gets divided.",
    Preview: Bills,
    Icon: Users,
  },
];
function Town({
  onChoose,
  visited,
  onReset,
}: {
  onChoose: (i: number) => void;
  visited: number[];
  onReset: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (ctx) drawTown(ctx);
  }, []);
  return (
    <details id="play">
      <summary>
        <Gamepad2 className="game" />
        Explore the projects in a miniature town <ChevronDown />
      </summary>
      <div className="atlas" id="map">
        <div className="island">
          <canvas
            aria-hidden="true"
            width="1440"
            height="1160"
            ref={canvas}
            id="world"
          />
          {tasks.map(({ name }, i) => (
            <button
              key={name}
              className={"place" + (visited.includes(i) ? " done" : "")}
              style={{
                left: [50, 20, 80, 50][i] + "%",
                top: [12, 35, 35, 54][i] + "%",
              }}
              aria-label={name + (visited.includes(i) ? ", visited" : "")}
              onClick={() => onChoose(i)}
            >
              {visited.includes(i) && <Check />}
              {name}
            </button>
          ))}
        </div>
        <div className="cap">
          <span>Pick a building to try a project.</span>
          <output>
            {visited.length === 4 ? "All 4 visited" : visited.length + " of 4"}
          </output>
          {visited.length > 0 && (
            <button id="reset" onClick={onReset}>
              Reset
            </button>
          )}
        </div>
      </div>
    </details>
  );
}
export function Projects({
  standalone = false,
}: { standalone?: boolean } = {}) {
  const [selected, setSelected] = useState(0);
  const [visited, setVisited] = useState<number[]>([]);
  const tabs = useRef<HTMLDivElement>(null);
  function choose(i: number) {
    setSelected(i);
    setVisited((old) => (old.includes(i) ? old : [...old, i]));
  }
  return (
    <section id="projects">
      <WaveBackdrop />
      <div className="wrap">
        <h2 aria-label="Try my projects">
          <BlurText
            text="Try my projects"
            animateBy="words"
            className="projectReveal"
            effect="focus"
            blur={4}
            direction="bottom"
            distance={10}
            delay={55}
            stepDuration={0.19}
          />
        </h2>
        <p>
          Log an expense, plan shifts or search a document. Each demo runs here
          with sample data.
        </p>
        <div
          className="tabs"
          ref={tabs}
          role="group"
          aria-label="Choose a task"
        >
          {tasks.map(({ label, Icon }, i) => (
            <button
              key={label}
              aria-pressed={selected === i}
              aria-controls={"demo-" + i}
              onClick={() => choose(i)}
            >
              <Icon aria-hidden /> {label}
            </button>
          ))}
        </div>
        {tasks.map(({ type, text, Preview }, i) => {
          const project = projects.find((p) => p.type === type);
          return (
            <article id={"demo-" + i} key={type} hidden={i !== selected}>
              <div>
                <h3>{project.title}</h3>
                <p>{text}</p>
                <details className="tech">
                  <summary>
                    Technical details <ChevronDown />
                  </summary>
                  <small>{project.description}</small>
                  <p>{project.tags.join(" · ")}</p>
                  <a
                    className="plain"
                    aria-label={"View " + project.title + " on GitHub"}
                    href={project.href}
                    target="_blank"
                    rel="noopener"
                  >
                    View code <ArrowUpRight />
                  </a>
                </details>
              </div>
              <SpotlightCard
                className="demo"
                spotlightColor="#ed2c15"
                intensity={0.08}
                borderGlow={0.58}
                spotlightSize={195}
                flare={false}
              >
                <Preview />
              </SpotlightCard>
            </article>
          );
        })}
        {!standalone && (
          <Link className="plain" href="/projects">
            View the full project gallery <ArrowRight />
          </Link>
        )}
        <Town
          visited={visited}
          onChoose={(i) => {
            choose(i);
            tabs.current
              .querySelectorAll("button")
              [i].focus({ preventScroll: true });
            tabs.current.scrollIntoView({ block: "start" });
          }}
          onReset={() => {
            setVisited([]);
            document.querySelector<HTMLButtonElement>(".place")?.focus();
          }}
        />
      </div>
    </section>
  );
}
