
"use strict";

/* =========================================
   DOGO DulaZpot
   APP ENGINE - VERSION 1.1
========================================= */

const DOGS = [
{
id:"german-shepherd",
name:"German Shepherd",
si:"ජර්මන් ෂෙපර්ඩ්",
country:"Germany",
climate:"Temperate",
size:"Large",
lifespan:"9–13 years",
weight:"22–40 kg",
height:"55–65 cm",
colors:"Black & Tan, Sable, Black",
coat:"Double coat",
temperament:"Intelligent, Loyal, Confident",
group:"Herding",
wiki:"German_Shepherd",
origin:"Germany",
history:"Developed in Germany during the late 19th century from herding dogs. It became one of the world's most recognised working breeds.",
historySi:"19 වන සියවසේ අගභාගයේදී ජර්මනියේ බැටළුවන් පාලනය සඳහා භාවිත වූ සුනඛයන්ගෙන් සංවර්ධනය කරන ලදී. අද ලෝකයේ ප්‍රසිද්ධම සේවා සුනඛ වර්ග අතරට අයත් වේ.",
care:"Daily exercise, regular brushing, social interaction and veterinary checkups are important.",
careSi:"දිනපතා ව්‍යායාම, ලොම් පීරීම, සමාජ ඇසුර සහ නිරන්තර පශු වෛද්‍ය පරීක්ෂණ අවශ්‍ය වේ.",
food:"Feed complete balanced dog food appropriate for age, weight and activity. Provide clean water.",
foodSi:"වයස, බර සහ ක්‍රියාකාරීත්වයට ගැළපෙන සමබර සුනඛ ආහාර ලබාදෙන්න. පිරිසිදු ජලය නිතර තබන්න.",
training:"Early socialisation and consistent reward-based training are recommended.",
trainingSi:"කුඩා කාලයේ සිට සමාජගත කිරීම සහ ත්‍යාග මත පදනම් වූ පුහුණුව සුදුසුය.",
health:"Hip dysplasia, elbow dysplasia and some inherited conditions may occur.",
healthSi:"උකුල් සහ වැලමිට සන්ධි ගැටලු ඇතුළු ඇතැම් පරම්පරාගත රෝග ඇතිවිය හැකිය.",
climateNote:"Adaptable to different climates with suitable shelter, water and temperature management.",
climateNoteSi:"සුදුසු නවාතැන්, ජලය සහ උෂ්ණත්ව පාලනය සමඟ විවිධ දේශගුණවල ඇතිකරන්න පුළුවන්.",
countries:"Many countries, subject to local laws and welfare requirements."
},

{
id:"siberian-husky",
name:"Siberian Husky",
si:"සයිබීරියන් හස්කි",
country:"Russia",
climate:"Cold",
size:"Medium",
lifespan:"12–14 years",
weight:"16–27 kg",
height:"50–60 cm",
colors:"Black, Grey, Red, Agouti, White",
coat:"Thick double coat",
temperament:"Friendly, Energetic, Independent",
group:"Working",
wiki:"Siberian_Husky",
origin:"Siberia, Russia",
history:"Developed by the Chukchi people of northeastern Siberia. Traditionally used for sled pulling and long-distance travel in cold environments.",
historySi:"ඊසානදිග සයිබීරියාවේ චුක්චි ජනතාව විසින් සංවර්ධනය කරන ලදී. සීතල පරිසරවල හිම කරත්ත ඇදීම සහ දිගු දුර ගමන් සඳහා භාවිතා කරන ලදී.",
care:"Needs extensive daily exercise, regular coat care and protection from overheating.",
careSi:"දිනපතා වැඩි ව්‍යායාම, ලොම් රැකවරණය සහ අධික උෂ්ණත්වයෙන් ආරක්ෂාව අවශ්‍යය.",
food:"Provide balanced food suitable for its age and activity. Avoid excessive feeding.",
foodSi:"වයස සහ ක්‍රියාකාරීත්වයට ගැළපෙන සමබර ආහාර ලබාදෙන්න. අධික ලෙස ආහාර ලබාදීමෙන් වළකින්න.",
training:"Patient reward-based training and early socialisation are important.",
trainingSi:"ඉවසීමෙන් කරන ත්‍යාග මත පදනම් වූ පුහුණුව සහ මුල් සමාජගත කිරීම වැදගත්ය.",
health:"Eye conditions and hip problems may occur in some dogs.",
healthSi:"ඇතැම් සුනඛයන්ට ඇස් ආශ්‍රිත රෝග සහ උකුල් සන්ධි ගැටලු ඇතිවිය හැකිය.",
climateNote:"Naturally suited to cold climates. Hot environments require shade, cooling and careful exercise scheduling.",
climateNoteSi:"ස්වභාවයෙන්ම සීතල පරිසරයට ගැළපේ. උණුසුම් පරිසරවල සෙවණ, සිසිලස සහ සුදුසු වේලාවට ව්‍යායාම අවශ්‍යය.",
countries:"Can be kept in many countries with appropriate climate management and welfare."
},

{
id:"golden-retriever",
name:"Golden Retriever",
si:"ගෝල්ඩන් රිට්‍රීවර්",
country:"Scotland",
climate:"Temperate",
size:"Large",
lifespan:"10–12 years",
weight:"25–34 kg",
height:"51–61 cm",
colors:"Dark Golden, Golden, Cream",
coat:"Dense double coat",
temperament:"Friendly, Intelligent, Gentle",
group:"Sporting",
wiki:"Golden_Retriever",
origin:"Scotland, United Kingdom",
history:"Developed in Scotland during the 19th century as a retrieving hunting dog.",
historySi:"19 වන සියවසේදී ස්කොට්ලන්තයේ දඩයම් කරන ලද සතුන් නැවත රැගෙන ඒම සඳහා සංවර්ධනය කරන ලදී.",
care:"Daily activity, brushing, ear cleaning and regular veterinary care are important.",
careSi:"දිනපතා ක්‍රියාකාරකම්, ලොම් පීරීම, කන් පිරිසිදු කිරීම සහ වෛද්‍ය රැකවරණය අවශ්‍යය.",
food:"Balanced measured meals help maintain a healthy body weight.",
foodSi:"මැනගත් සමබර ආහාර ලබාදීමෙන් සෞඛ්‍ය සම්පන්න බරක් පවත්වාගත හැකිය.",
training:"Generally responsive to positive reinforcement and early socialisation.",
trainingSi:"ධනාත්මක ත්‍යාග මත පදනම් වූ පුහුණුවට හොඳින් ප්‍රතිචාර දක්වයි.",
health:"Some lines have increased risks of cancer, joint and heart conditions.",
healthSi:"ඇතැම් පරම්පරාවල පිළිකා, සන්ධි සහ හෘද රෝග අවදානම වැඩිය.",
climateNote:"Can adapt to several climates with shade, water and exercise adjustments.",
climateNoteSi:"සෙවණ, ජලය සහ සුදුසු ව්‍යායාම සමඟ විවිධ දේශගුණවල ජීවත් විය හැකිය.",
countries:"Widely kept internationally, subject to local rules."
},

{
id:"shiba-inu",
name:"Shiba Inu",
si:"ෂිබා ඉනු",
country:"Japan",
climate:"Temperate",
size:"Small–Medium",
lifespan:"13–16 years",
weight:"7–11 kg",
height:"34–42 cm",
colors:"Red, Black and Tan, Sesame, Cream",
coat:"Double coat",
temperament:"Alert, Independent, Confident",
group:"Non-Sporting",
wiki:"Shiba_Inu",
origin:"Japan",
history:"An ancient Japanese breed traditionally used for hunting small game in mountainous regions.",
historySi:"ජපානයේ කඳුකර ප්‍රදේශවල කුඩා සතුන් දඩයම් කිරීම සඳහා අතීතයේ සිට භාවිත වූ සුනඛ වර්ගයකි.",
care:"Needs regular exercise, brushing, socialisation and secure outdoor spaces.",
careSi:"නිරන්තර ව්‍යායාම, ලොම් පීරීම, සමාජගත කිරීම සහ ආරක්ෂිත පරිසරයක් අවශ්‍යය.",
food:"Provide balanced food suitable for age, size and activity.",
foodSi:"වයස, ප්‍රමාණය සහ ක්‍රියාකාරීත්වයට ගැළපෙන සමබර ආහාර ලබාදෙන්න.",
training:"Patient, consistent training and early socialisation are useful.",
trainingSi:"ඉවසීමෙන් නිරන්තර පුහුණුව සහ මුල් සමාජගත කිරීම වැදගත්ය.",
health:"Allergies and some eye and joint conditions may occur.",
healthSi:"අසාත්මිකතා සහ ඇතැම් ඇස් හා සන්ධි ගැටලු ඇතිවිය හැකිය.",
climateNote:"Can adapt to different environments with appropriate shelter.",
climateNoteSi:"සුදුසු නවාතැන් සමඟ විවිධ පරිසරවලට හැඩගැසිය හැකිය.",
countries:"Kept internationally where local animal regulations allow."
},

{
id:"chihuahua",
name:"Chihuahua",
si:"චිහුවාහුවා",
country:"Mexico",
climate:"Warm",
size:"Toy",
lifespan:"14–16 years",
weight:"1.5–3 kg",
height:"15–23 cm",
colors:"Many colours and patterns",
coat:"Smooth or long coat",
temperament:"Alert, Loyal, Lively",
group:"Toy",
wiki:"Chihuahua_(dog)",
origin:"Mexico",
history:"Named after the Mexican state of Chihuahua and associated with ancient Mexican dog traditions.",
historySi:"මෙක්සිකෝවේ චිහුවාහුවා ප්‍රාන්තය අනුව නම ලැබී ඇත. මෙක්සිකෝවේ පැරණි සුනඛ සම්ප්‍රදායන් සමඟ සම්බන්ධ වේ.",
care:"Handle gently, provide dental care and protect from extreme temperatures.",
careSi:"සැලකිල්ලෙන් හසුරුවන්න. දත් රැකවරණය ලබාදෙන්න. අධික උෂ්ණත්වයෙන් ආරක්ෂා කරන්න.",
food:"Use balanced small-breed food in appropriate portions.",
foodSi:"කුඩා සුනඛ වර්ග සඳහා සුදුසු සමබර ආහාර ලබාදෙන්න.",
training:"Gentle consistent training and early socialisation are beneficial.",
trainingSi:"මෘදු නිරන්තර පුහුණුව සහ මුල් සමාජගත කිරීම වැදගත්ය.",
health:"Dental disease, patellar luxation and some heart conditions may occur.",
healthSi:"දන්ත රෝග, දණහිස් සන්ධි ගැටලු සහ ඇතැම් හෘද රෝග ඇතිවිය හැකිය.",
climateNote:"Needs protection from both cold and excessive heat.",
climateNoteSi:"අධික සීතලෙන් සහ උණුසුමෙන් ආරක්ෂා කළ යුතුය.",
countries:"Can be kept in many countries with suitable care."
},

{
id:"samoyed",
name:"Samoyed",
si:"සමොයේඩ්",
country:"Russia",
climate:"Cold",
size:"Medium–Large",
lifespan:"12–14 years",
weight:"16–30 kg",
height:"48–60 cm",
colors:"White, Cream, Biscuit",
coat:"Thick double coat",
temperament:"Friendly, Sociable, Active",
group:"Working",
wiki:"Samoyed_(dog)",
origin:"Siberia, Russia",
history:"Developed by the Samoyedic peoples of Siberia for herding, sled pulling and companionship.",
historySi:"සයිබීරියාවේ සමොයේඩික් ජනතාව විසින් රින්ඩියර් සතුන් පාලනය, කරත්ත ඇදීම සහ සහකාර සතෙකු ලෙස ඇතිකරන ලදී.",
care:"Frequent grooming, exercise and careful temperature management are essential.",
careSi:"නිතර ලොම් පීරීම, ව්‍යායාම සහ උෂ්ණත්ව පාලනය අවශ්‍යය.",
food:"Balanced food suitable for its size, age and activity.",
foodSi:"ශරීර ප්‍රමාණය, වයස සහ ක්‍රියාකාරීත්වයට ගැළපෙන සමබර ආහාර ලබාදෙන්න.",
training:"Reward-based training and early socialisation are recommended.",
trainingSi:"ත්‍යාග මත පදනම් වූ පුහුණුව සහ මුල් සමාජගත කිරීම සුදුසුය.",
health:"Some inherited eye, heart and kidney conditions may occur.",
healthSi:"ඇතැම් පරම්පරාගත ඇස්, හෘද සහ වකුගඩු රෝග ඇතිවිය හැකිය.",
climateNote:"Best suited to cooler environments. Hot climates require additional care.",
climateNoteSi:"සිසිල් පරිසර වඩාත් සුදුසුය. උණුසුම් පරිසරවල අමතර රැකවරණය අවශ්‍යය.",
countries:"Can be kept internationally with suitable climate management."
},

{
id:"basenji",
name:"Basenji",
si:"බසෙන්ජි",
country:"Democratic Republic of the Congo",
climate:"Warm",
size:"Small–Medium",
lifespan:"13–14 years",
weight:"9–11 kg",
height:"40–43 cm",
colors:"Chestnut, Black, Brindle, Tricolour",
coat:"Short fine coat",
temperament:"Alert, Independent, Curious",
group:"Hound",
wiki:"Basenji",
origin:"Central Africa",
history:"An ancient African hunting dog associated with the Congo region.",
historySi:"කොංගෝ ප්‍රදේශය සමඟ දිගු ඉතිහාසයක් ඇති පැරණි අප්‍රිකානු දඩයම් සුනඛ වර්ගයකි.",
care:"Needs regular exercise, secure fencing and mental activities.",
careSi:"නිරන්තර ව්‍යායාම, ආරක්ෂිත වැටක් සහ මානසික ක්‍රියාකාරකම් අවශ්‍යය.",
food:"Balanced meals suitable for age and activity.",
foodSi:"වයස සහ ක්‍රියාකාරීත්වයට ගැළපෙන සමබර ආහාර ලබාදෙන්න.",
training:"Patient reward-based training and early socialisation.",
trainingSi:"ඉවසීමෙන් කරන ත්‍යාග මත පදනම් වූ පුහුණුව සහ සමාජගත කිරීම වැදගත්ය.",
health:"Fanconi syndrome and certain eye conditions are recognised concerns.",
healthSi:"Fanconi syndrome සහ ඇතැම් ඇස් රෝග පිළිබඳ සැලකිලිමත් විය යුතුය.",
climateNote:"Its short coat can suit warmer conditions, but shade and fresh water are essential.",
climateNoteSi:"කෙටි ලොම් උණුසුම් පරිසරයට ගැළපෙන නමුත් සෙවණ සහ පිරිසිදු ජලය අත්‍යවශ්‍යය.",
countries:"Can be kept in different countries with appropriate welfare."
},

{
id:"australian-cattle-dog",
name:"Australian Cattle Dog",
si:"ඔස්ට්‍රේලියානු කැටල් ඩෝග්",
country:"Australia",
climate:"Adaptable",
size:"Medium",
lifespan:"12–16 years",
weight:"15–22 kg",
height:"43–51 cm",
colors:"Blue, Blue Mottled, Red Speckle",
coat:"Short dense double coat",
temperament:"Alert, Intelligent, Energetic",
group:"Herding",
wiki:"Australian_Cattle_Dog",
origin:"Australia",
history:"Developed in Australia to move cattle across large ranches and challenging terrain.",
historySi:"විශාල ගොවිපළවල සහ අසීරු භූමිවල ගවයන් පාලනය කිරීම සඳහා ඔස්ට්‍රේලියාවේ සංවර්ධනය කරන ලදී.",
care:"Requires substantial exercise, mental challenges and regular grooming.",
careSi:"වැඩි ව්‍යායාම, මානසික අභියෝග සහ නිරන්තර ලොම් රැකවරණය අවශ්‍යය.",
food:"Balanced nutrition appropriate for an active dog.",
foodSi:"ක්‍රියාශීලී සුනඛයෙකුට ගැළපෙන සමබර පෝෂණය ලබාදෙන්න.",
training:"Consistent training, clear boundaries and early socialisation.",
trainingSi:"නිරන්තර පුහුණුව, පැහැදිලි සීමා සහ මුල් සමාජගත කිරීම වැදගත්ය.",
health:"Hearing problems and progressive retinal atrophy may occur.",
healthSi:"ඇසීමේ ගැටලු සහ දෘෂ්ටි විතානයේ ක්‍රමික පිරිහීම ඇතිවිය හැකිය.",
climateNote:"Adaptable but needs shade and water during hot weather.",
climateNoteSi:"විවිධ පරිසරවලට හැඩගැසිය හැකි නමුත් උණුසුම් කාලයේ සෙවණ සහ ජලය අවශ්‍යය.",
countries:"Can live in many countries with suitable exercise and care."
}
];

