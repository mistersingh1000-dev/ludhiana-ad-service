# Search landing pages, built by tools/blog/build_pages.py.
# Client numbers come from tools/blog/posts.py (Meta Ads Manager) and from
# assets/campaign-results.json. Do not add a number that is not in one of them.
# Prices must match packages.html. Optional keys: "ask" (WhatsApp message),
# "cta" (heading, text) and "related" (case study slugs).

DATE = "2026-12-30"

PRICING = """
<h2>What it costs to work with us</h2>
<div class="table-scroll"><table>
<thead><tr><th>Item</th><th class="num">Price</th><th>When you pay</th></tr></thead>
<tbody>
<tr><td>Ad setup (one ad, 2 posters)</td><td class="num">₹1,000</td><td>Once, before work starts</td></tr>
<tr><td>Ad budget</td><td class="num">You decide</td><td>Directly to Meta</td></tr>
<tr><td>Management fee on a new customer's first budget</td><td class="num">₹0</td><td>On the first ₹5,000</td></tr>
<tr><td>Management fee after that</td><td class="num">20% of budget</td><td>Each time you add budget</td></tr>
<tr><td>New ad (new poster, reel or location)</td><td class="num">₹1,000</td><td>Per new ad; the 20% fee applies from its first budget</td></tr>
</tbody></table></div>
<p>Example: ₹1,000 setup + ₹2,000 ad budget = <strong>₹3,000 to start</strong>. See the <a href="/packages.html">full pricing and terms</a>.</p>
"""

