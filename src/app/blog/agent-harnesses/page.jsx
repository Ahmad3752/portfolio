import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";
import { JsonLd, blogPostingJsonLd } from "@/lib/seo";

const post = posts.find((p) => p.slug === "agent-harnesses");

const TALK_URL = "https://www.youtube.com/watch?v=hUCn9ZnXujQ";
const CACHING_DOCS = "https://platform.claude.com/docs/en/build-with-claude/prompt-caching";
const PRICING_DOCS = "https://platform.claude.com/docs/en/about-claude/pricing";
const COMPACTION_DOCS = "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold";

// This post has no images of its own yet, so link previews use the profile photo.
const SHARE_IMAGE = "/Ahmad_ali_profile.png";

export const metadata = {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        url: `/blog/${post.slug}`,
        siteName: "Ahmad Ali Javed",
        publishedTime: post.date,
        authors: ["Ahmad Ali Javed"],
        images: [SHARE_IMAGE],
    },
};

const buildOrder = [
    ["1", "No memory after a restart; cannot see the repo", "A read_file tool and an agent loop", "tools.ts, agent.ts"],
    ["2", "Cannot create or edit files", "A tool registry with read, list, write and shell tools", "coding.ts"],
    ["3", "Rewrites and deletes files with no approval step", "A usage budget and an approval gate", "guardrails.ts"],
    ["4", "Every request re-processes the whole history", "Caching, compaction, tool-result limits, cost logging", "context.ts"],
    ["5", "Long jobs fail in one conversation", "Phases run by fresh subagents", "phases.ts"],
    ["6", "Tied to one provider", "A local model through Ollama", "environment variable"],
    ["7", "Tied to coding", "Browser tools swapped in", "browser.ts"],
    ["8", "Running it yourself", "A hosted alternative for comparison", "managed.ts"],
];

// 120 steps, each right 99% of the time.
// One loop: 0.99^120. Phases: 10 of 12 steps, one retry each: (1 - (1 - 0.99^12)^2)^10.
const successRates = [
    { name: "10 phases of 12 steps, one retry each", value: 88, ours: true },
    { name: "One long loop", value: 30 },
];

const buildOrBuy = [
    ["Tool registry", "The loop itself"],
    ["Approval gates", "Surviving crashes and network failures"],
    ["Phases and subagents for your workflows", "Durable execution, e.g. Temporal, Inngest, Restate"],
    ["Budgets and checkpoints", "Someone accountable if it loses money"],
];

const checklist = [
    "Agent loop that answers every tool call",
    "Tool registry with name, description, schema and execute",
    "Step and token budget",
    "Approval gate and sandbox for risky actions",
    "Tool-result size cap",
    "Prompt caching and per-call cost log",
    "Compaction threshold set for your model’s pricing",
    "Phases with fresh context for long jobs",
    "Evals before real users",
];

const skeleton = `async function runAgent(messages: any[]) {
  while (true) {
    budget.check(); // e.g. 25 steps, 300k tokens
    const res = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      messages,
      tools: tools.map(({ execute, ...schema }) => schema),
      cache_control: { type: "ephemeral" },
      betas: ["compact-2026-01-12"],
      context_management: { edits: [{
        type: "compact_20260112",
        trigger: { type: "input_tokens", value: 90000 },
      }] },
    });
    // Sum usage.iterations: the top-level totals leave out compaction.
    // Include cache read and write tokens.
    budget.count(res.usage);
    messages.push({ role: "assistant", content: res.content });
    if (res.stop_reason !== "tool_use") return res;

    const results = [];
    for (const call of res.content) {
      if (call.type !== "tool_use") continue;
      const base = { type: "tool_result", tool_use_id: call.id };
      try {
        // runTool asks for approval before risky tools
        results.push({ ...base, content: fit(await runTool(call)) });
      } catch (e) {
        results.push({ ...base, content: String(e), is_error: true });
      }
    }
    messages.push({ role: "user", content: results });
  }
}`;

function Ext({ href, children }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    );
}