/* =========================================
   TRANSLATIONS
========================================= */

const TEXT = {
en:{
country:"Country of origin",
climate:"Climate",
size:"Size",
lifespan:"Average lifespan",
weight:"Weight",
height:"Height",
colors:"Coat colours",
coat:"Coat type",
temperament:"Temperament",
group:"Breed group",
history:"History & Origin",
care:"Daily care",
food:"Food & Nutrition",
training:"Training",
health:"Health considerations",
climateNote:"Climate & Environment",
countries:"Countries where it can be kept",
wiki:"VIEW ON WIKIPEDIA ↗",
details:"EXPLORE BREED",
allCountries:"All countries",
allClimates:"All climates",
search:"Search dog breeds...",
noResults:"No breeds found",
results:"BREEDS"
},
si:{
country:"උපන් රට",
climate:"දේශගුණය",
size:"ප්‍රමාණය",
lifespan:"සාමාන්‍ය ආයු කාලය",
weight:"බර",
height:"උස",
colors:"ලොම්වල වර්ණ",
coat:"ලොම් වර්ගය",
temperament:"ගතිගුණ",
group:"සුනඛ කාණ්ඩය",
history:"ඉතිහාසය සහ ආරම්භය",
care:"දෛනික රැකවරණය",
food:"ආහාර සහ පෝෂණය",
training:"පුහුණුව",
health:"සෞඛ්‍ය තත්ත්වයන්",
climateNote:"දේශගුණය සහ පරිසරය",
countries:"ඇතිකරන්න සුදුසු රටවල්",
wiki:"WIKIPEDIA හි බලන්න ↗",
details:"සම්පූර්ණ විස්තර",
allCountries:"සියලුම රටවල්",
allClimates:"සියලුම දේශගුණ",
search:"සුනඛ වර්ගයක් සොයන්න...",
noResults:"සුනඛ වර්ග හමු නොවීය",
results:"සුනඛ වර්ග"
}
};

