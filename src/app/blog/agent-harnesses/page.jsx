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

const loop = `while (true) {
  budget.check();
  const reply = await callModel(messages, tools);
  messages.push({ role: "assistant", content: reply.content });
  if (reply.stop_reason !== "tool_use") return reply;

  // one result for every call, even if it failed or you said no
  const results = await runTools(reply.content);
  messages.push({ role: "user", content: results });
}`;

const contextSettings = `cache_control: { type: "ephemeral" },
betas: ["compact-2026-01-12"],
context_management: { edits: [{
  type: "compact_20260112",
  trigger: { type: "input_tokens", value: 90000 },
}] },`;

// 120 steps, each right 99% of the time.
// One loop: 0.99^120. Phases: 10 of 12 steps, one retry each: (1 - (1 - 0.99^12)^2)^10.
const successRates = [
    { name: "10 phases of 12 steps, one retry each", value: 88, ours: true },
    { name: "One long loop", value: 30 },
];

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
                        If you ask a language model to delete a file, nothing happens. It can write the command for you,
                        but some other program has to run it.
                    </p>
                    <ul className="blog-tags" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </header>

                <div className="post">
                    <p>
                        That other program is called an agent harness. Claude Code is one, and so is Codex. The model
                        inside them only ever produces text, so reading your files, running commands, remembering what
                        you said an hour ago and asking before it deletes something are all jobs for the code around it.
                        This post is about how to write that code.
                    </p>
                    <p>
                        You don’t need much to start. Harnesses look complicated because we usually see finished ones,
                        with dozens of parts. If you begin with something tiny and only add a part when you run into the
                        problem it solves, each part makes sense by the time you need it. So that’s the order I’ll go in.
                    </p>

                    <h2>The loop</h2>
                    <p>
                        The smallest version is about ten lines: read what the user typed, send it to the model, print
                        the answer, repeat. A cheap model like Claude Haiku 5.5 is fine for this. Use it for a few
                        minutes and you’ll run into two problems. Ask what’s in your project and it can’t see it. Close
                        the program, open it again, and it has forgotten everything.
                    </p>
                    <p>
                        Let’s take the first one. You give the model a tool for reading files, but that changes the shape
                        of the program, because it might read one file, find something in there that sends it to a second
                        file, and only then be ready to answer. So you need another loop inside the first. The outer loop
                        waits for you. The inner loop calls the model, runs the tool it asked for, hands back the result,
                        and keeps going until the model answers without asking for a tool.
                    </p>
                    <p className="code-label">agent.ts</p>
                    <pre tabIndex={0} aria-label="Sketch of the agent loop in TypeScript">{loop}</pre>
                    <p>
                        (This is a sketch and I haven’t run it. <code>callModel</code>, <code>runTools</code> and{" "}
                        <code>budget</code> are yours to write.)
                    </p>

                    <h2>Tools</h2>
                    <p>
                        A tool is a normal function plus a description the model can read: its name, what it does and
                        which arguments it takes. The model never runs the function. It replies with a name and some
                        arguments, and your code finds the function and runs it. That detail matters, because it means
                        your code always gets a chance to look at the request before anything happens.
                    </p>
                    <p>
                        For a coding agent, four tools go a long way: read a file, list a folder, write a file, and run a
                        shell command. Keep them all in one array and throw an error if the model asks for one that
                        doesn’t exist. Every tool call also has to be answered in the very next message, even when the
                        tool failed. In that case the error text is the answer, and the model can often work out what
                        went wrong from it.
                    </p>
                    <p>
                        The tools you choose change how the agent behaves, too. Give it a way to write files and it may
                        offer to create an <code>AGENTS.md</code> for your project, without you mentioning it.
                    </p>

                    <h2>Guardrails</h2>
                    <p>
                        Once it can write files and run commands, it can also do damage. You ask it to clean up a folder
                        and it deletes something you wanted. Or it gets stuck and tries the same fix over and over, and
                        you pay for every attempt.
                    </p>
                    <p>
                        The second problem is easier, so do that first. Give each task a budget, for example 25 steps and
                        300,000 tokens, and stop when either one runs out.
                    </p>
                    <p>
                        For the first problem, keep a list of risky tools and have the harness ask you before it runs
                        one. What should happen when you say no? Don’t end the program. Send the “no” back as the tool’s
                        result, along with a note to ask what you’d like instead, and the model can change its plan. Some
                        things should come back to you every single time, however good the model is: deleting{" "}
                        <code>.git</code>, moving money, using a password.
                    </p>
                    <p>
                        A list of tool names is weaker than it looks, though. The shell is one tool and it can do
                        anything, so knowing that the agent wants to use “shell” tells you very little. Look at the actual
                        command, limit which folders it can touch, run it in a sandbox if you can, and treat any tool you
                        don’t recognise as a risky one.
                    </p>

                    <h2>Context and memory</h2>
                    <p>
                        The model doesn’t remember your conversation. Each time you send a message, the harness sends the
                        whole conversation again, and that’s the only reason it seems to remember. This is fine for a
                        while. Then it gets slower and more expensive, and at some point the model starts to lose track of
                        what you told it at the beginning.
                    </p>
                    <p>
                        There’s a simple way to notice when that happens. Tell the model to start every reply with a
                        certain word, any word you like. When the word stops showing up, your early instructions aren’t
                        getting through any more.
                    </p>
                    <p>
                        So how do you keep the conversation small? Look at tool results first, because a single command
                        can dump megabytes of text into it. If a result is too long, cut it and tell the model to ask for
                        a smaller part.
                    </p>
                    <p>
                        Next, turn on prompt caching. The harness still sends everything, but the part that hasn’t changed
                        since the last call gets reused, and on Haiku 5.5 that part costs a tenth of the normal price. It
                        only works if the beginning of the prompt is exactly the same each time, so don’t put something
                        like the current time at the top. The cache also expires after five minutes by default (<Ext href={CACHING_DOCS}>docs</Ext>).
                    </p>
                    <p>
                        Even with caching, a long conversation has to be shortened eventually. This is called compaction:
                        the older messages are replaced with a summary. It’s tempting to wait until the model’s context
                        window is nearly full, which on Haiku 5.5 means a million tokens. But its input price goes up five
                        times once a prompt is over 100,000 tokens (<Ext href={PRICING_DOCS}>pricing</Ext>), so it’s
                        better to compact at around 90,000. Claude’s API can handle both of these for you:
                    </p>
                    <pre tabIndex={0} aria-label="Claude API settings for caching and compaction">{contextSettings}</pre>
                    <p>
                        Compaction is still in beta, so check that <Ext href={COMPACTION_DOCS}>your model supports it</Ext>.
                        And print the cost of every call while you’re building, otherwise you’re only guessing that this
                        helps.
                    </p>
                    <p>
                        That leaves the problem from the start, where closing the program wipes everything. The simplest
                        fix is a file. The conversation is gone after a restart but files aren’t, so have the agent write
                        down what it needs to know, and read it again next time.
                    </p>

                    <h2>Long jobs</h2>
                    <p>
                        Imagine an agent that gets each step right 99% of the time. That sounds great, but if the job
                        takes 120 steps, all of them have to go right, and the chance of that is 0.99 multiplied by itself
                        120 times. It comes out at about 30%.
                    </p>
                    <p>
                        It works much better to split the job. One agent makes the plan and gives each part to a new agent
                        that starts with an empty conversation, does that one part, and leaves a short note about what it
                        did. The first agent reads the note before it starts the next part. If a part goes wrong, you
                        repeat 12 steps and not 120.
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
                        Real life is messier than this sum. It assumes that mistakes don’t affect each other, and that the
                        first agent notices when a part has failed. But the gap is big enough that I’d split any long job.
                    </p>

                    <h2>Other models and other jobs</h2>
                    <p>
                        Nothing in the loop is tied to one model. With Ollama you can point the same harness at a small
                        model on your own laptop, like IBM’s Granite 4 tiny, and it’ll work offline, though you’ll notice
                        that it’s weaker. It isn’t tied to coding either. If you want an agent that browses the web, swap
                        the file tools for ones that open a page, read it and click on things, and rethink the guardrails.
                        The loop and the context handling stay the same.
                    </p>
                    <p>
                        This is also why I’d improve the harness before paying for a bigger model. A cheap model with good
                        tools and a clean context can do more than you’d expect.
                    </p>

                    <h2>Do you have to build all of it?</h2>
                    <p>
                        No. Services like Claude Managed Agents run the loop, the compaction and the sandbox for you, and
                        tools like Temporal, Inngest and Restate keep a long job alive through crashes and network
                        problems. Those problems are the same for everyone, so buying makes sense. The tools, the
                        approval rules, the budgets and the way a job gets split depend on what you’re making, and you’ll
                        want to write those yourself.
                    </p>
                    <p>
                        Whichever way you go, write some evals before other people use it. An eval can be as simple as a
                        set of tasks that you run again after every change, to see if the agent got better or worse.
                    </p>
                    <p>
                        And if you do build one, start with the ten lines. I’d love to hear which part broke first.
                    </p>
                </div>

                <footer className="post-foot">
                    <p>
                        Source: the ideas and the build order come from <Ext href={TALK_URL}>a talk by Tejas Kumar</Ext>.
                        The success-rate calculation and the warnings are my additions.
                    </p>
                    <div className="links">
                        <Link href="/blog">← All posts</Link>
                        <a href="mailto:ajaved.bsds23seecs@seecs.edu.pk">Email me</a>
                    </div>
                </footer>
            </article>
        </main>
    );
}
