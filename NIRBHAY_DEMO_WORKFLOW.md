# NIRBHAY Demo Recording Workflow

## Audit basis

This guide is based on source inspection and a local browser run of the current application. Browser checks exercised the payment form, incoming and outgoing analyses, the 95-point high-risk result, the 35-point caution result, the warning screen, the Guardian Circle simulation, the safety quiz, the report screen, history, and profile. No demo payment was confirmed, so the existing transaction store was not intentionally changed during the checks.

The browser used Hindi initially and English for later checks. Some visible labels below are therefore shown in English with the Hindi label seen during the Hindi run in parentheses. Labels can differ slightly by language.

> **Important:** NIRBHAY currently demonstrates payment-safety concepts. It does not connect to a bank, UPI network, NPCI, police, a real guardian, or Supabase. Do not enter a real UPI PIN, OTP, bank password, or personal payment credentials.

## A. Application Overview

### Pages and how they connect

- `/` — Public landing page. Its navigation links explain the product and open the internal app, Money Direction Lens, Scam X-Ray, or Profile/contacts.
- `/app` — Internal application. This is the home/dashboard by default; there is no login screen.
- The internal screens are selected by a query parameter, not separate nested routes:
  - `/app?screen=home` — Dashboard, quick actions, illustrative activity statistics and recent transaction.
  - `/app?screen=pay` — Payment form and the three payment modes.
  - `/app?screen=lens` — Money Direction Lens / Payment Intelligence screen.
  - `/app?screen=xray` — Rule-based Scam X-Ray result and risk signals.
  - `/app?screen=warning` — Fixed simulated refund-warning example.
  - `/app?screen=guardian` — Guardian review simulation, normally reached from a caution result.
  - `/app?screen=safety` — Safety toolkit, interactive money-direction visual, one-question scam scenario and quick guide.
  - `/app?screen=history` — Transaction totals, chart, filters, search, sorting, CSV export and transaction-detail drawer.
  - `/app?screen=details` — Full details for a transaction, normally opened by selecting a recent transaction on Home.
  - `/app?screen=profile` — Demo profile, preferences, accessibility controls and local Guardian Circle contacts.
  - `/app?screen=report` — Simulated report form and fixed prototype confirmation.
  - `/app?screen=demo` — Three illustrative scenarios.

The persistent app navigation includes Home, Pay, Safety, History and Profile. Lens, X-Ray, Warning, Guardian, Report, Details and Demo are reached through in-app actions rather than all being top-level navigation items. On narrow screens the app uses a mobile navigation bar; its layout was not re-tested as part of this audit.

### State, data and integrations

- The selected language and profile/preferences/contacts are stored in browser `localStorage` under `nirbhay-demo-v1`. The selected language is shared across the application and survives navigation/refresh.
- Risk analysis is a deterministic, illustrative rules check served by `/api/analyze`. It is not a trained fraud model or real-time fraud service. The browser run returned:
  - Known Meera / ₹1,000 outgoing example: risk score 0.
  - New recipient / ₹50,000 outgoing example: score 35, “Caution”.
  - Refund approval example / ₹5,000: score 95, “High”.
- Clicking **Confirm demo payment** on a low-risk result creates a simulated transaction in app state and sends it to `/api/transactions`. The endpoint stores transaction records in `.nirbhay-data/demo-transactions.json`; it does not transfer money. No delete endpoint was found.
- During this audit the server-side transaction file already contained one record, shown as Meera Sharma / `meera@okaxis` / ₹1,000. A fresh browser profile does not make this file empty.
- Dashboard totals such as 12 safe checks, 3 requests paused and 0 real payments are illustrative display data, not live risk-service metrics.
- The application has a Supabase migration file, but no Supabase client/runtime use was found. The local demo does not need Supabase credentials or external services.
- The current `.env.example` contains populated Supabase-shaped values rather than safe placeholders. Do not copy or publish those values. If any are valid credentials, rotate them before sharing the project.

### Navigation mismatches to know