/* =========================================
   APP STATE
========================================= */

const $ = id => document.getElementById(id);

let language = "en";
let imageCache = {};
let imageLoading = {};
let activeDog = null;

/* =========================================
   SAFE HTML
========================================= */

function safe(value){
return String(value ?? "").replace(/[&<>"']/g,character=>({
"&":"&amp;",
"<":"&lt;",
">":"&gt;",
'"':"&quot;",
"'":"&#039;"
})[character]);
}

/* =========================================
   LANGUAGE HELPERS
========================================= */

function label(key){
return TEXT[language][key] || key;
}

function dogName(dog){
return language === "si" ? dog.si : dog.name;
}

function dogDescription(dog,field){
if(language === "si" && dog[field+"Si"]){
return dog[field+"Si"];
}
return dog[field] || "Information is being researched.";
}

/* =========================================
   WIKIPEDIA LINKS
========================================= */

function wikiURL(dog){
return "https://en.wikipedia.org/wiki/" +
encodeURIComponent(dog.wiki);
}

/* =========================================
   IMAGE SYSTEM
========================================= */

function fallbackImage(dog){
const fallbacks = {
"german-shepherd":"https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=900&q=85",
"siberian-husky":"https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=900&q=85",
"golden-retriever":"https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&q=85",
"shiba-inu":"https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900&q=85",
"chihuahua":"https://images.unsplash.com/photo-1594149929911-78975a43d4f5?w=900&q=85",
"samoyed":"https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=900&q=85",
"basenji":"https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&q=85",
"australian-cattle-dog":"https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900&q=85"
};

return fallbacks[dog.id] ||
"https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&q=85";
}