PAGES = [
    {
        "slug": "facebook-ads-agency-ludhiana",
        "crumb": "Facebook ads agency in Ludhiana",
        "service": "Facebook and Instagram ads management",
        "area": {"@type": "City", "name": "Ludhiana"},
        "eyebrow": "Ludhiana, Punjab",
        "title": "Facebook & Instagram Ads Agency in Ludhiana | ₹1,000 Setup",
        "h1": "Facebook and Instagram ads agency in Ludhiana",
        "description": "Meta ads agency in Ludhiana for shops, insurance agents, academies and local services. ₹1,000 ad setup, budget paid directly to Meta. See real local results.",
        "lead": "We set up and manage Meta ads for local businesses, and the enquiries come straight to your WhatsApp. Here are our prices and real results from Ludhiana.",
        "stats": [
            ("₹1,000", "Ad setup", "One time, for one ad"),
            ("375", "WhatsApp chats", "For one insurance agent in Jamalpur, ₹20.34 each"),
            ("₹4.56", "Per job enquiry", "For an office in Feroze Gandhi Market"),
        ],
        "body": """
<h2>Results from businesses in Ludhiana</h2>
<div class="table-scroll"><table>
<thead><tr><th>Business</th><th class="num">WhatsApp chats</th><th class="num">Cost / chat</th><th>Full numbers</th></tr></thead>
<tbody>
<tr><td>Health insurance agent, Jamalpur</td><td class="num">375</td><td class="num">₹20.34</td><td><a href="/blog/health-insurance-agent-facebook-ads-ludhiana.html">Read the case study</a></td></tr>
<tr><td>Insurance office, Feroze Gandhi Market (all campaigns)</td><td class="num">186</td><td class="num">₹18.22</td><td><a href="/blog/insurance-office-recruitment-ads-ludhiana.html">Read the case study</a></td></tr>
</tbody></table></div>
<p>These numbers come from the clients' Meta Ads Manager. A chat is an enquiry, not a confirmed sale.</p>

<h2>What we do for you</h2>
<ul>
<li><strong>Set up your page and ad account.</strong> The ad account stays in your name.</li>
<li><strong>Design the ad.</strong> Setup includes 2 posters and the ad text. An AI reel video is ₹1,000 extra.</li>
<li><strong>Choose who sees it.</strong> You can target a few kilometres around your shop, all of Ludhiana, Punjab or the whole of India.</li>
<li><strong>Send enquiries to WhatsApp.</strong> Customers tap the ad and message you directly.</li>
<li><strong>Watch the cost.</strong> We check the campaign daily and share the number of leads and the price per lead.</li>
</ul>

<h2>Choosing the right area in Ludhiana</h2>
<p>The right area depends on how far a customer will travel for what you sell.</p>
<ul>
<li><strong>Shops, salons, gyms and cafes:</strong> start with the area around you. People rarely cross the city for a regular haircut or a cake.</li>
<li><strong>Clinics, academies and insurance agents:</strong> the full city works, because people travel for a service they trust.</li>
<li><strong>Manufacturers and wholesalers:</strong> your buyers are dealers in other cities, so target by state and business interest, not by distance.</li>
</ul>
""" + PRICING + """
<h2>How to start</h2>
<p>Message us on WhatsApp with your business type, the area you want to reach and your ad budget. We need access to your Facebook page, Instagram account and WhatsApp Business number. Then we create the ad, publish it and confirm on WhatsApp.</p>
""",
        "faq": [
            ("How much does a Facebook ads agency in Ludhiana charge?",
             "Our setup fee is ₹1,000 for one ad. The ad budget is separate and paid directly to Meta. New customers pay no management fee on their first budget up to ₹5,000; after that the fee is 20% of every budget added."),
            ("Do you only work with businesses in Ludhiana?",
             "No. We are based in Ludhiana, Punjab and run Facebook and Instagram ads for businesses across India."),
            ("Do you guarantee leads or sales?",
             "No. Results depend on your offer, price, location, competition and how quickly you reply. We share the real numbers from your campaign."),
        ],
        "related": ["health-insurance-agent-facebook-ads-ludhiana", "insurance-office-recruitment-ads-ludhiana", "small-budget-facebook-ads-whatsapp-enquiries"],
    },
    {
        "slug": "facebook-ads-cost-india",
        "crumb": "Facebook ads cost in India",
        "article": True,
        "eyebrow": "Real cost data",
        "title": "Facebook Ads Cost in India: Real Prices From 144 Campaigns",
        "h1": "How much do Facebook ads cost in India? Real numbers from 144 campaigns",
        "description": "Across 144 of our Meta campaigns, a WhatsApp enquiry cost ₹27.30 on average and a form lead ₹40.79. See costs by business type and work out your budget.",
        "lead": "Most cost guides give estimates. These are actual costs from the Meta ad accounts we work with, so you can plan a sensible first budget.",
        "stats": [
            ("₹27.30", "Average per WhatsApp chat", "3,072 chats, ₹83,856 spent"),
            ("₹40.79", "Average per form lead", "156 leads, ₹6,363 spent"),
            ("144", "Campaigns", "29 ad accounts, updated 29 November 2026"),
        ],
        "body": """
<h2>The short answer</h2>
<p>In our campaigns, one WhatsApp enquiry from a Facebook or Instagram ad cost <strong>₹27.30 on average</strong>. The cheapest campaigns were under ₹10 per chat and the weakest were above ₹80. Most of our clients are small businesses, and many are in Punjab, so a large city or a competitive product can cost more.</p>

<h2>Cost per WhatsApp enquiry by business type</h2>
<div class="table-scroll"><table>
<thead><tr><th>Business</th><th class="num">Chats</th><th class="num">Cost / chat</th><th>Details</th></tr></thead>
<tbody>
<tr><td>Hiring ad, insurance office</td><td class="num">121</td><td class="num">₹4.56</td><td><a href="/blog/insurance-office-recruitment-ads-ludhiana.html">Case study</a></td></tr>
<tr><td>LIC agent</td><td class="num">46</td><td class="num">₹9.21</td><td><a href="/blog/lic-agent-facebook-ads-malerkotla.html">Case study</a></td></tr>
<tr><td>Patient care service (two campaigns)</td><td class="num">137</td><td class="num">₹13.06 to ₹17.64</td><td><a href="/blog/patient-care-service-facebook-lead-ads-case-study.html">Case study</a></td></tr>
<tr><td>Physical training academy</td><td class="num">51</td><td class="num">₹16.60</td><td><a href="/blog/physical-training-academy-facebook-ads.html">Case study</a></td></tr>
<tr><td>Health insurance agent</td><td class="num">375</td><td class="num">₹20.34</td><td><a href="/blog/health-insurance-agent-facebook-ads-ludhiana.html">Case study</a></td></tr>
<tr><td>PVC panels and interiors</td><td class="num">830</td><td class="num">₹21.96</td><td><a href="/blog/pvc-interior-instagram-reels-ads-case-study.html">Case study</a></td></tr>
<tr><td>Nutrition center</td><td class="num">47</td><td class="num">₹22.95</td><td><a href="/blog/nutrition-center-facebook-ads-case-study.html">Case study</a></td></tr>
<tr><td>Boutique</td><td class="num">18</td><td class="num">₹25.47</td><td><a href="/blog/small-budget-facebook-ads-whatsapp-enquiries.html">Case study</a></td></tr>
<tr><td>Cake shop</td><td class="num">23</td><td class="num">₹80.81</td><td><a href="/blog/bakery-cake-shop-facebook-ads-case-study.html">Case study</a></td></tr>
</tbody></table></div>

<h2>Work out your own budget</h2>
<div class="svc-box calc">
<p><label for="budget"><strong>Your ad budget (₹)</strong></label><br>
<input id="budget" type="number" inputmode="numeric" min="500" step="500" value="2000"></p>
<p><label><input id="newcust" type="checkbox" checked> This is my first budget with LAS Media Ads Agency</label></p>
<p id="calc-out" aria-live="polite">A ₹2,000 first budget + ₹1,000 setup = ₹3,000 in total. At our average of ₹27.30 per chat, that budget would bring about 73 WhatsApp enquiries.</p>
<p class="note">This is simple arithmetic on our past average, not a promise. Taxes charged by Meta are not included.</p>
</div>
<script>
(function(){
  var b=document.getElementById('budget'),n=document.getElementById('newcust'),o=document.getElementById('calc-out');
  function inr(x){return '₹'+Math.round(x).toLocaleString('en-IN')}
  function run(){
    var v=Number(b.value);
    if(!(v>0)){o.textContent='Enter your ad budget to see the total.';return}
    var fee=n.checked?Math.max(0,v-5000)*0.2:v*0.2, setup=n.checked?1000:0;
    o.textContent='A '+inr(v)+(n.checked?' first':'')+' budget'+(setup?' + '+inr(setup)+' setup':'')+(fee?' + '+inr(fee)+' management fee':'')+' = '+inr(v+setup+fee)+' in total. At our average of ₹27.30 per chat, that budget would bring about '+Math.round(v/27.3)+' WhatsApp enquiries.';
  }
  b.addEventListener('input',run);n.addEventListener('change',run);
})();
</script>

<h2>What makes an ad cheaper or costlier</h2>
<ul>
<li><strong>What you ask for.</strong> A chat costs less than a form lead in our data, and a form lead usually costs less than a sale.</li>
<li><strong>What you sell.</strong> People answer job ads quickly. For one office, a hiring ad cost ₹4.56 per chat while its insurance ad cost ₹44.83.</li>
<li><strong>The ad itself.</strong> One insurance agent's campaigns ranged from ₹10.53 to ₹91.98 per chat, in the same city with the same product.</li>
<li><strong>The area.</strong> More advertisers compete for the same people in big cities.</li>
</ul>

<h2>How much should you start with?</h2>
<p>At ₹200 per day, ₹2,000 runs for about 10 days. That is usually enough to see whether people respond and what an enquiry costs you. If the cost looks good, add budget. If it does not, change the poster or the offer before you spend more.</p>
<p>Judge the ad by the cost per customer, not only the cost per chat. If 1 in 10 chats buys and a chat costs ₹27, a customer costs you about ₹270. Compare that with your profit on one sale.</p>
""" + PRICING,
        "faq": [
            ("What is the average cost per lead for Facebook ads in India?",
             "In 144 campaigns across the ad accounts we work with, the average was ₹27.30 per WhatsApp conversation and ₹40.79 per form lead. The cost changes with the product, area and ad."),
            ("Can I run Facebook ads with ₹200 per day?",
             "Yes. At ₹200 per day, a ₹2,000 budget runs for about 10 days, which is enough for a first test in a local area."),
            ("Is the ad budget paid to the agency or to Meta?",
             "With us, you pay the ad budget directly to Meta from your own ad account. Our setup and management fees are separate."),
        ],
        "related": ["pvc-interior-instagram-reels-ads-case-study", "lic-agent-facebook-ads-malerkotla", "bakery-cake-shop-facebook-ads-case-study"],
    },
    {
        "slug": "facebook-ads-for-insurance-agents",
        "crumb": "Facebook ads for insurance agents",
        "service": "Facebook and Instagram ads for insurance agents",
        "area": {"@type": "Country", "name": "India"},
        "eyebrow": "LIC, health and life insurance",
        "title": "Facebook Ads for Insurance Agents in India: Leads From ₹9.21",
        "h1": "Facebook ads for insurance agents: get enquiries on WhatsApp",
        "description": "Get insurance leads on WhatsApp with Facebook and Instagram ads. Three real clients: 483 enquiries at ₹22.42 on average. Ad setup is ₹1,000.",
        "lead": "We have run Meta ads for an LIC agent, a health insurance agent and a life insurance office in Punjab. See what each enquiry cost and what we would do for you.",
        "stats": [
            ("483", "WhatsApp enquiries", "Three insurance clients"),
            ("₹22.42", "Average cost per enquiry", "₹10,830 total ad spend"),
            ("₹9.21", "Lowest client average", "LIC agent, Malerkotla"),
        ],
        "body": """
<h2>Results from three insurance clients</h2>
<div class="table-scroll"><table>
<thead><tr><th>Client</th><th class="num">Chats</th><th class="num">Cost / chat</th><th class="num">Ad spend</th><th>Details</th></tr></thead>
<tbody>
<tr><td>LIC agent, Malerkotla</td><td class="num">46</td><td class="num">₹9.21</td><td class="num">₹424</td><td><a href="/blog/lic-agent-facebook-ads-malerkotla.html">Case study</a></td></tr>
<tr><td>Health insurance agent, Ludhiana</td><td class="num">375</td><td class="num">₹20.34</td><td class="num">₹7,626</td><td><a href="/blog/health-insurance-agent-facebook-ads-ludhiana.html">Case study</a></td></tr>
<tr><td>Life insurance office, Ludhiana (sales campaign)</td><td class="num">62</td><td class="num">₹44.83</td><td class="num">₹2,780</td><td><a href="/blog/insurance-office-recruitment-ads-ludhiana.html">Case study</a></td></tr>
<tr class="total"><td>Total</td><td class="num">483</td><td class="num">₹22.42 avg</td><td class="num">₹10,830</td><td></td></tr>
</tbody></table></div>
<p class="note">The health insurance total includes one agent recruitment campaign (27 chats). A chat is an enquiry, not a policy sold.</p>

<h2>One need per ad works better than "buy insurance"</h2>
<p>Nobody opens Instagram to buy a policy, but people do have a worry in mind. Build each ad around one of them:</p>
<ul>
<li>Health cover for parents</li>
<li>A family floater plan for a young family</li>
<li>Savings for a child's education</li>
<li>Pension planning</li>
<li>Term insurance for the main earner</li>
</ul>

<h2>Ads to recruit new agents</h2>
<p>If you are building a team, run recruitment as a separate campaign. The health insurance agent got 27 recruitment chats at ₹18.67 each, and the office in Ludhiana got 121 job enquiries at ₹4.56 each. Do not promise a fixed income in these ads.</p>

<h2>Turn a chat into a meeting</h2>
<ul>
<li>Reply while the person is still on their phone.</li>
<li>Ask two easy questions first: who the cover is for, and their age.</li>
<li>Offer a short call or a visit instead of sending a long PDF.</li>
<li>Follow up once after two or three days. Many people need to ask their family.</li>
</ul>

<h2>Before you advertise</h2>
<p>Insurers have their own rules for agent advertising, including the use of the company name and logo. Ask your branch what needs approval. We will build the ad around what you are allowed to say.</p>
""" + PRICING,
        "faq": [
            ("How much does an insurance lead cost on Facebook in India?",
             "For our three insurance clients in Punjab the average was ₹22.42 per WhatsApp enquiry, and client averages ranged from ₹9.21 to ₹44.83. Costs can be higher in large cities."),
            ("Can LIC agents run Facebook ads?",
             "Many do. Check your insurer's advertising rules first, especially for the logo, plan names and return figures."),
            ("Are WhatsApp ads or lead forms better for insurance agents?",
             "WhatsApp suits agents who can reply quickly. A lead form suits agents who prefer to collect numbers and call later."),
        ],
        "related": ["lic-agent-facebook-ads-malerkotla", "health-insurance-agent-facebook-ads-ludhiana", "insurance-office-recruitment-ads-ludhiana"],
    },
    {
        "slug": "click-to-whatsapp-ads",
        "crumb": "Click-to-WhatsApp ads",
        "service": "Click-to-WhatsApp ads setup and management",
        "area": {"@type": "Country", "name": "India"},
        "eyebrow": "WhatsApp enquiries",
        "title": "Click-to-WhatsApp Ads: Cost, Setup and Real Results in India",
        "h1": "Click-to-WhatsApp ads for small businesses in India",
        "description": "How click-to-WhatsApp ads work on Facebook and Instagram, what you need, and what they cost: ₹27.30 per chat on average in our campaigns. Setup is ₹1,000.",
        "lead": "A customer sees your ad on Facebook or Instagram, taps the button, and a WhatsApp chat with your business opens. You do not need a website.",
        "stats": [
            ("3,072", "WhatsApp chats", "From campaigns we have worked on"),
            ("₹27.30", "Average cost per chat", "₹83,856 spent on messaging ads"),
            ("₹1,000", "Ad setup", "One time, for one ad"),
        ],
        "body": """
<h2>What you need</h2>
<ul>
<li>A Facebook page for your business</li>
<li>A WhatsApp Business number, linked to that page</li>
<li>An Instagram account linked to the page, if you want to show ads there</li>
<li>An ad account with a payment method</li>
</ul>
<p>If any of these are missing or not linked, we sort them out during setup.</p>

<h2>WhatsApp ad or lead form?</h2>
<div class="table-scroll"><table>
<thead><tr><th></th><th>WhatsApp ad</th><th>Lead form</th></tr></thead>
<tbody>
<tr><td>What you get</td><td>A live chat</td><td>Name and phone number</td></tr>
<tr><td>Our average cost</td><td>₹27.30 per chat</td><td>₹40.79 per lead</td></tr>
<tr><td>Best when</td><td>You can reply quickly</td><td>You prefer to call people back</td></tr>
<tr><td>Weak point</td><td>Slow replies lose the customer</td><td>People may forget they filled it in</td></tr>
</tbody></table></div>
<p>One client tried both. <a href="/blog/patient-care-service-facebook-lead-ads-case-study.html">Their patient care service</a> paid ₹13.06 to ₹17.64 per chat and ₹26.73 per form lead.</p>

<h2>Five ways to get more from each chat</h2>
<ol>
<li><strong>Set a greeting message.</strong> The customer gets an answer even when you are busy.</li>
<li><strong>Put the price or a starting price in the ad.</strong> Fewer people will message only to ask "price?".</li>
<li><strong>Name your area.</strong> You avoid chats from places you cannot serve.</li>
<li><strong>Save quick replies</strong> for price, address and timing.</li>
<li><strong>Label your chats</strong> as new, interested and sold. After a week you will know what one customer really costs.</li>
</ol>

<h2>Common reasons these ads fail</h2>
<ul>
<li><strong>Nobody replies.</strong> This wastes more budget than a poor poster.</li>
<li><strong>The ad says too many things.</strong> Show one product or one offer.</li>
<li><strong>The account hits its spending limit.</strong> All ads stop until the limit is raised in the billing settings.</li>
<li><strong>The ad is changed every day.</strong> Give it a few days before you judge the cost.</li>
</ul>
""" + PRICING,
        "faq": [
            ("How much do click-to-WhatsApp ads cost in India?",
             "The average in our campaigns was ₹27.30 per WhatsApp conversation. Individual clients ranged from under ₹10 to above ₹80."),
            ("Do I need a website for WhatsApp ads?",
             "No. The ad opens a WhatsApp chat directly. You need a Facebook page and a WhatsApp Business number."),
            ("Do I need the paid WhatsApp API?",
             "No. The free WhatsApp Business app is enough for most small businesses. The API helps when several people need to answer the same number."),
        ],
        "related": ["pvc-interior-instagram-reels-ads-case-study", "small-budget-facebook-ads-whatsapp-enquiries", "nutrition-center-facebook-ads-case-study"],
    },
]

