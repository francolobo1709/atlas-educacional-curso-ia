// Mapa de recursos locales y procedencia.
// Las fotografías se descargaron una sola vez y se optimizaron a WebP 1600x1000.
// Licencia de las imágenes de Unsplash: https://unsplash.com/license

export const PHOTO_CREDITS = {
  "c1-cover-classroom.webp": "1509062522246-3755977927d7",
  "c1-history-library.webp": "1481627834876-b7833e8f5570",
  "c1-generation-code.webp": "1461749280684-dccba630e2f6",
  "c1-hardware-circuit.webp": "1518770660439-4636190af475",
  "c1-demo-collaboration.webp": "1531482615713-2afd69097998",
  "c1-practice-notes.webp": "1434030216411-0b793f4b4173",
  "c1-learning-basics.webp": "1503676260728-1c00da094a0b",
  "c1-students-group.webp": "1517486808906-6ca8b3f04846",
  "c1-library-aisle.webp": "1427504494785-3a9ca7044f45",
  "c1-code-close.webp": "1515879218367-8466d910aaa4",
  "c2-cover-desk.webp": "1501504905252-473c47e087f8",
  "c2-anatomy-whiteboard.webp": "1552664730-d307ca884978",
  "c2-rag-book.webp": "1456513080510-7bf3a84b82f8",
  "c2-demo-laptop-code.webp": "1555066931-4365d14bab8c",
  "c2-practice-team-laptops.webp": "1519389950473-47ba0277781c",
  "c2-code-close.webp": "1555949963-aa79dcee981c",
  "c2-sticky-planning.webp": "1542626991-cbc4e32524cc",
  "c2-notebook.webp": "1517842645767-c639042777db",
  "c2-notes-coffee.webp": "1488190211105-8b0e65b80b4e",
  "c2-meeting-notes.webp": "1454165804606-c3d57bc86b40",
  "c3-cover-servers.webp": "1558494949-ef010cbdcc31",
  "c3-opencode-laptop.webp": "1516321318423-f06f85e504b3",
  "c3-agents-meeting.webp": "1521737604893-d14cc237f11d",
  "c3-practice-conference.webp": "1542744173-8e7e53415bb0",
  "c3-office-team.webp": "1556761175-b413da4baf72",
  "c3-server-people.webp": "1573164713988-8665fc963095",
  "c3-code-desk.webp": "1498050108023-c5249f4df085",
  "c3-computer-lab.webp": "1521737711867-e3b97375f902",
  "c3-devices.webp": "1512941937669-90a1b58e7e9c",
  "c3-notebook.webp": "1450101499163-c8848c66ca85",
  "c4-cover-team.webp": "1522202176988-66273c2fd55f",
  "c4-architecture-collab.webp": "1517245386807-bb43f82c33c4",
  "c4-final-lecture.webp": "1524178232363-1fb2b075b655",
  "c4-students-library.webp": "1523240795612-9a054b0db644",
  "c4-team-laptops.webp": "1531545514256-b1400bc00f31",
  "c4-team-table.webp": "1522071820081-009f0129c71c",
  "c4-meeting-delegation.webp": "1517048676732-d65bc937f952",
  "c4-bw-laptop.webp": "1553877522-43269d4ea984",
  "c4-old-books.webp": "1521587760476-6c12a4b040da",
  "c4-devices.webp": "1563986768609-322da13575f3",
  "c4-security.webp": "1550751827-4bd374c3f58b",
  "c5-cover-medicina.webp": "1576091160399-112ba8d25d1d",
  "c5-anatomy-heart.webp": "1530026405186-ed1f139313f8",
  "c5-study-stethoscope.webp": "1584982751601-97dcc096659c",
  "c5-lab-dropper.webp": "1579165466741-7f35e4755660",
  "c5-engineering-safety.webp": "1581093588401-fbb62a02f120",
  "c5-drafting-table.webp": "1503387762-592deb58ef4e",
  "c5-technical-drawing.webp": "1581092160562-40aa08e78837",
  "c5-drafting-hands.webp": "1503387837-b154d5074bd2",
  "c5-construction-site.webp": "1541888946425-d81bb19240f5",
  "c5-electronics.webp": "1581092918056-0c4c3acd3789",
  "c5-analytics.webp": "1526628953301-3e589a6a8b74",
  "c5-study-group.webp": "1571260899304-425eee4c7efc",
  "c5-clinical-limits.webp": "1612349317150-e413f6a5b16d",
  "c5-engineering-lab.webp": "1581091226825-a6a2a5aee158"
};

const BASE = (import.meta.env && import.meta.env.BASE_URL) || "./";

export function assetUrl(file) {
  return `${BASE}assets/fotos/${file}`;
}

export function logoUrl(file) {
  return `${BASE}assets/logos/${file}`;
}

export function photoCredit(file) {
  const id = PHOTO_CREDITS[file];
  return id ? `Unsplash · photo-${id}` : "Unsplash · licencia libre";
}

export function photoSourceUrl(file) {
  const id = PHOTO_CREDITS[file];
  return id ? `https://images.unsplash.com/photo-${id}` : "https://unsplash.com/license";
}
