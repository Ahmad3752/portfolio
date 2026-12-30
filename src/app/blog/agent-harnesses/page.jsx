import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";
import { JsonLd, blogPostingJsonLd } from "@/lib/seo";

const post = posts.find((p) => p.slug === "agent-harnesses");

const REPO_URL = "https://github.com/Ahmad3752/-LabPilotAgentSkill";
const TALK_URL = "https://www.youtube.com/watch?v=hUCn9ZnXujQ";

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

// Copied from src/labpilot/evaluate.py in the LabPilot repo.
const errorMarkers = `ERROR_MARKERS = [
    "No such file or directory",
    "Traceback (most recent call last)",
    "JOB FAILED",
    "command not found",
    "cannot access",
    "Permission denied",
    "Exception in thread",
]`;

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
                        The first time I let Codex run my lab tool on a real lab, it took 35 minutes and I had to type
                        five commands myself. I was supposed to type one.
                    </p>
                    <ul className="blog-tags" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </header>

                <div className="post">
                    <p>
                        The tool is called <Ext href={REPO_URL}>LabPilot</Ext>, and I built it with Claude Code in
                        November. You give it a lab manual in Word. A coding agent (Codex or Claude Code) reads it and
                        writes the notebook, LabPilot runs that notebook on Google Colab, and you get back a filled-in
                        copy of the manual to check.
                    </p>
                    <p>
                        So the agent does the thinking, and about 12,000 lines of Python, tests included, do everything
                        else: running the code, keeping records, and refusing to do certain things. People call that
                        second part a harness. Every problem below was in the harness, not in the model. I’ve built one of these, not ten, so read this as notes from one
                        project.
                    </p>

                    <h2>It couldn’t start my tool, so it wrote its own</h2>
                    <p>
                        On Windows, Codex runs commands as a separate sandbox user, and that user can’t read programs
                        installed under my account. My Python was installed under my account. So the{" "}
                        <code>labpilot</code> command failed, and instead of telling me, the agent started writing its own
                        scripts to run the lab.
                    </p>
                    <p>
                        That’s worse than stopping. All my checks live inside LabPilot, so a script the agent makes up on
                        the spot skips every one of them, and the result can still look fine at the end.
                    </p>
                    <p>
                        Part of the fix was boring: a rules file that lets Codex run that one command outside the
                        sandbox. The other part was telling the agent what to do when it’s stuck. The instructions now
                        say that if a LabPilot command is refused or can’t start, stop, tell the user the one thing to
                        fix, and never write your own runner.
                    </p>

                    <h2>Everything passed and nothing was checked</h2>
                    <p>
                        This is the one I’d warn people about first. I ran a real Hadoop lab, and some cells were marked
                        as passed while checking nothing at all, because of how Hadoop names its output files. A shell
                        command in a notebook can print <code>No such file or directory</code> and the cell still counts
                        as passed, since Python never raised an error. The Colab command-line tool was no help either. It
                        exits with code 0, which normally means success, even when a cell crashes.
                    </p>
                    <p>
                        So LabPilot ignores the exit code and looks at what each cell actually printed. Before a lab can
                        be called finished, it also searches the output of the “passed” cells for this:
                    </p>
                    <p className="code-label">evaluate.py</p>
                    <pre tabIndex={0} aria-label="List of error texts LabPilot searches for">{errorMarkers}</pre>
                    <p>
                        It’s a crude list and it will miss things. But if one of these turns up, the file is saved as{" "}
                        <code>Partial</code> instead of <code>Completed</code>, with a note of what’s wrong. Every answer
                        in the report also has to name the cell it came from, and that cell has to have passed. I don’t
                        accept “done” from the agent on its own word. It isn’t lying when it gets this wrong; it saw
                        “passed” and believed it, and I would have too.
                    </p>

                    <h2>It asked me a question and I’d left</h2>
                    <p>
                        On another lab, the agent asked me something partway through and carried on without waiting for
                        the answer. Four minutes in, it reached the check that needs my yes before any files go to Colab,
                        and there it sat, because I was away.
                    </p>
                    <p>
                        The check did its job. It was just in the wrong place. If you start a job and walk off, a question
                        in the middle is the same as a crash. Now the agent asks for everything in one message before it
                        does any work, then ends its turn and waits. After the yes, it only comes back for things I alone
                        can fix, like an expired sign-in.
                    </p>
                    <p>
                        I wouldn’t do this for everything. If a step can’t be undone, I’d still want to be asked right
                        before it happens, even if that means the job waits an hour. LabPilot avoids the problem by never
                        submitting anything. You read the document and hand it in yourself.
                    </p>

                    <h2>My safety rule blocked the lab</h2>
                    <p>
                        I had a rule against deleting folders outside the workspace, and it blocked{" "}
                        <code>rm -rf /content/hdfs</code>. That line came from the course’s own setup code, clearing its
                        own folder on a Colab machine that gets thrown away afterwards. Nothing was in danger. I narrowed
                        the rule to the places that matter: the root folder, home, system folders and whole drives.
                    </p>
                    <p>
                        Matching text like this is a speed bump, and an agent that writes code can get around it without
                        even trying to. What really protects my laptop is that the lab code doesn’t run on it. If you only
                        have time for one of the two, get the code onto another machine.
                    </p>

                    <h2>The slow part was mine too</h2>
                    <p>
                        Nineteen small cells were taking 139 seconds on Colab. The cells themselves were quick, about a
                        second each, but every call to Colab costs somewhere between 4 and 14 seconds before anything
                        runs, and I was making 38 calls. Sending up to five cells per call brought it down to 33 seconds
                        and 4 calls.
                    </p>
                    <p>
                        There was a catch, of course. Colab’s tool keeps running the remaining cells after one fails, so I
                        had to add a guard that blanks out the rest of the batch. There’s also a limit on retries: three
                        repairs per cell, then it stops and reports, so a broken cell can’t keep the agent busy all night.
                    </p>

                    <h2>What I still don’t know</h2>
                    <p>
                        Quite a lot. My own status notes still list the ask-once flow as not yet tried on a full real run,
                        and I haven’t checked LabPilot’s output against an instructor’s marking. The rule I trust least is
                        “stop when you’re stuck”, because it’s only a sentence in a file and the agent is free to ignore
                        it.
                    </p>
                    <p>
                        If you’ve found a better way to make an agent admit it’s stuck, please email me. I’d like to
                        copy it.
                    </p>
                </div>

                <footer className="post-foot">
                    <p>
                        If you’d rather build a harness from an empty file, <Ext href={TALK_URL}>Tejas Kumar’s talk</Ext>{" "}
                        does it one layer at a time. The first version of this post was based on it.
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