function dogImage(dog){
return imageCache[dog.id] || fallbackImage(dog);
}

function loadDogImage(dog){
if(imageLoading[dog.id]) return;

imageLoading[dog.id] = true;

const api =
"https://en.wikipedia.org/api/rest_v1/page/summary/" +
encodeURIComponent(dog.wiki);

fetch(api)
.then(response=>{
if(!response.ok) throw new Error("Wikipedia unavailable");
return response.json();
})
.then(data=>{
if(data.thumbnail && data.thumbnail.source){
imageCache[dog.id] = data.thumbnail.source;

document.querySelectorAll(
'[data-dog-image="'+dog.id+'"]'
).forEach(img=>{
img.src = imageCache[dog.id];
});
}
})
.catch(error=>{
console.warn("Image unavailable:",dog.name);
})
.finally(()=>{
imageLoading[dog.id] = false;
});
}

/* =========================================
   BREED CARDS
========================================= */

function renderDogs(dogs){

const grid = $("breedGrid");
const empty = $("emptyState");

if(!grid || !empty) return;

empty.hidden = dogs.length !== 0;

$("resultCount").textContent =
dogs.length + " " + label("results");

grid.innerHTML = dogs.map(dog=>`
<article class="breed-card"
data-open-dog="${safe(dog.id)}">

<div class="breed-image">
<img
data-dog-image="${safe(dog.id)}"
src="${safe(dogImage(dog))}"
alt="${safe(dog.name)}"
loading="lazy">

<span class="breed-tag">
${safe(dog.group.toUpperCase())}
</span>
</div>

<div class="breed-info">

<h3>${safe(dogName(dog))}</h3>

<p class="breed-origin">
${safe(dog.origin)}
</p>

<div class="breed-meta">
<span>${safe(dog.size)}</span>
<strong>${safe(dog.lifespan)}</strong>
</div>

<span class="card-link">
${label("details")} ↗
</span>

</div>
</article>
`).join("");

dogs.forEach(loadDogImage);
}

