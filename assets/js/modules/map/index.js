window.ZapVilla = window.ZapVilla || {};

window.ZapVilla.mountMap = function mountMap() {
  const cfg = window.ZapVilla.config;
  if (!cfg) return;

  const villaFrame = document.getElementById("villa-map");
  if (villaFrame) villaFrame.src = cfg.mapEmbed;
  const villaLink = document.getElementById("villa-map-link");
  if (villaLink) villaLink.href = cfg.mapLink;

  const restobar = cfg.restobar || {};
  const restobarFrame = document.getElementById("restobar-map");
  if (restobarFrame && restobar.mapEmbed) restobarFrame.src = restobar.mapEmbed;
  const restobarLink = document.getElementById("restobar-map-link");
  if (restobarLink && restobar.mapLink) restobarLink.href = restobar.mapLink;

  const furniture = cfg.furniture || {};
  const furnitureFrame = document.getElementById("furniture-map");
  if (furnitureFrame && furniture.mapEmbed) furnitureFrame.src = furniture.mapEmbed;
  const furnitureLink = document.getElementById("furniture-map-link");
  if (furnitureLink && furniture.mapLink) furnitureLink.href = furniture.mapLink;
};
