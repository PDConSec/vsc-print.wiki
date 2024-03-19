import { promises as fsPromises } from "fs";
import { Octokit } from "octokit";

const raw = await fsPromises.readFile("target-language.json");
const targetLanguages = JSON.parse(raw);

const octokit = new Octokit({ auth: process.env.PRINT_PAT });

async function getPreviousCommitSha(owner, repo) {
	try {
		// Get the list of commits from the default branch (usually 'main' or 'master')
		const { data } = await octokit.rest.repos.listCommits({
			owner,
			repo,
			per_page: 2, // Fetch the latest two commits
		});

		if (data.length >= 2) {
			const previousCommit = data[1]; // Second commit is the one prior to the latest
			const commitSha = previousCommit.sha;
			console.log("Previous commit SHA:", commitSha);
			return commitSha;
		} else {
			console.error("Not enough commits in the repository.");
		}
	} catch (error) {
		console.error("Error fetching commits:", error.message);
	}
}

// Replace with your repository details
const owner = "PDConSec";
const repo = "vsc-print.wiki";

// Fetch the SHA of the commit immediately prior to the latest one
getPreviousCommitSha(owner, repo);
