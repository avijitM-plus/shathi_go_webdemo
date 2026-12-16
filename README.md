# Design demo of the customer website

A clickable demo to agree on the look with the project owner. It has no server and no API. The real website in `web/customer` will be built from the approved design.

**State (2026-12-14): the owner approved the whole design, design 1 "Bright" in green and dark green. All pages are built and every page link works. The real website can be built from it. What is still missing is under "Open"; none of it changes the look.**

## How to open it
Open `index.html` in a browser (double click). There is no build step. The fonts come from Google Fonts, so without internet the letters look different.

Or with a small server, from the main folder of the project:

    php -S localhost:5600 -t design/demo

| Page | What it shows |
|---|---|
| `home.html` | home page (`index.html` goes there) |
| `restaurant.html` | menu of the restaurant, with the cart. `#burgers` opens a group, `?q=rice` a search |
| `food.html?id=f1` | one food with sizes, extras and reviews. `f2` has no sizes, `f11` is not available |
| `grocery.html` | all groceries in groups, with the cart. `#fresh` opens a group, `?q=rice` a search |
| `product.html?id=g1` | one product. `g14` has only 3 left, `g11` is a pre-order, `g6` is out of stock, `g7` comes with food |
| `resort.html` | choose days, see the free rooms, choose one or more |
| `room.html?id=r3` | one room. `r2` is taken from day 2 to 6 after today, `r4` from day 5 to 9 |
| `parlor.html` | packages, single services and products for at home. `#hair` opens a group |
| `explore.html` | places, getting around, trip planner and tour packages on one page. `#packages` and `#plan` open a part |
| `kids.html` | rides with age and price, then the videos that staff post. No booking |
| `gallery.html` | photos and videos by category. `#resort` opens one category |
| `account.html` | sign in, sign up and new password; signed in: orders, bookings, addresses, credit, my details, delete the account. `#orders`, `#details` and so on open a part |
| `order.html?id=998` | a delivered order, to write a review when signed in. `?id=991` is a cancelled one |
| `text.html?id=about` | the text pages, also `privacy`, `terms` and `refund` |
| `contact.html` | call, WhatsApp, email, the form, map, opening hours |
| `place.html?id=lalon` | one place, the tours that go there, and places nearby |
| `book.html?for=tour&tour=t1` | the request for a tour. `t2` has a night, `t3` has no price. `?for=tour&plan=p3` asks about a plan |
| `book.html?for=parlor` | the request with day and time, for the services chosen before |
| `book.html?for=room` | the request, with the rooms chosen before |
| `book.html?sent=1` | the booking after sending. The Demo box shows the other states |
| `checkout.html?part=food` | checkout of the food. `?part=grocery` for the other groceries. Put something into the cart first |
| `order.html` | the page of one order, after ordering |
| `drawings.html` | all drawings |

Links to pages that are not built yet show a short message.

The black **Demo** button on the right is not part of the website. It switches the language, the hero, the thin bar, the brand colours and "Rush hour" (online food orders paused), and opens the popup. On the checkout it also switches between a guest and a signed-in customer, and on the order page it moves the order from step to step. `?hero=off` and `?lang=bn` do the same for one page.

## Files
| File | What is in it |
|---|---|
| `css/tokens.css` | **all** colours, fonts, spaces, corners and shadows |
| `css/parts.css` | header, menu, hero, buttons, cart bar, popup, footer |
| `css/shop.css` | cards and rows of products, choice box, cart, restaurant menu, food page |
| `css/checkout.css` | checkout and order page |
| `css/home.css` | only the home page |
| `js/parts.js` | the shared parts as HTML, the language switch, the hero |
| `js/shop.js` | products, choosing size and extras, the cart |
| `js/list.js` | a list of products in groups with search, for the restaurant and the grocery |
| `js/home.js`, `js/restaurant.js`, `js/grocery.js`, `js/checkout.js`, `js/order.js` | one page each |
| `js/resort.js`, `js/room.js`, `js/book.js` | the resort, one room, the request and the booking |
| `js/parlor.js`, `js/visit.js` | the parlor; the chosen package and services, and their total |
| `js/explore.js`, `js/place.js`, `js/trip.js` | Explore Kushtia with the planner; one place; cards and prices of places and tours |
| `css/explore.css` | Explore Kushtia, one place, tours |
| `js/kids.js`, `css/kids.css` | the Kids Zone |
| `js/viewer.js`, `css/media.css` | tiles and large view of photos and videos, for the Kids Zone and the gallery |
| `js/gallery.js`, `css/gallery.css` | the gallery |
| `js/contact.js`, `css/contact.css` | contact |
| `js/account.js`, `css/account.css` | sign in and the account; the CSS is also for the text pages |
| `js/mine.js` | sample orders and bookings of the customer, and the words for their state |
| `js/text.js` | the four text pages with their sample texts |
| `js/art-rides.js` | drawings of the rides. They move, in place of real clips |
| `js/groups.js` | the group buttons that stay at the top |
| `js/calendar.js` | the calendar for one day or a stay, used by the resort, the parlor and the tours |
| `js/stay.js` | the chosen days and rooms, and their total |
| `js/form.js` | fields and checks that the checkout and the bookings share |
| `css/booking.css` | calendar, rooms, booking |
| `js/food.js` | the page of one food and of one grocery product |
| `js/data.js` | all sample content, in English and Bangla |
| `js/art.js` | the drawings |

