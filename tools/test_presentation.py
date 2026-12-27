from presentation import verify
from pathlib import Path
from urllib.parse import urlsplit
import unittest
url='https://barros-surface.netlify.app/'
files=Path(__file__).resolve().parents[1]/'presentation/files'
def load(u):
    path=urlsplit(u).path[1:]
    return (files/path if path else files.parent/'head.html').read_bytes()
class Gates(unittest.TestCase):
    def test_control(self):verify(url,fetch=load)
    def test_tag(self):
        with self.assertRaisesRegex(ValueError,'missing og:title'):verify(url,fetch=lambda u:load(u).replace(b'og:title',b'x:title'))
    def test_card(self):
        with self.assertRaisesRegex(ValueError,'missing file'):verify(url,fetch=lambda u:None if u.endswith('.jpg') else load(u))
    def test_dimensions(self):
        with self.assertRaisesRegex(ValueError,'icon dimensions'):verify(url,fetch=lambda u:next(files.glob('*32-*.png')).read_bytes() if '180-' in u else load(u))
    def test_manifest(self):
        with self.assertRaises(FileNotFoundError):verify(url,fetch=lambda u:load(u).replace(b'app.webmanifest',b'missing.webmanifest'))
if __name__=='__main__':unittest.main()
