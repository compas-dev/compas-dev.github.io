---
# Easier: open a "News post" issue on GitHub and a PR with the post is created for you.
# Copy this file to content/news/<type-folder>/<year>/<slug>.md and delete the comments.
#
#   Release      -> content/news/releases/<year>/      (generated automatically, see scripts/)
#   Event        -> content/news/events/<year>/
#   Announcement -> content/news/announcements/<year>/
#
# The folder year must match the `date` year, and the filename must be lowercase
# letters, digits, dots and dashes only. Run `npm run check:news` to verify.
title: Post title
description: One sentence shown on the news index card.
date: 2026-01-01
type: Announcement
# Local paths resolve under app/assets/images; external URLs are allowed.
image: /news/example.png
author: Your Name
# Set on the single post that should occupy the hero slot. Omit otherwise —
# the newest post is promoted automatically.
# featured: true
# draft: true
---

Post body in markdown.
