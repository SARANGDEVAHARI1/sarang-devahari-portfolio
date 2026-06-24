from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser


HOST = "127.0.0.1"
PORT = 8000


class PortfolioHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    server = ThreadingHTTPServer((HOST, PORT), PortfolioHandler)
    url = f"http://{HOST}:{PORT}/index.html"

    print("Sarang Devahari portfolio is running.")
    print(f"Open: {url}")
    print("Press Ctrl+C to stop the server.")

    webbrowser.open(url)
    server.serve_forever()


if __name__ == "__main__":
    main()
