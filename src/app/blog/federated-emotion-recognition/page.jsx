import Link from "next/link";
import { Lock } from "lucide-react";
import BlogThemeToggle from "@/components/BlogThemeToggle";
import { posts, formatDate } from "@/data/blog";
import { JsonLd, blogPostingJsonLd } from "@/lib/seo";

const post = posts.find((p) => p.slug === "federated-emotion-recognition");

const PAPER_URL = "https://drive.google.com/file/d/1JYKsqLG8WUMA-BMOnposZ804msbv9y_6/view";

// This post has no images of its own yet, so link previews use the profile photo.
// Swap in a results chart (1200x630) when there is one.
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

// Accuracy on the same dataset and splits (paper, Tables I and II). Sorted high to low.
const accuracy = [
    { name: "Our clinic 2, federated", value: 85.95, ours: true },
    { name: "Madhusoodanan et al., MobileNetV2", value: 85.49 },
    { name: "Our federated model, average of 3 clinics", value: 84.86, ours: true },
    { name: "Radočaj & Martinović", value: 84.36 },
    { name: "Singh et al., custom CNN", value: 82.05 },
];

const labelling = [
    {
        title: "Train six yes-or-no models",
        text: "One ResNet-18 per emotion, each answering “is this joy?”, “is this fear?” and so on, trained on Talaat’s labelled photos, augmented to about 1,425.",
    },
    { title: "Ask all six about every unlabelled photo", text: "3,857 photos of autistic children from Roboflow, with no emotion labels." },
    { title: "Exactly one says yes", text: "The photo gets that emotion and joins that model’s training set." },
    { title: "More than one says yes", text: "The models disagree, so the photo is set aside for now." },
    { title: "Retrain and ask again", text: "The six models learn from the new photos, then look at the set-aside ones again." },
];

const clients = [
    ["Clinic 1", "85.00%", "74.64%", "75.69%", "74.92%"],
    ["Clinic 2", "85.95%", "76.55%", "73.55%", "74.17%"],
    ["Clinic 3", "83.63%", "71.14%", "71.54%", "70.95%"],
    ["Average", "84.86%", "74.11%", "73.59%", "73.35%"],
];

const baselines = [
    ["Singh et al. (2025)", "82.05%", "68.70%", "64.50%", "66.10%"],
    ["Madhusoodanan et al. (2025)", "85.49%", "74.63%", "75.43%", "74.69%"],
    ["Radočaj & Martinović (2025)", "84.36%", "74.40%", "76.15%", "74.00%"],
];

