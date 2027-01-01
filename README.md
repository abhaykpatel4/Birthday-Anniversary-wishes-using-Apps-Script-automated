# Birthday & Anniversary Wishes

A Google Apps Script that emails birthday and anniversary wishes to people listed in a Google Sheet.

I created this project because I kept forgetting to wish my friends & family 😞

## Files

| Path | Purpose |
| --- | --- |
| [`src/Code.gs`](src/Code.gs) | Reads the sheet, sends the emails and logs them |
| [`src/MailBody.html`](src/MailBody.html) | Email template |
| [`age-calculator/`](age-calculator) | Separate age calculator, as Apps Script and as a web page. The mailer doesn't use it |

## Setup

1. Create a Google Sheet with two tabs: `Abhay mail` (contacts) and `log` (sent emails). To use other names, change the constants at the top of `Code.gs`.
2. Put headers in row 1 of the contacts tab and fill in the columns below from row 2.
3. In the sheet, open **Extensions → Apps Script**. Add a script file named `Code` and an HTML file named `MailBody`, then paste in the contents from `src/`.
4. Optional: set `BCC_EMAIL` in `Code.gs` to get a copy of every email.
5. Run `main` once and approve the permissions. **This sends real emails to every flagged row**, so test with your own address first.
6. Under **Triggers**, add a daily time-driven trigger for `main`.

## Contacts sheet

| Column | Content |
| --- | --- |
| A | First name |
| B | Last name (read, but not used in the email) |
| C | Salutation, e.g. `Hi` |
| D | Name used in the greeting |
| E | Emoji for the subject line |
| F | Birth date |
| G | Anniversary date |
| H | Not used by the script |
| I | Email address |
| J | Send flag: `1` to send, `0` or blank to skip |
| K | Greeting line |
| L | Message (optional) |
| M | Event type: `Birthday` or `Anniversary` |
| N | Not used by the script |
| O | Image URL |

## Good to know

- **The script doesn't check dates.** It emails every flagged row on every run, so column J should be `1` only on the day itself, for example through a formula.
- **It skips rows flagged `0` or blank**, so flagged rows can be anywhere in the list.
- **It reads every row from row 2 down**, and skips rows without an email address.
