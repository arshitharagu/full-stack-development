console.log("Arshitha R Portfolio Loaded Successfully 🚀");

/* ACTIVE NAVIGATION */

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    if (link.href === window.location.href) {

        link.classList.add("active");

    }

});

/* CONTACT FORM */

const contactForm =
document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (e) => {

            e.preventDefault();

            alert(
                "✅ Thank you for contacting Arshitha R!"
            );

            contactForm.reset();

        }
    );

}

/* SCROLL REVEAL */

const revealElements =
document.querySelectorAll(
".project-card,.skill-card,.skill-box,.service-card,.achievement-card,.social-card,.stat-box,.info-card"
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},
{
threshold:0.1
}

);

revealElements.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(30px)";
el.style.transition="all .8s ease";

observer.observe(el);

});

/* HERO TYPING EFFECT */

const heroTitle =
document.querySelector(".hero h1");

if(heroTitle){

const originalText =
heroTitle.innerHTML;

heroTitle.innerHTML="";

let i=0;

function typeEffect(){

if(i<originalText.length){

heroTitle.innerHTML +=
originalText.charAt(i);

i++;

setTimeout(typeEffect,40);

}

}

typeEffect();

}

/* SCROLL TO TOP */

const topButton =
document.createElement("button");

topButton.innerHTML="↑";

topButton.classList.add("top-btn");

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.bottom="20px";
topButton.style.right="20px";
topButton.style.padding="12px 18px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#38bdf8";
topButton.style.color="#000";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="1000";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topButton.style.display="block";

}
else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

/* DYNAMIC YEAR */

const footer =
document.querySelector("footer p");

if(footer){

footer.innerHTML =
`© ${new Date().getFullYear()} Arshitha R`;

}

console.log("All Features Loaded Successfully ✨");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("errorBox");

/* ==========================
   GET WEATHER DATA
========================== */

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        showError("Please enter a city name.");
        return;

    }

    loading.style.display = "block";
    errorBox.style.display = "none";

    try {

        const response =
        await fetch(`https://wttr.in/${city}?format=j1`);

        const data =
        await response.json();

        displayWeather(data, city);

    }

    catch (error) {

        showError(
            "Unable to fetch weather data. Please try again."
        );

    }

    finally {

        loading.style.display = "none";

    }

}

/* ==========================
   DISPLAY WEATHER
========================== */

function displayWeather(data, city) {

    const current =
    data.current_condition[0];

    weatherCard.innerHTML = `

        <h2>${city}</h2>

        <h1>
            ${current.temp_C}°C
        </h1>

        <p class="weather-status">
            ${current.weatherDesc[0].value}
        </p>

        <div class="weather-details">

            <div class="detail-box">

                <h3>💧 Humidity</h3>

                <p>
                    ${current.humidity}%
                </p>

            </div>

            <div class="detail-box">

                <h3>💨 Wind Speed</h3>

                <p>
                    ${current.windspeedKmph} km/h
                </p>

            </div>

            <div class="detail-box">

                <h3>🌡 Feels Like</h3>

                <p>
                    ${current.FeelsLikeC}°C
                </p>

            </div>

            <div class="detail-box">

                <h3>☁ Cloud Cover</h3>

                <p>
                    ${current.cloudcover}%
                </p>

            </div>

        </div>

    `;

}

/* ==========================
   ERROR HANDLING
========================== */

function showError(message) {

    errorBox.style.display = "block";

    errorBox.innerHTML = `❌ ${message}`;

}

/* ==========================
   EVENTS
========================== */

searchBtn.addEventListener(
    "click",
    getWeather
);

cityInput.addEventListener(
    "keypress",
    (e) => {

        if (e.key === "Enter") {

            getWeather();

        }

    }
);

/* ==========================
   DEFAULT CITY
========================== */

window.addEventListener(
    "load",
    () => {

        cityInput.value = "Coimbatore";

        getWeather();

    }
);

console.log(
    "Arshitha R Weather Dashboard Loaded 🌦"
);