import Image from "next/image";
import Link from "next/link";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";
import { JsonLd, blogPostingJsonLd } from "@/lib/seo";

import detections from "../../../../public/blog/aquapense/detections.png";
import trainingCurves from "../../../../public/blog/aquapense/training-curves.png";
import alerts from "../../../../public/blog/aquapense/alerts.png";

const post = posts.find((p) => p.slug === "aquapense-part-1");
const SHARE_IMAGE = "/blog/aquapense/detections.png";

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

const loopSteps = [
    { title: "Watch the fish", text: "Two cameras count the fish and measure their size and activity.", status: "Built", built: true },
    { title: "Test the water", text: "An ESP32 reads pH, temperature and turbidity every second.", status: "Built", built: true },
    { title: "Decide the amount", text: "A daily ration from fish weight, adjusted by how the last feed went.", status: "Advice built", built: true },
    { title: "Feed and weigh", text: "A servo gate drops the dose and a load cell weighs what came out.", status: "Release 2", built: false },
    { title: "Check what was eaten", text: "How fast the fish react, how many come up, and what is left floating.", status: "Built", built: true },
];

const results = [
    ["Precision", "91.5%", "68.4%"],
    ["Recall", "86.1%", "69.4%"],
    ["mAP50", "94.5%", "73.7%"],
    ["mAP50-95", "56.5%", "35.3%"],
    ["Count error, fish per frame", "1.38", "2.45"],
];