/* =========================================
   COUNTRY SYSTEM
========================================= */

function renderCountries(){

const countries = [...new Set(
DOGS.map(dog=>dog.country)
)].sort();

const filter = $("countryFilter");
const grid = $("countryGrid");

if(filter){

const previous = filter.value;

filter.innerHTML = `
<option value="">${label("allCountries")}</option>
` + countries.map(country=>`
<option value="${safe(country)}">
${safe(country)}
</option>
`).join("");

filter.value = countries.includes(previous) ? previous : "";
}

if(grid){

grid.innerHTML = countries.map(country=>{

const count = DOGS.filter(
dog=>dog.country===country
).length;

return `
<div class="country-card"
data-country="${safe(country)}">

<span>✧</span>

<strong>${safe(country)}</strong>

<small>
${count} ${label("results")}
</small>

</div>
`;

}).join("");
}
}

/* =========================================
   CLIMATE FILTER
========================================= */

function updateClimateOptions(){

const filter = $("climateFilter");
if(!filter) return;

const current = filter.value;

const options = language === "si" ? [
["","සියලුම දේශගුණ"],
["Cold","සීතල"],
["Temperate","මධ්‍යස්ථ"],
["Warm","උණුසුම්"],
["Adaptable","විවිධ පරිසර"]
] : [
["","All climates"],
["Cold","Cold climate"],
["Temperate","Temperate climate"],
["Warm","Warm climate"],
["Adaptable","Adaptable"]
];

filter.innerHTML = options.map(([value,text])=>`
<option value="${safe(value)}">${safe(text)}</option>
`).join("");

filter.value = current;
}

