window.ZapVilla = window.ZapVilla || {};

(function () {
  const items = [
    { src: "assets/images/hero.jpg", alt: "Temporary stock photo of a private pool villa", category: "exterior", title: "Stock photo: villa exterior" },
    { src: "assets/images/pool.jpg", alt: "Temporary stock photo of a private swimming pool", category: "amenities", title: "Stock photo: private pool" },
    { src: "assets/images/stay.jpg", alt: "Temporary stock photo of a tropical guest room", category: "stay", title: "Stock photo: stay" },
    { src: "assets/images/gathering.jpg", alt: "Temporary stock photo of a tropical resort gathering space", category: "amenities", title: "Stock photo: gatherings" },
    { src: "assets/images/gallery-01.jpg", alt: "Temporary stock photo of a tropical resort pool deck", category: "exterior", title: "Stock photo: resort deck" },
    { src: "assets/images/gallery-02.jpg", alt: "Temporary stock photo of a tropical beach shoreline", category: "exterior", title: "Stock photo: tropical shoreline" },
    { src: "assets/images/gallery-03.jpg", alt: "Temporary stock photo of a guest bedroom", category: "stay", title: "Stock photo: bedroom" },
    { src: "assets/images/gallery-04.jpg", alt: "Temporary stock photo of a resort infinity pool", category: "amenities", title: "Stock photo: pool terrace" },
    { src: "assets/images/gallery-05.jpg", alt: "Temporary stock photo of a hotel suite", category: "stay", title: "Stock photo: suite" },
    { src: "assets/images/gallery-06.jpg", alt: "Temporary stock photo of a resort pool at dusk", category: "amenities", title: "Stock photo: evening pool" },
    { src: "assets/images/restobar-bar.jpg", alt: "Temporary stock photo of a restobar bar", category: "dining", title: "Stock photo: restobar bar" },
    { src: "assets/images/restobar-food.jpg", alt: "Temporary stock photo of restobar dining", category: "dining", title: "Stock photo: restobar food" },
    { src: "assets/images/restobar-exterior.jpg", alt: "Temporary stock photo of a casual dining room", category: "dining", title: "Stock photo: dining room" },
    { src: "assets/images/furniture-hero.jpg", alt: "Temporary stock photo of rattan lounge furniture on a villa porch", category: "furniture", title: "Stock photo: rattan porch set" },
    { src: "assets/images/furniture-sala.jpg", alt: "Temporary stock photo of a rattan sala set", category: "furniture", title: "Stock photo: rattan sala set" },
    { src: "assets/images/furniture-dining.jpg", alt: "Temporary stock photo of a rattan dining table and chairs", category: "furniture", title: "Stock photo: rattan dining set" },
    { src: "assets/images/furniture-lounge.jpg", alt: "Temporary stock photo of a rattan lounge chair", category: "furniture", title: "Stock photo: rattan lounge chair" },
  ];

  function resolved(item) {
    return {
      src: window.ZapVilla.asset(item.src),
      alt: item.alt,
      category: item.category,
      title: item.title,
    };
  }

  function renderGrid(root) {
    root.innerHTML = items
      .map(resolved)
      .map(function (item, index) {
        return (
          '<button class="gallery-item card group cursor-pointer text-left" type="button" data-category="' +
          item.category +
          '" data-index="' +
          index +
          '">' +
          '<img class="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-64" src="' +
          item.src +
          '" alt="' +
          item.alt +
          '">' +
          '<span class="block px-4 py-3 text-sm font-medium text-palm-dark">' +
          item.title +
          "</span></button>"
        );
      })
      .join("");
  }

  function bindFilters() {
    const buttons = document.querySelectorAll("[data-gallery-filter]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const filter = button.getAttribute("data-gallery-filter");
        buttons.forEach(function (other) {
          const active = other === button;
          other.classList.toggle("chip-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        document.querySelectorAll(".gallery-item").forEach(function (card) {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function bindLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const photos = items.map(resolved);
    let current = 0;

    function show(index) {
      current = (index + photos.length) % photos.length;
      image.src = photos[current].src;
      image.alt = photos[current].alt;
      caption.textContent = photos[current].title;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
      document.getElementById("lightbox-close").focus();
    }

    function hide() {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }

    document.querySelectorAll(".gallery-item").forEach(function (card) {
      card.addEventListener("click", function () {
        show(Number(card.getAttribute("data-index")));
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", hide);
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      show(current - 1);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      show(current + 1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) hide();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.classList.contains("hidden")) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  window.ZapVilla.mountGallery = function mountGallery() {
    const root = document.getElementById("gallery-grid");
    if (!root) return;
    renderGrid(root);
    bindFilters();
    bindLightbox();
  };
})();
