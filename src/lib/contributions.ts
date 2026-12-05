export const repositories = [
  { id: 'zed', label: 'Zed', repo: 'zed-industries/zed' },
  { id: 'zmux', label: 'zmux', repo: 'thinkter/zmux' },
  { id: 'better-icc', label: 'Better ICC Rankings', repo: 'devansharora18/better-icc-rankings' },
] as const;

export const contributions = [
  { repo: repositories[1], number: 2, title: 'Connect the welcome screen to terminal settings' },
  { repo: repositories[1], number: 1, title: 'Detect available monospace fonts' },
  { repo: repositories[0], number: 22430, title: 'Document bounded soft wrap' },
  { repo: repositories[2], number: 2, title: 'Clean up IPL match data extraction' },
];

export const pullRequestUrl = (repo: string, number: number) => 'https://github.com/' + repo + '/pull/' + number;
export const allContributionsUrl = 'https://github.com/search?type=pullrequests&q=' +
  encodeURIComponent('author:sofaspawn is:pr is:merged');
