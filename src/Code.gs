/**
 * Sends birthday and anniversary emails from a Google Sheet.
 * Run `main` by hand or from a daily time-driven trigger.
 */

const CONTACTS_SHEET = "Abhay mail";
const LOG_SHEET = "log";
const TEMPLATE_FILE = "MailBody";
const BCC_EMAIL = ""; // Optional: your own address, to get a copy of every email.

const FIRST_ROW = 2;

// Column numbers in the contacts sheet (A = 1).
const COL = {
  FIRST_NAME: 1,
  LAST_NAME: 2,
  SALUTATION: 3,
  GREET_NAME: 4,
  EMOJI: 5,
  BIRTH_DATE: 6,
  ANNIVERSARY_DATE: 7,
  EMAIL: 9,
  SEND_FLAG: 10,
  GREETING: 11,
  MESSAGE: 12,
  EVENT_TYPE: 13,
  IMAGE_URL: 15,
};

/** Emails each flagged contact, skipping rows flagged 0 or blank, or with no email address. */
function main() {
  const sheet = getSheet(CONTACTS_SHEET);
  const lastRow = sheet.getLastRow();

  for (let row = FIRST_ROW; row <= lastRow; row++) {
    const contact = readContact(sheet, row);
    if (contact.sendFlag == 0) continue; // Loose on purpose: a blank cell also equals 0.
    if (!contact.email) continue;

    sendWish(contact);
    logWish(contact, "Done");
  }
}

function getSheet(name) {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
}

function readContact(sheet, row) {
  const values = sheet.getRange(row, 1, 1, COL.IMAGE_URL).getValues()[0];
  const cell = (column) => values[column - 1];

  const eventType = cell(COL.EVENT_TYPE);
  const isAnniversary = eventType === "Anniversary";

  return {
    firstName: cell(COL.FIRST_NAME),
    lastName: cell(COL.LAST_NAME),
    salutation: cell(COL.SALUTATION),
    greetName: cell(COL.GREET_NAME),
    emoji: cell(COL.EMOJI),
    email: cell(COL.EMAIL),
    sendFlag: cell(COL.SEND_FLAG),
    greeting: cell(COL.GREETING),
    message: cell(COL.MESSAGE),
    eventType: eventType,
    eventDate: cell(isAnniversary ? COL.ANNIVERSARY_DATE : COL.BIRTH_DATE),
    imageUrl: cell(COL.IMAGE_URL),
  };
}

function sendWish(contact) {
  const email = {
    to: contact.email,
    subject: buildSubject(contact),
    htmlBody: buildBody(contact),
  };
  if (BCC_EMAIL) email.bcc = BCC_EMAIL;

  MailApp.sendEmail(email);
}

function buildSubject(contact) {
  const months = [
    "January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December",
  ];
  const date = contact.eventDate;
  const day = `${date.getDate()}-${months[date.getMonth()]}-${new Date().getFullYear()}`;

  return `Happy ${contact.eventType} ${contact.firstName}${contact.emoji} on ${day}🎉🎉`;
}

function buildBody(contact) {
  const years = new Date().getFullYear() - contact.eventDate.getFullYear();

  return HtmlService.createTemplateFromFile(TEMPLATE_FILE)
    .evaluate()
    .getContent()
    .replace("{greet_name}", contact.greetName)
    .replace("{hii}", contact.salutation)
    .replace("{greet}", contact.greeting)
    .replace("{msg}", contact.message)
    .replace("{img}", contact.imageUrl)
    .replace("{event_type}", contact.eventType)
    .replace("{tage}", toOrdinal(years));
}

/** 1 -> "1st", 2 -> "2nd", 11 -> "11th", 23 -> "23rd" */
function toOrdinal(n) {
  const lastDigit = n % 10;
  const lastTwo = n % 100;

  if (lastDigit === 1 && lastTwo !== 11) return `${n}st`;
  if (lastDigit === 2 && lastTwo !== 12) return `${n}nd`;
  if (lastDigit === 3 && lastTwo !== 13) return `${n}rd`;
  return `${n}th`;
}

function logWish(contact, status) {
  getSheet(LOG_SHEET).appendRow([
    new Date(),
    contact.firstName,
    contact.email,
    contact.eventType,
    contact.greeting,
    contact.message,
    contact.imageUrl,
    status,
  ]);
}
