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

const FALLBACK_STATS: Record<string, Partial<RepoStats>> = {
  CodeSprint: {
    stars: 2,
    forks: 0,
    language: "TypeScript",
    updatedAt: new Date().toISOString(),
    description:
      "VeritasSupply: Autonomous AI Tier-N Supply Chain Disruption & Sanctions/ESG Intelligence Engine",
  },
  Digital_Evaluation: {
    stars: 0,
    forks: 0,
    language: "Python",
    updatedAt: new Date().toISOString(),
    description:
      "AI Answer Script Grader with dual-LLM evaluation & coordinate-exact PyMuPDF annotation",
  },
  "NeoStats-Hackathon": {
    stars: 0,
    forks: 0,
    language: "TypeScript",
    updatedAt: new Date().toISOString(),
    description:
      "Forgeline collaborative project management platform with NestJS RBAC & concurrency control",
  },
  "The-B2B-SaaS-AI-Powered-Content-Hub-Workspace": {
    stars: 1,
    forks: 0,
    language: "TypeScript",
    updatedAt: new Date().toISOString(),
    description:
      "Nexus: Governed B2B AI Content OS powered by Next.js, Groq LPUs, and semantic vector search",
  },
  "Campus-FOMO": {
    stars: 0,
    forks: 0,
    language: "TypeScript",
    updatedAt: new Date().toISOString(),
    description:
      "CONCOURSE zero-trust campus event OS, WebGL 3D twin & rotating HMAC gate passes",
  },
  "Major-Project-UG": {
    stars: 0,
    forks: 0,
    language: "Python",
    updatedAt: new Date().toISOString(),
    description: "YOLO11s drone footage real-time object detection pipeline",
  },
};

const MEMORY_CACHE = new Map<string, { data: RepoStats; timestamp: number }>();
const CACHE_TTL = 3600 * 1000;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const repo = searchParams.get("repo");

  try {
    if (repo) {
      const cached = MEMORY_CACHE.get(repo);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        return NextResponse.json({
          success: true,
          data: cached.data,
        });
      }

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

        const res = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${repo}`,
          {
            headers: {
              Accept: "application/vnd.github.v3+json",
              "User-Agent": "devansh-portfolio-app",
            },
            signal: controller.signal,
            next: { revalidate: 3600 },
          }
        );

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
        // Fallback cleanly on network timeout or rate limit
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
  } catch {
    return NextResponse.json(
      {
        success: true,
        fallback: repo ? FALLBACK_STATS[repo] : FALLBACK_STATS,
      },
      { status: 200 }
    );
  }
}
