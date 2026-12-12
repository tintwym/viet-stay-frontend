import type { GuestBooking } from "@/lib/types";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function openPrintableDocument(title: string, bodyHtml: string) {
  const win = window.open("", "_blank", "noopener,noreferrer,width=720,height=900");
  if (!win) return false;
  win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; color: #14352c; margin: 40px; line-height: 1.5; }
    h1 { font-size: 22px; margin: 0 0 4px; }
    .brand { letter-spacing: 0.12em; text-transform: uppercase; font-size: 11px; color: #b7791f; font-weight: 700; }
    .muted { color: #5b6b64; font-size: 13px; }
    .box { border: 1px solid #d5ddd8; border-radius: 12px; padding: 16px 18px; margin-top: 18px; }
    .row { display: flex; justify-content: space-between; gap: 12px; margin: 6px 0; font-size: 14px; }
    .label { color: #5b6b64; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 600; }
    @media print { body { margin: 16px; } .no-print { display: none; } }
  </style>
</head>
<body>
  <p class="brand">An Việt</p>
  <h1>${escapeHtml(title)}</h1>
  <p class="muted">Generated ${new Date().toISOString().slice(0, 10)}</p>
  ${bodyHtml}
  <p class="no-print muted" style="margin-top:24px">Use your browser Print dialog to save as PDF.</p>
  <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`);
  win.document.close();
  return true;
}

export function downloadTripReceipt(booking: GuestBooking, title: string) {
  const confirmation = booking.confirmationNumber || "Pending confirmation";
  const body = `
    <div class="box">
      <div class="row"><span class="label">Trip</span><span>${escapeHtml(title)}</span></div>
      <div class="row"><span class="label">Confirmation</span><span class="mono">${escapeHtml(confirmation)}</span></div>
      <div class="row"><span class="label">Guest</span><span>${escapeHtml(booking.name)}</span></div>
      <div class="row"><span class="label">Email</span><span>${escapeHtml(booking.email)}</span></div>
      <div class="row"><span class="label">Dates</span><span>${escapeHtml(booking.checkIn)} → ${escapeHtml(booking.checkOut)}</span></div>
      <div class="row"><span class="label">Guests</span><span>${booking.guests}</span></div>
      <div class="row"><span class="label">Status</span><span>${escapeHtml(booking.status ?? "new")}</span></div>
      ${
        booking.depositAmountUsd != null
          ? `<div class="row"><span class="label">Deposit</span><span>$${booking.depositAmountUsd} (${escapeHtml(booking.depositStatus ?? "none")})</span></div>`
          : ""
      }
      ${
        booking.discountUsd != null
          ? `<div class="row"><span class="label">Discount</span><span>~$${booking.discountUsd}</span></div>`
          : ""
      }
    </div>
    <p class="muted" style="margin-top:16px">This is an itemized inquiry receipt for your records. Final invoices may follow after host confirmation.</p>
  `;
  return openPrintableDocument("Trip receipt", body);
}

export function downloadVisaSupportLetter(booking: GuestBooking, title: string) {
  const confirmation = booking.confirmationNumber || "AV-PENDING";
  const body = `
    <div class="box">
      <p>To whom it may concern,</p>
      <p>This letter confirms that <strong>${escapeHtml(booking.name)}</strong> has an inquiry/booking with An Việt for travel in Vietnam.</p>
      <div class="row"><span class="label">Reference</span><span class="mono">${escapeHtml(confirmation)}</span></div>
      <div class="row"><span class="label">Trip</span><span>${escapeHtml(title)}</span></div>
      <div class="row"><span class="label">Planned dates</span><span>${escapeHtml(booking.checkIn)} → ${escapeHtml(booking.checkOut)}</span></div>
      <div class="row"><span class="label">Party size</span><span>${booking.guests}</span></div>
      <div class="row"><span class="label">Status</span><span>${escapeHtml(booking.status ?? "new")}</span></div>
      <p style="margin-top:14px">This document may be used as supporting material for visa applications. It is not a visa and does not replace official immigration requirements.</p>
      <p class="muted">An Việt · anviet.travel</p>
    </div>
  `;
  return openPrintableDocument("Visa support confirmation", body);
}