- The landing-page “Trusted contacts” link and the Safety page’s Guardian Circle tool open Profile (`/app?screen=profile`), not the separate review screen. The actual review screen is reached from a caution X-Ray result.
- The Safety page’s “Scam Learning Centre” card routes to the fixed Warning example, not to a separate learning-centre page.
- The Demo Centre’s “A familiar face” card says ₹500 but opens the Lens with Meera and ₹850. Correct the amount manually if you want to show ₹500.
- The refund scenario card in the Demo Centre opens the Warning screen directly; it skips the payment form, Lens and X-Ray analysis.
- The “A bigger decision” card opens X-Ray directly with the ₹50,000 caution example; it skips the payment form and Lens.

## B. Pre-recording Setup

1. Start the project from its root. The package manager is pinned to pnpm:
   - Install dependencies if they are not already installed: `pnpm install`
   - Start the local app: `pnpm dev`
   - Open the local URL printed by Next.js, normally `http://localhost:3000`.
2. Open `/` first. There is no login, account creation or authentication step.
3. Decide which language to record in. The language selector is on the landing page and in the internal app header/Profile settings. Select English, हिंदी or मराठी before recording; the selection persists across navigation and refresh.
4. The default profile is Asha Sharma, with Rohan Sharma and Meera Sharma shown as demo contacts. No setup or invitation is required to use the sample screens.
5. Inspect the History screen before recording. At audit time, one server-stored demo transaction was present (Meera Sharma, ₹1,000). If you need a blank server-backed history, back up and carefully clear/reset the server file yourself after checking its format. The in-app **Reset demo data** button does not delete the file-backed transaction store.
6. A separate browser profile is useful for a clean browser-local profile/preferences state. It will not clear `.nirbhay-data/demo-transactions.json`.
7. No `.env.local`, Supabase project, bank credentials or external service is required for the workflows described here. The runtime has no Supabase client. Avoid exposing the populated values in `.env.example`.
8. For a predictable recording, use the sample values in this guide and do not click **Confirm demo payment** unless you want to create another simulated history record. Do not enter a PIN or OTP.

## C. Exact Click-by-Click Demo

This recommended recording demonstrates a medium-risk payment through the Lens and Guardian simulation, then shows the high-risk refund warning and the safety toolkit. All payment and review outcomes remain simulated.

**Step 1: Open the landing page**

- Page/route: `/`
- Action: Start at the public landing page.
- What to click: Nothing yet; locate the language selector and **Open Nirbhay** (Hindi: **निर्भय खोलें**).
- What to enter: Nothing.
- Expected screen result: Landing page with the public navigation, hero, safety explainers and disclaimer that there are no real payments.
- What to say in the recording: “NIRBHAY is a demo that helps people pause, understand the direction of a payment, and notice common warning signs.”

**Step 2: Choose the recording language**

- Page/route: `/`
- Action: Set the interface language.
- What to click: The language dropdown, labelled **Choose language** / **भाषा चुनें**; select **English**, **हिन्दी** or **मराठी**.
- What to enter: Nothing.
- Expected screen result: Visible landing-page text changes immediately. The same choice remains selected as you move through the app and refresh.
- What to say in the recording: “The interface supports English, Hindi and Marathi, and the selected language carries across the app.”

**Step 3: Open the internal app**

- Page/route: `/` → `/app`
- Action: Enter the dashboard.
- What to click: **Open Nirbhay** / **निर्भय खोलें**.
- What to enter: Nothing.
- Expected screen result: Home dashboard for the simulated Asha Sharma profile. No sign-in is requested.
- What to say in the recording: “This is the private demo dashboard. There is no bank account connected and no real payment is made.”

**Step 4: Open the payment form**

- Page/route: `/app` → `/app?screen=pay`
- Action: Start a new outgoing payment check.
- What to click: Sidebar **Pay** / **भुगतान**. On Home, **Send money** / **पैसे भेजें** also opens this form.
- What to enter: Nothing yet.
- Expected screen result: Payment form with **I'm sending money** selected. The send form starts with blank recipient, UPI ID and amount fields.
- What to say in the recording: “I’ll use a new recipient and a larger amount to demonstrate the caution path.”

**Step 5: Enter a new-recipient example**

