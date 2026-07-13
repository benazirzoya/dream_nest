"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { categories, types, facilities } from "@/lib/data";
import { FaTrash, FaPlus, FaMinus, FaCrown, FaCheck, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORY_GALLERIES = {
  "Beachfront": [
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
  ],
  "Windmills": [
    "https://images.unsplash.com/photo-1502117859338-fd9daa518a9a?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1549137425-44cb3f62e6e3?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1515518533099-b1d5bf5f3f3f?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80"
  ],
  "Iconic cities": [
    "https://images.unsplash.com/photo-1582719478250-c89cae4db85b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
  ],
  "Countryside": [
    "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
  ],
  "Amazing Pools": [
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80"
  ],
  "Islands": [
    "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1504829857797-ddff28127792?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1535262412227-85541e910204?auto=format&fit=crop&w=1000&q=80"
  ],
  "Lakefront": [
    "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1434064511983-18c6dae20ed5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=1000&q=80"
  ],
  "Ski-in/out": [
    "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1551829142-d9b96a218158?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1518098268026-4e43a1a009de?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1486916856992-e4db22c8df33?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80"
  ],
  "Castles": [
    "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1524396309943-e03f5ee0563b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1533588641151-54e55d9d4f1c?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
  ],
  "Caves": [
    "https://images.unsplash.com/photo-1469796466635-455ede028a24?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
  ],
  "Camping": [
    "https://images.unsplash.com/photo-1533575770077-052fa2c609fc?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1000&q=80"
  ],
  "Arctic": [
    "https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
  ],
  "Desert": [
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1000&q=80"
  ],
  "Barns": [
    "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1000&q=80"
  ],
  "Luxury": [
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4db85b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80"
  ]
};

const TYPE_GALLERIES = {
  "An entire place": [
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
  ],
  "Private room": [
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4db85b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80"
  ],
  "A shared room": [
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
  ]
};

export default function CreateListingPage() {
  const user = useSelector((state) => state.user);
  const router = useRouter();

  // Step state
  const [step, setStep] = useState(1);

  // Form states
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [formLocation, setFormLocation] = useState({
    streetAddress: "",
    aptSuite: "",
    city: "",
    province: "",
    country: "",
  });

  const [guestCount, setGuestCount] = useState(1);
  const [bedroomCount, setBedroomCount] = useState(1);
  const [bedCount, setBedCount] = useState(1);
  const [bathroomCount, setBathroomCount] = useState(1);

  const [amenities, setAmenities] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);

  const [formDescription, setFormDescription] = useState({
    title: "",
    description: "",
    highlight: "",
    highlightDesc: "",
    price: 50,
  });

  const [publishing, setPublishing] = useState(false);

  const [catGalleryIdx, setCatGalleryIdx] = useState(0);
  const [typeGalleryIdx, setTypeGalleryIdx] = useState(0);

  useEffect(() => {
    setCatGalleryIdx(0);
  }, [category]);

  useEffect(() => {
    setTypeGalleryIdx(0);
  }, [type]);

  // Redirect if not logged in
  React.useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user]);

  const handleChangeLocation = (e) => {
    const { name, value } = e.target;
    setFormLocation({ ...formLocation, [name]: value });
  };

  const handleChangeDescription = (e) => {
    const { name, value } = e.target;
    setFormDescription({ ...formDescription, [name]: value });
  };

  const handleSelectAmenities = (name) => {
    if (amenities.includes(name)) {
      setAmenities(amenities.filter((item) => item !== name));
    } else {
      setAmenities([...amenities, name]);
    }
  };

  const handleUploadPhotos = (e) => {
    const files = Array.from(e.target.files);
    setPhotos([...photos, ...files]);
    
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPhotoPreviews([...photoPreviews, ...newPreviews]);
  };

  const handleRemovePhoto = (indexToRemove) => {
    setPhotos(photos.filter((_, idx) => idx !== indexToRemove));
    setPhotoPreviews(photoPreviews.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !type || photos.length === 0) {
      alert("Please ensure Category, Type, and Photos are completed.");
      return;
    }

    setPublishing(true);

    try {
      const listingForm = new FormData();
      listingForm.append("creator", user._id);
      listingForm.append("category", category);
      listingForm.append("type", type);
      listingForm.append("streetAddress", formLocation.streetAddress);
      listingForm.append("aptSuite", formLocation.aptSuite);
      listingForm.append("city", formLocation.city);
      listingForm.append("province", formLocation.province);
      listingForm.append("country", formLocation.country);
      listingForm.append("guestCount", guestCount);
      listingForm.append("bedroomCount", bedroomCount);
      listingForm.append("bedCount", bedCount);
      listingForm.append("bathroomCount", bathroomCount);
      listingForm.append("amenities", amenities.join(","));
      listingForm.append("title", formDescription.title);
      listingForm.append("description", formDescription.description);
      listingForm.append("highlight", formDescription.highlight);
      listingForm.append("highlightDesc", formDescription.highlightDesc);
      listingForm.append("price", formDescription.price);

      photos.forEach((photo) => {
        listingForm.append("listingPhotos", photo);
      });

      const response = await fetch("/api/properties", {
        method: "POST",
        body: listingForm,
      });

      if (response.ok) {
        router.push("/");
      } else {
        alert("Failed to create property listing. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred during submission.");
    } finally {
      setPublishing(false);
    }
  };

  if (!user) return <Loader />;

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-28">
        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-2">
            Publish Your Sanctuary
          </h1>
          <p className="text-xs text-gray-500 tracking-wider">
            STEP {step} OF 3 &mdash; {step === 1 ? "THE BASICS" : step === 2 ? "THE EXPERIENCE" : "THE NARRATIVE"}
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-panel border border-gold-400/20 rounded-2xl p-8 md:p-10 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {/* STEP 1: Categories, Types, Location */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-8"
                >
                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative group/catbanner">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={category ? CATEGORY_GALLERIES[category]?.[catGalleryIdx] : "/assets/resort_island.jpg"}
                          src={category ? CATEGORY_GALLERIES[category]?.[catGalleryIdx] : "/assets/resort_island.jpg"}
                          className="w-full h-full object-cover opacity-85 transition-all"
                          alt="Resort Category Banner"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.85 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent pointer-events-none" />
                      {category && CATEGORY_GALLERIES[category] && (
                        <>
                          <div className="absolute bottom-4 left-6 pointer-events-none">
                            <span className="font-cinzel text-[9px] text-gold-400 tracking-[0.2em] font-semibold uppercase">{category} Preview</span>
                            <h3 className="font-serif text-xs text-white mt-0.5">Booking Concept {catGalleryIdx + 1} of {CATEGORY_GALLERIES[category].length}</h3>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCatGalleryIdx((prev) => (prev === 0 ? CATEGORY_GALLERIES[category].length - 1 : prev - 1));
                            }}
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 border border-gold-400/25 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 transition-all opacity-0 group-hover/catbanner:opacity-100 cursor-pointer"
                          >
                            <FaChevronLeft className="text-[10px]" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCatGalleryIdx((prev) => (prev === CATEGORY_GALLERIES[category].length - 1 ? 0 : prev + 1));
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 border border-gold-400/25 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 transition-all opacity-0 group-hover/catbanner:opacity-100 cursor-pointer"
                          >
                            <FaChevronRight className="text-[10px]" />
                          </button>
                        </>
                      )}
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      1. DESCRIBE YOUR SANCTUARY CATEGORY
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {categories.slice(1).map((item, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => setCategory(item.label)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                            category === item.label
                              ? "bg-gold-400/10 border-gold-400 text-gold-400 shadow-[0_0_12px_rgba(212,175,55,0.2)]"
                              : "bg-obsidian-950 border-gold-400/10 text-gray-400 hover:text-gold-400 hover:border-gold-400/35"
                          }`}
                        >
                          <span className="text-xl">{item.icon}</span>
                          <span className="text-xs font-light">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <hr className="border-gold-400/10" />

                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative group/typebanner">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={type ? TYPE_GALLERIES[type]?.[typeGalleryIdx] : "/assets/resort_suite.jpg"}
                          src={type ? TYPE_GALLERIES[type]?.[typeGalleryIdx] : "/assets/resort_suite.jpg"}
                          className="w-full h-full object-cover opacity-85 transition-all"
                          alt="Accommodation Type Banner"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.85 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent pointer-events-none" />
                      {type && TYPE_GALLERIES[type] && (
                        <>
                          <div className="absolute bottom-4 left-6 pointer-events-none">
                            <span className="font-cinzel text-[9px] text-gold-400 tracking-[0.2em] font-semibold uppercase">{type} Preview</span>
                            <h3 className="font-serif text-xs text-white mt-0.5">Booking Concept {typeGalleryIdx + 1} of {TYPE_GALLERIES[type].length}</h3>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTypeGalleryIdx((prev) => (prev === 0 ? TYPE_GALLERIES[type].length - 1 : prev - 1));
                            }}
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 border border-gold-400/25 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 transition-all opacity-0 group-hover/typebanner:opacity-100 cursor-pointer"
                          >
                            <FaChevronLeft className="text-[10px]" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTypeGalleryIdx((prev) => (prev === TYPE_GALLERIES[type].length - 1 ? 0 : prev + 1));
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 border border-gold-400/25 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 transition-all opacity-0 group-hover/typebanner:opacity-100 cursor-pointer"
                          >
                            <FaChevronRight className="text-[10px]" />
                          </button>
                        </>
                      )}
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      2. ACCOMMODATION TYPE
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {types.map((item, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => setType(item.name)}
                          className={`flex flex-col items-start gap-2 p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                            type === item.name
                              ? "bg-gold-400/10 border-gold-400 text-gold-400 shadow-[0_0_12px_rgba(212,175,55,0.2)]"
                              : "bg-obsidian-950 border-gold-400/10 text-gray-400 hover:text-gold-400 hover:border-gold-400/35"
                          }`}
                        >
                          <span className="text-lg text-gold-400">{item.icon}</span>
                          <span className="text-xs font-semibold uppercase tracking-wider">{item.name}</span>
                          <span className="text-[10px] font-light text-gray-500 leading-normal">{item.description}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <hr className="border-gold-400/10" />

                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                      <img src="/assets/resort_sanctuary.jpg" className="w-full h-full object-cover opacity-80" alt="Sanctuary Location Banner" />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      3. LOCATION
                    </h2>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Street Address</label>
                        <input
                          type="text"
                          name="streetAddress"
                          placeholder="e.g. 100 Ocean Drive"
                          value={formLocation.streetAddress}
                          onChange={handleChangeLocation}
                          required
                          className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Apt, Suite, Unit</label>
                          <input
                            type="text"
                            name="aptSuite"
                            placeholder="e.g. Villa 5A"
                            value={formLocation.aptSuite}
                            onChange={handleChangeLocation}
                            required
                            className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">City</label>
                          <input
                            type="text"
                            name="city"
                            placeholder="e.g. Bora Bora"
                            value={formLocation.city}
                            onChange={handleChangeLocation}
                            required
                            className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Province / State</label>
                          <input
                            type="text"
                            name="province"
                            placeholder="e.g. French Polynesia"
                            value={formLocation.province}
                            onChange={handleChangeLocation}
                            required
                            className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Country</label>
                          <input
                            type="text"
                            name="country"
                            placeholder="e.g. France"
                            value={formLocation.country}
                            onChange={handleChangeLocation}
                            required
                            className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr className="border-gold-400/10" />

                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                      <img src="/assets/resort_pool.jpg" className="w-full h-full object-cover opacity-80" alt="Suite Capacity Banner" />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      4. SUITE CAPACITY & COUNTS
                    </h2>
                    <div className="grid grid-cols-2 gap-6">
                      {/* Guests */}
                      <div className="flex items-center justify-between p-3 rounded-lg bg-obsidian-950 border border-gold-400/10">
                        <span className="text-xs font-light text-gray-400">Max Guests</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaMinus className="text-[10px]" />
                          </button>
                          <span className="text-sm font-semibold">{guestCount}</span>
                          <button
                            type="button"
                            onClick={() => setGuestCount(guestCount + 1)}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaPlus className="text-[10px]" />
                          </button>
                        </div>
                      </div>

                      {/* Bedrooms */}
                      <div className="flex items-center justify-between p-3 rounded-lg bg-obsidian-950 border border-gold-400/10">
                        <span className="text-xs font-light text-gray-400">Bedrooms</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setBedroomCount(Math.max(1, bedroomCount - 1))}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaMinus className="text-[10px]" />
                          </button>
                          <span className="text-sm font-semibold">{bedroomCount}</span>
                          <button
                            type="button"
                            onClick={() => setBedroomCount(bedroomCount + 1)}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaPlus className="text-[10px]" />
                          </button>
                        </div>
                      </div>

                      {/* Beds */}
                      <div className="flex items-center justify-between p-3 rounded-lg bg-obsidian-950 border border-gold-400/10">
                        <span className="text-xs font-light text-gray-400">Beds</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setBedCount(Math.max(1, bedCount - 1))}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaMinus className="text-[10px]" />
                          </button>
                          <span className="text-sm font-semibold">{bedCount}</span>
                          <button
                            type="button"
                            onClick={() => setBedCount(bedCount + 1)}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaPlus className="text-[10px]" />
                          </button>
                        </div>
                      </div>

                      {/* Bathrooms */}
                      <div className="flex items-center justify-between p-3 rounded-lg bg-obsidian-950 border border-gold-400/10">
                        <span className="text-xs font-light text-gray-400">Bathrooms</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setBathroomCount(Math.max(1, bathroomCount - 1))}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaMinus className="text-[10px]" />
                          </button>
                          <span className="text-sm font-semibold">{bathroomCount}</span>
                          <button
                            type="button"
                            onClick={() => setBathroomCount(bathroomCount + 1)}
                            className="text-gold-400 hover:text-white"
                          >
                            <FaPlus className="text-[10px]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="gold-glow-button px-8 py-3 rounded-lg text-xs font-cinzel tracking-wider"
                    >
                      NEXT: EXPERIENCE
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Amenities and Photos */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-8"
                >
                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                      <img src="/assets/resort_pool.jpg" className="w-full h-full object-cover opacity-80" alt="Sanctuary Amenities Banner" />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      1. SELECT SANCTUARY AMENITIES (FACILITIES)
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {facilities.map((item, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => handleSelectAmenities(item.name)}
                          className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                            amenities.includes(item.name)
                              ? "bg-gold-400/10 border-gold-400 text-gold-400 shadow-[0_0_10px_rgba(212,175,55,0.15)]"
                              : "bg-obsidian-950 border-gold-400/5 text-gray-400 hover:text-gold-400 hover:border-gold-400/25"
                          }`}
                        >
                          <span className="text-gold-400 text-base">{item.icon}</span>
                          <span className="text-xs font-light">{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <hr className="border-gold-400/10" />

                  <div>
                    <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                      <img src="/assets/resort_suite.jpg" className="w-full h-full object-cover opacity-80" alt="Upload Photos Banner" />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                    </div>
                    <h2 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wider mb-4">
                      2. UPLOAD PHOTOS (MINIMUM 1 REQUIRED)
                    </h2>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-center border border-dashed border-gold-400/35 rounded-xl p-8 bg-obsidian-950/80">
                        <input
                          id="photos-upload"
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleUploadPhotos}
                          className="hidden"
                        />
                        <label
                          htmlFor="photos-upload"
                          className="flex flex-col items-center gap-2 text-gold-400 hover:text-white cursor-pointer transition-colors"
                        >
                          <FaPlus className="text-2xl" />
                          <span className="text-xs font-semibold tracking-widest uppercase">SELECT PHOTOS</span>
                        </label>
                      </div>

                      {/* Photo Previews */}
                      {photoPreviews.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                          {photoPreviews.map((preview, index) => (
                            <div
                              key={index}
                              className="relative aspect-video rounded-lg overflow-hidden border border-gold-400/25"
                            >
                              <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(index)}
                                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                              >
                                <FaTrash className="text-[10px]" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="gold-glow-button px-6 py-2.5 rounded-lg text-xs font-cinzel tracking-wider"
                    >
                      BACK
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="gold-glow-button px-6 py-2.5 rounded-lg text-xs font-cinzel tracking-wider"
                    >
                      NEXT: NARRATIVE
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Details Description & Price */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-6"
                >
                  <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                    <img src="/assets/resort_sanctuary.jpg" className="w-full h-full object-cover opacity-80" alt="Sanctuary Narrative Banner" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">Sanctuary Name / Title</label>
                    <input
                      type="text"
                      name="title"
                      placeholder="e.g. Overwater Bungalow Sunset Paradise"
                      value={formDescription.title}
                      onChange={handleChangeDescription}
                      required
                      className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">Bespoke Description</label>
                    <textarea
                      name="description"
                      placeholder="Write an elegant, detailed description of your luxury suite, activities, and views..."
                      value={formDescription.description}
                      onChange={handleChangeDescription}
                      required
                      rows={5}
                      className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">Highlight Amenity Title</label>
                      <input
                        type="text"
                        name="highlight"
                        placeholder="e.g. Private Lagoon Deck"
                        value={formDescription.highlight}
                        onChange={handleChangeDescription}
                        required
                        className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">Highlight Description</label>
                      <input
                        type="text"
                        name="highlightDesc"
                        placeholder="e.g. Direct glass panel floor views into the coral gardens below."
                        value={formDescription.highlightDesc}
                        onChange={handleChangeDescription}
                        required
                        className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-3 text-xs text-gray-300 outline-none w-full"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 max-w-xs">
                    <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">Rate Per Night ($)</label>
                    <div className="flex items-center bg-obsidian-950 border border-gold-400/20 rounded-lg px-3 py-1">
                      <span className="text-gold-400 font-semibold mr-2">$</span>
                      <input
                        type="number"
                        name="price"
                        min="1"
                        value={formDescription.price}
                        onChange={handleChangeDescription}
                        required
                        className="bg-transparent text-gray-200 outline-none w-full text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="gold-glow-button px-6 py-2.5 rounded-lg text-xs font-cinzel tracking-wider"
                    >
                      BACK
                    </button>
                    <button
                      type="submit"
                      disabled={publishing}
                      className="gold-glow-button px-8 py-3 rounded-lg text-xs font-cinzel font-semibold tracking-[0.2em] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                    >
                      {publishing ? "PUBLISHING..." : "PUBLISH SANCTUARY"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
