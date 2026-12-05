import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Film,
  GraduationCap,
  UserCheck,
  FileCode,
  Layers,
  LayoutTemplate,
  Search,
  Heart,
  Code2,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Wrench,
  Sparkles,
  Terminal,
  FolderTree,
  Palette,
  KeyRound,
  ShieldCheck,
  Gamepad2,
  Image as ImageIcon,
  ExternalLink,
} from "lucide-react";

const FULL_PROJECT_TREE = [
  { text: "Aplicație de căutat filme- Proiect Final", type: "root" },
  {
    text: "├── node_modules/",
    type: "muted",
    note: "pachete instalate (React, Router, Lucide, Tailwind)",
  },
  { text: "├── public/", type: "folder", note: "fișiere statice publice" },
  {
    text: "│   ├── games/",
    type: "folder",
    note: "resurse statice joc",
  },
  {
    text: "│   │   ├── index.joc.html",
    type: "file",
    note: "pagina principală a jocului",
  },
  {
    text: "│   │   ├── page2.joc.html",
    type: "file",
    note: "pagina secundară a jocului",
  },
  {
    text: "│   │   ├── script.joc.js",
    type: "file",
    note: "logica JavaScript a jocului",
  },
  {
    text: "│   │   └── styles.joc.css",
    type: "file",
    note: "stilizarea CSS a jocului",
  },
  {
    text: "│   ├── CB.png",
    type: "interactive",
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "│   ├── favicon.svg",
    type: "interactive",
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "│   ├── icons.svg",
    type: "interactive",
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "│   └── LC.jpg",
    type: "interactive",
    fileKey: "publicAssets",
    badge: "15",
  },
  { text: "├── src/", type: "folder", note: "codul sursă al aplicației" },
  { text: "│   ├── assets/", type: "folder" },
  { text: "│   │   ├── hero.png", type: "file" },
  { text: "│   │   ├── react.svg", type: "file" },
  { text: "│   │   └── vite.svg", type: "file" },
  {
    text: "│   ├── components/",
    type: "folder",
    note: "componente reutilizabile",
  },
  {
    text: "│   │   ├── Navbar.jsx",
    type: "interactive",
    fileKey: "navbarJsx",
    badge: "4",
  },
  {
    text: "│   │   └── ShowCard.jsx",
    type: "interactive",
    fileKey: "showCardJsx",
    badge: "5",
  },
  { text: "│   ├── pages/", type: "folder", note: "paginile & rutele SPA" },
  {
    text: "│   │   ├── Favorites.jsx",
    type: "interactive",
    fileKey: "favoritesJsx",
    badge: "8",
  },
  {
    text: "│   │   ├── FinalPage.jsx",
    type: "interactive",
    fileKey: "finalPageJsx",
    badge: "13",
  },
  {
    text: "│   │   ├── GamePage.jsx",
    type: "interactive",
    fileKey: "gamePageJsx",
    badge: "14",
  },
  {
    text: "│   │   ├── HomePage.jsx",
    type: "interactive",
    fileKey: "homePageJsx",
    badge: "6",
  },
  {
    text: "│   │   ├── MovieDetails.jsx",
    type: "interactive",
    fileKey: "movieDetailsJsx",
    badge: "7",
  },
  {
    text: "│   │   ├── Page404.jsx",
    type: "interactive",
    fileKey: "page404Jsx",
    badge: "16",
  },
  {
    text: "│   │   └── Presentation.jsx",
    type: "interactive",
    fileKey: "presentationJsx",
    badge: "11",
  },
  {
    text: "│   ├── App.css",
    type: "interactive",
    fileKey: "appCss",
    badge: "9",
  },
  {
    text: "│   ├── App.jsx",
    type: "interactive",
    fileKey: "appJsx",
    badge: "3",
  },
  {
    text: "│   ├── index.css",
    type: "interactive",
    fileKey: "indexCss",
    badge: "10",
  },
  {
    text: "│   └── main.jsx",
    type: "interactive",
    fileKey: "mainJsx",
    badge: "2",
  },
  { text: "├── _oxlintrc.json", type: "config", note: "reguli linter" },
  {
    text: "├── .env",
    type: "interactive",
    fileKey: "envSecurity",
    badge: "12",
  },
  {
    text: "├── .gitignore",
    type: "interactive",
    fileKey: "envSecurity",
    badge: "12",
  },
  {
    text: "├── index.html",
    type: "interactive",
    fileKey: "indexHtml",
    badge: "1",
  },
  { text: "├── package-lock.json", type: "config" },
  {
    text: "├── package.json",
    type: "config",
    note: "dependințe & scripturi npm",
  },
  { text: "├── postcss.config.js", type: "config", note: "procesare CSS" },
  { text: "├── README.md", type: "config", note: "documentația proiectului" },
  {
    text: "├── tailwind.config.js",
    type: "config",
    note: "configurare Tailwind",
  },
  {
    text: "└── vite.config.js",
    type: "config",
    note: "configurare bundler Vite",
  },
];

// EXPLICAȚII DETALIATE PENTRU PREZENTARE EXTINSĂ (#1 - #16)
const FILES_DETAILS = {
  indexHtml: {
    number: "1",
    name: "index.html",
    folder: "Rădăcina proiectului (/index.html)",
    tag: "HTML5 ENTRY POINT • ARHITECTURĂ SPA",
    accent: "#1F3A34",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    docLabel: "Documentație Oficială MDN — HTML5 & Meta Viewport",
    summary:
      "Acesta este singurul document HTML real al întregii aplicații. Într-un site web clasic (Multi-Page Application), fiecare click pe un link trimite o cerere nouă către server pentru a descărca un alt fișier .html, ceea ce duce la reîncărcarea paginii și pierderea stării din memorie. Într-o arhitectură Single Page Application (SPA), browserul încarcă acest fișier index.html o singură dată la intrarea pe site, iar de acolo întreaga navigare, afișarea filmelor și schimbarea paginilor sunt gestionate dinamic de JavaScript prin React.",
    techNote:
      "Concepte aplicate: Standardul HTML5, structura arborescentă <html> → <head> + <body>, setarea codificării UTF-8 pentru diacritice, configurarea etichetei meta viewport pentru adaptarea pe telefoane și tablete, conectarea resurselor statice din folderul public/ și încărcarea modulelor ES6 moderne (type='module').",
    code: `<!doctype html>
<html lang="ro">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CineStream - Căutare Filme & Seriale</title>
  </head>
  <body>
    <!-- Containerul unic în care React va injecta întreaga interfață -->
    <div id="root"></div>

    <!-- Punctul de pornire JavaScript gestionat de bundler-ul Vite -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
    codeWalkthrough: [
      {
        snippet: '<!doctype html> & <html lang="ro">',
        explanation:
          "Prima linie declară browserului că acest document respectă standardul modern HTML5, evitând modul de compatibilitate vechi (Quirks Mode). Atributul lang='ro' specifică faptul că limba principală a aplicației este româna, ceea ce ajută atât motoarele de căutare (SEO) să indexeze corect pagina, cât și tehnologiile asistive (cititoarele de ecran) să pronunțe corect textul.",
      },
      {
        snippet: '<meta charset="UTF-8" />',
        explanation:
          "Definește setul de caractere Unicode UTF-8. Fără această etichetă plasată în partea superioară a secțiunii <head>, diacriticele românești (ă, â, î, ș, ț) din titlurile filmelor, descrieri și meniuri ar putea fi afișate sub formă de simboluri eronate.",
      },
      {
        snippet: '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
        explanation:
          "Asociază pictograma vectorială (SVG) din folderul public/ cu tab-ul browserului. Avantajul formatului SVG față de vechiul format .ico este că rămâne perfect clar la orice rezoluție, inclusiv pe ecrane Retina sau 4K.",
      },
      {
        snippet:
          '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        explanation:
          "Aceasta este baza designului responsive pentru telefoane mobile și tablete. Ea instruiește browserul mobil să seteze lățimea paginii egală cu lățimea fizică a ecranului dispozitivului (width=device-width) și să nu aplice o micșorare automată a paginii, permițând claselor Tailwind CSS să funcționeze corect.",
      },
      {
        snippet: '<div id="root"></div>',
        explanation:
          "Reprezintă nodul-ancoră unic din arborele DOM (Document Object Model). La încărcarea inițială a fișierului HTML acest div este complet gol, dar imediat ce JavaScript-ul pornește, React preia acest element și construiește în interiorul lui bara de navigație, paginile, cardurile de filme și subsolul.",
      },
      {
        snippet: '<script type="module" src="/src/main.jsx"></script>',
        explanation:
          "Face legătura dintre HTML și logica aplicației React. Atributul type='module' activează sistemul nativ ES Modules din browserele moderne, permițând bundler-ului Vite să încarce fișierele modular și să ofere actualizare instantanee (Hot Module Replacement) în timpul dezvoltării.",
      },
    ],
  },

  mainJsx: {
    number: "2",
    name: "main.jsx",
    folder: "src/main.jsx",
    tag: "REACT BOOTSTRAP • VIRTUAL DOM",
    accent: "#365B52",
    docUrl: "https://react.dev/reference/react-dom/client/createRoot",
    docLabel: "Documentație Oficială React — createRoot & StrictMode",
    summary:
      "Fișierul main.jsx este punctul de intrare JavaScript al aplicației și reprezintă puntea de legătură dintre DOM-ul real al browserului (din index.html) și ecosistemul React. Aici se importă stilurile globale ale proiectului, se localizează elementul container #root și se inițializează motorul de randare React 18+ care va monta componenta rădăcină <App />.",
    techNote:
      "Concepte aplicate: Manipularea DOM-ului prin document.getElementById('root'), API-ul modern de randare concurentă createRoot() din pachetul react-dom/client, ordinea de încărcare a fișierelor CSS globale și modul de verificare <StrictMode>.",
    code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// 1. Identificăm elementul container din index.html
const rootElement = document.getElementById('root');

// 2. Inițializăm rădăcina Virtual DOM și randăm aplicația
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
    codeWalkthrough: [
      {
        snippet:
          "import { StrictMode } from 'react'; & import { createRoot } from 'react-dom/client';",
        explanation:
          "Importăm cele două instrumente esențiale pentru pornirea aplicației: createRoot este API-ul modern introdus în React 18 care activează randarea concurentă (Concurrent Rendering), iar StrictMode este un înveliș de diagnosticare folosit în timpul dezvoltării.",
      },
      {
        snippet: "import './index.css';",
        explanation:
          "Importăm fișierul CSS principal chiar înainte de componenta App. Acest lucru garantează că toate regulile de resetare Tailwind CSS, fonturile și culorile globale sunt deja încărcate în browser în momentul în care componentele încep să fie desenate pe ecran.",
      },
      {
        snippet: "const rootElement = document.getElementById('root');",
        explanation:
          "Folosim metoda standard JavaScript DOM pentru a obține o referință către elementul <div id='root'></div> scris în index.html. Acesta este singurul loc din toată aplicația în care interacționăm direct cu DOM-ul real al paginii.",
      },
      {
        snippet: "createRoot(rootElement).render(...)",
        explanation:
          "Creează rădăcina Virtual DOM-ului React asociată containerului nostru și declanșează prima randare a componentei <App />. De aici înainte, ori de câte ori se schimbă o stare (de exemplu când căutăm un film sau apăsăm pe Favorite), React calculează în memorie doar diferențele minime și actualizează eficient interfața.",
      },
      {
        snippet: "<StrictMode><App /></StrictMode>",
        explanation:
          "Componenta <StrictMode> nu afișează nimic vizibil pe ecran și nu afectează versiunea finală de producție, dar în timpul dezvoltării verifică automat dacă efectele (useEffect) sunt curățate corect și ne avertizează dacă folosim metode învechite.",
      },
    ],
  },

  appJsx: {
    number: "3",
    name: "App.jsx",
    folder: "src/App.jsx",
    tag: "NUCLEUL APLICAȚIEI • ROUTER & CONTEXT API",
    accent: "#C86D51",
    docUrl: "https://react.dev/reference/react/createContext",
    docLabel: "Documentație Oficială React — Context API & useEffect",
    summary:
      "App.jsx este centrul de comandă și arhitectura principală a aplicației CineStream. El îndeplinește trei roluri majore: configurează sistemul de rutare SPA pentru toate cele 7 rute ale aplicației (inclusiv ruta dinamică /show/:id, rubrica /games și ruta wildcard * pentru Page404), gestionează starea globală a listei de favorite sincronizată permanent cu memoria locală a browserului (localStorage) și aplică un șablon vizual unitar tuturor paginilor prin componenta PageWrapper.",
    techNote:
      "Concepte aplicate: Rutare declarativă cu createBrowserRouter și RouterProvider (definite în afara componentei pentru performanță), rute dinamice (/show/:id) și rute catch-all (*), React Context API (createContext + useContext), lazy state initialization în useState, sincronizare cu localStorage prin useEffect și compoziție prin props.children.",
    code: `const FavoritesContext = createContext();

// Șablon comun pentru toate paginile aplicației (Navbar sus + Footer jos)
function PageWrapper({ children }) {
  const { favoritesCount } = useContext(FavoritesContext);
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1F3A34]">
      <Navbar favoritesCount={favoritesCount} />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
      <footer className="border-t border-[#E5E0D8] py-6 px-4 text-center text-xs sm:text-sm font-medium text-[#4A524E]">
        Proiect Final - IT School, Aplicație de căutat filme, promotia 2026 @ Toate drepturile rezervate
      </footer>
    </div>
  );
}

