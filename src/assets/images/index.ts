/**
 * Central image registry.
 *
 * Every photo used on the site lives in this folder and is imported here ONCE.
 * Components and posts never point at an image file directly — they ask for an
 * image by its key (for example `images["pantry-jars"]`).
 *
 * To replace a photo: overwrite the .jpg with the same name, or add a new file,
 * import it below, and add it to the `images` object.
 * Photo sources and licenses are listed in PHOTO-CREDITS.txt.
 */
import type { StaticImageData } from "next/image";

import apartmentKitchen from "./apartment-kitchen.jpg";
import bathroomVanity from "./bathroom-vanity.jpg";
import cabinetShelves from "./cabinet-shelves.jpg";
import countertopUtensils from "./countertop-utensils.jpg";
import cozyLivingRoom from "./cozy-living-room.jpg";
import drawerOrganizer from "./drawer-organizer.jpg";
import glassJar from "./glass-jar.jpg";
import jarWall from "./jar-wall.jpg";
import kitchenSinkCabinets from "./kitchen-sink-cabinets.jpg";
import messyDrawer from "./messy-drawer.jpg";
import pantryJars from "./pantry-jars.jpg";
import pantryShelves from "./pantry-shelves.jpg";
import smallKitchen from "./small-kitchen.jpg";
import spices from "./spices.jpg";
import towelHooks from "./towel-hooks.jpg";
import whiteKitchen from "./white-kitchen.jpg";

// Your own photos, stored in /public/images (also reachable at /images/<file>.jpg).
import bambooSilverwareDrawer from "../../../public/images/bamboo-silverware-drawer.jpg";
import candleWarmerLamp from "../../../public/images/candle-warmer-lamp.jpg";
import curtainFairyLightsWindow from "../../../public/images/curtain-fairy-lights-window.jpg";
import christmasPillowCoversSofa from "../../../public/images/christmas-pillow-covers-sofa.jpg";
import clearDrawersShelf from "../../../public/images/clear-drawers-shelf.jpg";
import drawerTrays from "../../../public/images/drawer-trays.jpg";
import heatedBlanketSofa from "../../../public/images/heated-blanket-sofa.jpg";
import humidifierNightstand from "../../../public/images/humidifier-nightstand.jpg";
import pantryGlassJarsShelf from "../../../public/images/pantry-glass-jars-shelf.jpg";
import preLitChristmasTree from "../../../public/images/pre-lit-christmas-tree.jpg";
import spaceHeaterLivingRoom from "../../../public/images/space-heater-living-room.jpg";
import wearableBlanketHoodie from "../../../public/images/wearable-blanket-hoodie.jpg";
import galaxyStarProjectorBedroom from "../../../public/images/01-galaxy-star-projector-bedroom.jpg";
import glassElectricKettleKitchen from "../../../public/images/02-glass-electric-kettle-kitchen.jpg";
import airPurifierBedroom from "../../../public/images/03-air-purifier-bedroom.jpg";
import newYearPartyKit from "../../../public/images/01-new-year-party-kit.jpg";
import partyBoardGameNight from "../../../public/images/02-party-board-game-night.jpg";
import karaokeMachineParty from "../../../public/images/03-karaoke-machine-party.jpg";
import miniProjectorMovieNight from "../../../public/images/04-mini-projector-movie-night.jpg";
import chocolateFountainParty from "../../../public/images/05-chocolate-fountain-party.jpg";
import cocktailShakerKitHosting from "../../../public/images/06-cocktail-shaker-kit-hosting.jpg";
import bambooCuttingBoards from "../../../public/images/bamboo-cutting-boards.webp";
import vegetableChopper from "../../../public/images/vegetable-chopper.webp";
import insulatedWaterBottle from "../../../public/images/insulated-water-bottle.webp";

