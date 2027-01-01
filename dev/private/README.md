# The private section

`private/index.html` asks for a password. The site has no server and this project is public, so the page can't hide anything by checking a password. Instead everything private is encrypted, and only the password can open it.

**Never put these in this project, in a commit message or in a pull request:** the password, or any private file that isn't locked.

To change what's inside:
1. `node dev/private/lock.js unlock <new folder outside this project> <password file>`
2. Edit `section.html`, plain HTML that fills the page. Put pictures, PDFs and single-file web pages beside it, and point to them with `<img data-file="photo.jpg" alt="...">` or `<a data-file="notes.pdf">Notes</a>`.
   - A web page opens shut off from the rest of the site, so it can't store anything itself. To remember something on the student's device it sends `parent.postMessage({keep:'name',value:'text'},'*')`, and to get it back `{ask:'name'}`. The answer is `{kept:'name',value}`. What's kept isn't encrypted, so keep only things like progress. It can't use the microphone either: it sends `{hear:'can'}` to ask whether this browser can listen, `{hear:'start'}` from a click, and `{hear:'stop'}`. The answers are `{heard:{can,why}}` and `{heard:{on,text,err}}`. Listening works on the website only, not inside the claude.ai artifact, so always offer typing too.
3. `node dev/private/lock.js lock <that folder> <password file>`
4. Run `python3 dev/test/private.py <password file>`, then commit the changed files in `private/`.

The password file is kept in the owner's project files, not here. Capitals, and spaces or dashes between words, don't matter.

Limits: anyone can download the locked files and let a computer guess at the password, so a short one or a common phrase only keeps out casual visitors. Don't lock anything sensitive unless the password is five or more random words. Anyone with the password can pass it on. Changing the password locks the current files again, but old copies stay in this project's history and still open with the old password. The names of the private files are hidden; how many there are and their sizes are not.
