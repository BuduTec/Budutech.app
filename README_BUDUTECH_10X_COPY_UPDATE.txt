BuduTech 10X Copy Update

Run from the ROOT of the BuduTech repository:

python apply_budutech_10x_copy_update.py
npm run build

This strengthens homepage and service positioning with simple customer-first English.
It preserves existing package prices, package selector, name/email capture and WhatsApp flow.

After a successful build:

git add .
git commit -m "10X BuduTech website copy"
git push

The updater is conservative. It updates matching copy and supplies a FounderSection component.
If the homepage already has a founder section, use the component instead of creating a duplicate.
