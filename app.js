
"use strict";

/* =========================================
   DOGO DulaZpot - Main Application
   ========================================= */

const DOGS = [
  {
    id: "german-shepherd",
    name: "German Shepherd",
    si: "ජර්මන් ෂෙපර්ඩ්",
    country: "Germany",
    climate: "Adaptable",
    size: "Large",
    lifespan: "9–13 years",
    temperament: "Loyal, confident, intelligent",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/German_Shepherd_Dog.jpg",
    wiki: "https://en.wikipedia.org/wiki/German_Shepherd",
    description: "A versatile working dog known for intelligence, loyalty and courage.",
    descriptionSi: "බුද්ධිය, විශ්වාසවන්තභාවය සහ ධෛර්යය නිසා ප්‍රසිද්ධ වැඩකාරී සුනඛ වර්ගයකි.",
    history: "The German Shepherd was developed in Germany in the late 19th century, mainly for herding and working duties.",
    historySi: "19 වන සියවසේ අගභාගයේදී ජර්මනියේදී ප්‍රධාන වශයෙන් බැටළුවන් රැකබලා ගැනීම සහ වැඩකටයුතු සඳහා මෙම වර්ගය සංවර්ධනය කරන ලදී.",
    care: "Needs daily exercise, mental stimulation, regular brushing and consistent training.",
    careSi: "දිනපතා ව්‍යායාම, මානසික ක්‍රියාකාරකම්, ලොම් පීරීම සහ නිරන්තර පුහුණුව අවශ්‍ය වේ.",
    feeding: "Feed a complete, balanced diet suitable for the dog's age, size and activity level. Ask a veterinarian for individual portions.",
    feedingSi: "වයස, ප්‍රමාණය සහ ක්‍රියාශීලීත්වයට ගැළපෙන පෝෂ්‍යදායී සමබර ආහාර ලබාදෙන්න. ප්‍රමාණය පිළිබඳ පශු වෛද්‍ය උපදෙස් ලබාගන්න.",
    training: "Responds well to reward-based training, early socialisation and structured activities.",
    trainingSi: "ප්‍රශංසා සහ ත්‍යාග මත පදනම් වූ පුහුණුව, කුඩා කාලයේ සිට සමාජගත කිරීම සහ සැලසුම් කළ ක්‍රියාකාරකම්වලට හොඳින් ප්‍රතිචාර දක්වයි.",
    colours: "Black and tan, sable, black, and other recognised coat patterns."
  },
  {
    id: "siberian-husky",
    name: "Siberian Husky",
    si: "සයිබීරියන් හස්කි",
    country: "Russia",
    climate: "Cold",
    size: "Medium",
    lifespan: "12–14 years",
    temperament: "Friendly, energetic, independent",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Siberian_Husky.jpg",
    wiki: "https://en.wikipedia.org/wiki/Siberian_Husky",
    description: "An energetic northern sled dog with a thick double coat.",
    descriptionSi: "ඝන ලොම් තට්ටු දෙකක් සහිත, ශක්තියෙන් පිරි උතුරු ප්‍රදේශවල sled සුනඛ වර්ගයකි.",
    history: "Developed by the Chukchi people of northeastern Siberia for sled pulling and companionship.",
    historySi: "ඊසානදිග සයිබීරියාවේ චුක්චි ජනතාව විසින් sled ඇදීම සහ සහකාර සතෙකු ලෙස භාවිතයට සංවර්ධනය කරන ලදී.",
    care: "Needs plenty of exercise, secure fencing and frequent brushing, especially during seasonal shedding.",
    careSi: "බොහෝ ව්‍යායාම, ආරක්ෂිත වැටක් සහ විශේෂයෙන් ලොම් හැලෙන කාලවලදී නිතර පීරීම අවශ්‍ය වේ.",
    feeding: "Provide balanced food and adjust portions to activity level. Keep fresh water available.",
    feedingSi: "ක්‍රියාශීලීත්වයට ගැළපෙන සමබර ආහාර ලබාදෙන්න. සෑම විටම පිරිසිදු ජලය තබන්න.",
    training: "Early socialisation and patient, consistent reward-based training are important.",
    trainingSi: "කුඩා කාලයේ සිට සමාජගත කිරීම සහ ඉවසීමෙන් යුතුව නිරන්තර ත්‍යාග මත පදනම් වූ පුහුණුව වැදගත් වේ.",
    colours: "Many coat colours and patterns, including black, grey, red and white."
  },
  {
    id: "golden-retriever",
    name: "Golden Retriever",
    si: "ගෝල්ඩන් රිට්‍රීවර්",
    country: "Scotland",
    climate: "Adaptable",
    size: "Large",
    lifespan: "10–12 years",
    temperament: "Friendly, gentle, intelligent",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Retriever_Carlos.jpg",
    wiki: "https://en.wikipedia.org/wiki/Golden_Retriever",
    description: "A popular companion and sporting dog with a friendly nature.",
    descriptionSi: "මිත්‍රශීලී ගතිගුණ සහිත ජනප්‍රිය සහකාර සහ ක්‍රීඩා සුනඛ වර්ගයකි.",
    history: "Developed in Scotland during the 19th century as a retrieving dog for hunting.",
    historySi: "19 වන සියවසේදී ස්කොට්ලන්තයේ දඩයම් කිරීමේදී දඩයම් කළ සතුන් නැවත ගෙන ඒම සඳහා සංවර්ධනය කරන ලදී.",
    care: "Needs daily activity, regular coat care, ear checks and family interaction.",
    careSi: "දිනපතා ක්‍රියාකාරකම්, ලොම් රැකවරණය, කන් පරීක්ෂා කිරීම සහ පවුලේ අය සමඟ කාලය ගත කිරීම අවශ්‍ය වේ.",
    feeding: "Use a balanced diet and monitor body condition to help prevent excess weight.",
    feedingSi: "සමබර ආහාර ලබාදී ශරීර බර පාලනය කරන්න. අධික බර වැඩිවීම වළක්වන්න.",
    training: "Usually eager to learn. Positive reinforcement and early socialisation work well.",
    trainingSi: "සාමාන්‍යයෙන් ඉගෙනීමට කැමතියි. ධනාත්මක ත්‍යාග සහ කුඩා කාලයේ සිට සමාජගත කිරීම ප්‍රයෝජනවත් වේ.",
    colours: "Cream, golden and darker golden shades."
  },
  {
    id: "shiba-inu",
    name: "Shiba Inu",
    si: "ෂිබා ඉනු",
    country: "Japan",
    climate: "Adaptable",
    size: "Small–Medium",
    lifespan: "13–16 years",
    temperament: "Alert, independent, spirited",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shiba_Inu.jpg",
    wiki: "https://en.wikipedia.org/wiki/Shiba_Inu",
    description: "A small Japanese breed known for its alert expression and independent personality.",
    descriptionSi: "අවධානයෙන් සිටින පෙනුම සහ ස්වාධීන ගතිගුණ නිසා ප්‍රසිද්ධ ජපන් සුනඛ වර්ගයකි.",
    history: "An ancient Japanese hunting breed traditionally used in mountainous regions.",
    historySi: "කඳුකර ප්‍රදේශවල දඩයම් කිරීම සඳහා භාවිත කළ පුරාණ ජපන් සුනඛ වර්ගයකි.",
    care: "Needs regular exercise, brushing and secure outdoor spaces.",
    careSi: "නිරන්තර ව්‍යායාම, ලොම් පීරීම සහ ආරක්ෂිත එළිමහන් පරිසරයක් අවශ්‍ය වේ.",
    feeding: "Choose a complete diet suited to age and activity. Avoid excessive treats.",
    feedingSi: "වයසට සහ ක්‍රියාශීලීත්වයට ගැළපෙන සම්පූර්ණ ආහාර ලබාදෙන්න. අධික ත්‍යාග ආහාර වළක්වන්න.",
    training: "Patient, consistent training and early socialisation are recommended.",
    trainingSi: "ඉවසීමෙන් යුතු නිරන්තර පුහුණුව සහ කුඩා කාලයේ සිට සමාජගත කිරීම නිර්දේශ කෙරේ.",
    colours: "Red, black and tan, sesame, and cream."
  },
  {
    id: "chihuahua",
    name: "Chihuahua",
    si: "චිහුවාහුවා",
    country: "Mexico",
    climate: "Warm",
    size: "Toy",
    lifespan: "14–16 years",
    temperament: "Alert, devoted, lively",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chihuahua1_bvdb.jpg",
    wiki: "https://en.wikipedia.org/wiki/Chihuahua_(dog)",
    description: "One of the smallest recognised dog breeds, with a lively personality.",
    descriptionSi: "කුඩාම පිළිගත් සුනඛ වර්ග අතරින් එකක් වන අතර ක්‍රියාශීලී ගතිගුණ ඇත.",
    history: "Named after the Mexican state of Chihuahua. Its history is associated with older dogs of the region.",
    historySi: "මෙක්සිකෝවේ චිහුවාහුවා ප්‍රාන්තය අනුව නම් කර ඇත. එහි ඉතිහාසය එම ප්‍රදේශයේ පැරණි සුනඛයන් සමඟ සම්බන්ධ වේ.",
    care: "Handle gently, protect from cold and provide dental care and supervised exercise.",
    careSi: "ප්‍රවේශමෙන් හැසිරවීම, සීතලෙන් ආරක්ෂා කිරීම, දත් රැකවරණය සහ අධීක්ෂණය යටතේ ව්‍යායාම අවශ්‍ය වේ.",
    feeding: "Small, measured meals of suitable complete dog food are generally appropriate.",
    feedingSi: "සුදුසු සම්පූර්ණ සුනඛ ආහාර කුඩා ප්‍රමාණවලින් මැන ලබාදීම සුදුසුය.",
    training: "Early socialisation and gentle, reward-based training help build confidence.",
    trainingSi: "කුඩා කාලයේ සිට සමාජගත කිරීම සහ මෘදු ත්‍යාග මත පදනම් වූ පුහුණුව විශ්වාසය ගොඩනඟයි.",
    colours: "Many colours and combinations, including fawn, black, white and chocolate."
  },
  {
    id: "samoyed",
    name: "Samoyed",
    si: "සමොයිඩ්",
    country: "Russia",
    climate: "Cold",
    size: "Medium",
    lifespan: "12–14 years",
    temperament: "Friendly, gentle, lively",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samoyed_dog.jpg",
    wiki: "https://en.wikipedia.org/wiki/Samoyed_(dog)",
    description: "A fluffy northern working dog famous for its white coat and smiling expression.",
    descriptionSi: "සුදු පැහැති ඝන ලොම් සහ සිනහවක් වැනි පෙනුම නිසා ප්‍රසිද්ධ උතුරු ප්‍රදේශවල වැඩකාරී සුනඛයෙකි.",
    history: "Developed by the Samoyedic peoples of Siberia for herding, sled work and companionship.",
    historySi: "සයිබීරියාවේ සමොයිඩික් ජනතාව විසින් සතුන් රැකබලා ගැනීම, sled ඇදීම සහ සහකාර සතෙකු ලෙස සංවර්ධනය කරන ලදී.",
    care: "Requires frequent brushing, exercise and careful heat management in warm climates.",
    careSi: "නිතර ලොම් පීරීම, ව්‍යායාම සහ උණුසුම් දේශගුණයකදී ශරීර උෂ්ණත්වය ගැන සැලකිලිමත් වීම අවශ්‍ය වේ.",
    feeding: "Feed a balanced diet and adjust according to age, health and activity.",
    feedingSi: "වයස, සෞඛ්‍යය සහ ක්‍රියාශීලීත්වය අනුව සමබර ආහාර ලබාදෙන්න.",
    training: "Enjoys company and responds best to positive, engaging training.",
    trainingSi: "මිනිසුන් සමඟ සිටීමට කැමතියි. ධනාත්මක සහ උනන්දුව ඇති කරන පුහුණුවට හොඳින් ප්‍රතිචාර දක්වයි.",
    colours: "White, cream and biscuit."
  },
  {
    id: "basenji",
    name: "Basenji",
    si: "බසෙන්ජි",
    country: "Central Africa",
    climate: "Warm",
    size: "Small–Medium",
    lifespan: "13–14 years",
    temperament: "Alert, curious, independent",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basenji_dog.jpg",
    wiki: "https://en.wikipedia.org/wiki/Basenji",
    description: "An ancient African hunting dog known for its unusual vocalisation.",
    descriptionSi: "අසාමාන්‍ය ශබ්ද නිකුත් කිරීමේ හැකියාව නිසා ප්‍රසිද්ධ පුරාණ අප්‍රිකානු දඩයම් සුනඛයෙකි.",
    history: "A traditional hunting dog from Central Africa, with a long history in the region.",
    historySi: "මධ්‍යම අප්‍රිකාවේ දිගු ඉතිහාසයක් ඇති සාම්ප්‍රදායික දඩයම් සුනඛ වර්ගයකි.",
    care: "Needs daily exercise, enrichment and secure spaces because of its curious nature.",
    careSi: "කුතුහලයෙන් පිරුණු ගතිගුණ නිසා දිනපතා ව්‍යායාම, මානසික ක්‍රියාකාරකම් සහ ආරක්ෂිත පරිසරයක් අවශ්‍ය වේ.",
    feeding: "Provide a nutritionally complete diet appropriate for its life stage.",
    feedingSi: "ජීවන අවධියට ගැළපෙන පෝෂ්‍යදායී සම්පූර්ණ ආහාර ලබාදෙන්න.",
    training: "Use patient, varied reward-based training and early socialisation.",
    trainingSi: "ඉවසීමෙන් යුතු විවිධ ත්‍යාග මත පදනම් වූ පුහුණුව සහ මුල් අවධියේ සමාජගත කිරීම යොදාගන්න.",
    colours: "Red and white, black and white, brindle and other recognised patterns."
  },
  {
    id: "australian-cattle-dog",
    name: "Australian Cattle Dog",
    si: "ඕස්ට්‍රේලියානු කැටල් ඩෝග්",
    country: "Australia",
    climate: "Warm",
    size: "Medium",
    lifespan: "12–16 years",
    temperament: "Alert, intelligent, active",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Cattle_Dog.jpg",
    wiki: "https://en.wikipedia.org/wiki/Australian_Cattle_Dog",
    description: "A hardworking herding dog bred to move cattle over long distances.",
    descriptionSi: "දිගු දුරවල් හරහා ගවයන් රැගෙන යාම සඳහා බෝ කරන ලද ක්‍රියාශීලී වැඩකාරී සුනඛයෙකි.",
    history: "Developed in Australia to help manage cattle across large properties.",
    historySi: "විශාල ගොවිපළවල ගවයන් පාලනය කිරීමට ඕස්ට්‍රේලියාවේදී සංවර්ධනය කරන ලදී.",
    care: "Needs substantial daily exercise, training and activities that challenge the mind.",
    careSi: "දිනපතා ප්‍රමාණවත් ව්‍යායාම, පුහුණුව සහ මනසට අභියෝග කරන ක්‍රියාකාරකම් අවශ්‍ය වේ.",
    feeding: "Provide balanced food based on age, body condition and high activity needs.",
    feedingSi: "වයස, ශරීර තත්ත්වය සහ ක්‍රියාශීලීත්වය අනුව සමබර ආහාර ලබාදෙන්න.",
    training: "Early training, socialisation and consistent routines are important.",
    trainingSi: "මුල් අවධියේ පුහුණුව, සමාජගත කිරීම සහ නිරන්තර දෛනික රටාවන් වැදගත් වේ.",
    colours: "Blue, blue mottled, blue speckled and red speckled."
  }
];

