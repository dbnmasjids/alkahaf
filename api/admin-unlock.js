import crypto from "node:crypto";

/**
 * Gives the admin page the GitHub token and Backblaze key stored in Vercel
 * environment variables. Secrets are returned only after the editor password
 * matches, or when a browser that is already signed in presents the current
 * GitHub token.
 *
 * Vercel environment variables:
 *   ADMIN_EDITOR_PASSWORD
 *   GITHUB_TOKEN
 *   GITHUB_TOKEN_EXPIRES   optional, YYYY-MM-DD
 *   B2_APPLICATION_KEY
 */

const sameSecret = (given, expected) => {
  const left = crypto.createHash("sha256").update(String(given)).digest();
  const right = crypto.createHash("sha256").update(String(expected)).digest();
  return crypto.timingSafeEqual(left, right);
};

const readBody = async (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body) {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
};

const send = (res, status, body) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(status).json(body);
};

export default async function handler(req, res) {
  const password = process.env.ADMIN_EDITOR_PASSWORD || "";
  const github = process.env.GITHUB_TOKEN || "";
  const b2 = process.env.B2_APPLICATION_KEY || "";
  const expires = process.env.GITHUB_TOKEN_EXPIRES || "";
  const configured = Boolean(password && github && b2);

  if (req.method === "GET") {
    send(res, 200, { configured });
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    send(res, 405, { error: "Method not allowed" });
    return;
  }

  if (!configured) {
    send(res, 503, { configured: false });
    return;
  }

  const body = await readBody(req);
  const passwordOk = typeof body.password === "string" && sameSecret(body.password, password);
  const tokenOk = typeof body.token === "string" && body.token.length > 0 && sameSecret(body.token, github);

  if (!passwordOk && !tokenOk) {
    send(res, 401, { configured: true, error: "Unauthorized" });
    return;
  }

  send(res, 200, {
    configured: true,
    github,
    b2,
    expires: /^\d{4}-\d{2}-\d{2}$/.test(expires) ? expires : "",
  });
}
