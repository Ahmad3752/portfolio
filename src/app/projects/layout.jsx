import "../blog/blog.css";

// Project pages share the blog's reading styles.
export default function ProjectsLayout({ children }) {
    return <div className="blog">{children}</div>;
}
