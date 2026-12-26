# Recover BARROS Surface v0.1.0

Download the four attached files from the [release](https://github.com/Apotheosys1982/barros-surface/releases/tag/v0.1.0) into an empty folder. Use the explicitly named tarball for the checksum test. GitHub also generates its own source links.

```sh
shasum -a 256 -c SHA256SUMS
git clone --branch v0.1.0 surface-v0.1.0.bundle recovered
cd recovered
git rev-parse HEAD
git bundle verify ../surface-v0.1.0.bundle
python3 - <<'PY'
import hashlib, json, pathlib, subprocess
inv = json.loads(pathlib.Path('../source-inventory.json').read_text())
assert subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip() == inv['commit']
assert set(subprocess.check_output(['git','ls-files'],text=True).splitlines()) == set(inv['files'])
for name, record in inv['files'].items():
    data = pathlib.Path(name).read_bytes()
    assert len(data) == record['bytes'] and hashlib.sha256(data).hexdigest() == record['sha256'], name
print('Verified', len(inv['files']), 'files')
PY
npm ci --ignore-scripts
npm run build
npm start
```

A source-only alternative is `tar -xzf surface-v0.1.0.tar.gz` followed by the gallery build in the extracted tree. The bundle retains history. Neither archive includes node_modules, private records or controlled dependency archives. A cold npm install needs registry access. A populated cache can support `npm ci --offline --ignore-scripts`.

Open http://127.0.0.1:4186 and try a correction and cancel an approval. In another terminal run `npm test` in the gallery repository root. Compare built files with [the release receipt](BLACKBOX.json). The hosting service consumes `_headers` as configuration and may add a hosting comment to HTML.
