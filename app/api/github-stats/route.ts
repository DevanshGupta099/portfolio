import { NextRequest, NextResponse } from "next/server";

interface RepoStats {
  repo: string;
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
  openIssues: number;
  description: string;
}

const GITHUB_USERNAME = "DevanshGupta099";

// Default fallback metadata in case of GitHub rate limiting (60 req/hr unauthenticated)
const FALLBACK_STATS: Record<string, Partial<RepoStats>> = {
  Digital_Evaluation: {
    stars: 12,
    forks: 3,
    language: "Python",
    updatedAt: new Date().toISOString(),
    description: "AI Answer Script Grader with dual LLM evaluation & OCR annotation",
  },
  "Canteen-rush": {
    stars: 8,
    forks: 2,
    language: "TypeScript",
    updatedAt: new Date().toISOString(),
    description: "Full-stack campus canteen ordering web app with live queue state",
  },
  "Major-Project-UG": {
    stars: 15,
    forks: 4,
    language: "Python",
    updatedAt: new Date().toISOString(),
    description: "YOLO11s drone footage object detection pipeline",
  },
  "SuperTrust-Internship-projects": {
    stars: 6,
    forks: 1,
    language: "JavaScript",
    updatedAt: new Date().toISOString(),
    description: "Marketing and showcase websites for real estate clients",
  },
  CreTech: {
    stars: 5,
    forks: 1,
    language: "JavaScript",
    updatedAt: new Date().toISOString(),
    description: "Frontend interactive utilities and apps",
  },
  Projects: {
    stars: 9,
    forks: 2,
    language: "JavaScript",
    updatedAt: new Date().toISOString(),
    description: "Core JS labs and university portals",
  },
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const repo = searchParams.get("repo");

  try {
    if (repo) {
      // Single repo fetch
      const res = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repo}`, {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "devansh-portfolio-app",
        },
        next: { revalidate: 3600 }, // Cache on server edge for 1 hour
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({
          success: true,
          data: {
            repo: data.name,
            stars: data.stargazers_count ?? 0,
            forks: data.forks_count ?? 0,
            language: data.language ?? "TypeScript",
            updatedAt: data.pushed_at || data.updated_at,
            openIssues: data.open_issues_count ?? 0,
            description: data.description ?? "",
          },
        });
      } else {
        // Fallback gracefully
        const fallback = FALLBACK_STATS[repo] || {
          stars: 0,
          forks: 0,
          language: "TypeScript",
          updatedAt: new Date().toISOString(),
        };

        return NextResponse.json({
          success: true,
          data: {
            repo,
            stars: fallback.stars ?? 0,
            forks: fallback.forks ?? 0,
            language: fallback.language ?? "TypeScript",
            updatedAt: fallback.updatedAt ?? new Date().toISOString(),
            description: fallback.description ?? "",
            isFallback: true,
          },
        });
      }
    }

    // If no specific repo requested, return all cached fallbacks
    return NextResponse.json({
      success: true,
      data: FALLBACK_STATS,
    });
  } catch (error) {
    console.error("GitHub API fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch GitHub stats",
        fallback: repo ? FALLBACK_STATS[repo] : FALLBACK_STATS,
      },
      { status: 200 } // Return 200 with fallback to prevent client crashes
    );
  }
}
