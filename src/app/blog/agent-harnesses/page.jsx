import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";
import { JsonLd, blogPostingJsonLd } from "@/lib/seo";

const post = posts.find((p) => p.slug === "agent-harnesses");

const TALK_URL = "https://www.youtube.com/watch?v=hUCn9ZnXujQ";
const ARTICLE_URL = "https://tej.as/blog/how-to-build-a-coding-agent-harness";
const EVALS_URL = "https://www.youtube.com/watch?v=NdrSPm6NCdk";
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
    ["3", "Rewrote and deleted files with no approval step", "A usage budget and an approval gate", "guardrails.ts"],
    ["4", "Every request re-processed the whole history", "Caching, compaction, tool-result limits, cost logging", "context.ts"],
    ["5", "Long jobs fail in one conversation", "Phases run by fresh subagents", "phases.ts"],
    ["6", "Tied to one provider", "A local model through Ollama", "environment variable"],
    ["7", "Tied to coding", "Browser tools swapped in", "browser.ts"],
    ["8", "Running it yourself", "A hosted alternative for comparison", "managed.ts"],
];

const forecast = [
    { name: "10 phases of 12 tasks each", value: 85, ours: true },
    { name: "One long loop", value: 29 },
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
                        code around it does all that. These are my notes on how to build that code, from Tejas Kumar’s
                        workshop <Ext href={TALK_URL}>Build a Coding Agent Harness From an Empty Loop</Ext>, plus the
                        places I’d be careful.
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
                        <li><strong>Three parts.</strong> Tools, context primitives and guardrails. Kumar’s talk at AI Engineer Europe earlier in 2026 listed six; he now folds them into these three.</li>
                        <li><strong>Harnesses are domain-specific.</strong> Coding, browser use and finance each need their own tools and rules. Chat apps are general-purpose harnesses.</li>
                        <li><strong>Engineer against pain.</strong> Hit a real constraint, then build the fix for it.</li>
                    </ul>
                    <p>Without a good harness, three things go wrong:</p>
                    <ul className="blind">
                        <li><span className="k">It forgets</span> His test is a “canary”: tell the model to start every reply with a fixed word, and notice when it stops.</li>
                        <li><span className="k">It runs away</span> It loops, and keeps spending money.</li>
                        <li><span className="k">It oversteps</span> It acts without permission, for example deleting a file you asked it to clean up.</li>
                    </ul>

                    <h2>Build order</h2>
                    <p>
                        He starts from about ten lines of TypeScript in <code>harness.ts</code> (read input, call the
                        model, print) and adds one layer each time it fails. The demo model was Claude Haiku 5.5, chosen
                        because it is cheap.
                    </p>
                    <div className="table-wrap">
                        <table className="results">
                            <caption className="sr-only">What failed at each step, what was added, and in which file</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Step</th>
                                    <th scope="col">What failed</th>
                                    <th scope="col">What he added</th>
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
                        <li>Better tools change behaviour. Once it had a write tool, the agent offered to create <code>AGENTS.md</code> itself.</li>
                    </ul>

                    <h2>Guardrails</h2>
                    <ul className="cs-lessons">
                        <li><strong>Budget:</strong> at most 25 steps and 300k tokens (input plus output) per task. Reset the counters when a task starts.</li>
                        <li><strong>Gate:</strong> a list of risky tools that need your approval before they run.</li>
                        <li><strong>Refusals teach the model.</strong> A denied call returns a tool result saying the person said no, and to ask them what to do instead.</li>
                        <li><strong>Irreversible actions always go back to the user,</strong> such as deleting <code>.git</code>, moving money or using credentials.</li>
                    </ul>

                    <h2>Context management</h2>
                    <ul className="cs-lessons">
                        <li><strong>Cap tool results.</strong> A single tool can dump megabytes. If a result is too long, cut it and tell the model to ask for a smaller part.</li>
                        <li><strong>Cache the prompt prefix</strong> with <code>cache_control: ephemeral</code>. The room put the saving in his demo at roughly 2–3×; he calls caching non-negotiable.</li>
                        <li><strong>Compact early.</strong> He triggers at 90k input tokens, because Haiku’s price rises 5× above 100k. A 1M-token window is not a reason to wait until 900k.</li>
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
                            {forecast.map((row) => (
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
                            Success rate for a job of about 120 steps, from Kumar’s work on his side project. It is a
                            forecast, not a benchmark.
                        </figcaption>
                    </figure>
                    <p>
                        <Ext href={ARTICLE_URL}>His write-up</Ext> shows where the numbers come from. If every step works
                        99% of the time, a 122-step loop finishes 0.99<sup>122</sup> of the time, about 29%. Nearly every
                        step is right and the job still usually fails. Short phases that can each be retried once bring
                        it to about 85%.
                    </p>

                    <h2>Swapping models and domains</h2>
                    <p>
                        The same harness ran IBM’s Granite 4 tiny offline through Ollama. It read files and wrote one,
                        though the small model was noticeably weaker. To move from coding to web browsing, he replaced
                        the tools (workspace, navigate, read text, extract, act) and the guardrails. The loop, context
                        handling and caching stayed.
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

                    <h2>His takeaways</h2>
                    <ul className="cs-lessons">
                        <li>You don’t always need a bigger model. In his earlier talk, a good harness let a very cheap model match a much stronger one’s quality.</li>
                        <li>Know when to compact.</li>
                        <li>Yield to the user before anything that cannot be undone.</li>
                        <li>Your product is your domain rules; the harness serves them.</li>
                        <li>Write evals before the harness reaches users. He points to his separate workshop, <Ext href={EVALS_URL}>Evals in AI: A Deep Dive</Ext>.</li>
                        <li>You can build this yourself instead of only using one.</li>
                    </ul>
                    <p>
                        He predicts software factories next, then “super harnesses” that pick or create other harnesses.
                        That part is opinion.
                    </p>

                    <h2>Where to be careful</h2>
                    <p>These points are my additions, not from the talk.</p>
                    <ul className="cs-lessons">
                        <li><strong>Caching still sends everything.</strong> It doesn’t replace resending the history. Each request carries the full prompt, and the API reuses the processed prefix, which must match exactly. The default lifetime is 5 minutes (<Ext href={CACHING_DOCS}>prompt caching docs</Ext>).</li>
                        <li><strong>The 5× price step is real.</strong> Haiku 5.5 input is $0.10 per million tokens for prompts up to 100k and $0.50 above it. Cached tokens count towards that 100k (<Ext href={PRICING_DOCS}>pricing docs</Ext>).</li>
                        <li><strong>Compaction is a beta feature.</strong> The strategy is <code>compact_20260112</code>; the video’s captions garble the name (<Ext href={COMPACTION_DOCS}>compaction docs</Ext>).</li>
                        <li><strong>Treat 2–3× as a rough guess.</strong> It was mental arithmetic from the audience, and the dollar figures in the captions don’t line up with list prices. Log your own costs.</li>
                        <li><strong>A name-based gate is weak.</strong> One shell tool can do anything. Add a sandbox, path limits and command checks, and default unknown tools to “ask”.</li>
                    </ul>

                    <h2>Starter skeleton</h2>
                    <p>
                        This is my sketch of his agent loop, not his code, and I have not run it. <code>client</code>,{" "}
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
                        Based on “Build a Coding Agent Harness From an Empty Loop” by Tejas Kumar (IBM), AI Engineer Code
                        Summit, November 2026. The ideas are his; the summary, the cautions and any mistakes are mine.
                    </p>
                    <div className="links">
                        <Link href="/blog">← All posts</Link>
                        <Ext href={TALK_URL}>Watch the workshop</Ext>
                        <a href="mailto:ajaved.bsds23seecs@seecs.edu.pk">Questions? Email me</a>
                    </div>
                </footer>
            </article>
        </main>
    );
}