## Everything in it is a sample
Foods, groceries, their groups and stock, sizes, extras, prices, offers, **ratings and numbers of reviews**, free delivery amount, distances, opening hours, the phone number, room facilities, **the tours with their prices and group sizes, the plans, the rides with their ages, prices and videos, the transport prices, the best times and times needed of the places**, the rush hour message, **delivery areas with their fees, minimum orders and times, VAT 5% on food and 0% on groceries, the coupon, the credit of ৳200, the order number, the 30 minutes to pay** and all texts are invented. The reviews are only placeholders ("Customer name") that show where a comment and the answer of the shop appear. All pictures are our own drawings; the owner's photos replace them later. The logo is a placeholder: the name, and one span of the Hardinge Bridge over a river.

## The design
- **Colours:** white, green `#12805c` (main buttons), dark green `#0d3327` (thin bar, cart bar, bottom of the page, chosen things), red only for offers, yellow only for the stars of reviews. Chosen by the owner on 2026-12-14; before that the buttons were yellow.
- **Letters:** Anek Bangla for everything; headings are heavy and a little narrow.
- **Corners:** 12, 16 and 24 px.
- **Header:** all pages are always visible. On a phone a bar with 5 buttons stays at the bottom.
- **Pages without search and cart bar** (owner, 2026-12-14): home, resort, parlor, Kids Zone, Explore Kushtia, gallery and contact, and the pages that belong to them (room, place, booking). They have no search field and no bar at the bottom. The cart button in the header stays and is always in reach, also on a phone. Only the food and grocery pages have the search and the "View cart" bar. One list decides this: `shopping()` in `js/parts.js`.
- **Hero:** a rounded box, colour with text beside the picture. The steel of the Hardinge Bridge is on top of the footer.
- **Restaurant menu:** "Popular" first (the featured foods), then the groups as rows with the text on the left and the photo on the right. The buttons of the groups stay under the header and follow the scrolling. Typing in the search filters the menu at once.
- **Plus button:** a food without sizes goes into the cart at once. A food with sizes opens the choice box. On a phone the box comes from below.
- **Food page:** several photos, sizes, extras (each 0 to 10), note for the kitchen, number, button with the total, reviews, more foods of the group. On a phone the button to add stays at the bottom, in place of the 5 buttons.
- **Cart icon:** in the header at the top right, with the wide "View cart" bar at the bottom of the food and grocery pages when something is in the cart. A round button at the bottom left was tried and taken back by the owner (2026-12-14, commit `cb34627`).
- **Cart:** beside the menu on a desktop, otherwise it opens over the page. Food and the groceries that travel with it are one part, other groceries a second part, each with its own checkout.
- **Grocery:** the same page as the menu, but with cards (2 beside each other on a phone, 3 on a tablet, 4 on a desktop), because people know groceries by their picture. Labels on the photo: the discount, "Pre-order", "Stock out", "Not available".
- **Product page:** like the food page, without sizes, extras and note. It says whether the product comes with the food or separately, and how many are left. Nobody can add more than that.
- **Search:** finds food and groceries together. The list of the page you are on comes first.
- **Search and hero:** on the restaurant and grocery pages the search is under the hero, with space between them (18 px on a phone, 24 px on a desktop). After scrolling it stays at the top: on a phone the same field, on a desktop the one in the header. Without a hero it is in the header.
- **Cart, move a product:** a product that is listed in the grocery and in the restaurant has one button, "Move to food" or "Move to grocery". In the demo: mineral water and butter biscuits.
- **Parlor:** packages first. After choosing one, every service has a tick that can be taken out, and the price changes at once. Single services are added below. A service that is already in the package says so.
- **Going on with a booking:** no bar floats over the resort and the parlor. On a phone a chosen room or package has its own button to go on, and "Your stay" or "Your visit" with the total stands under the list. On a desktop it is beside the list.
- **Explore Kushtia:** one page, in the order of the prototype: hero, places near the resort, the two bridges, places further out, getting around, trip planner, packages, help. Buttons filter the places by interest. The planner asks for days, company and interests, and shows the plan that fits best, hour by hour. A plan can be booked as a package when staff linked one, and visitors can always ask about it.
- **Contact:** calling is the first and strongest button, then WhatsApp and email. Below them the form beside the map, the opening hours with "Open now", and the social pages. After sending, the form gives way to a thank-you with the text of the message.
- **Sign in:** one field for the mobile number or the email, and the password with a button to show it. Beside it stands what an account is good for, and that nobody needs one. After signing in from the checkout or a booking, the customer comes back there.
- **Account:** five parts in a menu: on the left on a desktop, as buttons to swipe on a phone. Orders and bookings are rows with picture, state and total. "My details" also has the language of the messages, offers, the password and the way to delete the account.
- **Review:** on the page of a delivered order, five stars for each product. The field for a comment appears after choosing the stars.
- **Text pages:** narrow lines that are easy to read, with the other text pages in the same menu as in the account.
- **Gallery:** a wall of photos with a large one now and then, buttons for the categories, and "Show more". The titles are only in the large view, so the wall stays calm. The large view shows the whole photo, also upright ones, and goes on with the arrows or by swiping.
- **Kids Zone:** hero, rides, videos. A ride shows its first clip, its age and its price. Parents can choose the age of their child, and only fitting rides stay. Pressing a ride opens all its photos and videos. Clips play without sound and only while they are on the screen, and one button stops all of them. Upright videos are small tiles; YouTube videos are wide and start only when pressed.
- **Tours:** the card shows the price range per person, the form the exact total for the group. It also says from how many people it gets cheaper. Without a price it says "Price by phone".
- **Resort:** days first, in one box for arrival and departure. After that only the free rooms are shown, and a line says how many are taken. One or more rooms can be chosen; the total stays visible (beside the list on a desktop, in the bar on a phone).
- **Calendar:** one month on a phone, two on a larger screen. Past days cannot be chosen.
- **Booking request:** guests, name, mobile number, email and a note. No payment; "You pay nothing now. We phone you to confirm." stands near every button. To change or cancel, the guest phones.
- **Checkout:** one page with four short parts: delivery or pick up, where to, who, how to pay. The summary with all amounts stays beside it on a desktop. On a phone the button "Place order" with the total stays at the bottom, and the 5 buttons go away. Mistakes are shown in red under the field, and the first one is opened.
- **Guest and signed-in customer:** a guest types name, mobile number and address; email is optional. A signed-in customer also sees saved addresses, coupons and credit.
- **Order page:** a large line says what happens now, then the money still to pay, the steps of the order, and the summary. While the order is on the way it shows the rider.

