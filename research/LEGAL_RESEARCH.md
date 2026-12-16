> Research notes, not legal advice. A lawyer must check the policies.

# Indian legal requirements

# Legal requirements for the public website: Indian HR/attendance SaaS (checked 2026-12-16)

This is research, not legal advice. Labels:
- **LAW NOW**: in force today.
- **LAW LATER**: notified, with a future start date.
- **PLATFORM**: a Google contract rule, not law.
- **BEST PRACTICE**: not required by a source I read.
- **LAWYER**: needs a legal opinion.

## 1. Key points

1. Most DPDP duties are **not in force yet**. They start 18 months after Gazette publication, in mid-May 2027. Source: https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf
2. Section 43A of the IT Act and the SPDI Rules 2011 are therefore the operative privacy law today. The DPDP provision that omits section 43A (section 44(2)) is in the same 18-month group. Sources: https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf and https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
3. The E-Commerce Rules 2020 were amended in September 2026. The changes start on **1 January 2027**, about two weeks from today. Source: https://consumeraffairs.gov.in/public/upload/files/E%20Commerce%20Amendment%20Rules%202026_1789127949.pdf
4. The employer is probably the Data Fiduciary for employee data, and the SaaS company is probably its Data Processor. The SaaS company is probably the Fiduciary for its own website leads, customer accounts and billing contacts. This is my reading of the definitions. **LAWYER**: confirm it.

## 2. DPDP Act 2023 and DPDP Rules 2025

### 2.1 Commencement

| Start | Act provisions | Rules |
|---|---|---|
| On publication, Nov 2025 (**LAW NOW**) | ss. 1(2), 2, 18-26, 35, 38-43, 44(1), 44(3) | 1, 2, 17-21 |
| One year later, Nov 2026 (**LAW NOW**) | ss. 6(9), 27(1)(d) (Consent Managers) | 4 |
| Eighteen months later, mid-May 2027 (**LAW LATER**) | ss. 3-5, 6(1)-(8), 6(10), 7-17, rest of 27, 28-34, 36, 37, 44(2) | 3, 5-16, 22, 23 |

- Act dates: G.S.R. 843(E), https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf
- Rules dates: G.S.R. 846(E), rule 1, https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- On 5 August 2026 the Government told the Lok Sabha that rules 3, 5-16, 22 and 23 start in May 2027. Source: https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU2761_XHV1Ez.pdf
- On 12 August 2026 the Government described recruitment for the Data Protection Board as still in progress. The posts were advertised on 6 June 2026. Source: https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3960_GyWSTk.pdf

### 2.2 Fiduciary or processor

- A Data Fiduciary "determines the purpose and means of processing". A Data Processor processes "on behalf of a Data Fiduciary" (s. 2(i), 2(k)). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- **LAW LATER**: The Fiduciary stays responsible for its processor's work, whatever the contract says (s. 8(1)). It may use a processor only under a valid contract (s. 8(2)). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- **LAW LATER**: Where a processor is used, that contract must contain suitable security provisions (rule 6(1)(f)). Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- **LAWYER**: If the SaaS company uses employee data for its own purposes (analytics, AI training, marketing), it may become a Fiduciary for that use.
- **BEST PRACTICE**: Say on the website which data you handle for employers and which data you handle for yourself. Offer employers a data processing agreement.

### 2.3 Legal ground: consent or employment use

- **LAW LATER**: Processing needs consent or a listed "legitimate use" (s. 4). One listed use is "for the purposes of employment or those related to safeguarding the employer from loss or liability", or for a service or benefit sought by an employee (s. 7(i)). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- The section 5 notice attaches to a request for **consent** (s. 5(1)). On the text, section 7(i) processing does not trigger it. Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- **LAWYER**: Does section 7(i) cover selfies and GPS for attendance? Does it cover location outside work hours? I found no official guidance.
- **BEST PRACTICE**: Give employees a clear notice even if the employer relies on section 7(i).

### 2.4 What the DPDP notice must contain (LAW LATER)

