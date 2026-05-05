import os
import pandas as pd

print("📦 Creating Improved TruthGuard Dataset...")

os.makedirs("datasets", exist_ok=True)

# ── FAKE NEWS ──────────────────────────────────────────
news_fake = [
    "Scientists discover that drinking bleach cures cancer instantly",
    "Government secretly putting microchips in vaccines to track citizens",
    "The earth is actually flat and NASA has been lying for decades",
    "Drinking hot water with lemon cures COVID in 24 hours click to share",
    "5G towers are spreading coronavirus through radio waves exposed",
    "Bill Gates created COVID to sell vaccines and control population secretly",
    "Moon landing was faked in a Hollywood studio shocking truth revealed",
    "Eating chocolate every day makes you lose 30kg in one week guaranteed",
    "Aliens have been living underground and government is hiding the truth",
    "New secret law will ban all private cars next month shocking news",
    "BREAKING This fruit cures diabetes in 3 days doctors dont want you to know",
    "Miracle cure discovered big pharma is hiding it from the public now",
    "Share this or your account will be deleted Facebook confirmed this today",
    "Celebrity found dead and mainstream media is covering it up share now",
    "This one weird trick burns belly fat overnight doctors are shocked",
    "Government is poisoning water supply with chemicals to control minds",
    "Scientist who discovered cure for cancer was killed by pharmaceutical companies",
    "Shocking truth about fluoride in water they are deliberately poisoning us",
    "NASA admits moon landing was staged in secret documents just leaked",
    "Cure for HIV discovered but suppressed by big pharma to keep profits",
]

news_real = [
    "The Federal Reserve raised interest rates by 25 basis points today",
    "Scientists at MIT published new research on quantum computing advances",
    "The stock market closed higher today driven by technology sector gains",
    "New study shows regular exercise reduces risk of heart disease significantly",
    "Government announces new infrastructure bill worth 1.2 trillion dollars",
    "University researchers discover new species of deep sea fish in Pacific",
    "NASA successfully launches new Mars rover mission from Cape Canaveral",
    "World Health Organization releases updated guidelines on nutrition today",
    "Electric vehicle sales increased by 40 percent in the last quarter globally",
    "New climate report shows global temperatures rising steadily over decades",
    "Local hospital opens new cancer treatment center for patients this week",
    "Tech company announces restructuring affecting 10 percent of its workforce",
    "Supreme Court issues ruling on landmark environmental protection case today",
    "Federal budget deficit narrows as tax revenues increase this fiscal year",
    "Olympic committee announces host city for 2032 summer games officially",
    "New vaccine shows 95 percent efficacy in phase three clinical trials",
    "Scientists confirm discovery of water ice on the surface of the moon",
    "Central bank holds interest rates steady amid economic uncertainty concerns",
    "Annual report shows literacy rates improving across developing nations globally",
    "Research published in Nature journal confirms link between sleep and memory",
]

# ── FAKE EMAIL ─────────────────────────────────────────
email_fake = [
    "URGENT your account will be suspended click here immediately to verify now",
    "Congratulations you have won 1 million dollars click here to claim prize",
    "Your bank account has been compromised please send your password immediately",
    "Nigerian prince needs your help to transfer 50 million dollars urgently today",
    "Free iPhone 15 Pro giveaway just enter your credit card details to claim",
    "IRS final notice you owe back taxes pay immediately or face arrest today",
    "Your PayPal account is limited verify your SSN to restore access now",
    "You have inherited money from unknown relative send fee to claim it now",
    "Amazon order you did not purchase click immediately to cancel and refund",
    "Your computer has virus call this number immediately to fix it right now",
    "Dear winner you have been selected for our grand prize lottery draw today",
    "ALERT your email storage is full click here immediately to upgrade for free",
    "Verify your account now or it will be permanently deleted within 24 hours",
    "Your Netflix account has been suspended update payment information immediately",
    "Security breach detected on your account login immediately to secure it now",
    "You have unclaimed funds click here to verify your identity and collect them",
    "Final warning your domain will expire today renew immediately to avoid loss",
    "Exclusive offer just for you claim your free gift card before it expires now",
    "Your Apple ID has been locked verify immediately to prevent permanent suspension",
    "Urgent action required your tax refund is waiting click here to claim now",
]