Design 2, "Calm", was not chosen. It is in commit `283499d`.

## Good to know for the real website
- **Font:** `Anek Bangla` contains English and Bangla letters, so both languages look like one design. `web/shared/src/theme.css` now uses Unbounded and Plus Jakarta Sans, which have no Bangla. The new font is free, also for self-hosting.
- **Brand colours of the admin:** `--brand-primary` and `--brand-secondary` replace the standard colours. `readableOn()` in `parts.js` chooses dark or white letters for the buttons, so a light colour stays readable.
- **Hero without text:** the slide is then only the picture. With a single slide there are no dots. Without slides nothing is drawn.
- **Hero on a phone:** a wide picture is cut at the sides. `focus` in `data.js` says which part stays visible. The admin panel has neither such a field nor a second picture for phones. See "Open".
- The hero stops for people who turned off moving pictures on their device, and it has a pause button.
- **Prices:** as on the server, the discount is on the price of the size and never on extras. The demo rounds to whole taka; the server counts in poisha.
- **Extras on a food without sizes:** the food list of the API says only `has_variants`, so the plus button cannot know about extras. Customers find them on the food page.
- **Orders paused:** the message opens when the menu opens and again when someone presses plus. It also stays above the menu. Other groceries can still be added.
- **Search:** ask `GET /foods` and `GET /grocery-products` at the same time. A product that is also in the menu must show only once.
- **Links to a group** (`#fresh`): jump again when the letters are loaded, otherwise the page stops at the wrong group.
- **Parlor:** `GET /parlor-packages`, `/parlor-services` and `/parlor-categories`; `POST /parlor-appointments/quote` for the total. The price rule is in `js/visit.js` (`priceOf`) only to show it. Opening hours, off days and the booking window come from `GET /settings`.
- **Resort:** `GET /available-rooms` for the days, `POST /room-bookings/quote` for the total, `POST /room-bookings` with the `expected_total`. Take the times, the shortest stay and the booking window from `GET /settings`; the demo has them as samples. Say whether VAT is included from `tax.prices_include_vat`.
- **Explore Kushtia and tours:** `GET /explore`, `/explore-places/{slug}`, `/trip-plans/suggest`, `/tours`; `POST /tour-bookings/quote` for the total and `POST /tour-bookings`. `people` counts the children too. The admin decides the order of the parts. Fields that staff left empty, such as entry fee or opening hours, must not show on the real website; the demo writes "Staff write it here".
- **Contact:** `POST /contact` with `idempotency_key`, name, phone, email (optional), topic (its place in `contact.topics`), message (at least 5 letters), and the hidden field `website` as a trap for robots. The demo leaves out the key and the trap. Everything else comes from `GET /settings`: `business.phone`, `whatsapp`, `email`, `map_url`, `facebook_url`, `instagram_url`, `youtube_url`, `address`, `opening_hours`. A button without a value must not show. Use `tel:`, `https://wa.me/` and `mailto:`; in the demo these buttons only show a message. The map is a drawing; a picture with a link to Google Maps is faster than an embedded map.
- **Account:** `POST /auth/login` (`login`, `password`, `remember`), `/auth/register` (send the password also as `password_confirmation`; the form asks once, because it can be shown), `/auth/forgot-password`, `/auth/reset-password`; `GET /me/orders`, `/me/room-bookings`, `/me/parlor-appointments`, `/me/tour-bookings` (one list, newest first), `/me/addresses`, `/me/credit`; `PUT /me`, `/me/password`, `/me/offers`. Show `GET /me/deletion` before `DELETE /me`. The return address after signing in may only be a page of our own website. The demo has no list of messages (`GET /notifications`).
- **Reviews:** `GET` and `PUT /me/orders/{token}/reviews`, possible until `review_until`. Only for the signed-in owner of the order, not for someone with the link.
- **Text pages:** `GET /pages/{slug}` with `body_html`. Staff can add more pages, so the menu comes from `GET /pages`.
- **Gallery:** `GET /gallery?category=` (24 at a time) and `/gallery-categories`, which leaves out empty ones. Use `thumb` (480 px) for the tiles and `large` for the large view. The large tiles need more than 480 px on a desktop: use `large` there too. The API has no width and height, so the tiles have a fixed shape and cut the photo. Without a title the demo shows the name of the category; the item in the API does not name its category yet.
- **Kids Zone:** `RideResource`: `price` null shows no price, 0 shows "Free"; without `min_age` and `max_age` it says "All ages". The card takes the first clip of `media`, or else the photo. The age buttons are fixed groups in the demo (up to 4, 5 to 7, 8 and older) and only filter what is on the page. Load YouTube only after a press, and use `preload="none"` with a still picture for clips, to save mobile data.
- **Checkout:** built after `CheckoutRequest`, `CartBucketResource` and `OrderResource`. The demo adds up the amounts itself; the real website shows those of `POST /cart/quote`. What the admin turned off must disappear: delivery, pick up (`orders.pickup_enabled` is off at first), cash, online payment, guest checkout.
- **Order page, buttons:** "Pay now", "Pay in cash instead" and "Ask to cancel" follow `can_pay_online`, `can_switch_to_cash` and `cancel_request_until`. Not drawn yet: "checking your payment" after the customer comes back (`payment_pending`) and an order moved to another time.

