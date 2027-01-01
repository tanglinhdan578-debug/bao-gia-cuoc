#!/bin/bash
# Lấy bộ đọc chữ (Apache-2.0) từ npm vào thư mục doc-anh/: ./lay-bo-doc.sh <nơi đặt>
set -e
RA=$(realpath -m "${1:-doc-anh}"); CHO=$(mktemp -d); mkdir -p "$RA"; cd "$CHO"; npm init -y >/dev/null; npm i --silent --ignore-scripts tesseract.js@5.1.1 tesseract.js-core@5.1.1 @tesseract.js-data/vie@1.0.0
cp node_modules/tesseract.js/dist/tesseract.min.js "$RA/"; cp node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js "$RA/"
# Lỗi của tesseract.js 5.1.1: truyền dữ liệu chữ trực tiếp thì ghép nhầm dữ liệu vào tên ngôn ngữ. Sửa đúng 1 chỗ, lệch là dừng
python3 - "$RA" <<'P'
import sys
s=open('node_modules/tesseract.js/dist/worker.min.js',encoding='utf-8').read();i=105960
b=s.encode();assert b[i:i+4]==b'data','bản worker khác, xem lại';open(sys.argv[1]+'/worker.min.js','wb').write(b[:i]+b'code'+b[i+4:])
P
f=$(ls node_modules/@tesseract.js-data/vie/4.0.0_best_int/vie.traineddata*); case "$f" in *.gz) gzip -dc "$f";; *) cat "$f";; esac | base64 -w0 > "$RA/vie.txt"
cp node_modules/tesseract.js/LICENSE.md "$RA/LICENSE.txt"; cp "$(dirname "$(realpath "$OLDPWD/$0" 2>/dev/null || echo "$0")")/docanh.js" "$RA/" 2>/dev/null || true; rm -rf "$CHO"; ls -la "$RA"
