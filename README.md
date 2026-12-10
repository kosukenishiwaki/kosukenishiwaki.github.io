# Kosuke Nishiwaki | Homepage migration preview

Unzip this folder and open `index.html`. The English and Japanese pages run without a build, external fonts, or JavaScript. Use 日本語 / English to switch between corresponding pages. No repository or deployment has been created.

## Review before publication

- Confirm the current public contact address. The two versions of the original site list different addresses, so the preview links ORCID instead of copying either address.
- CV and slides are embedded using their original Google Drive preview URLs, with direct links below. The package does not republish files or change sharing permissions. The previews need a network connection; test them signed out before publication. If independent hosting is preferred, review the public versions and supply the originals. Review reuse rights for the four existing site images before publishing them in a public GitHub repository.
- The publication entry previously displayed arXiv:2408.13848 but actually linked to 2408.13846, which matches the title. This preview uses the correct link.
- Both language versions are included. The Japanese Others page retains a link to the original page.

## Publish after review

Create or select the `kosukenishiwaki.github.io` repository and put the contents of this folder (including `.nojekyll`) at the repository root. Enable Settings → Pages → Deploy from a branch → main / (root). Verify the live site and its links before changing the old site's link or requesting indexing.

Maintenance: edit the relevant HTML page, and use `assets/style.css` for shared styling. When changing the main navigation, apply the same change to all four pages.