The notice must:
- Be understandable on its own, separate from other information (rule 3(a)).
- Use clear and plain language (rule 3(b)).
- Give an **itemised description of the personal data** (rule 3(b)(i)).
- Give the **specified purpose**, and a specific description of the goods, services or uses enabled (rule 3(b)(ii)).
- Give the specific link to the website or app, and any other means, to **withdraw consent**, **exercise rights**, and **complain to the Board** (rule 3(c)).

Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

The Act adds:
- The person must be able to read the notice in English or any Eighth Schedule language (s. 5(3)).
- The consent request must give the contact details of the DPO, if applicable, or another authorised person (s. 6(3)).
- People who consented before commencement must get a notice as soon as reasonably practicable (s. 5(2)).

Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

A long general privacy policy may not meet the "independently understandable" test. **BEST PRACTICE**: use a short separate notice at each collection point, such as a demo form or sign-up form.

### 2.5 Consent (LAW LATER)

- Consent must be free, specific, informed, unconditional and unambiguous, with a clear affirmative action. It covers only data that is necessary for the purpose (s. 6(1)).
- Withdrawal must be as easy as giving consent (s. 6(4)).
- The Fiduciary must be able to prove notice and consent (s. 6(10)).

Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

### 2.6 What a Fiduciary must publish on its website or app (LAW LATER)

- Business contact information of the DPO, if applicable, or a person who can answer data questions. This must be prominent, and must also appear in every reply to a rights request (rule 9).
- The means to make a rights request, and any identifier needed, such as a username (rule 14(1)).
- The grievance response period, which must not exceed **90 days** (rule 14(3)).

Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

**Officer titles:** The DPDP Act requires an "effective mechanism" for grievances (s. 8(10)). It does not use the title "Grievance Officer". Only a Significant Data Fiduciary must appoint a DPO (s. 10(2)). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

### 2.7 Rights (LAW LATER)

- The rights are access (s. 11), correction and erasure (s. 12), grievance redressal (s. 13) and nomination (s. 14). Sections 11 and 12 apply to data processed with consent, including data given voluntarily under s. 7(a). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- **LAWYER**: Access and erasure rights may be narrower where the employer relies on section 7(i).
- **BEST PRACTICE**: Tell employees to contact their employer first. Give a company contact as a fallback.

### 2.8 Retention (LAW LATER)

- Erase data when consent is withdrawn or the purpose ends, whichever is earlier, unless a law requires retention. Make the processor erase it too (s. 8(7)). Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- Keep personal data, traffic data and processing logs for **at least one year** from the processing, for Seventh Schedule purposes, then erase them (rule 8(3)). This includes processing by a processor. The official illustration keeps the data even if the person deletes her account. Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- The three-year inactivity rule covers only large classes, such as e-commerce entities with two crore or more registered users (Third Schedule). Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- Do not promise "we delete everything immediately". That can conflict with rule 8(3) from May 2027.
- **LAWYER**: Labour, wage and tax laws may set longer periods for attendance and salary records. I did not research those.

### 2.9 Security and breach (LAW LATER)

- Minimum safeguards include encryption, masking or similar measures, access control, logs, backups, and one-year log retention (rule 6). Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- After a breach, the Fiduciary tells affected people and the Board without delay. It gives the Board detailed information within 72 hours (rule 7). Source: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- Maximum penalties: Rs 250 crore for security failures, Rs 200 crore for breach-notice or children failures, and Rs 50 crore for most other breaches. Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

### 2.10 Children (LAW LATER)

- A child is anyone under **18** (s. 2(f)).
- Verifiable parental consent is required before processing (s. 9(1)).
- Tracking, behavioural monitoring and targeted advertising directed at children are banned (s. 9(3)).

Source: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

- **LAWYER**: An employer may have workers under 18. Attendance GPS could then count as tracking a child.
- **BEST PRACTICE**: State that the service is for users aged 18 or over, and make employers confirm this by contract.

### 2.11 Transfer outside India (LAW LATER)

Transfer is allowed unless the Government restricts it (s. 16, rule 15). Sources: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf and https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

