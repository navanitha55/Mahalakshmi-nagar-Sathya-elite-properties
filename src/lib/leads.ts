// Google Apps Script Web App endpoint that appends leads to the Google Sheet
// (columns: Date | Name | Phone Number | Email | Purpose).
// Paste the deployed "/exec" URL here.
export const GOOGLE_SHEET_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbzi9DViYidBUMLAHwUSf-Jd0ZZtllsakENEC-aXXzP6YJkBNFjiNG9vwKBMy6SUc6bUAw/exec";


export type Lead = {
  name: string;
  phone: string;
  email: string;
  purpose: string;
};

export async function submitLead(lead: Lead): Promise<void> {
  if (!GOOGLE_SHEET_WEBAPP_URL) {
    throw new Error("Lead endpoint is not configured yet.");
  }
  // Apps Script web apps don't return CORS headers; send a simple request.
  await fetch(GOOGLE_SHEET_WEBAPP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(lead),
  });
}