/* =========================================
   SEARCH ENGINE
========================================= */

function applyFilters(){

const search = $("searchInput").value
.toLowerCase().trim();

const country = $("countryFilter").value;
const climate = $("climateFilter").value;

const results = DOGS.filter(dog=>{

const searchable = [
dog.name,
dog.si,
dog.country,
dog.origin,
dog.climate,
dog.group,
dog.colors
].join(" ").toLowerCase();

return (
(!search || searchable.includes(search)) &&
(!country || dog.country===country) &&
(!climate || dog.climate===climate)
);

});

renderDogs(results);
}

/* =========================================
   PROFILE SYSTEM
========================================= */

function renderProfile(dog){

activeDog = dog;

const content = $("profileContent");
if(!content) return;

const facts = [
["country",dog.origin],
["climate",dog.climate],
["size",dog.size],
["lifespan",dog.lifespan],
["weight",dog.weight],
["height",dog.height],
["colors",dog.colors],
["coat",dog.coat],
["temperament",dog.temperament],
["group",dog.group]
];

const sections = [
["history","history"],
["care","care"],
["food","food"],
["training","training"],
["health","health"],
["climateNote","climateNote"],
["countries","countries"]
];

content.innerHTML = `

<div class="profile-cover">

<img
src="${safe(dogImage(dog))}"
alt="${safe(dog.name)}"
data-profile-image="${safe(dog.id)}">

<a href="${safe(wikiURL(dog))}"
target="_blank"
rel="noopener noreferrer">
PHOTO / SOURCE ↗
</a>

</div>

<div class="profile-body">

<span class="section-label">
DOGO BREED ENCYCLOPEDIA
</span>

<h1>${safe(dogName(dog))}</h1>

<p class="profile-subtitle">
${safe(dog.origin)} · ${safe(dog.group)}
</p>

<div class="profile-section">
<h3>${label("history")}</h3>
<p>${safe(dogDescription(dog,"history"))}</p>
</div>

<div class="profile-facts">

${facts.map(([key,value])=>`
<div class="fact">
<small>${label(key)}</small>
<strong>${safe(value)}</strong>
</div>
`).join("")}

</div>

${sections.filter(([key])=>key!=="history").map(
([key,field])=>`
<section class="profile-section">
<h3>${label(key)}</h3>
<p>${safe(dogDescription(dog,field))}</p>
</section>
`
).join("")}

<a class="wiki-button"
href="${safe(wikiURL(dog))}"
target="_blank"
rel="noopener noreferrer">
${label("wiki")}
</a>

</div>
`;

loadDogImage(dog);
}