- Page/route: `/app?screen=pay`
- Action: Fill a simulated outgoing payment.
- What to click: Keep **I'm sending money** selected. Fill **Recipient name**, **UPI ID**, and **Amount**.
- What to enter: `New recipient`; `newpay@upi`; `50000`. Leave the purpose at its default, **Personal transfer**.
- Expected screen result: **Continue to safety check** becomes enabled. The screen does not ask for PIN or OTP.
- What to say in the recording: “These are sample values only. NIRBHAY asks for the recipient and amount, never a PIN or OTP.”

**Step 6: Review the Money Direction Lens**

- Page/route: `/app?screen=pay` → `/app?screen=lens`
- Action: Continue to the safety check.
- What to click: **Continue to safety check** / **सुरक्षा जाँच जारी रखें**.
- What to enter: Nothing more.
- Expected screen result: The Payment Intelligence / Money Direction Lens displays ₹50,000 flowing from Asha’s account to the recipient, with an outgoing-payment explanation and the editable payment details.
- What to say in the recording: “The direction is outgoing: approving or sending this payment would move money from the user’s account to the recipient.”

**Step 7: Run the illustrative analysis**

- Page/route: `/app?screen=lens`
- Action: Ask the app to check its sample warning rules.
- What to click: **Check for warning signs** / **चेतावनी संकेत जाँचें**.
- What to enter: Nothing.
- Expected screen result: A simulated progress overlay appears for about 3.6 seconds in the default motion setting, then the app opens `/app?screen=xray`.
- What to say in the recording: “This is a short simulated rules check, not a live fraud-detection service.”

**Step 8: Show the caution result**

- Page/route: `/app?screen=xray`
- Action: Explain the score and signals.
- What to click: Optionally click **First-time recipient** / **पहली बार भुगतान पाने वाला** under the evidence map to show its explanation; then click **Ask trusted family** / **विश्वस्त परिजन से पूछें**.
- What to enter: Nothing.
- Expected screen result: The example returns 35/100, **Caution — review carefully**, and says to ask someone trusted before continuing. The selected signal explains that a new recipient has no history. The family action opens `/app?screen=guardian`.
- What to say in the recording: “The score is an illustrative result from visible rules. It is not proof that a payment is safe or fraudulent.”

**Step 9: Request a Guardian review**

- Page/route: `/app?screen=guardian`
- Action: Show the simulated review request.
- What to click: **Request a review** / **जाँच का अनुरोध करें**.
- What to enter: Nothing.
- Expected screen result: The status changes to **Pending** and the page says it is waiting for Rohan. No invitation or notification is sent.
- What to say in the recording: “This review is a local simulation. There is no separate family session or real notification.”

**Step 10: Show the simulated family view**

- Page/route: `/app?screen=guardian`
- Action: Demonstrate the mock reviewer interaction.
- What to click: **Open family view** / **परिवार का दृश्य खोलें**.
- What to enter: Nothing.
- Expected screen result: The local status immediately changes to approved and says Rohan completed the review. This is a UI state change, not a real person’s response or a safety guarantee.
- What to say in the recording: “The family view is simulated here; it does not contact Rohan or authorize a payment.”

**Step 11: Return to Home**

- Page/route: `/app?screen=guardian` → `/app?screen=home`
- Action: Finish the simulated review.
- What to click: **Done** / **हो गया**.
- What to enter: Nothing.
- Expected screen result: The dashboard appears. No transaction has been recorded by this caution path.
- What to say in the recording: “The user remains in control. A Guardian review is advice, not a payment approval.”

**Step 12: Open the Safety toolkit**

- Page/route: `/app?screen=home` → `/app?screen=safety`
- Action: Show the learning and safety tools.
- What to click: Sidebar **Safety** / **सुरक्षा**.
- What to enter: Nothing.
- Expected screen result: Safety toolkit with four tool cards, a direction toggle, one interactive scam scenario and a three-item quick guide.
- What to say in the recording: “The toolkit teaches common payment-safety ideas; it is not live monitoring.”

**Step 13: Demonstrate the quiz**

- Page/route: `/app?screen=safety`
- Action: Answer the simulated ₹5,000 refund prompt safely.
- What to click: In **Test your instincts**, choose **Inspect first** / **पहले जाँचें**. Optionally click **Reset scenario** / **स्थिति फिर शुरू करें** to replay.
- What to enter: Nothing.
- Expected screen result: The page explains that the request is asking for an outgoing payment, not a refund. This is a single educational interaction, not a scored quiz.
- What to say in the recording: “The safe response is to inspect the request first. Receiving a refund does not require entering a UPI PIN.”