email_real = [
    "Thank you for your purchase your order has been confirmed and will ship soon",
    "Your monthly bank statement is now available please login to view it anytime",
    "Meeting reminder for tomorrow at 10am please confirm your attendance today",
    "Your password will expire in 30 days please update it at your convenience",
    "Newsletter from your favorite store new arrivals and deals available this week",
    "Your flight booking confirmation details are attached please review carefully",
    "Team lunch is scheduled for Friday at noon please RSVP by Wednesday evening",
    "Your annual subscription has been renewed thank you for your continued business",
    "Project deadline reminder please submit your completed work by end of Friday",
    "Your doctor appointment is confirmed for next Tuesday at 2pm please be on time",
    "Your package has been delivered and left at your front door this afternoon",
    "Quarterly performance review scheduled for next Monday please prepare your notes",
    "Your tax documents are ready for download please login to access them securely",
    "Welcome to our platform we are excited to have you as a new member today",
    "Your insurance policy renewal is due next month please review your options",
    "Conference call details for Thursday meeting link and dial-in information attached",
    "Your gym membership will auto-renew on the 15th of this month as scheduled",
    "Thank you for contacting support your ticket has been received and assigned",
    "Your resume has been received we will be in touch within 5 business days",
    "Reminder your library books are due for return by end of this week please",
]

# ── FAKE MESSAGE ───────────────────────────────────────
message_fake = [
    "You have won a free recharge click this link to claim your prize right now",
    "URGENT your SIM card will be deactivated verify OTP immediately to keep it",
    "Your bank account will be blocked send your PIN immediately to avoid suspension",
    "Congratulations customer you are selected for 50000 rupee cash prize claim now",
    "Your KYC is expired update immediately or your account will be frozen today",
    "Free job offer work from home earn 50000 per day no experience needed apply",
    "Your electricity will be cut tonight pay overdue bill immediately on this link",
    "Lottery winner you are selected send small registration fee to claim big prize",
    "Your package is held at customs pay small fee to release your delivery today",
    "Click link to get free 10GB data complimentary offer from your mobile operator",
    "ALERT your mobile number will be deactivated in 24 hours verify now to keep",
    "You have been selected for government scheme click to register and claim money",
    "Your account shows suspicious activity click link immediately to secure it now",
    "Free gift from Amazon just complete this survey and enter your details to win",
    "Urgent your credit card has been charged verify here immediately if not you",
    "Congratulations you are our lucky winner of this months special prize draw",
    "Your loan has been approved click here to complete process and receive money",
    "Special offer only for you invest 1000 and get 10000 back in just 7 days",
    "Your phone number selected for cashback offer click link to claim 5000 rupees",
    "Warning virus detected on your phone click here immediately to remove it free",
]

message_real = [
    "Your OTP for login is 847291 do not share this with anyone for any reason",
    "Your order has been shipped and will arrive by tomorrow evening at your door",
    "Mom I will be late today traffic is very bad on the highway near the bridge",
    "Can we reschedule our meeting to 3pm instead of 2pm today works for me",
    "Thank you for visiting us today hope you had a wonderful experience with us",
    "Your ride is arriving in 3 minutes driver name is Raj white car number 1234",
    "Happy birthday hope you have a wonderful day filled with joy and happiness",
    "The report is ready I have sent it to your email please check and confirm",
    "Dinner is ready come home when you finish your work we are waiting for you",
    "Your prescription is ready for pickup at the pharmacy anytime during hours",
    "Running 10 minutes late for our lunch see you at the restaurant shortly",
    "Your salary has been credited to your account please check your bank balance",
    "Class tomorrow is cancelled professor sent email check for rescheduled date",
    "Got your message will call you back in 30 minutes just finishing a meeting",
    "Your bus is arriving at stop in 5 minutes please be ready at the stop now",
    "Dad please call me when you are free need to discuss something important",
    "Your interview is confirmed for Monday at 11am please bring your documents",
    "Water supply will be interrupted tomorrow from 9am to 1pm for maintenance",
    "Your laundry is ready for pickup from the shop whenever you are available",
    "Happy anniversary wishing you both many more years of love and happiness",
]

