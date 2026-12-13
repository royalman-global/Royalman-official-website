// Every service and price. Prices match royalmancloud.com; change them here when they change there.
const CLOUD = "https://royalmancloud.com";

export const serviceGroups = [
  { title: "Websites and apps", intro: "Built by us, for you.", items: [
    { name: "One-page business website", about: "Services, prices, photos, map and WhatsApp button.", price: "₦35,000" },
    { name: "Website, email, Maps and WhatsApp", about: "The full package for a small business.", price: "₦55,000" },
    { name: "School website", about: "Online admission, admin dashboard, news and gallery.", price: "₦150,000" },
    { name: "Online stores, web apps and mobile apps", about: "Designed around how your business works.", price: "Ask for a quote" },
    { name: "Free website builder", about: "Make your own one-page website yourself.", price: "Free", url: `${CLOUD}/website-builder` },
    { name: "Yearly care plan", about: "We look after your domain, email and website.", price: "₦20,000 a year" },
  ] },
  { title: "SEO and Google", intro: "Get found by people searching for what you sell.", items: [
    { name: "SEO setup", about: "Full check and fixes, so Google and ChatGPT can find you.", price: "₦20,000" },
    { name: "Monthly SEO", about: "Daily checks, two articles and a monthly report.", price: "₦10,000 a month" },
    { name: "Google Maps listing", about: "Show up when people search near you.", price: "₦8,000" },
    { name: "Review collector", about: "More Google reviews after each sale.", price: "₦7,500 a month" },
  ] },
  { title: "Register and launch your business", intro: "From a business name to a place customers can find.", items: [
    { name: "CAC Business Name registration", about: "Name search, registration and certificate.", price: "₦35,000" },
    { name: "CAC Limited Company (Ltd) registration", about: "Incorporation with up to two directors.", price: "₦120,000" },
    { name: "Business-in-a-box", about: "CAC, domain, website, email and a US number in one checkout.", price: "See price", url: `${CLOUD}/business-in-a-box` },
    { name: "Business email setup", about: "Up to 5 mailboxes on your own domain.", price: "₦10,000" },
    { name: "Logo and brand pack", about: "Logo, business card, flyer and social pictures.", price: "₦20,000" },
    { name: "WhatsApp Business setup", about: "Profile, catalogue, quick replies and QR code.", price: "₦10,000" },
  ] },
  { title: "Get paid and reach customers", intro: "Payments, phone numbers and more.", items: [
    { name: "Payment links", about: "Share a link and get paid. No website needed.", price: "3% a payment, min ₦50", url: `${CLOUD}/payment-links` },
    { name: "US and Canada phone numbers", about: "Receive texts and voicemail, pay in naira.", price: "From ₦5,000 a month", url: `${CLOUD}/numbers` },
    { name: "Website marketplace", about: "Buy or sell a website with your money held safely.", price: "5% seller fee", url: `${CLOUD}/marketplace` },
  ] },
  { title: "Domains, hosting and developer tools", intro: "The services that keep you online.", items: [
    { name: "Domain names", about: ".com, .com.ng, .ng, .net and .org.", price: "See prices", url: `${CLOUD}/domains/pricing` },
    { name: "Web hosting", about: "Free SSL, backups, WordPress and GitHub deploys.", price: "From ₦2,500 a month", url: `${CLOUD}/hosting` },
    { name: "Cloud servers and SSL certificates", about: "VPS, plus OV and EV certificates.", price: "See prices", url: `${CLOUD}/vps` },
    { name: "Developer APIs, monitoring and cron jobs", about: "Domain API, uptime alerts and scheduled tasks.", price: "Free plans", url: `${CLOUD}/developers` },
    { name: "School result portal", about: "Parents check results online with a PIN card.", price: "See price", url: `${CLOUD}/result-portal` },
  ] },
  { title: "Fix what is broken", intro: "Repairs for websites, email and APIs.", items: [
    { name: "Website Doctor", about: "Watches your website day and night and explains problems.", price: "Free with hosting", url: `${CLOUD}/website-doctor` },
    { name: "Email Doctor", about: "Mail that arrives, signed and protected.", price: "₦15,000" },
    { name: "Speed Booster", about: "A website that opens quickly on phones.", price: "₦20,000" },
    { name: "API Doctor", about: "Errors, slow answers and security settings fixed.", price: "₦20,000" },
    { name: "WebGuard", about: "Holes closed and hacked pages cleaned.", price: "₦25,000" },
  ] },
];
