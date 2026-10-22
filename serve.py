"""Local preview server for the wireframe and prototype.
Same as `python3 -m http.server`, but tells the browser never to cache,
so a normal refresh always shows the latest design."""
import http.server, socket, sys, functools

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        super().end_headers()

class DualStack(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET6
    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()

port, folder = int(sys.argv[1]), sys.argv[2]
print(f'Preview: http://localhost:{port}  (Ctrl+C to stop)')
DualStack(('::', port), functools.partial(NoCache, directory=folder)).serve_forever()
