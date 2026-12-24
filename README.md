# Liwen He · Academic Website

A compact bilingual academic homepage with news, 23 research projects, project keywords, and interactive research interests.

Website: https://liwenhe-meow.github.io/Liwen_He.github.io/

## Publishing

In this repository, open **Settings → Pages** and select **Deploy from a branch → main → /(root) → Save**.

The `.nojekyll` file serves these static files directly. No build tools, database, or paid hosting are needed.

## Languages

- English: https://liwenhe-meow.github.io/Liwen_He.github.io/?lang=en
- 中文: https://liwenhe-meow.github.io/Liwen_He.github.io/?lang=zh

The language switcher remembers the last selection. Research interests highlight matching projects and move them to the top, preserving publication order within each group. Clear the selection to restore the original order. The controls stay at the top while scrolling.

## Maintenance / 维护

The editable source is maintained separately. Edit the `news` or `projects` list in `content.json`, run `python3 build.py`, then replace this repository’s website files with the regenerated `dist/` contents. Updates committed to `main` are published by GitHub Pages automatically once Pages is enabled.

修改独立维护的源码中的 `content.json` 后，运行 `python3 build.py`，再把生成的 `dist/` 内文件同步到此仓库。修改头像或项目图片时，同步更新 `assets/`。

Only public website files belong in this repository. Keep unpublished projects, draft assets, and source archives private. Hidden projects must remain excluded from the generated website until ready to publish.