**Step 14: Show the high-risk refund warning**

- Page/route: `/app?screen=safety` → `/app?screen=home` → `/app?screen=demo` → `/app?screen=warning`
- Action: Open the fixed refund scenario.
- What to click: Click **Home**, then the Home learning banner **Explore the demo** (or the footer’s same action). In Demo Centre, choose **The “refund” message** and click **Start this scenario**.
- What to enter: Nothing.
- Expected screen result: The demo card opens the warning screen directly. It shows a scripted ₹5,000 refund demand, urgency/threat language, three explanations and no payment option. This route skips the payment form, Lens and X-Ray analysis.
- What to say in the recording: “This example illustrates a common refund trap: approving a collect request can send money out.”

**Step 15: Cancel the warning example**

- Page/route: `/app?screen=warning` → `/app?screen=home`
- Action: Exit the simulated suspicious request.
- What to click: **Cancel this request** / **यह अनुरोध रद्द करें**.
- What to enter: Nothing.
- Expected screen result: The app returns to Home. No payment is made. **Review why it’s risky** returns to X-Ray; **Listen to this warning** uses browser speech synthesis if supported.
- What to say in the recording: “I’m cancelling the example. No payment was made.”

**Step 16: Review the transaction history**

- Page/route: `/app?screen=home` → `/app?screen=history`
- Action: Open the simulated records.
- What to click: Sidebar **History** / **इतिहास**, or Home’s **See all** / **सभी देखें**.
- What to enter: Nothing.
- Expected screen result: Totals, chart, search, sorting, filters and the existing demo transaction are shown. The current audit data included Meera Sharma / `meera@okaxis` / ₹1,000; your data may differ.
- What to say in the recording: “This is demo history. It is not a bank statement or proof of a real transfer.”

**Step 17: Open a transaction detail**

- Page/route: `/app?screen=history`
- Action: Inspect one row.
- What to click: Click a transaction row. In the drawer, use **Close transaction details** or **Done** to return.
- What to enter: Nothing.
- Expected screen result: A simulated transaction drawer shows recipient, UPI ID, date, reference, direction and demo safety assessment. **Inspect this payment** opens X-Ray with that record’s details.
- What to say in the recording: “The record includes a demo reference and a rule-based assessment, not a payment receipt.”

**Step 18: Finish at Profile and settings**

- Page/route: `/app?screen=history` → `/app?screen=profile`
- Action: Show the user controls without changing the saved demo.
- What to click: Sidebar **Profile** / **प्रोफ़ाइल**.
- What to enter: Nothing. Avoid **Reset demo data** during recording unless you intend to change local settings.
- Expected screen result: Profile, language, accessibility, two demo contacts, session status and privacy disclosures are visible.
- What to say in the recording: “These are local demo settings and contacts. They do not connect to a bank or send invitations.”

## D. Separate Feature Demonstrations

### Payment

**Send money (simulation only)**

1. Open `/app?screen=pay` from the sidebar **Pay** or Home’s **Send money**.
2. Keep **I'm sending money** selected.
3. Enter recipient `Meera Sharma`, UPI ID `meera@okaxis`, amount `1000`.
4. Click **Continue to safety check**. Review the outgoing flow on `/app?screen=lens`.
5. Click **Check for warning signs**. After the simulated progress, X-Ray shows an illustrative result. In the audited browser, the known Meera example scored 0.
6. Stop at X-Ray if you do not want to change history. Clicking **Confirm demo payment** creates a simulated record locally and attempts to write it to the server transaction file; it never sends money.

**Someone asked me to approve**

1. Open `/app?screen=pay`; select **Asked to approve**.
2. The form pre-fills `Unknown Refund Desk`, `refund-help@paytm`, and `5000`.
3. Click **Continue to safety check**, then **Check for warning signs** on the Lens.
4. X-Ray returns 95/100, **High risk — stop**, with warning signals. Click **Review warning**, then **Cancel this request**.
5. The warning route has no “proceed” action. It returns to Home when cancelled.

**Receive money**

