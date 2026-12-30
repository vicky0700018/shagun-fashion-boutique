import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/Icon";
import { pageMeta } from "@/store/meta";
import { DEFAULT_ADMIN } from "@/store/seed";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      ...pageMeta("Admin Login – SHAGUN", "Sign in to manage the SHAGUN demo store."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { data, login, loggedIn, hydrated } = useStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && loggedIn) void navigate({ to: "/admin/dashboard", replace: true });
  }, [hydrated, loggedIn, navigate]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter both the username and the password.");
      return;
    }
    if (!login(username, password)) {
      setError("The username or password is incorrect.");
      return;
    }
    void navigate({ to: "/admin/dashboard" });
  };

  const demoUser = data.admin.username || DEFAULT_ADMIN.username;
  const demoPass = data.admin.password || DEFAULT_ADMIN.password;

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary px-4 py-12">
      <div className="w-full max-w-md rounded-md border border-border bg-card p-8 shadow-soft">
        <p className="text-center font-serif text-4xl font-semibold tracking-[0.22em] text-primary">
          SHAGUN
        </p>
        <h1 className="mt-2 text-center text-2xl text-foreground">Admin Login</h1>

        <div className="mt-6 rounded-sm border border-gold/50 bg-secondary/60 p-4 text-sm">
          <p className="font-medium text-primary">Demo credentials</p>
          <p className="mt-1">
            Username: <code>{demoUser}</code>
          </p>
          <p>
            Password: <code>{demoPass}</code>
          </p>
          <button
            type="button"
            className="btn-outline mt-3 w-full py-2!"
            onClick={() => {
              setUsername(demoUser);
              setPassword(demoPass);
              setError("");
            }}
          >
            Auto Fill Credentials
          </button>
        </div>

        <form onSubmit={submit} noValidate className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Username</span>
            <input
              className="field"
              value={username}
              autoComplete="username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Password</span>
            <span className="relative block">
              <input
                className="field pr-11!"
                type={show ? "text" : "password"}
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-primary"
              >
                <Icon name={show ? "eye-off" : "eye"} className="h-4 w-4" />
              </button>
            </span>
          </label>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary w-full">
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/" className="text-muted-foreground hover:text-primary">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
