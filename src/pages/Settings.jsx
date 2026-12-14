import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  Save,
  RotateCcw,
  Mail,
  Phone,
  Lock,
  Check,
  AlertCircle,
  Settings as SettingsIcon,
} from "lucide-react";

// Default Settings
const defaultProfile = {
  name: "Admin User",
  email: "admin@example.com",
  phone: "+91 9876543210",
  role: "Administrator",
};

const defaultNotifications = {
  orders: true,
  customers: true,
  products: false,
  reports: true,
  email: true,
};

// Load saved settings from localStorage
const loadSettings = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) return { ...defaultValue };

    const parsed = JSON.parse(saved);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return { ...defaultValue };
    }

    return { ...defaultValue, ...parsed };
  } catch (error) {
    console.error(`Could not load ${key}:`, error);
    return { ...defaultValue };
  }
};

// Save settings and report whether localStorage succeeded
const saveSettings = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key}:`, error);
    return false;
  }
};

function Settings() {
  // States
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState(() =>
    loadSettings("dashboardProfile", defaultProfile)
  );

  const [notifications, setNotifications] = useState(() =>
    loadSettings("dashboardNotifications", defaultNotifications)
  );

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const [message, setMessage] = useState({
    text: "",
    type: "success",
  });

  // Tabs
  const tabs = [
    { name: "Profile", icon: User },
    { name: "Notifications", icon: Bell },
    { name: "Security", icon: Shield },
    { name: "Appearance", icon: Palette },
  ];

  // Notification Items
  const notificationItems = [
    {
      key: "orders",
      title: "Order Notifications",
      description: "Receive updates about new orders.",
    },
    {
      key: "customers",
      title: "Customer Notifications",
      description: "Get notified when new customers register.",
    },
    {
      key: "products",
      title: "Product Notifications",
      description: "Receive product and inventory updates.",
    },
    {
      key: "reports",
      title: "Report Notifications",
      description: "Get updates about business reports.",
    },
    {
      key: "email",
      title: "Email Notifications",
      description: "Receive notifications through email.",
    },
  ];

  // Password Fields
  const passwordFields = [
    { key: "current", label: "Current Password" },
    { key: "newPassword", label: "New Password" },
    { key: "confirm", label: "Confirm New Password" },
  ];

  // Show Success / Error Message
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
  };

  // Profile Change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Profile
  const handleSave = (e) => {
    e.preventDefault();

    const saved = saveSettings("dashboardProfile", profile);

    if (saved) {
      showMessage("Profile settings saved successfully!");
    } else {
      showMessage(
        "Could not save profile settings. Please check your browser storage.",
        "error"
      );
    }
  };

  // Notification Toggle
  const handleNotificationChange = (key) => {
    const updatedNotifications = {
      ...notifications,
      [key]: !notifications[key],
    };

    setNotifications(updatedNotifications);

    const saved = saveSettings(
      "dashboardNotifications",
      updatedNotifications
    );

    if (saved) {
      showMessage("Notification preference saved successfully!");
    } else {
      showMessage(
        "Could not save notification preferences.",
        "error"
      );
    }
  };

  // Update Password
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!password.current.trim()) {
      showMessage("Please enter your current password.", "error");
      return;
    }

    if (password.newPassword.length < 6) {
      showMessage(
        "New password must contain at least 6 characters.",
        "error"
      );
      return;
    }

    if (password.newPassword !== password.confirm) {
      showMessage("New passwords do not match!", "error");
      return;
    }

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });

    showMessage("Password form validated successfully!");
  };

  // Forgot Password
  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!resetEmail.trim()) {
      showMessage("Please enter your email address.", "error");
      return;
    }

    showMessage(
      "If this email is registered, a password reset link has been sent!"
    );

    setResetEmail("");
  };

  // Reset All Settings
  const resetSettings = () => {
    const profileSaved = saveSettings(
      "dashboardProfile",
      defaultProfile
    );

    const notificationsSaved = saveSettings(
      "dashboardNotifications",
      defaultNotifications
    );

    if (!profileSaved || !notificationsSaved) {
      showMessage(
        "Could not save all default settings. Please try again.",
        "error"
      );
      return;
    }

    setProfile({ ...defaultProfile });
    setNotifications({ ...defaultNotifications });

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });

    setResetEmail("");
    setShowForgotPassword(false);

    showMessage("All settings restored to default values!");
  };

  return (
    <div className="min-w-0 space-y-6 text-white sm:space-y-8">
      <header className="relative isolate overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950/50 p-5 shadow-xl shadow-black/10 sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
            <SettingsIcon size={14} />
            Preferences
          </p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Settings
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
          Manage your account, preferences and dashboard settings.
        </p>
        </div>
      </header>

      {/* Success / Error Message */}
      {message.text && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-5 shadow-sm shadow-black/10 ${
            message.type === "error"
              ? "border-rose-500/20 bg-rose-500/8 text-rose-300"
              : "border-blue-500/20 bg-blue-500/8 text-blue-200"
          }`}
        >
          {message.type === "error" ? (
            <AlertCircle size={18} />
          ) : (
            <Check size={18} />
          )}

          {message.text}
        </div>
      )}

      {/* Settings Layout */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-4">

        {/* Sidebar Tabs */}
        <div className="dashboard-surface h-fit p-2.5">
          <p className="mb-2 hidden px-3 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 lg:block">
            Preferences
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.name;

              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.name);
                    setMessage({ text: "", type: "success" });
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-500/9 text-blue-200 ring-1 ring-inset ring-blue-400/15"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
                  }`}
                >
                  <Icon size={18} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Settings Content */}
        <div className="min-w-0 lg:col-span-3">

          {/* PROFILE SETTINGS */}
          {activeTab === "Profile" && (
            <div className="dashboard-surface min-w-0 p-5 sm:p-6 lg:p-7">

              <div className="mb-6 border-b border-slate-800/80 pb-5">
                <h2 className="text-lg font-semibold tracking-tight text-slate-100">
                  Profile Information
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Update your personal account information.
                </p>
              </div>

              <form onSubmit={handleSave} className="max-w-2xl space-y-5">

                <div className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/35 p-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blue-400 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-blue-950/30 ring-1 ring-inset ring-white/15">
                    {profile.name.charAt(0).toUpperCase() || "A"}
                  </div>

                  <div>
                    <p className="font-semibold text-slate-100">{profile.name}</p>
                    <p className="text-sm text-slate-400">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-name"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Full Name
                  </label>

                  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                    <User size={18} className="text-slate-500" />

                    <input
                      id="profile-name"
                      type="text"
                      name="name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      required
                      className="w-full min-w-0 bg-transparent py-3 text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-email"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Email Address
                  </label>

                  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                    <Mail size={18} className="text-slate-500" />

                    <input
                      id="profile-email"
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      required
                      className="w-full min-w-0 bg-transparent py-3 text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Phone Number
                  </label>

                  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                    <Phone size={18} className="text-slate-500" />

                    <input
                      id="profile-phone"
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleProfileChange}
                      className="w-full min-w-0 bg-transparent py-3 text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="dashboard-primary-button"
                >
                  <Save size={17} />
                  Save Changes
                </button>

              </form>
            </div>
          )}

          {/* NOTIFICATION SETTINGS */}
          {activeTab === "Notifications" && (
            <div className="dashboard-surface min-w-0 p-5 sm:p-6 lg:p-7">

              <div className="mb-6 border-b border-slate-800/80 pb-5">
                <h2 className="text-lg font-semibold tracking-tight text-slate-100">
                  Notification Preferences
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Choose which notifications you want to receive.
                </p>
              </div>

              <div className="space-y-1">
                {notificationItems.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 rounded-xl border-b border-slate-800/70 px-3 py-4 transition-colors last:border-0 hover:bg-slate-800/25 sm:px-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-100">
                        {item.title}
                      </p>

                      <p className="mt-1 text-sm leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-label={item.title}
                      aria-checked={notifications[item.key]}
                      onClick={() =>
                        handleNotificationChange(item.key)
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full border border-white/5 transition-colors duration-200 focus-visible:outline-offset-4 ${
                        notifications[item.key]
                          ? "bg-blue-500"
                          : "bg-slate-700/80"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                          notifications[item.key]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY SETTINGS */}
          {activeTab === "Security" && (
            <div className="dashboard-surface min-w-0 p-5 sm:p-6 lg:p-7">

              <div className="mb-6 border-b border-slate-800/80 pb-5">
                <h2 className="text-lg font-semibold tracking-tight text-slate-100">
                  {showForgotPassword
                    ? "Forgot Password"
                    : "Security Settings"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {showForgotPassword
                    ? "Enter your email to request a password reset."
                    : "Manage your account password."}
                </p>
              </div>

              {showForgotPassword ? (

                /* FORGOT PASSWORD FORM */
                <form
                  onSubmit={handleForgotPassword}
                  className="max-w-2xl space-y-5"
                >
                  <div>
                    <label
                      htmlFor="reset-email"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Email Address
                    </label>

                    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                      <Mail size={18} className="text-slate-500" />

                      <input
                        id="reset-email"
                        type="email"
                        required
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        className="w-full min-w-0 bg-transparent py-3 text-slate-100 outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="dashboard-primary-button w-full"
                  >
                    Send Reset Link
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(false);
                      setMessage({ text: "", type: "success" });
                    }}
                    className="text-sm font-medium text-blue-300 transition-colors hover:text-blue-200"
                  >
                    ← Back to Password Settings
                  </button>
                </form>

              ) : (

                /* UPDATE PASSWORD FORM */
                <>
                  <form
                    onSubmit={handlePasswordChange}
                    className="max-w-2xl space-y-5"
                  >
                    {passwordFields.map((item) => (
                      <div key={item.key}>
                        <label
                          htmlFor={`password-${item.key}`}
                          className="mb-2 block text-sm font-medium text-slate-300"
                        >
                          {item.label}
                        </label>

                        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10">
                          <Lock size={18} className="text-slate-500" />

                          <input
                            id={`password-${item.key}`}
                            type="password"
                            required
                            minLength={
                              item.key === "current" ? 1 : 6
                            }
                            value={password[item.key]}
                            onChange={(e) =>
                              setPassword((prev) => ({
                                ...prev,
                                [item.key]: e.target.value,
                              }))
                            }
                            placeholder={item.label}
                            className="w-full min-w-0 bg-transparent py-3 text-slate-100 outline-none"
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      type="submit"
                      className="dashboard-primary-button"
                    >
                      <Shield size={17} />
                      Update Password
                    </button>
                  </form>

                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(true);
                      setMessage({ text: "", type: "success" });
                    }}
                    className="mt-5 text-sm font-medium text-blue-300 transition-colors hover:text-blue-200"
                  >
                    Forgot Password?
                  </button>
                </>
              )}

              <p className="mt-5 max-w-2xl rounded-xl border border-slate-800/70 bg-slate-950/30 px-4 py-3 text-xs leading-5 text-slate-500">
                Demo only: password reset requests are simulated.
                No email is actually sent and no account password
                is changed or stored.
              </p>

            </div>
          )}

          {/* APPEARANCE SETTINGS */}
          {activeTab === "Appearance" && (
            <div className="dashboard-surface min-w-0 p-5 sm:p-6 lg:p-7">

              <div className="mb-6 border-b border-slate-800/80 pb-5">
                <h2 className="text-lg font-semibold tracking-tight text-slate-100">
                  Appearance Settings
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Customize the look of your dashboard.
                </p>
              </div>

              <div>
                <p className="font-medium text-slate-100">Dashboard Theme</p>

                <p className="mt-1 text-sm text-slate-400">
                  Your dashboard currently uses dark mode.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Dark Mode */}
                  <div className="rounded-2xl border border-blue-400/40 bg-slate-950/45 p-4 ring-1 ring-inset ring-blue-400/10">
                    <div className="mb-3 h-20 rounded-xl border border-slate-700/70 bg-slate-900 p-3">
                      <div className="h-3 w-16 rounded bg-blue-500" />
                      <div className="mt-3 h-2 w-full rounded bg-slate-700" />
                      <div className="mt-2 h-2 w-3/4 rounded bg-slate-700" />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">
                        Dark Mode
                      </span>

                      <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-300">
                        Active
                      </span>
                    </div>
                  </div>

                  {/* Light Mode */}
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-800/40 p-4 opacity-55">
                    <div className="mb-3 h-20 rounded-xl bg-slate-100 p-3">
                      <div className="h-3 w-16 rounded bg-blue-500" />
                      <div className="mt-3 h-2 w-full rounded bg-slate-300" />
                      <div className="mt-2 h-2 w-3/4 rounded bg-slate-300" />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">
                        Light Mode
                      </span>

                      <span className="text-xs text-slate-400">
                        Coming Soon
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* RESET SETTINGS */}
      <div className="dashboard-surface flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">

        <div>
          <h3 className="font-semibold text-slate-100">Reset Settings</h3>

          <p className="mt-1 text-sm leading-5 text-slate-500">
            Restore the demo settings to their default values.
          </p>
        </div>

        <button
          type="button"
          onClick={resetSettings}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/4 px-4 py-3 text-sm font-semibold text-rose-300 transition-all hover:border-rose-400/40 hover:bg-rose-500/9 active:scale-[0.99] sm:w-auto"
        >
          <RotateCcw size={17} />
          Reset Settings
        </button>

      </div>
    </div>
  );
}

export default Settings;
