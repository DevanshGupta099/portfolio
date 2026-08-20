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

// In-memory server-side cache
const MEMORY_CACHE = new Map<string, { data: RepoStats; timestamp: number }>();
const CACHE_TTL = 3600 * 1000; // 1 hour

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const repo = searchParams.get("repo");

  try {
    if (repo) {
      // Check memory cache first
      const cached = MEMORY_CACHE.get(repo);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        return NextResponse.json({
          success: true,
          data: cached.data,
        });
      }

      // Single repo fetch with short timeout
      const fallback = FALLBACK_STATS[repo] || {
        repo,
        stars: 0,
        forks: 0,
        language: "TypeScript",
        updatedAt: new Date().toISOString(),
        openIssues: 0,
        description: "",
      };

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1200);

        const res = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repo}`, {
          headers: {
            Accept: "application/vnd.github.v3+json",
            "User-Agent": "devansh-portfolio-app",
          },
          signal: controller.signal,
          next: { revalidate: 3600 },
        });

        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          const repoStats: RepoStats = {
            repo: data.name,
            stars: data.stargazers_count ?? fallback.stars ?? 0,
            forks: data.forks_count ?? fallback.forks ?? 0,
            language: data.language ?? fallback.language ?? "TypeScript",
            updatedAt: data.pushed_at || data.updated_at || fallback.updatedAt,
            openIssues: data.open_issues_count ?? 0,
            description: data.description ?? fallback.description ?? "",
          };

          MEMORY_CACHE.set(repo, { data: repoStats, timestamp: Date.now() });

          return NextResponse.json({
            success: true,
            data: repoStats,
          });
        }
      } catch {
        // Fallback on timeout or network error without throwing
      }

      return NextResponse.json({
        success: true,
        data: {
          repo,
          stars: fallback.stars ?? 0,
          forks: fallback.forks ?? 0,
          language: fallback.language ?? "TypeScript",
          updatedAt: fallback.updatedAt ?? new Date().toISOString(),
          openIssues: fallback.openIssues ?? 0,
          description: fallback.description ?? "",
          isFallback: true,
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: FALLBACK_STATS,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: true,
        fallback: repo ? FALLBACK_STATS[repo] : FALLBACK_STATS,
      },
      { status: 200 }
    );
  }
}
