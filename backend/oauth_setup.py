"""One-time local helper to obtain a Gmail API refresh token via OAuth 2.0.

Usage:
    python oauth_setup.py

Requires in backend/.env:
    GMAIL_OAUTH_CLIENT_ID=...
    GMAIL_OAUTH_CLIENT_SECRET=...
    GMAIL_USER=wilsonpinto1994@gmail.com
    CONTACT_EMAIL=wilsonpinto@gmail.com

It opens the system browser, waits for Google's redirect to http://localhost:53682/,
exchanges the authorization code for a refresh token, stores it in backend/.env
(as GMAIL_OAUTH_REFRESH_TOKEN), and sends a test email.
"""

import base64
import http.server
import json
import os
import re
import socketserver
import subprocess
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(ROOT, ".env")
PORT = 53682
REDIRECT_URI = f"http://localhost:{PORT}/"
SCOPE = "https://www.googleapis.com/auth/gmail.send"


def load_env():
    env = {}
    if os.path.exists(ENV_PATH):
        with open(ENV_PATH, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def set_env_value(key, value):
    lines = []
    if os.path.exists(ENV_PATH):
        with open(ENV_PATH, encoding="utf-8") as f:
            lines = f.read().splitlines()
    replaced = False
    for i, line in enumerate(lines):
        if line.strip().startswith(key + "="):
            lines[i] = f'{key}="{value}"'
            replaced = True
            break
    if not replaced:
        lines.append(f'{key}="{value}"')
    with open(ENV_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


result = {"code": None, "error": None, "state": None}


class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        result["code"] = qs.get("code", [None])[0]
        result["state"] = qs.get("state", [None])[0]
        result["error"] = qs.get("error", [None])[0]
        body = (
            "<html><body style='font-family:sans-serif;padding:40px'>"
            + ("<h2>Authorization complete. You can close this tab.</h2>"
               if result["code"] else
               f"<h2>Authorization failed: {result['error']}</h2>")
            + "</body></html>"
        )
        data = body.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass


def main():
    env = load_env()
    client_id = env.get("GMAIL_OAUTH_CLIENT_ID", "")
    client_secret = env.get("GMAIL_OAUTH_CLIENT_SECRET", "")
    gmail_user = env.get("GMAIL_USER", "")

    if not client_id or client_id.startswith("PASTE") or not client_secret or client_secret.startswith("PASTE"):
        print("ERROR: set GMAIL_OAUTH_CLIENT_ID and GMAIL_OAUTH_CLIENT_SECRET in backend/.env first.")
        sys.exit(1)

    auth_params = {
        "client_id": client_id,
        "redirect_uri": REDIRECT_URI,
        "response_type": "code",
        "scope": SCOPE,
        "access_type": "offline",
        "prompt": "consent",
        "login_hint": gmail_user,
    }
    auth_url = "https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode(auth_params)

    server = socketserver.TCPServer(("127.0.0.1", PORT), Handler)
    server.timeout = 900
    t = threading.Thread(target=server.handle_request, daemon=True)
    t.start()

    print("=" * 70, flush=True)
    print("Open this URL in your browser and sign in as", gmail_user, ":", flush=True)
    print(auth_url, flush=True)
    print("=" * 70, flush=True)
    try:
        webbrowser.open(auth_url)
    except Exception:
        pass

    print("Waiting for Google redirect on", REDIRECT_URI, "...", flush=True)
    t.join(timeout=900)
    server.server_close()

    if result["error"]:
        print("ERROR: Google returned:", result["error"])
        sys.exit(1)
    if not result["code"]:
        print("ERROR: no authorization code received (timed out).")
        print("If you saw 'redirect_uri_mismatch', add this exact URI to your OAuth client's")
        print("Authorized redirect URIs in Google Cloud Console:", REDIRECT_URI)
        sys.exit(1)

    token_data = urllib.parse.urlencode({
        "client_id": client_id,
        "client_secret": client_secret,
        "code": result["code"],
        "grant_type": "authorization_code",
        "redirect_uri": REDIRECT_URI,
    }).encode("utf-8")
    try:
        with urllib.request.urlopen(
            urllib.request.Request(
                "https://oauth2.googleapis.com/token",
                data=token_data,
                headers={"Content-Type": "application/x-www-form-urlencoded"},
                method="POST",
            ),
            timeout=30,
        ) as resp:
            token_json = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print("ERROR exchanging code:", e.code, e.read().decode("utf-8", errors="replace"))
        sys.exit(1)

    refresh_token = token_json.get("refresh_token")
    if not refresh_token:
        print("ERROR: no refresh_token in response:", token_json)
        sys.exit(1)

    set_env_value("GMAIL_OAUTH_REFRESH_TOKEN", refresh_token)
    print("Refresh token saved to backend/.env")

    # Send a test email using the backend's send_contact_email
    sys.path.insert(0, ROOT)
    os.environ["GMAIL_OAUTH_CLIENT_ID"] = client_id
    os.environ["GMAIL_OAUTH_CLIENT_SECRET"] = client_secret
    os.environ["GMAIL_OAUTH_REFRESH_TOKEN"] = refresh_token
    os.environ["GMAIL_USER"] = gmail_user
    os.environ["CONTACT_EMAIL"] = env.get("CONTACT_EMAIL", gmail_user)
    import logging
    logging.basicConfig(level=logging.INFO)
    import server
    server.send_contact_email("Portfolio Contact Form", "Test message: email sending is now configured and working.")
    print("Test email attempted - check logs above / recipient inbox.")


if __name__ == "__main__":
    main()