// Configurarea rutelor SPA (inclusiv ruta wildcard * pentru Page404)
const router = createBrowserRouter([
  { path: "/", element: <Presentation /> },
  { path: "/acasa", element: <HomeRoute /> },
  { path: "/show/:id", element: <DetailsRoute /> },
  { path: "/favorites", element: <FavoritesRoute /> },
  { path: "/final", element: <FinalRoute /> },
  { path: "/games", element: <GameRoute /> },
  { path: "*", element: <NotFoundRoute /> },
]);

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("cinestream_favs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cinestream_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (show) => {
    setFavorites((prev) =>
      prev.some((item) => item.id === show.id)
        ? prev.filter((item) => item.id !== show.id)
        : [...prev, show]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, favoritesCount: favorites.length, toggleFavorite }}>
      <RouterProvider router={router} />
    </FavoritesContext.Provider>
  );
}`,
    codeWalkthrough: [
      {
        snippet: "const FavoritesContext = createContext();",
        explanation:
          "Creează un canal global de comunicare în React (Context API). Deoarece lista de favorite și numărul total de elemente salvate sunt necesare în mai multe locuri simultan — în Navbar pentru insigna numerică, în HomePage pe fiecare card, în MovieDetails și în pagina Favorites — Context API ne permite să le distribuim curat fără a le pasa manual din componentă în componentă.",
      },
      {
        snippet: "function PageWrapper({ children })",
        explanation:
          "Această componentă aplică principiul de programare DRY (Don't Repeat Yourself). În loc să duplicăm codul pentru bara de navigație (Navbar) și subsol (Footer) în fiecare pagină a aplicației, le definim o singură dată aici, iar conținutul specific fiecărei rute este injectat automat prin proprietatea specială React {children}. Clasa flex-grow pe <main> împinge mereu footer-ul în partea de jos a ecranului.",
      },
      {
        snippet:
          'const router = createBrowserRouter([ ..., { path: "*", element: <NotFoundRoute /> } ])',
        explanation:
          "Definește harta completă a rutelor aplicației în afara componentei App(), astfel încât instanța routerului să fie creată o singură dată. Include atât rutele principale (/, /acasa, /show/:id, /favorites, /final, /games), cât și ruta universală '*' care prinde orice adresă greșită și afișează Page404.",
      },
      {
        snippet:
          "useState(() => { const saved = localStorage.getItem('cinestream_favs'); ... })",
        explanation:
          "Folosim o funcție de inițializare leneșă (lazy state initialization) în interiorul hook-ului useState. Aceasta se execută o singură dată la pornirea aplicației, verifică dacă există deja seriale sau filme salvate anterior în localStorage-ul browserului și le transformă din text JSON înapoi într-un array JavaScript cu JSON.parse().",
      },
      {
        snippet:
          "useEffect(() => { localStorage.setItem('cinestream_favs', JSON.stringify(favorites)); }, [favorites])",
        explanation:
          "Acest efect monitorizează permanent array-ul favorites (trecut în lista de dependențe [favorites]). De fiecare dată când utilizatorul adaugă sau elimină un titlu, efectul se declanșează automat și salvează noua listă în localStorage, astfel încât datele să nu se piardă nici dacă utilizatorul închide tab-ul sau dă Refresh paginii.",
      },
      {
        snippet:
          "const toggleFavorite = (show) => { setFavorites((prev) => prev.some(...) ? prev.filter(...) : [...prev, show]); }",
        explanation:
          "Funcția de comutare (toggle) respectă regula fundamentală de imutabilitate din React: nu modificăm niciodată array-ul existent cu .push() sau .splice(). Verificăm cu .some() dacă ID-ul titlului există deja: dacă există, returnăm un nou array filtrat fără acel element (.filter()), iar dacă nu există, creăm un nou array care păstrează elementele vechi (...prev) și îl adaugă pe cel nou la final.",
      },
    ],
  },

  navbarJsx: {
    number: "4",
    name: "Navbar.jsx",
    folder: "src/components/Navbar.jsx",
    tag: "COMPONENTĂ DE NAVIGAȚIE • RESPONSIVE MOBIL & DESKTOP",
    accent: "#365B52",
    docUrl: "https://reactrouter.com/",
    docLabel: "Documentație Oficială React Router — Navigație & Componente",
    summary:
      "Navbar.jsx reprezintă bara de navigație superioară a aplicației, fixată în partea de sus a ferestrei (sticky) pentru acces rapid indiferent cât de mult derulează utilizatorul în catalog. Componenta este complet responsive: pe desktop și tablete afișează toate cele 5 secțiuni pe un singur rând (inclusiv rubrica '4. Games' imediat după '3. Final & Mulțumiri'), iar pe telefoane mobile se transformă într-un meniu compact cu buton hamburger și listă derulantă.",
    techNote:
      "Concepte aplicate: Elemente semantice HTML5 (<header>, <nav>), navigare client-side fără reîncărcare prin componenta <Link> din react-router-dom, detectarea rutei curente prin hook-ul useLocation(), randare condiționată pentru insigna de favorite și gestionarea meniului mobil prin useState.",
    code: `export default function Navbar({ favoritesCount }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { to: "/", label: "1. Prezentare", icon: Presentation, activeStyle: "bg-[#365B52] text-white shadow-sm" },
    { to: "/acasa", label: "2. Căutare Filme", icon: Film, activeStyle: "bg-[#365B52] text-white shadow-sm" },
    { to: "/favorites", label: "Favorite", icon: Heart, badge: favoritesCount, activeStyle: "bg-[#365B52] text-white shadow-sm" },
    { to: "/final", label: "3. Final & Mulțumiri", icon: Award, activeStyle: "bg-[#C86D51] text-white shadow-sm" },
    { to: "/games", label: "4. Games", icon: Gamepad2, activeStyle: "bg-[#1F3A34] text-white shadow-sm" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E5E0D8]">
      ...
    </header>
  );
}`,
    codeWalkthrough: [
      {
        snippet:
          "const location = useLocation(); const isActive = (path) => location.pathname === path;",
        explanation:
          "Hook-ul useLocation() din React Router ne oferă acces la obiectul locației curente din browser. Prin funcția ajutătoare isActive(), comparăm adresa URL actuală (location.pathname) cu destinația fiecărui buton din meniu, aplicând automat culoarea de evidențiere pe secțiunea în care se află utilizatorul.",
      },
      {
        snippet:
          "const navLinks = [ ... { to: '/games', label: '4. Games', icon: Gamepad2 } ];",
        explanation:
          "Am organizat elementele de navigație într-un array declarativ de obiecte. Acest tipar de scriere face codul mult mai curat și ușor de întreținut: în loc să repetăm structura HTML a butonului de 5 ori, parcurgem lista cu .map() și randăm dinamic iconița, eticheta și stilul activ pentru fiecare rubrică, inclusiv '4. Games' poziționată după '3. Final & Mulțumiri'.",
      },
      {
        snippet: "<Link to={item.to}> în loc de <a href={item.to}>",
        explanation:
          "Într-o aplicație React SPA, nu folosim tag-ul clasic HTML <a> pentru navigarea internă, deoarece acesta ar forța browserul să reîncarce întreaga pagină de la server. Componenta <Link> interceptează click-ul, schimbă URL-ul prin History API și randează instant noua pagină.",
      },
      {
        snippet: "sticky top-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md",
        explanation:
          "Această combinație de clase Tailwind fixează bara în partea de sus a ecranului (sticky top-0), îi oferă prioritate de afișare peste cardurile de filme (z-50) și aplică un efect modern de transluciditate (backdrop-blur-md) astfel încât conținutul să se vadă discret pe dedesubt la derulare.",
      },
      {
        snippet: "{item.badge > 0 && (<span>{item.badge}</span>)}",
        explanation:
          "Folosim operatorul logic && pentru randare condiționată: insigna numerică din dreptul butonului Favorite apare doar atunci când utilizatorul a salvat cel puțin un film sau serial (favoritesCount > 0), păstrând interfața aerisită atunci când lista este goală.",
      },
      {
        snippet: "hidden md:flex (desktop/tabletă) & md:hidden (mobil)",
        explanation:
          "Implementăm o adaptare completă pentru dispozitive mobile: pe ecrane medii și mari (md: 768px+) meniul este afișat orizontal pe un singur rând, iar pe telefoane se ascunde automat și lasă loc unui buton compact cu iconiță Menu/X care deschide panoul vertical de navigație.",
      },
    ],
  },

  showCardJsx: {
    number: "5",
    name: "ShowCard.jsx",
    folder: "src/components/ShowCard.jsx",
    tag: "COMPONENTĂ REUTILIZABILĂ • PROPS & DEFENSIVE CODING",
    accent: "#365B52",
    docUrl: "https://react.dev/learn/passing-props-to-a-component",
    docLabel: "Documentație Oficială React — Passing Props to a Component",
    summary:
      "ShowCard.jsx este unitatea vizuală fundamentală a catalogului CineStream. Rolul său este să prezinte într-un format compact, elegant și uniform fiecare film sau serial: afișează posterul la proporție cinematografică (2:3), anul lansării, nota medie din TMDB, butonul interactiv de salvare la favorite și link-ul către pagina de detalii. Datorită arhitecturii modulare, această componentă este reutilizată identic atât în pagina principală (HomePage), cât și în colecția personală (Favorites).",
    techNote:
      "Concepte aplicate: Arhitectură bazată pe componente reutilizabile, flux unidirecțional al datelor prin destructurarea props-urilor, programare defensivă cu Optional Chaining (?.) și valori de rezervă (fallback), prevenirea propagării evenimentelor (e.preventDefault) și rutare dinamică prin template literals.",
    code: `export default function ShowCard({ show, isFavorite, onToggleFavorite }) {
  const image =
    show.image?.medium ||
    "https://via.placeholder.com/210x295?text=Fara+Imagine";
  const rating = show.rating?.average || "N/A";
  const year = show.premiered ? new Date(show.premiered).getFullYear() : "N/A";

  return (
    <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      <div className="relative aspect-[2/3] bg-[#EAE5DC]">
        <img src={image} alt={show.name} className="w-full h-full object-cover" />
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(show);
          }}
          className={isFavorite ? "bg-[#C86D51] text-white" : "bg-white/90 text-[#1F3A34]"}
        >
          <Heart className={isFavorite ? "fill-current" : ""} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
        <div>
          <span className="text-xs text-[#6B726E]">{year} • ★ {rating}</span>
          <h3 className="font-bold text-[#1F3A34] line-clamp-1">{show.name}</h3>
        </div>
        <Link to={\`/show/\${show.id}\`}>Vezi Detalii</Link>
      </div>
    </div>
  );
}`,
    codeWalkthrough: [
      {
        snippet:
          "export default function ShowCard({ show, isFavorite, onToggleFavorite })",
        explanation:
          "Componenta ShowCard este o componentă de prezentare (stateless) care nu deține propria listă de favorite, ci primește tot ce are nevoie de la părinte prin destructurarea props-urilor: obiectul show cu datele filmului, boolean-ul isFavorite (true/false) și funcția callback onToggleFavorite.",
      },
      {
        snippet:
          "const image = show.image?.medium || 'https://via.placeholder.com/210x295?text=Fara+Imagine';",
        explanation:
          "Aici aplicăm programarea defensivă (Defensive Coding). Datele venite de la un API extern pot fi uneori incomplete — de exemplu, un film foarte nou sau foarte vechi poate să nu aibă poster. Operatorul Optional Chaining (?.) previne blocarea aplicației cu eroarea 'Cannot read properties of null', iar operatorul || furnizează o imagine de rezervă curată.",
      },
      {
        snippet:
          "const year = show.premiered ? new Date(show.premiered).getFullYear() : 'N/A';",
        explanation:
          "API-ul returnează data completă a premierei sub formă de text (de exemplu '2024-05-12'). Folosim constructorul nativ JavaScript new Date() și metoda .getFullYear() pentru a extrage doar anul lansării (2024), sau afișăm 'N/A' dacă data lipsește.",
      },
      {
        snippet:
          "onClick={(e) => { e.preventDefault(); onToggleFavorite(show); }}",
        explanation:
          "Butonul cu inimioară este poziționat absolut în colțul din dreapta sus al posterului. Apelăm e.preventDefault() pentru a ne asigura că apăsarea butonului nu declanșează alte acțiuni de navigare, iar apoi trimitem obiectul show înapoi către App.jsx prin funcția onToggleFavorite.",
      },
      {
        snippet:
          "className='font-bold text-[#1F3A34] line-clamp-1' & <Link to={`/show/${show.id}`}>",
        explanation:
          "Clasa Tailwind line-clamp-1 trunchiază elegant titlurile foarte lungi pe un singur rând cu puncte de suspensie, menținând toate cardurile din grid la aceeași înălțime. Link-ul construiește dinamic adresa unică /show/ID pentru fiecare titlu.",
      },
    ],
  },

  homePageJsx: {
    number: "6",
    name: "HomePage.jsx",
    folder: "src/pages/HomePage.jsx",
    tag: "CATALOG & CĂUTARE • TMDB API KEY + PROMISE.ALL",
    accent: "#C86D51",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    docLabel: "Documentație Oficială MDN — Fetch API & Promise.all()",
    summary:
      "HomePage.jsx este pagina principală de explorare a catalogului (/acasa). La deschidere, se conectează la serverele The Movie Database (TMDB API) folosind cheia personală securizată în fișierul .env, încarcă simultan 40 de filme și seriale populare ale săptămânii, permite căutarea în timp real după orice cuvânt cheie și oferă posibilitatea extinderii listei prin butonul 'Încarcă mai multe'.",
    techNote:
      "Concepte aplicate: Variabile de mediu în Vite (import.meta.env.VITE_TMDB_API_KEY), cereri HTTP asincrone paralele cu async/await și Promise.all(), funcții de adaptare/normalizare a datelor (Adapter Pattern), filtrare și eliminare duplicate cu structura Map, plus gestionarea completă a stărilor UI (loading, error, empty, results).",
    code: `const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Adapter: transformă obiectul TMDB în formatul așteptat de ShowCard și Favorites
const mapTmdbItem = (item) => ({
  id: item.id,
  name: item.name || item.title || "Fără titlu",
  image: item.poster_path ? { medium: \`\${IMG_BASE_URL}\${item.poster_path}\` } : null,
  rating: { average: item.vote_average ? Number(item.vote_average.toFixed(1)) : null },
  premiered: item.first_air_date || item.release_date || null,
});

export default function HomePage({ favorites, onToggleFavorite }) {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(true);

  const fetchInitialShows = async () => {
    const [res1, res2] = await Promise.all([
      fetch(\`\${BASE_URL}/trending/all/week?api_key=\${API_KEY}&language=ro-RO&page=1\`),
      fetch(\`\${BASE_URL}/trending/all/week?api_key=\${API_KEY}&language=ro-RO&page=2\`),
    ]);
    const [data1, data2] = await Promise.all([res1.json(), res2.json()]);
    const combined = [...(data1.results || []), ...(data2.results || [])]
      .filter((item) => item.media_type !== "person")
      .map(mapTmdbItem);
    setShows(Array.from(new Map(combined.map((i) => [i.id, i])).values()));
  };
  ...
}`,
    codeWalkthrough: [
      {
        snippet: "const API_KEY = import.meta.env.VITE_TMDB_API_KEY;",
        explanation:
          "Citește cheia de autentificare TMDB din variabila de mediu configurată în .env (local) sau în panoul Render (în producție). Astfel, codul sursă nu conține nicio cheie hardcodată și poate fi publicat în siguranță pe GitHub.",
      },
      {
        snippet:
          "const mapTmdbItem = (item) => ({ id: item.id, name: item.name || item.title, ... })",
        explanation:
          "Acesta este un exemplu practic de Adapter Pattern (funcție de normalizare). În baza de date TMDB, serialele folosesc proprietățile 'name' și 'first_air_date', în timp ce filmele folosesc 'title' și 'release_date'. Funcția mapTmdbItem uniformizează aceste diferențe într-o singură structură standardizată, astfel încât ShowCard și Favorites să funcționeze identic pentru ambele tipuri.",
      },
      {
        snippet:
          "const [res1, res2] = await Promise.all([fetch(...page=1), fetch(...page=2)]);",
        explanation:
          "Deoarece TMDB returnează maximum 20 de titluri per pagină, executăm două cereri HTTP simultan folosind Promise.all(). În loc să așteptăm pe rând după fiecare cerere, ambele pornesc în paralel și ne oferă 40 de filme și seriale populare încă de la prima deschidere a paginii.",
      },
      {
        snippet:
          ".filter((item) => item.media_type !== 'person') & new Map(...)",
        explanation:
          "Endpoint-ul mixt TMDB (trending/search multi) poate returna și actori sau regizori ('person'). Îi filtrăm pe aceștia pentru a afișa doar producții video, iar apoi folosim structura JavaScript Map indexată după ID pentru a elimina garantat orice eventual duplicat între pagini.",
      },
      {
        snippet:
          "Formularul de căutare (onSubmit) & butonul 'Încarcă mai multe'",
        explanation:
          "Când utilizatorul introduce un termen în bara de căutare, aplicația interoghează endpoint-ul /search/multi cu encodeURIComponent(searchTerm) pentru a gestiona corect spațiile și caracterele speciale. Butonul 'Încarcă mai multe' incrementează contorul page și adaugă încă 20 de rezultate la lista existentă.",
      },
    ],
  },

  movieDetailsJsx: {
    number: "7",
    name: "MovieDetails.jsx",
    folder: "src/pages/MovieDetails.jsx",
    tag: "RUTĂ DINAMICĂ (/show/:id) • TV & MOVIE + TRAILERE VIDEO",
    accent: "#C86D51",
    docUrl: "https://reactrouter.com/",
    docLabel: "Documentație Oficială React Router — Rutare Dinamică & Hooks",
    summary:
      "MovieDetails.jsx este pagina de prezentare detaliată a fiecărui film sau serial (/show/:id). Aceasta extrage ID-ul din URL, interoghează TMDB API verificând automat atât categoria serialelor (/tv/:id), cât și pe cea a filmelor (/movie/:id), încarcă distribuția principală a actorilor, afișează trailerul oficial YouTube și include un mecanism inteligent de fallback în engleză dacă sinopsisul în limba română nu este disponibil.",
    techNote:
      "Concepte aplicate: Rutare dinamică cu hook-ul useParams(), efecte reactive dependente de URL prin useEffect(..., [id]), strategii de fallback API (/tv/ → /movie/ și ro-RO → en-US), optimizarea cererilor prin append_to_response=credits,videos și player video YouTube responsive (aspect-video).",
    code: `const { id } = useParams();

useEffect(() => {
  const fetchDetails = async () => {
    // 1. Încercăm mai întâi ca serial (/tv/:id) + credits + videos
    let mediaType = "tv";
    let response = await fetch(
      \`\${BASE_URL}/tv/\${id}?api_key=\${API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null\`
    );

    // 2. Dacă nu există la seriale (404), încercăm ca film (/movie/:id)
    if (!response.ok) {
      mediaType = "movie";
      response = await fetch(
        \`\${BASE_URL}/movie/\${id}?api_key=\${API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null\`
      );
    }
    ...
  };
  fetchDetails();
}, [id]);`,
    codeWalkthrough: [
      {
        snippet: "const { id } = useParams();",
        explanation:
          "Hook-ul useParams() din react-router-dom citește parametrul dinamic :id definit în ruta /show/:id din App.jsx. De exemplu, dacă utilizatorul accesează /show/1003596, variabila id primește valoarea '1003596', pe care o folosim pentru a cere datele exacte ale acelui titlu.",
      },
      {
        snippet:
          "if (!response.ok) { mediaType = 'movie'; response = await fetch(.../movie/${id}...); }",
        explanation:
          "Aceasta este o rezolvare arhitecturală esențială: deoarece catalogul principal afișează atât seriale, cât și filme, iar în TMDB ele sunt separate pe două endpoint-uri distincte (/tv și /movie), codul verifică întâi dacă ID-ul este un serial, iar dacă primește răspuns 404 (!response.ok), reia automat cererea pe endpoint-ul /movie.",
      },
      {
        snippet:
          "append_to_response=credits,videos&include_video_language=ro,en,null",
        explanation:
          "O optimizare de performanță oferită de TMDB API: în loc să facem trei apeluri HTTP separate (unul pentru detalii, unul pentru distribuția actorilor și unul pentru trailere), primim toate cele trei seturi de date într-un singur răspuns JSON. Parametrul include_video_language asigură că găsim trailere chiar dacă nu sunt dublate în română.",
      },
      {
        snippet:
          "if (!overviewText) { const enRes = await fetch(...language=en-US); }",
        explanation:
          "Fallback lingvistic automat: unele seriale sau filme mai noi nu au încă sinopsisul tradus în limba română pe TMDB. Pentru a nu lăsa zona de descriere goală, aplicația face automat o cerere suplimentară în engleză (en-US) și afișează descrierea originală.",
      },
      {
        snippet:
          "youtubeVideos.find((v) => v.type === 'Trailer' && v.official) & <iframe src='https://www.youtube-nocookie.com/embed/...' />",
        explanation:
          "Filtrează lista de videoclipuri returnată de TMDB pentru a alege cel mai relevant trailer oficial YouTube și îl afișează într-un player responsive (clasa Tailwind aspect-video), oferind și un link direct către YouTube.",
      },
      {
        snippet: "useEffect(() => { ... }, [id]);",
        explanation:
          "Trecerea variabilei id în array-ul de dependențe al lui useEffect garantează că, dacă utilizatorul navighează de la un film la altul, componenta reîncarcă automat noile detalii fără a rămâne blocată pe filmul anterior.",
      },
    ],
  },

  favoritesJsx: {
    number: "8",
    name: "Favorites.jsx",
    folder: "src/pages/Favorites.jsx",
    tag: "GESTIONARE FAVORITE • LOCALSTORAGE & ȘTERGERE INDIVIDUALĂ",
    accent: "#365B52",
    docUrl:
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
    docLabel: "Documentație Oficială MDN — Web Storage API (localStorage)",
    summary:
      "Favorites.jsx este pagina dedicată colecției personale a utilizatorului (/favorites). Ea citește lista salvată din starea globală (sincronizată cu localStorage), tratează elegant situația în care utilizatorul nu a salvat încă niciun titlu și afișează colecția într-un grid responsive, oferind sub fiecare card un buton dedicat 'Elimină' pentru ștergerea individuală, controlată, câte un titlu pe rând.",
    techNote:
      "Concepte aplicate: Randare condiționată pentru tratarea stării goale (Empty State Pattern), randarea listelor dinamice în JSX prin .map(), importanța atributului key unic pentru reconcilierea Virtual DOM-ului, reutilizarea componentei ShowCard și acțiuni individuale per element.",
    code: `export default function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div className="space-y-8">
      <h1>Seriale & Filme Favorite ({favorites.length})</h1>

      {favorites.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center">
          <h2>Lista ta de favorite este goală</h2>
          <Link to="/acasa">Explorează catalogul</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {favorites.map((show) => (
            <div key={show.id} className="flex flex-col space-y-2">
              <ShowCard
                show={show}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
              />
              <button
                onClick={() => onToggleFavorite(show)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-[#FDF2EF] text-[#C86D51] border border-[#E5E0D8]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Elimină</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}`,
    codeWalkthrough: [
      {
        snippet: "{favorites.length === 0 ? (...) : (...)}",
        explanation:
          "Implementează tiparul UX 'Empty State': atunci când utilizatorul intră pe pagina de Favorite fără să fi salvat nimic, în loc să vadă un ecran gol, primește un mesaj prietenos și un buton de acțiune (<Link to='/acasa'>) care îl ghidează înapoi către catalog.",
      },
      {
        snippet:
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5",
        explanation:
          "Sistemul de grid responsive Tailwind CSS adaptează automat numărul de coloane în funcție de lățimea ecranului: 1 coloană pe telefoane mici, 2 pe telefoane mari, 3 pe tablete și 6 coloane pe monitoare desktop.",
      },
      {
        snippet: "favorites.map((show) => (<div key={show.id}>...</div>))",
        explanation:
          "Parcurge array-ul de favorite și generează câte un container pentru fiecare element. Atributul key={show.id} este obligatoriu în React deoarece îi permite algoritmului de reconciliere să știe exact care element din DOM a fost eliminat la ștergere, fără a redesena inutil restul cardurilor.",
      },
      {
        snippet:
          "<button onClick={() => onToggleFavorite(show)}>Elimină</button>",
        explanation:
          "Am ales o abordare sigură de ștergere individuală sub fiecare card (evitând ștergerea accidentală a întregii liste dintr-un singur click). Apăsarea butonului apelează funcția toggleFavorite din App.jsx, șterge doar acel film, actualizează instant contorul din Navbar și rescrie localStorage.",
      },
    ],
  },

  appCss: {
    number: "9",
    name: "App.css",
    folder: "src/App.css",
    tag: "ARHITECTURĂ CSS • VARIABILE & RESPONSIVE",
    accent: "#365B52",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting",
    docLabel: "Documentație Oficială MDN — CSS Nesting & @media Queries",
    summary:
      "App.css este foaia de stiluri personalizată a proiectului, care completează clasele utilitare Tailwind CSS cu reguli moderne de arhitectură CSS nativă. Acesta demonstrează utilizarea variabilelor CSS (Custom Properties) pentru consistența temei, imbricarea regulilor (CSS Nesting nativ fără preprocesor Sass), stări de accesibilitate pentru tastatură și Media Queries pentru adaptarea layout-ului pe tablete și telefoane.",
    techNote:
      "Concepte aplicate: Variabile CSS native (--accent, --accent-bg, --border), CSS Nesting nativ (&:hover, &:focus-visible), tranziții fluide (transition), accesibilitate prin contur de focus (outline-offset) și layout-uri Flexbox responsive prin @media queries.",
    code: `.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;

  &:hover {
    border-color: var(--accent-border);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}`,
    codeWalkthrough: [
      {
        snippet: "color: var(--accent); background: var(--accent-bg);",
        explanation:
          "Utilizează variabile CSS native (Custom Properties) definite la nivel de temă. Avantajul major al variabilelor CSS este că permit schimbarea întregii palete cromatice dintr-un singur loc, fără a căuta și înlocui manual coduri hexadecimale în zeci de reguli.",
      },
      {
        snippet:
          "border: 2px solid transparent; transition: border-color 0.3s;",
        explanation:
          "Rezervă din start spațiul pentru bordura de 2px folosind culoarea transparent. Astfel, la trecerea cursorului peste element (:hover), apariția bordurii colorate nu produce un salt vizual (layout shift) al elementelor din jur.",
      },
      {
        snippet:
          "&:hover { ... } & &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }",
        explanation:
          "Folosește sintaxa modernă de CSS Nesting nativ (suportată direct în browsere fără Sass/Less). Selectorul :focus-visible este o bună practică de accesibilitate (a11y): afișează un contur clar doar atunci când utilizatorul navighează cu tasta Tab de pe tastatură, nu și la click cu mouse-ul.",
      },
      {
        snippet:
          "@media (max-width: 1024px) { flex-direction: column; text-align: center; }",
        explanation:
          "Regulă Media Query imbricată care asigură adaptabilitatea pe ecrane mai înguste: pe desktop elementele sunt așezate orizontal (flex-direction: row implicit), iar sub pragul de 1024px trec automat pe verticală (column) și centrează textul pentru o citire confortabilă pe tabletă și telefon.",
      },
    ],
  },

  indexCss: {
    number: "10",
    name: "index.css",
    folder: "src/index.css",
    tag: "TAILWIND CSS • DE CE TAILWIND ȘI NU BOOTSTRAP",
    accent: "#1F3A34",
    docUrl: "https://tailwindcss.com/docs",
    docLabel: "Deschide Documentația Oficială Tailwind CSS",
    summary:
      "index.css este punctul central de stilizare al întregii aplicații, importat direct în main.jsx. Am ales arhitectura Utility-First a Tailwind CSS în locul Bootstrap pentru că oferă libertate totală asupra identității vizuale CineStream (#F7F5F0, #365B52, #C86D51) fără a suprascrie teme predefinite, se integrează nativ în Virtual DOM-ul React fără librării suplimentare (precum react-bootstrap) și elimină automat clasele nefolosite la compilare.",
    techNote:
      "Tailwind CSS vs. Bootstrap: 1) Personalizare nelimitată (clase atomice directe în JSX vs. componente rigide Bootstrap); 2) Zero conflicte cu DOM-ul React (nu necesită wrapper-e externe); 3) Performanță superioară la build (PostCSS păstrează strict clasele utilizate în proiect).",
    code: `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  min-height: 100vh;
  background-color: #f3ede2;
  color: #1c1917;
}`,
    codeWalkthrough: [
      {
        snippet: "@tailwind base;",
        explanation:
          "Injectează stilurile de normalizare (Preflight) ale Tailwind CSS. Acestea elimină diferențele implicite dintre browsere (Chrome, Firefox, Safari, Edge) privind dimensiunile titlurilor, spațierea listelor sau stilul butoanelor, oferind o bază uniformă.",
      },
      {
        snippet: "@tailwind components;",
        explanation:
          "Încarcă stratul de clase de componente configurate în tailwind.config.js sau prin plugin-uri, permițând combinarea regulilor complexe sub nume scurte.",
      },
      {
        snippet: "@tailwind utilities;",
        explanation:
          "Generează la compilare (prin PostCSS și Vite) toate clasele utilitare folosite efectiv în fișierele .jsx (cum ar fi flex, grid, rounded-2xl, sm:px-6, hover:bg-[#2A4841]), eliminând automat clasele nefolosite pentru un fișier CSS final cât mai mic și rapid — un avantaj major față de foaia de stiluri masivă din Bootstrap.",
      },
      {
        snippet: "De ce am ales Tailwind CSS în locul Bootstrap?",
        explanation:
          "Bootstrap impune un aspect vizual standardizat și necesită în React pachetul suplimentar react-bootstrap pentru a evita manipularea directă a DOM-ului. Cu Tailwind CSS, stilizăm direct elementele JSX folosind paleta noastră cromatică caldă, păstrând codul curat, modular și 100% compatibil cu React.",
      },
      {
        snippet:
          "body { margin: 0; min-height: 100vh; background-color: #f3ede2; color: #1c1917; }",
        explanation:
          "Elimină marginea albă implicită de 8px pe care browserele o pun pe <body>, garantează că pagina ocupă cel puțin 100% din înălțimea vizibilă a ecranului (100vh) și setează paleta cromatică caldă, odihnitoare pentru ochi.",
      },
    ],
  },

  presentationJsx: {
    number: "11",
    name: "Presentation.jsx",
    folder: "src/pages/Presentation.jsx",
    tag: "ETAPA 1 • PREZENTARE INTERACTIVĂ (/)",
    accent: "#C86D51",
    docUrl: "https://react.dev/reference/react/useState",
    docLabel: "Documentație Oficială React — Hook-ul useState & Evenimente",
    summary:
      "Presentation.jsx este motorul interactiv al prezentării proiectului (ruta principală '/'). În locul unei prezentări statice în PowerPoint sau PDF, am construit o aplicație interactivă direct în React, cu 9 slide-uri tematice, un Explorer complet al arborelui de fișiere (#1 – #16), ferestre modale cu explicații detaliate pe cod, controale de zoom (85%–145%) și navigație din tastatură.",
    techNote:
      "Concepte aplicate: Gestionarea stărilor multiple prin useState, ascultarea evenimentelor globale de tastatură (keydown) cu useEffect și funcție de curățare (cleanup), navigare programatică prin hook-ul useNavigate() și componente interne reutilizabile cu props.children.",
    code: `export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [modalExpanded, setModalExpanded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedFile && e.key === "Escape") return setSelectedFile(null);
      if (!selectedFile && e.key === "ArrowRight") nextSlide();
      if (!selectedFile && e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFile]);
  ...
}`,
    codeWalkthrough: [
      {
        snippet:
          "const [currentSlide, setCurrentSlide] = useState(0); & const [selectedFile, setSelectedFile] = useState(null);",
        explanation:
          "Gestionează interactivitatea paginii prin stări React: currentSlide reține indexul slide-ului activ (0–8), iar selectedFile reține obiectul fișierului selectat pentru a deschide fereastra modală cu explicațiile detaliate pe cod.",
      },
      {
        snippet:
          "const InteractiveFileCard = ({ fileKey, children }) => { ... }",
        explanation:
          "Sub-componentă internă reutilizabilă care încadrează cardurile de pe slide-urile 4, 5, 6 și 7. Primește cheia fișierului (fileKey) și conținutul vizual (children), adăugând automat efectele de hover, accesibilitatea la tasta Enter și deschiderea ferestrei de explicații.",
      },
      {
        snippet:
          "window.addEventListener('keydown', handleKeyDown); return () => window.removeEventListener(...);",
        explanation:
          "Permite prezentarea fluidă folosind săgețile stânga/dreapta de pe tastatură și închiderea ferestrei de cod cu tasta Escape. Funcția returnată de useEffect (cleanup function) dezactivează ascultătorul când părăsim prezentarea, prevenind pierderile de memorie (memory leaks).",
      },
      {
        snippet: "const navigate = useNavigate(); navigate('/acasa');",
        explanation:
          "Folosește hook-ul imperativ useNavigate() din React Router pentru a trece programatic din etapa de prezentare direct în catalogul live de filme (/acasa) sau în rubrica 4. Games (/games).",
      },
    ],
  },

  envSecurity: {
    number: "12",
    name: ".env & .gitignore",
    folder: "Rădăcina proiectului (/.env & /.gitignore)",
    tag: "SECURITATE API KEY • VARIABILE DE MEDIU & GIT",
    accent: "#1F3A34",
    docUrl: "https://vite.dev/guide/env-and-mode",
    docLabel: "Documentație Oficială Vite — Env Variables & Mode (.env)",
    summary:
      "Aceste două fișiere de configurare din rădăcina proiectului asigură securitatea cheii personale de acces la TMDB API. Cheia este stocată izolat în fișierul .env (pentru mediul local de dezvoltare) și exclusă explicit din controlul versiunilor prin .gitignore, astfel încât să nu fie niciodată publicată pe GitHub, iar în producție pe Render este injectată securizat din Environment Variables.",
    techNote:
      "Concepte aplicate: Securitatea aplicațiilor front-end, variabile de mediu în Vite (prefixul obligatoriu VITE_), accesare la compilare prin import.meta.env.VITE_TMDB_API_KEY și reguli de ignorare în Git (.gitignore).",
    code: `# 1. Fișierul .env (aflat în rădăcina proiectului, lângă package.json)
VITE_TMDB_API_KEY=cheia_mea_gratuita_tmdb

# 2. Fișierul .gitignore (protejează datele sensibile și folderele generate)
node_modules
dist
.env
.env.local`,
    codeWalkthrough: [
      {
        snippet: "VITE_TMDB_API_KEY=...",
        explanation:
          "Din motive de securitate, bundler-ul Vite nu expune automat toate variabilele sistemului de operare către codul din browser, ci doar pe cele care încep obligatoriu cu prefixul VITE_. Astfel avem control exact asupra datelor care ajung în aplicație.",
      },
      {
        snippet: "import.meta.env.VITE_TMDB_API_KEY",
        explanation:
          "Aceasta este expresia standard prin care fișierele HomePage.jsx și MovieDetails.jsx preiau cheia API. La rularea comenzii npm run build pe Render, Vite înlocuiește automat această expresie cu valoarea configurată în panoul de administrare Render.",
      },
      {
        snippet: ".env & .env.local în .gitignore",
        explanation:
          "Fișierul .gitignore îi spune sistemului Git ce fișiere să ignore atunci când urcăm codul pe GitHub. Includerea lui .env aici (alături de node_modules și dist) este o regulă de aur în dezvoltarea software profesională, prevenind expunerea cheilor API în repository-uri publice.",
      },
    ],
  },

  finalPageJsx: {
    number: "13",
    name: "FinalPage.jsx",
    folder: "src/pages/FinalPage.jsx",
    tag: "ETAPA 3 • CONCLUZII, COMPETENȚE & MULȚUMIRI (/final)",
    accent: "#365B52",
    docUrl: "https://lucide.dev/guide/packages/lucide-react",
    docLabel: "Documentație Oficială Lucide React — Componente Iconografice",
    summary:
      "FinalPage.jsx este pagina de sinteză și încheiere a parcursului de învățare (/final). Ea prezintă într-un format structurat și ușor de parcurs cele 10 etape și competențe tehnice dobândite de la prima sesiune de HTML până la dezvoltarea și publicarea aplicației finale React, alături de o secțiune dedicată de mulțumiri pentru trainerul Cristian Barbu și echipa IT School.",
    techNote:
      "Concepte aplicate: Separarea datelor statice de prezentarea vizuală printr-un array de obiecte (LEARNED_MODULES), randare dinamică cu .map(), transmiterea componentelor iconografice ca referințe în obiecte și navigare între etape cu <Link>.",
    code: `const LEARNED_MODULES = [
  { step: "01", title: "Fundamentul Web-ului", icon: Globe, accent: "#365B52", description: "..." },
  { step: "02", title: "CSS modern & framework-uri", icon: Palette, accent: "#C86D51", description: "..." },
  // ... toate cele 10 module până la Proiectul final individual
];

export default function FinalPage() {
  return (
    <div className="space-y-10 py-2">
      {/* Card Mulțumiri Trainer Cristian Barbu • IT School */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LEARNED_MODULES.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.step}>
              <IconComponent style={{ color: item.accent }} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}`,
    codeWalkthrough: [
      {
        snippet: "const LEARNED_MODULES = [ ... 10 etape ... ]",
        explanation:
          "Stochează informațiile despre cele 10 module ale cursului într-o structură de date curată (array de obiecte). Separarea datelor de codul JSX face pagina foarte ușor de extins sau actualizat fără a modifica structura vizuală.",
      },
      {
        snippet:
          "const IconComponent = item.icon; <IconComponent style={{ color: item.accent }} />",
        explanation:
          "Demonstrează tratarea componentelor React ca valori JavaScript de prim ordin: fiecare obiect din array păstrează o referință către iconița sa din biblioteca lucide-react, pe care o atribuim unei variabile cu majusculă (IconComponent) pentru a o putea randa ca tag JSX.",
      },
      {
        snippet:
          "grid grid-cols-1 md:grid-cols-2 gap-5 & navigarea între etape",
        explanation:
          "Afișează competențele pe o coloană pe telefon și pe două coloane pe tabletă/desktop, iar în partea de jos oferă butoane rapide către 1. Prezentare (/), 2. Căutare Filme (/acasa) și 4. Games (/games).",
      },
    ],
  },

  gamePageJsx: {
    number: "14",
    name: "GamePage.jsx",
    folder: "src/pages/GamePage.jsx",
    tag: "ETAPA 4 • RUBRICA 4. GAMES (/games)",
    accent: "#1F3A34",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe",
    docLabel:
      "Documentație Oficială MDN — Elementul <iframe> & Izolare Context",
    summary:
      "GamePage.jsx implementează rubrica '4. Games' din bara de navigație (/games). Aceasta integrează o aplicație interactivă scrisă în HTML, CSS și JavaScript pur (Vanilla JS) în interiorul proiectului React, izolând-o în folderul public/games/ și aliniind-o la aceeași paletă cromatică CineStream (#F7F5F0, #365B52, #C86D51), astfel încât să funcționeze fără conflicte de stiluri sau scripturi pe telefon, tabletă și desktop.",
    techNote:
      "Concepte aplicate: Izolarea aplicațiilor Vanilla JS în React prin folderul static public/games/ și elementul <iframe>, resetarea instantanee a stării jocului prin modificarea atributului key în React, unificarea temei cromatice prin variabile CSS și dimensionare adaptivă (viewport height).",
    code: `export default function GamePage() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-5 sm:p-7 flex justify-between">
        <h1>CineStream Games</h1>
        <button onClick={() => setReloadKey((prev) => prev + 1)}>
          Reîncarcă jocul
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-2 sm:p-3">
        <iframe
          key={reloadKey}
          src="/games/index.joc.html"
          title="CineStream Games"
          className="w-full h-[74vh] sm:h-[78vh] lg:h-[82vh] min-h-[500px] rounded-2xl border-0 bg-[#F7F5F0]"
        />
      </div>
    </div>
  );
}`,
    codeWalkthrough: [
      {
        snippet: 'src="/games/index.joc.html"',
        explanation:
          "Încarcă jocul direct din folderul static public/games/ (care conține index.joc.html, page2.joc.html, styles.joc.css și script.joc.js). Această arhitectură garantează că regulile CSS sau variabilele JavaScript ale jocului nu intră niciodată în conflict cu componentele React din restul aplicației.",
      },
      {
        snippet:
          "const [reloadKey, setReloadKey] = useState(0); & <iframe key={reloadKey} ... />",
        explanation:
          "Un truc elegant specific React: în mod normal, React păstrează același element DOM între randări. Când utilizatorul apasă butonul 'Reîncarcă jocul', incrementăm variabila reloadKey; văzând o cheie nouă, React distruge cadrul vechi și montează unul complet nou, resetând instant jocul de la început.",
      },
      {
        snippet: "w-full h-[74vh] sm:h-[78vh] lg:h-[82vh] min-h-[500px]",
        explanation:
          "Asigură o experiență optimă pe orice dispozitiv: cadrul ocupă 100% din lățimea containerului (w-full) și își ajustează proporțional înălțimea în funcție de ecranul telefonului (74vh), tabletei (78vh) sau monitorului desktop (82vh), având și o opțiune de deschidere pe tot ecranul.",
      },
    ],
  },

  publicAssets: {
    number: "15",
    name: "public/ (CB.png, LC.jpg, favicon.svg, icons.svg)",
    folder:
      "Folderul static public/ (/CB.png, /LC.jpg, /favicon.svg, /icons.svg)",
    tag: "RESURSE STATICE • SERVIRE DIN RĂDĂCINĂ & DRAG & DROP",
    accent: "#365B52",
    docUrl: "https://vite.dev/guide/assets#the-public-directory",
    docLabel:
      "Documentație Oficială Vite — The public Directory (Static Assets)",
    summary:
      "În loc să folosesc link-uri externe de pe internet sau să import pozele ca module în src/assets/, am ales o tehnică profesională de servire statică directă din folderul public/. Bundler-ul Vite copiază aceste fișiere neschimbate în rădăcina aplicației finale (/CB.png, /LC.jpg, /favicon.svg, /icons.svg), oferind căi fixe, independență totală față de servere terțe, înlocuire rapidă prin Drag & Drop fără a modifica codul și protecție împotriva erorilor la compilare.",
    techNote:
      "Concepte aplicate: Arhitectura static assets în Vite (public/ vs src/assets/), evitarea riscului de Link Rot și blocajelor CORS/Hotlinking, accesarea resurselor înainte de inițializarea React (în index.html) și programare defensivă prin evenimentul onError cu fallback vizual pe inițialele CB și LC.",
    code: `<!-- 1. Accesare directă din rădăcină în index.html (înainte de pornirea React) -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />

<!-- 2. Portret Trainer & Cursant cu Fallback automat pe inițiale (Presentation.jsx) -->
<div className="relative w-28 h-28 rounded-full bg-[#365B52]">
  <img
    src="/CB.png"
    alt="Cristian Barbu"
    onError={(e) => { e.currentTarget.style.display = "none"; }}
    className="w-full h-full object-cover z-10"
  />
  <span className="absolute text-2xl font-bold text-[#F7F5F0]">CB</span>
</div>`,
    codeWalkthrough: [
      {
        snippet: "De ce am evitat link-urile externe (URL-uri de pe internet)?",
        explanation:
          "Link-urile externe suferă de fenomenul 'Link Rot' (își pot schimba adresa sau pot fi șterse de serverul gazdă) și sunt adesea blocate de politici CORS sau anti-hotlinking atunci când aplicația este publicată pe un domeniu nou precum Render. Păstrând imaginile în proiect, aplicația este 100% autonomă, se încarcă instant și funcționează chiar și offline.",
      },
      {
        snippet: "De ce folderul public/ și nu importuri din src/assets/?",
        explanation:
          "Fișierele din src/assets/ sunt procesate de Vite și primesc nume criptate cu hash la compilare (ex: CB-8f92a.png). În schimb, fișierele din public/ își păstrează exact numele original în rădăcină (/CB.png, /LC.jpg). Astfel, pot înlocui oricând o fotografie prin simplu Drag & Drop în folderul public/ fără să ating codul JavaScript.",
      },
      {
        snippet:
          '<link rel="icon" type="image/svg+xml" href="/favicon.svg" /> & icons.svg',
        explanation:
          "Pictogramele browserului (favicon.svg) și elementele vectoriale (icons.svg) sunt cerute de browser încă din fișierul index.html, înainte ca JavaScript-ul React să pornească. Folderul public/ este singurul loc din care HTML-ul le poate accesa direct printr-o cale absolută din rădăcină.",
      },
      {
        snippet:
          'onError={(e) => { e.currentTarget.style.display = "none"; }} + Fallback CB / LC',
        explanation:
          "Aceasta este o măsură de siguranță la compilare și rulare: dacă o imagine este importată în JS și lipsește, Vite oprește compilarea cu eroare. Folosind calea statică /CB.png din public/, aplicația se compilează garantat, iar dacă fișierul lipsește, evenimentul onError ascunde imaginea spartă și lasă vizibil cercul stilizat cu inițialele CB sau LC.",
      },
    ],
  },

  page404Jsx: {
    number: "16",
    name: "Page404.jsx",
    folder: "src/pages/Page404.jsx",
    tag: "TRATARE ERORI RUTARE • WILDCARD ROUTE (*)",
    accent: "#C86D51",
    docUrl: "https://reactrouter.com/",
    docLabel:
      "Documentație Oficială React Router — Rută Wildcard (*) & Navigare",
    summary:
      "Page404.jsx este pagina de rezervă (Not Found) a aplicației, activată automat prin ruta universală wildcard (path: '*') din React Router ori de câte ori utilizatorul introduce o adresă URL inexistentă. În loc să afișeze o eroare tehnică brută, componenta păstrează șablonul PageWrapper (Navbar + Footer) și oferă o experiență prietenoasă cu opțiuni rapide de revenire în catalog.",
    techNote:
      "Concepte aplicate: Rută wildcard (path: '*') în createBrowserRouter, navigare declarativă cu <Link to='/acasa'>, navigare imperativă în istoricul browserului cu useNavigate() (navigate(-1)) și design responsive aliniat la paleta CineStream cu Tailwind CSS.",
    code: `// 1. În App.jsx — prinde orice rută necunoscută:
{
  path: "*",
  element: <NotFoundRoute />,
}

// 2. În Page404.jsx — navigare înapoi sau către catalog:
const navigate = useNavigate();
<Link to="/acasa">Înapoi la Căutare Filme</Link>
<button onClick={() => navigate(-1)}>Pagina anterioară</button>`,
    codeWalkthrough: [
      {
        snippet: 'path: "*" în createBrowserRouter (App.jsx)',
        explanation:
          "Caracterul asterisc (*) acționează ca o rută universală (catch-all) la finalul listei de rute. Dacă adresa din browser nu se potrivește cu niciuna dintre rutele valide (/, /acasa, /show/:id, /favorites, /final, /games), React Router randează automat componenta Page404.",
      },
      {
        snippet: "<PageWrapper><Page404 /></PageWrapper>",
        explanation:
          "Încadrarea paginii 404 în PageWrapper asigură consistența vizuală a aplicației: bara de navigație și subsolul rămân vizibile, astfel încât utilizatorul nu se simte blocat și poate accesa orice secțiune a site-ului.",
      },
      {
        snippet: "<Link to='/acasa'> & onClick={() => navigate(-1)}",
        explanation:
          "Oferă două căi intuitive de recuperare din eroare: link-ul principal duce direct în catalogul de filme (/acasa), iar butonul secundar folosește hook-ul useNavigate() cu parametrul -1 pentru a întoarce utilizatorul exact la pagina anterioară din istoricul browserului.",
      },
    ],
  },
};

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [modalExpanded, setModalExpanded] = useState(false);
  const navigate = useNavigate();

  const zoomIn = () => setZoomLevel((z) => Math.min(z + 15, 145));
  const zoomOut = () => setZoomLevel((z) => Math.max(z - 15, 85));
  const resetZoom = () => setZoomLevel(100);

  const InteractiveFileCard = ({ fileKey, children }) => {
    const file = FILES_DETAILS[fileKey];
    return (
      <div
        onClick={() => {
          setSelectedFile(file);
          setModalExpanded(false);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") setSelectedFile(file);
        }}
        className="group relative bg-white p-4 sm:p-5 rounded-2xl border border-[#E5E0D8] hover:border-[#365B52] shadow-sm hover:shadow-md transition-all cursor-pointer text-left flex flex-col justify-between"
      >
        <div>{children}</div>
        <div className="mt-4 pt-3 border-t border-[#F2EFE9] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#365B52] group-hover:text-[#C86D51] transition-colors">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Explicații &amp; Docs Oficiale
          </span>
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>
    );
  };

  const slides = [
    // SLIDE 1
    {
      id: 1,
      badge: "IT SCHOOL • PROIECT FINAL FRONT-END",
      render: () => (
        <div className="text-center max-w-3xl mx-auto space-y-5 sm:space-y-6 py-2 sm:py-4">
          <div className="inline-flex items-center justify-center p-3.5 sm:p-4 rounded-2xl bg-[#365B52] text-[#F7F5F0] shadow-md">
            <Film className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1F3A34] leading-tight">
            Proiect Final <br />
            <span className="text-[#365B52]">„Aplicație de căutat filme”</span>
          </h1>
          <p className="text-sm sm:text-lg text-[#6B726E] max-w-2xl mx-auto leading-relaxed">
            <strong>CineStream</strong> — Aplicație web Single Page Application
            (SPA) realizată în React, conectată la <strong>TMDB API</strong> cu{" "}
            <strong>API Key securizat</strong>, completată cu rubrica{" "}
            <strong>
              {" "}
              Prezentare, Căutare Filme, Favorite, Final & Mulțumiri, Games
            </strong>{" "}
            , pagină <strong>404</strong> și design responsive pentru telefon,
            tabletă și desktop.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
            <div className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white border border-[#E5E0D8] shadow-sm">
              <span className="text-[#6B726E]">Instituție: </span>
              <strong className="text-[#1F3A34]">IT School</strong>
            </div>
            <div className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white border border-[#E5E0D8] shadow-sm">
              <span className="text-[#6B726E]">Trainer: </span>
              <strong className="text-[#1F3A34]">Cristian Barbu</strong>
            </div>
            <div className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white border border-[#E5E0D8] shadow-sm">
              <span className="text-[#6B726E]">Cursant: </span>
              <strong className="text-[#C86D51]">Lupu Constantin</strong>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 2
    {
      id: 2,
      badge: "DESPRE TRAINER & CURSANT",
      render: () => (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1F3A34]">
              Mentorat &amp; Dezvoltare
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              O colaborare între îndrumarea tehnică și pasiunea pentru
              dezvoltare web
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E0D8] shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#365B52]/20 bg-[#365B52] flex items-center justify-center shadow-md">
                <img
                  src="/CB.png"
                  alt="Cristian Barbu"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover object-top z-10"
                />
                <span className="absolute text-2xl font-bold text-[#F7F5F0]">
                  CB
                </span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#365B52]/10 text-[#365B52] text-xs sm:text-sm font-semibold mb-2">
                  <GraduationCap className="w-3.5 h-3.5" /> Trainer IT School
                </span>
                <h3 className="text-xl font-bold text-[#1F3A34]">
                  Cristian Barbu
                </h3>
              </div>
              <p className="text-sm text-[#4A524E] leading-relaxed">
                Un mentor răbdător și atent la detalii, care ne-a ghidat de la
                fundamentele dezvoltării web până la arhitectura modernă în
                React, explicând clar legăturile dintre componente, fluxul
                datelor și bunele practici din industrie.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E0D8] shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#C86D51]/25 bg-[#C86D51] flex items-center justify-center shadow-md">
                <img
                  src="/LC.jpg"
                  alt="Lupu Constantin"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover object-top z-10"
                />
                <span className="absolute text-2xl font-bold text-[#F7F5F0]">
                  LC
                </span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C86D51]/15 text-[#C86D51] text-xs sm:text-sm font-semibold mb-2">
                  <UserCheck className="w-3.5 h-3.5" /> Cursant &amp; Autor
                  Proiect
                </span>
                <h3 className="text-xl font-bold text-[#1F3A34]">
                  Lupu Constantin
                </h3>
              </div>
              <p className="text-sm text-[#4A524E] leading-relaxed">
                Pasionat de tehnologie și interfețe intuitive. Am dezvoltat
                acest proiect pentru a integra tot ce am acumulat la curs:
                structură semantică, rutare dinamică, apeluri autentificate cu
                API Key către TMDB, persistența datelor și zona Games.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 3: STRUCTURA COMPLETĂ
    {
      id: 3,
      badge: "STRUCTURA INTEGRALĂ A PROIECTULUI • CLICK PE FIȘIERE",
      render: () => (
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              Structura Completă a Proiectului
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              Organizarea integrală pe straturi arhitecturale (click pe oricare
              fișier evidențiat din Explorer pentru explicații detaliate)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 bg-[#1F3A34] text-[#F7F5F0] p-4 rounded-2xl border border-[#365B52] shadow-md">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/15">
                <span className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E5E0D8]">
                  <FolderTree className="w-4 h-4 text-[#C86D51]" />
                  Explorer — Structură Proiect
                </span>
                <span className="text-xs text-[#A8B5B0]">Click pe fișiere</span>
              </div>

              <div className="max-h-[58vh] overflow-y-auto pr-1 space-y-0.5 font-mono text-xs sm:text-sm">
                {FULL_PROJECT_TREE.map((item, idx) => {
                  if (item.type === "interactive") {
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedFile(FILES_DETAILS[item.fileKey]);
                          setModalExpanded(false);
                        }}
                        className="w-full flex items-center justify-between px-2 py-1 rounded-lg bg-white/10 hover:bg-[#C86D51] text-white font-bold transition-colors cursor-pointer text-left"
                      >
                        <span className="truncate pr-2">{item.text}</span>
                        <span className="inline-flex items-center gap-1 text-xs bg-black/25 px-2 py-0.5 rounded-full flex-shrink-0">
                          #{item.badge} • cod
                        </span>
                      </button>
                    );
                  }

                  if (item.type === "root") {
                    return (
                      <div
                        key={idx}
                        className="font-bold text-[#F5B097] pb-1 text-xs sm:text-sm"
                      >
                        {item.text}
                      </div>
                    );
                  }

                  if (item.type === "folder") {
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between px-2 py-0.5 text-[#9AD1C2] font-semibold"
                      >
                        <span>{item.text}</span>
                        {item.note && (
                          <span className="text-xs font-sans text-white/50 italic hidden sm:inline">
                            {item.note}
                          </span>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between px-2 py-0.5 ${
                        item.type === "muted"
                          ? "text-white/40"
                          : item.type === "config"
                            ? "text-white/75"
                            : "text-white/85"
                      }`}
                    >
                      <span>{item.text}</span>
                      {item.note && (
                        <span className="text-xs font-sans text-white/45 italic hidden sm:inline">
                          {item.note}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3 max-h-[64vh] overflow-y-auto pr-1">
              {!imgError && (
                <div className="bg-white p-3 rounded-2xl border border-[#E5E0D8] shadow-sm flex justify-center">
                  <img
                    src="/arhitectura.png"
                    alt="Arhitectura Proiectului CineStream"
                    onError={() => setImgError(true)}
                    className="max-h-[22vh] w-auto object-contain rounded-xl"
                  />
                </div>
              )}

              <div
                onClick={() => {
                  setSelectedFile(FILES_DETAILS.publicAssets);
                  setModalExpanded(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    setSelectedFile(FILES_DETAILS.publicAssets);
                }}
                className="bg-white p-4 rounded-2xl border border-[#365B52]/40 hover:border-[#365B52] shadow-sm space-y-2 text-sm cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#1F3A34] flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#365B52]" />
                    <span>
                      1. Arhitectura Resurselor Statice (<code>public/</code>:
                      CB.png, LC.jpg, favicon.svg, icons.svg)
                    </span>
                  </h3>
                  <span className="text-xs font-bold text-[#365B52] underline">
                    #15 • Detalii
                  </span>
                </div>
                <p className="text-[#4A524E] leading-relaxed">
                  În locul link-urilor externe de pe internet (expuse riscului
                  de <em>Link Rot</em>, ștergere sau blocaje{" "}
                  <em>CORS/Hotlinking</em>) sau al importurilor clasice din{" "}
                  <code>src/assets/</code>, am ales servirea statică directă din
                  rădăcina folderului <code>public/</code>. Bundler-ul Vite
                  copiază aceste fișiere cu nume fixe (<code>/CB.png</code>,{" "}
                  <code>/LC.jpg</code>, <code>/favicon.svg</code>,{" "}
                  <code>/icons.svg</code>), permițând înlocuirea lor prin simplu{" "}
                  <strong>Drag &amp; Drop</strong> fără modificarea codului,
                  accesarea lor în <code>index.html</code> înainte de pornirea
                  React și protejarea aplicației la compilare printr-un{" "}
                  <strong>fallback vizual pe inițialele CB / LC</strong>.
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-2.5 text-sm">
                <h3 className="font-bold text-[#1F3A34]">
                  2. Organizarea modulară a codului sursă și a mediului de
                  build:
                </h3>
                <div className="space-y-2 text-[#4A524E] leading-relaxed">
                  <p>
                    <strong className="text-[#365B52]">
                      • Configurare &amp; Compilare (Rădăcină):
                    </strong>{" "}
                    <code>vite.config.js</code> gestionează serverul de
                    dezvoltare rapidă (HMR) și împachetarea pentru producție,{" "}
                    <code>tailwind.config.js</code> și{" "}
                    <code>postcss.config.js</code> compilează clasele utilitare
                    responsive, iar <code>package.json</code> centralizează
                    dependințele (React 18, React Router, Lucide Icons).
                  </p>
                  <p>
                    <strong className="text-[#C86D51]">
                      • Separarea responsabilităților în <code>src/</code>:
                    </strong>{" "}
                    Am împărțit codul între <code>components/</code> — piese
                    vizuale reutilizabile (<code>Navbar.jsx</code>,{" "}
                    <code>ShowCard.jsx</code>) — și <code>pages/</code> —
                    paginile corespunzătoare celor 7 rute SPA (
                    <code>Presentation</code>, <code>HomePage</code>,{" "}
                    <code>MovieDetails</code>, <code>Favorites</code>,{" "}
                    <code>FinalPage</code>, <code>GamePage</code>,{" "}
                    <code>Page404</code>).
                  </p>
                  <p>
                    <strong className="text-[#1F3A34]">
                      • Izolarea secțiunii 4. Games (<code>public/games/</code>
                      ):
                    </strong>{" "}
                    Mini-aplicația scrisă în HTML, CSS și JavaScript pur rulează
                    izolat în <code>public/games/</code> și este integrată în
                    ruta <code>/games</code> prin <code>GamePage.jsx</code>,
                    aliniată la aceeași paletă cromatică fără a interfera cu
                    Virtual DOM-ul React.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#C86D51]/40 shadow-sm space-y-1.5 text-sm">
                <h3 className="font-bold text-[#1F3A34] flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-[#C86D51]" />
                  <span>
                    3. Comunicare API &amp; Securitate (.env + .gitignore):
                  </span>
                </h3>
                <p className="text-[#4A524E] leading-relaxed">
                  <code>HomePage.jsx</code> și <code>MovieDetails.jsx</code>{" "}
                  comunică asincron cu <strong>TMDB REST API</strong> folosind
                  cheia personală izolată în <code>.env</code> (
                  <code>import.meta.env.VITE_TMDB_API_KEY</code>). Fișierul{" "}
                  <code>.env</code> este exclus din Git prin{" "}
                  <code>.gitignore</code> pentru a nu expune cheia pe GitHub,
                  fiind configurat securizat în <em>Environment Variables</em>{" "}
                  pe serverul de producție Render.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 4
    {
      id: 4,
      badge: "PASUL 1 & 2 • CLICK PE CARD PENTRU EXPLICAȚII & DOCS",
      render: () => (
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              1. index.html &amp; 2. main.jsx
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              Legătura dintre scheletul HTML5 responsive și aplicația React
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InteractiveFileCard fileKey="indexHtml">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#1F3A34] font-bold">
                  <FileCode className="w-5 h-5 text-[#365B52]" />
                  <span>1. index.html (Rădăcina DOM)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Unic document HTML al aplicației SPA, cu tag{" "}
                  <code>viewport</code> pentru telefoane/tablete și containerul{" "}
                  <code>#root</code>.
                </p>
                <pre className="bg-[#1F3A34] text-[#F7F5F0] p-3.5 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto">
                  {`<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>`}
                </pre>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="mainJsx">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#1F3A34] font-bold">
                  <Code2 className="w-5 h-5 text-[#C86D51]" />
                  <span>2. main.jsx (Montarea React)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Conectează DOM-ul real cu Virtual DOM-ul React prin{" "}
                  <code>createRoot</code> și încarcă <code>index.css</code>.
                </p>
                <pre className="bg-[#1F3A34] text-[#F7F5F0] p-3.5 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto">
                  {`createRoot(document.getElementById('root')).render(
  <App />
);`}
                </pre>
              </div>
            </InteractiveFileCard>
          </div>
        </div>
      ),
    },

    // SLIDE 5
    {
      id: 5,
      badge: "PASUL 3, 9 & 10 • App.jsx, App.css & Tailwind CSS vs. Bootstrap",
      render: () => (
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              3. App.jsx • 9. App.css • 10. index.css
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              Rutare SPA (inclusiv /games și ruta * 404), Context API și
              arhitectura de stilizare Tailwind CSS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InteractiveFileCard fileKey="appJsx">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <Code2 className="w-5 h-5 text-[#C86D51]" />
                  <span>3. App.jsx (Router &amp; Context)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Gestionează toate rutele (<code>/</code>, <code>/acasa</code>,{" "}
                  <code>/show/:id</code>, <code>/favorites</code>,{" "}
                  <code>/final</code>, <code>/games</code>, <code>*</code>) și{" "}
                  <code>localStorage</code>.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="appCss">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <Palette className="w-5 h-5 text-[#365B52]" />
                  <span>9. App.css (Stilizare CSS)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Variabile CSS native, CSS Nesting și Media Queries pentru
                  adaptare pe ecrane mici.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="indexCss">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <Palette className="w-5 h-5 text-[#1F3A34]" />
                  <span>10. index.css (Tailwind CSS)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Activează clasele utilitare responsive Tailwind CSS și tema
                  cromatică caldă.
                </p>
              </div>
            </InteractiveFileCard>
          </div>

          {/* Panou decizie arhitecturală: De ce Tailwind CSS și nu Bootstrap + link documentație oficială */}
          <div className="bg-white rounded-2xl border border-[#365B52]/35 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-1.5 text-sm">
              <div className="inline-flex items-center gap-2 font-bold text-[#1F3A34]">
                <Sparkles className="w-4 h-4 text-[#C86D51]" />
                <span>
                  Decizie de arhitectură: De ce am ales Tailwind CSS și am
                  renunțat la Bootstrap?
                </span>
              </div>
              <p className="text-[#4A524E] leading-relaxed">
                Spre deosebire de <strong>Bootstrap</strong> (care impune
                componente pre-stilizate și necesită pachetul suplimentar{" "}
                <code>react-bootstrap</code> pentru a evita conflictele cu
                DOM-ul React), <strong>Tailwind CSS</strong> oferă clase
                utilitare atomice direct în JSX, libertate completă pentru
                paleta <strong>CineStream</strong> (<code>#F7F5F0</code>,{" "}
                <code>#365B52</code>, <code>#C86D51</code>) și elimină automat
                stilurile nefolosite la compilare (<code>npm run build</code>).
              </p>
            </div>

            <a
              href="https://tailwindcss.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
            >
              <span>Documentație Tailwind CSS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ),
    },

    // SLIDE 6
    {
      id: 6,
      badge: "PASUL 4, 5 & 14 • COMPONENTE & RUBRICA 4. GAMES",
      render: () => (
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              4. Navbar.jsx • 5. ShowCard.jsx • 14. GamePage.jsx
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              Navigație responsive pe telefon/tabletă și rubrica 4. Games în
              aceeași paletă de culori
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <InteractiveFileCard fileKey="navbarJsx">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <LayoutTemplate className="w-5 h-5 text-[#365B52]" />
                  <span>4. Navbar.jsx</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Include butonul <strong>4. Games</strong> imediat după{" "}
                  <strong>3. Final &amp; Mulțumiri</strong> și un meniu mobil
                  tip dropdown pentru telefoane.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="showCardJsx">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <Layers className="w-5 h-5 text-[#C86D51]" />
                  <span>5. ShowCard.jsx</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Componentă reutilizabilă în catalog și favorite, cu imagini
                  fallback și rute dinamice.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="gamePageJsx">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-[#1F3A34]">
                  <Gamepad2 className="w-5 h-5 text-[#1F3A34]" />
                  <span>14. GamePage.jsx (/games)</span>
                </div>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Încarcă zona interactivă în aceeași paletă cromatică
                  CineStream, adaptată pentru telefon, tabletă și desktop.
                </p>
              </div>
            </InteractiveFileCard>
          </div>
        </div>
      ),
    },

    // SLIDE 7
    {
      id: 7,
      badge: "PAGINILE APLICAȚIEI & INTEGRAREA TMDB API KEY",
      render: () => (
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              Integrarea TMDB API Key &amp; Paginile Aplicației
            </h2>
            <p className="text-[#6B726E] text-sm mt-1">
              Click pe oricare card pentru detalii tehnice complete &amp;
              documentație oficială
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InteractiveFileCard fileKey="envSecurity">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F3A34] text-white text-xs sm:text-sm font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> 12. .env &amp;
                  .gitignore
                </span>
                <h3 className="font-bold text-[#1F3A34] text-base">
                  Securizare API Key
                </h3>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Cheia <code>VITE_TMDB_API_KEY</code> este izolată în{" "}
                  <code>.env</code> și protejată prin <code>.gitignore</code>.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="homePageJsx">
              <div className="space-y-2.5">
                <span className="px-2.5 py-1 rounded-full bg-[#365B52]/10 text-[#365B52] text-xs sm:text-sm font-bold">
                  6. HomePage.jsx
                </span>
                <h3 className="font-bold text-[#1F3A34] text-base">
                  TMDB API &amp; Căutare
                </h3>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Încarcă 40+ filme și seriale și permite căutarea în timp real.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="movieDetailsJsx">
              <div className="space-y-2.5">
                <span className="px-2.5 py-1 rounded-full bg-[#C86D51]/15 text-[#C86D51] text-xs sm:text-sm font-bold">
                  7. MovieDetails.jsx
                </span>
                <h3 className="font-bold text-[#1F3A34] text-base">
                  Detalii, Trailere &amp; Cast
                </h3>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Verifică atât serialele (<code>/tv/</code>), cât și filmele (
                  <code>/movie/</code>), plus trailerul oficial YouTube.
                </p>
              </div>
            </InteractiveFileCard>

            <InteractiveFileCard fileKey="page404Jsx">
              <div className="space-y-2.5">
                <span className="px-2.5 py-1 rounded-full bg-[#C86D51]/15 text-[#C86D51] text-xs sm:text-sm font-bold">
                  16. Page404.jsx (*)
                </span>
                <h3 className="font-bold text-[#1F3A34] text-base">
                  Pagină 404 Personalizată
                </h3>
                <p className="text-sm text-[#4A524E] leading-relaxed">
                  Prinde orice URL greșit (ruta <code>*</code>) și oferă
                  revenire rapidă în catalog.
                </p>
              </div>
            </InteractiveFileCard>
          </div>
        </div>
      ),
    },

    // SLIDE 8
    {
      id: 8,
      badge: "PROVOCĂRI TEHNICE & INTEGRARE API KEY",
      render: () => (
        <div className="max-w-5xl mx-auto space-y-5">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34]">
              Provocări Rezolvate &amp; Arhitectură Extinsă
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-3">
              <div className="flex items-center gap-2 font-bold text-[#C86D51]">
                <Wrench className="w-5 h-5" />
                <span>Provocări tehnice rezolvate</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#4A524E] leading-relaxed">
                <li>
                  <strong>1. Suport complet Filme + Seriale în TMDB:</strong> Am
                  adaptat <code>MovieDetails.jsx</code> să verifice atât{" "}
                  <code>/tv/:id</code>, cât și <code>/movie/:id</code>,
                  eliminând erorile la deschiderea filmelor din catalog.
                </li>
                <li>
                  <strong>2. Protejarea cheii API (.env + Render):</strong>{" "}
                  Cheia <code>VITE_TMDB_API_KEY</code> este ignorată în{" "}
                  <code>.gitignore</code> și configurată securizat în Render.
                </li>
                <li>
                  <strong>3. Resurse statice în public/ &amp; Page404:</strong>{" "}
                  Servire directă din rădăcină cu fallback pe inițiale și
                  tratarea adreselor greșite prin ruta wildcard <code>*</code>.
                </li>
              </ul>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-3">
              <div className="flex items-center gap-2 font-bold text-[#365B52]">
                <Sparkles className="w-5 h-5" />
                <span>Optimizări Responsive &amp; Funcționalități</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#4A524E] leading-relaxed">
                <li>
                  - <strong>Adaptare Mobil &amp; Tabletă:</strong> Meniu mobil
                  dedicat, grid-uri adaptive (1–6 coloane) și ferestre modale
                  scrollabile.
                </li>
                <li>
                  - <strong>Trailere video oficiale:</strong> Redare directă a
                  trailerelor YouTube în pagina de detalii a fiecărui titlu.
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 9
    {
      id: 9,
      badge: "FUNCȚIONALITATE & DEMO LIVE",
      render: () => (
        <div className="max-w-3xl mx-auto text-center space-y-6 py-2 sm:py-4">
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#1F3A34]">
            Cum funcționează aplicația în sine
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#365B52]">
                <Search className="w-5 h-5" />
                <span>1. Căutare Filme &amp; Seriale (TMDB API)</span>
              </div>
              <p className="text-sm text-[#4A524E] leading-relaxed">
                Căutare instantanee autentificată prin cheia din{" "}
                <code>.env</code>, cu afișare de postere, note, trailere video
                și detalii complete pentru filme și seriale.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] shadow-sm space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#C86D51]">
                <Heart className="w-5 h-5" />
                <span>2. Favorite &amp; 4. Games</span>
              </div>
              <p className="text-sm text-[#4A524E] leading-relaxed">
                Salvare și eliminare individuală la Favorite în{" "}
                <code>localStorage</code>, plus acces rapid la rubrica{" "}
                <strong>4. Games</strong> din bara de navigație.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate("/acasa")}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white font-bold text-sm sm:text-base shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Deschide CineStream
            </button>
            <button
              onClick={() => navigate("/games")}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#1F3A34] hover:bg-[#142723] text-white font-bold text-sm sm:text-base shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5" />
              Deschide 4. Games
            </button>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedFile) {
        if (e.key === "Escape") setSelectedFile(null);
        return;
      }
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFile]);

  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1F3A34] flex flex-col justify-between p-4 sm:p-8 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#C86D51]">
            {slides[currentSlide].badge}
          </span>
          <span className="text-xs sm:text-sm text-[#6B726E] font-medium">
            ({currentSlide + 1} / {slides.length})
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#E5E0D8] shadow-sm">
          <button
            onClick={zoomOut}
            className="p-1 text-[#6B726E] hover:text-[#1F3A34] cursor-pointer"
            title="Micșorează textul"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-sm font-bold text-[#1F3A34] min-w-[3rem] text-center">
            {zoomLevel}%
          </span>
          <button
            onClick={zoomIn}
            className="p-1 text-[#6B726E] hover:text-[#1F3A34] cursor-pointer"
            title="Mărește textul"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoomLevel !== 100 && (
            <button
              onClick={resetZoom}
              className="p-1 text-[#C86D51] hover:text-[#1F3A34] cursor-pointer ml-1"
              title="Resetează la 100%"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          onClick={() => navigate("/acasa")}
          className="text-xs sm:text-sm font-semibold text-[#6B726E] hover:text-[#1F3A34] underline transition-colors cursor-pointer"
        >
          Sari direct în aplicație →
        </button>
      </div>

      <div
        style={{ zoom: `${zoomLevel}%` }}
        className="max-w-6xl w-full mx-auto my-auto py-4 sm:py-6 transition-all"
      >
        {slides[currentSlide].render()}
      </div>

      <div className="max-w-6xl w-full mx-auto space-y-4">
        <div className="flex items-center justify-between border-t border-[#E5E0D8] pt-4 sm:pt-5 gap-2">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
              currentSlide === 0
                ? "text-[#B5B0A6] cursor-not-allowed"
                : "bg-white border border-[#E5E0D8] text-[#1F3A34] hover:bg-[#EAE5DC] cursor-pointer"
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Înapoi
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 sm:h-2.5 rounded-full transition-all cursor-pointer ${
                  index === currentSlide
                    ? "w-6 sm:w-8 bg-[#365B52]"
                    : "w-2 sm:w-2.5 bg-[#DCD6CC] hover:bg-[#B5B0A6]"
                }`}
                title={`Slide ${index + 1}`}
              />
            ))}
          </div>

          {isLastSlide ? (
            <button
              onClick={() => navigate("/acasa")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              Intră în aplicație <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              onClick={nextSlide}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              Înainte <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <footer className="text-center text-xs sm:text-sm font-medium text-[#4A524E] pt-1">
          Proiect Final - IT School, Aplicație de căutat filme, promotia 2026 @
          Toate drepturile rezervate
        </footer>
      </div>

      {selectedFile && (
        <div
          onClick={() => setSelectedFile(null)}
          className="fixed inset-0 z-50 bg-[#1F3A34]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ zoom: `${zoomLevel}%` }}
            className={`bg-[#F7F5F0] border border-[#E5E0D8] rounded-2xl shadow-2xl flex flex-col transition-all ${
              modalExpanded
                ? "w-full h-[94vh] max-w-6xl"
                : "w-full max-w-4xl max-h-[88vh]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-4 bg-white border-b border-[#E5E0D8] rounded-t-2xl flex-shrink-0">
              <div className="min-w-0">
                <span
                  style={{ backgroundColor: selectedFile.accent }}
                  className="inline-block px-2.5 py-0.5 rounded-full text-white text-xs sm:text-sm font-bold tracking-wider uppercase mb-1"
                >
                  {selectedFile.tag}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1F3A34] font-mono truncate">
                  {selectedFile.number}. {selectedFile.name}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {selectedFile.docUrl && (
                  <a
                    href={selectedFile.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C86D51] hover:bg-[#B25A3F] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Docs Oficiale</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={zoomOut}
                  className="hidden sm:inline-flex p-2 rounded-full bg-[#F7F5F0] hover:bg-[#EAE5DC] text-[#1F3A34] cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={zoomIn}
                  className="hidden sm:inline-flex p-2 rounded-full bg-[#F7F5F0] hover:bg-[#EAE5DC] text-[#1F3A34] cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setModalExpanded(!modalExpanded)}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-full bg-[#365B52] text-white text-sm font-semibold hover:bg-[#2A4841] items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  {modalExpanded ? "Normal" : "Mărește"}
                </button>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="p-2 rounded-full bg-[#FDF2EF] hover:bg-[#C86D51] text-[#C86D51] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5 flex-grow">
              <div className="bg-white p-4 rounded-xl border border-[#E5E0D8] space-y-2">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#365B52]">
                  Rolul fișierului în arhitectură
                </h4>
                <p className="text-sm text-[#1F3A34] leading-relaxed">
                  {selectedFile.summary}
                </p>
                {selectedFile.docUrl && (
                  <div className="pt-1">
                    <a
                      href={selectedFile.docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#365B52] hover:text-[#C86D51] underline transition-colors"
                    >
                      <span>{selectedFile.docLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="bg-[#EFECE6] p-4 rounded-xl border border-[#DCD6CC] space-y-1.5">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C86D51]">
                  Concepte &amp; Componente aplicate
                </h4>
                <p className="text-sm text-[#1F3A34] leading-relaxed">
                  {selectedFile.techNote}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1F3A34] flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-[#365B52]" />
                  Codul sursă al fișierului
                </h4>
                <pre className="bg-[#1F3A34] text-[#F7F5F0] p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto overflow-y-auto max-h-72 leading-relaxed">
                  {selectedFile.code}
                </pre>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E5E0D8] space-y-3">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#365B52]">
                  Explicație detaliată pe cod (ce face fiecare secvență și de
                  ce)
                </h4>
                <div className="space-y-3">
                  {selectedFile.codeWalkthrough.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] space-y-1.5"
                    >
                      <code className="inline-block px-2.5 py-1 rounded-md bg-[#1F3A34] text-[#F7F5F0] text-xs sm:text-sm font-mono break-all">
                        {step.snippet}
                      </code>
                      <p className="text-sm text-[#1F3A34] leading-relaxed">
                        {step.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
