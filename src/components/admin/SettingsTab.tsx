import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Icon } from "@/components/site/Icon";
import type { StoreData } from "@/store/types";

import { ConfirmDialog } from "./ConfirmDialog";

interface SettingsTabProps {
  data: StoreData;
  update: (change: (d: StoreData) => StoreData, log?: string) => boolean;
  resetDemo: () => void;
  onLogout: () => void;
}

export function SettingsTab({ data, update, resetDemo, onLogout }: SettingsTabProps) {
  const [name, setName] = useState(data.admin.name);
  const [username, setUsername] = useState(data.admin.username);

  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setName(data.admin.name);
    setUsername(data.admin.username);
  }, [data.admin.name, data.admin.username]);

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !name.trim()) {
      toast.error("Name and username are required.");
      return;
    }
    const ok = update(
      (prev) => ({
        ...prev,
        admin: {
          ...prev.admin,
          name: name.trim(),
          username: username.trim(),
        },
      }),
      "Updated admin profile",
    );
    if (ok) toast.success("Admin profile updated.");
  };

  const changePassword = (e: FormEvent) => {
    e.preventDefault();
    if (currentPwd !== data.admin.password) {
      toast.error("Current password is incorrect.");
      return;
    }
    if (newPwd.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (newPwd !== confirmPwd) {
      toast.error("New password and confirmation do not match.");
      return;
    }
    const ok = update(
      (prev) => ({
        ...prev,
        admin: { ...prev.admin, password: newPwd },
      }),
      "Changed admin demo password",
    );
    if (ok) {
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      toast.success("Demo password updated.");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Account</p>
        <h1 className="mt-1 text-4xl text-primary">Admin Settings</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile */}
        <form
          onSubmit={saveProfile}
          className="space-y-4 rounded-md border border-border bg-card p-6 shadow-card"
        >
          <h2 className="text-2xl text-primary">Admin Profile</h2>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Display Name</span>
            <input
              className="field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Login Username</span>
            <input
              className="field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn-primary px-5! py-2.5!">
            Save Profile
          </button>
        </form>

        {/* Change Password */}
        <form
          onSubmit={changePassword}
          className="space-y-4 rounded-md border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl text-primary">Change Demo Password</h2>
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
            >
              <Icon name={showPwd ? "eye-off" : "eye"} className="h-4 w-4" />
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Current Password</span>
            <input
              type={showPwd ? "text" : "password"}
              className="field"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">New Password</span>
            <input
              type={showPwd ? "text" : "password"}
              className="field"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Confirm New Password</span>
            <input
              type={showPwd ? "text" : "password"}
              className="field"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn-primary px-5! py-2.5!">
            Update Password
          </button>
        </form>
      </div>

      {/* Demo Data & Session */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-card p-6 shadow-card">
        <div>
          <h2 className="text-2xl text-primary">Demo Storage & Session</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            All changes are stored locally in this browser. Resetting restores the original 20 demo
            products, categories, collections, banners, and default credentials.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="btn-outline px-4! py-2.5!"
          >
            Reset Demo Data
          </button>
          <button type="button" onClick={onLogout} className="btn-primary px-5! py-2.5!">
            <Icon name="logout" className="h-4 w-4" />
            Logout
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset Demo Store"
        description="Restore all products, categories, collections, banners, content, and credentials back to the initial SHAGUN demo state?"
        confirmLabel="Reset Demo"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemo();
          setConfirmReset(false);
          toast.success("Demo store restored to defaults.");
        }}
      />
    </div>
  );
}