/* =========================================
   OPEN / CLOSE PROFILE
========================================= */

function openProfile(id){

const dog = DOGS.find(item=>item.id===id);
if(!dog) return;

renderProfile(dog);

$("profileModal").classList.add("active");
$("profileModal").setAttribute("aria-hidden","false");

document.body.style.overflow="hidden";
}

function closeProfile(){

$("profileModal").classList.remove("active");
$("profileModal").setAttribute("aria-hidden","true");

document.body.style.overflow="";

activeDog = null;
}

/* =========================================
   LANGUAGE SWITCH
========================================= */

function changeLanguage(){

language = language==="en" ? "si" : "en";

document.body.classList.toggle(
"si",
language==="si"
);

$("languageBtn").textContent =
language==="en" ? "සිංහල" : "English";

document.querySelectorAll("[data-en][data-si]")
.forEach(element=>{
element.textContent =
element.getAttribute("data-"+language);
});

$("searchInput").placeholder=label("search");

updateClimateOptions();
renderCountries();
applyFilters();

if(activeDog){
renderProfile(activeDog);
}
}

/* =========================================
   RESET FILTERS
========================================= */

function resetFilters(){

$("searchInput").value="";
$("countryFilter").value="";
$("climateFilter").value="";

applyFilters();
}

/* =========================================
   EVENT LISTENERS
========================================= */

