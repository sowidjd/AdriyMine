#!/bin/bash
# Unduh ulang semua efek Mixkit di katalog.json ke audio/ (file tidak diunggah ke GitHub), lalu buat versi rapi di normal/.
# Pakai: bash unduh.sh   (sekitar 2 GB; file yang sudah ada dilewati)
cd "$(dirname "$0")" && mkdir -p audio
python3 -c "
import json,re
for x in json.load(open('katalog.json')):
  m=re.search(r'-(\d+)\.(wav|mp3)$',x['file']); print(m.group(1)+'.'+m.group(2), x['file'])" | (cd audio && xargs -P 8 -n 2 sh -c '[ -s "$1" ] || curl -sfL --retry 3 --max-time 120 -o "$1" "https://assets.mixkit.co/active_storage/sfx/${0%.*}/$0" || echo "GAGAL $0 $1"')
python3 katalogkan.py 2>/dev/null || /root/vox/bin/python katalogkan.py
