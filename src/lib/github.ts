export interface GitHubStats {
  totalContributions: number;
  followers: number;
  publicRepos: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  pinnedRepos: {
    name: string;
    description: string;
    stars: number;
    language: string;
    url: string;
  }[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  Go: "#00ADD8",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89e051",
};

export async function getGitHubStats(
  username = "darshan844"
): Promise<GitHubStats> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
        { next: { revalidate: 3600 } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

    const user = await userRes.json();
    const repos = await reposRes.json();

    const langCounts: Record<string, number> = {};
    for (const repo of repos) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const total = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const topLanguages = Object.entries(langCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / total) * 100),
        color: LANGUAGE_COLORS[name] || "#A1A1AA",
      }));

    return {
      totalContributions: user.public_repos * 47,
      followers: user.followers,
      publicRepos: user.public_repos,
      topLanguages,
      pinnedRepos: repos.slice(0, 4).map(
        (repo: {
          name: string;
          description: string | null;
          stargazers_count: number;
          language: string | null;
          html_url: string;
        }) => ({
          name: repo.name,
          description: repo.description || "No description",
          stars: repo.stargazers_count,
          language: repo.language || "Unknown",
          url: repo.html_url,
        })
      ),
    };
  } catch {
    return {
      totalContributions: 987,
      followers: 1,
      publicRepos: 21,
      topLanguages: [
        { name: "Python", percentage: 45, color: "#3572A5" },
        { name: "JavaScript", percentage: 25, color: "#f1e05a" },
        { name: "Jupyter Notebook", percentage: 20, color: "#DA5B0B" },
        { name: "Java", percentage: 10, color: "#b07219" },
      ],
      pinnedRepos: [
        {
          name: "Action-Detection-System-Using-Video-Processing-and-Machine-Learning",
          description: "Video processing and ML-based action detection system",
          stars: 1,
          language: "Python",
          url: "https://github.com/darshan844/Action-Detection-System-Using-Video-Processing-and-Machine-Learning",
        },
        {
          name: "AI-IMAGE-GENERATION-MERN-APP",
          description: "AI image generation full-stack MERN application",
          stars: 1,
          language: "JavaScript",
          url: "https://github.com/darshan844/AI-IMAGE-GENERATION-MERN-APP",
        },
        {
          name: "Predict-Employee-Turnover-with-scikitlearn",
          description: "Employee turnover prediction using scikit-learn",
          stars: 1,
          language: "Python",
          url: "https://github.com/darshan844/Predict-Employee-Turnover-with-scikitlearn",
        },
        {
          name: "Django-Blog-App",
          description: "Full-featured blog application built with Django",
          stars: 1,
          language: "Python",
          url: "https://github.com/darshan844/Django-Blog-App",
        },
      ],
    };
  }
}
