<div align="center">

<img src="src/icons/index.png" width="112" alt="">

# Articles

Stories about building my projects

[![Articles](https://img.shields.io/website?url=https%3A%2F%2Farticles.edgarasneverdauskas.com%2F&label=articles&up_message=online&down_message=offline)](https://articles.edgarasneverdauskas.com/) [![Code](https://img.shields.io/badge/code-no%20packages-3a7d5c)](build.mjs)

[**Read them**](https://articles.edgarasneverdauskas.com/) · [Posts](https://posts.edgarasneverdauskas.com/) · [Arcade](https://arcade.edgarasneverdauskas.com/)

</div>

A small static site. Each story has a light and a dark look, and a share kit with buttons that copy its title, text, pictures and posts.

## Write or change a story

1. Newer stories live in `articles/<name>/`. Older ones are read from folders next to this one.
2. Run `node build.mjs` (Node 18 or newer, nothing to install). It writes the site into `docs/`.
3. Look at it with `node serve.mjs`, at http://localhost:4173/.
4. Commit and push. GitHub Pages publishes `docs/`.

The build stops if a picture has no description or a text colour is too hard to read. Everything else: [DETAILS.md](DETAILS.md)