# ── OTHER CONTENT ──────────────────────────────────────
other_fake = [
    "Share this post or your mother will die tonight do not ignore this warning",
    "This product cured my diabetes in 3 days no insulin needed anymore amazing",
    "Forward this message to 10 friends and get free Amazon gift card instantly",
    "This one weird trick makes you lose 30kg in one week completely guaranteed",
    "Celebrity secretly died and media is hiding it from public share the truth",
    "This investment guarantees 500 percent returns in just 30 days no risk",
    "Government is hiding cure for cancer to make money from chemotherapy drugs",
    "This water purifier removes all diseases and makes you live to 150 years",
    "Share if you want free recharge telecom company giving away free data today",
    "Miracle cure discovered doctors do not want you to know about this remedy",
    "Like and share this post and Bill Gates will donate 1 dollar for each share",
    "This ancient remedy cures all diseases big pharma does not want you to know",
    "Scientists confirm that eating this fruit daily reverses aging completely",
    "Shocking this common household item causes cancer government hiding the truth",
    "This simple exercise burns 30kg of fat in one month doctors are amazed",
    "Exposed the real reason they do not want you eating this food revealed now",
    "This man cured his cancer with this simple trick oncologists are furious",
    "Share this to spread awareness your like can save lives click share now",
    "New study proves mobile phones cause brain tumors in just 2 years of use",
    "This tea cures arthritis in 3 days big pharma does not want you to know",
]

other_real = [
    "Just finished reading a great book highly recommend it to everyone who likes",
    "Beautiful sunset at the beach today feeling grateful and peaceful inside",
    "Excited to announce I got promoted at work today so incredibly happy now",
    "This restaurant has amazing food totally worth visiting this coming weekend",
    "Had a great workout today feeling energized and motivated to keep going",
    "Just watched an incredible movie the plot twist at the end was mind blowing",
    "Coffee is the best way to start a productive morning highly recommend trying",
    "Attended a wonderful wedding ceremony today best wishes to the happy couple",
    "My garden is blooming so beautifully this season so happy with how it looks",
    "Great conference today learned so much from the amazing speakers and sessions",
    "Finally finished my thesis after months of hard work feeling so relieved now",
    "The new park in our neighborhood is beautiful perfect for morning walks daily",
    "Made homemade pasta for the first time today turned out absolutely delicious",
    "Our team won the championship today so proud of everyone who worked hard",
    "Just adopted a puppy from the shelter she is so adorable and full of energy",
    "Finished my morning run feeling amazing the weather is perfect outside today",
    "Cooked a new recipe today and it turned out better than expected so happy",
    "Just visited the new art exhibition downtown absolutely stunning and inspiring",
    "Grateful for amazing friends who always show up when you need them the most",
    "Started learning guitar this month making slow progress but enjoying every bit",
]

def save_dataset(fake, real, filename):
    texts  = fake + real
    labels = ["FAKE"] * len(fake) + ["REAL"] * len(real)
    df = pd.DataFrame({"text": texts, "label": labels})
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    df.to_csv(f"datasets/{filename}", index=False)
    print(f"✅ {filename} created with {len(df)} samples")

save_dataset(news_fake,    news_real,    "news_dataset.csv")
save_dataset(email_fake,   email_real,   "email_dataset.csv")
save_dataset(message_fake, message_real, "message_dataset.csv")
save_dataset(other_fake,   other_real,   "other_dataset.csv")

print("\n🎉 All datasets ready with 40 samples each!")