LUDHIANA = {"@type": "City", "name": "Ludhiana"}

QUOTE = """
<h2>Get a quotation</h2>
<p>We work with businesses in <strong>Ludhiana, across Punjab and all over India</strong>. Message us on WhatsApp with what you need, your area and your budget. We will send you the details and a price before any work starts.</p>
"""

PAGES += [
    {
        "slug": "google-ads-agency-ludhiana",
        "crumb": "Google Ads agency in Ludhiana",
        "service": "Google Ads setup and management",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I want to run Google Ads for my business.",
        "cta": ("Want your business to show on Google?", "Send us your business type, your area and a monthly budget. We will tell you if Google Ads suits you."),
        "eyebrow": "Google Ads · Ludhiana",
        "title": "Google Ads Agency in Ludhiana | Search, Call & Maps Ads",
        "h1": "Google Ads agency in Ludhiana",
        "description": "Google Ads setup and management in Ludhiana. Show up when people search for your service and get calls, WhatsApp messages and website enquiries.",
        "lead": "Reach people at the moment they search for what you sell, such as \"AC repair near me\" or \"dentist in Ludhiana\", and turn that search into a call.",
        "stats": [
            ("Search", "People already looking", "They type what they need"),
            ("Calls", "Straight from the ad", "Useful for urgent services"),
            ("Your limit", "You set the daily budget", "Change or pause it any time"),
        ],
        "body": """
<h2>Google Ads or Facebook ads: which one do you need?</h2>
<div class="table-scroll"><table>
<thead><tr><th></th><th>Google Search ads</th><th>Facebook and Instagram ads</th></tr></thead>
<tbody>
<tr><td>Who sees it</td><td>People searching for your service now</td><td>People who match your customer, even if they are not searching</td></tr>
<tr><td>Best for</td><td>Repairs, doctors, lawyers, movers, B2B suppliers</td><td>Boutiques, food, gyms, offers, new products</td></tr>
<tr><td>What you need</td><td>A clear service and a page or phone number</td><td>A good poster or reel</td></tr>
<tr><td>You usually pay for</td><td>Clicks</td><td>Impressions, chats or leads</td></tr>
</tbody></table></div>
<p>If people already search for your service, start with Google. If they need to see your product first, start with <a href="/facebook-ads-agency-ludhiana.html">Facebook and Instagram ads</a>.</p>

<h2>What we set up</h2>
<ul>
<li><strong>Keywords:</strong> the searches that show someone wants to buy, in English, Hindi and Punjabi where people use them.</li>
<li><strong>Negative keywords:</strong> words such as "free", "job" or "course" that bring the wrong clicks.</li>
<li><strong>Ads and call button:</strong> clear text with your area, service and phone number.</li>
<li><strong>Location:</strong> Ludhiana, selected areas around you, Punjab or all of India.</li>
<li><strong>Conversion tracking:</strong> so you know which keyword brought a call or a form, not only a click.</li>
</ul>

<h2>Where small budgets get wasted</h2>
<ul>
<li>Using broad keywords. A furniture maker does not want clicks from people searching for "furniture design photos".</li>
<li>Sending every click to the homepage instead of a page about that one service.</li>
<li>Running ads at hours when nobody picks up the phone.</li>
<li>Including people who are only "interested in" Ludhiana when you can serve only people who are in the city.</li>
</ul>
""" + QUOTE + """
<p>The ad budget is separate from our fee and is paid to Google.</p>
""",
        "faq": [
            ("How much budget do I need for Google Ads in Ludhiana?",
             "It depends on what a click costs for your keywords. We check the estimates in Google's Keyword Planner for your service first and then suggest a daily budget."),
            ("Do I need a website for Google Ads?",
             "For most Search campaigns, yes. A simple one-page website with your service, area, phone number and WhatsApp button is enough. We can build it."),
            ("Can you guarantee the first position on Google?",
             "No. Position depends on the auction, your bid and the quality of the ad and page. Nobody can promise a fixed position."),
        ],
    },
    {
        "slug": "youtube-ads-agency-ludhiana",
        "crumb": "YouTube ads agency in Ludhiana",
        "service": "YouTube ads setup and management",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I want to run YouTube ads.",
        "cta": ("Want to promote your business on YouTube?", "Send us your video, or tell us what you sell. We will suggest the right format and budget."),
        "eyebrow": "YouTube ads · Ludhiana",
        "title": "YouTube Ads Agency in Ludhiana | Video & Shorts Promotion",
        "h1": "YouTube ads agency in Ludhiana",
        "description": "Promote your business or channel on YouTube with skippable, in-feed and Shorts ads. Video editing, targeting and campaign setup from Ludhiana.",
        "lead": "Show your video to people in your city, in the language they watch, before the videos they already like. We can edit the video too.",
        "stats": [
            ("30 sec", "Before a skippable view counts", "Or the full video, if it is shorter"),
            ("5 sec", "To win attention", "Then the viewer can skip"),
            ("1 team", "Editing and ads together", "Shoot on your phone, send it to us"),
        ],
        "body": """
<h2>YouTube ad formats in simple words</h2>
<div class="table-scroll"><table>
<thead><tr><th>Format</th><th>Where it shows</th><th>When you pay (view-based bidding)</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Skippable in-stream</td><td>Before or during a video</td><td>After 30 seconds, the full video if shorter, or a click</td><td>Explaining a service or offer</td></tr>
<tr><td>In-feed</td><td>In search results and next to videos</td><td>When someone clicks to watch. In some campaigns, after 10 seconds of autoplay</td><td>Growing a channel, demos</td></tr>
<tr><td>Shorts</td><td>Between Shorts</td><td>After 10 seconds, the full video if shorter, or a tap or like</td><td>Quick vertical videos</td></tr>
<tr><td>Bumper (6 seconds)</td><td>Before a video, cannot be skipped</td><td>Per impression</td><td>Making your name familiar</td></tr>
</tbody></table></div>
<p class="note">Source: <a href="https://support.google.com/google-ads/answer/2375464" rel="noopener">Google Ads Help</a>, checked in December 2026. With other bidding types you pay per impression.</p>

<h2>What to say in the first five seconds</h2>
<p>Name the customer and the problem before your logo. "Looking for a PVC ceiling in Ludhiana?" keeps the right person watching. "Welcome to our company" gives everyone a reason to skip.</p>
<p>After that, show the work, say the price or offer, and end with one action: call, WhatsApp or visit.</p>

<h2>What we do</h2>
<ul>
<li>Edit your phone footage with cuts, music and subtitles</li>
<li>Make a vertical version for Shorts</li>
<li>Choose the area, language, age group and topics</li>
<li>Set up the campaign and link it to your YouTube channel</li>
<li>Report views, clicks and what each one cost</li>
</ul>

<h2>Ads for views and subscribers</h2>
<p>YouTube ads can bring real viewers to a channel. We do not sell bot views or fake subscribers, because YouTube removes them and they never buy anything.</p>
""" + QUOTE + """
<p>The ad budget is separate from our fee and is paid to Google.</p>
""",
        "faq": [
            ("Can a small local business use YouTube ads?",
             "Yes. You can limit the ad to your city and set a small daily budget. It works best when you have a short, clear video."),
            ("Do I need a professional video?",
             "No. A clear phone video with good light and sound is enough. We can edit it and add subtitles."),
            ("Do YouTube ads increase subscribers?",
             "They can, but the number is not guaranteed. People subscribe when they like the videos on the channel."),
        ],
    },
    {
        "slug": "website-development-ludhiana",
        "crumb": "Website development in Ludhiana",
        "service": "Website design and development",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I need a website.",
        "cta": ("Need a website for your business?", "Tell us what you do and send one website you like. We will share a price before we start."),
        "eyebrow": "Websites · Ludhiana",
        "title": "Website Development in Ludhiana | Business & Online Store",
        "h1": "Website development in Ludhiana for small businesses",
        "description": "Business websites, landing pages and online stores made in Ludhiana. Mobile friendly, with WhatsApp and call buttons. Open our live demos first.",
        "lead": "A website that loads quickly on a phone, shows your work and makes it easy to call or WhatsApp you. Look at our live demos before you decide.",
        "stats": [
            ("Live demos", "See the work first", "School, hotel, factory, store and more"),
            ("Phone first", "Made for small screens", "With call and WhatsApp buttons"),
            ("Price first", "Quote before work starts", "Based on the pages you need"),
        ],
        "body": """
<h2>See websites we have built</h2>
<div class="table-scroll"><table>
<thead><tr><th>Type</th><th>Live demo</th></tr></thead>
<tbody>
<tr><td>School website</td><td><a href="https://schoolsite-99advtnew.vercel.app/" target="_blank" rel="noopener">Open the demo</a></td></tr>
<tr><td>Hotel and restaurant</td><td><a href="https://hotel-annapurna-restaurant-site.vercel.app/" target="_blank" rel="noopener">Open the demo</a></td></tr>
<tr><td>Manufacturing company</td><td><a href="https://manufacturing-website-demo-eta.vercel.app/" target="_blank" rel="noopener">Open the demo</a></td></tr>
<tr><td>Online store for tools</td><td><a href="https://ecommerce-manufacturing-tools.vercel.app/" target="_blank" rel="noopener">Open the demo</a></td></tr>
<tr><td>MLM website with member and admin panel</td><td><a href="https://mlm.lasmediaagency.online" target="_blank" rel="noopener">Open the demo</a></td></tr>
</tbody></table></div>
<p>More are in the <a href="/#website-portfolio">demo section on our homepage</a>. Any of these designs can be changed for your business.</p>

<h2>Which type of website do you need?</h2>
<ul>
<li><strong>One-page website:</strong> for a shop, clinic or service that needs a phone number, photos, timing and location in one place.</li>
<li><strong>Business website:</strong> for a company with several services or products. Each service gets its own page, which also helps people find it on Google.</li>
<li><strong>Landing page:</strong> one page for one offer, used with ads.</li>
<li><strong>Online store:</strong> product pages, cart, payments and orders.</li>
</ul>

<h2>What a website does for a local business</h2>
<ul>
<li><strong>Answers questions at any hour.</strong> Price range, timing, location and photos are there when your shop is closed.</li>
<li><strong>Brings people from Google.</strong> A page about one service in one city can show up when someone searches for it.</li>
<li><strong>Builds trust.</strong> New customers often check a business online before they call.</li>
<li><strong>Makes ads work harder.</strong> A click lands on a page about your offer, with a WhatsApp button.</li>
</ul>

<h2>Website prices in the Indian market</h2>
<div class="table-scroll"><table>
<thead><tr><th>Type</th><th>Typical market price</th></tr></thead>
<tbody>
<tr><td>Basic website, 1 to 5 pages</td><td>₹5,000 to ₹50,000</td></tr>
<tr><td>Small business website, 5 to 15 pages</td><td>₹10,000 to ₹80,000</td></tr>
<tr><td>Online store by a freelancer</td><td>₹25,000 to ₹1,00,000</td></tr>
<tr><td>Online store by an agency</td><td>₹1,50,000 to ₹4,00,000 or more</td></tr>
<tr><td>Domain renewal, per year</td><td>₹500 to ₹1,500</td></tr>
<tr><td>Shared hosting, per year</td><td>₹2,000 to ₹5,000</td></tr>
</tbody></table></div>
<p class="note">Market prices: <a href="https://www.hostinger.com/in/tutorials/website-cost" rel="noopener nofollow">Hostinger India</a>, checked in December 2026. These are not our prices; ask us for a quotation for your project.</p>

<h2>What decides the price</h2>
<ul>
<li>Number of pages and products</li>
<li>Whether you have photos and text ready</li>
<li>Extras such as online payment, booking, login or an admin panel</li>
<li>Domain and hosting, which are renewed and paid separately</li>
</ul>

<h2>Keep these in your own name</h2>
<p>Whoever builds your website, register the <strong>domain, hosting and Google accounts</strong> in your name and with your email. If you change developers later, you keep the website and its Google ranking.</p>
""" + QUOTE,
        "faq": [
            ("How much does a website cost in Ludhiana?",
             "Market prices in India run from about ₹5,000 to ₹50,000 for a basic website, and more for an online store. Send us your requirement on WhatsApp and we will share a price before we start."),
            ("Will my website come on the first page of Google?",
             "A new website is not ranked first automatically. We build it with proper titles, fast pages and a sitemap. Ranking also needs useful content, reviews, links and time."),
            ("Can I see your work before I pay?",
             "Yes. The demos on this page are live, so you can open them on your phone."),
        ],
    },
    {
        "slug": "mobile-app-development-ludhiana",
        "crumb": "Mobile app development in Ludhiana",
        "service": "Mobile app development",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I need a mobile app.",
        "cta": ("Have an app idea?", "Tell us who will use the app and the three most important things it should do. We will share a price before we start."),
        "eyebrow": "Mobile apps · Ludhiana",
        "title": "Mobile App Development in Ludhiana | Android & iPhone Apps",
        "h1": "Mobile app development in Ludhiana",
        "description": "Android and iPhone apps for bookings, orders, members and staff, made in Ludhiana. Learn what an app needs, what affects the price and how to start.",
        "lead": "Bookings, orders, members or staff work, in one app on your customer's phone. First, check whether you need an app at all.",
        "stats": [
            ("Android", "Google Play", "US$25 one-time account fee to Google"),
            ("iPhone", "App Store", "Apple charges a yearly account fee"),
            ("Admin panel", "You control the app", "Update items, orders and users"),
        ],
        "body": """
<h2>Do you need an app or a website?</h2>
<div class="table-scroll"><table>
<thead><tr><th>Choose a website if</th><th>Choose an app if</th></tr></thead>
<tbody>
<tr><td>Customers buy once or rarely</td><td>Customers come back every week or month</td></tr>
<tr><td>You want people to find you on Google</td><td>You want to send notifications to existing customers</td></tr>
<tr><td>You need contact details, photos and prices online</td><td>You need login, bookings, wallet, tracking or offline use</td></tr>
<tr><td>Your budget is small</td><td>You can also budget for updates after launch</td></tr>
</tbody></table></div>
<p>If the left side sounds like you, start with a <a href="/website-development-ludhiana.html">website</a>. You can add an app later.</p>

<h2>Apps that suit local businesses</h2>
<ul>
<li><strong>Booking app:</strong> salons, clinics, coaching centres and turfs</li>
<li><strong>Ordering app:</strong> food, grocery and wholesale orders from regular dealers</li>
<li><strong>Member app:</strong> gyms, academies and network marketing teams</li>
<li><strong>Staff app:</strong> attendance, field visits, leads and stock</li>
</ul>

<h2>How the work goes</h2>
<ol>
<li><strong>List the features.</strong> We separate what you need on day one from what can wait.</li>
<li><strong>Agree on the screens and price.</strong> You see the screens before coding starts.</li>
<li><strong>Build and test.</strong> You try the app on your own phone.</li>
<li><strong>Publish.</strong> The app goes to the store under your developer account.</li>
</ol>

<h2>App prices in the Indian market</h2>
<p>Published prices vary a lot. One small Indian studio lists <strong>₹1.5 lakh to ₹3.5 lakh</strong> for a basic first version. A GoodFirms guide puts a basic app at <strong>₹9.5 lakh to ₹21.4 lakh</strong>. The gap comes from the number of screens, the team size and whether you need Android, iPhone or both.</p>
<p>To keep the first version affordable, launch with one main job, such as booking, and add the rest after real customers use it.</p>
<p class="note">Sources: <a href="https://dev.to/buildbyravirai/mobile-app-development-cost-in-india-2026-real-inr-pricing-by-app-type-stack-and-complexity-1b53" rel="noopener nofollow">studio price list</a> and <a href="https://www.goodfirms.co/blog/app-development-cost-india" rel="noopener nofollow">GoodFirms</a>, checked in December 2026. These are not our prices.</p>

<h2>Plan for the store rules</h2>
<p>Google asks new <em>personal</em> developer accounts to run a closed test with at least 12 testers for 14 days in a row before the app can go public. Add this time to your launch plan. Your app also needs a privacy policy page.</p>
<p class="note">Source: <a href="https://support.google.com/googleplay/android-developer/answer/14151465" rel="noopener">Google Play Console Help</a>, checked in December 2026.</p>
""" + QUOTE,
        "faq": [
            ("How much does it cost to make an app in Ludhiana?",
             "The price depends on the screens, login, payments, admin panel and whether you need Android, iPhone or both. Send us the feature list and we will share a price before we start."),
            ("How long does it take to put an app on Google Play?",
             "After the app is ready, Google reviews it. New personal developer accounts must first complete a closed test with at least 12 testers for 14 days."),
            ("Who owns the app?",
             "We suggest publishing it from a developer account in your own name, so the app and its reviews stay with you."),
        ],
    },
    {
        "slug": "google-maps-listing-ludhiana",
        "crumb": "Google Maps listing in Ludhiana",
        "service": "Google Business Profile setup and optimisation",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I need help with my Google Maps listing.",
        "cta": ("Want your shop on Google Maps?", "Send us your business name and area. We will check your listing and tell you what is missing."),
        "eyebrow": "Google Maps · Ludhiana",
        "title": "Google Maps Listing in Ludhiana | Business Profile Setup",
        "h1": "Google Maps listing and Business Profile setup in Ludhiana",
        "description": "Get your shop or service on Google Maps in Ludhiana. We set up your Business Profile, category, photos and review link, and fix common mistakes.",
        "lead": "People nearby search on Google Maps before they visit or call. If your business is missing or half-filled, they go to the next one on the list.",
        "stats": [
            ("Free", "Google charges nothing", "You pay only for our work"),
            ("3 factors", "Decide local ranking", "Relevance, distance, prominence"),
            ("Yours", "The profile is in your name", "You add us as a manager"),
        ],
        "body": """
<h2>Why your business does not show on Maps</h2>
<ul>
<li>The profile is not verified, so customers may not see it.</li>
<li>The main category is wrong or too general.</li>
<li>Timings, phone number or service area are missing.</li>
<li>There are few photos and no recent reviews.</li>
<li>There are two profiles for the same business.</li>
</ul>

<h2>How Google decides who comes first</h2>
<div class="table-scroll"><table>
<thead><tr><th>Factor</th><th>What it means</th><th>What you can do</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well the profile matches the search</td><td>Right category, full details, services filled in</td></tr>
<tr><td>Distance</td><td>How far you are from the person searching</td><td>Keep your address or service area correct</td></tr>
<tr><td>Prominence</td><td>How well known the business is</td><td>Real reviews, replies, links to your website</td></tr>
</tbody></table></div>
<p>Google says you <strong>cannot pay for a better local ranking</strong>. Be careful with anyone who sells a guaranteed first position on Maps.</p>
<p class="note">Source: <a href="https://support.google.com/business/answer/7091" rel="noopener">Google Business Profile Help</a>, checked in December 2026.</p>

<h2>What we do</h2>
<ul>
<li>Create your profile, or fix the one you have</li>
<li>Choose the correct category and write the description and services</li>
<li>Add photos, timings, phone, WhatsApp and website link</li>
<li>Guide you through Google's verification</li>
<li>Give you a review link and QR code for your counter</li>
</ul>

<h2>Mistakes that can get a profile suspended</h2>
<ul>
<li><strong>Extra words in the name.</strong> Use your real name, not "Sharma Dental Best Dentist in Ludhiana".</li>
<li><strong>Paid or gifted reviews.</strong> Google does not allow discounts or gifts in return for a review. Simply ask happy customers.</li>
<li><strong>A false address.</strong> If you visit customers, hide the address and set a service area.</li>
</ul>
""" + QUOTE,
        "faq": [
            ("Is a Google Maps listing free?",
             "Yes. Google does not charge for a Business Profile. You pay us only if you want us to set it up or improve it."),
            ("How do I rank higher on Google Maps in Ludhiana?",
             "Verify the profile, choose the right category, fill in every detail, add photos and collect genuine reviews. Distance from the searcher also matters, so nobody can promise the first position."),
            ("Can I be on Google Maps without a shop?",
             "Yes, if you meet customers in person at their location. You set a service area and hide your address."),
        ],
    },
    {
        "slug": "social-media-management-ludhiana",
        "crumb": "Social media management in Ludhiana",
        "service": "Social media management",
        "area": LUDHIANA,
        "ask": "Hi LAS Media Ads Agency, I need help with my social media pages.",
        "cta": ("Want help with your social media?", "Send us your Instagram or Facebook page link. We will tell you what to fix first."),
        "eyebrow": "Social media · Ludhiana",
        "title": "Social Media Management in Ludhiana | Instagram & Facebook",
        "h1": "Social media management in Ludhiana",
        "description": "Instagram and Facebook page management in Ludhiana: posters, reels, page setup and paid promotion. See what one page achieved for ₹0.04 per interaction.",
        "lead": "Posters, reels, page setup and promotion for businesses that do not have time to post. Your page should answer a customer's question before they ask it.",
        "stats": [
            ("28,697", "Post interactions", "₹1,170 spent on one client's page"),
            ("22,488", "Reel ThruPlays", "₹1,170 spent on the same page"),
            ("830", "WhatsApp chats", "From reel ads for a PVC interiors business"),
        ],
        "body": """
<h2>Posting, promotion or both?</h2>
<p><strong>Posting</strong> keeps your page alive, so people who check it trust you. <strong>Promotion</strong> brings new people to it. A page with no recent posts wastes ad money, and a good page with no promotion grows slowly.</p>
<p>We promoted one Gurbani content page and got <strong>28,697 post interactions at ₹0.04 each</strong>. You can read <a href="/blog/gurbani-page-instagram-reach-views-ads.html">the full numbers</a>. Interactions are not sales, so for a shop we would aim at WhatsApp chats instead.</p>

<h2>What we can handle</h2>
<ul>
<li>Page setup: name, bio, contact button, address and highlights</li>
<li>Posters for offers, festivals and new products</li>
<li>Reel editing from the videos you shoot on your phone</li>
<li>Paid promotion for views, followers or enquiries</li>
</ul>

<h2>A simple weekly plan for a local business</h2>
<div class="table-scroll"><table>
<thead><tr><th>Post</th><th>Example for a boutique</th><th>Why it helps</th></tr></thead>
<tbody>
<tr><td>Your work</td><td>A finished suit on a hanger, with the price</td><td>Shows quality and price range</td></tr>
<tr><td>Behind the scenes</td><td>Cutting and stitching reel</td><td>Builds trust</td></tr>
<tr><td>Customer question</td><td>"How many days does stitching take?"</td><td>Saves time on chat</td></tr>
<tr><td>Offer or new stock</td><td>New festive colours this week</td><td>Gives a reason to visit now</td></tr>
</tbody></table></div>

<h2>Monthly prices in the Indian market</h2>
<div class="table-scroll"><table>
<thead><tr><th>Who</th><th>Per month</th><th>Usually includes</th></tr></thead>
<tbody>
<tr><td>Freelancer</td><td>₹15,000 to ₹50,000</td><td>8 to 12 posts, 1 or 2 platforms</td></tr>
<tr><td>Small agency</td><td>₹30,000 to ₹1,50,000</td><td>12 to 20 posts, basic video, reports</td></tr>
</tbody></table></div>
<p class="note">Market prices: <a href="https://upgrowth.in/social-media-management-pricing/" rel="noopener nofollow">upGrowth</a>, checked in December 2026. These are not our prices; ask us for a quotation for your page.</p>

<h2>Fix your page before you post more</h2>
<ul>
<li>Does the bio say what you sell and where?</li>
<li>Does the contact button open WhatsApp?</li>
<li>Can someone see prices, or at least a starting price?</li>
<li>Are the last three posts from this month?</li>
</ul>
""" + QUOTE,
        "faq": [
            ("How much does social media management cost in Ludhiana?",
             "It depends on how many posters and reels you need each month and whether you want paid promotion. Share your page link and we will send a price before we start."),
            ("Can you increase my Instagram followers?",
             "We promote your page to real people through ads. The number of followers is not guaranteed, and we do not sell fake followers."),
            ("Will I still have control of my page?",
             "Yes. The page stays in your name. You give us access to work on it and can remove it at any time."),
        ],
        "related": ["gurbani-page-instagram-reach-views-ads", "pvc-interior-instagram-reels-ads-case-study", "small-budget-facebook-ads-whatsapp-enquiries"],
    },
]
