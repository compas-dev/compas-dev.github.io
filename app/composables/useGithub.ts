import { Octokit } from "@octokit/rest";

const octokit = new Octokit({
  baseUrl: "https://api.github.com",
});

// async function getRepoImage(name: string, organization: string) {
//   const png = `https://raw.githubusercontent.com/${organization}/${name}/main/${name}.png`;
//   const jpg = `https://raw.githubusercontent.com/${organization}/${name}/main/${name}.jpg`;

//   const response = await fetch(png);
//   if (response.ok) {
//     return response.url;
//   } else {
//     const response = await fetch(jpg);
//     if (response.ok) {
//       return response.url;
//     } else {
//       return null;
//     }
//   }
// }

export const useRepoData = (name: string, organization: string) => {
  return useAsyncData("repo-data", async () => {
    const response = await octokit.rest.repos.get({
      owner: organization,
      repo: name,
    });
    return response.data;
  });
};

export const useAllRepoData = (organization: string) => {
  return useAsyncData(
    "all-repo-data",
    async () => {
      const response = await octokit.rest.repos.listForOrg({
        org: organization,
      });
      // console.log(response.data);
      return response.data;
    },
    { server: true, lazy: false },
  );
};