**BEST PRACTICE**: State the hosting country.

## 3. IT Act section 43A and SPDI Rules 2011 (LAW NOW)

**Which data is "sensitive"**
- Rule 3 lists passwords, financial information (such as bank account or card details), health, sexual orientation, medical records and biometrics. Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf
- Phone number, GPS location and salary amount are not named in rule 3. Bank account details are. Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf
- The "biometrics" definition includes "facial patterns" used for authentication. Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf
- **LAWYER**: A plain selfie photo may not be biometric data. A selfie used for face matching probably is.

**The website privacy policy (rule 4)** must be published on the website and cover:
1. Clear and easily accessible statements of practices and policies
2. Type of personal or sensitive data collected
3. Purpose of collection and use
4. Disclosure of information
5. Reasonable security practices

Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf

**Other duties for sensitive data**
- Written consent before collection (rule 5(1)), and no retention beyond need (rule 5(4)). Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf
- A **Grievance Officer** whose name and contact details are on the website, with redress within **one month** (rule 5(9)). Source: https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf

**Government clarification, 24 August 2011 (important for this business)**
- A company that handles sensitive data under contract with another legal entity is **not subject to rules 5 and 6**. A company that contracts directly with the individual is.
- The rule 4 privacy policy relates to the company itself, not to a particular contract.
- Consent may be given by any electronic means.

Source: https://www.pib.gov.in/newsite/erelcontent.aspx?relid=74990&reg=48&lang=2

Result: the website privacy policy looks required now. The Grievance Officer duty in rule 5(9) may not apply to employee data handled for employers. Publish one anyway, because it is low cost and also helps with section 4. **LAWYER**: confirm the weight of this press note.

## 4. Consumer Protection (E-Commerce) Rules 2020

### 4.1 Do they apply?

- They cover "all goods and services bought or sold over digital or electronic network including digital products" (rule 2). Source: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf
- But "consumer" excludes a person who avails of a service "for any commercial purpose" (s. 2(7)(ii)). Source: https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf
- Employers who buy payroll software are probably commercial buyers. **LAWYER**: decide whether the Rules bind a B2B SaaS site, and whether a site with only a demo form is an "e-commerce entity".
- **BEST PRACTICE**: Follow the disclosures below in any case.

### 4.2 Disclosures if they apply (LAW NOW)

- Legal name of the entity
- Principal geographic address of headquarters and all branches
- Name and details of the website
- Email and phone contacts for customer care and the grievance officer (rule 4(2))
- Name, contact details and **designation** of the grievance officer (rule 4(4))
- Acknowledgement within **48 hours** and redress within **one month** (rule 4(5))
- No pre-ticked consent boxes for purchases (rule 4(9))
- A nodal contact person resident in India (rule 4(1))

Source: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf

Rule 4(1) also says an e-commerce entity shall be a company. **LAWYER**: check this if the business is an LLP, partnership or proprietorship. Source: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf

A seller of its own services looks closest to an "inventory e-commerce entity". Under rule 7(1) it must also show:
- Return, refund and similar terms
- Payment methods, their security, charges, and how to cancel regular payments
- **Total price in a single figure, with a breakup that includes applicable tax**
- A ticket number for each complaint

Source: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf

### 4.3 New from 1 January 2027 (LAW LATER)

- Give the complainant a copy of the recorded complaint.
- Become a partner in the National Consumer Helpline convergence process. This was "best effort" before.
- When you announce a price cut, show the prior price. That is the lowest price in the previous 30 days.
- Follow the Dark Patterns Guidelines 2023, do a **yearly self-audit**, and **display a certificate** prominently.

Source: https://consumeraffairs.gov.in/public/upload/files/E%20Commerce%20Amendment%20Rules%202026_1789127949.pdf (summary reproduced at https://www.livelaw.in/pdf_upload/2026/09/15/press-release-press-information-bureau-700276.pdf)

Effect on the site: avoid a struck-through price unless it was the true 30-day low. The Government lists drip pricing and false urgency as examples of dark patterns. Source: https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1983994&reg=48&lang=2

