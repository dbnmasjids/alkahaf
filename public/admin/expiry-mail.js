/**
 * Email reminder for the editor GitHub token. Not loaded by the admin page.
 * Do not import or call this until email is wired.
 */
(() => {
  /** Keep in sync with AlkahafVault.NOTIFY_EMAILS in vault.js. */
  const NOTIFY_EMAILS = ["alkahafpublications@gmail.com", "simtechx@gmail.com"];
  const ADMIN_URL = "https://alkahafpublications.org/admin/";

  const mailBody = (days, expires) => {
    if (days < 0) {
      return `The editor GitHub token expired on ${expires}. Open ${ADMIN_URL}, enter today's date code, then choose "The GitHub token expired" and save a new token.`;
    }
    return `The editor GitHub token expires on ${expires} (${days} day${days === 1 ? "" : "s"} left). Open ${ADMIN_URL}, enter today's date code, then choose "The GitHub token expired" and save a new token. Copy the new expiry date from GitHub.`;
  };

  /** Ready for Resend (or similar) later. Throws until that work is switched on. */
  const sendExpiryMail = async () => {
    throw new Error("Token expiry email is not wired yet.");
  };

  window.AlkahafExpiryMail = { NOTIFY_EMAILS, ADMIN_URL, mailBody, sendExpiryMail };
})();
