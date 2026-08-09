BUDUTECH UI UPDATE BUNDLE

This bundle contains both updates in ONE script:
1. Visual/UI depth update
2. BuduTech colour-system update

Usage in Codespaces:

cd /workspaces/Budutech.app
python apply_budutech_all_updates.py
npm run build

If the build passes, inspect the site locally before deploying.

The script is designed to be safe to run once. It checks for its marker before
adding the visual/colour CSS so it does not keep duplicating the same blocks.