export default function AquaPensePart1() {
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
                        Feed is up to 40% of what it costs to run a fish farm, and most feeders still drop it on a
                        timer without looking. For my final year project, we built one that watches the fish and
                        tests the water first.
                    </p>
                    <ul className="blog-tags" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </header>

                <figure className="post-fig post-fig--hero">
                    <Image
                        src={detections}
                        alt="Front camera view of the test tank on the AquaPense dashboard, with 13 goldfish each inside a green detection box"
                        sizes="(max-width: 760px) 100vw, 664px"
                        priority
                    />
                    <figcaption className="post-cap">
                        What AquaPense sees: our test tank replayed on the dashboard, every fish boxed by the detector
                        (14 Dec). The water values under the picture are sample data.
                    </figcaption>
                </figure>

                <div className="post">
                    <p className="lead">
                        Every fish farm makes the same call several times a day: <strong>how much should we feed?</strong>{" "}
                        It sounds simple. It isn’t, and getting it wrong is expensive in both directions.
                    </p>

                    <h2>Feed is the biggest bill</h2>
                    <p>
                        Up to 40% of what a fish farm spends goes on feed (Hossam et al., 2024). So every meal is a
                        small money decision, made again and again, all year.
                    </p>
                    <figure className="cost">
                        <div className="cost-bar" role="img" aria-label="Feed takes up to 40% of a fish farm's production cost; everything else is the other 60%">
                            <div className="feed" />
                            <div className="rest" />
                        </div>
                        <div className="cost-keys" aria-hidden="true">
                            <span>Feed: up to 40%</span>
                            <span>Everything else</span>
                        </div>
                        <figcaption className="post-cap">
                            Share of a fish farm’s production cost. Source: Hossam et al., 2024.
                        </figcaption>
                    </figure>
                    <p>
                        Today that decision is made in one of two ways. A farmer judges by eye, which depends on who
                        is on shift, and nothing gets measured. Or a timer feeder drops the same amount at the same
                        times, every day, whatever is happening in the water.
                    </p>
                    <p className="pull">A timer feeds the clock, not the fish.</p>
                    <p>A timer can’t tell:</p>
                    <ul className="blind">
                        <li><span className="k">The fish</span> whether they’re there, active and hungry, or already full</li>
                        <li><span className="k">The water</span> whether it’s fit for feeding, or bad enough to put them off their food</li>
                        <li><span className="k">The feed</span> whether it actually came out, or the chute jammed</li>
                    </ul>

                    <h2>Too little or too much, both cost you</h2>
                    <p>
                        There’s no fixed right amount. It changes as the fish grow, as the water changes, and from one
                        day to the next. Miss it in either direction and something suffers.
                    </p>
                    <div className="duo">
                        <section aria-labelledby="too-little">
                            <p className="lbl">Underfeeding</p>
                            <h3 id="too-little">Too little</h3>
                            <ul>
                                <li>Fish grow slower, and unevenly.</li>
                                <li>Feeding turns into a fight: the strongest eat, the rest fall behind and get stressed.</li>
                                <li>Each gram of feed turns into less fish.</li>
                            </ul>
                        </section>
                        <section aria-labelledby="too-much">
                            <p className="lbl">Overfeeding</p>
                            <h3 id="too-much">Too much</h3>
                            <ul>
                                <li>Uneaten pellets sink and rot in the tank.</li>
                                <li>The water turns cloudy and its quality drops, which shows up in turbidity and pH.</li>
                                <li>The money you spent is lying on the tank floor.</li>
                            </ul>
                        </section>
                    </div>

                    <h2>So we gave the feeder senses</h2>
                    <p>
                        AquaPense looks before it feeds. It’s <strong>multimodal</strong>, which just means it uses more
                        than one kind of input: cameras on the fish, and sensors in the water. Neither is enough alone.
                        A camera can’t tell that the water has gone bad, and a sensor can’t tell whether anyone is eating.
                    </p>
                    <p>Put together, they make a closed loop. Every feed is checked, and what the fish did shapes the next one.</p>
                    <figure style={{ margin: "8px 0 32px" }}>
                        <ol className="loop" aria-label="The AquaPense feeding loop, five steps that repeat every feed">
                            {loopSteps.map((step, i) => (
                                <li key={step.title}>
                                    <span className="n" aria-hidden="true">{i + 1}</span>
                                    <div>
                                        <p className="st">{step.title}</p>
                                        <p className="d">{step.text}</p>
                                    </div>
                                    <span className={step.built ? "chip on" : "chip"}>{step.status}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="loop-back">↻ Back to step 1: the next feed starts from what this one learned.</p>
                        <figcaption className="post-cap">
                            Release 1 works today: it suggests the amount and a person feeds. Release 2 makes the
                            decision itself and adds the feeder.
                        </figcaption>
                    </figure>
                    <p>
                        We split it into two releases on purpose. The advice is checked against what people see first,
                        so no automatic feed can put the fish at risk.
                    </p>
                    <aside className="callout">
                        <p className="lbl">Why this is new</p>
                        <p style={{ marginBottom: 12 }}>In the work we reviewed, no small-tank system does all four of these:</p>
                        <ol>
                            <li>uses both the fish and the water to decide each feed</li>
                            <li>gives a reason for every decision</li>
                            <li>reports the gap between the dose asked for and the dose weighed</li>
                            <li>is compared with a timer feeder on the same ration</li>
                        </ol>
                    </aside>

                    <h2>Our test tank</h2>
                    <p>
                        We built it around a real tank in the SEECS lab at NUST, in collaboration with NARC: 110 litres,
                        15 goldfish, a front and a side network camera, and an ESP32 water node. We planned six sensors
                        and cut to three, pH, temperature and turbidity, on NARC’s advice. A laptop next to the tank runs
                        everything offline, so the video never leaves the lab network.
                    </p>
                    <div className="stats">
                        <div><p className="v">94.5%</p><p className="l">detection score (mAP50) on a feed the model never saw</p></div>
                        <div><p className="v">38 ms</p><p className="l">to analyse one camera frame on the laptop GPU</p></div>
                        <div><p className="v">0.35 cm</p><p className="l">average error of our two-camera calibration</p></div>
                        <div><p className="v">49 / 52</p><p className="l">Release 1 requirements built, the other 3 partly</p></div>
                    </div>

                    <div className="bridge">
                        <p className="lbl">Under the hood</p>
                        <p style={{ margin: 0 }}>
                            From here on it gets technical: how we built the dataset, trained the detector, turned a box
                            into grams, and what broke along the way.
                        </p>
                    </div>

                    <h2>Building the dataset</h2>
                    <p>
                        There was no dataset for our tank, so we recorded our own and boxed every fish by hand in
                        Roboflow. Version 1 had 215 images from one recording. Version 2 has{" "}
                        <strong>535 images and 7,564 fish boxes</strong> from four recording days and both cameras.
                    </p>
                    <p>
                        The rule that mattered most: <strong>split by recording, never by frame.</strong> Training uses
                        415 images, validation 40 front-camera images from 28 Nov, and the test set 80 images (40 front,
                        40 side) from a feed on 13 Dec that the model never saw during training or model choice.
                    </p>
                    <p>
                        Two things made labelling hard. Small fish overlap at the right edge of the tank, and feed
                        settles on the front glass over time and blurs the picture. Version 2 adds December recordings
                        with exactly that blur.
                    </p>

                    <h2>Training YOLO11n</h2>
                    <p>
                        We trained <code>YOLO11n</code>, the smallest YOLO11 model, from its pretrained weights. We
                        switched from YOLOv8 after our proposal defence. Everything runs on one laptop beside the tank,
                        so speed mattered: it handles a camera frame in <strong>38 ms</strong> on the laptop GPU and
                        69 ms on the CPU, well inside our target of one second.
                    </p>
                    <p className="code-label">Our settings, as one Ultralytics command</p>
                    <pre>yolo detect train model=yolo11n.pt data=datasets/v2/data.yaml epochs=120 patience=25 imgsz=640 batch=4 optimizer=AdamW lr0=0.001 seed=42</pre>
                    <p>
                        Early stopping ended the run after 54 epochs. We also tried 960-pixel images; they scored
                        slightly lower on validation (95.4% against 96.4% mAP50), so we kept 640.
                    </p>
                    <p>On the test feed, the detector scored:</p>
                    <div className="table-wrap">
                        <table className="results">
                            <thead>
                                <tr>
                                    <th scope="col" style={{ width: "40%" }}>Test feed, 13 Dec</th>
                                    <th scope="col" style={{ width: "30%" }}>Front camera</th>
                                    <th scope="col" style={{ width: "30%" }}>Side camera</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map(([metric, front, side]) => (
                                    <tr key={metric}>
                                        <th scope="row">{metric}</th>
                                        <td className={metric === "mAP50" ? "best" : undefined}>{front}</td>
                                        <td>{side}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="note">40 images per camera. The test labels have not all been checked a second time yet.</p>
                    <p>
                        Our target was an mAP50 of at least 90% on a recording the model had never seen. The front
                        camera meets it. The side camera, which looks along the tank and sees fish stacked behind each
                        other, doesn’t yet. And the count is off by 1.38 fish per frame on average, against a target of 1.
                    </p>
                    <figure className="post-fig">
                        <Image
                            src={trainingCurves}
                            alt="Ultralytics training and validation curves for experiment E1: box, class and DFL losses falling, and precision, recall and mAP rising over 54 epochs"
                            sizes="(max-width: 760px) 100vw, 664px"
                        />
                        <figcaption className="post-cap">
                            Training and validation curves for this run. Losses fall and mAP levels off well before
                            early stopping.
                        </figcaption>
                    </figure>

                    <h2>From a box to a feed amount</h2>
                    <p>
                        A box is only useful if it turns into a number the feeder can act on. We measure each fish along
                        its body rather than by box width, because a tilted fish makes a bigger box than its real length:
                        OpenCV picks out the orange pixels inside each box to trace the fish.
                    </p>
                    <p>
                        To turn pixels into centimetres we use the tank’s inner width, 89.4 cm. With one camera we can’t
                        tell how far a fish is from the glass, so a fish near the glass looks bigger than the same fish at
                        the back, and its weight can be off by ±22.6%. The side camera fixes that. We calibrate both
                        cameras from the tank’s own edges, with no chessboard or markers, bend each ray at the glass and
                        again at the water with Snell’s law, and place every fish in 3D. The average landmark error
                        is <strong>0.35 cm</strong>.
                    </p>
                    <p>
                        Weight comes from length with the FishBase formula for goldfish, <code>W = 0.01288 × L^3.04</code>,
                        in grams and centimetres. The average fish came out at 9.7 g on 13 Dec and 9.5 g on 14 Dec. At 2%
                        of body weight a day, that’s a daily ration of about 2.7 g for the tank.
                    </p>
                    <p>
                        After each feed, the system scores how the fish respond at the surface and suggests the next
                        amount: the same again if at least 80% was eaten, scaled down by the share eaten between 30% and
                        80%, a quarter below 30%, and never less than 0.5 g.
                    </p>

                    <h2>Lining up the camera and the sensors</h2>
                    <p>
                        Camera frames and sensor readings come from different devices at different rates, so they need
                        one clock. The laptop’s clock, in UTC, is the master. The ESP32 fetches the time from our backend,
                        so no internet is needed, and syncs again every 5 minutes.
                    </p>
                    <p>
                        FFmpeg records each camera at 5 frames a second and 960 pixels wide, and Python stamps every
                        frame with the time. Frames are packed into one archive per minute, so the Google Drive backup
                        uploads 60 files per camera-hour instead of thousands. When a recording stops, each frame is
                        joined to the nearest sensor reading and the nearest feed, giving one table with both what the
                        tank looked like and what the water was like. Our target is to keep frames and readings within
                        one second of each other.
                    </p>
                    <p>
                        All of it shows up on a React and TypeScript dashboard with eight pages: live cameras, water
                        readings, each feed, and alerts.
                    </p>
                    <figure className="post-fig">
                        <Image
                            src={alerts}
                            alt="Alerts page showing a Fish startled alert from 13 December, with before and during frames and a chart of fish near the surface dropping sharply"
                            sizes="(max-width: 760px) 100vw, 664px"
                        />
                        <figcaption className="post-cap">
                            The alerts page caught a real fright in the 13 Dec recording: fish near the surface dropped
                            from 78% to 6% within seconds.
                        </figcaption>
                    </figure>

                    <h2>What didn’t work</h2>
                    <h3>Our first scores were too good</h3>
                    <p>
                        The first model reached 98.5% mAP50 on its test set. But version 1 came from a single recording,
                        and frames from the same minutes ended up in both training and test, so the test mostly showed
                        the model pictures it had already seen. Tested on a feed it had never seen, that model scored
                        90.6% on the front camera. That’s why we now split by recording.
                    </p>
                    <h3>Feed on the glass</h3>
                    <p>
                        Uneaten feed settles on the front glass and blurs the camera. Retraining on recordings with that
                        blur (version 2) raised the front camera from 90.6% to 94.5%, the side from 59.2% to 73.7%, and
                        cut the front count error from 2.15 to 1.38 fish. When the clarity sensor reads below 50%, the
                        dashboard now marks the camera count as unreliable and says why.
                    </p>
                    <h3>Feeding zones</h3>
                    <p>
                        Our proposal split the tank into zones with an aimed feed chute. In a small tank the fish cross
                        zone borders all the time, so we dropped zones and read the whole tank instead.
                    </p>

                    <h2>What’s still open</h2>
                    <p>
                        No fish has been weighed on a scale yet, so the weights above are estimates. The next-amount rule
                        hasn’t been tested against real feeds, the side camera needs more labels, and we still need to
                        test the detector at different water clarity levels, our first step towards pond water.
                    </p>

                    <h2>What’s next</h2>
                    <p>
                        Release 2 turns advice into feeding: a second ESP32 with a servo gate and a load cell that weighs
                        every dose, a rule-based decision that gives a reason for each feed, a timer feeder to compare
                        against, and later a learned model. My part is the hardware and sensing: the feeder node,
                        choosing the load cell, and recording cameras and calibrated sensors together. Part 2 will cover
                        how that goes.
                    </p>
                </div>

                <footer className="post-foot">
                    <p>
                        AquaPense is built by Asif Khan, Muhammad Afaan and me, supervised by Dr Sidra Sultana and
                        co-supervised by Dr Nazia Pervaiz at NUST SEECS, in collaboration with NARC.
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
