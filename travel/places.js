// Travel map data. Newest first.
// To add a place: copy one { ... } block, then put its photos in travel/photos/.
//   coords:  [latitude, longitude]  (right-click a spot in Google Maps to copy them)
//   photos:  2–3 file names from travel/photos/ (~1600px wide .jpg); the first one is shown large
//   focus:   optional, one per photo, which part stays in the landscape preview crop
//            (CSS object-position, e.g. "center 80%" keeps the lower part; default "center 35%")
//   captions: optional, one per photo, shown in the full-screen viewer
window.TRAVEL_PLACES = [
  {
    name: "Yen Tu, Quang Ninh",
    coords: [21.155, 106.715],
    date: "Aug 2026",
    note: "Sunrise above the clouds on Yen Tu mountain.",
    photos: ["yen-tu-quang-ninh07411.jpg", "yen-tu-quang-ninh07420.jpg", "yen-tu-quang-ninh07422.jpg"]
  },
  {
    name: "Cua Lo, Nghe An",
    coords: [18.800, 105.718],
    date: "May 2026",
    note: "Cua Lo beach on the central coast.",
    photos: ["cua-lo-nghe-an-5572.jpg", "cua-lo-nghe-an-5631.jpg"]
  },
  {
    name: "Ham Lon, Hanoi",
    coords: [21.262, 105.848],
    date: "Apr 2026",
    note: "Hiking Ham Lon mountain in Soc Son.",
    photos: ["ham-lon-ha-noi.jpg", "ham-lon-ha-noi1.jpg", "ham-lon-ha-noi2.jpg"]
  },
  {
    name: "Quy Nhon, Binh Dinh",
    coords: [13.776, 109.223],
    date: "Apr 2026",
    note: "Clear water, golden sand and long beaches.",
    photos: ["quy-nhon-4865.jpg", "quy-nhon-4411.jpg", "quy-nhon-4905.jpg"]
  },
  {
    name: "Suoi Tien, Ha Tinh",
    coords: [18.340, 105.900],
    date: "Feb 2026",
    note: "A quiet lake surrounded by forested hills.",
    photos: ["suoi-tien-ha-tinh-2628.jpg", "suoi-tien-ha-tinh-2538.jpg", "suoi-tien-ha-tinh-2637.jpg"]
  },
  {
    name: "Ba Vi, Hanoi",
    coords: [21.075, 105.365],
    date: "Dec 2024 · Feb 2026",
    note: "Pine forest trails and the flag viewpoint in Ba Vi National Park.",
    photos: ["ba-vi-ha-noi-2017.jpg", "ba-vi-ha-noi-2142.jpg", "ba-vi-ha-noi-2219.jpg"]
  },
  {
    name: "Da Giang, Hoa Binh",
    coords: [20.780, 105.400],
    date: "Sep 2025",
    note: "Limestone peaks above the emerald water of the Da River.",
    photos: ["da-giang-hoa-binh-9925.jpg", "da-giang-hoa-binh-9868.jpg", "da-giang-hoa-binh-0026.jpg"]
  },
  {
    name: "Ho Chi Minh City",
    coords: [10.780, 106.699],
    date: "Apr 2025",
    note: "Saigon Central Post Office, Independence Palace and the riverside at night.",
    photos: ["tphcm03-095517.jpg", "tphcm03-100950.jpg", "tphcm04-202331.jpg"]
  },
  {
    name: "Cuc Phuong, Ninh Binh",
    coords: [20.330, 105.600],
    date: "Dec 2024",
    note: "Cuc Phuong National Park, Vietnam's oldest national park.",
    photos: ["cuc-phuong-ninh-binh-1112.jpg", "cuc-phuong-ninh-binh-1113.jpg", "cuc-phuong-ninh-binh-1114.jpg"]
  },
  {
    name: "Ta Xua, Son La",
    coords: [21.310, 104.470],
    date: "Sep 2024",
    note: "Green ridges and a sea of clouds in the northwest mountains.",
    photos: ["ta-xua-son-la-3707.jpg", "ta-xua-son-la-0581.jpg", "ta-xua-son-la-0611.jpg"]
  },
  {
    name: "Lan Chau Island, Nghe An",
    coords: [18.821, 105.722],
    date: "Jul 2024",
    note: "Sunset over the rocks at Lan Chau island, Cua Lo.",
    photos: ["dao-lan-chau-nghe-an-2215.jpg", "dao-lan-chau-nghe-an-2218.jpg", "dao-lan-chau-nghe-an-2221.jpg"]
  },
  {
    name: "Hue, Thua Thien Hue",
    coords: [16.463, 107.590],
    date: "Apr 2023",
    note: "The former imperial capital on the Perfume River.",
    photos: ["hue-2023.jpg", "hue-2.jpg"],
    focus: ["center 85%"]
  }
];
