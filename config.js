// Contact details: update EMAIL and INSTAGRAM
const WHATSAPP = "918590628120";   // country code + number, digits only
const EMAIL = "you@example.com";
const INSTAGRAM = "https://instagram.com/yourhandle";

document.querySelectorAll("[data-contact]").forEach(a => a.href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Viro, I'd like to discuss a video project.")}`);
document.getElementById("mail").href = "mailto:" + EMAIL;
document.getElementById("insta").href = INSTAGRAM;