1. Open `/app?screen=pay`; select **I'm receiving**.
2. The form pre-fills sender `Rohan Sharma`, UPI ID `rohan@okaxis`, and amount `1800`.
3. Click **Continue to safety check**. Confirm visually that the direction is sender → your account.
4. Click **Check for warning signs**. The audited sample returned 0 and showed the incoming direction.
5. Stop at X-Ray to avoid changing history. If **Confirm demo payment** is clicked, the app records only a simulated incoming transaction. No money is received.

The form requires a non-empty name and UPI ID and a positive amount. The UI accepts amounts up to ₹10,00,000. It does not ask for a PIN or OTP. **Reset** restores the send example with Meera and ₹850; **Try an example** switches between send and receive examples.

### Money Direction Lens

1. Open `/app?screen=lens` from Home’s **Check a payment**, a **Money Direction Lens** shortcut, or after **Continue to safety check** on Pay.
2. Review the labels **Your account → recipient** / **sender → your account**, the amount and the safety note.
3. On the Lens, choose **I'm sending money**, **Someone asked me to approve**, or **I'm receiving money** to see how direction changes. Approval and receive modes load the demo defaults described above.
4. Click **Check for warning signs** to run the simulated analysis and continue to X-Ray.

Direct entry from Home may show the Meera / ₹850 example. This Lens is an educational display, not a UPI payment screen.

### Scam X-Ray

1. Open `/app?screen=xray` through an analysis or a Demo Centre scenario.
2. Review the amount, recipient and direction before interpreting the risk score.
3. Click a signal (for example **First-time recipient**) to reveal its explanation.
4. The observed categories are Low (0–29), Caution (30–59) and High (60–100). The results are rule-based examples only.
5. The next action depends on the category:
   - Low: **Confirm demo payment** adds a simulated transaction.
   - Caution: **Ask trusted family** opens Guardian.
   - High: **See the warning** opens the warning example; there is no continue/proceed button.

### Guardian Circle

**Request/review simulation from a caution result**

1. Use a new recipient and ₹50,000 in Pay, continue through the Lens and check warning signs.
2. On the 35-point caution result, click **Ask trusted family**.
3. On `/app?screen=guardian`, click **Request a review**. The label changes to Pending.
4. Click **Open family view**. This immediately changes the UI state to approved; it does not open a second user’s session.
5. Click **Done** to return Home.

There is no actual invite, notification, contact response or payment approval. The pending copy says the request can still be cancelled, but no dedicated cancel control is rendered there. No reject path is exposed in the UI.

**Manage contacts in Profile**

1. Open `/app?screen=profile` and scroll to **Guardian Circle**.
2. The default contacts are Rohan Sharma and Meera Sharma.
3. Use a permission dropdown, **Edit**, **Remove**, or enter a name under **New demo contact name** and click **Add contact**.
4. These actions change browser-local demo state. Adding a person displays an invitation-pending demo status; it does not send an invitation.

### Safety toolkit / Learning Centre

1. Open `/app?screen=safety` using sidebar **Safety**.
2. In the money-flow preview, choose **INCOMING** or **OUTGOING** to change the visual example.
3. The four tool cards lead to Lens, X-Ray, Profile (Guardian Circle shortcut) and the fixed Warning example (Learning Centre shortcut).
4. Under **Test your instincts**, choose **Approve** or **Inspect first**. The answer only changes the local educational explanation; use **Reset scenario** to replay.
5. Read the three quick-guide cards: no PIN to receive money, scanning a QR to pay sends money, and read before approving.

This is not a course platform: the current implementation has one interactive question and a short guide, not a separate learning-centre route or a multi-question quiz.

### Transaction history

1. Open `/app?screen=history`.
2. Use **Search recipient or UPI ID**, **Newest first / Oldest first / Highest amount / Lowest amount**, and the filters **All / Incoming / Outgoing / Safe / Caution / Blocked**.
3. Use **Export CSV** to download the currently filtered transaction data.
4. Click a row to open the detail drawer; close it with the X, Escape, backdrop, or **Done**. **Inspect this payment** opens X-Ray.

The **7 days / All demo** selector changes the period label, but the chart data is not filtered by that selector. The chart and Home safety statistics are illustrative; do not describe them as live monitoring.