const TEXT = {
  en: {
    breeds: "breeds",
    origin: "Origin",
    climate: "Climate",
    size: "Size",
    lifespan: "Lifespan",
    temperament: "Temperament",
    overview: "Overview",
    history: "History",
    care: "Care",
    feeding: "Feeding",
    training: "Training",
    colours: "Coat colours",
    wikipedia: "View photo source on Wikipedia ↗",
    cold: "Cold",
    warm: "Warm",
    adaptable: "Adaptable",
    small: "Small",
    medium: "Medium",
    large: "Large",
    toy: "Toy",
    unknown: "Information coming soon"
  },
  si: {
    breeds: "සුනඛ වර්ග",
    origin: "උපන් රට",
    climate: "දේශගුණය",
    size: "ප්‍රමාණය",
    lifespan: "ආයු කාලය",
    temperament: "ගතිගුණ",
    overview: "හැඳින්වීම",
    history: "ඉතිහාසය",
    care: "රැකවරණය",
    feeding: "ආහාර",
    training: "පුහුණුව",
    colours: "ලොම් වර්ණ",
    wikipedia: "ඡායාරූප මූලාශ්‍රය Wikipedia ↗",
    cold: "සීතල",
    warm: "උණුසුම්",
    adaptable: "වෙනස් දේශගුණයට හැඩගැසිය හැකියි",
    small: "කුඩා",
    medium: "මධ්‍යම",
    large: "විශාල",
    toy: "ඉතා කුඩා",
    unknown: "තොරතුරු ඉදිරියේදී"
  }
};

