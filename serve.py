#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Serve the ELMasry010 PS4 host over HTTP with correct MIME types and security headers.

AppCache requires the manifest to be served as `text/cache-manifest`;
Python's http.server doesn't know that extension, so we add it here.
Run:  python serve.py [port]   (default 8000, binds 0.0.0.0 for LAN/PS4)
"""
import http.server
import mimetypes
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.dirname(os.path.abspath(__file__))

# The one MIME type that matters for PS4 AppCache.
mimetypes.add_type('text/cache-manifest', '.manifest')
# Payload loader bins/elfs are fetched as binary.
mimetypes.add_type('application/octet-stream', '.elf')
# WebAssembly for future use
mimetypes.add_type('application/wasm', '.wasm')

# Security Headers (no CSP: the host relies on inline handlers and inline scripts)
SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
}


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # PS4 WebKit: no CORS surprises on same-origin LAN host.
        self.send_header('Cache-Control', 'no-store')
        # Security headers
        for header, value in SECURITY_HEADERS.items():
            self.send_header(header, value)
        # Gzip hint for compressible types
        if self.path.endswith(('.js', '.css', '.html', '.json', '.manifest', '.svg', '.txt', '.xml', '.webmanifest')):
            self.send_header('Vary', 'Accept-Encoding')
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write('%s - %s\n' % (self.address_string(), fmt % args))

    def guess_type(self, path):
        """Override to add proper MIME types."""
        mimetype = super().guess_type(path)
        # Ensure manifest files have correct type
        if path.endswith('.manifest'):
            return 'text/cache-manifest'
        if path.endswith('.elf'):
            return 'application/octet-stream'
        if path.endswith('.wasm'):
            return 'application/wasm'
        return mimetype


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == '__main__':
    with Server(('0.0.0.0', PORT), Handler) as httpd:
        print('ELMasry010 host serving on http://0.0.0.0:%d  (root=%s)' % (PORT, ROOT))
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\nstopped')
