const productionLauncherOrigins = [
  "https://app.edcloud.dev",
  "https://portal.edcloud.dev",
  "https://student.edcloud.dev",
  "https://reader.edcloud.dev",
];
const isLocalDevelopment =
  window.location.hostname === "localhost" &&
  (window.location.protocol === "http:" || window.location.protocol === "https:");
const trustedLauncherOrigins = Object.freeze([
  ...productionLauncherOrigins,
  ...(isLocalDevelopment ? [window.location.origin] : []),
]);

const authGate = document.getElementById("authGate");
const authTitle = document.getElementById("authTitle");
const authMessage = document.getElementById("authMessage");
const toolRoot = document.querySelector(".tool, .page-shell");
const startupScripts = document
  .querySelector("script[data-startup-scripts]")
  ?.dataset.startupScripts?.trim()
  .split(/\s+/)
  .filter(Boolean);

function showStartupError(title, message) {
  authGate.classList.add("is-error");
  authGate.setAttribute("role", "alert");
  authGate.setAttribute("aria-live", "assertive");
  authTitle.textContent = title;
  authMessage.textContent = message;
  authTitle.setAttribute("tabindex", "-1");
  authTitle.focus();
}

function loadClassicScript(source) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${source}.`));
    document.body.appendChild(script);
  });
}

async function startTool() {
  try {
    const { authenticateEdCloudTool } = await import("./edcloud-tool-auth.js");

    // The session is only a launch gate; never store or expose its token.
    await authenticateEdCloudTool({
      allowedLauncherOrigins: trustedLauncherOrigins,
      allowOpaqueLauncherOrigin: true,
    });
  } catch {
    showStartupError(
      "Authentication required",
      "Please open this tool from EdCloud. / Sila buka alat ini melalui EdCloud. / 请从 EdCloud 打开此工具。",
    );
    return;
  }

  try {
    if (!toolRoot || !startupScripts?.length) {
      throw new Error("Missing tool startup configuration.");
    }
    // Keep the original classic-script order and global scope. Visibility,
    // unlike display:none, preserves the layout measurements used by tools.
    for (const source of startupScripts) {
      await loadClassicScript(source);
    }
  } catch {
    showStartupError(
      "Unable to start the tool",
      "Please close this window and try again from EdCloud.",
    );
    return;
  }

  toolRoot.removeAttribute("inert");
  toolRoot.removeAttribute("aria-hidden");
  document.body.classList.remove("auth-pending");
  authGate.remove();
}

void startTool();
