# Search landing pages, built by tools/blog/build_pages.py.
# Client numbers come from tools/blog/posts.py (Meta Ads Manager) and from
# assets/campaign-results.json. Do not add a number that is not in one of them.
# Prices must match packages.html.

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
