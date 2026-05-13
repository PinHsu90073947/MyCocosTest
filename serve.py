#!/usr/bin/env python3
"""
Cocos Web build server.

Serves the build/web-mobile folder with correct Content-Encoding headers for
Brotli (.br) and Gzip (.gz) compressed assets. Required for Cocos Creator
builds that use wasmCompressionMode = brotli, since the .wasm.br files need
the browser to decompress them transparently.

Usage:
    python3 serve.py            # serves ./build/web-mobile on :8080
    python3 serve.py 9000       # custom port
    python3 serve.py 9000 ./somepath
"""
import http.server
import socketserver
import sys
import os

DEFAULT_PORT = 8080
DEFAULT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build', 'web-mobile')

# Map original extension -> Content-Type and Content-Encoding
ENCODING_MAP = {
    '.br': 'br',
    '.gz': 'gzip',
}

MIME_OVERRIDE = {
    '.wasm': 'application/wasm',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.br': None,    # decided by inner ext
    '.gz': None,
}


class CocosHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # CORS / cache friendly
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Cross-Origin-Opener-Policy', 'same-origin')
        self.send_header('Cross-Origin-Embedder-Policy', 'require-corp')
        super().end_headers()

    def guess_type(self, path):
        # If file ends with .br or .gz, look at the inner extension for MIME
        for suffix, encoding in ENCODING_MAP.items():
            if path.endswith(suffix):
                inner = path[:-len(suffix)]
                _, ext = os.path.splitext(inner)
                mime = MIME_OVERRIDE.get(ext)
                if mime:
                    return mime
                return super().guess_type(inner)
        return super().guess_type(path)

    def send_head(self):
        path = self.translate_path(self.path)
        for suffix, encoding in ENCODING_MAP.items():
            if path.endswith(suffix) and os.path.isfile(path):
                # Send the compressed file with Content-Encoding so browser
                # decompresses it transparently.
                try:
                    f = open(path, 'rb')
                except OSError:
                    self.send_error(404, 'File not found')
                    return None
                fs = os.fstat(f.fileno())
                self.send_response(200)
                self.send_header('Content-Type', self.guess_type(path))
                self.send_header('Content-Encoding', encoding)
                self.send_header('Content-Length', str(fs[6]))
                self.send_header('Last-Modified', self.date_time_string(fs.st_mtime))
                self.end_headers()
                return f
        return super().send_head()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    directory = sys.argv[2] if len(sys.argv) > 2 else DEFAULT_DIR
    if not os.path.isdir(directory):
        print(f'Directory not found: {directory}')
        sys.exit(1)
    os.chdir(directory)

    class ReuseTCPServer(socketserver.TCPServer):
        allow_reuse_address = True

    with ReuseTCPServer(('', port), CocosHandler) as httpd:
        print(f'Serving {directory}')
        print(f'  http://localhost:{port}')
        print(f'  Content-Encoding: br/gzip enabled for .br/.gz files')
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\nbye')


if __name__ == '__main__':
    main()
