// Saves the GitHub data the header is drawn from.
// Run: GITHUB_TOKEN=$(gh auth token) node scripts/profile.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const login = 'Sibikrish3000';
const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'user-agent': 'profile-cards' },
  body: JSON.stringify({
    query: `query($login:String!){user(login:$login){
      repositories(first:5,privacy:PUBLIC,isFork:false,ownerAffiliations:OWNER,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{name pushedAt url}}
      contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount}}}}}}`,
    variables: { login },
  }),
});
const body = await res.json();
const user = body.data?.user;
// Fail loudly: the workflow then keeps yesterday's data.
if (!user) throw new Error(`GitHub returned no profile (${res.status}): ${JSON.stringify(body.errors ?? body.message)}`);
// This repo is updated every night, so it would always be the latest push.
const latest = user.repositories.nodes.find((r) => r.name !== login) ?? null;
const cal = user.contributionsCollection.contributionCalendar;
mkdirSync(new URL('../data', import.meta.url), { recursive: true });
writeFileSync(new URL('../data/profile.json', import.meta.url), JSON.stringify({ ...cal, latest }) + '\n');
console.log(`profile.json: ${cal.totalContributions} contributions, latest push ${latest?.name}`);
