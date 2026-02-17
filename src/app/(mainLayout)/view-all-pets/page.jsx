"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import PetCard from "@/app/components/PetCard";

const ViewAllPets = () => {
  const pets = useMemo(
    () => [
      {
        id: "p1",
        name: "Luna",
        type: "Cat",
        breed: "British Shorthair",
        age: "Young",
        location: "Dhaka",
        vaccinated: true,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p2",
        name: "Milo",
        type: "Dog",
        breed: "Golden Retriever",
        age: "Adult",
        location: "Chattogram",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p3",
        name: "Simba",
        type: "Cat",
        breed: "Mixed",
        age: "Kitten",
        location: "Sylhet",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p4",
        name: "Bella",
        type: "Dog",
        breed: "Labrador",
        age: "Young",
        location: "Dhaka",
        vaccinated: true,
        status: "Pending",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p5",
        name: "Oreo",
        type: "Cat",
        breed: "Persian",
        age: "Adult",
        location: "Rajshahi",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p6",
        name: "Rocky",
        type: "Dog",
        breed: "German Shepherd",
        age: "Adult",
        location: "Khulna",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1400&q=80",
      },

      // ✅ Rabbit
      {
        id: "p7",
        name: "Snowy",
        type: "Rabbit",
        breed: "Holland Lop",
        age: "Young",
        location: "Barishal",
        vaccinated: true,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1584553421349-3557474bed79?auto=format&fit=crop&w=1400&q=80",
      },

      // ✅ Parrot
      {
        id: "p8",
        name: "Kiwi",
        type: "Parrot",
        breed: "Macaw",
        age: "Adult",
        location: "Dhaka",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1544923408-75c5cef46f14?auto=format&fit=crop&w=1400&q=80",
      },

      // ✅ Hamster
      {
        id: "p9",
        name: "Peanut",
        type: "Hamster",
        breed: "Syrian Hamster",
        age: "Young",
        location: "Mymensingh",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1400&q=80",
      },

      // ✅ Turtle
      {
        id: "p10",
        name: "Shelly",
        type: "Turtle",
        breed: "Red-eared Slider",
        age: "Adult",
        location: "Khulna",
        vaccinated: false,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1617191518109-b6cb7d429f4d?auto=format&fit=crop&w=1400&q=80",
      },

      // ✅ Fish
      {
        id: "p11",
        name: "Neon",
        type: "Fish",
        breed: "Betta Fish",
        age: "Young",
        location: "Sylhet",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1400&q=80",
      },

      // More Dogs/Cats + Others
      {
        id: "p12",
        name: "Nala",
        type: "Cat",
        breed: "Bengal",
        age: "Young",
        location: "Barishal",
        vaccinated: true,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p13",
        name: "Charlie",
        type: "Dog",
        breed: "Mixed",
        age: "Puppy",
        location: "Mymensingh",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p14",
        name: "Coco",
        type: "Parrot",
        breed: "Cockatiel",
        age: "Young",
        location: "Rajshahi",
        vaccinated: false,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p15",
        name: "Max",
        type: "Dog",
        breed: "Husky",
        age: "Young",
        location: "Dhaka",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p16",
        name: "Misty",
        type: "Cat",
        breed: "Siamese",
        age: "Adult",
        location: "Chattogram",
        vaccinated: true,
        status: "Pending",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p17",
        name: "Bubbles",
        type: "Fish",
        breed: "Goldfish",
        age: "Young",
        location: "Dhaka",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p18",
        name: "Thumper",
        type: "Rabbit",
        breed: "Angora Rabbit",
        age: "Adult",
        location: "Sylhet",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p19",
        name: "Daisy",
        type: "Dog",
        breed: "Beagle",
        age: "Adult",
        location: "Rajshahi",
        vaccinated: true,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1619983081563-430f63602796?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p20",
        name: "Shadow",
        type: "Cat",
        breed: "Maine Coon",
        age: "Adult",
        location: "Khulna",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p21",
        name: "Nibbles",
        type: "Hamster",
        breed: "Dwarf Hamster",
        age: "Young",
        location: "Chattogram",
        vaccinated: false,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1543946603-0f2a3fdfaf7a?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p22",
        name: "Rex",
        type: "Dog",
        breed: "Doberman",
        age: "Adult",
        location: "Dhaka",
        vaccinated: true,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p23",
        name: "Lily",
        type: "Cat",
        breed: "Ragdoll",
        age: "Young",
        location: "Sylhet",
        vaccinated: true,
        status: "Available",
        gender: "Female",
        image:
          "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "p24",
        name: "Spike",
        type: "Turtle",
        breed: "Box Turtle",
        age: "Adult",
        location: "Barishal",
        vaccinated: false,
        status: "Available",
        gender: "Male",
        image:
          "https://images.unsplash.com/photo-1603026932853-9a4f96a1b9b0?auto=format&fit=crop&w=1400&q=80",
      },
    ],
    [],
  );

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [age, setAge] = useState("All");
  const [location, setLocation] = useState("All");
  const [vaccinated, setVaccinated] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return pets.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.breed.toLowerCase().includes(q);

      const matchesType = type === "All" || p.type === type;
      const matchesAge = age === "All" || p.age === age;
      const matchesLocation = location === "All" || p.location === location;

      const matchesVax =
        vaccinated === "All" ||
        (vaccinated === "Yes" ? p.vaccinated : !p.vaccinated);

      return (
        matchesQuery &&
        matchesType &&
        matchesAge &&
        matchesLocation &&
        matchesVax
      );
    });
  }, [pets, query, type, age, location, vaccinated]);

  const petTypes = [
    "All",
    "Dog",
    "Cat",
    "Rabbit",
    "Parrot",
    "Hamster",
    "Turtle",
    "Fish",
  ];

  const petAges = ["All", "Puppy", "Kitten", "Young", "Adult"];

  const locations = [
    "All",
    "Dhaka",
    "Chattogram",
    "Sylhet",
    "Rajshahi",
    "Khulna",
    "Barishal",
    "Mymensingh",
  ];

  return (
    <section className="relative overflow-hidden">
      {/* background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/12 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/12 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] overflow-hidden">
          <div className="border-b border-border px-4 sm:px-6 py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-primary">
                  EXPLORE PETS
                </p>
                <h1 className="mt-2 text-[clamp(22px,3vw,34px)] font-bold text-foreground leading-tight">
                  Find your forever companion today
                </h1>
                <p className="mt-2 text-sm sm:text-base text-muted">
                  Browse verified pets including dogs, cats, rabbits, birds, and
                  more.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Trusted shelters • Verified listings
              </span>
            </div>
          </div>

          {/* Search + Filters */}
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Search */}
              <div className="lg:col-span-5">
                <label className="block">
                  {/* <span className="text-sm font-medium text-foreground">
                    Search
                  </span> */}
                  <div className="mt-15 flex items-center gap-2 rounded-2xl border border-border bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-accent/35">
                    <Search className="h-4 w-4 text-muted shrink-0  " />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by name or breed..."
                      className="w-full bg-transparent text-foreground placeholder:text-muted outline-none min-w-0"
                    />
                  </div>
                </label>
              </div>

              {/* Filters */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <p className="text-sm font-semibold tracking-wide">Filters</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Select
                    label="Type"
                    value={type}
                    onChange={setType}
                    options={petTypes}
                  />
                  <Select
                    label="Age"
                    value={age}
                    onChange={setAge}
                    options={petAges}
                  />
                  <Select
                    label="Location"
                    value={location}
                    onChange={setLocation}
                    options={locations}
                  />
                  <Select
                    label="Vaccinated"
                    value={vaccinated}
                    onChange={setVaccinated}
                    options={["All", "Yes", "No"]}
                  />
                </div>
              </div>
            </div>

            {/* Result bar */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-sm text-muted">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                pets
              </p>

              <button
                onClick={() => {
                  setQuery("");
                  setType("All");
                  setAge("All");
                  setLocation("All");
                  setVaccinated("All");
                }}
                className="w-full sm:w-auto rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:bg-surface-2 transition"
              >
                Reset filters
              </button>
            </div>
          </div>
        </div>

        {/* ✅ Pet grid now uses PetCard component */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-3xl border border-border bg-surface p-8 text-center">
            <p className="text-foreground font-semibold">No pets found</p>
            <p className="text-sm text-muted mt-2">
              Try changing your filters or search with a different keyword.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

const Select = ({ label, value, onChange, options }) => {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-2xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/35"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
};

export default ViewAllPets;