function MetricsTable({ caption, first, rows, boldLast }) {
    return (
        <div className="table-wrap">
            <table className="results">
                <caption className="sr-only">{caption}</caption>
                <thead>
                    <tr>
                        <th scope="col" style={{ width: "32%" }}>{first}</th>
                        <th scope="col">Accuracy</th>
                        <th scope="col">Precision</th>
                        <th scope="col">Recall</th>
                        <th scope="col">F1</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map(([name, ...values], i) => (
                        <tr key={name}>
                            <th scope="row">{name}</th>
                            {values.map((v, j) => (
                                <td key={j} className={boldLast && i === rows.length - 1 ? "best" : undefined}>{v}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function FederatedEmotionRecognition() {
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
                        Photos of autistic children’s faces are some of the most sensitive data there is, so clinics
                        can’t pool them. We trained one emotion-recognition model across three clinics without a single
                        photo leaving the clinic it came from, and it held its own against models trained the usual way.
                    </p>
                    <ul className="blog-tags" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </header>

                <figure className="fed post-fig--hero" aria-labelledby="fed-cap">
                    <div className="fed-server">
                        <p className="lbl">Server</p>
                        <p className="t">Averages the three models into one</p>
                        <p className="d">Never sees a photo</p>
                    </div>
                    <p className="fed-legend" aria-hidden="true">
                        <span className="out">↓ shared model goes out</span>
                        <span className="back">↑ only the learned weights come back</span>
                    </p>
                    <div className="fed-links" aria-hidden="true">
                        {[1, 2, 3].map((n) => (
                            <div key={n} className="fed-link">
                                <span className="ln down" />
                                <span className="ln up" />
                            </div>
                        ))}
                    </div>
                    <ol className="fed-clients" aria-label="Three clinics">
                        {[1, 2, 3].map((n) => (
                            <li key={n}>
                                <p className="lbl">Clinic {n}</p>
                                <p className="t">Trains on its own photos</p>
                                <p className="lock">
                                    <Lock size={14} aria-hidden="true" /> Photos stay here
                                </p>
                            </li>
                        ))}
                    </ol>
                    <figcaption id="fed-cap" className="post-cap">
                        One round of federated training. The server sends the shared model to each clinic, each clinic
                        trains it on its own photos, and only the updated weights travel back. We ran ten rounds. In our
                        study the three clinics were simulated by splitting one dataset three ways.
                    </figcaption>
                </figure>

                <div className="post">
                    <p className="lead">
                        To teach a computer to read emotions on children’s faces, you need thousands of photos of
                        children’s faces. <strong>That’s exactly the data nobody should be handing around.</strong>
                    </p>

                    <h2>A face that doesn’t match the feeling</h2>
                    <p>
                        Autism now affects about 1 in 31 children. For many autistic children, the face doesn’t show the
                        emotion they’re actually feeling, at least not in the way people around them expect. Parents,
                        teachers and therapists can miss it, and respond to the wrong thing.
                    </p>
                    <p>
                        Deep learning is good at picking up small patterns in faces that people overlook. A model trained
                        on autistic children’s expressions could help the adults around them read the child’s real
                        emotional state, and respond to that.
                    </p>

                    <h2>The data exists. It just can’t move.</h2>
                    <p>
                        The photos such a model needs already sit in clinics, treatment centres and hospitals. But each
                        holds only a small pile, and they can’t put them together, for good reasons:
                    </p>
                    <ul className="blind">
                        <li><span className="k">Identity</span> A face is one of the strongest ways to identify a person. A shared photo can be traced back to a child.</li>
                        <li><span className="k">Diagnosis</span> The same photo also says the child has autism. That’s medical information.</li>
                        <li><span className="k">Consent</span> Laws like HIPAA in the US and GDPR in Europe set strict rules on sharing it, and many parents simply say no.</li>
                    </ul>
                    <p>
                        So every team trains on whatever little data it has, and it shows. In studies we reviewed, models
                        trained on small autism datasets did fine on common emotions like joy but almost never recognised
                        rarer ones like anger and fear.
                    </p>
                    <p className="pull">Send the model to the data, not the data to the model.</p>

                    <h2>How federated learning works</h2>
                    <p>
                        <strong>Federated learning</strong> flips the usual setup. Instead of collecting every photo on
                        one server, the server sends a copy of the model to each clinic. Each clinic trains it on its own
                        photos, on its own machines. Then it sends back only what the model learned, its updated
                        weights, and the server averages them into one better model. Repeat, and the model keeps
                        improving from every clinic’s data without ever seeing it.
                    </p>
                    <div className="duo">
                        <section aria-labelledby="travels">
                            <p className="lbl">Travels</p>
                            <h3 id="travels">The model</h3>
                            <ul>
                                <li>The model’s weights: a long list of numbers, no pictures.</li>
                                <li>Once out and once back per round, ten rounds in all.</li>
                            </ul>
                        </section>
                        <section aria-labelledby="stays">
                            <p className="lbl">Never leaves the clinic</p>
                            <h3 id="stays">The children</h3>
                            <ul>
                                <li>The photos themselves.</li>
                                <li>Who the children are.</li>
                                <li>Their diagnosis and emotion labels.</li>
                            </ul>
                        </section>
                    </div>

                    <h2>Did privacy cost accuracy?</h2>
                    <p>
                        That’s the real question. We rebuilt three published models for this task and trained them the
                        usual way, on the whole dataset in one place, with the same images and splits as ours. The
                        answer: <strong>barely, if at all.</strong>
                    </p>
                    <figure className="bars" aria-labelledby="bars-cap">
                        <ul>
                            {accuracy.map((row) => (
                                <li key={row.name} className={row.ours ? "ours" : undefined}>
                                    <span className="name">{row.name}</span>
                                    <span className="v">{row.value.toFixed(2)}%</span>
                                    <span className="track" aria-hidden="true">
                                        <span className="fill" style={{ width: `${row.value}%` }} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <figcaption id="bars-cap" className="post-cap">
                            Accuracy on six emotions. Red is our federated model; grey are published models trained on
                            all the data in one place. Bars start at zero: every model sits within four points of the
                            others.
                        </figcaption>
                    </figure>
                    <div className="stats">
                        <div><p className="v">84.9%</p><p className="l">average accuracy across the three clinics</p></div>
                        <div><p className="v">85.95%</p><p className="l">best clinic, the highest accuracy of any model we compared</p></div>
                        <div><p className="v">0</p><p className="l">photos left the clinic they came from</p></div>
                        <div><p className="v">6</p><p className="l">emotions: joy, sadness, anger, surprise, fear, neutral</p></div>
                    </div>

                    <div className="bridge">
                        <p className="lbl">Under the hood</p>
                        <p style={{ margin: 0 }}>
                            From here on it gets technical: how we built the dataset, the model, the federated setup,
                            and the full numbers.
                        </p>
                    </div>

                    <h2>Building the dataset</h2>
                    <p>
                        No single public dataset was big enough to split across three clinics. Dr Fatma M. Talaat’s
                        Autistic Children Emotions dataset has <strong>833 labelled photos</strong> across our six
                        emotions. An open Roboflow autism dataset adds <strong>3,857 photos</strong> of autistic children,
                        but without emotion labels.
                    </p>
                    <p>
                        Rather than label thousands of photos by hand, we let models do a first pass, and only kept the
                        answers they agreed on:
                    </p>
                    <figure style={{ margin: "8px 0 32px" }}>
                        <ol className="loop" aria-label="How we labelled the Roboflow photos, five steps repeated five times">
                            {labelling.map((step, i) => (
                                <li key={step.title}>
                                    <span className="n" aria-hidden="true">{i + 1}</span>
                                    <div>
                                        <p className="st">{step.title}</p>
                                        <p className="d">{step.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <p className="loop-back">↻ Steps 2 to 5 ran five times. Photos still in dispute after that were dropped.</p>
                    </figure>
                    <p>
                        The final dataset is Talaat’s 833 original photos plus every Roboflow photo that got a clear
                        label. We split it roughly equally across the three clinics, and each clinic kept about 80% of its
                        photos for training and 20% for checking.
                    </p>
                    <p>
                        The split is deliberately messy. Each clinic ends up with a different mix of emotions, the way
                        real clinics would: this is what’s called <strong>non-IID</strong> data. And some emotions are
                        much rarer than others everywhere.
                    </p>

                    <h2>The model: EfficientNet-B3</h2>
                    <p>
                        Every clinic trains the same network, <code>EfficientNet-B3</code>, starting from ImageNet
                        weights. EfficientNet models grow depth, width and image size together in a fixed ratio, so B3
                        gets strong accuracy at a modest cost. Once trained, it classifies a photo in about{" "}
                        <strong>0.45 ms</strong>, fast enough for live video.
                    </p>
                    <p>
                        We swapped the final layer for a new one with six outputs, one per emotion. Training only that
                        layer gave a reasonable start; unfreezing the last three feature blocks as well, so the network
                        could adapt to children’s expressions, lifted the scores clearly.
                    </p>

                    <h2>Keeping three clinics in step: FedAvg and FedProx</h2>
                    <p>
                        Each round, the server combines the clinics’ weights with <strong>FedAvg</strong>: a weighted
                        average, where a clinic with more photos counts for more.
                    </p>
                    <p>
                        The catch is that messy, non-IID split. Trained alone on its own mix of emotions, each clinic’s
                        model drifts towards what it sees most, and the drifts pull the average apart. So inside each
                        clinic we train with <strong>FedProx</strong>, which adds a penalty for straying too far from the
                        model the round started with. We set its strength to μ = 0.01: enough to stop the drift, small
                        enough to let each clinic still learn from its own photos.
                    </p>
                    <p className="code-label">The two rules, for k = 3 clinics</p>
                    <pre>{`server   W(t+1) = Σk (nk / N) · Wk(t+1)
clinic   Lk(W)  = L(W; Dk) + (μ/2) · ‖W − W(t)‖²   μ = 0.01`}</pre>
                    <p className="code-label">Training settings</p>
                    <pre>{`model       EfficientNet-B3, ImageNet-1k weights, new 6-class head
trainable   last 3 feature blocks + head
rounds      10 rounds × 10 local epochs = 100 epochs per clinic
optimiser   Adam, learning rate 1e-4, cosine schedule within each round
loss        cross-entropy
images      256 × 256, ImageNet normalisation, no augmentation
checking    5-fold cross-validation inside every clinic
hardware    PyTorch 2.9.1 on 2 × NVIDIA Tesla T4`}</pre>

                    <h2>The full numbers</h2>
                    <p>
                        Each clinic’s scores are averaged over the five folds, so every photo was used for checking
                        exactly once:
                    </p>
                    <MetricsTable caption="Federated model, 5-fold cross-validation" first="Our model" rows={clients} boldLast />
                    <p>
                        To compare fairly, we rebuilt three published models from their papers and trained them on our
                        dataset for 100 epochs, the same as each clinic, with the same splits and no data augmentation
                        for anyone:
                    </p>
                    <MetricsTable caption="Published models, trained centrally on our dataset" first="Published model" rows={baselines} />
                    <p className="note">
                        The published models’ figures are their best epoch out of 100. Ours are five-fold averages, a
                        stricter test.
                    </p>
                    <p>
                        On accuracy, our average beats two of the three and sits 0.6 points under the best. On F1,
                        which weighs rare emotions as much as common ones, we land in the middle: 73.4% against 66.1% to
                        74.7%. The gap between accuracy (about 85%) and F1 (about 73%) is the rare emotions again.
                    </p>

                    <h2>What the numbers don’t show</h2>
                    <p>
                        Our three clinics were one dataset split three ways, not three real organisations with their own
                        cameras, lighting and children. Three is also a small number for federated learning. Part of the
                        dataset was labelled by models rather than people. Sharing weights instead of photos is a big
                        step, but we haven’t added formal privacy protection on top, such as differential privacy or
                        secure aggregation. And sadness, anger and fear are still the hardest emotions to get right.
                    </p>
                </div>

                <footer className="post-foot">
                    <p>
                        This post is based on our published paper, “Federated Learning Framework for Facial Emotion Recognition in
                        Children with Autistic Spectrum Disorder”, by Muhammad Abubakar Rashid and me as joint first
                        authors, with Muhammad Daud Abdullah Asif, at NUST SEECS.
                    </p>
                    <div className="links">
                        <Link href="/blog">← All posts</Link>
                        <a href={PAPER_URL} target="_blank" rel="noopener noreferrer">Read the paper (PDF)</a>
                        <a href="mailto:ajaved.bsds23seecs@seecs.edu.pk">Questions? Email me</a>
                    </div>
                </footer>
            </article>
        </main>
    );
}