const $ = (id) => document.getElementById(id);

let currentLanguage = "en";

function getText(key) {
  return TEXT[currentLanguage][key] || key;
}

function getClimateLabel(climate) {
  const key = climate.toLowerCase();
  return getText(key);
}

function getSizeLabel(size) {
  const key = size.toLowerCase();
  return getText(key) || size;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderCountryOptions() {
  const select = $("countryFilter");
  const countries = [...new Set(DOGS.map(dog => dog.country))].sort();

  countries.forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    select.appendChild(option);
  });
}

function getVisibleDogs() {
  const search = $("searchInput").value.trim().toLowerCase();
  const country = $("countryFilter").value;
  const climate = $("climateFilter").value;

  return DOGS.filter(dog => {
    const matchesSearch =
      dog.name.toLowerCase().includes(search) ||
      dog.si.toLowerCase().includes(search) ||
      dog.country.toLowerCase().includes(search);

    const matchesCountry = !country || dog.country === country;
    const matchesClimate = !climate || dog.climate === climate;

    return matchesSearch && matchesCountry && matchesClimate;
  });
}

function renderDogs() {
  const grid = $("breedGrid");
  const visibleDogs = getVisibleDogs();

  grid.innerHTML = "";

  $("resultCount").textContent =
    `${visibleDogs.length} ${getText("breeds")}`;

  $("emptyState").hidden = visibleDogs.length !== 0;

  visibleDogs.forEach(dog => {
    const card = document.createElement("article");
    card.className = "breed-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${dog.name} profile`);

    const name = currentLanguage === "si" ? dog.si : dog.name;
    const description = currentLanguage === "si"
      ? dog.descriptionSi
      : dog.description;

    card.innerHTML = `
      <a class="breed-image-link" href="${dog.wiki}"
         target="_blank" rel="noopener noreferrer"
         aria-label="Open ${escapeHTML(dog.name)} photo source on Wikipedia">
        <img class="breed-image"
             src="${dog.image}"
             alt="${escapeHTML(dog.name)}"
             loading="lazy">
      </a>
      <div class="breed-info">
        <span class="breed-country">${escapeHTML(dog.country)}</span>
        <h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(description)}</p>
        <div class="breed-tags">
          <span class="breed-tag">${escapeHTML(dog.size)}</span>
          <span class="breed-tag">${escapeHTML(getClimateLabel(dog.climate))}</span>
          <span class="breed-tag">${escapeHTML(dog.lifespan)}</span>
        </div>
      </div>
    `;

    card.querySelector(".breed-image").addEventListener("error", function () {
      this.style.display = "none";
    });

    card.addEventListener("click", (event) => {
      if (event.target.closest(".breed-image-link")) return;
      openProfile(dog.id);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        if (event.target === card) {
          event.preventDefault();
          openProfile(dog.id);
        }
      }
    });

    grid.appendChild(card);
  });
}

