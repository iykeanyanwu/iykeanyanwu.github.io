"""Local dev server that mirrors GitHub Pages clean URLs.

Serves this repo's static files and maps extensionless paths to
their `.html` file (e.g. `/about` -> `about.html`), matching how
GitHub Pages serves the deployed site.

Usage:
    python3 server.py [port]
"""

from http.server import HTTPServer, SimpleHTTPRequestHandler
import os
import sys


class CleanUrlHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        translated = super().translate_path(path)
        if not os.path.exists(translated) and not os.path.splitext(translated)[1]:
            fallback = translated + ".html"
            if os.path.exists(fallback):
                return fallback
        return translated


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    HTTPServer(("", port), CleanUrlHandler).serve_forever()