## 5. GST and prices

- **LAW NOW**: Display the registration certificate and GSTIN at the **physical** place of business: the certificate in a prominent place, the GSTIN on the name board (CGST rule 18). This rule does not mention a website. Source (2021 consolidation): https://cbic-gst.gov.in/pdf/18052021-CGST-Rules-2017-Part-A-Rules.pdf
- **LAW NOW**: Show the tax amount prominently in tax invoices and similar documents (CGST Act s. 33). This section covers documents, not web price lists. Source (2021 consolidation): https://cbic-gst.gov.in/pdf/CGST-Act-Updated-31082021.pdf
- If rule 7(1)(e) of the E-Commerce Rules applies, the price display must give the single total and the tax breakup. Source: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf
- From 1 January 2027, marketplace sellers must give any Government identification number, including the GSTIN, for display. This applies to sellers on a marketplace, not to your own site. Source: https://consumeraffairs.gov.in/public/upload/files/E%20Commerce%20Amendment%20Rules%202026_1789127949.pdf
- **BEST PRACTICE**: Show the price before GST, the GST amount and the total together. Put the GSTIN in the footer or on the contact page. Confirm the GST rate with an accountant.

## 6. Company details on the home page

If the business is a company, rule 26 of the Companies (Incorporation) Rules 2014 reportedly applies to any company website. It requires these on the **landing/home page**: name, registered office address, CIN, telephone, fax if any, email, and a contact person for queries or grievances. Source (unofficial copy): https://ca2013.com/rule/2-26-incorporation-rules/

I could not open the official MCA text. Treat this as probable law and confirm it. The cost is one footer block.

## 7. Google Play (PLATFORM)

**Privacy policy**
- All apps must post a privacy policy link in Play Console, and a link or text inside the app.
- The URL must be active, public and non-geofenced. PDFs are not allowed. The policy must be non-editable.
- It must state: developer information and a privacy contact, the types of data accessed, collected, used and shared, the parties data is shared with, secure handling procedures, and the retention and deletion policy.
- It must be clearly labelled as a privacy policy, and must name the app or the entity shown in the Play listing.

Source: https://support.google.com/googleplay/android-developer/answer/10144311?hl=en

**Account deletion**
- If users can create an account in the app, they must be able to request deletion inside the app **and** on the web. The web link goes into Play Console. Freezing an account is not deletion. Source: https://support.google.com/googleplay/android-developer/answer/10144311?hl=en
- You may keep some data for reasons such as regulatory compliance if you say so clearly. Source: https://support.google.com/googleplay/android-developer/answer/13327111?hl=en
- Permanently private apps and enterprise device management apps are exempt. Accounts created and operated offline are out of scope. The page does not mention employer-created accounts. Source: https://support.google.com/googleplay/android-developer/answer/13327111?hl=en
- **BEST PRACTICE**: Publish a deletion page on the website in any case.

**Data safety form**
- Every app published on Play must complete it, except private apps, system services and apps only on internal testing. Source: https://support.google.com/googleplay/android-developer/answer/10787469?hl=en
- Precise location (an area under 3 sq km), photos and phone number are listed data types. Source: https://support.google.com/googleplay/android-developer/answer/10787469?hl=en
- Transfer to a service provider that acts on your instructions does not count as "sharing". Source: https://support.google.com/googleplay/android-developer/answer/10787469?hl=en
- Check whether data that employers can see counts as "sharing". I did not find a direct answer.
- The form must match the privacy policy. Source: https://support.google.com/googleplay/android-developer/answer/10144311?hl=en

**Location**
- Use background location only if the core function needs it. Show an in-app disclosure before the permission prompt. A website policy alone is not enough. Source: https://support.google.com/googleplay/android-developer/answer/9799150?hl=en

## 8. Website checklist

