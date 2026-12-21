import Link from "next/link";
import Overview from "@/data/projects/scaling-robot-rl/Overview.mdx";
import { personalInfo } from "@/website.config";

const title = "Fine-Grained Rollout Control in Batched Simulators for Robot RL";
const authors = ["Haodong Zheng", "Yueyang Pan", "Xiaozhe Yao", "Sanidhya Kashyap"];

export const metadata = {
  title,
};

export default function Page() {
  return (
    <main id="main-content" className="page-container page-content">
      <header className="content-section">
        <Link href="/" className="project-back-link">← Back to home</Link>
        <h1 className="profile-name">{title}</h1>
        <p className="publication-authors">
          {authors.map((author, i) => (
            <span key={author}>
              {author === personalInfo.name ? <strong>{author}</strong> : author}
              {i < authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </header>

      <section className="content-section" aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="section-heading">Overview</h2>
        <div className="biography">
          <Overview />
        </div>
      </section>
    </main>
  );
}