function initializeEvents(){

$("searchInput").addEventListener(
"input",applyFilters
);

$("countryFilter").addEventListener(
"change",applyFilters
);

$("climateFilter").addEventListener(
"change",applyFilters
);

$("resetBtn").addEventListener(
"click",resetFilters
);

$("languageBtn").addEventListener(
"click",changeLanguage
);

/* PHOTO CLICK = WIKIPEDIA
   CARD CLICK = WEBSITE PROFILE */

$("breedGrid").addEventListener("click",event=>{

const card = event.target.closest("[data-open-dog]");
if(!card) return;

const dog = DOGS.find(
item=>item.id===card.dataset.openDog
);

if(!dog) return;

if(event.target.closest(".breed-image")){

window.open(
wikiURL(dog),
"_blank",
"noopener,noreferrer"
);

return;
}

openProfile(dog.id);

});

/* COUNTRY CLICK */

$("countryGrid").addEventListener("click",event=>{

const card = event.target.closest("[data-country]");
if(!card) return;

$("countryFilter").value=card.dataset.country;

applyFilters();

$("explore").scrollIntoView({
behavior:"smooth"
});

});

/* MODAL */

$("closeModal").addEventListener(
"click",closeProfile
);

$("modalBackdrop").addEventListener(
"click",closeProfile
);

/* KEYBOARD */

document.addEventListener("keydown",event=>{

if(event.key==="Escape"){
closeProfile();
}

});

/* MOBILE MENU */

$("menuBtn").addEventListener("click",()=>{

document.querySelector(".nav")
.classList.toggle("open");

});

document.querySelectorAll(".nav a")
.forEach(link=>{

link.addEventListener("click",()=>{
document.querySelector(".nav")
.classList.remove("open");
});

});

}

/* =========================================
   INITIALIZE
========================================= */

function initializeDOGO(){

const required = [
"breedGrid",
"emptyState",
"resultCount",
"searchInput",
"countryFilter",
"climateFilter",
"resetBtn",
"languageBtn",
"profileModal",
"profileContent",
"closeModal",
"modalBackdrop",
"countryGrid",
"menuBtn"
];

const missing = required.filter(id=>!$(id));

if(missing.length){

console.error(
"DOGO initialization failed. Missing HTML elements:",
missing
);

return;
}

$("breedCount").textContent =
String(DOGS.length).padStart(2,"0");

updateClimateOptions();
renderCountries();
renderDogs(DOGS);
initializeEvents();

console.log(
"DOGO DulaZpot initialized successfully.",
DOGS.length+" breeds loaded."
);

}

if(document.readyState==="loading"){

document.addEventListener(
"DOMContentLoaded",
initializeDOGO
);

}else{

initializeDOGO();

}
