/**
 * JOURNAL ARTICLES
 *
 * The six articles below were published on vozilo.co.ke and are reproduced here with their original
 * wording, dates and images (page furniture such as tag and share widgets was removed). Categories and
 * reading times are added by the redesign: the live blog has no categories. Regulatory points,
 * such as import age limits and bank requirements, reflect the articles' dates and must be
 * checked against current official guidance and with Vozilo Motors.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "link"; text: string; href: string };

export const categories = ["Importation", "Financing", "Ownership"] as const;
export type Category = (typeof categories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readMinutes: number;
  image: string;
  /** Optional CSS object-position so wide images with text keep their subject when cropped. */
  focus?: string;
  /** The article's address on the live website (only for the reproduced vozilo.co.ke articles). */
  sourceUrl?: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    "slug": "how-to-get-upto-100-car-bank-asset-finance-in-kenya-at-low-interest-rates-29561307",
    "title": "How to get upto 100% Car Bank Asset Finance in Kenya at Low Interest Rates",
    "excerpt": "In today's fast-paced world, owning a car has become a necessity rather than a luxury. However, not everyone has the means to purchase a vehicle outright, especially…",
    "category": "Financing",
    "date": "2024-06-04",
    "readMinutes": 4,
    "image": "/images/blog/post5.jpg",
    "focus": "0% 50%",
    "sourceUrl": "https://vozilo.co.ke/blog/how-to-get-upto-100-car-bank-asset-finance-in-kenya-at-low-interest-rates-29561307",
    "body": [
      {
        "type": "p",
        "text": "In today's fast-paced world, owning a car has become a necessity rather than a luxury. However, not everyone has the means to purchase a vehicle outright, especially with the rising costs of cars. That's where Vozilo Motors Limited comes in, organizing Car Bank Asset finance to help individuals and businesses get behind the wheel of their dream car."
      },
      {
        "type": "p",
        "text": "Vozilo Motors Limited has consistently been a trusted name in the automotive industry, known for its quality cars and exceptional customer service. This is further bolstered by their recent Memorandum of Understanding (MOU) with leading banks in Kenya, ensuring seamless and hassle-free financing options for their car buyers. Vozilo Motors Limited has dealt with new and used cars for sale in Nairobi Kenya for over 15 years."
      },
      {
        "type": "p",
        "text": "One of the standout features of Vozilo Motors Limited's Car Bank Asset finance is the provision of 100% finance for cars for employed people and upto 90% finance for the none employed people including Small Businesses, self-employed and big businesses. This means that customers can finance the entire cost of the vehicle, including insurance and registration fees if they qualify for 100% finance. This not only simplifies the purchasing process but also frees up capital for other important expenses."
      },
      {
        "type": "p",
        "text": "What sets Vozilo Motors Limited as the best car dealer in Nairobi apart from other car dealers is their commitment to inclusivity. They understand that not everyone may have traditional employment status, but that should not be a barrier to owning a car. Both employed and non-employed individuals are eligible for their finance offerings, opening up opportunities for a wider range of customers to fulfill their car ownership dreams."
      },
      {
        "type": "p",
        "text": "The process of obtaining car finance organized by Vozilo Motors Limited is incredibly simple and straightforward and this makes you get quality and cheap cars easily. Gone are the days of lengthy paperwork and endless waiting periods. With Vozilo Motors Limited, you can sit back and relax as they handle all the necessary procedures with the bank on your behalf."
      },
      {
        "type": "p",
        "text": "Furthermore, Vozilo Motors Limited is renowned for offering cheap, high-quality cars, whether you need Toyota, Nissan, Mercedes-Benz, BMW, Volkswagen, Isuzu, Audi, Suzuki, Chevrolet, Lexus, Daihatsu among others or whether you need Sedan/saloon, SUV, Station Wagon, Hatchback among others, Vozilo Motors Limited got everything for you . They have established strong relationships with reputable car manufacturers and suppliers, guaranteeing genuine and reliable vehicles. Whether you're in the market for a sleek sedan, a spacious SUV, or a practical hatchback, Vozilo Motors Limited has a wide range of options to choose from."
      },
      {
        "type": "p",
        "text": "Once you've selected your dream car, the process of obtaining financing is quick and efficient. Depending on the complexity of the financing arrangements, the entire process can be completed in as little as 5 days or up to a maximum of 21 days. This means that you can be behind the wheel of your new vehicle in no time."
      },
      {
        "type": "p",
        "text": "For those who prefer a personal touch, Vozilo Motors Limited welcomes customers to visit their showroom along 21 Ralph Bunche Road, just a few meters from the Nairobi Hospital in Kilimani, Nairobi. Their knowledgeable and friendly staff are ready to assist you in finding the perfect car to match your needs and budget. Alternatively, you can contact them via phone at 0723 75 75 75 or visit their website at https://vozilo.co.ke/vehicles for more information. You can as well write to them on csd@vozilo.co.ke or visit their fb page on https://www.facebook.com/vozilo.co.kee"
      },
      {
        "type": "p",
        "text": "In conclusion, Vozilo Motors Limited's Car Bank Asset finance is a game-changer for individuals and businesses looking to own a car without the financial burden of an upfront purchase. Their partnership with leading banks ensures seamless financing options, while their commitment to inclusivity and quality cars sets them apart from the competition. With Vozilo Motors Limited, you can turn your car ownership dreams into a reality. So why wait? Visit their showroom or website today and drive away in style."
      },
      {
        "type": "p",
        "text": "All you need is to choose the car of your dreams, then send the required documents (shown below) to them. They will organize bank finance for you within no time."
      },
      {
        "type": "h2",
        "text": "Requirements for Bank Finance"
      },
      {
        "type": "h2",
        "text": "Employed People"
      },
      {
        "type": "list",
        "items": [
          "6 months bank statements (Soft Copy)",
          "6 months Mpesa statements (Soft Copy)",
          "Certified latest 3 months pay slips",
          "Employment letter (Existing Contract) + National ID copy + KRA pin."
        ]
      },
      {
        "type": "h2",
        "text": "Business People, Self Employed, Small Businesses Etc"
      },
      {
        "type": "list",
        "items": [
          "12 months bank statements (Soft Copy)",
          "12 months Mpesa statements (Soft Copy)",
          "National ID Copy + Kra pin.",
          "Business Documents (If Any)"
        ]
      }
    ]
  },
  {
    "slug": "car-importation-on-behalf-to-kenya-save-up-to-20-26079854",
    "title": "Car Importation On Behalf To Kenya – Save Up To 20%",
    "excerpt": "Are you Planning to import a car to Kenya? Looking for ways to save money while getting the vehicle of your dreams? Well, you’ve come to the right place! In this blog…",
    "category": "Importation",
    "date": "2023-10-23",
    "readMinutes": 8,
    "image": "/images/blog/post2.jpg",
    "sourceUrl": "https://vozilo.co.ke/blog/car-importation-on-behalf-to-kenya-save-up-to-20-26079854",
    "body": [
      {
        "type": "p",
        "text": "Are you Planning to import a car to Kenya? Looking for ways to save money while getting the vehicle of your dreams? Well, you’ve come to the right place! In this blog post, we’ll explore the benefits of using car importation services on your behalf to Kenya and how you can save up to 20% on your car importation costs. So, let’s get started!"
      },
      {
        "type": "p",
        "text": "Why use car importation services on your behalf to Kenya? Car importation can be a complicated and time-consuming process, especially if you’re not familiar with the laws and regulations of the country you’re importing to. That’s why using car importation services on your behalf to Kenya from a genuine car dealer like Vozilo Motors Nairobi can be a smart move. Whether you’re in Nairobi or anywhere else in Kenya, this guide will provide valuable insights into finding the perfect car at an affordable price. So buckle up and let’s dive into the world of car importation!"
      },
      {
        "type": "h2",
        "text": "Few things to consider when planning to import a car"
      },
      {
        "type": "p",
        "text": "When it comes to importing a car, there are a few key factors to consider. First and foremost, using a genuine car dealer in Kenya to import on your behalf is essential. Why? Because they have the expertise and knowledge of the market, ensuring a smooth and hassle-free process."
      },
      {
        "type": "p",
        "text": "You want to make sure that the car dealer or importer you choose is knowledgeable about the intricacies of importing cars. They should be aware of any regulations or restrictions that may apply, as well as have strong connections with trusted shipping agents."
      },
      {
        "type": "p",
        "text": "So how do you know if a car dealer is genuine? Look for their reputation in the industry. Check online reviews and testimonials from previous customers. A legitimate dealer will also provide all necessary documents and be transparent about the costs involved in the importation process."
      },
      {
        "type": "p",
        "text": "Importing through a genuine car dealer offers numerous benefits. Through the use of Direct Kenyan Car Importers such as Vozilo Motors Nairobi, You can access a wider range of vehicles at competitive prices compared to what’s available locally. By cutting out middlemen, you can avoid unnecessary markups on pricing."
      },
      {
        "type": "p",
        "text": "In addition to cost savings, using an experienced car dealer guarantees quality assurance. They will thoroughly inspect each vehicle before shipment, ensuring that it meets all necessary standards and requirements."
      },
      {
        "type": "p",
        "text": "Working with a reputable car importer like Vozilo Motors Nairobi means peace of mind throughout the entire process – from sourcing your dream vehicle overseas to its safe arrival in Kenya."
      },
      {
        "type": "p",
        "text": "With these considerations in mind, take advantage of importing on behalf to Kenya, and save up to 20% on your car importation costs. Get in touch with Vozilo Motors Nairobi today, and let them help you find the perfect car at an unbeatable price! They are a reliable dealership that will handle all the paperwork and logistics, so all you have to do is sit back and wait for your new ride to arrive."
      },
      {
        "type": "h2",
        "text": "Using a Genuine Car Dealer in Kenya to Import on your behalf"
      },
      {
        "type": "p",
        "text": "When it comes to importing a car to Kenya, one of the most important considerations is finding a genuine car dealer to handle the process on your behalf. Why is this so crucial? Well, for starters, using a trustworthy and reliable car dealer can save you from potential scams and fraudulent activities."
      },
      {
        "type": "p",
        "text": "A genuine car dealer will have all the necessary licenses and permits required by the Kenyan government to import vehicles legally. They will also have extensive knowledge about the importation process, including customs regulations and paperwork requirements. This means that they can handle all the necessary documentation on your behalf, ensuring a smooth and hassle-free experience."
      },
      {
        "type": "p",
        "text": "Additionally, choosing a genuine car dealer in Kenya gives you access to their network of contacts both locally and internationally. This means that they can source high-quality vehicles at competitive prices for their customers. With their expertise in negotiating deals with international sellers, they can often secure better prices than individual buyers who try to import cars on their own."
      },
      {
        "type": "p",
        "text": "Furthermore, reputable car dealers are committed to providing excellent customer service. They understand that buying a car is not just about making a purchase but also about building long-term relationships with clients. Therefore, they go above and beyond to ensure customer satisfaction throughout every step of the importation process."
      },
      {
        "type": "p",
        "text": "Using a genuine car dealer in Kenya when importing a vehicle brings numerous benefits such as avoiding scams or frauds, benefiting from their knowledge of customs regulations and paperwork requirements while enjoying competitive pricing through their extensive network connections within Kenya’s automotive industry."
      },
      {
        "type": "h2",
        "text": "Knowledgeable Car Dealer/Importer"
      },
      {
        "type": "p",
        "text": "When it comes to importing a car on behalf of Kenya, having a knowledgeable car dealer or importer is essential. This is someone who understands the ins and outs of the importation process and can guide you through every step."
      },
      {
        "type": "p",
        "text": "A knowledgeable car dealer or importer will have expertise in sourcing vehicles from different countries, ensuring that you get the best deal possible. They will be well-versed in all the necessary paperwork and regulations involved in importing a car, saving you time and hassle."
      },
      {
        "type": "p",
        "text": "Furthermore, a knowledgeable car dealer or importer will have extensive knowledge about various makes and models of cars available for import. They can provide valuable advice on which vehicle suits your needs and budget perfectly."
      },
      {
        "type": "p",
        "text": "By working with a knowledgeable car dealer or importer, you can also benefit from their network of contacts in the industry. They may have established relationships with reliable shipping companies, customs agents, and other professionals involved in the importation process. This ensures that your vehicle arrives safely without any unnecessary delays."
      },
      {
        "type": "p",
        "text": "In addition to their expertise, a knowledgeable car dealer or importer should also prioritize transparency and open communication with their clients. They should be able to answer all your questions promptly and honestly throughout the entire process."
      },
      {
        "type": "p",
        "text": "Choosing to work with a knowledgeable car dealer or importer when importing a car on behalf of Kenya can make a significant difference. It not only helps streamline the importation process but also gives you peace of mind knowing that you are dealing with someone who is experienced and trustworthy."
      },
      {
        "type": "h2",
        "text": "How to know Genuine Car Dealer/Importer."
      },
      {
        "type": "p",
        "text": "When it comes to importing a car on behalf to Kenya, finding a genuine car dealer or importer is crucial. But how do you know if they are trustworthy and reliable? Here are some key indicators to look out for:"
      },
      {
        "type": "p",
        "text": "1. Reputation: A genuine car dealer will have a solid reputation in the industry. Look for testimonials from previous customers and check online reviews to gauge their credibility."
      },
      {
        "type": "p",
        "text": "2. Licensing and Certification: Ensure that the car dealer has all the necessary licenses and certifications required by Kenyan authorities like County Trading license, Second-hand Car dealership License from NTSA, Company Registration Certificate or BN Registration Certificate, KRA Pin among others. This ensures that they operate within legal parameters, giving you peace of mind."
      },
      {
        "type": "p",
        "text": "3. Transparency: A genuine car dealer like Vozilo Motors Nairobi will be transparent about all aspects of the importation process, including pricing, fees, taxes, and any potential risks involved. They should provide clear documentation and answer any questions you may have without hesitation"
      },
      {
        "type": "p",
        "text": "4. Experience: An experienced car dealer/ importer will possess extensive knowledge about different vehicle models, import regulations, customs procedures, and logistics involved in bringing cars into Kenya."
      },
      {
        "type": "p",
        "text": "5. Customer Service: Pay attention to how the car dealer treats their customers. Genuine dealers prioritize customer satisfaction by providing excellent service before, during, and after the importation process."
      },
      {
        "type": "p",
        "text": "By considering these factors when choosing a genuine car dealer/importer in Nairobi or elsewhere in Kenya, you can ensure a hassle-free experience with your imported vehicle."
      },
      {
        "type": "h2",
        "text": "Benefits of importing a car to Kenya using a Genuine Car Dealer/Importer"
      },
      {
        "type": "p",
        "text": "Importing a car to Kenya using a genuine car dealer/importer offers numerous benefits. You can save up to 20% on the cost of purchasing a car locally. These significant savings can be put towards other expenses or even upgrading to a higher-end vehicle."
      },
      {
        "type": "p",
        "text": "By utilizing the expertise and knowledge of a reputable car dealer/importer, you can ensure that all necessary legal requirements are met during the importation process. They will handle all paperwork and documentation, making the entire process seamless for you."
      },
      {
        "type": "p",
        "text": "Additionally, working with a genuine car dealer/importer means that you have access to their extensive network and connections. They can source high-quality vehicles from around the world at competitive prices. You’ll have more options when it comes to choosing your dream car without compromising on quality."
      },
      {
        "type": "p",
        "text": "Furthermore, these professionals are well-versed in navigating any potential challenges that may arise during the importation process. They will handle customs clearance and logistics efficiently, ensuring that your imported vehicle reaches you in pristine condition within a reasonable timeframe."
      },
      {
        "type": "p",
        "text": "Partnering with a reputable importer gives you peace of mind knowing that they prioritize customer satisfaction. They strive to provide exceptional service throughout every step of the importation journey – from selecting the right car for your needs to delivering it safely to your doorstep."
      },
      {
        "type": "p",
        "text": "Importing a car on behalf to Kenya through an authentic and knowledgeable car dealer/importer is an excellent choice for anyone looking for affordable yet reliable vehicles. With their expertise and wide range of services, they make importing cars hassle-free while saving you time and money. So why wait? Start exploring your options today with trustworthy dealers like Vozilo Motors Nairobi!"
      },
      {
        "type": "h2",
        "text": "About Vozilo Motors Nairobi"
      },
      {
        "type": "p",
        "text": "Vozilo Motors Limited Nairobi formerly Known as Kegeco International Limited was started in year 2013 under the laws of Kenya. It deals with car Importation on behalf, Importation and sales, and Sales on behalf among other services."
      },
      {
        "type": "p",
        "text": "Vozilo Motors is It is situated along Ralph Bunche Road just a few meters from Nairobi Hospital Kilimani Nairobi."
      },
      {
        "type": "p",
        "text": "You can reach Vozilo Motors Via Facebook or Website or Whatsapp or call 0723 75 75 75"
      }
    ]
  },
  {
    "slug": "did-you-know-that-car-importation-on-behalf-can-help-you-save-between-10-and-20-of-cost-of-the-car-68507291",
    "title": "Did you know that Car Importation on behalf can help you save between 10% and 20% of Cost of the Car?",
    "excerpt": "In simple terms, Car Importation on behalf of third party is a process where another person/company is contracted by client to import their dream car on their behalf…",
    "category": "Importation",
    "date": "2023-04-11",
    "readMinutes": 2,
    "image": "/images/blog/post3.jpg",
    "sourceUrl": "https://vozilo.co.ke/blog/did-you-know-that-car-importation-on-behalf-can-help-you-save-between-10-and-20-of-cost-of-the-car-68507291",
    "body": [
      {
        "type": "p",
        "text": "In simple terms, Car Importation on behalf of third party is a process where another person/company is contracted by client to import their dream car on their behalf, organize clearing and forwarding to their location."
      },
      {
        "type": "p",
        "text": "Importation on behalf is a service provided by VOZILO MOTORS LIMITED which promotes, on its behalf, the customs clearance of importation of cars for another company/individuals due to a previously signed agreement, which may also include the provision of other related services such as commercial intermediation and the logistic, exchange and financial planning of the operation, aiming at serving companies that do not have any experience in foreign trade, or that choose to outsource their business activities."
      },
      {
        "type": "p",
        "text": "The process of importation on behalf by Vozilo Motors Limited is a simple one. See the below process:-"
      },
      {
        "type": "h2",
        "text": "Step 1. Choose your Dream car"
      },
      {
        "type": "p",
        "text": "We have a wide choice from a wide collection of ready for import cars carefully selected from our international suppliers in Japan, Singapore, Thailand & the UK. Choose your preferred dream car. Give us your requirements and we will get you the exact car required."
      },
      {
        "type": "h2",
        "text": "Step 2. Invoice inquiry"
      },
      {
        "type": "p",
        "text": "To get an invoice, get in touch with our sales team on 0723 75 75 75 or visit us at our offices (Vozilo Motors Ltd) in Nairobi along Ralph Bunche Road for further information. You can also write to csd@vozilo.co.ke."
      },
      {
        "type": "h2",
        "text": "Step 3. Payment"
      },
      {
        "type": "p",
        "text": "Place your order through us, pay the CIF amount via bank transfer and sit back as we ship your vehicle to Kenya. About 2 weeks before the car arrives at port of Mombasa we will notify you to pay the balance to facilitate clearing and forwarding."
      },
      {
        "type": "link",
        "text": "Get more information and see stock for importation",
        "href": "/import-on-behalf"
      },
      {
        "type": "p",
        "text": "Quote from: https://tradingmex.com/en/import-on-behalf-of-third-party/"
      }
    ]
  },
  {
    "slug": "three-main-regulations-to-consider-when-planning-to-import-a-car-to-kenya-50183947",
    "title": "Three main regulations to Consider when planning to import a car to Kenya",
    "excerpt": "In 2023 only vehicles manufactured in the year 2016 and onwards will be allowed to be imported into Kenya. In other words 7 years old cars are allowed for importation to…",
    "category": "Importation",
    "date": "2023-04-11",
    "readMinutes": 2,
    "image": "/images/blog/post6.jpg",
    "sourceUrl": "https://vozilo.co.ke/blog/three-main-regulations-to-consider-when-planning-to-import-a-car-to-kenya-50183947",
    "body": [
      {
        "type": "h2",
        "text": "1. Age Limit"
      },
      {
        "type": "p",
        "text": "In 2023 only vehicles manufactured in the year 2016 and onwards will be allowed to be imported into Kenya. In other words 7 years old cars are allowed for importation to Kenya."
      },
      {
        "type": "h2",
        "text": "2. Right Hand Drive Vehicles"
      },
      {
        "type": "p",
        "text": "Only Right hand drive vehicles are allowed to be imported to Kenya. Left hand drive vehicles are not allowed for registration unless they have a special purpose."
      },
      {
        "type": "h2",
        "text": "3. Road Worthiness"
      },
      {
        "type": "p",
        "text": "All motor vehicles imported into Kenya must be inspected prior to shipment by QISJ or any other approved inspecting body by KEBS for road worthiness and a certificate issued."
      },
      {
        "type": "p",
        "text": "Source: https://www.simbashipping.com/shipping-destinations/kenya/rules-and-regulations/"
      }
    ]
  },
  {
    "slug": "enjoy-upto-100-bank-asset-finance-organised-by-vozilo-motors-for-used-cars-in-nairobi-through-bank-03758921",
    "title": "Enjoy Upto 100% Bank Asset Finance Organised by Vozilo Motors for Used Cars in Nairobi through Bank",
    "excerpt": "Used Car Sales has become one of the easiest way for most of middle class income earners in Kenya to own a car. Genuine car dealers in Nairobi and in Kenya generally…",
    "category": "Financing",
    "date": "2023-04-10",
    "readMinutes": 2,
    "image": "/images/blog/post4.jpg",
    "sourceUrl": "https://vozilo.co.ke/blog/enjoy-upto-100-bank-asset-finance-organised-by-vozilo-motors-for-used-cars-in-nairobi-through-bank-03758921",
    "body": [
      {
        "type": "p",
        "text": "Used Car Sales has become one of the easiest way for most of middle class income earners in Kenya to own a car. Genuine car dealers in Nairobi and in Kenya generally import these cars from overseas mostly at 70% reduction on CRSP depending on the year of manufacture and following the government of Kenya laid down procedures and policies."
      },
      {
        "type": "p",
        "text": "Despite being cheap quality cars compared to expensive new cars made in Kenya, most of Kenyans cannot still afford to buy these cars in cash basis and therefore they need assistance of Car Asset Finance, the so called Bank asset Financing in Kenya, for them to acquire these cars."
      },
      {
        "type": "p",
        "text": "For this reason, Vozilo Motors Limited went into agreements with several Banks to help the kenyans achieve their goal of driving dream cars acquired through Bank Asset Finance. Vozilo Motors Limited Organises Bank Finance for customers through several Banks such as Cooperative Bank of Kenya, NCBA Bank PLC, Bank of Africa, I&M Bank among others."
      },
      {
        "type": "link",
        "text": "Bank asset finance requirements and procedure",
        "href": "/car-loan-calculator"
      },
      {
        "type": "p",
        "text": "Customers who are employed (Salaried) can get financed upto 100% depending on the level of Net salary while business people and Self Employed peope get upto 80% finance depending on their turovers and the car being purchased."
      },
      {
        "type": "p",
        "text": "Below are the standard requirements for bank finance."
      },
      {
        "type": "h2",
        "text": "Salaried Customers"
      },
      {
        "type": "list",
        "items": [
          "Copy of ID",
          "Copy of KRA Pin",
          "6 months Bank statements",
          "6 months Mpesa Statements",
          "3 Latest Payslips",
          "A letter from employer (Contract Letter)"
        ]
      },
      {
        "type": "h2",
        "text": "Business Customers/Self Employed"
      },
      {
        "type": "list",
        "items": [
          "Copy of ID",
          "Copy of KRA Pin",
          "12 Months Bank statements",
          "12 months Mpesa Statements",
          "Business Certificate IF REGISTERED",
          "12 Months Mpesa Statements (Optional)"
        ]
      },
      {
        "type": "h2",
        "text": "Limited Companies"
      },
      {
        "type": "list",
        "items": [
          "Latest CR12",
          "Registration Cert Co.",
          "KRA Pin company",
          "IDs and KRA Pin copies for Directors",
          "12 Months Co. bank statements.",
          "Company MEMARTS or CR1, CR2, CR3 and CR8"
        ]
      }
    ]
  },
  {
    "slug": "7-things-to-avoid-while-driving-an-automatic-transmission-car",
    "title": "7 Things To Avoid While Driving An Automatic Transmission Car",
    "excerpt": "Automatic transmission is ,without a doubt, one of the greatest invention in the car industry. Automatic car opens the whole new era for car owners thanks for the safety…",
    "category": "Ownership",
    "date": "2020-01-24",
    "readMinutes": 3,
    "image": "/images/blog/post1.jpg",
    "sourceUrl": "https://vozilo.co.ke/blog/7-things-to-avoid-while-driving-an-automatic-transmission-car",
    "body": [
      {
        "type": "p",
        "text": "Automatic transmission is ,without a doubt, one of the greatest invention in the car industry. Automatic car opens the whole new era for car owners thanks for the safety it provides. This car type is favored not only by the professional drivers but also by people with basic driving skills. However, does this greatest invention provide total safety for its driver? Sadly it is not."
      },
      {
        "type": "h2",
        "text": "7 Mistakes To Avoid When Driving An Automatic Transmission Car"
      },
      {
        "type": "p",
        "text": "Even though automatic transmission vehicle is amazingly safety, you should avoid a few things at any cost while steering the wheel. Here’s a list of 7 mistakes that can damage a vehicle badly and put the owner on the hook for some huge repair bills."
      },
      {
        "type": "h2",
        "text": "1. Sliding The Vehicle Down A Slope In The Neutral Mode"
      },
      {
        "type": "p",
        "text": "This habit won’t let you accelerate the car except for slowing it down. It cuts the oil supply, so the transmission does not get the proper lubrication for smooth operation. It results in significant wear and damage. For that reason, we recommend to discard this habit since the repair costs don’t worth the negligible fuel savings."
      },
      {
        "type": "h2",
        "text": "2. Revving The Engine Before Switching To The Gear"
      },
      {
        "type": "p",
        "text": "We all have done it as teenagers. But, don’t be that stupid because your parents are not going to pay the bills this time! It gives the transmission a massive shock that leads to more friction between the internal components, causing damage to engine parts."
      },
      {
        "type": "h2",
        "text": "3. Shifting Gears When The Car Is Rolling"
      },
      {
        "type": "p",
        "text": "It makes your transmission components to change direction rapidly, wearing out the gearbox at an astounding pace. Use your brakes instead to stop the vehicle. Some people shift into the Park without the pushing the brakes, which is also bad for the gearbox."
      },
      {
        "type": "h2",
        "text": "4. Keeping In Neutral At The Red Light"
      },
      {
        "type": "p",
        "text": "Many people do this to save fuel and protect the driveline from unnecessary wear. In fact, the loss is minimal if you push the brakes by keeping the gearbox in Drive mode. The actual damage takes place when you switch into and out of the neutral mode."
      },
      {
        "type": "h2",
        "text": "5. Switching Into The Parking Mode Before Completely Stopping The Car"
      },
      {
        "type": "p",
        "text": "Shifting to the Park mode will cause a locking pin to be inserted into a gear attached to the output shaft of the gearbox. The wheels are also connected to the same shaft. So, when you lock it and keep the vehicle rolling at the same time, there’s a risk of breaking the locking pin."
      },
      {
        "type": "h2",
        "text": "6. Driving Hard Without Warming Up The Engine"
      },
      {
        "type": "p",
        "text": "It’s a blunder, especially in the winter season. The oil thickens and moves slowly when the weather is cold. Give the fuel a minute to run into the transmission and all of its parts. If you shift into gear and start driving at high speed from the beginning, it will lead to severe internal damage."
      },
      {
        "type": "h2",
        "text": "7. Keeping The Fuel Tank Low"
      },
      {
        "type": "p",
        "text": "An automatic car largely depends on fluid pressure to run properly. Fuel also helps a vehicle’s engine and other elements to stay cool and lubricated. So, these will wear out a lot faster if you continuously keep the tank low on fluid."
      },
      {
        "type": "p",
        "text": "Source: Carfromjapan"
      }
    ]
  }
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
