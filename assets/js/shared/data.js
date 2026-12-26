window.ZapVilla = window.ZapVilla || {};

window.ZapVilla.fallbackConfig = {
  name: "ZAP VILLA",
  tagline: "Private pool stays for family and barkada getaways",
  phoneDisplay: "0905 526 6814",
  phoneHref: "tel:+639055266814",
  email: "amor.rialubin@gmail.com",
  inquiryEmail: "amor.rialubin@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61597801122830",
  messenger: "https://www.facebook.com/messages/t/61597801122830",
  address: "Carael, Botolan, Philippines, 2202",
  plusCode: "",
  checkIn: "Inquire",
  checkOut: "Inquire",
  rating: "",
  reviewCount: "0",
  fromRate: "Inquire for current rates",
  mapEmbed: "https://maps.google.com/maps?q=Carael,+Botolan,+Zambales&z=15&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Carael+Botolan+Zambales",
  restobar: {
    name: "ZAP SPOT RESTOBAR",
    tagline: "Good food, great drinks, and unforgettable moments",
    phoneDisplay: "0950 906 2557",
    phoneHref: "tel:+639509062557",
    email: "amor.rialubin@gmail.com",
    facebook: "https://www.facebook.com/488479951004425",
    address: "Barangay Carael, Alamac, Botolan, 2202 Zambales",
    plusCode: "72CP+Q6 Botolan, Zambales",
    landmark: "Along National Highway, in front of KR Hardware",
    rating: "5.0",
    reviewCount: "1",
    services: "Dine-in and Takeout",
    mapEmbed: "https://maps.google.com/maps?q=15.2719338,120.0355809&z=16&output=embed",
    mapLink:
      "https://www.google.com/maps/place/ZAP+SPOT+RESTOBAR/@15.2719338,120.0355809,1107m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3394253f773fb151:0xd7188f586cf876d0!8m2!3d15.2719338!4d120.0355809!16s%2Fg%2F11yn_q9yjp",
  },
  furniture: {
    name: "ZAP Furniture",
    tagline: "Custom-made synthetic rattan furniture for homes, cafés, and resorts",
    phoneDisplay: "0950 906 2557",
    phoneHref: "tel:+639509062557",
    email: "amor.rialubin@gmail.com",
    facebook: "https://www.facebook.com/ZAPsynthetic",
    photos: "https://www.facebook.com/ZAPsynthetic/photos",
    messenger: "https://www.facebook.com/messages/t/565319880472717",
    website: "https://www.z-furniture.com/",
    address: "Botolan, Philippines",
    priceRange: "$",
    services: "Specialties and in-store pickup",
    mapEmbed: "https://maps.google.com/maps?q=Botolan,+Zambales&z=13&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=ZAP+Furniture+Botolan+Philippines",
  },
};

window.ZapVilla.loadSiteData = function loadSiteData() {
  return axios
    .get(window.ZapVilla.asset("assets/data/site.json"), {
      headers: { Accept: "application/json" },
    })
    .then(function (response) {
      window.ZapVilla.config = response.data;
      return response.data;
    })
    .catch(function () {
      window.ZapVilla.config = window.ZapVilla.fallbackConfig;
      return window.ZapVilla.config;
    });
};
