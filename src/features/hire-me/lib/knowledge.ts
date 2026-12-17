import fs from "fs";
import path from "path";

import { projects } from "@/src/features/portfolio/data/projects";
import {
  certifications,
  educationData,
  experienceData,
  skills,
} from "@/src/features/portfolio/data/resume";
import { socials } from "@/src/features/portfolio/data/socials";
import { SITE_URL } from "@/src/shared/lib/constants";

function section(title: string, lines: string[]): string {
  return `## ${title}\n${lines.join("\n")}`;
}

function readProfile(): string {
  const file = path.join(
    process.cwd(),
    "src/features/portfolio/data/profile.md",
  );
  return fs.readFileSync(file, "utf8").replace(/^---[\s\S]*?---\s*/, "");
}

function period(start: string, end: string): string {
  return end ? `${start} to ${end}` : start;
}

/**
 * Everything the AI version of Ihsan knows, from the same data as the site and
 * small enough to send with every question.
 *
 * Blog posts stay out on purpose. They leave out product and company names, and
 * next to the projects below the model links the two and gives the names away.
 */
export function buildKnowledge(): string {
  return [
    section("Profile", [readProfile().trim()]),
    section("Current focus", [
      "Current job: Frontend Developer at XLSMART. The most recent major work there is the AXIS Store revamp.",
    ]),
    section("How I work with AI coding agents", [
      "- Before the agent writes code, I give it a structured brief with clear context.",
      "- I keep diffs small and every step visible, and verify the work before anything ships.",
    ]),
    section(
      "Work experience, newest first",
      experienceData.map((job) =>
        [
          `### ${job.title}, ${job.company} (${period(job.startDate, job.endDate)})`,
          ...(job.descriptions ?? []).map((line) => `- ${line}`),
        ].join("\n"),
      ),
    ),
    section(
      "Projects, not in date order",
      projects.map((project) =>
        [
          `### ${project.title}`,
          project.description,
          `${project.title} tech stack: ${project.stack.join(", ")}`,
          ...(project.liveUrl ? [`Link: ${project.liveUrl}`] : []),
          ...(project.githubUrl ? [`Code: ${project.githubUrl}`] : []),
        ].join("\n"),
      ),
    ),
    section("Skills", [skills.map((skill) => skill.name).join(", ")]),
    section(
      "Education",
      educationData.map(
        (item) =>
          `- ${item.title}, ${item.company} (${period(item.startDate, item.endDate)})`,
      ),
    ),
    section(
      "Certifications",
      certifications.map(
        (item) => `- ${item.title}, ${item.company}, ${item.issuedDate}`,
      ),
    ),
    section("Contact", [
      ...socials.map(
        (social) => `- ${social.label}: ${social.link.replace("mailto:", "")}`,
      ),
      `- Blog: ${SITE_URL}/blog`,
      `- CV: ${SITE_URL}/document/CV-Ihsan-Nurul-Habib.pdf`,
    ]),
  ].join("\n\n");
}
