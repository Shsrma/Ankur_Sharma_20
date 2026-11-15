export interface GitHubRepositorySummary {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  homepage?: string | null;
}

export async function fetchPublicRepositories(
  username: string = 'Shsrma',
  perPage = 6,
): Promise<GitHubRepositorySummary[]> {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=${perPage}&sort=updated`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as GitHubRepositorySummary[];
  return Array.isArray(data) ? data : [];
}