### Profile and settings

1. Open `/app?screen=profile`.
2. **Edit profile** opens name, email, phone and account-type fields. Save requires a non-empty name and valid email format; Cancel discards the draft.
3. **Accessibility & language** contains the language selector and toggles for Larger text, High contrast, Reduced motion and Voice guidance. These are local preferences; Voice guidance uses browser speech synthesis.
4. **Guardian Circle** manages demo contacts and local permission labels.
5. **Sign out of demo** only changes the displayed session-status message; there is no authentication session to terminate.
6. **Reset demo data** opens a browser confirmation and resets local demo settings/contacts and app state. It does not delete the server-side `.nirbhay-data/demo-transactions.json` file.

### Landing page and report flow

- On `/`, the landing navigation links to the problem section, `/app?screen=lens`, `/app?screen=xray` and `/app?screen=profile`. **Open Nirbhay** opens `/app`.
- From Home, choose **Report a scam** to open `/app?screen=report`. Choose one of the issue categories, optionally select a related transaction and type details, then click **Review and submit report**.
- The report screen displays the fixed reference `NRB-2025-04281` and tells the user to contact their bank through an official channel. This is a simulated confirmation: the button only changes local screen state; it does not contact a bank, NPCI, law enforcement or a report API.

## E. Best End-to-End Demo Scenario

Use the ₹50,000 new-recipient path as the main connected journey because it visibly connects Pay → Lens → X-Ray → Guardian. Add the refund warning afterward if time permits.

1. Open `/`, set the desired language, and click **Open Nirbhay**.
2. In `/app`, click **Pay**.
3. Keep **I'm sending money** selected. Enter:
   - Recipient name: `New recipient`
   - UPI ID: `newpay@upi`
   - Amount: `50000`
4. Click **Continue to safety check** and narrate the outgoing direction on the Lens.
5. Click **Check for warning signs**. Wait for the progress overlay and show the 35/100 caution result.
6. Click **Ask trusted family** → **Request a review** → **Open family view**. Explain that this “response” is simulated and has not been sent to a real contact. Click **Done**.
7. Open **Safety** and choose **Inspect first** in the quiz to reinforce the central safety lesson.
8. If you have time, open **Explore the demo** → **The “refund” message** → **Start this scenario**. Show the fixed warning and click **Cancel this request**.
9. Finish with History and Profile, clearly labelling the existing history row and contact records as demo data.

Do not confirm the medium-risk payment; the caution path itself does not provide a payment confirmation action. If you demonstrate a low-risk confirmation separately, state that it adds a simulated record to history and the local server file.

## F. Narration Script

Use these lines with the corresponding actions in Section C:

1. “NIRBHAY is a demo for understanding payment direction and common warning signs before making a decision.”
2. “The interface can be switched between English, Hindi and Marathi.”
3. “There is no login, and this dashboard is a simulated personal profile.”
4. “I’m opening the payment form, not a bank or UPI payment screen.”
5. “I’ll use a new recipient, a sample UPI ID and ₹50,000. These details are fictional.”
6. “The Lens makes the direction clear: this amount would go out from the user’s account.”
7. “The next step runs a short, illustrative rules check.”
8. “The demo assigns 35 points for a new recipient and a large amount. That score is not a guarantee or a fraud verdict.”
9. “I can request a simulated review from the trusted contact shown here.”
10. “Opening the family view changes the demo state only; it does not notify Rohan or approve a real payment.”
11. “No payment was made, and the user remains in control.”
12. “The Safety toolkit explains common payment traps.”
13. “Inspecting first reveals why an approval request can send money out.”
14. “This refund example is scripted and opens the warning directly. It is not a live detection result.”
15. “I’m cancelling this simulated request. Nothing was transferred.”
16. “This history contains demo records, not bank transactions.”
17. “The detail drawer shows a prototype reference and sample assessment, not a payment receipt.”
18. “Profile settings and trusted contacts are local demo data; no real invitations or bank connections are active.”

## G. Limitations and Honest Disclosures

### Functional in the current prototype