function openProfile(id) {
  const dog = DOGS.find(item => item.id === id);
  if (!dog) return;

  const name = currentLanguage === "si" ? dog.si : dog.name;
  const description = currentLanguage === "si"
    ? dog.descriptionSi : dog.description;

  const sections = [
    ["overview", description],
    ["history", currentLanguage === "si" ? dog.historySi : dog.history],
    ["care", currentLanguage === "si" ? dog.careSi : dog.care],
    ["feeding", currentLanguage === "si" ? dog.feedingSi : dog.feeding],
    ["training", currentLanguage === "si" ? dog.trainingSi : dog.training],
    ["colours", dog.colours]
  ];

  const content = $("profileContent");

  content.innerHTML = `
    <a class="profile-image-link" href="${dog.wiki}"
       target="_blank" rel="noopener noreferrer">
      <img class="profile-image"
           src="${dog.image}"
           alt="${escapeHTML(name)}">
    </a>

    <p class="profile-country">${escapeHTML(dog.country)}</p>
    <h2 class="profile-title" id="profileTitle">${escapeHTML(name)}</h2>
    <p class="profile-subtitle">${escapeHTML(dog.name)}</p>

    <div class="profile-section">
      <p><strong>${getText("origin")}:</strong> ${escapeHTML(dog.country)}</p>
      <p><strong>${getText("climate")}:</strong> ${escapeHTML(getClimateLabel(dog.climate))}</p>
      <p><strong>${getText("size")}:</strong> ${escapeHTML(getSizeLabel(dog.size))}</p>
      <p><strong>${getText("lifespan")}:</strong> ${escapeHTML(dog.lifespan)}</p>
      <p><strong>${getText("temperament")}:</strong> ${escapeHTML(dog.temperament)}</p>
    </div>

    ${sections.map(([key, value]) => `
      <section class="profile-section">
        <h3>${getText(key)}</h3>
        <p>${escapeHTML(value)}</p>
      </section>
    `).join("")}

    <a class="wiki-link" href="${dog.wiki}"
       target="_blank" rel="noopener noreferrer">
       ${getText("wikipedia")}
    </a>
  `;

  const profileImage = content.querySelector(".profile-image");
  profileImage.addEventListener("error", function () {
    this.style.display = "none";
  });

  $("profileModal").classList.add("open");
  $("profileModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("closeModal").focus();
}

function closeProfile() {
  $("profileModal").classList.remove("open");
  $("profileModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function changeLanguage() {
  currentLanguage = currentLanguage === "en" ? "si" : "en";

  document.querySelectorAll("[data-en][data-si]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  $("languageBtn").textContent =
    currentLanguage === "en" ? "සිංහල" : "English";

  $("searchInput").placeholder =
    currentLanguage === "en"
      ? "Search dog breeds..."
      : "සුනඛ වර්ග සොයන්න...";

  renderDogs();

  if ($("profileModal").classList.contains("open")) {
    const title = $("profileTitle");
    if (title) {
      const dog = DOGS.find(item =>
        item.name === title.textContent || item.si === title.textContent
      );
      if (dog) openProfile(dog.id);
    }
  }
}

function resetFilters() {
  $("searchInput").value = "";
  $("countryFilter").value = "";
  $("climateFilter").value = "";
  renderDogs();
}

function initializeDOGO() {
  const requiredIds = [
    "breedGrid", "searchInput", "countryFilter",
    "climateFilter", "resultCount", "emptyState",
    "resetBtn", "languageBtn", "profileModal",
    "profileContent", "closeModal", "modalBackdrop"
  ];

  const missing = requiredIds.filter(id => !$(id));

  if (missing.length > 0) {
    console.error("DOGO setup error. Missing HTML elements:", missing);
    return;
  }

  renderCountryOptions();
  renderDogs();

  $("searchInput").addEventListener("input", renderDogs);
  $("countryFilter").addEventListener("change", renderDogs);
  $("climateFilter").addEventListener("change", renderDogs);
  $("resetBtn").addEventListener("click", resetFilters);
  $("languageBtn").addEventListener("click", changeLanguage);
  $("closeModal").addEventListener("click", closeProfile);
  $("modalBackdrop").addEventListener("click", closeProfile);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeProfile();
  });

  $("year").textContent = new Date().getFullYear();

  console.log("DOGO DulaZpot loaded successfully.");
}

document.addEventListener("DOMContentLoaded", initializeDOGO);