## Approved
| Page | State |
|---|---|
| **The whole design** | **approved by the owner on 2026-12-14** ("Yes, approved") |
| Look | design 1, "Bright", chosen by the owner on 2026-12-14 |
| Shared parts and home | approved on 2026-12-14 |
| Restaurant menu, food page, cart | approved on 2026-12-14 |
| Checkout and order page | approved on 2026-12-14 |
| Grocery and product page | approved on 2026-12-14 |
| Resort, room page, booking request | approved on 2026-12-14 |
| Parlor, "Move" button in the cart | approved with the whole design |
| Explore Kushtia with tours, one place, tour request, space under the hero | approved on 2026-12-14 |
| Kids Zone | approved on 2026-12-14 |
| Gallery | approved on 2026-12-14 |
| Contact | approved with the whole design |
| No search and no cart bar on seven pages | asked for by the owner, approved with the whole design |
| Account, sign in, reviews, text pages | approved with the whole design; the texts are samples |

## Open
1. (Answered: the whole design is approved.)
2. The final logo, and the Bangla spelling of the name. The demo writes "সাথী ফুড পার্ক অ্যান্ড রিসোর্ট".
3. Hero pictures on a phone: should staff choose the important part of a picture, upload a second one for phones, or is the middle always enough?
4. Stock: may customers see the exact number ("Only 3 left")? The demo shows it on the product page.
5. Pre-order: what should customers read about the time? The demo says "It comes as soon as we have it."
6. Resort: what does it really have (the demo invents parking, a garden and the facilities of the rooms)? Which rooms, with which names and prices?
7. Taken rooms: hide them, as in the demo, or show them in grey?
8. Moving a product between food and grocery: which VAT counts afterwards, the one of the restaurant or the one of the grocery? The demo uses the VAT of the part where the product is.
9. Parlor: the real services, packages, prices, opening hours and off days. The demo invents all of them, also "closed on Tuesdays".
10. Tours and places: the real packages, prices, group sizes and child prices, the transport prices, and the opening hours and entry fees of the places. The prices of the tours come from the prototype; the steps by group size are invented.
11. Kids Zone: the real rides, ages and prices. Is the price for one child and one round, or for something else? The demo shows only the amount.
12. Gallery: which categories does the owner want? The demo has food, resort, parlor, Kids Zone and Kushtia.
13. Contact: the real phone and WhatsApp numbers, email, address, place on the map, opening hours, social pages, and the topics of the form. The demo invents all of them.
14. Text pages: the owner writes the final texts. What nobody has decided yet stands in [ ] on a yellow ground: how many days a refund takes, until when to report a wrong or missing product, what happens with money paid for a cancelled booking, how long past orders are kept, the rules of the Kids Zone, and the story of the business. The texts should be checked by someone who knows the law.