- Global English/Hindi/Marathi language selection and browser-local persistence.
- Payment form modes, basic required-value/positive-amount gating, direction display and sample defaults.
- `/api/analyze` response from deterministic illustrative rules.
- History search, status/direction filters, sorting, CSV export, transaction detail drawer and simulated transaction storage.
- Profile form validation, local preferences and local contact editing.
- Safety quiz state changes and warning-screen navigation.

### Simulated or prototype-only

- Payment confirmation never sends money. It adds a simulated record to app state and attempts a local API write.
- Scam X-Ray is a transparent, deterministic rule example; it is not validated fraud detection, live monitoring or a safety guarantee.
- Guardian requests and family responses are local state changes. They do not send invitations or notifications and do not involve another user.
- Report submission only displays a fixed prototype reference. It is not submitted to an authority or bank.
- Dashboard safety counts and illustrative chart content are not live risk metrics.
- 3D scenes and payment-flow visuals illustrate direction; they do not represent a bank connection.

### Partial, UI-only or mismatched

- The Demo Centre’s familiar-contact card advertises ₹500 but starts the Lens at ₹850.
- The two non-safe Demo Centre cards jump to their result screens rather than traversing the payment form and Lens.
- The Safety page’s Guardian shortcut leads to Profile; its Learning Centre shortcut leads to the fixed Warning example.
- History’s period selector changes its label but not the chart data.
- The profile privacy copy says transactions are stored only in the browser, while confirmed demo transactions are also written by the local API to `.nirbhay-data/demo-transactions.json`.
- Profile “sign out” is a displayed local status change, not authentication.
- A submitted report confirmation is only component state; refreshing returns to the report form. The selected language does persist after refresh.
- A payment-analysis API failure is silently ignored by the client and may leave the calculated fallback result displayed. A transaction-write failure is also silently ignored after the UI has added the record locally.

### External configuration and manual checks

- No external configuration is needed for the local demo. Supabase is not connected at runtime even though a migration file exists.
- The current `.env.example` has populated Supabase-shaped values. Do not share them; rotate them if real.
- Mobile/responsive behavior, CSV download handling in the recording browser, speech-synthesis availability, and fallback rendering on browsers without WebGL require manual browser testing.
- The local browser run emitted a missing Vercel Insights script 404 and a Three.js `THREE.Clock` deprecation warning. The checked screens remained usable; these warnings are not evidence of payment or analysis failures.

## H. Recommended Recording Order (4–6 minutes)

1. **0:00–0:30 — Landing and language:** State the product purpose, select a language and open NIRBHAY.
2. **0:30–1:10 — Dashboard:** Show the demo profile, quick actions and clearly label the displayed activity as illustrative.
3. **1:10–2:20 — Payment → Lens → X-Ray:** Enter the ₹50,000 new-recipient sample, explain the outgoing direction, run the check and show the 35-point caution result.
4. **2:20–2:55 — Guardian Circle:** Request a review and show the local family-view state; disclose that no real person was contacted.
5. **2:55–3:35 — Safety toolkit:** Show the quiz’s **Inspect first** explanation and the three safety reminders.
6. **3:35–4:20 — High-risk refund example:** Open the Demo Centre refund card, explain that it jumps directly to the scripted warning, then cancel.
7. **4:20–5:00 — History:** Show the current simulated row and transaction detail drawer. Do not call it a bank statement.
8. **5:00–5:40 — Profile and close:** Show language/accessibility and trusted contacts; close by restating that payments, analysis, reports and Guardian interactions are simulated.

## Source references

- App routes, state, navigation and screen handlers: [app/app/page.tsx](./app/app/page.tsx)
- Payment form and mode defaults: [components/payment-intelligence.tsx](./components/payment-intelligence.tsx)
- Safety toolkit and educational scenario: [components/safety-command-centre.tsx](./components/safety-command-centre.tsx)
- Illustrative analysis endpoint: [app/api/analyze/route.ts](./app/api/analyze/route.ts)
- File-backed transaction endpoint: [app/api/transactions/route.ts](./app/api/transactions/route.ts)
- Language persistence/provider: [lib/i18n/provider.tsx](./lib/i18n/provider.tsx)
- Supabase schema file (not connected to the runtime): [supabase/migrations/202612020001_initial_schema.sql](./supabase/migrations/202612020001_initial_schema.sql)
