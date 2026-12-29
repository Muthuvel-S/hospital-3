/**
 * Centralized photography catalog tuned for fast loading across mobile & desktop.
 * Uses verified free images.unsplash.com assets at balanced resolutions.
 */
const u = (id: string, w = 1000, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const MEDIA = {
  heroDoctorElderly: u('1612349317150-e413f6a5b16d', 1200, 80),
  heroMotherNewborn: u('1570657891791-e39a9d185540', 1200, 80),
  heroHospitalExterior: u('1586773860418-d37222d8fce3', 1200, 80),
  heroNursePatient: u('1710074213379-2a9c2653046a', 1200, 80),

  receptionAtrium: u('1519494026892-80bbd2d6fd0d', 1000),
  privateSuite: u('1710074213379-2a9c2653046a', 1000),
  hospitalRoomClean: u('1580281657702-257584239a55', 1000),
  doctorTeam: u('1576091160399-112ba8d25d1d', 1000),
  femaleDoctorPortrait: u('1559839734-2b71ea197ec2', 800),
  maleDoctorPortrait: u('1612349317150-e413f6a5b16d', 800),
  motherBabyCare: u('1570657891791-e39a9d185540', 900),
  compassionateHands: u('1584515933487-779824d29309', 900),

  operatingTheatre: u('1551190822-a9333d879b1f', 1000),
  icuWard: u('1516549655169-df83a0774514', 1000),
  mriDiagnostic: u('1579684385127-1ef15d508118', 1000),
  laboratory: u('1582719508461-905c673771fd', 1000),
  pharmacy: u('1587854692152-cbe660dbde88', 1000),
  emergencyCare: u('1587351021759-3e566b6af7cc', 1000),
  consultationRoom: u('1631815588090-d4bfec5b1ccb', 1000),
  pediatrics: u('1584515933487-779824d29309', 900),
  cardiology: u('1628348068343-c6a848d2b6dd', 900),
  neurology: u('1559757175-5700dde675bc', 900),
  orthopaedics: u('1579154204601-01588f351e67', 900),
  familyCare: u('1511895426328-dc8714191300', 900),
  seniorCare: u('1576765608535-5f04d1e3f289', 900),
  communityCamp: u('1593113598332-cd288d649433', 900),
  wellnessSuite: u('1618773928121-c32242e63f39', 1000),
  royalSuite: u('1590490360182-c33d57733427', 1000),
  deluxeRoom: u('1566665797739-1674de7a421a', 1000),
  gardenCourtyard: u('1585320806297-9794b3e4eeae', 900),
  doctorPortrait3: u('1594824476967-48c8b964273f', 800),
  doctorPortrait4: u('1622253692010-333f2da6031d', 800),
  doctorPortrait5: u('1582750433449-648ed127bb54', 800),
  doctorPortrait6: u('1573497019940-1c28c88b4f3e', 900),
  doctorPortrait7: u('1612349316228-5942a9b489c2', 800),
  doctorPortrait8: u('1582750433449-648ed127bb54', 800),
};
