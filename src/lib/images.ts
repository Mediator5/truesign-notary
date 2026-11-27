/**
 * Photography from Unsplash (https://unsplash.com, free to use under the
 * Unsplash License). Each entry holds the Unsplash photo id and alt text.
 */

export type Img = { id: string; alt: string };

export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  // People
  notaryPortrait: { id: "1573496527892-904f897eb744", alt: "Smiling notary in a pink blazer standing in a bright office" },
  notaryDesk: { id: "1573497019418-b400bb3ab074", alt: "Confident professional woman with glasses smiling at her desk" },
  notaryWhiteShirt: { id: "1573497491207-618cc224f243", alt: "Professional woman in a white shirt smiling" },
  driverSmiling: { id: "1618298363483-e31a31f1a1e2", alt: "Smiling woman in the driver's seat on her way to an appointment" },
  agentMan: { id: "1631131431211-4f768d89087d", alt: "Signing agent in a blue suit smiling outdoors" },
  agentWoman: { id: "1563132337-f159f484226c", alt: "Professional woman in an orange blazer" },
  bookingPhone: { id: "1758611972971-1c8b9c6d7822", alt: "Woman booking an appointment on her phone at a desk" },

  // Signings
  familyKitchen: { id: "1578496781307-30c2b531c05a", alt: "Family reviewing documents together at their kitchen table" },
  coupleCouch: { id: "1714647212067-2fd0fa63ccf4", alt: "Couple signing loan documents on their couch with a signing agent" },
  coupleKitchen: { id: "1758522487963-1b193a2837fd", alt: "Couple reading paperwork together in a bright kitchen" },
  signingHand: { id: "1666018215790-867b14fe4822", alt: "Close-up of a hand signing a document" },
  signingClose: { id: "1763729805496-b5dbf7f00c79", alt: "Man signing a document with a pen" },
  docsTable: { id: "1775163024488-e88e4a71179f", alt: "Two people reviewing documents at a table" },
  officeSigning: { id: "1758518730327-98070967caab", alt: "Professional reviewing a document with a client" },
  businessSigning: { id: "1758518731462-d091b0b4ed0d", alt: "Business partners signing a contract at a table" },
  stamp: { id: "1619418602850-35ad20aa1700", alt: "Wooden notary stamp resting on an open legal document" },

  // Scenarios
  seniorCouple: { id: "1758691031787-90867cb6fb2c", alt: "Senior couple smiling together on a couch at home" },
  seniorLaptop: { id: "1758686254493-7b3e49a8f325", alt: "Senior couple looking at a laptop together" },
  hospital: { id: "1758691462493-120a069304e6", alt: "Doctor speaking with an elderly patient in a clinic" },
  handshake: { id: "1758519288905-38b7b00c1023", alt: "Two business professionals shaking hands across a table" },
  houseHandshake: { id: "1781229771042-2a859f8f8022", alt: "Handshake over a model house and keys after a closing" },
  keysDoor: { id: "1741156386380-0236c72eb6f9", alt: "Holding new house keys in front of a front door" },
  familyCouch: { id: "1737649073335-6d0d683fae81", alt: "Family with two young children smiling on a couch" },
  homeExterior: { id: "1709787627975-9cb37bbeca60", alt: "Couple sitting in front of their house" },
  skyline: { id: "1762738174388-e97c1dffc5a1", alt: "Atlanta city skyline framed by autumn trees" },
  driving: { id: "1529926290624-b309403feeb6", alt: "Hands on a steering wheel while driving" },
} satisfies Record<string, Img>;