## New decisions
- 2026-12-14: the website gets design 1, "Bright". (No change of a business rule.)
- 2026-12-14: **the admin chooses the brand colours in the admin panel.** The settings exist already: `website.primary_color` and `website.secondary_color`. Empty means the standard colours of the design, green `#12805c` and dark green `#0d3327`, as the owner chose. For the main session: the settings page of the admin website (D-09) needs two colour fields with a preview and a button back to the standard colours; the customer website (and the app) reads them from `GET /settings`. White letters stand on the second colour, so the admin page should warn when it is too light to read them.
- 2026-12-14: **Explore Kushtia and the tours are one page** with one entry in the menu, "Explore Kushtia". There is no separate tours page. For the main session: look at `SitePage` (hero, visits and menu have one page instead of two) and lead old links to the packages part. The rules for tours and plans stay the same.
- 2026-12-14: **a customer can move a product between food and grocery in the cart** with one button, when staff list the product in both places. Until now the fixed flag `ship_with_food` decided this alone. The demo uses the flag only as the place where the product starts. Products that are only in the grocery cannot be moved, and cooked food cannot either. For the backend this means: the cart and the order need the choice of the customer for each product (`CartLine`, quote and checkout), allowed only when the product is also listed in the restaurant. A product moved to food follows the food rules, such as rush hour. The VAT question is open point 8.