| Item | Status |
|---|---|
| Privacy policy as an HTML page, with the five rule 4 items | LAW NOW + PLATFORM |
| Named Grievance Officer with contact details; designation; 48-hour and one-month times | LAW NOW where SPDI rule 5 or the E-Commerce Rules apply; otherwise BEST PRACTICE |
| Legal name and full address | LAW NOW if the E-Commerce Rules apply |
| CIN, phone, email and contact person on the home page | Probable law for companies; confirm |
| Price with GST breakup and total | LAW NOW if the E-Commerce Rules apply; otherwise BEST PRACTICE |
| Refund and cancellation terms | LAW NOW if the E-Commerce Rules apply; otherwise BEST PRACTICE |
| Dark-pattern audit certificate | LAW LATER, 1 Jan 2027, if the Rules apply |
| Data deletion page | PLATFORM if the app creates accounts |
| Itemised notice at each consent form | LAW LATER, May 2027; do it now as BEST PRACTICE |
| Rights-request method, data contact, grievance period of 90 days or less | LAW LATER, May 2027; do it now as BEST PRACTICE |
| Statement of employer and company roles | BEST PRACTICE |

Do not claim "DPDP compliant" or "DPDP certified" on the site. The main duties are not in force, and I found no official certification in the sources I read.

## 9. Questions for a lawyer

1. Fiduciary and processor roles for each data flow, and the employer contract.
2. Whether section 7(i) covers selfies, face matching and GPS.
3. Whether attendance selfies are "biometrics" under the SPDI Rules.
4. Whether the E-Commerce Rules bind this B2B site, and whether a certificate is needed by 1 January 2027.
5. What happens to the SPDI Rules and older claims after section 43A is omitted.
6. Retention periods under labour and tax law, set against DPDP erasure.
7. Workers under 18.
8. State shops, labour and wage-law duties. These were outside this research.

## Not confirmed

- Exact day the main DPDP duties start. The notifications are dated 13 November 2025, but the PDF was digitally signed on 14 November 2025 and PIB uses 14 November. Official sources I read say only 'May 2027'. Plan for 13 May 2027.
- Whether any DPDP amendment changed the timeline by 16 December 2026. Secondary sources report a January 2026 proposal to shorten it, and say no amendment was notified as of late November 2026. I could not open MeitY's DPDP page (HTTP 403) or search the e-Gazette directly.
- Whether the Data Protection Board chairperson and members have been appointed since the 12 August 2026 Lok Sabha reply.
- The DPDP (Removal of Difficulties) Order 2026, S.O. 5458(E), 5 October 2026. Secondary sources (including the DSCI brief at https://www.dsci.in/files/content/knowledge-centre/2026/brief-on-meity-dpdp-removal-of-difficulties-order-2026.pdf) say it only corrects wording in sections 9(1) and 10(2)(c)(ii). I did not see the Gazette text. The Act PDF I cite is the 2023 version and does not include it.
- Companies (Incorporation) Rules 2014, rule 26 (company details on the home page). I read it only on an unofficial site. The official MCA pages did not load. I did not check for changes after 2016.
- SPDI Rules 2011 text. I read it through an automated extraction of the WIPO Lex copy. The India Code Gazette PDF did not load, so check exact wording there.
- Whether the 24 August 2011 press note on the SPDI Rules is still treated as valid, and its legal weight.
- Whether the SPDI Rules 2011 survive in any form after section 43A is omitted.
- The final text and applicability clause of the Dark Patterns Guidelines 2023. I confirmed only the PIB summary.
- The G.S.R. number of the E-Commerce Amendment Rules 2026. Secondary sources say 789(E); the number was unreadable in the text I extracted from the official PDF.
- Whether CGST rule 18 and section 33 changed after the 2021 official consolidations I read. The current CBIC page failed a certificate check.
- Whether any GST rule requires the GSTIN on a company's own website. I found none, but I did not do a full search.
- The GST rate for this SaaS product. Not researched.
- How Google treats employer-created employee accounts under the deletion rule, and whether data visible to employers counts as 'sharing'.
- Google Play background-location details. I read these through an automated summary, not the raw page.
- Retention periods under labour, wage and tax laws, and CERT-In incident-reporting duties. Not researched.
