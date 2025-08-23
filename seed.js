const mongoose = require("mongoose");
const City = require("./models/City");
const Attraction = require("./models/Attraction");
require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Seeding data...");

    await City.deleteMany();
    await Attraction.deleteMany();

    // ------------------ LAGOS ------------------
    const lagos = await City.create({
      name: "Lagos",
      country: "Nigeria",
      description: "The bustling heart of Nigeria",
      imageUrl: "https://picsum.photos/600/400?city=lagos", // More reliable URL
    });

    await Attraction.create([
      {
        cityId: lagos._id,
        name: "Lekki Conservation Centre",
        category: "Park",
        description: "Nature reserve with canopy walk.",
        images: ["https://picsum.photos/600/400?nature=1"],
        contact: "+234-8012345678",
        openingHours: "8:00 AM - 5:00 PM",
        location: { lat: 6.4281, lng: 3.5325 },
      },
      {
        cityId: lagos._id,
        name: "Nike Art Gallery",
        category: "Museum",
        description: "Showcasing Nigerian art.",
        images: ["https://picsum.photos/600/400?art=1"],
        contact: "+234-8087654321",
        openingHours: "9:00 AM - 6:00 PM",
        location: { lat: 6.4483, lng: 3.4822 },
      },
    ]);

    // ------------------ ABUJA ------------------
    const abuja = await City.create({
      name: "Abuja",
      country: "Nigeria",
      description: "The capital city of Nigeria, known for its landmarks.",
      imageUrl: "https://picsum.photos/600/400?city=abuja",
    });

    await Attraction.create([
      {
        cityId: abuja._id,
        name: "Aso Rock",
        category: "Park",
        description: "A massive rock outcrop rising above Abuja city.",
        images: ["https://picsum.photos/600/400?rock=1"],
        contact: "+234-7012345678",
        openingHours: "Always Open",
        location: { lat: 9.083, lng: 7.536 },
      },
      {
        cityId: abuja._id,
        name: "Jabi Lake Mall",
        category: "Shopping",
        description: "Modern mall with lake views and entertainment.",
        images: ["https://picsum.photos/600/400?mall=1"],
        contact: "+234-7023456789",
        openingHours: "9:00 AM - 10:00 PM",
        location: { lat: 9.066, lng: 7.455 },
      },
    ]);

    // ------------------ CAPE TOWN ------------------
    const capeTown = await City.create({
      name: "Cape Town",
      country: "South Africa",
      description: "Where mountains meet the sea.",
      imageUrl: "https://picsum.photos/600/400?city=capetown",
    });

    await Attraction.create([
      {
        cityId: capeTown._id,
        name: "Table Mountain",
        category: "Park",
        description: "One of the new 7 wonders of nature.",
        images: ["https://picsum.photos/600/400?mountain=1"],
        contact: "+27-21-424-8181",
        openingHours: "8:00 AM - 6:00 PM",
        location: { lat: -33.9628, lng: 18.4098 },
      },
      {
        cityId: capeTown._id,
        name: "Victoria & Alfred Waterfront",
        category: "Shopping",
        description: "Popular tourist hub with shops and restaurants.",
        images: ["https://picsum.photos/600/400?waterfront=1"],
        contact: "+27-21-408-7600",
        openingHours: "9:00 AM - 9:00 PM",
        location: { lat: -33.906, lng: 18.422 },
      },
    ]);

    console.log("Seeding complete.");
    process.exit();
  })
  .catch((err) => console.error(err));