export const images = {
  "apartment-kitchen": apartmentKitchen,
  "bathroom-vanity": bathroomVanity,
  "cabinet-shelves": cabinetShelves,
  "countertop-utensils": countertopUtensils,
  "cozy-living-room": cozyLivingRoom,
  "drawer-organizer": drawerOrganizer,
  "glass-jar": glassJar,
  "jar-wall": jarWall,
  "kitchen-sink-cabinets": kitchenSinkCabinets,
  "messy-drawer": messyDrawer,
  "pantry-jars": pantryJars,
  "pantry-shelves": pantryShelves,
  "small-kitchen": smallKitchen,
  spices,
  "towel-hooks": towelHooks,
  "white-kitchen": whiteKitchen,
  "clear-drawers-shelf": clearDrawersShelf,
  "drawer-trays": drawerTrays,
  "heated-blanket-sofa": heatedBlanketSofa,
  "humidifier-nightstand": humidifierNightstand,
  "bamboo-silverware-drawer": bambooSilverwareDrawer,
  "pantry-glass-jars-shelf": pantryGlassJarsShelf,
  "candle-warmer-lamp": candleWarmerLamp,
  "space-heater-living-room": spaceHeaterLivingRoom,
  "wearable-blanket-hoodie": wearableBlanketHoodie,
  "curtain-fairy-lights-window": curtainFairyLightsWindow,
  "pre-lit-christmas-tree": preLitChristmasTree,
  "christmas-pillow-covers-sofa": christmasPillowCoversSofa,
  "galaxy-star-projector-bedroom": galaxyStarProjectorBedroom,
  "glass-electric-kettle-kitchen": glassElectricKettleKitchen,
  "air-purifier-bedroom": airPurifierBedroom,
  "new-year-party-kit": newYearPartyKit,
  "party-board-game-night": partyBoardGameNight,
  "karaoke-machine-party": karaokeMachineParty,
  "mini-projector-movie-night": miniProjectorMovieNight,
  "chocolate-fountain-party": chocolateFountainParty,
  "cocktail-shaker-kit-hosting": cocktailShakerKitHosting,
  "bamboo-cutting-boards": bambooCuttingBoards,
  "vegetable-chopper": vegetableChopper,
  "insulated-water-bottle": insulatedWaterBottle,
} satisfies Record<string, StaticImageData>;

export type ImageKey = keyof typeof images;

export function isImageKey(value: string): value is ImageKey {
  return value in images;
}

/** Returns the image for a key, falling back to a default so a typo never breaks a page. */
export function getImage(key: string): StaticImageData {
  return isImageKey(key) ? images[key] : images["pantry-shelves"];
}

/** Default image used for social sharing when a page has no image of its own. */
export const defaultShareImage = images["pantry-shelves"];

/**
 * Focal point for tall photos, so wide crops (like the article hero) keep the subject in frame.
 * CSS object-position value; photos not listed here are centered.
 */
const imagePositions: Partial<Record<ImageKey, string>> = {
  "clear-drawers-shelf": "50% 62%",
  "drawer-trays": "50% 75%",
  "heated-blanket-sofa": "50% 62%",
  "humidifier-nightstand": "50% 82%",
  "pantry-glass-jars-shelf": "50% 57%",
  "bamboo-silverware-drawer": "50% 55%",
  "candle-warmer-lamp": "50% 61%",
  "space-heater-living-room": "50% 72%",
  "wearable-blanket-hoodie": "50% 55%",
  "curtain-fairy-lights-window": "50% 40%",
  "pre-lit-christmas-tree": "50% 38%",
  "christmas-pillow-covers-sofa": "50% 50%",
  "galaxy-star-projector-bedroom": "50% 58%",
  "glass-electric-kettle-kitchen": "50% 66%",
  "air-purifier-bedroom": "50% 64%",
  "new-year-party-kit": "50% 76%",
  "party-board-game-night": "50% 40%",
  "karaoke-machine-party": "50% 47%",
  "mini-projector-movie-night": "50% 88%",
  "chocolate-fountain-party": "50% 17%",
  "cocktail-shaker-kit-hosting": "50% 57%",
  "bamboo-cutting-boards": "50% 32%",
  "vegetable-chopper": "50% 48%",
  "insulated-water-bottle": "50% 36%",
};

export function getImagePosition(key: string): string {
  return isImageKey(key) ? (imagePositions[key] ?? "50% 50%") : "50% 50%";
}