export default function AgentHarnesses() {
    return (
        <main className="blog-wrap">
            <JsonLd data={blogPostingJsonLd(post, SHARE_IMAGE)} />
            <nav className="blog-nav" aria-label="Blog">
                <Link href="/blog">← All posts</Link>
                <span className="blog-nav-end">
                    <Link href="/">Portfolio</Link>
                    <BlogThemeToggle />
                </span>
            </nav>

            <article>
                <header className="post-header">
                    <p className="blog-meta">
                        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
                    </p>
                    <h1 className="post-h1">{post.title}</h1>
                    <p className="post-dek">
                        A language model can’t open a file, remember yesterday or stop itself from overspending. The
                        code around it does all that. Here is how to build that code one layer at a time, and where I’d
                        be careful.
                    </p>
                    <ul className="blog-tags" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </header>

                <div className="post">
                    <p className="lead">
                        The model only generates text. <strong>The harness does everything else:</strong> it runs tools,
                        manages context and enforces guardrails.
                    </p>

                    <h2>Core ideas</h2>
                    <ul className="cs-lessons">
                        <li><strong>It is a loop around a loop.</strong> The outer loop takes user input. The inner agent loop calls the model, runs tools and repeats until the model stops asking for tools.</li>
                        <li><strong>Three parts.</strong> Tools, context primitives and guardrails. Everything else in a harness is one of these.</li>
                        <li><strong>Harnesses are domain-specific.</strong> Coding, browser use and finance each need their own tools and rules. Chat apps are general-purpose harnesses.</li>
                        <li><strong>Engineer against pain.</strong> Hit a real constraint, then build the fix for it.</li>
                    </ul>
                    <p>Without a good harness, three things go wrong:</p>
                    <ul className="blind">
                        <li><span className="k">It forgets</span> A quick test is a “canary”: tell the model to start every reply with a fixed word, and notice when it stops.</li>
                        <li><span className="k">It runs away</span> It loops, and keeps spending money.</li>
                        <li><span className="k">It oversteps</span> It acts without permission, for example deleting a file you asked it to clean up.</li>
                    </ul>

                    <h2>Build order</h2>
                    <p>
                        Start from about ten lines of TypeScript in <code>harness.ts</code> (read input, call the model,
                        print) and add one layer each time it fails. A cheap model such as Claude Haiku 5.5 is enough to
                        learn on.
                    </p>
                    <div className="table-wrap">
                        <table className="results">
                            <caption className="sr-only">What fails at each step, what to add, and in which file</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Step</th>
                                    <th scope="col">What fails</th>
                                    <th scope="col">What to add</th>
                                    <th scope="col">File</th>
                                </tr>
                            </thead>
                            <tbody>
                                {buildOrder.map(([step, failed, added, file]) => (
                                    <tr key={step}>
                                        <th scope="row">{step}</th>
                                        <td>{failed}</td>
                                        <td>{added}</td>
                                        <td>{file}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="bridge">
                        <p className="lbl">Under the hood</p>
                        <p style={{ margin: 0 }}>
                            From here on it gets technical: each layer in turn, what to build or buy, and a starter
                            skeleton.
                        </p>
                    </div>

                    <h2>Tools</h2>
                    <ul className="cs-lessons">
                        <li>Define each tool in one place: name, description, arguments, execute. Keep them in an array and look them up by name. Throw if the name is unknown.</li>
                        <li><strong>The model never runs code.</strong> It sees names, descriptions and argument schemas, then returns the tool it wants and the arguments. The harness executes.</li>
                        <li>Every tool call must be answered by a tool result in the very next message.</li>
                        <li>The loop ends when the stop reason is anything other than tool use.</li>
                        <li>Better tools change behaviour. Give an agent a write tool and it starts offering to create files, such as <code>AGENTS.md</code>, on its own.</li>
                    </ul>

                    <h2>Guardrails</h2>
                    <ul className="cs-lessons">
                        <li><strong>Budget:</strong> a hard cap per task, for example 25 steps and 300k tokens (input plus output). Reset the counters when a task starts.</li>
                        <li><strong>Gate:</strong> a list of risky tools that need your approval before they run.</li>
                        <li><strong>Refusals teach the model.</strong> A denied call returns a tool result saying the person said no, and to ask them what to do instead.</li>
                        <li><strong>Irreversible actions always go back to the user,</strong> such as deleting <code>.git</code>, moving money or using credentials.</li>
                    </ul>

                    <h2>Context management</h2>
                    <ul className="cs-lessons">
                        <li><strong>Cap tool results.</strong> A single tool can dump megabytes. If a result is too long, cut it and tell the model to ask for a smaller part.</li>
                        <li><strong>Cache the prompt prefix</strong> with <code>cache_control: ephemeral</code>. On Haiku 5.5 a cached token costs a tenth of a normal input token.</li>
                        <li><strong>Compact early.</strong> On Haiku 5.5, trigger at about 90k input tokens, because the price rises 5× above 100k. A 1M-token window is not a reason to wait until 900k.</li>
                        <li><strong>Print the cost of every call</strong> so you can see what caching saves.</li>
                    </ul>

                    <h2>Long tasks: phases and subagents</h2>
                    <p>
                        A lead agent plans the parts and hands each one to a <code>run_phase</code> tool. Each phase
                        starts with a clean context, does one job and ends with a note. The lead checks each note before
                        starting the next, then combines the results.
                    </p>
                    <figure className="bars" aria-labelledby="phases-cap">
                        <ul>
                            {successRates.map((row) => (
                                <li key={row.name} className={row.ours ? "ours" : undefined}>
                                    <span className="name">{row.name}</span>
                                    <span className="v">{row.value}%</span>
                                    <span className="track" aria-hidden="true">
                                        <span className="fill" style={{ width: `${row.value}%` }} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <figcaption id="phases-cap" className="post-cap">
                            Chance of finishing a 120-step job when each step works 99% of the time. This is a calculation,
                            not a benchmark.
                        </figcaption>
                    </figure>
                    <p>
                        The arithmetic is simple. If every step works 99% of the time, a 120-step loop finishes
                        0.99<sup>120</sup> of the time, about 30%. Nearly every step is right and the job still usually
                        fails. Split it into ten phases of 12 steps, let each phase retry once, and it finishes about 88%
                        of the time. That assumes steps fail independently and the lead notices a failed phase.
                    </p>

                    <h2>Swapping models and domains</h2>
                    <p>
                        The loop isn’t tied to one model. Through Ollama, the same harness can run a small local model
                        such as IBM’s Granite 4 tiny offline, though expect it to be noticeably weaker. To move from
                        coding to web browsing, replace the tools (workspace, navigate, read text, extract, act) and the
                        guardrails. The loop, context handling and caching stay.
                    </p>

                    <h2>Build or buy</h2>
                    <p>
                        Managed services such as Claude Managed Agents run the loop, compaction and sandbox on their
                        servers.
                    </p>
                    <div className="table-wrap">
                        <table className="results">
                            <caption className="sr-only">Which parts of a harness to build and which to buy</caption>
                            <thead>
                                <tr>
                                    <th scope="col" style={{ width: "50%" }}>Build: it encodes your business</th>
                                    <th scope="col">Buy: it is about durability</th>
                                </tr>
                            </thead>
                            <tbody>
                                {buildOrBuy.map(([build, buy]) => (
                                    <tr key={build}>
                                        <td>{build}</td>
                                        <td>{buy}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h2>Takeaways</h2>
                    <ul className="cs-lessons">
                        <li>You don’t always need a bigger model. Try a better harness around a cheap one first.</li>
                        <li>Know when to compact.</li>
                        <li>Yield to the user before anything that cannot be undone.</li>
                        <li>Your product is your domain rules; the harness serves them.</li>
                        <li>Write evals before the harness reaches users.</li>
                        <li>You can build this yourself instead of only using one.</li>
                    </ul>

                    <h2>Where to be careful</h2>
                    <ul className="cs-lessons">
                        <li><strong>Caching still sends everything.</strong> It doesn’t replace resending the history. Each request carries the full prompt, and the API reuses the processed prefix, which must match exactly. The default lifetime is 5 minutes (<Ext href={CACHING_DOCS}>prompt caching docs</Ext>).</li>
                        <li><strong>The 5× price step is real.</strong> Haiku 5.5 input is $0.10 per million tokens for prompts up to 100k and $0.50 above it. Cached tokens count towards that 100k (<Ext href={PRICING_DOCS}>pricing docs</Ext>).</li>
                        <li><strong>Compaction is a beta feature.</strong> The strategy is <code>compact_20260112</code> (<Ext href={COMPACTION_DOCS}>compaction docs</Ext>).</li>
                        <li><strong>A name-based gate is weak.</strong> One shell tool can do anything. Add a sandbox, path limits and command checks, and default unknown tools to “ask”.</li>
                    </ul>

                    <h2>Starter skeleton</h2>
                    <p>
                        This is a sketch of the agent loop, and I have not run it. <code>client</code>,{" "}
                        <code>MODEL</code>, <code>tools</code>, <code>runTool</code>, <code>fit</code> and{" "}
                        <code>budget</code> are yours to define.
                    </p>
                    <p className="code-label">agent.ts</p>
                    <pre tabIndex={0} aria-label="Agent loop skeleton in TypeScript">{skeleton}</pre>
                    <p>Check that your model supports compaction before relying on it.</p>

                    <h2>Build checklist</h2>
                    <div className="callout">
                        <ol>
                            {checklist.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ol>
                    </div>
                </div>

                <footer className="post-foot">
                    <p>
                        Source: the build order and core ideas come from <Ext href={TALK_URL}>a talk by Tejas Kumar</Ext>. The
                        success-rate calculation, the cautions and the code sketch are mine.
                    </p>
                    <div className="links">
                        <Link href="/blog">← All posts</Link>
                        <a href="mailto:ajaved.bsds23seecs@seecs.edu.pk">Questions? Email me</a>
                    </div>
                </footer>
            </article>
        </main>
    );
}
