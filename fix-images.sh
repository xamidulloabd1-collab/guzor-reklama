#!/bin/bash
# Bu skript rasmlarni ko'rib, ularning hajmini tekshiradi
# va qaysi biri "haqiqiy" ekanini aniqlashga yordam beradi

cd public/images/projects

echo "📸 Rasmlar ro'yxati:"
echo "═══════════════════════════════════════"
for f in *.jpg; do
  size=$(du -h "$f" | cut -f1)
  dims=$(identify -format "%wx%h" "$f" 2>/dev/null || echo "unknown")
  echo "$f | $size | $dims"
done
echo "═══════════════════════════════════════"
echo ""
echo "Har bir rasmni Windows Explorer'da ochib ko'ring:"
echo "explorer ."
echo ""
echo "Keyin to'g'ri nom bering:"
echo "  mv <eski-nom> <to'g'ri-nom>"
echo ""
echo "To'g'ri nomlar:"
echo "  parda-bobo.jpg       - PARDA BOBO RESTORANI"
echo "  juma-bobo.jpg        - JUMA BOBO SAVDO MAJMUASI"
echo "  lego-metal.jpg       - LEGO METAL"
echo "  sabrina.jpg          - SABRINA"
echo "  sas-telefon.jpg      - SAS TELEFON USTAXONA"
echo "  mira-gold.jpg        - Mira Gold"
echo "  mubina-shoes.jpg     - MUBINA SHOES"
echo "  feruz-market.jpg     - FERUZ MARKET"
echo "  kitoblar-prezident.jpg - Prezident kitoblari"
echo "  pearson-btec.jpg     - Pearson BTEC"
echo "  tarjimai-hol.jpg     - Milliy g'urur devori"
