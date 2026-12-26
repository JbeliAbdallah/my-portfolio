# Test scenarios

Use this list to check every feature by hand. Tick a box when the result is right. If it is not, write down the number of the test and what you saw.

**Where to test**

- On your PC: [localhost:3000](http://localhost:3000). Test everything here first. Nothing you do changes the live site.
- Live: [abdallah-jbeli.vercel.app](https://abdallah-jbeli.vercel.app). Visitors can see what you add, so delete your test entries.

Uploads (tests marked **live**) need the Cloudinary settings, which your PC does not have.

## A. Public website

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | A1 | Open the site | Your name, photo, role and buttons |
| ☐ | A2 | Click each link in the menu | The page moves to that section, and its title is not hidden |
| ☐ | A3 | Click the sun or moon button, then reload | The theme changes, and stays after the reload |
| ☐ | A4 | Click "View my CV" | Your CV opens in a new tab |
| ☐ | A5 | Click LinkedIn, GitHub and YouTube | Your profiles open |
| ☐ | A6 | In the bio-waste project, click Farm, Market, Olive press and Canteen | The route and the distance change |
| ☐ | A7 | Click "Close a road on this route" | A red sign appears and the route goes around it |
| ☐ | A8 | Click "Visit site" and "View code" on each project | The right pages open |
| ☐ | A9 | In Experience, click "See the robots I built" | You go to the 3D robots |
| ☐ | A10 | Play the robots film | It plays with sound |
| ☐ | A11 | Choose each robot, drag it, then try "Build it" and "Play" | The robot turns, is built, and the match starts |
| ☐ | A12 | Scroll down and click the round arrow | You go back to the top, and the arrow disappears |
| ☐ | A13 | Open a wrong address, such as `/hello` | "Page not found", with a button to the portfolio |

## B. Phone

Use your phone, or make the browser window narrow.

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | B1 | Scroll the whole page | Nothing is cut off, and you cannot scroll sideways |
| ☐ | B2 | Tap Menu, then a link | The menu closes and you go to the section |
| ☐ | B3 | Use the route map and the robots | They work with your finger |
| ☐ | B4 | Open the admin and tap Menu | The admin menu opens and works |

## C. Contact form

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | C1 | Send the form empty | The browser asks you to fill in the fields |
| ☐ | C2 | Write a wrong email, such as `abc` | The browser refuses it |
| ☐ | C3 | Send a correct message | "Thanks, your message was sent." |
| ☐ | C4 | Open Messages in the admin | Your message is there, marked as unread |
| ☐ | C5 | **Live:** send a message and open your inbox | The email arrives. Look in spam too |
| ☐ | C6 | **Live:** press Reply in that email | The reply goes to the visitor's address |

## D. Login

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | D1 | Without signing in, open `/admin/projects` | The login page |
| ☐ | D2 | Sign in with a wrong password | "The email or password is wrong." Your email is still there |
| ☐ | D3 | Click "Show password" | You can read what you typed |
| ☐ | D4 | Sign in correctly | The dashboard says hello |
| ☐ | D5 | Close the browser and open `/admin` again | You are still signed in |
| ☐ | D6 | Click "Log out", then press Back and reload | The login page |

## E. Content in the admin

Do E1 to E9 for **Projects** first. Then repeat them for Experience, Skills, Services, Education, Courses, Videos and Social links.

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | E1 | Add an entry called `Test 1` | A confirmation, and the entry in the list |
| ☐ | E2 | Open the public site | The entry is there |
| ☐ | E3 | Edit it, change the name to `Test 2`, and save | The new name in the list and on the site |
| ☐ | E4 | Edit it, untick "Show on the website", and save | "Hidden" in the list, and it is gone from the site |
| ☐ | E5 | Click Delete, then "Keep it" | Nothing is deleted |
| ☐ | E6 | Click Delete, then "Yes, delete" | A confirmation, and the entry is gone |
| ☐ | E7 | Add an entry and leave a required field empty | You are asked to fill it in |
| ☐ | E8 | Make a mistake, such as a link without `https://` | A clear message, and everything you typed is still there |
| ☐ | E9 | Click Cancel on a form | You go back to the list, and nothing is saved |

Special cases:

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | E10 | Add a project and type the title | The short name is filled in for you |
| ☐ | E11 | Add a project with the short name `bio-waste-collection` | "This short name is already used." |
| ☐ | E12 | Tick "Featured" on a project | It is shown before the others |
| ☐ | E13 | Edit a project that has a picture. Change only the text | **The picture is still there** |
| ☐ | E14 | Add a job with an end date before the start date | "The end date is before the start date." |
| ☐ | E15 | Tick "I work here now" on a job | The site shows "to present" |
| ☐ | E16 | Add a skill that exists, such as `react` | "This skill is already in your list." |
| ☐ | E17 | Edit Arduino and save without changes | It stays in the Robotics category |
| ☐ | E18 | Change the display order of two services | They change places on the site |

## F. Profile, settings and files

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | F1 | Change your headline and save | The new headline on the site. Change it back |
| ☐ | F2 | Save Settings without changing anything | **The logo and the tab icon are still there** |
| ☐ | F3 | Choose a picture larger than 4 MB | "This file is too large." |
| ☐ | F4 | **Live:** add a picture to a test project | You see it before saving, then in the list and on the site |
| ☐ | F5 | **Live:** edit that project and tick "Remove it when I save" | The picture is gone |
| ☐ | F6 | **Live:** choose a PDF as your CV and save | "View my CV" opens the new file |

## G. Messages

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | G1 | Look at the menu when you have a new message | A number next to Messages |
| ☐ | G2 | Open the message, then go back | It is no longer marked as unread |
| ☐ | G3 | Open it and click "Mark as unread" | It is marked as unread again |
| ☐ | G4 | Click "Reply by email" | Your email app opens with the address and subject |
| ☐ | G5 | Delete the message | It asks first, then the message is gone |

## H. Sharing and search

| | No. | Do this | You should see |
| --- | --- | --- | --- |
| ☐ | H1 | Send the link to yourself on WhatsApp or Messenger | A card with your photo, name and role |
| ☐ | H2 | Look at the browser tab | Your AJ icon and your name |
| ☐ | H3 | Open `/api/health` | `"status":"ok"` |

## Result

| | |
| --- | --- |
| Date | |
| Tested on | PC / phone / live |
| Failed tests | |
