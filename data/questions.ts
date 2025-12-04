import { CodeQuestion } from '@/types';

export const questions: CodeQuestion[] = [
  // ========================================
  // REACT BASICS - React perusteet
  // ========================================
  // ========================================
  // REACT BASICS - ABSOLUTE BEGINNER
  // ========================================
  {
    id: 'react-beginner-1',
    code: `function Tervehdys() {
  return <h1>Moi!</h1>;
}`,
    questionFi: 'Mikä tämä funktio on?',
    questionEn: 'What is this function?',
    correctAnswer: 'React-komponentti',
    wrongAnswers: ['Tavallinen funktio', 'HTML-elementti', 'CSS-tyyli'],
    explanationFi: 'Reactissa komponentit ovat funktioita, jotka palauttavat käyttöliittymän (JSX).',
    explanationEn: 'In React, components are functions that return the UI (JSX).',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-beginner-2',
    code: `return <h1>Otsikko</h1>;`,
    questionFi: 'Miltä kieleltä tämä näyttää?',
    questionEn: 'What language does this look like?',
    correctAnswer: 'HTML',
    wrongAnswers: ['Python', 'Java', 'C++'],
    explanationFi: 'React käyttää JSX-kieltä, joka näyttää HTML:ltä mutta toimii JavaScriptin sisällä.',
    explanationEn: 'React uses JSX, which looks like HTML but works inside JavaScript.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-beginner-3',
    code: `<Nappi />`,
    questionFi: 'Miten React-komponentti kirjoitetaan?',
    questionEn: 'How is a React component written?',
    correctAnswer: 'Isolla alkukirjaimella',
    wrongAnswers: ['Pienellä alkukirjaimella', 'Kokonaan isoilla', 'Numeroilla'],
    explanationFi: 'React-komponenttien nimet alkavat AINA isolla kirjaimella (esim. Nappi, ei nappi).',
    explanationEn: 'React component names ALWAYS start with a capital letter (e.g. Button, not button).',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-beginner-4',
    code: `<div>
  <h1>Moi</h1>
  <p>Mitä kuuluu?</p>
</div>`,
    questionFi: 'Miksi elementit on kääritty div-tagin sisään?',
    questionEn: 'Why are elements wrapped inside a div tag?',
    correctAnswer: 'Komponentin pitää palauttaa yksi elementti',
    wrongAnswers: ['Se näyttää paremmalta', 'HTML vaatii sen', 'Ei mitään syytä'],
    explanationFi: 'React-komponentin täytyy palauttaa vain yksi "juurielementti".',
    explanationEn: 'A React component must return only one "root element".',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-beginner-5',
    code: `function App() {
  return <Nappi />;
}`,
    questionFi: 'Mitä App-komponentti tekee?',
    questionEn: 'What does the App component do?',
    correctAnswer: 'Käyttää toista komponenttia (Nappi)',
    wrongAnswers: ['Poistaa Napin', 'Luo uuden HTML-sivun', 'Ei tee mitään'],
    explanationFi: 'Komponentit voivat käyttää toisia komponentteja. Tässä App näyttää Nappi-komponentin.',
    explanationEn: 'Components can use other components. Here App renders the Button component.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },

  {
    id: 'react-component-1',
    code: `function MyButton() {
  return (
    <button>Click me</button>
  );
}`,
    questionFi: 'Mikä tämä on?',
    questionEn: 'What is this?',
    correctAnswer: 'React-komponentti',
    wrongAnswers: ['JavaScript-luokka', 'HTML-elementti', 'CSS-tyyli'],
    explanationFi: 'Tämä on React-komponentti. Se on funktio, joka palauttaa JSX:ää.',
    explanationEn: 'This is a React component. It is a function that returns JSX.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-jsx-1',
    code: `<div>
  <h1>Hello</h1>
  <MyButton />
</div>`,
    questionFi: 'Mikä merkintämuoto tämä on?',
    questionEn: 'What markup syntax is this?',
    correctAnswer: 'JSX',
    wrongAnswers: ['HTML', 'XML', 'XHTML'],
    explanationFi: 'JSX on Reactin käyttämä merkintäkieli, joka näyttää HTML:ltä mutta toimii JavaScriptin sisällä.',
    explanationEn: 'JSX is a markup syntax used by React that looks like HTML but works inside JavaScript.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-export-1',
    code: `export default function App() {
  return <h1>Hello!</h1>;
}`,
    questionFi: 'Mitä "export default" tarkoittaa?',
    questionEn: 'What does "export default" mean?',
    correctAnswer: 'Tiedoston pääkomponentti',
    wrongAnswers: ['Valinnainen komponentti', 'Yksityinen funktio', 'Muuttuja'],
    explanationFi: 'export default määrittää tiedoston pääkomponentin, jota voi tuoda muualla.',
    explanationEn: 'export default specifies the main component in the file that can be imported elsewhere.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'react-naming-1',
    code: `<mybutton />
<MyButton />`,
    questionFi: 'Kumpi on oikea tapa nimetä React-komponentti?',
    questionEn: 'Which is the correct way to name a React component?',
    correctAnswer: '<MyButton />',
    wrongAnswers: ['<mybutton />', 'Molemmat toimivat', 'Kumpikaan ei toimi'],
    explanationFi: 'React-komponenttien nimet alkavat aina isolla kirjaimella. Pienellä kirjaimella olevat ovat HTML-elementtejä.',
    explanationEn: 'React component names always start with a capital letter. Lowercase names are HTML elements.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },

  // ========================================
  // JSX - JSX-syntaksi
  // ========================================
  {
    id: 'jsx-return-1',
    code: `function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>Hello!</p>
    </>
  );
}`,
    questionFi: 'Mitä <> ja </> tarkoittavat?',
    questionEn: 'What do <> and </> mean?',
    correctAnswer: 'Fragment (tyhjä kääre)',
    wrongAnswers: ['Kommentti', 'Taulukko', 'HTML-tag'],
    explanationFi: 'Fragment (<>) on tyhjä kääre, joka mahdollistaa usean elementin palautuksen ilman ylimääräistä DOM-elementtiä.',
    explanationEn: 'Fragment (<>) is an empty wrapper that allows returning multiple elements without extra DOM nodes.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'jsx-curly-1',
    code: `const user = { name: 'Maria' };

return <h1>{user.name}</h1>;`,
    questionFi: 'Mitä aaltosulkeet {} tekevät JSX:ssä?',
    questionEn: 'What do curly braces {} do in JSX?',
    correctAnswer: 'Suorittavat JavaScript-koodia',
    wrongAnswers: ['Luovat objektin', 'Määrittävät tyylin', 'Kommentoivat koodia'],
    explanationFi: 'Aaltosulkeilla pääset käyttämään JavaScript-muuttujia ja -lausekkeita JSX:n sisällä.',
    explanationEn: 'Curly braces let you use JavaScript variables and expressions inside JSX.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'jsx-className-1',
    code: `<img className="avatar" />`,
    questionFi: 'Miksi käytetään className eikä class?',
    questionEn: 'Why use className instead of class?',
    correctAnswer: 'class on varattu sana JS:ssä',
    wrongAnswers: ['Se on nopeampi', 'HTML ei tue classia', 'React pakottaa'],
    explanationFi: 'JavaScriptissä "class" on varattu sana, joten Reactissa käytetään className attribuuttina.',
    explanationEn: 'In JavaScript "class" is a reserved word, so React uses className as the attribute.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'jsx-style-1',
    code: `<div style={{ 
  backgroundColor: 'blue',
  padding: 20 
}}>`,
    questionFi: 'Miksi on kaksi aaltosulkuparia?',
    questionEn: 'Why are there two sets of curly braces?',
    correctAnswer: 'Ulommat JSX, sisemmät objekti',
    wrongAnswers: ['Virhe koodissa', 'Inline CSS vaatii', 'React-syntaksi'],
    explanationFi: 'Ulommat {} avaavat JSX-lausekkeen, sisemmät {} luovat JavaScript-objektin.',
    explanationEn: 'The outer {} opens JSX expression, inner {} creates a JavaScript object.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // STATE & HOOKS - Tila ja hookit
  // ========================================
  {
    id: 'hooks-useState-1',
    code: `const [count, setCount] = useState(0);`,
    questionFi: 'Mikä on count ja mikä setCount?',
    questionEn: 'What are count and setCount?',
    correctAnswer: 'Tila ja sen päivitysfunktio',
    wrongAnswers: ['Vakio ja muuttuja', 'Props ja callback', 'Ref ja effect'],
    explanationFi: 'useState palauttaa taulukon: nykyisen tilan arvon ja funktion sen päivittämiseen.',
    explanationEn: 'useState returns an array: the current state value and a function to update it.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'hooks-useState-2',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  
  function handleClick() {
    setCount(count + 1);
  }
  
  return <button onClick={handleClick}>
    Clicked {count} times
  </button>;
}`,
    questionFi: 'Mitä tapahtuu kun nappia klikataan?',
    questionEn: 'What happens when the button is clicked?',
    correctAnswer: 'count kasvaa yhdellä',
    wrongAnswers: ['Sivu latautuu uudelleen', 'Mitään ei tapahdu', 'Tulee virhe'],
    explanationFi: 'setCount päivittää tilan ja React renderöi komponentin uudelleen uudella arvolla.',
    explanationEn: 'setCount updates the state and React re-renders the component with the new value.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'hooks-rules-1',
    code: `function MyComponent() {
  if (condition) {
    const [value, setValue] = useState(0);
  }
}`,
    questionFi: 'Onko tämä koodi oikein?',
    questionEn: 'Is this code correct?',
    correctAnswer: 'Ei, hookeja ei voi kutsua ehdollisesti',
    wrongAnswers: ['Kyllä, toimii hyvin', 'Riippuu ehdosta', 'Vain funktioissa'],
    explanationFi: 'Hookeja voi kutsua vain komponentin ylätasolla, ei ehdollisten lauseiden sisällä.',
    explanationEn: 'Hooks can only be called at the top level of components, not inside conditions.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'hooks-useEffect-1',
    code: `useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);`,
    questionFi: 'Milloin tämä effect suoritetaan?',
    questionEn: 'When does this effect run?',
    correctAnswer: 'Kun count muuttuu',
    wrongAnswers: ['Joka renderissä', 'Vain kerran', 'Koskaan'],
    explanationFi: 'Riippuvuustaulukko [count] määrittää, että effect suoritetaan kun count muuttuu.',
    explanationEn: 'The dependency array [count] specifies that the effect runs when count changes.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'hooks-useEffect-2',
    code: `useEffect(() => {
  fetchData();
}, []);`,
    questionFi: 'Mitä tyhjä riippuvuustaulukko tarkoittaa?',
    questionEn: 'What does an empty dependency array mean?',
    correctAnswer: 'Suoritetaan vain mountissa',
    wrongAnswers: ['Ei koskaan suoriteta', 'Joka renderissä', 'Virhe syntaksissa'],
    explanationFi: 'Tyhjä taulukko [] tarkoittaa, että effect suoritetaan vain komponentin mountissa.',
    explanationEn: 'Empty array [] means the effect runs only when the component mounts.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USESTATE - useState hook syvemmin
  // ========================================
  {
    id: 'useState-object-1',
    code: `const [user, setUser] = useState({ name: '', age: 0 });

// Päivitetään vain nimi:
setUser({ ...user, name: 'Alice' });`,
    questionFi: 'Miksi käytetään spread-operaattoria?',
    questionEn: 'Why is the spread operator used?',
    correctAnswer: 'Säilytetään muut kentät',
    wrongAnswers: ['Nopeutukseen', 'Pakollinen syntaksi', 'Kopioidaan viite'],
    explanationFi: 'React ei yhdistä objekteja automaattisesti. Spread kopioi vanhat arvot ja päivittää halutun.',
    explanationEn: 'React does not merge objects automatically. Spread copies old values and updates the desired one.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useState-array-1',
    code: `const [items, setItems] = useState(['a', 'b']);

// Lisää uusi elementti:
setItems([...items, 'c']);`,
    questionFi: 'Miksi ei käytetä items.push()?',
    questionEn: 'Why not use items.push()?',
    correctAnswer: 'State pitää olla immutable',
    wrongAnswers: ['push on hitaampi', 'push ei toimi taulukoille', 'Ei eroa'],
    explanationFi: 'React tila on immutable - muutokset tehdään luomalla uusi taulukko, ei muokkaamalla vanhaa.',
    explanationEn: 'React state is immutable - changes are made by creating a new array, not modifying the old one.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useState-functional-1',
    code: `setCount(count + 1);
setCount(count + 1);
setCount(count + 1);`,
    questionFi: 'Kuinka paljon count kasvaa?',
    questionEn: 'How much does count increase?',
    correctAnswer: 'Yhdellä (1)',
    wrongAnswers: ['Kolmella (3)', 'Kahdella (2)', 'Virhe tapahtuu'],
    explanationFi: 'Kaikki käyttävät samaa count-arvoa. State päivittyy vasta seuraavassa renderissä.',
    explanationEn: 'All use the same count value. State updates only in the next render.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useState-functional-2',
    code: `setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);`,
    questionFi: 'Kuinka paljon count kasvaa nyt?',
    questionEn: 'How much does count increase now?',
    correctAnswer: 'Kolmella (3)',
    wrongAnswers: ['Yhdellä (1)', 'Kahdella (2)', 'Virhe tapahtuu'],
    explanationFi: 'Funktiomuoto (c => c + 1) käyttää aina uusinta arvoa jonossa.',
    explanationEn: 'Functional form (c => c + 1) always uses the latest value in the queue.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useState-lazy-1',
    code: `const [data, setData] = useState(() => {
  return expensiveComputation();
});`,
    questionFi: 'Miksi funktio annetaan useStatelle?',
    questionEn: 'Why is a function passed to useState?',
    correctAnswer: 'Lazy initialization (lasketaan vain kerran)',
    wrongAnswers: ['Nopeuttaa renderöintiä', 'Pakollinen syntaksi', 'Estää virheet'],
    explanationFi: 'Funktiolla alkuarvo lasketaan vain ensimmäisessä renderissä, ei joka kerta.',
    explanationEn: 'With a function, initial value is computed only on first render, not every time.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useState-batching-1',
    code: `function handleClick() {
  setCount(c => c + 1);
  setFlag(f => !f);
  setName('Alice');
}`,
    questionFi: 'Kuinka monta renderöintiä tapahtuu?',
    questionEn: 'How many renders occur?',
    correctAnswer: 'Yksi (batching)',
    wrongAnswers: ['Kolme', 'Kaksi', 'Nolla'],
    explanationFi: 'React 18+ niputtaa (batch) kaikki tilaPäivitykset yhdeksi renderöinniksi.',
    explanationEn: 'React 18+ batches all state updates into a single render.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USEEFFECT - useEffect hook syvemmin
  // ========================================
  {
    id: 'useEffect-cleanup-1',
    code: `useEffect(() => {
  const id = setInterval(() => tick(), 1000);
  
  return () => clearInterval(id);
}, []);`,
    questionFi: 'Mitä return-funktio tekee?',
    questionEn: 'What does the return function do?',
    correctAnswer: 'Cleanup (siivous unmountissa)',
    wrongAnswers: ['Palauttaa arvon', 'Estää efektin', 'Luo uuden intervallin'],
    explanationFi: 'Return-funktio on cleanup, joka suoritetaan kun komponentti unmountataan tai ennen efektin uudelleenajoa.',
    explanationEn: 'Return function is cleanup, runs when component unmounts or before effect re-runs.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useEffect-cleanup-2',
    code: `useEffect(() => {
  const controller = new AbortController();
  
  fetch(url, { signal: controller.signal })
    .then(res => res.json())
    .then(setData);
    
  return () => controller.abort();
}, [url]);`,
    questionFi: 'Miksi käytetään AbortControlleria?',
    questionEn: 'Why is AbortController used?',
    correctAnswer: 'Perutaan keskeneräinen fetch',
    wrongAnswers: ['Nopeutetaan hakua', 'Estetään virheitä', 'Pakollinen fetch:lle'],
    explanationFi: 'Jos url muuttuu ennen fetchin valmistumista, vanha haku perutaan race condition -ongelmien välttämiseksi.',
    explanationEn: 'If url changes before fetch completes, old fetch is cancelled to avoid race conditions.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useEffect-no-deps-1',
    code: `useEffect(() => {
  console.log('Effect ran');
});`,
    questionFi: 'Milloin tämä effect suoritetaan?',
    questionEn: 'When does this effect run?',
    correctAnswer: 'Joka renderissä',
    wrongAnswers: ['Vain kerran', 'Ei koskaan', 'Vain mountissa'],
    explanationFi: 'Ilman riippuvuustaulukkoa effect suoritetaan jokaisen renderöinnin jälkeen.',
    explanationEn: 'Without a dependency array, effect runs after every render.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'useEffect-missing-dep-1',
    code: `useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(timer);
}, []);`,
    questionFi: 'Mikä ongelma tässä on?',
    questionEn: 'What is the problem here?',
    correctAnswer: 'count on stale (vanha arvo)',
    wrongAnswers: ['Ei ongelmaa', 'clearInterval puuttuu', 'setInterval on väärä'],
    explanationFi: 'count pitäisi olla riippuvuuksissa, tai käyttää setCount(c => c + 1) funktiota.',
    explanationEn: 'count should be in dependencies, or use setCount(c => c + 1) function.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useEffect-async-1',
    code: `useEffect(() => {
  async function fetchData() {
    const res = await fetch(url);
    setData(await res.json());
  }
  fetchData();
}, [url]);`,
    questionFi: 'Miksi async funktio on sisällä?',
    questionEn: 'Why is async function inside?',
    correctAnswer: 'useEffect ei voi olla suoraan async',
    wrongAnswers: ['Nopeuttaa hakua', 'Parempi syntaksi', 'Pakollinen fetch:lle'],
    explanationFi: 'useEffect callback ei voi olla async, koska se palauttaisi Promisen cleanup-funktion sijaan.',
    explanationEn: 'useEffect callback cannot be async because it would return a Promise instead of cleanup.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USECONTEXT - useContext hook
  // ========================================
  {
    id: 'useContext-create-1',
    code: `const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Page />
    </ThemeContext.Provider>
  );
}`,
    questionFi: 'Mikä on Providerin rooli?',
    questionEn: 'What is the role of Provider?',
    correctAnswer: 'Tarjoaa arvon lapsille',
    wrongAnswers: ['Luo uuden contextin', 'Kuluttaa contextin', 'Tallentaa tilan'],
    explanationFi: 'Provider välittää arvon kaikille sen sisällä oleville komponenteille.',
    explanationEn: 'Provider passes the value to all components inside it.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useContext-consume-1',
    code: `function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click</button>;
}`,
    questionFi: 'Mitä useContext palauttaa?',
    questionEn: 'What does useContext return?',
    correctAnswer: 'Lähimmän Providerin arvon',
    wrongAnswers: ['Aina oletusarvon', 'Uuden contextin', 'Provider-komponentin'],
    explanationFi: 'useContext palauttaa arvon lähimmältä ylöspäin löytyvältä Providerilta.',
    explanationEn: 'useContext returns the value from the nearest Provider above.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useContext-default-1',
    code: `const ThemeContext = createContext('light');

function Button() {
  // Ei Provideria ylempänä
  const theme = useContext(ThemeContext);
  console.log(theme);
}`,
    questionFi: 'Mikä theme on kun Provider puuttuu?',
    questionEn: 'What is theme when Provider is missing?',
    correctAnswer: '"light" (oletusarvo)',
    wrongAnswers: ['undefined', 'null', 'Virhe tapahtuu'],
    explanationFi: 'Kun Provideria ei ole, useContext palauttaa createContextille annetun oletusarvon.',
    explanationEn: 'Without Provider, useContext returns the default value given to createContext.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useContext-update-1',
    code: `const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <LoginPage />
    </UserContext.Provider>
  );
}`,
    questionFi: 'Miten Context-arvoa voi muuttaa?',
    questionEn: 'How can Context value be changed?',
    correctAnswer: 'Yhdistämällä useState Provideriin',
    wrongAnswers: ['Suoraan contextista', 'useContext-hookilla', 'Ei voi muuttaa'],
    explanationFi: 'Context itsessään ei ole state. Muuttamiseen tarvitaan useState Provider-tasolla.',
    explanationEn: 'Context itself is not state. useState at Provider level is needed for changes.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEREDUCER - useReducer hook
  // ========================================
  {
    id: 'useReducer-basic-1',
    code: `function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    default: return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });`,
    questionFi: 'Mitä dispatch tekee?',
    questionEn: 'What does dispatch do?',
    correctAnswer: 'Lähettää actionin reducerille',
    wrongAnswers: ['Päivittää staten suoraan', 'Kutsuu funktiota', 'Luo uuden staten'],
    explanationFi: 'dispatch lähettää action-objektin reducerille, joka päättää miten state päivittyy.',
    explanationEn: 'dispatch sends an action object to the reducer, which decides how state updates.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useReducer-action-1',
    code: `dispatch({ type: 'added', item: { id: 1, text: 'Hello' } });`,
    questionFi: 'Mikä on action-objekti?',
    questionEn: 'What is an action object?',
    correctAnswer: 'Kuvaus siitä mitä tapahtui',
    wrongAnswers: ['Uusi state', 'Callback-funktio', 'Reducer-funktio'],
    explanationFi: 'Action on objekti, joka kuvaa mitä käyttäjä teki tai mitä tapahtui.',
    explanationEn: 'Action is an object describing what the user did or what happened.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useReducer-vs-useState-1',
    code: `// useState
const [items, setItems] = useState([]);

// useReducer
const [items, dispatch] = useReducer(itemsReducer, []);`,
    questionFi: 'Milloin suosia useReduceria?',
    questionEn: 'When to prefer useReducer?',
    correctAnswer: 'Monimutkaisella tilalogiikalla',
    wrongAnswers: ['Aina', 'Yksinkertaisella tilalla', 'API-kutsuissa'],
    explanationFi: 'useReducer sopii kun tilalogiikka on monimutkaista tai useita päivitystapoja.',
    explanationEn: 'useReducer fits when state logic is complex or has many update methods.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useReducer-immer-1',
    code: `function reducer(state, action) {
  switch (action.type) {
    case 'added':
      return [...state, action.item];
    case 'deleted':
      return state.filter(i => i.id !== action.id);
    default:
      return state;
  }
}`,
    questionFi: 'Miksi luodaan uusi taulukko?',
    questionEn: 'Why create a new array?',
    correctAnswer: 'Reducer ei saa mutatoida',
    wrongAnswers: ['Nopeuttaa renderöintiä', 'Pakollinen syntaksi', 'Kopioi viitteet'],
    explanationFi: 'Reducerien pitää olla puhtaita funktioita - ne palauttavat uuden staten, eivät muokkaa vanhaa.',
    explanationEn: 'Reducers must be pure functions - they return new state, not modify old.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USECALLBACK - useCallback hook
  // ========================================
  {
    id: 'useCallback-basic-1',
    code: `const handleClick = useCallback(() => {
  console.log('Clicked!');
}, []);`,
    questionFi: 'Mitä useCallback tekee?',
    questionEn: 'What does useCallback do?',
    correctAnswer: 'Muistaa funktion viitteen',
    wrongAnswers: ['Kutsuu funktiota', 'Luo uuden funktion', 'Nopeuttaa funktiota'],
    explanationFi: 'useCallback palauttaa muistetun funktion, joka säilyy samana renderien välillä.',
    explanationEn: 'useCallback returns a memoized function that stays the same between renders.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useCallback-deps-1',
    code: `const handleSubmit = useCallback((e) => {
  e.preventDefault();
  sendMessage(roomId, message);
}, [roomId, message]);`,
    questionFi: 'Milloin funktio luodaan uudelleen?',
    questionEn: 'When is the function recreated?',
    correctAnswer: 'Kun roomId tai message muuttuu',
    wrongAnswers: ['Joka renderissä', 'Ei koskaan', 'Vain mountissa'],
    explanationFi: 'Funktio luodaan uudelleen vain kun riippuvuudet muuttuvat.',
    explanationEn: 'Function is recreated only when dependencies change.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useCallback-memo-1',
    code: `const Parent = () => {
  const handleClick = useCallback(() => {
    doSomething();
  }, []);
  
  return <MemoChild onClick={handleClick} />;
};

const MemoChild = React.memo(({ onClick }) => {
  return <button onClick={onClick}>Click</button>;
});`,
    questionFi: 'Miksi useCallback on tärkeä tässä?',
    questionEn: 'Why is useCallback important here?',
    correctAnswer: 'Estää MemoChildin turhan renderöinnin',
    wrongAnswers: ['Nopeuttaa klikkausta', 'Pakollinen memo:lle', 'Ei ole tärkeä'],
    explanationFi: 'Ilman useCallbackia uusi funktioviite rikkoisi React.memo:n optimoinnin.',
    explanationEn: 'Without useCallback, new function reference would break React.memo optimization.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEMEMO - useMemo hook
  // ========================================
  {
    id: 'useMemo-basic-1',
    code: `const sortedItems = useMemo(() => {
  return items.slice().sort((a, b) => a.name.localeCompare(b.name));
}, [items]);`,
    questionFi: 'Mitä useMemo tekee?',
    questionEn: 'What does useMemo do?',
    correctAnswer: 'Muistaa lasketun arvon',
    wrongAnswers: ['Lajittelee taulukon', 'Luo kopion', 'Nopeuttaa sortia'],
    explanationFi: 'useMemo muistaa tuloksen ja laskee uudelleen vain kun riippuvuudet muuttuvat.',
    explanationEn: 'useMemo memoizes the result and recalculates only when dependencies change.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useMemo-when-1',
    code: `// Vaihtoehto A
const doubled = items.map(i => i * 2);

// Vaihtoehto B
const doubled = useMemo(() => items.map(i => i * 2), [items]);`,
    questionFi: 'Kumpi on parempi yksinkertaiselle laskennalle?',
    questionEn: 'Which is better for simple calculation?',
    correctAnswer: 'A (useMemo on ylilyönti)',
    wrongAnswers: ['B aina', 'Sama asia', 'Riippuu itemsistä'],
    explanationFi: 'useMemo lisää monimutkaisuutta. Käytä vain kalliille laskuille tai referenssin säilyttämiseen.',
    explanationEn: 'useMemo adds complexity. Use only for expensive calculations or keeping references.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useMemo-vs-useCallback-1',
    code: `// useMemo
const value = useMemo(() => computeValue(a), [a]);

// useCallback
const fn = useCallback(() => doSomething(a), [a]);`,
    questionFi: 'Mitä eroa näillä on?',
    questionEn: 'What is the difference?',
    correctAnswer: 'useMemo = arvo, useCallback = funktio',
    wrongAnswers: ['Ei eroa', 'useCallback on nopeampi', 'useMemo funktioille'],
    explanationFi: 'useMemo muistaa lasketun arvon, useCallback muistaa funktion viitteen.',
    explanationEn: 'useMemo memoizes computed value, useCallback memoizes function reference.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USEREF - useRef hook
  // ========================================
  {
    id: 'useRef-dom-1',
    code: `function TextInput() {
  const inputRef = useRef(null);
  
  function handleClick() {
    inputRef.current.focus();
  }
  
  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus</button>
    </>
  );
}`,
    questionFi: 'Mitä inputRef.current sisältää?',
    questionEn: 'What does inputRef.current contain?',
    correctAnswer: 'DOM input-elementin',
    wrongAnswers: ['React komponentin', 'Input:n arvon', 'null'],
    explanationFi: 'ref={inputRef} kytkee DOM-elementin refiin, jolloin current on itse elementti.',
    explanationEn: 'ref={inputRef} connects DOM element to ref, so current is the element itself.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useRef-mutable-1',
    code: `function Timer() {
  const intervalRef = useRef(null);
  
  function start() {
    intervalRef.current = setInterval(() => tick(), 1000);
  }
  
  function stop() {
    clearInterval(intervalRef.current);
  }
  // ...
}`,
    questionFi: 'Miksi intervalRef eikä useState?',
    questionEn: 'Why intervalRef instead of useState?',
    correctAnswer: 'Ei aiheuta renderöintiä',
    wrongAnswers: ['On nopeampi', 'useState ei toimi', 'Pakollinen intervalleille'],
    explanationFi: 'useRef.current voi muuttua ilman renderöintiä - sopii arvoille joita ei näytetä.',
    explanationEn: 'useRef.current can change without render - fits values not displayed.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useRef-render-1',
    code: `function Counter() {
  const countRef = useRef(0);
  
  function handleClick() {
    countRef.current++;
    console.log(countRef.current);
  }
  
  return <button onClick={handleClick}>{countRef.current}</button>;
}`,
    questionFi: 'Mikä ongelma tässä on?',
    questionEn: 'What is the problem here?',
    correctAnswer: 'Näyttö ei päivity',
    wrongAnswers: ['Ei ongelmaa', 'countRef ei toimi', 'console.log ei toimi'],
    explanationFi: 'ref.current muutos ei aiheuta renderöintiä, joten näyttö näyttää vanhan arvon.',
    explanationEn: 'ref.current change does not trigger render, so display shows old value.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useRef-previous-1',
    code: `function usePrevious(value) {
  const ref = useRef();
  
  useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
}`,
    questionFi: 'Mitä tämä custom hook tekee?',
    questionEn: 'What does this custom hook do?',
    correctAnswer: 'Palauttaa edellisen arvon',
    wrongAnswers: ['Palauttaa nykyisen arvon', 'Vertaa arvoja', 'Tallentaa historian'],
    explanationFi: 'Effect päivittää refin JÄLKEEN renderöinnin, joten funktio palauttaa vanhan arvon.',
    explanationEn: 'Effect updates ref AFTER render, so function returns previous value.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USELAYOUTEFFECT - useLayoutEffect hook
  // ========================================
  {
    id: 'useLayoutEffect-1',
    code: `useLayoutEffect(() => {
  const { height } = ref.current.getBoundingClientRect();
  setHeight(height);
}, []);`,
    questionFi: 'Miten useLayoutEffect eroaa useEffectistä?',
    questionEn: 'How does useLayoutEffect differ from useEffect?',
    correctAnswer: 'Suoritetaan ennen piirtoa',
    wrongAnswers: ['Ei eroa', 'On nopeampi', 'Toimii vain DOM:lla'],
    explanationFi: 'useLayoutEffect suoritetaan synkronisesti DOM-muutosten jälkeen, ennen selaimen piirtoa.',
    explanationEn: 'useLayoutEffect runs synchronously after DOM changes, before browser paint.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useLayoutEffect-when-1',
    code: `// Mittaa elementin koko ja aseta tyyli sen mukaan
useLayoutEffect(() => {
  const rect = tooltipRef.current.getBoundingClientRect();
  tooltipRef.current.style.top = \`\${rect.height}px\`;
}, []);`,
    questionFi: 'Miksi useLayoutEffect eikä useEffect?',
    questionEn: 'Why useLayoutEffect instead of useEffect?',
    correctAnswer: 'Vältetään visuaalinen vilkkuminen',
    wrongAnswers: ['On nopeampi', 'useEffect ei toimisi', 'Parempi käytäntö'],
    explanationFi: 'useLayoutEffect estää vilkkumisen koska muutos tapahtuu ennen näyttöä.',
    explanationEn: 'useLayoutEffect prevents flicker because change happens before display.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEID - useId hook
  // ========================================
  {
    id: 'useId-1',
    code: `function PasswordField() {
  const id = useId();
  
  return (
    <>
      <label htmlFor={id}>Password:</label>
      <input id={id} type="password" />
    </>
  );
}`,
    questionFi: 'Miksi käytetään useId:tä?',
    questionEn: 'Why use useId?',
    correctAnswer: 'Uniikki ID server/client yhteensopivasti',
    wrongAnswers: ['Nopeampi kuin Math.random', 'Pakollinen labeleille', 'Luo salasanan'],
    explanationFi: 'useId luo uniikin ID:n joka on sama palvelimella ja selaimessa (hydration).',
    explanationEn: 'useId creates unique ID that matches on server and client (hydration).',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USETRANSITION - useTransition hook
  // ========================================
  {
    id: 'useTransition-1',
    code: `const [isPending, startTransition] = useTransition();

function handleClick() {
  startTransition(() => {
    setSearchResults(filterItems(query));
  });
}`,
    questionFi: 'Mitä startTransition tekee?',
    questionEn: 'What does startTransition do?',
    correctAnswer: 'Merkitsee päivityksen ei-kiireelliseksi',
    wrongAnswers: ['Nopeuttaa päivitystä', 'Peruuttaa päivityksen', 'Ajastaa päivityksen'],
    explanationFi: 'startTransition kertoo Reactille että päivitys ei ole kiireellinen - UI voi pysyä responsiivisena.',
    explanationEn: 'startTransition tells React the update is not urgent - UI can stay responsive.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useTransition-pending-1',
    code: `const [isPending, startTransition] = useTransition();

return (
  <>
    <input onChange={e => {
      startTransition(() => setQuery(e.target.value));
    }} />
    {isPending && <Spinner />}
    <Results query={query} />
  </>
);`,
    questionFi: 'Mitä isPending kertoo?',
    questionEn: 'What does isPending tell?',
    correctAnswer: 'Onko transitio kesken',
    wrongAnswers: ['Onko virhe', 'Onko data ladattu', 'Onko input fokuksessa'],
    explanationFi: 'isPending on true kun React vielä prosessoi startTransitionin sisällä olevaa päivitystä.',
    explanationEn: 'isPending is true when React is still processing the update inside startTransition.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEDEFERREDVALUE - useDeferredValue hook
  // ========================================
  {
    id: 'useDeferredValue-1',
    code: `function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  
  const results = useMemo(
    () => filterItems(deferredQuery),
    [deferredQuery]
  );
  
  return <List items={results} />;
}`,
    questionFi: 'Mitä useDeferredValue tekee?',
    questionEn: 'What does useDeferredValue do?',
    correctAnswer: 'Viivästyttää arvon päivitystä',
    wrongAnswers: ['Muistaa arvon', 'Peruuttaa päivityksen', 'Nopeuttaa laskentaa'],
    explanationFi: 'useDeferredValue palauttaa arvon joka "laahaa perässä" - React voi priorisoida kiireelliset päivitykset.',
    explanationEn: 'useDeferredValue returns a value that "lags behind" - React can prioritize urgent updates.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEIMPERATIVEHANDLE - useImperativeHandle hook
  // ========================================
  {
    id: 'useImperativeHandle-1',
    code: `const MyInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    scrollIntoView: () => inputRef.current.scrollIntoView()
  }));
  
  return <input ref={inputRef} />;
});`,
    questionFi: 'Mitä useImperativeHandle tekee?',
    questionEn: 'What does useImperativeHandle do?',
    correctAnswer: 'Räätälöi mitä ref paljastaa',
    wrongAnswers: ['Luo uuden refin', 'Estää ref:n käytön', 'Automaattinen focus'],
    explanationFi: 'useImperativeHandle rajaa mitä metodeja parent voi kutsua ref:n kautta.',
    explanationEn: 'useImperativeHandle limits what methods parent can call through ref.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // STATE PATTERNS - Tilapatternit
  // ========================================
  {
    id: 'state-immutable-1',
    code: `// Väärin
user.name = 'Alice';
setUser(user);

// Oikein
setUser({ ...user, name: 'Alice' });`,
    questionFi: 'Miksi ensimmäinen tapa on väärin?',
    questionEn: 'Why is the first way wrong?',
    correctAnswer: 'Mutatoi olemassaolevaa objektia',
    wrongAnswers: ['Syntaksi on väärin', 'setUser ei toimi', 'Ei eroa'],
    explanationFi: 'React ei huomaa muutosta jos objektin viite pysyy samana. Luo aina uusi objekti.',
    explanationEn: 'React does not detect change if object reference stays same. Always create new object.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'state-nested-1',
    code: `const [user, setUser] = useState({
  name: 'Alice',
  address: { city: 'Helsinki', zip: '00100' }
});

// Päivitä city:
setUser({
  ...user,
  address: { ...user.address, city: 'Espoo' }
});`,
    questionFi: 'Miksi tarvitaan kaksi spread-operaattoria?',
    questionEn: 'Why are two spread operators needed?',
    correctAnswer: 'Kopioidaan molemmat tasot',
    wrongAnswers: ['Syntaksivirhe', 'Yksi riittäisi', 'Nopeuttaa kopiointia'],
    explanationFi: 'Spread kopioi vain yhden tason. Sisäkkäiset objektit pitää kopioida erikseen.',
    explanationEn: 'Spread copies only one level. Nested objects must be copied separately.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'state-derived-1',
    code: `function TodoList({ todos }) {
  const [filter, setFilter] = useState('all');
  
  // Laskettu arvo, ei state
  const filteredTodos = todos.filter(t => 
    filter === 'all' || t.status === filter
  );
  
  return <List items={filteredTodos} />;
}`,
    questionFi: 'Miksi filteredTodos ei ole statessa?',
    questionEn: 'Why is filteredTodos not in state?',
    correctAnswer: 'Voidaan laskea olemassaolevista',
    wrongAnswers: ['Ei mahdu stateen', 'Olisi hitaampi', 'useState ei tue taulukoita'],
    explanationFi: 'Vältä turhaa statea. Jos arvo voidaan laskea propseista/statesta, älä tallenna sitä.',
    explanationEn: 'Avoid unnecessary state. If value can be computed from props/state, do not store it.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'state-controlled-1',
    code: `// Controlled
<input value={text} onChange={e => setText(e.target.value)} />

// Uncontrolled
<input defaultValue="initial" ref={inputRef} />`,
    questionFi: 'Mitä eroa on controlled ja uncontrolled inputilla?',
    questionEn: 'What is the difference between controlled and uncontrolled input?',
    correctAnswer: 'React hallitsee arvoa vs DOM hallitsee',
    wrongAnswers: ['Ei eroa', 'Controlled on nopeampi', 'Uncontrolled ei toimi'],
    explanationFi: 'Controlled: React omistaa arvon (value). Uncontrolled: DOM omistaa (defaultValue/ref).',
    explanationEn: 'Controlled: React owns value. Uncontrolled: DOM owns (defaultValue/ref).',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'state-key-reset-1',
    code: `<Profile key={userId} userId={userId} />`,
    questionFi: 'Mitä tapahtuu kun userId muuttuu?',
    questionEn: 'What happens when userId changes?',
    correctAnswer: 'Komponentti resetoidaan kokonaan',
    wrongAnswers: ['Vain propsit päivittyvät', 'Ei mitään', 'Virhe tapahtuu'],
    explanationFi: 'Key:n muutos aiheuttaa komponentin unmountin ja uuden mountin - kaikki state nollautuu.',
    explanationEn: 'Key change causes unmount and new mount - all state resets.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'state-preserve-1',
    code: `{isPlayerA ? (
  <Counter person="A" />
) : (
  <Counter person="B" />
)}`,
    questionFi: 'Säilyykö Counterin state kun pelaaja vaihtuu?',
    questionEn: 'Does Counter state persist when player changes?',
    correctAnswer: 'Kyllä, sama paikka puussa',
    wrongAnswers: ['Ei, eri komponentit', 'Riippuu propseista', 'Virhe tapahtuu'],
    explanationFi: 'React säilyttää staten kun komponentti on samassa paikassa. Käytä key:tä resetointiin.',
    explanationEn: 'React preserves state when component is in same position. Use key for reset.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // CUSTOM HOOKS - Omat hookit
  // ========================================
  {
    id: 'custom-hook-1',
    code: `function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return size;
}`,
    questionFi: 'Mikä tekee tästä custom hookin?',
    questionEn: 'What makes this a custom hook?',
    correctAnswer: 'use-alkuinen nimi ja käyttää hookeja',
    wrongAnswers: ['return-lause', 'useState käyttö', 'useEffect käyttö'],
    explanationFi: 'Custom hook on funktio jonka nimi alkaa "use" ja joka käyttää muita hookeja.',
    explanationEn: 'Custom hook is a function starting with "use" that uses other hooks.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'custom-hook-2',
    code: `function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue];
}`,
    questionFi: 'Mitä hyötyä on custom hookista?',
    questionEn: 'What is the benefit of a custom hook?',
    correctAnswer: 'Logiikan uudelleenkäyttö',
    wrongAnswers: ['Nopeuttaa suoritusta', 'Parempi tyypitys', 'Vähentää renderöintejä'],
    explanationFi: 'Custom hookit mahdollistavat tilan ja efektien logiikan jakamisen komponenttien välillä.',
    explanationEn: 'Custom hooks allow sharing state and effect logic between components.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'custom-hook-rules-1',
    code: `// Väärin - ei ala "use":lla
function getWindowSize() {
  const [size, setSize] = useState(0);
  // ...
}

// Oikein
function useWindowSize() {
  const [size, setSize] = useState(0);
  // ...
}`,
    questionFi: 'Miksi "use"-etuliite on tärkeä?',
    questionEn: 'Why is the "use" prefix important?',
    correctAnswer: 'React tarkistaa hookien säännöt',
    wrongAnswers: ['On vain käytäntö', 'Nopeuttaa suoritusta', 'Pakollinen syntaksi'],
    explanationFi: 'use-etuliite kertoo Reactille ja lintereille että funktio noudattaa hookien sääntöjä.',
    explanationEn: 'use prefix tells React and linters that the function follows hook rules.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // USEDEBUGVALUE - useDebugValue hook
  // ========================================
  {
    id: 'useDebugValue-1',
    code: `function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  
  useDebugValue(isOnline ? 'Online' : 'Offline');
  
  // ...
  return isOnline;
}`,
    questionFi: 'Mitä useDebugValue tekee?',
    questionEn: 'What does useDebugValue do?',
    correctAnswer: 'Näyttää arvon React DevToolsissa',
    wrongAnswers: ['Logittaa konsoliin', 'Pysäyttää debuggeriin', 'Validoi arvon'],
    explanationFi: 'useDebugValue lisää labelin custom hookille React DevTools -näkymässä.',
    explanationEn: 'useDebugValue adds a label to custom hook in React DevTools view.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useDebugValue-format-1',
    code: `useDebugValue(date, date => date.toDateString());`,
    questionFi: 'Miksi toinen parametri on funktio?',
    questionEn: 'Why is the second parameter a function?',
    correctAnswer: 'Lazy formatting (suoritetaan vain tarvittaessa)',
    wrongAnswers: ['Pakollinen syntaksi', 'Muuntaa tyypin', 'Nopeuttaa suoritusta'],
    explanationFi: 'Formatointifunktio suoritetaan vain kun DevTools on auki - säästää suorituskykyä.',
    explanationEn: 'Formatting function runs only when DevTools is open - saves performance.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USESYNCEXTERNALSTORE - ulkoinen store
  // ========================================
  {
    id: 'useSyncExternalStore-1',
    code: `function useWindowWidth() {
  const width = useSyncExternalStore(
    (callback) => {
      window.addEventListener('resize', callback);
      return () => window.removeEventListener('resize', callback);
    },
    () => window.innerWidth
  );
  return width;
}`,
    questionFi: 'Mihin useSyncExternalStore on tarkoitettu?',
    questionEn: 'What is useSyncExternalStore for?',
    correctAnswer: 'Ulkoisen datalähteen tilauksen',
    wrongAnswers: ['Sisäisen tilan hallintaan', 'API-kutsuihin', 'LocalStorage käyttöön'],
    explanationFi: 'useSyncExternalStore tilaa ulkoisen storen (kuten browser API) muutokset turvallisesti.',
    explanationEn: 'useSyncExternalStore subscribes to external store (like browser API) changes safely.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useSyncExternalStore-server-1',
    code: `const data = useSyncExternalStore(
  subscribe,
  getSnapshot,
  getServerSnapshot  // Kolmas parametri
);`,
    questionFi: 'Mihin kolmatta parametria käytetään?',
    questionEn: 'What is the third parameter used for?',
    correctAnswer: 'Server-side renderöintiin',
    wrongAnswers: ['Fallback-arvoon', 'Virheen käsittelyyn', 'Cachen hallintaan'],
    explanationFi: 'getServerSnapshot antaa alkuarvon palvelinrenderöinnissä kun store ei ole käytettävissä.',
    explanationEn: 'getServerSnapshot provides initial value during server render when store is unavailable.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // USEINSERTIONEFFECT - CSS-in-JS kirjastoille
  // ========================================
  {
    id: 'useInsertionEffect-1',
    code: `// CSS-in-JS kirjaston sisällä
useInsertionEffect(() => {
  const style = document.createElement('style');
  style.textContent = '.btn { color: blue; }';
  document.head.appendChild(style);
  return () => style.remove();
}, []);`,
    questionFi: 'Milloin useInsertionEffect suoritetaan?',
    questionEn: 'When does useInsertionEffect run?',
    correctAnswer: 'Ennen DOM-mutaatioita',
    wrongAnswers: ['Jälkeen DOM-mutaatioiden', 'Joka renderissä', 'Vain mountissa'],
    explanationFi: 'useInsertionEffect suoritetaan ennen useLayoutEffectia - tarkoitettu CSS-in-JS kirjastoille.',
    explanationEn: 'useInsertionEffect runs before useLayoutEffect - meant for CSS-in-JS libraries.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // REACT 19 HOOKS - Uudet hookit
  // ========================================
  {
    id: 'use-hook-1',
    code: `function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);
  
  return comments.map(c => <p key={c.id}>{c.text}</p>);
}`,
    questionFi: 'Mitä use() hook tekee?',
    questionEn: 'What does the use() hook do?',
    correctAnswer: 'Lukee Promisen tai Contextin',
    wrongAnswers: ['Luo uuden Promisen', 'Korvaa useEffectin', 'Odottaa asynkronisesti'],
    explanationFi: 'use() on React 19 hook joka voi lukea Promisen arvon (Suspense) tai Contextin.',
    explanationEn: 'use() is a React 19 hook that can read Promise value (Suspense) or Context.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'use-conditional-1',
    code: `function HumanGreeting({ person }) {
  if (person.isRobot) {
    return 'Beep boop';
  }
  // use() voi olla ehdollisesti!
  const name = use(fetchName(person.id));
  return \`Hello, \${name}\`;
}`,
    questionFi: 'Miten use() eroaa muista hookeista?',
    questionEn: 'How does use() differ from other hooks?',
    correctAnswer: 'Voi kutsua ehdollisesti',
    wrongAnswers: ['On nopeampi', 'Ei tarvitse importtia', 'Toimii luokissa'],
    explanationFi: 'Toisin kuin muut hookit, use() voidaan kutsua ehdollisten lauseiden sisällä.',
    explanationEn: 'Unlike other hooks, use() can be called inside conditional statements.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useOptimistic-1',
    code: `function LikeButton({ postId, likes }) {
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (currentLikes) => currentLikes + 1
  );
  
  async function handleLike() {
    addOptimisticLike();
    await likePost(postId);
  }
  
  return <button onClick={handleLike}>♥ {optimisticLikes}</button>;
}`,
    questionFi: 'Mitä useOptimistic tekee?',
    questionEn: 'What does useOptimistic do?',
    correctAnswer: 'Näyttää optimistisen päivityksen',
    wrongAnswers: ['Nopeuttaa API-kutsuja', 'Cachettaa tuloksen', 'Validoi datan'],
    explanationFi: 'useOptimistic näyttää odotetun tuloksen heti, ennen kuin asynkroninen toiminto valmistuu.',
    explanationEn: 'useOptimistic shows expected result immediately, before async operation completes.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useActionState-1',
    code: `async function submitForm(prevState, formData) {
  const name = formData.get('name');
  if (!name) return { error: 'Name required' };
  await saveUser(name);
  return { success: true };
}

function Form() {
  const [state, formAction, isPending] = useActionState(submitForm, null);
  
  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>Submit</button>
      {state?.error && <p>{state.error}</p>}
    </form>
  );
}`,
    questionFi: 'Mitä useActionState tekee?',
    questionEn: 'What does useActionState do?',
    correctAnswer: 'Hallitsee form actionin tilaa',
    wrongAnswers: ['Validoi lomakkeen', 'Lähettää lomakkeen', 'Luo uuden actionin'],
    explanationFi: 'useActionState (React 19) hallitsee Server/Client Actionin tilaa ja pending-statusta.',
    explanationEn: 'useActionState (React 19) manages Server/Client Action state and pending status.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useFormStatus-1',
    code: `import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending, data, method, action } = useFormStatus();
  
  return (
    <button disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}`,
    questionFi: 'Mistä useFormStatus saa tietonsa?',
    questionEn: 'Where does useFormStatus get its info from?',
    correctAnswer: 'Lähimmältä parent <form>:lta',
    wrongAnswers: ['Propseista', 'Kontekstista', 'Window-objektista'],
    explanationFi: 'useFormStatus lukee automaattisesti ylemmän form-elementin tilan.',
    explanationEn: 'useFormStatus automatically reads the state of parent form element.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // ADVANCED STATE PATTERNS - Edistyneet tilapatternit
  // ========================================
  {
    id: 'state-structure-1',
    code: `// Huono rakenne
const [x, setX] = useState(0);
const [y, setY] = useState(0);

// Parempi rakenne
const [position, setPosition] = useState({ x: 0, y: 0 });`,
    questionFi: 'Milloin yhdistää state yhteen objektiin?',
    questionEn: 'When to combine state into one object?',
    correctAnswer: 'Kun arvot muuttuvat yhdessä',
    wrongAnswers: ['Aina', 'Ei koskaan', 'Vain objekteille'],
    explanationFi: 'Yhdistä state kun arvot päivittyvät aina yhdessä. Pidä erillään jos päivittyvät erikseen.',
    explanationEn: 'Combine state when values always update together. Keep separate if they update independently.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'state-structure-2',
    code: `// Huono: duplikoitu data
const [items, setItems] = useState([]);
const [selectedItem, setSelectedItem] = useState(null);

// Parempi: vain ID
const [items, setItems] = useState([]);
const [selectedId, setSelectedId] = useState(null);
const selectedItem = items.find(i => i.id === selectedId);`,
    questionFi: 'Miksi ID on parempi kuin koko objekti?',
    questionEn: 'Why is ID better than the whole object?',
    correctAnswer: 'Vältetään epäsynkronoitu data',
    wrongAnswers: ['Säästää muistia', 'On nopeampi', 'React vaatii'],
    explanationFi: 'Jos tallennat objektin, se voi mennä epäsynkroniin items-taulukon kanssa päivityksissä.',
    explanationEn: 'If you store object, it can get out of sync with items array during updates.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'state-structure-3',
    code: `// Syvä nested state
const [user, setUser] = useState({
  profile: {
    address: {
      city: 'Helsinki'
    }
  }
});

// Litistetty rakenne
const [city, setCity] = useState('Helsinki');
const [profile, setProfile] = useState({});`,
    questionFi: 'Miksi välttää syvästi sisäkkäistä statea?',
    questionEn: 'Why avoid deeply nested state?',
    correctAnswer: 'Päivittäminen on monimutkaista',
    wrongAnswers: ['React ei tue sitä', 'On hitaampi', 'Vie enemmän muistia'],
    explanationFi: 'Syvä sisäkkäisyys vaatii monta spread-operaattoria päivityksessä. Litistä rakenne.',
    explanationEn: 'Deep nesting requires many spread operators for updates. Flatten the structure.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'state-mirror-props-1',
    code: `function Message({ initialText }) {
  // ❌ Huono: peilataan prop stateen
  const [text, setText] = useState(initialText);
  
  return <input value={text} onChange={e => setText(e.target.value)} />;
}`,
    questionFi: 'Mikä ongelma on propin peilaamisessa stateen?',
    questionEn: 'What is the problem with mirroring prop to state?',
    correctAnswer: 'State ei päivity kun prop muuttuu',
    wrongAnswers: ['Ei ongelmaa', 'Aiheuttaa virheen', 'Hidastaa renderöintiä'],
    explanationFi: 'useState(initialValue) käyttää arvoa vain kerran. Propin muutokset eivät päivitä statea.',
    explanationEn: 'useState(initialValue) uses value only once. Prop changes do not update state.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'flushSync-1',
    code: `import { flushSync } from 'react-dom';

function handleClick() {
  flushSync(() => {
    setCount(c => c + 1);
  });
  // DOM on nyt päivittynyt!
  console.log(ref.current.textContent);
}`,
    questionFi: 'Mitä flushSync tekee?',
    questionEn: 'What does flushSync do?',
    correctAnswer: 'Pakottaa synkronisen DOM-päivityksen',
    wrongAnswers: ['Tyhjentää staten', 'Peruuttaa päivityksen', 'Nopeuttaa renderöintiä'],
    explanationFi: 'flushSync pakottaa Reactin päivittämään DOM:n välittömästi, ennen seuraavaa koodiriviä.',
    explanationEn: 'flushSync forces React to update DOM immediately, before the next line of code.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'state-initializer-1',
    code: `// ❌ Kutsutaan joka renderissä
const [data, setData] = useState(createInitialData());

// ✅ Kutsutaan vain kerran
const [data, setData] = useState(() => createInitialData());`,
    questionFi: 'Miksi funktio on parempi kalliille alkuarvolle?',
    questionEn: 'Why is a function better for expensive initial value?',
    correctAnswer: 'Suoritetaan vain ensimmäisellä renderillä',
    wrongAnswers: ['On nopeampi', 'Estää virheet', 'React vaatii'],
    explanationFi: 'Ilman funktiota createInitialData() kutsutaan joka renderissä, vaikka arvo heitetään pois.',
    explanationEn: 'Without function, createInitialData() is called every render, though value is discarded.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // REDUCER PATTERNS - Reducer-patternit
  // ========================================
  {
    id: 'reducer-immer-1',
    code: `import { useImmerReducer } from 'use-immer';

function reducer(draft, action) {
  switch (action.type) {
    case 'add':
      draft.items.push(action.item); // Mutaatio OK!
      break;
  }
}`,
    questionFi: 'Miksi Immer sallii mutaation?',
    questionEn: 'Why does Immer allow mutation?',
    correctAnswer: 'Immer luo kopion "kulissien takana"',
    wrongAnswers: ['React 19 sallii mutaation', 'Reducer on poikkeus', 'Ei oikeasti mutoi'],
    explanationFi: 'Immer käyttää Proxy:a ja luo immutable kopion vaikka kirjoitat mutaatiokoodia.',
    explanationEn: 'Immer uses Proxy and creates immutable copy even though you write mutation code.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'reducer-context-1',
    code: `const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  
  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}`,
    questionFi: 'Miksi kaksi erillistä Contextia?',
    questionEn: 'Why two separate Contexts?',
    correctAnswer: 'Optimoi renderöintiä',
    wrongAnswers: ['React vaatii', 'Helpompi käyttää', 'Estää bugeja'],
    explanationFi: 'Erillisillä contexteilla vain dispatchin käyttäjät eivät renderöidy kun tasks muuttuu.',
    explanationEn: 'With separate contexts, components using only dispatch do not re-render when tasks change.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'reducer-action-types-1',
    code: `// Tyyppi 1: "Mitä käyttäjä teki"
dispatch({ type: 'clicked_submit' });

// Tyyppi 2: "Mitä muutetaan"
dispatch({ type: 'set_name', name: 'Alice' });`,
    questionFi: 'Kumpi actiontyyppi on suositeltavampi?',
    questionEn: 'Which action type is recommended?',
    correctAnswer: '"Mitä käyttäjä teki" (tapahtumapohjainen)',
    wrongAnswers: ['"Mitä muutetaan" (setter)', 'Sama asia', 'Riippuu tilanteesta'],
    explanationFi: 'Tapahtumapohjainen action kuvaa käyttäjän aikomuksen, ei toteutusta. Helpompi debugata.',
    explanationEn: 'Event-based action describes user intent, not implementation. Easier to debug.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // FORWARDREF & REF PATTERNS
  // ========================================
  {
    id: 'forwardRef-1',
    code: `const MyInput = forwardRef((props, ref) => {
  return <input {...props} ref={ref} />;
});

// Käyttö:
const inputRef = useRef(null);
<MyInput ref={inputRef} />`,
    questionFi: 'Miksi tarvitaan forwardRef?',
    questionEn: 'Why is forwardRef needed?',
    correctAnswer: 'Välittää ref:n lapsikomponentille',
    wrongAnswers: ['Luo uuden refin', 'Estää ref:n käytön', 'Nopeuttaa renderöintiä'],
    explanationFi: 'forwardRef mahdollistaa parent-komponentin refin välityksen custom-komponentin DOM-elementtiin.',
    explanationEn: 'forwardRef allows passing parent ref to custom component DOM element.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'forwardRef-react19-1',
    code: `// React 19: ei tarvita forwardRef:iä!
function MyInput({ ref, ...props }) {
  return <input {...props} ref={ref} />;
}`,
    questionFi: 'Miten React 19 muuttaa ref:n käsittelyä?',
    questionEn: 'How does React 19 change ref handling?',
    correctAnswer: 'ref on tavallinen prop',
    wrongAnswers: ['ref on poistettu', 'Uusi useRef hook', 'Ei muutosta'],
    explanationFi: 'React 19:ssä ref voidaan välittää tavallisena proppina ilman forwardRef:iä.',
    explanationEn: 'In React 19, ref can be passed as a regular prop without forwardRef.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'ref-callback-1',
    code: `<div ref={(node) => {
  if (node) {
    node.scrollIntoView();
  }
}}>
  Content
</div>`,
    questionFi: 'Mikä on callback ref?',
    questionEn: 'What is a callback ref?',
    correctAnswer: 'Funktio joka saa DOM-noden',
    wrongAnswers: ['useRef vaihtoehto', 'Event handler', 'Custom hook'],
    explanationFi: 'Callback ref on funktio jonka React kutsuu elementillä mountissa ja null:lla unmountissa.',
    explanationEn: 'Callback ref is a function React calls with element on mount and null on unmount.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'ref-callback-cleanup-1',
    code: `<div ref={(node) => {
  if (node) {
    const observer = new IntersectionObserver(callback);
    observer.observe(node);
    
    // React 19: cleanup funktio!
    return () => observer.disconnect();
  }
}}>`,
    questionFi: 'Mitä return tekee callback refissä (React 19)?',
    questionEn: 'What does return do in callback ref (React 19)?',
    correctAnswer: 'Cleanup unmountissa',
    wrongAnswers: ['Palauttaa refin', 'Estää observerin', 'Ei tee mitään'],
    explanationFi: 'React 19:ssä callback ref voi palauttaa cleanup-funktion kuten useEffect.',
    explanationEn: 'In React 19, callback ref can return cleanup function like useEffect.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // STRICT MODE & DEVELOPMENT
  // ========================================
  {
    id: 'strictMode-1',
    code: `<StrictMode>
  <App />
</StrictMode>`,
    questionFi: 'Mitä StrictMode tekee developmentissa?',
    questionEn: 'What does StrictMode do in development?',
    correctAnswer: 'Renderöi komponentit kahdesti',
    wrongAnswers: ['Hidastaa sovellusta', 'Estää virheet', 'Ei tee mitään'],
    explanationFi: 'StrictMode renderöi kahdesti paljastaakseen sivuvaikutukset ja epäpuhtaat funktiot.',
    explanationEn: 'StrictMode renders twice to expose side effects and impure functions.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'strictMode-effects-1',
    code: `useEffect(() => {
  console.log('Mounted');
  return () => console.log('Unmounted');
}, []);

// StrictMode logittaa:
// "Mounted"
// "Unmounted" 
// "Mounted"`,
    questionFi: 'Miksi effect suoritetaan kahdesti StrictModessa?',
    questionEn: 'Why does effect run twice in StrictMode?',
    correctAnswer: 'Testaa cleanup-logiikan',
    wrongAnswers: ['Bugi Reactissa', 'Nopeuttaa mounttia', 'Ei pitäisi tapahtua'],
    explanationFi: 'StrictMode simuloi unmount+remount varmistaakseen että cleanup toimii oikein.',
    explanationEn: 'StrictMode simulates unmount+remount to ensure cleanup works correctly.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // CONCURRENT PATTERNS
  // ========================================
  {
    id: 'concurrent-startTransition-1',
    code: `import { startTransition } from 'react';

// Ilman hookia:
startTransition(() => {
  setSearchQuery(query);
});`,
    questionFi: 'Miten tämä eroaa useTransition-hookista?',
    questionEn: 'How does this differ from useTransition hook?',
    correctAnswer: 'Ei anna isPending-tilaa',
    wrongAnswers: ['On nopeampi', 'Toimii eri tavalla', 'Ei eroa'],
    explanationFi: 'startTransition-funktio on kevyempi kun et tarvitse pending-tilaa UI:ssa.',
    explanationEn: 'startTransition function is lighter when you do not need pending state in UI.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'suspense-1',
    code: `<Suspense fallback={<Loading />}>
  <Albums artistId={artist.id} />
</Suspense>`,
    questionFi: 'Milloin fallback näytetään?',
    questionEn: 'When is fallback shown?',
    correctAnswer: 'Kun lapsikomponentti "suspendaa"',
    wrongAnswers: ['Aina aluksi', 'Virhetilanteessa', 'Kun props muuttuu'],
    explanationFi: 'Suspense näyttää fallbackin kun lapsi käyttää use() Promiselle tai lazy-komponenttia.',
    explanationEn: 'Suspense shows fallback when child uses use() for Promise or lazy component.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'suspense-nested-1',
    code: `<Suspense fallback={<BigSpinner />}>
  <Header />
  <Suspense fallback={<RowSpinner />}>
    <AlbumList />
  </Suspense>
</Suspense>`,
    questionFi: 'Mitä tapahtuu jos AlbumList suspendaa?',
    questionEn: 'What happens if AlbumList suspends?',
    correctAnswer: 'Näytetään RowSpinner, Header pysyy',
    wrongAnswers: ['Näytetään BigSpinner', 'Molemmat spinnerit', 'Virhe tapahtuu'],
    explanationFi: 'Lähin Suspense-raja näyttää fallbackin. Ulompi sisältö (Header) pysyy näkyvissä.',
    explanationEn: 'Nearest Suspense boundary shows fallback. Outer content (Header) stays visible.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'lazy-1',
    code: `const MarkdownEditor = lazy(() => import('./MarkdownEditor'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <MarkdownEditor />
    </Suspense>
  );
}`,
    questionFi: 'Mitä lazy() tekee?',
    questionEn: 'What does lazy() do?',
    correctAnswer: 'Lataa komponentin vasta tarvittaessa',
    wrongAnswers: ['Hidastaa latausta', 'Cachettaa komponentin', 'Estää renderöinnin'],
    explanationFi: 'lazy() code-splittaa komponentin - se ladataan vasta kun sitä tarvitaan.',
    explanationEn: 'lazy() code-splits component - it loads only when needed.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // ERROR BOUNDARIES
  // ========================================
  {
    id: 'errorBoundary-1',
    code: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, info) {
    logError(error, info);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}`,
    questionFi: 'Miksi Error Boundary on luokkakomponentti?',
    questionEn: 'Why is Error Boundary a class component?',
    correctAnswer: 'Hookia ei ole vielä tähän',
    wrongAnswers: ['Luokat ovat nopeampia', 'Funktiot eivät tue', 'React vaatii'],
    explanationFi: 'getDerivedStateFromError ja componentDidCatch ovat vain luokille - ei hook-vastinetta (vielä).',
    explanationEn: 'getDerivedStateFromError and componentDidCatch are class-only - no hook equivalent (yet).',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'errorBoundary-catch-1',
    code: `<ErrorBoundary>
  <ProfilePage />
</ErrorBoundary>`,
    questionFi: 'Mitä virheitä Error Boundary EI nappaa?',
    questionEn: 'What errors does Error Boundary NOT catch?',
    correctAnswer: 'Event handlerien virheet',
    wrongAnswers: ['Renderöintivirheet', 'Lifecycle-virheet', 'Lapsikomponenttien virheet'],
    explanationFi: 'Error Boundary nappaa vain renderöinnin, lifecyclen ja konstruktorin virheet - ei eventtejä.',
    explanationEn: 'Error Boundary catches only render, lifecycle and constructor errors - not events.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // ADDITIONAL USESTATE PATTERNS
  // ========================================
  {
    id: 'useState-array-update-1',
    code: `const [items, setItems] = useState([
  { id: 1, name: 'Apple', done: false },
  { id: 2, name: 'Banana', done: false }
]);

// Päivitä yksi elementti:
setItems(items.map(item =>
  item.id === 1 ? { ...item, done: true } : item
));`,
    questionFi: 'Miten päivität yhden elementin taulukossa?',
    questionEn: 'How do you update one element in an array?',
    correctAnswer: 'map() + spread',
    wrongAnswers: ['items[0].done = true', 'splice()', 'push()'],
    explanationFi: 'map() luo uuden taulukon, spread kopioi objektin uusilla arvoilla.',
    explanationEn: 'map() creates new array, spread copies object with new values.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useState-array-remove-1',
    code: `// Poista ID:n 2 elementti:
setItems(items.filter(item => item.id !== 2));`,
    questionFi: 'Miksi filter() eikä splice()?',
    questionEn: 'Why filter() instead of splice()?',
    correctAnswer: 'filter() ei mutatoi alkuperäistä',
    wrongAnswers: ['filter() on nopeampi', 'splice() ei toimi', 'Sama asia'],
    explanationFi: 'splice() mutatoi taulukon paikalleen. filter() luo uuden taulukon - immutable.',
    explanationEn: 'splice() mutates array in place. filter() creates new array - immutable.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'useState-array-insert-1',
    code: `// Lisää uusi elementti indeksiin 1:
const newItem = { id: 3, name: 'Cherry' };
setItems([
  ...items.slice(0, 1),
  newItem,
  ...items.slice(1)
]);`,
    questionFi: 'Miten lisätään keskelle taulukkoa?',
    questionEn: 'How to insert into middle of array?',
    correctAnswer: 'slice() + spread',
    wrongAnswers: ['splice()', 'push()', 'unshift()'],
    explanationFi: 'slice() palauttaa kopion osasta, spread yhdistää osat uudeksi taulukoksi.',
    explanationEn: 'slice() returns copy of part, spread combines parts into new array.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },
  {
    id: 'useState-array-sort-1',
    code: `// ❌ Väärin: mutoi alkuperäistä
setItems(items.sort((a, b) => a.name.localeCompare(b.name)));

// ✅ Oikein: kopioi ensin
setItems([...items].sort((a, b) => a.name.localeCompare(b.name)));`,
    questionFi: 'Miksi tarvitaan [...items] ennen sort():ia?',
    questionEn: 'Why is [...items] needed before sort()?',
    correctAnswer: 'sort() mutatoi alkuperäisen',
    wrongAnswers: ['sort() vaatii kopion', 'Nopeuttaa lajittelua', 'Ei tarvita'],
    explanationFi: 'sort() mutatoi taulukon paikalleen. Spread luo kopion ensin.',
    explanationEn: 'sort() mutates array in place. Spread creates copy first.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // PROPS - Propsit
  // ========================================
  {
    id: 'props-basic-1',
    code: `function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}

<Welcome name="Sara" />`,
    questionFi: 'Mikä on "name" tässä esimerkissä?',
    questionEn: 'What is "name" in this example?',
    correctAnswer: 'Prop (ominaisuus)',
    wrongAnswers: ['State (tila)', 'Muuttuja', 'Hook'],
    explanationFi: 'Props ovat tietoja, jotka välitetään komponentille ylhäältä alaspäin.',
    explanationEn: 'Props are data passed down to a component from its parent.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'props-children-1',
    code: `function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

<Card>
  <h1>Title</h1>
  <p>Content</p>
</Card>`,
    questionFi: 'Mitä children sisältää?',
    questionEn: 'What does children contain?',
    correctAnswer: 'h1 ja p elementit',
    wrongAnswers: ['Tyhjän taulukon', 'Undefined', 'Card komponentin'],
    explanationFi: 'children on erityinen prop, joka sisältää komponentin sisällä olevan JSX:n.',
    explanationEn: 'children is a special prop that contains the JSX inside the component tags.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'props-spread-1',
    code: `const props = { name: 'Sara', age: 25 };

<Profile {...props} />`,
    questionFi: 'Mitä ...props tekee?',
    questionEn: 'What does ...props do?',
    correctAnswer: 'Levittää objektin propseiksi',
    wrongAnswers: ['Luo kopion', 'Yhdistää taulukot', 'Poistaa propit'],
    explanationFi: 'Spread-operaattori levittää objektin avaimet erillisiksi propseiksi.',
    explanationEn: 'Spread operator expands the object keys into individual props.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // CONDITIONAL RENDERING - Ehdollinen renderöinti
  // ========================================
  {
    id: 'conditional-ternary-1',
    code: `{isLoggedIn ? (
  <AdminPanel />
) : (
  <LoginForm />
)}`,
    questionFi: 'Mitä tämä rakenne tekee?',
    questionEn: 'What does this structure do?',
    correctAnswer: 'Näyttää komponentin ehdollisesti',
    wrongAnswers: ['Vertaa kahta arvoa', 'Luo silmukan', 'Määrittää tyylin'],
    explanationFi: 'Ternary-operaattori ? : näyttää eri komponentin riippuen ehdosta.',
    explanationEn: 'The ternary operator ? : shows different components based on the condition.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'conditional-and-1',
    code: `{isLoggedIn && <AdminPanel />}`,
    questionFi: 'Mitä && tekee tässä?',
    questionEn: 'What does && do here?',
    correctAnswer: 'Näyttää komponentin jos true',
    wrongAnswers: ['Tarkistaa molemmat', 'Yhdistää elementit', 'Luo virheenkäsittelyn'],
    explanationFi: 'Looginen && renderöi oikean puolen vain jos vasen puoli on truthy.',
    explanationEn: 'Logical && renders the right side only if the left side is truthy.',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },

  // ========================================
  // LISTS & KEYS - Listat ja avaimet
  // ========================================
  {
    id: 'lists-map-1',
    code: `const products = [
  { id: 1, title: 'Apple' },
  { id: 2, title: 'Banana' }
];

{products.map(product =>
  <li key={product.id}>
    {product.title}
  </li>
)}`,
    questionFi: 'Miksi key-attribuutti on tärkeä?',
    questionEn: 'Why is the key attribute important?',
    correctAnswer: 'React tunnistaa muuttuneet elementit',
    wrongAnswers: ['Se on pakollinen CSS:lle', 'Nopeuttaa hakua', 'Ei ole tärkeä'],
    explanationFi: 'key auttaa Reactia tunnistamaan mikä elementti on muuttunut, lisätty tai poistettu.',
    explanationEn: 'key helps React identify which elements have changed, been added, or removed.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'lists-key-1',
    code: `{items.map((item, index) =>
  <li key={index}>{item}</li>
)}`,
    questionFi: 'Onko index hyvä key?',
    questionEn: 'Is index a good key?',
    correctAnswer: 'Ei, jos lista muuttuu',
    wrongAnswers: ['Kyllä, aina', 'Ei koskaan', 'Vain taulukoissa'],
    explanationFi: 'Index keyna voi aiheuttaa ongelmia jos listan järjestys muuttuu tai elementtejä lisätään/poistetaan.',
    explanationEn: 'Index as key can cause issues if the list order changes or items are added/removed.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // EVENTS - Tapahtumat
  // ========================================
  {
    id: 'events-handler-1',
    code: `<button onClick={handleClick}>
  Click me
</button>`,
    questionFi: 'Miten tapahtumakäsittelijä välitetään?',
    questionEn: 'How is the event handler passed?',
    correctAnswer: 'Funktion viitteenä',
    wrongAnswers: ['Funktiokutsuna', 'Merkkijonona', 'Objektina'],
    explanationFi: 'onClick saa funktion viitteen, ei kutsua. handleClick vs handleClick().',
    explanationEn: 'onClick receives a function reference, not a call. handleClick vs handleClick().',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
  },
  {
    id: 'events-wrong-1',
    code: `<button onClick={handleClick()}>
  Click me
</button>`,
    questionFi: 'Mitä tässä tapahtuu väärin?',
    questionEn: 'What is wrong here?',
    correctAnswer: 'Funktio kutsutaan heti',
    wrongAnswers: ['Ei mitään vikaa', 'onClick puuttuu', 'button on väärin'],
    explanationFi: 'handleClick() kutsuu funktion heti renderöinnissä, ei klikkauksessa.',
    explanationEn: 'handleClick() calls the function immediately during render, not on click.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // LIFTING STATE - Tilan nostaminen
  // ========================================
  {
    id: 'lifting-state-1',
    code: `function Parent() {
  const [count, setCount] = useState(0);
  
  return (
    <>
      <ChildA count={count} />
      <ChildB onIncrement={() => setCount(c => c + 1)} />
    </>
  );
}`,
    questionFi: 'Mikä pattern tämä on?',
    questionEn: 'What pattern is this?',
    correctAnswer: 'Lifting state up',
    wrongAnswers: ['Prop drilling', 'Context API', 'Redux pattern'],
    explanationFi: 'Tila on nostettu ylemmälle tasolle jotta molemmat lapset voivat käyttää sitä.',
    explanationEn: 'State is lifted up so both children can access and modify it.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },

  // ========================================
  // JAVASCRIPT FUNDAMENTALS - Kaikki perusteet
  // ========================================

  // --- 1. VARIABLES & DATA TYPES ---

  // ========================================
  // JAVASCRIPT BASICS - ABSOLUTE BEGINNER
  // ========================================
  {
    id: 'js-beginner-1',
    code: `// Tämä on kommentti
let x = 5;`,
    questionFi: 'Mitä "let" tekee tässä koodissa?',
    questionEn: 'What does "let" do in this code?',
    correctAnswer: 'Luo muuttujan',
    wrongAnswers: ['Tulostaa tekstin', 'Laskee yhteen', 'Poistaa tiedon'],
    explanationFi: 'let-sanalla luodaan muuttuja, johon voidaan tallentaa tietoa (tässä numero 5).',
    explanationEn: 'The keyword "let" creates a variable where data can be stored (here the number 5).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-beginner-2',
    code: `let nimi = "Antti"; `,
    questionFi: 'Mikä tietotyyppi on kyseessä?',
    questionEn: 'What data type is this?',
    correctAnswer: 'Merkkijono (String)',
    wrongAnswers: ['Numero (Number)', 'Totuusarvo (Boolean)', 'Tyhjä (Null)'],
    explanationFi: 'Lainausmerkkien sisällä oleva teksti on merkkijono eli String.',
    explanationEn: 'Text inside quotes is a string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-beginner-3',
    code: `console.log("Hei!"); `,
    questionFi: 'Mitä tämä koodi tekee?',
    questionEn: 'What does this code do?',
    correctAnswer: 'Tulostaa tekstin konsoliin',
    wrongAnswers: ['Avaa verkkosivun', 'Lähettää sähköpostin', 'Sammuttaa ohjelman'],
    explanationFi: 'console.log() on komento, jolla ohjelma tulostaa viestejä kehittäjän nähtäväksi.',
    explanationEn: 'console.log() is a command used to print messages for the developer to see.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-beginner-4',
    code: `let luku = 10;
luku = 20; `,
    questionFi: 'Mikä on muuttujan "luku" arvo lopussa?',
    questionEn: 'What is the value of the variable "luku" at the end?',
    correctAnswer: '20',
    wrongAnswers: ['10', '30', 'Virhe'],
    explanationFi: 'Koodi suoritetaan ylhäältä alas. Ensin luku on 10, sitten se muutetaan 20:ksi.',
    explanationEn: 'Code runs from top to bottom. First luku is 10, then it is changed to 20.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-beginner-5',
    code: `let onKesä = true; `,
    questionFi: 'Mitä "true" tarkoittaa?',
    questionEn: 'What does "true" mean?',
    correctAnswer: 'Totta (Totuusarvo)',
    wrongAnswers: ['Tekstiä', 'Numeroa', 'Virhettä'],
    explanationFi: 'true ja false ovat totuusarvoja (Boolean). Ne kertovat onko jokin totta vai tarua.',
    explanationEn: 'true and false are Booleans. They indicate if something is true or false.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // ========================================
  // JAVASCRIPT - JavaScript perusteet
  // ========================================
  {
    id: 'js-var-1',
    code: `var x = 10;
let y = 20;
const z = 30; `,
    questionFi: 'Mitkä ovat JavaScriptin kolme tapaa luoda muuttuja?',
    questionEn: 'What are the three ways to create a variable in JavaScript?',
    correctAnswer: 'var, let, const',
    wrongAnswers: ['int, string, bool', 'define, set, make', 'new, create, init'],
    explanationFi: 'var on vanha tapa, let ja const ovat ES6+. const on vakio, let voi muuttua.',
    explanationEn: 'var is old way, let and const are ES6+. const is constant, let can change.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-const-let-1',
    code: `const name = 'React';
let count = 0;
count = 5; // OK
name = 'Vue'; // Error!`,
    questionFi: 'Mitä eroa on const ja let välillä?',
    questionEn: 'What is the difference between const and let?',
    correctAnswer: 'const ei voi uudelleenmäärittää',
    wrongAnswers: ['Ei eroa', 'let on nopeampi', 'const on vanhempi'],
    explanationFi: 'const-muuttujaa ei voi uudelleenmäärittää, let-muuttujaa voi.',
    explanationEn: 'const variables cannot be reassigned, let variables can.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-primitives-1',
    code: `let text = "hello";     // string
let num = 42;           // number
let isTrue = false;     // boolean
let empty = null;       // null
let notDefined;         // undefined`,
    questionFi: 'Mitkä ovat JavaScriptin primitiivityypit?',
    questionEn: 'What are JavaScript primitive types?',
    correctAnswer: 'string, number, boolean, null, undefined',
    wrongAnswers: ['int, str, bool', 'String, Number, Boolean', 'text, integer, flag'],
    explanationFi: 'Primitiivityypit ovat yksinkertaisia arvoja. Myös symbol ja bigint.',
    explanationEn: 'Primitive types are simple values. Also symbol and bigint.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-typeof-1',
    code: `typeof "hello"    // ?
typeof 42         // ?
typeof true       // ?
typeof undefined  // ?`,
    questionFi: 'Mitä typeof palauttaa näille?',
    questionEn: 'What does typeof return for these?',
    correctAnswer: 'string, number, boolean, undefined',
    wrongAnswers: ['text, int, bool, null', 'String, Number, Boolean', 'str, num, bool, undef'],
    explanationFi: 'typeof palauttaa arvon tyypin merkkijonona.',
    explanationEn: 'typeof returns the type of value as a string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-typeof-null-1',
    code: `typeof null  // ?`,
    questionFi: '🐛 Mikä on typeof null?',
    questionEn: '🐛 What is typeof null?',
    correctAnswer: '"object" (JavaScriptin bugi!)',
    wrongAnswers: ['"null"', '"undefined"', '"nothing"'],
    explanationFi: 'typeof null palauttaa "object" - tämä on tunnettu JavaScriptin bugi alusta asti.',
    explanationEn: 'typeof null returns "object" - this is a known JavaScript bug from the beginning.',
    hintFi: 'Tämä on yksi JS:n tunnetuimmista virheistä.',
    hintEn: 'This is one of JS most famous bugs.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'debug',
  },

  // --- 2. OPERATORS ---
  {
    id: 'js-equality-1',
    code: `5 == "5"   // ?
5 === "5"  // ?`,
    questionFi: 'Mitä eroa on == ja === välillä?',
    questionEn: 'What is the difference between == and ===?',
    correctAnswer: '== vertaa arvoa, === myös tyyppiä',
    wrongAnswers: ['Ei eroa', '=== on hitaampi', '== on tiukempi'],
    explanationFi: '== tekee tyyppimuunnoksen, === vaatii saman tyypin. Käytä aina ===.',
    explanationEn: '== does type coercion, === requires same type. Always use ===.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-equality-output-1',
    code: `console.log(1 == "1");   // ?
console.log(1 === "1");  // ?
console.log(null == undefined);  // ?`,
    questionFi: '📤 Mitä tulostuu?',
    questionEn: '📤 What is logged?',
    correctAnswer: 'true, false, true',
    wrongAnswers: ['true, true, true', 'false, false, false', 'true, false, false'],
    explanationFi: '== muuntaa tyypin (1 == "1" true), === ei. null == undefined on totta.',
    explanationEn: '== coerces type (1 == "1" true), === does not. null == undefined is true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-logical-1',
    code: `true && false  // ?
true || false  // ?
!true          // ?`,
    questionFi: 'Mitä nämä loogiset operaattorit palauttavat?',
    questionEn: 'What do these logical operators return?',
    correctAnswer: 'false, true, false',
    wrongAnswers: ['true, true, true', 'false, false, true', 'true, false, true'],
    explanationFi: '&& = AND (molemmat totta), || = OR (jompikumpi), ! = NOT (käänteinen).',
    explanationEn: '&& = AND (both true), || = OR (either), ! = NOT (inverse).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-ternary-1',
    code: `const status = age >= 18 ? 'adult' : 'minor';`,
    questionFi: 'Mikä operaattori tämä on?',
    questionEn: 'What operator is this?',
    correctAnswer: 'Ternary / ehto-operaattori',
    wrongAnswers: ['If-lauseke', 'Switch', 'Spread'],
    explanationFi: 'Ternary: ehto ? arvoPalautetaanJosTotta : arvoPalautetaanJosEpätotta.',
    explanationEn: 'Ternary: condition ? valueIfTrue : valueIfFalse.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-nullish-1',
    code: `const name = user.name ?? 'Anonymous';
const count = value || 0;`,
    questionFi: 'Mitä eroa on ?? ja || välillä?',
    questionEn: 'What is the difference between ?? and ||?',
    correctAnswer: '?? vain null/undefined, || kaikki falsy',
    wrongAnswers: ['Ei eroa', '?? on nopeampi', '|| on uudempi'],
    explanationFi: '?? (nullish coalescing) palauttaa oikean vain jos vasen on null/undefined. || palauttaa jos vasen on falsy (0, "", false...).',
    explanationEn: '?? (nullish coalescing) returns right only if left is null/undefined. || returns if left is falsy (0, "", false...).',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-optional-chain-1',
    code: `const city = user?.address?.city;`,
    questionFi: 'Mitä ?. (optional chaining) tekee?',
    questionEn: 'What does ?. (optional chaining) do?',
    correctAnswer: 'Palauttaa undefined jos polku puuttuu',
    wrongAnswers: ['Heittää virheen', 'Palauttaa null', 'Luo puuttuvan ominaisuuden'],
    explanationFi: '?. palauttaa undefined jos mikä tahansa osa polusta on null/undefined. Ei kaadu.',
    explanationEn: '?. returns undefined if any part of path is null/undefined. Does not crash.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 3. STRINGS ---
  {
    id: 'js-string-quotes-1',
    code: `const a = 'hello';
const b = "hello";
const c = \`hello\`;`,
    questionFi: 'Mitä eroa on näillä kolmella?',
    questionEn: 'What is the difference between these three?',
    correctAnswer: 'Backtick sallii ${} ja monirivit',
    wrongAnswers: ['Ei eroa', 'Lainausmerkki on nopeampi', 'Heittomerkki on vanha'],
    explanationFi: 'Backtick (`) on template literal: sallii ${} interpolaation ja monirivisen tekstin.',
    explanationEn: 'Backtick (`) is template literal: allows ${} interpolation and multiline text.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-template-1',
    code: `const name = 'World';
const greeting = \`Hello, \${name}!\`;`,
    questionFi: 'Mitä ${} tekee template literalissa?',
    questionEn: 'What does ${} do in template literal?',
    correctAnswer: 'Sisällyttää JavaScript-arvon',
    wrongAnswers: ['Luo muuttujan', 'Kommentoi', 'Luo funktion'],
    explanationFi: '${} sisällyttää minkä tahansa JavaScript-lausekkeen merkkijonoon.',
    explanationEn: '${} embeds any JavaScript expression into the string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-methods-1',
    code: `const text = "Hello World";
text.length       // ?
text.toUpperCase() // ?
text.includes("World") // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '11, "HELLO WORLD", true',
    wrongAnswers: ['10, "hello world", false', '11, "Hello World", true', '12, "HELLO WORLD", false'],
    explanationFi: 'length on pituus, toUpperCase isoiksi, includes tarkistaa sisältääkö.',
    explanationEn: 'length is length, toUpperCase to uppercase, includes checks if contains.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-slice-1',
    code: `const text = "JavaScript";
text.slice(0, 4)   // ?
text.slice(4)      // ?
text.slice(-6)     // ?`,
    questionFi: 'Mitä slice palauttaa?',
    questionEn: 'What does slice return?',
    correctAnswer: '"Java", "Script", "Script"',
    wrongAnswers: ['"Java", "Script", "Java"', '"Jav", "cript", "Script"', '"Java", "scrip", "ript"'],
    explanationFi: 'slice(alku, loppu) leikkaa osan. Negatiivinen laskee lopusta.',
    explanationEn: 'slice(start, end) extracts part. Negative counts from end.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-string-split-1',
    code: `"a,b,c".split(",")  // ?
"hello".split("")   // ?`,
    questionFi: 'Mitä split palauttaa?',
    questionEn: 'What does split return?',
    correctAnswer: '["a","b","c"], ["h","e","l","l","o"]',
    wrongAnswers: ['"a,b,c", "hello"', '["a,b,c"], ["hello"]', '3, 5'],
    explanationFi: 'split jakaa merkkijonon taulukoksi erottimen kohdalta.',
    explanationEn: 'split divides string into array at separator.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 4. NUMBERS ---
  {
    id: 'js-number-1',
    code: `parseInt("42")      // ?
parseFloat("3.14")  // ?
Number("100")       // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '42, 3.14, 100',
    wrongAnswers: ['"42", "3.14", "100"', '42, 3, 100', 'NaN, NaN, NaN'],
    explanationFi: 'parseInt kokonaisluku, parseFloat desimaali, Number muuntaa.',
    explanationEn: 'parseInt integer, parseFloat decimal, Number converts.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-math-1',
    code: `Math.round(4.5)  // ?
Math.floor(4.9)  // ?
Math.ceil(4.1)   // ?
Math.random()    // ?`,
    questionFi: 'Mitä nämä Math-metodit tekevät?',
    questionEn: 'What do these Math methods do?',
    correctAnswer: '5, 4, 5, satunnaisluku 0-1',
    wrongAnswers: ['4, 5, 4, 1', '5, 5, 5, 0', '4, 4, 5, 0.5'],
    explanationFi: 'round pyöristää, floor alas, ceil ylös, random satunnainen 0-1.',
    explanationEn: 'round rounds, floor down, ceil up, random 0-1.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-nan-1',
    code: `const result = "hello" * 2;
console.log(result);        // ?
console.log(isNaN(result)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is logged?',
    correctAnswer: 'NaN, true',
    wrongAnswers: ['0, false', 'undefined, true', 'Error'],
    explanationFi: 'NaN = Not a Number. Syntyy kun laskutoimitus ei onnistu.',
    explanationEn: 'NaN = Not a Number. Occurs when math operation fails.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 5. ARRAYS ---
  {
    id: 'js-array-create-1',
    code: `const fruits = ['apple', 'banana', 'orange'];
fruits[0]        // ?
fruits.length    // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '"apple", 3',
    wrongAnswers: ['"banana", 2', '0, 3', '"apple", 2'],
    explanationFi: 'Taulukko alkaa indeksistä 0. length on elementtien määrä.',
    explanationEn: 'Array starts at index 0. length is number of elements.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-push-1',
    code: `const arr = [1, 2];
arr.push(3);     // lisää loppuun
arr.unshift(0);  // lisää alkuun
arr.pop();       // poistaa lopusta
arr.shift();     // poistaa alusta`,
    questionFi: 'Mitä push, unshift, pop, shift tekevät?',
    questionEn: 'What do push, unshift, pop, shift do?',
    correctAnswer: 'Lisää/poista loppu/alkuun',
    wrongAnswers: ['Kaikki lisäävät', 'Kaikki poistavat', 'Järjestävät'],
    explanationFi: 'push/pop = loppu, unshift/shift = alku. push/unshift lisää, pop/shift poistaa.',
    explanationEn: 'push/pop = end, unshift/shift = start. push/unshift add, pop/shift remove.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-map-1',
    code: `const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);`,
    questionFi: 'Mitä doubled sisältää?',
    questionEn: 'What does doubled contain?',
    correctAnswer: '[2, 4, 6]',
    wrongAnswers: ['[1, 2, 3]', '6', '[1, 2, 3, 2, 4, 6]'],
    explanationFi: 'map luo uuden taulukon suorittamalla funktion jokaiselle elementille.',
    explanationEn: 'map creates new array by running function on each element.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-filter-1',
    code: `const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(n => n % 2 === 0);`,
    questionFi: 'Mitä evens sisältää?',
    questionEn: 'What does evens contain?',
    correctAnswer: '[2, 4]',
    wrongAnswers: ['[1, 3, 5]', '[2]', '[1, 2, 3, 4, 5]'],
    explanationFi: 'filter luo uuden taulukon elementeistä jotka läpäisevät ehdon.',
    explanationEn: 'filter creates new array with elements that pass the condition.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-reduce-1',
    code: `const numbers = [1, 2, 3, 4];
const sum = numbers.reduce((acc, n) => acc + n, 0);`,
    questionFi: 'Mitä sum sisältää?',
    questionEn: 'What does sum contain?',
    correctAnswer: '10',
    wrongAnswers: ['[1, 2, 3, 4]', '4', '0'],
    explanationFi: 'reduce kerää taulukon yhdeksi arvoksi. acc = kertymä, 0 = alkuarvo.',
    explanationEn: 'reduce combines array into one value. acc = accumulator, 0 = initial.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-array-find-1',
    code: `const users = [{id: 1, name: 'A'}, {id: 2, name: 'B'}];
const user = users.find(u => u.id === 2);`,
    questionFi: 'Mitä find palauttaa?',
    questionEn: 'What does find return?',
    correctAnswer: '{id: 2, name: "B"}',
    wrongAnswers: ['[{id: 2, name: "B"}]', '1', 'true'],
    explanationFi: 'find palauttaa ensimmäisen elementin joka täyttää ehdon.',
    explanationEn: 'find returns first element that matches condition.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-includes-1',
    code: `const fruits = ['apple', 'banana'];
fruits.includes('apple')  // ?
fruits.includes('grape')  // ?`,
    questionFi: 'Mitä includes palauttaa?',
    questionEn: 'What does includes return?',
    correctAnswer: 'true, false',
    wrongAnswers: ['0, -1', '"apple", undefined', '1, 0'],
    explanationFi: 'includes palauttaa true/false riippuen sisältääkö taulukko arvon.',
    explanationEn: 'includes returns true/false depending on if array contains value.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-some-every-1',
    code: `const nums = [1, 2, 3];
nums.some(n => n > 2)   // ?
nums.every(n => n > 0)  // ?`,
    questionFi: 'Mitä some ja every palauttavat?',
    questionEn: 'What do some and every return?',
    correctAnswer: 'true, true',
    wrongAnswers: ['false, true', 'true, false', 'false, false'],
    explanationFi: 'some: onko yksikin totta. every: ovatko kaikki totta.',
    explanationEn: 'some: is any true. every: are all true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-spread-1',
    code: `const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];`,
    questionFi: 'Mitä ... (spread) tekee tässä?',
    questionEn: 'What does ... (spread) do here?',
    correctAnswer: 'Levittää taulukon elementit',
    wrongAnswers: ['Luo kopion viitteellä', 'Yhdistää merkkijonot', 'Laskee summan'],
    explanationFi: 'Spread-operaattori levittää taulukon elementit uuteen taulukkoon.',
    explanationEn: 'Spread operator expands array elements into a new array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-array-destructure-1',
    code: `const [first, second, ...rest] = [1, 2, 3, 4, 5];`,
    questionFi: 'Mitä first, second ja rest sisältävät?',
    questionEn: 'What do first, second and rest contain?',
    correctAnswer: '1, 2, [3, 4, 5]',
    wrongAnswers: ['[1], [2], [3,4,5]', '1, 2, 3', '[1,2], [3,4,5], []'],
    explanationFi: 'Taulukon destrukturointi: first=1, second=2, ...rest=loput.',
    explanationEn: 'Array destructuring: first=1, second=2, ...rest=remaining.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },

  // --- 6. OBJECTS ---
  {
    id: 'js-object-create-1',
    code: `const user = {
  name: 'John',
  age: 30,
};`,
    questionFi: 'Miten objektin ominaisuudet määritellään?',
    questionEn: 'How are object properties defined?',
    correctAnswer: 'avain: arvo pareja',
    wrongAnswers: ['avain = arvo', 'avain -> arvo', '(avain, arvo)'],
    explanationFi: 'Objekti sisältää avain: arvo pareja aaltosulkeiden sisällä.',
    explanationEn: 'Object contains key: value pairs inside curly braces.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-object-access-1',
    code: `const user = { name: 'John', age: 30 };
user.name        // ?
user['age']      // ?`,
    questionFi: 'Miten objektin arvoja luetaan?',
    questionEn: 'How are object values accessed?',
    correctAnswer: 'Pistenotaatio ja hakasulkeet',
    wrongAnswers: ['Vain pisteellä', 'Vain hakasulkeilla', 'get()-metodilla'],
    explanationFi: 'obj.key tai obj["key"]. Hakasulkeet tarvitaan dynaamisille avaimille.',
    explanationEn: 'obj.key or obj["key"]. Brackets needed for dynamic keys.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-object-destructure-1',
    code: `const user = { name: 'John', age: 30 };
const { name, age } = user;`,
    questionFi: 'Mitä tämä syntaksi tekee?',
    questionEn: 'What does this syntax do?',
    correctAnswer: 'Purkaa objektin ominaisuudet muuttujiksi',
    wrongAnswers: ['Luo uuden objektin', 'Vertaa arvoja', 'Kopioi objektin'],
    explanationFi: 'Destrukturointi purkaa objektin ominaisuudet erillisiksi muuttujiksi.',
    explanationEn: 'Destructuring extracts object properties into separate variables.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-object-spread-1',
    code: `const user = { name: 'John' };
const updated = { ...user, age: 30 };`,
    questionFi: 'Mitä updated sisältää?',
    questionEn: 'What does updated contain?',
    correctAnswer: '{ name: "John", age: 30 }',
    wrongAnswers: ['{ age: 30 }', '{ name: "John" }', 'Error'],
    explanationFi: 'Spread kopioi objektin ominaisuudet. Uudet lisätään/ylikirjoitetaan.',
    explanationEn: 'Spread copies object properties. New ones are added/overwritten.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-object-keys-1',
    code: `const user = { name: 'John', age: 30 };
Object.keys(user)    // ?
Object.values(user)  // ?
Object.entries(user) // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '["name","age"], ["John",30], [["name","John"],["age",30]]',
    wrongAnswers: ['2, 2, 2', '{...}, {...}', 'Sama kuin user'],
    explanationFi: 'keys = avaimet, values = arvot, entries = [avain, arvo] parit.',
    explanationEn: 'keys = keys, values = values, entries = [key, value] pairs.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-object-shorthand-1',
    code: `const name = 'John';
const age = 30;
const user = { name, age };`,
    questionFi: 'Mikä on { name, age } lyhenne?',
    questionEn: 'What is { name, age } shorthand for?',
    correctAnswer: '{ name: name, age: age }',
    wrongAnswers: ['{ "name", "age" }', '{ name: "name" }', 'Virheellinen syntaksi'],
    explanationFi: 'Property shorthand: jos muuttuja ja avain ovat samat, riittää yksi.',
    explanationEn: 'Property shorthand: if variable and key are same, one is enough.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 7. FUNCTIONS ---
  {
    id: 'js-function-declaration-1',
    code: `function greet(name) {
  return 'Hello, ' + name;
}`,
    questionFi: 'Mikä funktiotyyppi tämä on?',
    questionEn: 'What type of function is this?',
    correctAnswer: 'Function declaration',
    wrongAnswers: ['Arrow function', 'Function expression', 'IIFE'],
    explanationFi: 'Function declaration käyttää function-avainsanaa ja nimeä.',
    explanationEn: 'Function declaration uses function keyword and name.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-function-expression-1',
    code: `const greet = function(name) {
  return 'Hello, ' + name;
};`,
    questionFi: 'Mikä funktiotyyppi tämä on?',
    questionEn: 'What type of function is this?',
    correctAnswer: 'Function expression',
    wrongAnswers: ['Function declaration', 'Arrow function', 'Method'],
    explanationFi: 'Function expression tallentaa funktion muuttujaan.',
    explanationEn: 'Function expression stores function in a variable.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-arrow-1',
    code: `const add = (a, b) => a + b;
const double = n => n * 2;
const greet = () => 'Hello';`,
    questionFi: 'Mikä on arrow function?',
    questionEn: 'What is an arrow function?',
    correctAnswer: 'Lyhyt syntaksi funktioille (=>)',
    wrongAnswers: ['Osoittava funktio', 'Rekursiivinen funktio', 'Async-funktio'],
    explanationFi: 'Arrow function: (params) => return. Lyhyt muoto ilman return ja {}.',
    explanationEn: 'Arrow function: (params) => return. Short form without return and {}.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-arrow-vs-function-1',
    code: `// Arrow function
const obj = {
  name: 'Test',
  arrow: () => console.log(this.name),
  regular: function() { console.log(this.name); }
};`,
    questionFi: '❓ Mikä ero on arrow ja regular funktion this:llä?',
    questionEn: '❓ What is the difference in this between arrow and regular?',
    correctAnswer: 'Arrow ei sido omaa this:iä',
    wrongAnswers: ['Ei eroa', 'Arrow sitoo vahvemmin', 'Regular ei sido'],
    explanationFi: 'Arrow function perii this:n ympäröivältä. Regular sitoo oman.',
    explanationEn: 'Arrow function inherits this from surrounding. Regular binds own.',
    hintFi: 'Mitä this.name tulostaa arrow-funktiossa?',
    hintEn: 'What does this.name log in arrow function?',
    weight: 1,
    category: 'javascript',
    difficulty: 'hard',
    questionType: 'why',
  },
  {
    id: 'js-default-params-1',
    code: `function greet(name = 'World') {
  return \`Hello, \${name}!\`;
}
greet()       // ?
greet('John') // ?`,
    questionFi: 'Mitä greet() ja greet("John") palauttavat?',
    questionEn: 'What do greet() and greet("John") return?',
    correctAnswer: '"Hello, World!", "Hello, John!"',
    wrongAnswers: ['Error, "Hello, John!"', '"Hello, !", "Hello, John!"', 'undefined, "Hello, John!"'],
    explanationFi: 'Oletusparametri käytetään jos argumenttia ei anneta.',
    explanationEn: 'Default parameter is used if argument is not provided.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-rest-params-1',
    code: `function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4) // ?`,
    questionFi: 'Mitä ...numbers tekee ja mitä palautuu?',
    questionEn: 'What does ...numbers do and what is returned?',
    correctAnswer: 'Kerää argumentit taulukoksi, 10',
    wrongAnswers: ['Levittää taulukon, [1,2,3,4]', 'Ensimmäinen argumentti, 1', 'Error'],
    explanationFi: 'Rest parameter (...) kerää loput argumentit taulukoksi.',
    explanationEn: 'Rest parameter (...) collects remaining arguments into array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-callback-1',
    code: `function doSomething(callback) {
  const result = 42;
  callback(result);
}

doSomething(value => console.log(value));`,
    questionFi: 'Mikä on callback-funktio?',
    questionEn: 'What is a callback function?',
    correctAnswer: 'Funktio joka annetaan parametrina',
    wrongAnswers: ['Takaisin kutsuttava', 'Rekursiivinen kutsu', 'Event handler'],
    explanationFi: 'Callback on funktio joka annetaan toiselle funktiolle kutsuttavaksi.',
    explanationEn: 'Callback is a function passed to another function to be called.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },

  // --- 8. CONTROL FLOW ---
  {
    id: 'js-if-else-1',
    code: `if (age >= 18) {
  console.log('Adult');
} else if (age >= 13) {
  console.log('Teen');
} else {
  console.log('Child');
}`,
    questionFi: 'Mikä on if/else-rakenne?',
    questionEn: 'What is the if/else structure?',
    correctAnswer: 'Ehtolause: suorita koodi ehdon mukaan',
    wrongAnswers: ['Silmukka', 'Funktio', 'Virheenkäsittely'],
    explanationFi: 'if-else tarkistaa ehtoja järjestyksessä ja suorittaa ensimmäisen täyttyvän.',
    explanationEn: 'if-else checks conditions in order and executes first matching.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-switch-1',
    code: `switch (fruit) {
  case 'apple':
    return 'red';
  case 'banana':
    return 'yellow';
  default:
    return 'unknown';
}`,
    questionFi: 'Milloin switch on parempi kuin if-else?',
    questionEn: 'When is switch better than if-else?',
    correctAnswer: 'Monta arvoa samalle muuttujalle',
    wrongAnswers: ['Aina', 'Ei koskaan', 'Vain numeroille'],
    explanationFi: 'switch on selkeämpi kun vertaillaan yhtä arvoa moneen vaihtoehtoon.',
    explanationEn: 'switch is clearer when comparing one value to many options.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-for-loop-1',
    code: `for (let i = 0; i < 5; i++) {
  console.log(i);
}`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is logged?',
    correctAnswer: '0, 1, 2, 3, 4',
    wrongAnswers: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '5 kertaa "undefined"'],
    explanationFi: 'for-silmukka: alustus; ehto; päivitys. Suoritetaan niin kauan kuin ehto totta.',
    explanationEn: 'for-loop: init; condition; update. Runs while condition is true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-for-of-1',
    code: `const fruits = ['apple', 'banana'];
for (const fruit of fruits) {
  console.log(fruit);
}`,
    questionFi: 'Mitä for...of tekee?',
    questionEn: 'What does for...of do?',
    correctAnswer: 'Iteroi taulukon arvot',
    wrongAnswers: ['Iteroi indeksit', 'Iteroi objektin avaimet', 'Sama kuin for'],
    explanationFi: 'for...of iteroi taulukon (tai muun iteroitavan) arvot läpi.',
    explanationEn: 'for...of iterates through array (or other iterable) values.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-for-in-1',
    code: `const user = { name: 'John', age: 30 };
for (const key in user) {
  console.log(key);
}`,
    questionFi: 'Mitä for...in tekee objektille?',
    questionEn: 'What does for...in do for objects?',
    correctAnswer: 'Iteroi objektin avaimet',
    wrongAnswers: ['Iteroi arvot', 'Iteroi [avain, arvo] parit', 'Ei toimi objekteille'],
    explanationFi: 'for...in iteroi objektin (enumeroidut) avaimet. Käytä for...of taulukoille.',
    explanationEn: 'for...in iterates object (enumerable) keys. Use for...of for arrays.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-while-1',
    code: `let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}`,
    questionFi: 'Mitä while-silmukka tekee?',
    questionEn: 'What does while-loop do?',
    correctAnswer: 'Toistaa niin kauan kuin ehto totta',
    wrongAnswers: ['Suorittaa kerran', 'Suorittaa ikuisesti', 'Sama kuin if'],
    explanationFi: 'while tarkistaa ehdon ennen jokaista kierrosta. i++ estää ikuisen loopin.',
    explanationEn: 'while checks condition before each iteration. i++ prevents infinite loop.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 9. ASYNC JAVASCRIPT ---
  {
    id: 'js-settimeout-1',
    code: `console.log('A');
setTimeout(() => console.log('B'), 1000);
console.log('C');`,
    questionFi: '📤 Mikä on tulosteiden järjestys?',
    questionEn: '📤 What is the order of logs?',
    correctAnswer: 'A, C, B',
    wrongAnswers: ['A, B, C', 'B, A, C', 'C, A, B'],
    explanationFi: 'setTimeout on asynkroninen. A ja C tulostetaan heti, B 1 sekunnin päästä.',
    explanationEn: 'setTimeout is asynchronous. A and C log immediately, B after 1 second.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-promise-1',
    code: `const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Done!'), 1000);
});

promise.then(result => console.log(result));`,
    questionFi: 'Mikä on Promise?',
    questionEn: 'What is a Promise?',
    correctAnswer: 'Lupaus tulevasta arvosta',
    wrongAnswers: ['Synkroninen arvo', 'Callback-funktio', 'Virheenkäsittely'],
    explanationFi: 'Promise edustaa asynkronisen operaation lopullista tulosta.',
    explanationEn: 'Promise represents the eventual result of an asynchronous operation.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-promise-states-1',
    code: `// Promise tilat:
// pending  -> odottaa
// fulfilled -> onnistui (resolve)
// rejected  -> epäonnistui (reject)`,
    questionFi: 'Mitkä ovat Promisen kolme tilaa?',
    questionEn: 'What are the three Promise states?',
    correctAnswer: 'pending, fulfilled, rejected',
    wrongAnswers: ['waiting, done, error', 'start, end, fail', 'loading, success, error'],
    explanationFi: 'pending = odottaa, fulfilled = onnistui, rejected = epäonnistui.',
    explanationEn: 'pending = waiting, fulfilled = succeeded, rejected = failed.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-async-await-1',
    code: `async function fetchData() {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}`,
    questionFi: 'Mitä async ja await tekevät?',
    questionEn: 'What do async and await do?',
    correctAnswer: 'Tekevät asynkronisesta synkronisen näköistä',
    wrongAnswers: ['Nopeuttavat koodia', 'Luovat uuden säikeen', 'Estävät virheet'],
    explanationFi: 'async merkitsee funktion asynkroniseksi. await odottaa Promicea.',
    explanationEn: 'async marks function as asynchronous. await waits for Promise.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-try-catch-1',
    code: `try {
  const data = await fetchData();
  console.log(data);
} catch (error) {
  console.error('Error:', error);
} finally {
  console.log('Done');
}`,
    questionFi: 'Mitä try-catch-finally tekee?',
    questionEn: 'What does try-catch-finally do?',
    correctAnswer: 'Käsittelee virheet, finally aina suoritetaan',
    wrongAnswers: ['Estää virheet', 'Toistaa kunnes onnistuu', 'Luo uuden virheen'],
    explanationFi: 'try yrittää, catch nappaa virheet, finally suoritetaan aina.',
    explanationEn: 'try attempts, catch captures errors, finally always runs.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-fetch-1',
    code: `fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));`,
    questionFi: 'Mikä on fetch?',
    questionEn: 'What is fetch?',
    correctAnswer: 'Selain-API HTTP-pyyntöihin',
    wrongAnswers: ['Node.js-moduuli', 'Tietokantatoiminto', 'Tiedoston luku'],
    explanationFi: 'fetch tekee HTTP-pyyntöjä ja palauttaa Promisen.',
    explanationEn: 'fetch makes HTTP requests and returns a Promise.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- 10. ES6+ MODULES ---
  {
    id: 'js-export-1',
    code: `// utils.js
export const PI = 3.14159;
export function double(n) { return n * 2; }
export default function main() { }`,
    questionFi: 'Mitä eroa on export ja export default?',
    questionEn: 'What is the difference between export and export default?',
    correctAnswer: 'default: yksi per tiedosto, nimetty: monta',
    wrongAnswers: ['Ei eroa', 'default on nopeampi', 'Nimetty on vanhempi'],
    explanationFi: 'export default voi olla yksi per tiedosto. Nimetyt importataan {}:ssä.',
    explanationEn: 'export default can be one per file. Named are imported with {}.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-import-1',
    code: `import main, { PI, double } from './utils.js';
import * as utils from './utils.js';`,
    questionFi: 'Miten import toimii?',
    questionEn: 'How does import work?',
    correctAnswer: 'default ilman {}, nimetyt {}:ssä',
    wrongAnswers: ['Kaikki {}:ssä', 'Vain default toimii', 'import ei tue nimettyä'],
    explanationFi: 'Default import ilman sulkuja, nimetyt tuodaan {}:llä. * as tuo kaiken.',
    explanationEn: 'Default import without braces, named imports use {}. * as imports all.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },

  // ========================================
  // JAVASCRIPT PERUSTEET - KATTAVA LISÄYS
  // ========================================

  // --- ALOITTELIJATASO: Peruslauseet ja syntaksi ---
  {
    id: 'js-console-log-1',
    code: `console.log("Hello World!");`,
    questionFi: 'Mitä console.log tekee?',
    questionEn: 'What does console.log do?',
    correctAnswer: 'Tulostaa viestin konsoliin',
    wrongAnswers: ['Tallentaa tiedostoon', 'Näyttää alertin', 'Luo uuden muuttujan'],
    explanationFi: 'console.log() tulostaa arvon selaimen tai Node.js:n konsoliin debuggausta varten.',
    explanationEn: 'console.log() prints a value to the browser or Node.js console for debugging.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-comments-1',
    code: `// Tämä on kommentti
/* Tämä on
   monirivinen */`,
    questionFi: 'Miten kommentteja kirjoitetaan JavaScriptissä?',
    questionEn: 'How do you write comments in JavaScript?',
    correctAnswer: '// yhden rivin, /* */ monen rivin',
    wrongAnswers: ['# kommentti', '<!-- kommentti -->', '-- kommentti'],
    explanationFi: '// aloittaa yhden rivin kommentin, /* */ monen rivin kommentin.',
    explanationEn: '// starts a single line comment, /* */ starts a multi-line comment.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-semicolon-1',
    code: `let a = 5;
let b = 10
console.log(a + b)`,
    questionFi: 'Tarvitaanko JavaScriptissä puolipisteitä?',
    questionEn: 'Are semicolons required in JavaScript?',
    correctAnswer: 'Valinnaisia, ASI lisää ne automaattisesti',
    wrongAnswers: ['Aina pakollisia', 'Ei koskaan käytetä', 'Vain funktioissa'],
    explanationFi: 'Automatic Semicolon Insertion (ASI) lisää puolipisteet, mutta niiden käyttö on suositeltavaa.',
    explanationEn: 'Automatic Semicolon Insertion (ASI) adds them, but using semicolons is recommended.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-strict-mode-1',
    code: `"use strict";
x = 10; // Error!`,
    questionFi: 'Mitä "use strict" tekee?',
    questionEn: 'What does "use strict" do?',
    correctAnswer: 'Aktivoi tiukemman virhetarkistuksen',
    wrongAnswers: ['Nopeuttaa koodia', 'Estää console.log käytön', 'Poistaa kommentit'],
    explanationFi: 'Strict mode estää joitain virheitä ja tekee virheistä näkyvämpiä.',
    explanationEn: 'Strict mode prevents some errors and makes mistakes more visible.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- Muuttujat syvemmin ---
  {
    id: 'js-let-scope-1',
    code: `if (true) {
  let x = 10;
}
console.log(x); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'ReferenceError: x is not defined',
    wrongAnswers: ['10', 'undefined', 'null'],
    explanationFi: 'let on block-scoped - x näkyy vain if-lohkon sisällä.',
    explanationEn: 'let is block-scoped - x is only visible inside the if block.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-var-scope-1',
    code: `if (true) {
  var y = 20;
}
console.log(y); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '20',
    wrongAnswers: ['ReferenceError', 'undefined', 'null'],
    explanationFi: 'var on function-scoped, ei block-scoped. Se näkyy lohkon ulkopuolella.',
    explanationEn: 'var is function-scoped, not block-scoped. It is visible outside the block.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-hoisting-1',
    code: `console.log(x); // ?
var x = 5;`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'undefined',
    wrongAnswers: ['5', 'ReferenceError', 'null'],
    explanationFi: 'Hoisting nostaa var-muuttujan määrittelyn ylös, mutta ei arvoa.',
    explanationEn: 'Hoisting moves var declaration to top, but not the value.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-hoisting-let-1',
    code: `console.log(x); // ?
let x = 5;`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'ReferenceError (TDZ)',
    wrongAnswers: ['undefined', '5', 'null'],
    explanationFi: 'let ja const ovat Temporal Dead Zone:ssa ennen määrittelyään.',
    explanationEn: 'let and const are in Temporal Dead Zone before their declaration.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-const-object-1',
    code: `const person = { name: 'Anna' };
person.name = 'Matti';
console.log(person.name); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'Matti',
    wrongAnswers: ['Error', 'Anna', 'undefined'],
    explanationFi: 'const estää uudelleenmäärittelyn, mutta objektin sisältöä voi muuttaa.',
    explanationEn: 'const prevents reassignment, but object contents can be modified.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-const-array-1',
    code: `const arr = [1, 2];
arr.push(3);
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2, 3]',
    wrongAnswers: ['Error', '[1, 2]', 'undefined'],
    explanationFi: 'const-taulukkoon voi lisätä elementtejä, mutta ei korvata koko taulukkoa.',
    explanationEn: 'const array can have elements added, but cannot be replaced entirely.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },

  // --- Tyypit ja tyyppimuunnokset ---
  {
    id: 'js-truthy-1',
    code: `if ("hello") {
  console.log("truthy");
}`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'truthy',
    wrongAnswers: ['undefined', 'false', 'Error'],
    explanationFi: 'Ei-tyhjä merkkijono on truthy - se evaluoituu todeksi if-lauseessa.',
    explanationEn: 'Non-empty string is truthy - it evaluates to true in an if statement.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-falsy-1',
    code: `// Mitkä ovat falsy-arvoja?
0, "", null, undefined, NaN, false`,
    questionFi: 'Mikä EI ole falsy-arvo?',
    questionEn: 'Which is NOT a falsy value?',
    correctAnswer: '"0" (merkkijono)',
    wrongAnswers: ['0 (numero)', 'null', 'undefined'],
    explanationFi: '"0" on merkkijono, joten se on truthy. Numero 0 on falsy.',
    explanationEn: '"0" is a string, so it is truthy. Number 0 is falsy.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-type-coercion-1',
    code: `console.log("5" + 3);  // ?
console.log("5" - 3);  // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"53" ja 2',
    wrongAnswers: ['8 ja 2', '"53" ja "53"', 'Error'],
    explanationFi: '+ yhdistää stringin, - muuntaa numeroksi ja vähentää.',
    explanationEn: '+ concatenates string, - converts to number and subtracts.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-type-coercion-2',
    code: `console.log(1 + "2" + 3); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"123"',
    wrongAnswers: ['6', '15', '"6"'],
    explanationFi: '1 + "2" = "12", sitten "12" + 3 = "123". String voittaa.',
    explanationEn: '1 + "2" = "12", then "12" + 3 = "123". String wins.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-number-convert-1',
    code: `Number("42")     // ?
parseInt("42px") // ?
+"99"            // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '42, 42, 99',
    wrongAnswers: ['42, NaN, Error', '"42", "42", "99"', '42, 42px, 99'],
    explanationFi: 'Number(), parseInt() ja + muuntavat stringin numeroksi.',
    explanationEn: 'Number(), parseInt() and + convert string to number.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-convert-1',
    code: `String(42)    // ?
(42).toString() // ?
42 + ""       // ?`,
    questionFi: 'Miten numero muutetaan merkkijonoksi?',
    questionEn: 'How to convert number to string?',
    correctAnswer: 'Kaikki tavat palauttavat "42"',
    wrongAnswers: ['Vain String() toimii', 'toString() palauttaa objektin', '+ "" aiheuttaa virheen'],
    explanationFi: 'Kaikki kolme tapaa muuntavat numeron merkkijonoksi.',
    explanationEn: 'All three methods convert number to string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-boolean-convert-1',
    code: `Boolean(1)      // ?
Boolean(0)      // ?
Boolean("text") // ?
Boolean("")     // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: 'true, false, true, false',
    wrongAnswers: ['true, true, true, true', 'false, false, true, false', '1, 0, "text", ""'],
    explanationFi: '0 ja "" ovat falsy, kaikki muu on truthy.',
    explanationEn: '0 and "" are falsy, everything else is truthy.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- Aritmeettiset operaattorit ---
  {
    id: 'js-arithmetic-1',
    code: `10 + 5   // 15
10 - 5   // 5
10 * 5   // 50
10 / 5   // 2`,
    questionFi: 'Mitkä ovat perusaritmeettiset operaattorit?',
    questionEn: 'What are the basic arithmetic operators?',
    correctAnswer: '+, -, *, /',
    wrongAnswers: ['add, sub, mul, div', '++, --, **, //', 'plus, minus, times, over'],
    explanationFi: '+, -, *, / ovat perus matematiikkaoperaattorit.',
    explanationEn: '+, -, *, / are basic math operators.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-modulo-1',
    code: `console.log(10 % 3); // ?
console.log(7 % 2);  // ?`,
    questionFi: 'Mitä % (modulo) palauttaa?',
    questionEn: 'What does % (modulo) return?',
    correctAnswer: '1, 1 (jakojäännös)',
    wrongAnswers: ['3, 3.5', '10, 7', '0, 0'],
    explanationFi: '% palauttaa jakojäännöksen. 10 / 3 = 3 jää 1.',
    explanationEn: '% returns the remainder. 10 / 3 = 3 remainder 1.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-exponent-1',
    code: `console.log(2 ** 3); // ?
console.log(3 ** 2); // ?`,
    questionFi: 'Mitä ** (potenssi) tekee?',
    questionEn: 'What does ** (exponent) do?',
    correctAnswer: '8, 9 (potenssilasku)',
    wrongAnswers: ['6, 6', '23, 32', 'Error'],
    explanationFi: '** on potenssioperaattori. 2 ** 3 = 2³ = 8.',
    explanationEn: '** is the exponentiation operator. 2 ** 3 = 2³ = 8.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-increment-1',
    code: `let x = 5;
console.log(x++); // ?
console.log(x);   // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '5, 6',
    wrongAnswers: ['6, 6', '5, 5', '6, 7'],
    explanationFi: 'x++ palauttaa arvon ENNEN lisäystä (postfix).',
    explanationEn: 'x++ returns value BEFORE increment (postfix).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-increment-2',
    code: `let x = 5;
console.log(++x); // ?
console.log(x);   // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '6, 6',
    wrongAnswers: ['5, 6', '5, 5', '7, 7'],
    explanationFi: '++x lisää arvon ENNEN palautusta (prefix).',
    explanationEn: '++x increments BEFORE returning (prefix).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-assignment-ops-1',
    code: `let x = 10;
x += 5;  // x = 15
x -= 3;  // x = 12
x *= 2;  // x = 24
x /= 4;  // x = 6`,
    questionFi: 'Mitä +=, -=, *=, /= tekevät?',
    questionEn: 'What do +=, -=, *=, /= do?',
    correctAnswer: 'Yhdistävät operaation ja sijoituksen',
    wrongAnswers: ['Vertailevat arvoja', 'Palauttavat boolean', 'Luovat uuden muuttujan'],
    explanationFi: 'x += 5 on sama kuin x = x + 5. Lyhenne.',
    explanationEn: 'x += 5 is same as x = x + 5. Shorthand.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-comparison-1',
    code: `5 > 3   // true
5 < 3   // false
5 >= 5  // true
5 <= 4  // false`,
    questionFi: 'Mitä vertailuoperaattorit palauttavat?',
    questionEn: 'What do comparison operators return?',
    correctAnswer: 'boolean (true/false)',
    wrongAnswers: ['numeron', 'stringin', 'undefined'],
    explanationFi: 'Vertailuoperaattorit palauttavat aina boolean-arvon.',
    explanationEn: 'Comparison operators always return a boolean value.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- Loogiset operaattorit ---
  {
    id: 'js-and-1',
    code: `console.log(true && true);   // ?
console.log(true && false);  // ?`,
    questionFi: 'Mitä && (AND) palauttaa?',
    questionEn: 'What does && (AND) return?',
    correctAnswer: 'true, false',
    wrongAnswers: ['true, true', 'false, false', '1, 0'],
    explanationFi: '&& palauttaa true vain jos molemmat ovat true.',
    explanationEn: '&& returns true only if both are true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-or-1',
    code: `console.log(false || true);  // ?
console.log(false || false); // ?`,
    questionFi: 'Mitä || (OR) palauttaa?',
    questionEn: 'What does || (OR) return?',
    correctAnswer: 'true, false',
    wrongAnswers: ['false, false', 'true, true', '1, 0'],
    explanationFi: '|| palauttaa true jos edes toinen on true.',
    explanationEn: '|| returns true if at least one is true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-not-1',
    code: `console.log(!true);  // ?
console.log(!false); // ?
console.log(!0);     // ?`,
    questionFi: 'Mitä ! (NOT) tekee?',
    questionEn: 'What does ! (NOT) do?',
    correctAnswer: 'false, true, true',
    wrongAnswers: ['true, false, false', '-true, -false, -0', 'Error'],
    explanationFi: '! kääntää boolean-arvon. !0 = true koska 0 on falsy.',
    explanationEn: '! inverts boolean. !0 = true because 0 is falsy.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-double-not-1',
    code: `console.log(!!"hello"); // ?
console.log(!!0);       // ?`,
    questionFi: 'Mitä !! tekee?',
    questionEn: 'What does !! do?',
    correctAnswer: 'Muuntaa booleaniksi (true, false)',
    wrongAnswers: ['Käänää kaksi kertaa', 'Palauttaa alkuperäisen', 'Error'],
    explanationFi: '!! muuntaa minkä tahansa arvon booleaniksi.',
    explanationEn: '!! converts any value to boolean.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-short-circuit-1',
    code: `const a = false && console.log("A");
const b = true || console.log("B");`,
    questionFi: 'Mitä tulostetaan?',
    questionEn: 'What is printed?',
    correctAnswer: 'Ei mitään',
    wrongAnswers: ['A ja B', 'Vain A', 'Vain B'],
    explanationFi: 'Short-circuit: && lopettaa false:een, || lopettaa true:een.',
    explanationEn: 'Short-circuit: && stops at false, || stops at true.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-logical-or-value-1',
    code: `const name = "" || "Default";
console.log(name); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Default"',
    wrongAnswers: ['""', 'undefined', 'null'],
    explanationFi: '|| palauttaa ensimmäisen truthy-arvon. "" on falsy.',
    explanationEn: '|| returns first truthy value. "" is falsy.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-logical-and-value-1',
    code: `const result = "hello" && "world";
console.log(result); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"world"',
    wrongAnswers: ['"hello"', 'true', 'undefined'],
    explanationFi: '&& palauttaa viimeisen truthy-arvon tai ensimmäisen falsy-arvon.',
    explanationEn: '&& returns last truthy value or first falsy value.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-nullish-assign-1',
    code: `let a = null;
a ??= "default";
console.log(a); // ?`,
    questionFi: 'Mitä ??= tekee?',
    questionEn: 'What does ??= do?',
    correctAnswer: '"default" - sijoittaa jos null/undefined',
    wrongAnswers: ['null', 'Error', 'undefined'],
    explanationFi: '??= sijoittaa vain jos arvo on null tai undefined.',
    explanationEn: '??= assigns only if value is null or undefined.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-or-assign-1',
    code: `let a = "";
a ||= "default";
console.log(a); // ?`,
    questionFi: 'Mitä ||= tekee?',
    questionEn: 'What does ||= do?',
    correctAnswer: '"default" - sijoittaa jos falsy',
    wrongAnswers: ['""', 'Error', 'undefined'],
    explanationFi: '||= sijoittaa jos arvo on falsy (myös "", 0).',
    explanationEn: '||= assigns if value is falsy (including "", 0).',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },

  // --- String-metodit ---
  {
    id: 'js-string-length-1',
    code: `const text = "Hello";
console.log(text.length); // ?`,
    questionFi: 'Mitä .length palauttaa?',
    questionEn: 'What does .length return?',
    correctAnswer: '5 (merkkien määrä)',
    wrongAnswers: ['4', '6', 'undefined'],
    explanationFi: 'length palauttaa merkkijonon pituuden.',
    explanationEn: 'length returns the string length.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-charat-1',
    code: `const text = "Hello";
console.log(text.charAt(0)); // ?
console.log(text[0]);        // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'H, H',
    wrongAnswers: ['e, e', 'Hello, Hello', '0, 0'],
    explanationFi: 'charAt() ja [index] palauttavat merkin tietyssä indeksissä.',
    explanationEn: 'charAt() and [index] return the character at that index.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-indexof-1',
    code: `const text = "Hello World";
console.log(text.indexOf("o"));     // ?
console.log(text.lastIndexOf("o")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '4, 7',
    wrongAnswers: ['4, 4', '7, 7', '5, 8'],
    explanationFi: 'indexOf löytää ensimmäisen, lastIndexOf viimeisen.',
    explanationEn: 'indexOf finds first, lastIndexOf finds last occurrence.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-includes-1',
    code: `const text = "Hello World";
console.log(text.includes("World")); // ?
console.log(text.includes("world")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'true, false',
    wrongAnswers: ['true, true', 'false, false', '"World", undefined'],
    explanationFi: 'includes() on case-sensitive - W ≠ w.',
    explanationEn: 'includes() is case-sensitive - W ≠ w.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-startswith-1',
    code: `const text = "Hello World";
text.startsWith("Hello") // ?
text.endsWith("World")   // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: 'true, true',
    wrongAnswers: ['"Hello", "World"', 'false, false', '0, 10'],
    explanationFi: 'startsWith/endsWith tarkistavat alun/lopun.',
    explanationEn: 'startsWith/endsWith check beginning/end.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-case-1',
    code: `const text = "Hello";
text.toUpperCase() // ?
text.toLowerCase() // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '"HELLO", "hello"',
    wrongAnswers: ['"Hello", "Hello"', 'undefined', 'Error'],
    explanationFi: 'toUpperCase/toLowerCase muuttavat kirjainkokoa.',
    explanationEn: 'toUpperCase/toLowerCase change letter case.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-trim-1',
    code: `const text = "  Hello  ";
text.trim()      // ?
text.trimStart() // ?
text.trimEnd()   // ?`,
    questionFi: 'Mitä trim-metodit tekevät?',
    questionEn: 'What do trim methods do?',
    correctAnswer: 'Poistavat välilyöntejä',
    wrongAnswers: ['Lyhentävät tekstiä', 'Lisäävät välilyöntejä', 'Poistavat kirjaimia'],
    explanationFi: 'trim() poistaa välilyönnit molemmista päistä.',
    explanationEn: 'trim() removes whitespace from both ends.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-string-replace-1',
    code: `const text = "Hello World";
console.log(text.replace("World", "JS")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Hello JS"',
    wrongAnswers: ['"Hello World"', '"JS JS"', 'Error'],
    explanationFi: 'replace() korvaa ensimmäisen osuman.',
    explanationEn: 'replace() replaces the first match.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-replaceall-1',
    code: `const text = "a-b-c";
console.log(text.replaceAll("-", "_")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"a_b_c"',
    wrongAnswers: ['"a-b_c"', '"a_b-c"', 'Error'],
    explanationFi: 'replaceAll() korvaa KAIKKI osumat.',
    explanationEn: 'replaceAll() replaces ALL matches.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-repeat-1',
    code: `console.log("Ha".repeat(3)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"HaHaHa"',
    wrongAnswers: ['"Ha3"', '["Ha", "Ha", "Ha"]', 'Error'],
    explanationFi: 'repeat() toistaa merkkijonon n kertaa.',
    explanationEn: 'repeat() repeats string n times.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-padstart-1',
    code: `const num = "5";
console.log(num.padStart(3, "0")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"005"',
    wrongAnswers: ['"500"', '"050"', '5'],
    explanationFi: 'padStart täyttää alusta haluttuun pituuteen.',
    explanationEn: 'padStart pads from start to desired length.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-string-substring-1',
    code: `const text = "Hello";
console.log(text.substring(1, 4)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"ell"',
    wrongAnswers: ['"ello"', '"Hell"', '"llo"'],
    explanationFi: 'substring(1,4) palauttaa indeksit 1-3 (ei 4).',
    explanationEn: 'substring(1,4) returns indices 1-3 (not 4).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },

  // --- Taulukko-perusteet ---
  {
    id: 'js-array-length-1',
    code: `const arr = [1, 2, 3, 4, 5];
console.log(arr.length); // ?`,
    questionFi: 'Mitä arr.length palauttaa?',
    questionEn: 'What does arr.length return?',
    correctAnswer: '5',
    wrongAnswers: ['4', '6', 'undefined'],
    explanationFi: 'length palauttaa taulukon elementtien määrän.',
    explanationEn: 'length returns the number of elements in array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-access-1',
    code: `const arr = ['a', 'b', 'c'];
console.log(arr[0]); // ?
console.log(arr[2]); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"a", "c"',
    wrongAnswers: ['"b", "c"', '0, 2', 'undefined'],
    explanationFi: 'Taulukot ovat 0-indeksoituja. arr[0] on ensimmäinen.',
    explanationEn: 'Arrays are 0-indexed. arr[0] is the first element.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-pop-1',
    code: `const arr = [1, 2, 3];
const last = arr.pop();
console.log(last, arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '3, [1, 2]',
    wrongAnswers: ['[1, 2, 3], [1, 2, 3]', '1, [2, 3]', 'undefined, [1, 2, 3]'],
    explanationFi: 'pop() poistaa ja palauttaa viimeisen elementin.',
    explanationEn: 'pop() removes and returns the last element.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-shift-1',
    code: `const arr = [1, 2, 3];
const first = arr.shift();
console.log(first, arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '1, [2, 3]',
    wrongAnswers: ['3, [1, 2]', '[1, 2, 3], []', 'undefined, [1, 2, 3]'],
    explanationFi: 'shift() poistaa ja palauttaa ensimmäisen elementin.',
    explanationEn: 'shift() removes and returns the first element.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-unshift-1',
    code: `const arr = [2, 3];
arr.unshift(1);
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2, 3]',
    wrongAnswers: ['[2, 3, 1]', '[2, 3]', '1'],
    explanationFi: 'unshift() lisää elementin taulukon alkuun.',
    explanationEn: 'unshift() adds element to the beginning.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-concat-1',
    code: `const a = [1, 2];
const b = [3, 4];
console.log(a.concat(b)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2, 3, 4]',
    wrongAnswers: ['[[1,2], [3,4]]', '[1, 2]', 'Error'],
    explanationFi: 'concat() yhdistää taulukot uudeksi taulukoksi.',
    explanationEn: 'concat() combines arrays into a new array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-join-1',
    code: `const arr = ['a', 'b', 'c'];
console.log(arr.join('-')); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"a-b-c"',
    wrongAnswers: ['["a-b-c"]', '["a", "-", "b", "-", "c"]', 'a-b-c'],
    explanationFi: 'join() yhdistää taulukon merkkijonoksi.',
    explanationEn: 'join() combines array into a string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-reverse-1',
    code: `const arr = [1, 2, 3];
arr.reverse();
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[3, 2, 1]',
    wrongAnswers: ['[1, 2, 3]', '3, 2, 1', 'Error'],
    explanationFi: 'reverse() kääntää taulukon JA muuttaa alkuperäistä.',
    explanationEn: 'reverse() reverses array AND mutates original.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-sort-1',
    code: `const arr = [3, 1, 4, 1, 5];
arr.sort();
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 1, 3, 4, 5]',
    wrongAnswers: ['[3, 1, 4, 1, 5]', '[5, 4, 3, 1, 1]', 'Error'],
    explanationFi: 'sort() järjestää taulukon JA muuttaa alkuperäistä.',
    explanationEn: 'sort() sorts array AND mutates original.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-sort-gotcha-1',
    code: `const arr = [10, 2, 30];
arr.sort();
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[10, 2, 30] (string-järjestys!)',
    wrongAnswers: ['[2, 10, 30]', '[30, 10, 2]', 'Error'],
    explanationFi: 'sort() ilman funktiota järjestää stringeinä!',
    explanationEn: 'sort() without function sorts as strings!',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-array-sort-numbers-1',
    code: `const arr = [10, 2, 30];
arr.sort((a, b) => a - b);
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[2, 10, 30]',
    wrongAnswers: ['[10, 2, 30]', '[30, 10, 2]', 'Error'],
    explanationFi: 'Vertailufunktio (a - b) järjestää numerot oikein.',
    explanationEn: 'Compare function (a - b) sorts numbers correctly.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-slice-1',
    code: `const arr = [1, 2, 3, 4, 5];
console.log(arr.slice(1, 3)); // ?
console.log(arr);             // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[2, 3], [1, 2, 3, 4, 5]',
    wrongAnswers: ['[2, 3, 4], [1, 2, 3, 4, 5]', '[2, 3], [1, 4, 5]', '[1, 2], [3, 4, 5]'],
    explanationFi: 'slice() palauttaa kopion, EI muuta alkuperäistä.',
    explanationEn: 'slice() returns copy, does NOT mutate original.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-splice-1',
    code: `const arr = [1, 2, 3, 4];
const removed = arr.splice(1, 2);
console.log(removed, arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[2, 3], [1, 4]',
    wrongAnswers: ['[1, 2], [3, 4]', '[2, 3], [1, 2, 3, 4]', '[1, 4], [2, 3]'],
    explanationFi: 'splice() MUUTTAA alkuperäistä ja poistaa elementit.',
    explanationEn: 'splice() MUTATES original and removes elements.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-array-splice-insert-1',
    code: `const arr = [1, 4];
arr.splice(1, 0, 2, 3);
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2, 3, 4]',
    wrongAnswers: ['[1, 4]', '[2, 3, 1, 4]', '[1, 4, 2, 3]'],
    explanationFi: 'splice(index, 0, items) lisää ilman poistoa.',
    explanationEn: 'splice(index, 0, items) inserts without removing.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-array-indexof-1',
    code: `const arr = ['a', 'b', 'c', 'b'];
console.log(arr.indexOf('b'));     // ?
console.log(arr.lastIndexOf('b')); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '1, 3',
    wrongAnswers: ['0, 3', '1, 1', '3, 3'],
    explanationFi: 'indexOf ensimmäinen, lastIndexOf viimeinen indeksi.',
    explanationEn: 'indexOf first, lastIndexOf last index.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-isarray-1',
    code: `console.log(Array.isArray([1, 2]));   // ?
console.log(Array.isArray("hello")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'true, false',
    wrongAnswers: ['true, true', 'false, false', '"array", "string"'],
    explanationFi: 'Array.isArray() tarkistaa onko arvo taulukko.',
    explanationEn: 'Array.isArray() checks if value is an array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-from-1',
    code: `const text = "abc";
const arr = Array.from(text);
console.log(arr); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '["a", "b", "c"]',
    wrongAnswers: ['"abc"', '["abc"]', 'Error'],
    explanationFi: 'Array.from() luo taulukon iteroitavasta.',
    explanationEn: 'Array.from() creates array from iterable.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-array-flat-1',
    code: `const arr = [1, [2, 3], [4, [5]]];
console.log(arr.flat());  // ?
console.log(arr.flat(2)); // ?`,
    questionFi: 'Mitä flat() tekee?',
    questionEn: 'What does flat() do?',
    correctAnswer: 'Litistää sisäkkäiset taulukot',
    wrongAnswers: ['Järjestää taulukon', 'Poistaa duplikaatit', 'Kääntää taulukon'],
    explanationFi: 'flat() litistää sisäkkäiset taulukot. Parametri = syvyys.',
    explanationEn: 'flat() flattens nested arrays. Parameter = depth.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-array-foreach-1',
    code: `const arr = [1, 2, 3];
arr.forEach((num, i) => {
  console.log(i, num);
});`,
    questionFi: 'Mitä forEach tulostaa?',
    questionEn: 'What does forEach print?',
    correctAnswer: '0 1, 1 2, 2 3',
    wrongAnswers: ['1, 2, 3', '0, 1, 2', '[1, 2, 3]'],
    explanationFi: 'forEach käy läpi jokaisen elementin (arvo, indeksi).',
    explanationEn: 'forEach iterates each element (value, index).',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },

  // --- Objektit lisää ---
  {
    id: 'js-object-in-1',
    code: `const obj = { name: 'Anna', age: 25 };
console.log('name' in obj); // ?
console.log('email' in obj); // ?`,
    questionFi: 'Mitä "in" operaattori palauttaa?',
    questionEn: 'What does "in" operator return?',
    correctAnswer: 'true, false',
    wrongAnswers: ['"Anna", undefined', 'true, true', '"name", undefined'],
    explanationFi: '"in" tarkistaa onko avain olemassa objektissa.',
    explanationEn: '"in" checks if key exists in object.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-hasown-1',
    code: `const obj = { name: 'Anna' };
console.log(Object.hasOwn(obj, 'name')); // ?
console.log(obj.hasOwnProperty('name')); // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: 'true, true',
    wrongAnswers: ['false, false', '"Anna", "Anna"', 'undefined, undefined'],
    explanationFi: 'hasOwn/hasOwnProperty tarkistavat oman ominaisuuden.',
    explanationEn: 'hasOwn/hasOwnProperty check own property.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-delete-1',
    code: `const obj = { name: 'Anna', age: 25 };
delete obj.age;
console.log(obj); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '{ name: "Anna" }',
    wrongAnswers: ['{ name: "Anna", age: undefined }', 'Error', '{ age: 25 }'],
    explanationFi: 'delete poistaa ominaisuuden objektista kokonaan.',
    explanationEn: 'delete removes property from object entirely.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-values-1',
    code: `const obj = { a: 1, b: 2, c: 3 };
console.log(Object.values(obj)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2, 3]',
    wrongAnswers: ['["a", "b", "c"]', '{ a: 1, b: 2, c: 3 }', '[["a",1], ["b",2], ["c",3]]'],
    explanationFi: 'Object.values() palauttaa taulukon arvoista.',
    explanationEn: 'Object.values() returns array of values.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-entries-1',
    code: `const obj = { a: 1, b: 2 };
console.log(Object.entries(obj)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[["a", 1], ["b", 2]]',
    wrongAnswers: ['["a", "b"]', '[1, 2]', '{ a: 1, b: 2 }'],
    explanationFi: 'Object.entries() palauttaa [avain, arvo] -parit.',
    explanationEn: 'Object.entries() returns [key, value] pairs.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-assign-1',
    code: `const target = { a: 1 };
const source = { b: 2 };
Object.assign(target, source);
console.log(target); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '{ a: 1, b: 2 }',
    wrongAnswers: ['{ a: 1 }', '{ b: 2 }', '[{ a: 1 }, { b: 2 }]'],
    explanationFi: 'Object.assign() kopioi lähdeobjektin kohdeobjektiin.',
    explanationEn: 'Object.assign() copies source to target object.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-object-freeze-1',
    code: `const obj = { name: 'Anna' };
Object.freeze(obj);
obj.name = 'Matti';
console.log(obj.name); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Anna"',
    wrongAnswers: ['"Matti"', 'Error', 'undefined'],
    explanationFi: 'freeze() estää muutokset objektiin (ei virhettä).',
    explanationEn: 'freeze() prevents changes to object (no error).',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-object-computed-1',
    code: `const key = 'name';
const obj = { [key]: 'Anna' };
console.log(obj); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '{ name: "Anna" }',
    wrongAnswers: ['{ key: "Anna" }', '{ "key": "Anna" }', 'Error'],
    explanationFi: '[key] laskee avaimen arvon dynaamisesti.',
    explanationEn: '[key] computes key value dynamically.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },

  // --- Funktiot lisää ---
  {
    id: 'js-function-return-1',
    code: `function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '5',
    wrongAnswers: ['undefined', 'a + b', 'Error'],
    explanationFi: 'return palauttaa arvon funktiosta.',
    explanationEn: 'return returns a value from function.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-function-no-return-1',
    code: `function greet(name) {
  console.log("Hello " + name);
}
const result = greet("Anna");
console.log(result); // ?`,
    questionFi: 'Mitä viimeinen rivi tulostaa?',
    questionEn: 'What does the last line print?',
    correctAnswer: 'undefined',
    wrongAnswers: ['"Hello Anna"', 'null', 'Error'],
    explanationFi: 'Funktio ilman return palauttaa undefined.',
    explanationEn: 'Function without return returns undefined.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-arrow-implicit-1',
    code: `const double = n => n * 2;
console.log(double(5)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '10',
    wrongAnswers: ['undefined', 'n * 2', 'Error'],
    explanationFi: 'Arrow-funktio ilman {} palauttaa automaattisesti.',
    explanationEn: 'Arrow function without {} returns automatically.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-arrow-no-implicit-1',
    code: `const double = n => { n * 2 };
console.log(double(5)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'undefined',
    wrongAnswers: ['10', 'n * 2', 'Error'],
    explanationFi: 'Kaarisulkeilla tarvitaan eksplisiittinen return.',
    explanationEn: 'With braces, explicit return is needed.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-arrow-object-1',
    code: `const makePerson = name => ({ name });
console.log(makePerson("Anna")); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '{ name: "Anna" }',
    wrongAnswers: ['undefined', '"Anna"', 'Error'],
    explanationFi: 'Objektin palauttamiseen tarvitaan sulut ().',
    explanationEn: 'Parentheses () needed to return object.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-closure-1',
    code: `function outer() {
  const x = 10;
  return function inner() {
    return x;
  };
}
const fn = outer();
console.log(fn()); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '10',
    wrongAnswers: ['undefined', 'Error', 'null'],
    explanationFi: 'Closure: inner-funktio muistaa outer:in muuttujat.',
    explanationEn: 'Closure: inner function remembers outer variables.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-closure-counter-1',
    code: `function counter() {
  let count = 0;
  return () => ++count;
}
const c = counter();
console.log(c(), c(), c()); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '1, 2, 3',
    wrongAnswers: ['0, 0, 0', '1, 1, 1', '0, 1, 2'],
    explanationFi: 'Closure säilyttää count-muuttujan kutsujen välillä.',
    explanationEn: 'Closure preserves count variable between calls.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-iife-1',
    code: `(function() {
  console.log("IIFE!");
})();`,
    questionFi: 'Mikä tämä on?',
    questionEn: 'What is this?',
    correctAnswer: 'IIFE - välittömästi suoritettava funktio',
    wrongAnswers: ['Normaali funktio', 'Syntaksivirhe', 'Callback-funktio'],
    explanationFi: 'IIFE (Immediately Invoked Function Expression) suoritetaan heti.',
    explanationEn: 'IIFE runs immediately when defined.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },
  {
    id: 'js-higher-order-1',
    code: `function twice(fn, x) {
  return fn(fn(x));
}
const result = twice(n => n * 2, 3);
console.log(result); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '12',
    wrongAnswers: ['6', '9', '24'],
    explanationFi: 'Higher-order: funktio ottaa/palauttaa toisen funktion.',
    explanationEn: 'Higher-order: function takes/returns another function.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },

  // --- Error handling ---
  {
    id: 'js-try-catch-basic-1',
    code: `try {
  throw new Error("Virhe!");
} catch (e) {
  console.log(e.message);
}`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Virhe!"',
    wrongAnswers: ['Error', 'undefined', 'Ohjelma kaatuu'],
    explanationFi: 'catch nappaa virheen ja e.message sisältää viestin.',
    explanationEn: 'catch catches error and e.message contains message.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-finally-1',
    code: `try {
  throw new Error("Virhe!");
} catch (e) {
  console.log("Catch");
} finally {
  console.log("Finally");
}`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Catch", "Finally"',
    wrongAnswers: ['Vain "Catch"', 'Vain "Finally"', '"Finally", "Catch"'],
    explanationFi: 'finally suoritetaan AINA - virheen kanssa tai ilman.',
    explanationEn: 'finally runs ALWAYS - with or without error.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-throw-1',
    code: `function divide(a, b) {
  if (b === 0) throw new Error("Nollalla jako!");
  return a / b;
}`,
    questionFi: 'Mitä throw tekee?',
    questionEn: 'What does throw do?',
    correctAnswer: 'Heittää virheen',
    wrongAnswers: ['Palauttaa arvon', 'Tulostaa virheen', 'Lopettaa ohjelman'],
    explanationFi: 'throw heittää virheen joka voidaan napata catch:lla.',
    explanationEn: 'throw throws an error that can be caught with catch.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- Date ja JSON ---
  {
    id: 'js-date-1',
    code: `const now = new Date();
console.log(typeof now);`,
    questionFi: 'Mikä Date-objektin tyyppi on?',
    questionEn: 'What is the type of Date object?',
    correctAnswer: '"object"',
    wrongAnswers: ['"date"', '"Date"', '"string"'],
    explanationFi: 'Date on objekti, ei oma primitiivityyppi.',
    explanationEn: 'Date is an object, not a primitive type.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-date-methods-1',
    code: `const d = new Date('2024-06-15');
d.getFullYear() // ?
d.getMonth()    // ?
d.getDate()     // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: '2024, 5, 15',
    wrongAnswers: ['2024, 6, 15', '24, 6, 15', '2024, "June", 15'],
    explanationFi: 'getMonth() on 0-indeksoitu! Kesäkuu = 5.',
    explanationEn: 'getMonth() is 0-indexed! June = 5.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-json-stringify-1',
    code: `const obj = { name: 'Anna', age: 25 };
const json = JSON.stringify(obj);
console.log(json); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '\'{"name":"Anna","age":25}\'',
    wrongAnswers: ['{ name: "Anna", age: 25 }', '[object Object]', 'Error'],
    explanationFi: 'JSON.stringify muuntaa objektin JSON-merkkijonoksi.',
    explanationEn: 'JSON.stringify converts object to JSON string.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-json-parse-1',
    code: `const json = '{"name":"Anna"}';
const obj = JSON.parse(json);
console.log(obj.name); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Anna"',
    wrongAnswers: ['undefined', '{"name":"Anna"}', 'Error'],
    explanationFi: 'JSON.parse muuntaa JSON-merkkijonon objektiksi.',
    explanationEn: 'JSON.parse converts JSON string to object.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },

  // --- Set ja Map ---
  {
    id: 'js-set-1',
    code: `const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(set.size); // ?
console.log([...set]); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '3, [1, 2, 3]',
    wrongAnswers: ['6, [1, 2, 2, 3, 3, 3]', '3, {1, 2, 3}', 'Error'],
    explanationFi: 'Set säilyttää vain uniikit arvot.',
    explanationEn: 'Set keeps only unique values.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-set-methods-1',
    code: `const set = new Set();
set.add(1);
set.add(2);
set.has(1)    // ?
set.delete(1) // ?
set.has(1)    // ?`,
    questionFi: 'Mitä nämä palauttavat?',
    questionEn: 'What do these return?',
    correctAnswer: 'true, true, false',
    wrongAnswers: ['true, true, true', '1, 1, undefined', 'true, false, false'],
    explanationFi: 'add lisää, has tarkistaa, delete poistaa.',
    explanationEn: 'add adds, has checks, delete removes.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-map-1',
    code: `const map = new Map();
map.set('name', 'Anna');
map.set('age', 25);
console.log(map.get('name')); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Anna"',
    wrongAnswers: ['undefined', '{ name: "Anna" }', 'Error'],
    explanationFi: 'Map käyttää set/get avain-arvo -pareille.',
    explanationEn: 'Map uses set/get for key-value pairs.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-map-vs-object-1',
    code: `const obj = {};
const map = new Map();
// Avaimena mikä tahansa:
map.set({}, 'objekti');
map.set(1, 'numero');`,
    questionFi: 'Mikä on Map:in etu objektiin verrattuna?',
    questionEn: 'What is Map advantage over object?',
    correctAnswer: 'Avain voi olla mikä tahansa tyyppi',
    wrongAnswers: ['Map on nopeampi', 'Map käyttää vähemmän muistia', 'Ei eroa'],
    explanationFi: 'Map sallii minkä tahansa tyypin avaimena, objekti vain stringin.',
    explanationEn: 'Map allows any type as key, object only strings.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },

  // --- Symbol ja BigInt ---
  {
    id: 'js-symbol-1',
    code: `const s1 = Symbol('id');
const s2 = Symbol('id');
console.log(s1 === s2); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: 'false',
    wrongAnswers: ['true', 'Error', '"id"'],
    explanationFi: 'Jokainen Symbol on uniikki, vaikka kuvaus olisi sama.',
    explanationEn: 'Every Symbol is unique, even with same description.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-bigint-1',
    code: `const big = 9007199254740993n;
const num = 9007199254740993;
console.log(big === BigInt(num)); // ?`,
    questionFi: 'Milloin BigInt on tarpeellinen?',
    questionEn: 'When is BigInt necessary?',
    correctAnswer: 'Suurille kokonaisluvuille (> 2^53)',
    wrongAnswers: ['Desimaaliluvuille', 'Negatiivisille luvuille', 'Ei koskaan'],
    explanationFi: 'Number menettää tarkkuuden suurilla luvuilla, BigInt ei.',
    explanationEn: 'Number loses precision with large numbers, BigInt does not.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
  },

  // --- DOM perusteet ---
  {
    id: 'js-dom-getbyid-1',
    code: `<div id="app">Hello</div>

const el = document.getElementById('app');
console.log(el.textContent); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Hello"',
    wrongAnswers: ['<div id="app">Hello</div>', 'undefined', 'null'],
    explanationFi: 'getElementById hakee elementin ID:llä, textContent sen tekstin.',
    explanationEn: 'getElementById gets element by ID, textContent its text.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-dom-queryselector-1',
    code: `document.querySelector('.btn')
document.querySelectorAll('.btn')`,
    questionFi: 'Mitä eroa näillä on?',
    questionEn: 'What is the difference?',
    correctAnswer: 'querySelector: ensimmäinen, querySelectorAll: kaikki',
    wrongAnswers: ['Ei eroa', 'querySelector on nopeampi', 'querySelectorAll palauttaa taulukon'],
    explanationFi: 'querySelector palauttaa ensimmäisen, querySelectorAll NodeList:in.',
    explanationEn: 'querySelector returns first, querySelectorAll returns NodeList.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-dom-addevent-1',
    code: `button.addEventListener('click', () => {
  console.log('Clicked!');
});`,
    questionFi: 'Mitä addEventListener tekee?',
    questionEn: 'What does addEventListener do?',
    correctAnswer: 'Lisää tapahtumankuuntelijan',
    wrongAnswers: ['Poistaa tapahtuman', 'Suorittaa funktion heti', 'Luo uuden elementin'],
    explanationFi: 'addEventListener kuuntelee tapahtumaa ja suorittaa funktion.',
    explanationEn: 'addEventListener listens for event and runs function.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-dom-classlist-1',
    code: `el.classList.add('active');
el.classList.remove('hidden');
el.classList.toggle('open');`,
    questionFi: 'Mitä classList-metodit tekevät?',
    questionEn: 'What do classList methods do?',
    correctAnswer: 'Hallitsevat elementin CSS-luokkia',
    wrongAnswers: ['Muuttavat CSS:ää suoraan', 'Luovat uusia elementtejä', 'Poistavat elementin'],
    explanationFi: 'classList mahdollistaa luokkien lisäämisen/poiston/vaihtamisen.',
    explanationEn: 'classList allows adding/removing/toggling classes.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },
  {
    id: 'js-dom-create-1',
    code: `const div = document.createElement('div');
div.textContent = 'Hello';
document.body.appendChild(div);`,
    questionFi: 'Mitä tämä koodi tekee?',
    questionEn: 'What does this code do?',
    correctAnswer: 'Luo ja lisää uuden div-elementin',
    wrongAnswers: ['Hakee olemassa olevan divin', 'Poistaa divin', 'Päivittää divin'],
    explanationFi: 'createElement luo, appendChild lisää elementtiin.',
    explanationEn: 'createElement creates, appendChild adds to element.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
  },

  // --- Async lisää ---
  {
    id: 'js-event-loop-1',
    code: `console.log('1');
setTimeout(() => console.log('2'), 0);
console.log('3');`,
    questionFi: 'Missä järjestyksessä tulostuu?',
    questionEn: 'In what order is output?',
    correctAnswer: '1, 3, 2',
    wrongAnswers: ['1, 2, 3', '2, 1, 3', '3, 2, 1'],
    explanationFi: 'setTimeout menee jonoon, suoritetaan synkronisen jälkeen.',
    explanationEn: 'setTimeout goes to queue, runs after synchronous code.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-promise-then-1',
    code: `Promise.resolve(5)
  .then(n => n * 2)
  .then(n => console.log(n)); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '10',
    wrongAnswers: ['5', 'Promise', 'undefined'],
    explanationFi: 'then-ketju käsittelee arvon askeleittain.',
    explanationEn: 'then chain processes value step by step.',
    weight: 1,
    category: 'javascript',
    difficulty: 'easy',
    questionType: 'output',
  },
  {
    id: 'js-promise-all-1',
    code: `const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const result = await Promise.all([p1, p2]);
console.log(result); // ?`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '[1, 2]',
    wrongAnswers: ['1, 2', '[Promise, Promise]', '3'],
    explanationFi: 'Promise.all odottaa kaikkia ja palauttaa taulukon.',
    explanationEn: 'Promise.all waits for all and returns array.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-promise-race-1',
    code: `const slow = new Promise(r => setTimeout(() => r('slow'), 100));
const fast = new Promise(r => setTimeout(() => r('fast'), 50));
const result = await Promise.race([slow, fast]);`,
    questionFi: 'Mitä result sisältää?',
    questionEn: 'What does result contain?',
    correctAnswer: '"fast"',
    wrongAnswers: ['"slow"', '["slow", "fast"]', 'undefined'],
    explanationFi: 'Promise.race palauttaa ensimmäisenä valmistuvan.',
    explanationEn: 'Promise.race returns the first to complete.',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'js-async-error-1',
    code: `async function fn() {
  throw new Error('Virhe!');
}
fn().catch(e => console.log(e.message));`,
    questionFi: 'Mitä tulostuu?',
    questionEn: 'What is the output?',
    correctAnswer: '"Virhe!"',
    wrongAnswers: ['Error', 'undefined', 'Ohjelma kaatuu'],
    explanationFi: 'async-funktion virhe napataan .catch():lla.',
    explanationEn: 'async function error caught with .catch().',
    weight: 1,
    category: 'javascript',
    difficulty: 'medium',
    questionType: 'output',
  },

  // https://www.typescriptlang.org/docs/handbook/2/basic-types.html
  // ========================================

  // ========================================
  // TYPESCRIPT BASICS - ABSOLUTE BEGINNER
  // ========================================
  {
    id: 'ts-beginner-1',
    code: `let age: number = 25;`,
    questionFi: 'Mitä ": number" tarkoittaa?',
    questionEn: 'What does ": number" mean?',
    correctAnswer: 'Muuttujaan voi tallentaa vain numeroita',
    wrongAnswers: ['Muuttujan arvo on nolla', 'Muuttuja on nimetty numeroksi', 'Se on kommentti'],
    explanationFi: 'TypeScriptissä kaksoispisteen jälkeen kerrotaan muuttujan tyyppi. Tässä se on numero.',
    explanationEn: 'In TypeScript, the type is defined after the colon. Here it is a number.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-beginner-2',
    code: `let name: string = "Antti";
name = 123; // Error!`,
    questionFi: 'Miksi tästä tulee virhe?',
    questionEn: 'Why does this cause an error?',
    correctAnswer: 'Numeroa ei voi tallentaa string-muuttujaan',
    wrongAnswers: ['Nimi on varattu sana', 'Puuttuu puolipiste', 'Koodi on oikein'],
    explanationFi: 'TypeScript estää väärän tyyppisen tiedon tallentamisen. String-muuttujaan käy vain teksti.',
    explanationEn: 'TypeScript prevents saving wrong data types. A string variable only accepts text.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-beginner-3',
    code: `function sum(a: number, b: number) {
  return a + b;
}`,
    questionFi: 'Mitä "a: number" tarkoittaa funktiossa?',
    questionEn: 'What does "a: number" mean in the function?',
    correctAnswer: 'Parametrin a täytyy olla numero',
    wrongAnswers: ['Parametri a on vapaaehtoinen', 'Parametri a palauttaa numeron', 'Parametri a on nimi'],
    explanationFi: 'Funktion parametreille voidaan määrittää tyypit, jotta niitä käytetään oikein.',
    explanationEn: 'Function parameters can have types defined to ensure correct usage.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-beginner-4',
    code: `let isDone: boolean = false;`,
    questionFi: 'Mikä tyyppi on "boolean"?',
    questionEn: 'What type is "boolean"?',
    correctAnswer: 'Totuusarvo (true/false)',
    wrongAnswers: ['Teksti', 'Numero', 'Lista'],
    explanationFi: 'Boolean-tyyppi voi olla vain joko totta (true) tai tarua (false).',
    explanationEn: 'Boolean type can only be either true or false.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-beginner-5',
    code: `let list: number[] = [1, 2, 3];`,
    questionFi: 'Mitä "number[]" tarkoittaa?',
    questionEn: 'What does "number[]" mean?',
    correctAnswer: 'Lista numeroita',
    wrongAnswers: ['Yksi numero', 'Numero ja teksti', 'Funktio'],
    explanationFi: 'Hakasulkeet [] tyypin perässä tarkoittavat taulukkoa (Array), jossa on kyseisiä arvoja.',
    explanationEn: 'Brackets [] after a type mean an Array containing those values.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },

  // --- Static Type-Checking ---
  {
    id: 'ts-static-typing-1',
    code: `const message = "Hello World!";
message(); // TypeError: message is not a function`,
    questionFi: '❓ Miksi TypeScript on hyödyllinen tässä tilanteessa?',
    questionEn: '❓ Why is TypeScript useful in this situation?',
    correctAnswer: 'Löytää virheen ennen suoritusta',
    wrongAnswers: ['Korjaa virheen automaattisesti', 'Estää koodin ajamisen', 'Muuttaa stringin funktioksi'],
    explanationFi: 'TypeScript on staattinen tyypintarkistaja - se löytää virheet ENNEN koodin suoritusta, toisin kuin JavaScript.',
    explanationEn: 'TypeScript is a static type checker - it finds errors BEFORE code runs, unlike JavaScript.',
    hintFi: 'Milloin JavaScript huomaa virheen vs. TypeScript?',
    hintEn: 'When does JavaScript notice the error vs. TypeScript?',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
    questionType: 'why',
  },
  {
    id: 'ts-static-typing-2',
    code: `function fn(x) {
  return x.flip();
}`,
    questionFi: '🐛 Mikä ongelma tässä JavaScript-koodissa?',
    questionEn: '🐛 What is the problem with this JavaScript code?',
    correctAnswer: 'Ei tiedetä onko x:llä flip-metodia',
    wrongAnswers: ['flip puuttuu', 'Syntaksivirhe', 'Funktio ei palauta mitään'],
    explanationFi: 'Puhtaassa JavaScriptissä ei voi tietää mitä fn tekee ennen kuin sitä kutsutaan. TypeScript ratkaisee tämän tyypeillä.',
    explanationEn: 'In pure JavaScript, you cannot know what fn does until you call it. TypeScript solves this with types.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
    questionType: 'debug',
  },
  {
    id: 'ts-type-system-1',
    code: `// JavaScript: Dynaamiset tyypit (ajonaikainen)
// TypeScript: Staattiset tyypit (käännösaikainen)`,
    questionFi: 'Mikä ero on staattisella ja dynaamisella tyypityksellä?',
    questionEn: 'What is the difference between static and dynamic typing?',
    correctAnswer: 'Staattinen tarkistaa käännösaikana',
    wrongAnswers: ['Staattinen on hitaampi', 'Dynaaminen on turvallisempi', 'Ei eroa käytännössä'],
    explanationFi: 'Staattinen tyypitys (TS) tarkistaa tyypit ennen suoritusta. Dynaaminen (JS) tarkistaa vasta ajon aikana.',
    explanationEn: 'Static typing (TS) checks types before runtime. Dynamic (JS) checks only during execution.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },

  // --- Non-exception Failures ---
  {
    id: 'ts-non-exception-1',
    code: `const user = { name: "Alice", age: 30 };
console.log(user.location);`,
    questionFi: '📤 Mitä JavaScript palauttaa? Mitä TypeScript tekee?',
    questionEn: '📤 What does JavaScript return? What does TypeScript do?',
    correctAnswer: 'JS: undefined, TS: virhe käännöksessä',
    wrongAnswers: ['Molemmat: virhe', 'Molemmat: undefined', 'JS: virhe, TS: undefined'],
    explanationFi: 'JavaScript palauttaa undefined hiljaa. TypeScript huomaa puuttuvan ominaisuuden käännösaikana.',
    explanationEn: 'JavaScript silently returns undefined. TypeScript catches the missing property at compile time.',
    hintFi: 'Huomaako JavaScript puuttuvan ominaisuuden?',
    hintEn: 'Does JavaScript notice the missing property?',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'output',
  },
  {
    id: 'ts-non-exception-2',
    code: `const value = Math.random() < 0.5 ? "hello" : 42;
console.log(value.toUpperCase());`,
    questionFi: '🐛 Miksi tämä voi kaatua?',
    questionEn: '🐛 Why might this crash?',
    correctAnswer: 'value voi olla numero (ei toUpperCase)',
    wrongAnswers: ['Math.random on buginen', 'console.log kaatuu', 'Ternary ei toimi'],
    explanationFi: 'TypeScript varoittaa: toUpperCase ei ole olemassa number-tyypillä. JavaScript kaatuu vain jos value on numero.',
    explanationEn: 'TypeScript warns: toUpperCase does not exist on number type. JavaScript crashes only if value is a number.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'debug',
  },

  // --- Type Annotations vs Inference ---
  {
    id: 'ts-inference-1',
    code: `let msg = "hello there!";
// TypeScript päättelee: let msg: string`,
    questionFi: 'Mikä on tyyppi-inferenssi (type inference)?',
    questionEn: 'What is type inference?',
    correctAnswer: 'TypeScript päättelee tyypin automaattisesti',
    wrongAnswers: ['Tyypin muuntaminen', 'Tyypin tarkistus', 'Tyypin poistaminen'],
    explanationFi: 'Type inference tarkoittaa että TypeScript päättelee tyypin ilman eksplisiittistä merkintää.',
    explanationEn: 'Type inference means TypeScript figures out the type without explicit annotation.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-annotation-1',
    code: `function greet(person: string, date: Date) {
  console.log(\`Hello \${person}, today is \${date.toDateString()}!\`);
}`,
    questionFi: 'Mitä ": string" ja ": Date" ovat?',
    questionEn: 'What are ": string" and ": Date"?',
    correctAnswer: 'Type annotations (tyyppimerkinnät)',
    wrongAnswers: ['Oletusarvot', 'Kommentit', 'Validoinnit'],
    explanationFi: 'Type annotations kertovat eksplisiittisesti parametrien tyypit. Ne poistetaan käännöksessä.',
    explanationEn: 'Type annotations explicitly declare parameter types. They are erased during compilation.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-when-annotate-1',
    code: `// Inferenssi riittää:
let x = 5;

// Annotation tarpeen:
function greet(name: string) { }`,
    questionFi: '⏰ Milloin tyyppimerkintä kannattaa kirjoittaa?',
    questionEn: '⏰ When should you write a type annotation?',
    correctAnswer: 'Kun TS ei voi päätellä tyyppiä',
    wrongAnswers: ['Aina', 'Ei koskaan', 'Vain funktioissa'],
    explanationFi: 'Kirjoita annotation kun TypeScript ei osaa päätellä oikeaa tyyppiä (esim. funktioparametrit).',
    explanationEn: 'Write annotations when TypeScript cannot infer the correct type (e.g., function parameters).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'when',
  },

  // --- Erased Types ---
  {
    id: 'ts-erased-types-1',
    code: `// TypeScript:
function greet(person: string, date: Date) { }

// Käännettynä JavaScript:
function greet(person, date) { }`,
    questionFi: 'Mitä tyyppimerkinnöille tapahtuu käännöksessä?',
    questionEn: 'What happens to type annotations during compilation?',
    correctAnswer: 'Ne poistetaan kokonaan',
    wrongAnswers: ['Ne muutetaan kommenteiksi', 'Ne säilyvät metadatana', 'Ne suoritetaan ajon aikana'],
    explanationFi: 'Tyypit "poistetaan" (erased) käännöksessä. JavaScript ei sisällä tyyppitietoja.',
    explanationEn: 'Types are "erased" during compilation. JavaScript does not contain type information.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-erased-types-2',
    code: `function greet(name: string): void {
  console.log(name);
}`,
    questionFi: '❓ Miksi tyypit eivät muuta ohjelman käyttäytymistä?',
    questionEn: '❓ Why do types not change program behavior?',
    correctAnswer: 'Ne poistetaan ennen suoritusta',
    wrongAnswers: ['Ne ovat vain dokumentaatiota', 'JavaScript ei tue tyyppejä', 'Ne ovat asetuksista riippuvaisia'],
    explanationFi: 'Type annotations eivät koskaan muuta ohjelman ajonaikaista käyttäytymistä - ne poistetaan käännöksessä.',
    explanationEn: 'Type annotations never change runtime behavior - they are erased during compilation.',
    hintFi: 'Milloin tyyppimerkinnät ovat olemassa?',
    hintEn: 'When do type annotations exist?',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'why',
  },

  // --- tsc Compiler ---
  {
    id: 'ts-tsc-1',
    code: `$ tsc hello.ts
# Luo: hello.js`,
    questionFi: 'Mikä on tsc?',
    questionEn: 'What is tsc?',
    correctAnswer: 'TypeScript-kääntäjä',
    wrongAnswers: ['TypeScript-komentorivi', 'Testaustyökalu', 'Linter'],
    explanationFi: 'tsc (TypeScript Compiler) kääntää .ts-tiedostot .js-tiedostoiksi.',
    explanationEn: 'tsc (TypeScript Compiler) compiles .ts files to .js files.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-emit-errors-1',
    code: `// hello.ts sisältää tyyppivirheen
$ tsc hello.ts
# Virhe: Type 'string' is not assignable to type 'number'
# SILTI: hello.js luodaan!`,
    questionFi: 'Luoko tsc JavaScript-tiedoston vaikka on virheitä?',
    questionEn: 'Does tsc create a JavaScript file even if there are errors?',
    correctAnswer: 'Kyllä, oletuksena',
    wrongAnswers: ['Ei koskaan', 'Vain varoituksista', 'Riippuu virheestä'],
    explanationFi: 'Oletuksena tsc tuottaa JS-tiedoston vaikka olisi tyyppivirheitä. Käytä --noEmitOnError estääksesi.',
    explanationEn: 'By default tsc produces JS files even with type errors. Use --noEmitOnError to prevent.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // --- Downleveling ---
  {
    id: 'ts-downlevel-1',
    code: `// TypeScript (ES2015+):
\`Hello \${person}!\`

// Käännettynä ES5:ksi:
"Hello ".concat(person, "!")`,
    questionFi: 'Mikä on downleveling?',
    questionEn: 'What is downleveling?',
    correctAnswer: 'Muuntaa uudemman JS:n vanhemmaksi',
    wrongAnswers: ['Poistaa tyypit', 'Pienentää tiedostokoon', 'Optimoi suorituskykyä'],
    explanationFi: 'Downleveling muuntaa uudemman ECMAScript-version vanhemmaksi (esim. ES2015 → ES5).',
    explanationEn: 'Downleveling transforms newer ECMAScript version to older (e.g., ES2015 → ES5).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-target-1',
    code: `// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2015"
  }
}`,
    questionFi: 'Mitä "target" määrittää tsconfig.json:ssa?',
    questionEn: 'What does "target" specify in tsconfig.json?',
    correctAnswer: 'JavaScript-version johon käännetään',
    wrongAnswers: ['Kohdekansion', 'Käännösnopeuden', 'Tyyppitarkistusten tason'],
    explanationFi: 'target määrittää mihin ECMAScript-versioon TypeScript käännetään (ES5, ES2015, ES2020, jne.).',
    explanationEn: 'target specifies which ECMAScript version TypeScript compiles to (ES5, ES2015, ES2020, etc.).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // --- Strictness Settings ---
  {
    id: 'ts-strict-1',
    code: `// tsconfig.json
{
  "compilerOptions": {
    "strict": true
  }
}`,
    questionFi: 'Mitä "strict: true" tekee?',
    questionEn: 'What does "strict: true" do?',
    correctAnswer: 'Ottaa käyttöön kaikki tiukat tarkistukset',
    wrongAnswers: ['Estää koodin suorittamisen', 'Poistaa kaikki virheet', 'Hidastaa kääntämistä'],
    explanationFi: 'strict: true kytkee kaikki strictness-asetukset päälle kerralla (noImplicitAny, strictNullChecks, jne.).',
    explanationEn: 'strict: true enables all strictness settings at once (noImplicitAny, strictNullChecks, etc.).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-noimplicitany-1',
    code: `// noImplicitAny: true
function fn(s) { // Virhe!
  console.log(s.length);
}`,
    questionFi: 'Miksi noImplicitAny antaa virheen?',
    questionEn: 'Why does noImplicitAny give an error?',
    correctAnswer: 'Parametrilta puuttuu tyyppi',
    wrongAnswers: ['s on undefined', 'length ei toimi', 'console.log puuttuu'],
    explanationFi: 'noImplicitAny estää tyypin implicit päättelyn any:ksi. Pakottaa eksplisiittisen tyypin.',
    explanationEn: 'noImplicitAny prevents implicit any type inference. Forces explicit type annotation.',
    hintFi: 'Mikä tyyppi s:llä on ilman merkintää?',
    hintEn: 'What type does s have without annotation?',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'ts-noimplicitany-2',
    code: `// Korjattu versio:
function fn(s: string) {
  console.log(s.length);
}`,
    questionFi: '🧩 Miten korjaat noImplicitAny-virheen?',
    questionEn: '🧩 How do you fix a noImplicitAny error?',
    correctAnswer: 'Lisää eksplisiittinen tyyppi',
    wrongAnswers: ['Poista parametri', 'Käytä any-tyyppiä', 'Aseta noImplicitAny: false'],
    explanationFi: 'Paras tapa on lisätä oikea tyyppi. any-tyyppi ohittaa tarkistuksen mutta ei ole suositeltavaa.',
    explanationEn: 'Best way is to add the correct type. any bypasses checking but is not recommended.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
    questionType: 'complete',
  },
  {
    id: 'ts-strictnullchecks-1',
    code: `// strictNullChecks: true
function doSomething(x: string | null) {
  console.log(x.toUpperCase()); // Virhe!
}`,
    questionFi: '🐛 Miksi strictNullChecks antaa virheen?',
    questionEn: '🐛 Why does strictNullChecks give an error?',
    correctAnswer: 'x voi olla null',
    wrongAnswers: ['toUpperCase puuttuu', 'string ei tue metodia', 'console.log on väärin'],
    explanationFi: 'strictNullChecks pakottaa käsittelemään null/undefined eksplisiittisesti ennen metodin kutsua.',
    explanationEn: 'strictNullChecks forces explicit handling of null/undefined before calling methods.',
    hintFi: 'Mitä tapahtuu jos x on null ja kutsut toUpperCase?',
    hintEn: 'What happens if x is null and you call toUpperCase?',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'ts-strictnullchecks-2',
    code: `function doSomething(x: string | null) {
  if (x !== null) {
    console.log(x.toUpperCase()); // OK!
  }
}`,
    questionFi: '🧩 Miten korjaat strictNullChecks-virheen?',
    questionEn: '🧩 How do you fix a strictNullChecks error?',
    correctAnswer: 'Tarkista null ennen käyttöä',
    wrongAnswers: ['Käytä any-tyyppiä', 'Poista | null', 'Käytä try-catch'],
    explanationFi: 'Tarkista arvon olemassaolo ennen käyttöä. TypeScript kaventaa tyypin if-lohkon sisällä.',
    explanationEn: 'Check the value exists before use. TypeScript narrows the type inside the if block.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'complete',
  },
  {
    id: 'ts-strictnullchecks-why-1',
    code: `// "Miljardin dollarin virhe" - Tony Hoare
let value = null;
value.toString(); // 💥 Runtime crash`,
    questionFi: '❓ Miksi strictNullChecks on tärkeä?',
    questionEn: '❓ Why is strictNullChecks important?',
    correctAnswer: 'Estää null-virheet käännösaikana',
    wrongAnswers: ['Parantaa suorituskykyä', 'Pienentää bundle-kokoa', 'Nopeuttaa kehitystä'],
    explanationFi: 'Null-virheiden käsittelemättä jättäminen on "miljardin dollarin virhe". strictNullChecks pakottaa käsittelyn.',
    explanationEn: 'Forgetting to handle null is the "billion dollar mistake". strictNullChecks forces handling.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
    questionType: 'why',
  },

  // --- TypeScript Benefits Summary ---
  {
    id: 'ts-benefits-1',
    code: `// JavaScript:
function add(a, b) { return a + b; }
add("1", 2); // "12" 😱

// TypeScript:
function add(a: number, b: number) { return a + b; }
add("1", 2); // Virhe! ✅`,
    questionFi: '❓ Mikä on TypeScriptin pääetu?',
    questionEn: '❓ What is the main benefit of TypeScript?',
    correctAnswer: 'Löytää bugit ennen suoritusta',
    wrongAnswers: ['Nopeampi suoritus', 'Pienempi koodikoko', 'Parempi syntaksi'],
    explanationFi: 'TypeScript löytää virheet kehitysaikana ennen kuin koodi suoritetaan tuotannossa.',
    explanationEn: 'TypeScript finds errors during development before code runs in production.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
    questionType: 'why',
  },

  // ========================================
  // TYPESCRIPT BASICS - TypeScript perusteet
  // ========================================
  {
    id: 'ts-interface-1',
    code: `interface User {
  name: string;
  age: number;
}`,
    questionFi: 'Mikä tämä on TypeScriptissä?',
    questionEn: 'What is this in TypeScript?',
    correctAnswer: 'Interface (rajapinta)',
    wrongAnswers: ['Luokka', 'Objekti', 'Funktio'],
    explanationFi: 'Interface määrittelee objektin rakenteen ja tyypit.',
    explanationEn: 'Interface defines the structure and types of an object.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-type-1',
    code: `type ButtonProps = {
  label: string;
  onClick: () => void;
};`,
    questionFi: 'Mitä () => void tarkoittaa?',
    questionEn: 'What does () => void mean?',
    correctAnswer: 'Funktio joka ei palauta mitään',
    wrongAnswers: ['Tyhjä objekti', 'Undefined arvo', 'Virheellinen tyyppi'],
    explanationFi: 'void tarkoittaa että funktio ei palauta arvoa.',
    explanationEn: 'void means the function returns nothing.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-generic-1',
    code: `function identity<T>(arg: T): T {
  return arg;
}`,
    questionFi: 'Mikä <T> on?',
    questionEn: 'What is <T>?',
    correctAnswer: 'Geneerinen tyyppi',
    wrongAnswers: ['HTML-tagi', 'Komponentti', 'Vertailuoperaattori'],
    explanationFi: 'Geneeriset tyypit mahdollistavat dynaamisen tyypityksen.',
    explanationEn: 'Generic types enable dynamic typing.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-primitive-1',
    code: `let name: string = "Alice";
let age: number = 30;
let isActive: boolean = true;`,
    questionFi: 'Mitkä ovat TypeScriptin kolme yleisintä primitiivityyppiä?',
    questionEn: 'What are the three most common primitive types in TypeScript?',
    correctAnswer: 'string, number, boolean',
    wrongAnswers: ['int, str, bool', 'String, Number, Boolean', 'text, integer, flag'],
    explanationFi: 'TypeScriptin primitiivityypit ovat pienellä kirjoitettuna: string, number, boolean.',
    explanationEn: 'TypeScript primitive types are lowercase: string, number, boolean.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-array-1',
    code: `let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["a", "b"];`,
    questionFi: 'Miten taulukkotyyppi merkitään TypeScriptissä?',
    questionEn: 'How is an array type annotated in TypeScript?',
    correctAnswer: 'type[] tai Array<type>',
    wrongAnswers: ['array(type)', '[type]', 'List<type>'],
    explanationFi: 'Taulukon tyypin voi merkitä number[] tai Array<number> muodossa.',
    explanationEn: 'Array type can be written as number[] or Array<number>.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-any-1',
    code: `let value: any = 42;
value = "hello";
value = true;`,
    questionFi: 'Mitä any-tyyppi tarkoittaa?',
    questionEn: 'What does the any type mean?',
    correctAnswer: 'Ohittaa tyyppitarkistuksen',
    wrongAnswers: ['Mikä tahansa primitiivi', 'Undefined', 'Tyhjä arvo'],
    explanationFi: 'any poistaa TypeScriptin tyyppitarkistuksen kyseiseltä muuttujalta.',
    explanationEn: 'any disables TypeScript type checking for that variable.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-unknown-1',
    code: `let value: unknown = getData();

// Täytyy tarkistaa tyyppi ennen käyttöä
if (typeof value === "string") {
  console.log(value.toUpperCase());
}`,
    questionFi: 'Miten unknown eroaa any:stä?',
    questionEn: 'How does unknown differ from any?',
    correctAnswer: 'Vaatii tyypin tarkistuksen',
    wrongAnswers: ['Ei eroa', 'On nopeampi', 'Ei voi käyttää'],
    explanationFi: 'unknown on turvallisempi - arvo täytyy tarkistaa ennen käyttöä.',
    explanationEn: 'unknown is safer - you must check the type before using the value.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-union-1',
    code: `type ID = string | number;

let userId: ID = "abc123";
userId = 42; // OK`,
    questionFi: 'Mikä on union type?',
    questionEn: 'What is a union type?',
    correctAnswer: 'Arvo voi olla useampaa tyyppiä',
    wrongAnswers: ['Yhdistää objektit', 'Luo uuden tyypin', 'Taulukon tyyppi'],
    explanationFi: 'Union type (|) sallii arvon olevan yhtä useasta määritellystä tyypistä.',
    explanationEn: 'Union type (|) allows a value to be one of several defined types.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-literal-1',
    code: `type Direction = "north" | "south" | "east" | "west";

let dir: Direction = "north"; // OK
// dir = "up"; // Error!`,
    questionFi: 'Mitä literal types tarkoittaa?',
    questionEn: 'What are literal types?',
    correctAnswer: 'Tarkat sallitut arvot',
    wrongAnswers: ['Merkkijonoja', 'Vakioita', 'Kommentteja'],
    explanationFi: 'Literal types rajoittavat arvon tiettyihin sallittuihin arvoihin.',
    explanationEn: 'Literal types restrict values to specific allowed values.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-null-1',
    code: `function greet(name: string | null) {
  if (name === null) {
    return "Hello, stranger!";
  }
  return \`Hello, \${name}!\`;
}`,
    questionFi: 'Miten null-arvo käsitellään TypeScriptissä?',
    questionEn: 'How is null handled in TypeScript?',
    correctAnswer: 'Eksplisiittisesti union-tyypillä',
    wrongAnswers: ['Automaattisesti', 'Ei voi käyttää', 'Vain any-tyypillä'],
    explanationFi: 'strictNullChecks pakottaa käsittelemään null eksplisiittisesti union-tyyppinä.',
    explanationEn: 'strictNullChecks forces handling null explicitly as a union type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-optional-1',
    code: `interface Config {
  name: string;
  port?: number;
}

const config: Config = { name: "app" };`,
    questionFi: 'Mitä ? tarkoittaa ominaisuuden jälkeen?',
    questionEn: 'What does ? mean after a property?',
    correctAnswer: 'Valinnainen ominaisuus',
    wrongAnswers: ['Nullable tyyppi', 'Kysymysmerkki-arvo', 'Oletusarvo'],
    explanationFi: 'Kysymysmerkki tekee ominaisuudesta valinnaisen (voi olla undefined).',
    explanationEn: 'Question mark makes the property optional (can be undefined).',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-type-assertion-1',
    code: `const canvas = document.getElementById("myCanvas") as HTMLCanvasElement;

// Tai vanha syntaksi:
const canvas2 = <HTMLCanvasElement>document.getElementById("myCanvas");`,
    questionFi: 'Mikä on type assertion?',
    questionEn: 'What is type assertion?',
    correctAnswer: 'Kertoo kääntäjälle tyypin',
    wrongAnswers: ['Muuntaa tyypin', 'Validoi arvon', 'Luo uuden objektin'],
    explanationFi: 'Type assertion kertoo TypeScriptille "tiedän tyypin paremmin".',
    explanationEn: 'Type assertion tells TypeScript "I know the type better".',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // ========================================
  // TYPESCRIPT NARROWING - Tyypin kaventaminen
  // ========================================
  {
    id: 'ts-typeof-guard-1',
    code: `function padLeft(value: string | number) {
  if (typeof value === "number") {
    return " ".repeat(value);
  }
  return value; // TypeScript tietää: string
}`,
    questionFi: 'Mitä typeof-tarkistus tekee tyyppijärjestelmässä?',
    questionEn: 'What does typeof check do in the type system?',
    correctAnswer: 'Kaventaa tyypin (narrowing)',
    wrongAnswers: ['Muuntaa tyypin', 'Palauttaa merkkijonon', 'Luo uuden tyypin'],
    explanationFi: 'typeof-tarkistus kaventaa union-tyypin tiettyyn tyyppiin if-lohkossa.',
    explanationEn: 'typeof check narrows union type to a specific type in the if block.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-truthiness-1',
    code: `function printAll(strs: string | string[] | null) {
  if (strs && typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  }
}`,
    questionFi: 'Miksi tarvitaan strs && typeof strs?',
    questionEn: 'Why is strs && typeof strs needed?',
    correctAnswer: 'Sulkee pois null',
    wrongAnswers: ['Tarkistaa taulukon', 'Nopeuttaa suoritusta', 'Ei ole tarpeellinen'],
    explanationFi: 'strs && tarkistaa truthiness-arvon ja sulkee pois null/undefined.',
    explanationEn: 'strs && checks truthiness and excludes null/undefined.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-instanceof-1',
    code: `function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toISOString());
  } else {
    console.log(x.toUpperCase());
  }
}`,
    questionFi: 'Mitä instanceof tarkistaa?',
    questionEn: 'What does instanceof check?',
    correctAnswer: 'Onko arvo luokan instanssi',
    wrongAnswers: ['Onko tyyppi sama', 'Onko objekti tyhjä', 'Onko arvo truthy'],
    explanationFi: 'instanceof tarkistaa onko arvo tietyn konstruktorin/luokan instanssi.',
    explanationEn: 'instanceof checks if a value is an instance of a constructor/class.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-in-operator-1',
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim();
  } else {
    animal.fly();
  }
}`,
    questionFi: 'Mitä "in" operaattori tekee tyyppitarkistuksessa?',
    questionEn: 'What does "in" operator do in type checking?',
    correctAnswer: 'Tarkistaa ominaisuuden olemassaolon',
    wrongAnswers: ['Iteroi objektin', 'Vertaa arvoja', 'Luo uuden ominaisuuden'],
    explanationFi: '"in" tarkistaa onko ominaisuus objektissa ja kaventaa tyypin.',
    explanationEn: '"in" checks if property exists in object and narrows the type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-discriminated-union-1',
    code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

function area(shape: Shape) {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2;
    case "square": return shape.side ** 2;
  }
}`,
    questionFi: 'Mikä pattern tämä on?',
    questionEn: 'What pattern is this?',
    correctAnswer: 'Discriminated union',
    wrongAnswers: ['Factory pattern', 'Strategy pattern', 'Visitor pattern'],
    explanationFi: 'Discriminated union käyttää yhteistä "kind" kenttää tyypin tunnistamiseen.',
    explanationEn: 'Discriminated union uses a common "kind" field to identify the type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-never-1',
    code: `function exhaustiveCheck(x: never): never {
  throw new Error("Unexpected value: " + x);
}

type Shape = Circle | Square;
function area(shape: Shape) {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2;
    case "square": return shape.side ** 2;
    default: return exhaustiveCheck(shape);
  }
}`,
    questionFi: 'Mikä on never-tyypin tarkoitus tässä?',
    questionEn: 'What is the purpose of never type here?',
    correctAnswer: 'Varmistaa kaikkien tapausten käsittely',
    wrongAnswers: ['Estää virheet', 'Nopeuttaa koodia', 'Luo oletusarvon'],
    explanationFi: 'never exhaustive check varmistaa, että kaikki union-tyypin tapaukset on käsitelty.',
    explanationEn: 'never exhaustive check ensures all union type cases are handled.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-type-predicate-1',
    code: `function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

if (isFish(pet)) {
  pet.swim(); // TypeScript tietää: Fish
}`,
    questionFi: 'Mikä on type predicate?',
    questionEn: 'What is a type predicate?',
    correctAnswer: 'Käyttäjän määrittelemä tyypinvartiointifunktio',
    wrongAnswers: ['Automaattinen tarkistus', 'Tyypin muunnos', 'Validointifunktio'],
    explanationFi: '"pet is Fish" on type predicate, joka kertoo TypeScriptille miten tyyppiä kavennetaan.',
    explanationEn: '"pet is Fish" is a type predicate that tells TypeScript how to narrow the type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },

  // ========================================
  // TYPESCRIPT FUNCTIONS - Funktiot
  // ========================================
  {
    id: 'ts-function-type-1',
    code: `type GreetFunction = (name: string) => string;

const greet: GreetFunction = (name) => {
  return \`Hello, \${name}!\`;
};`,
    questionFi: 'Mikä on function type expression?',
    questionEn: 'What is a function type expression?',
    correctAnswer: 'Tyyppimääritys funktiolle',
    wrongAnswers: ['Funktiolauseke', 'Arrow function', 'Callback'],
    explanationFi: 'Function type expression määrittää funktion parametrien ja palautusarvon tyypit.',
    explanationEn: 'Function type expression defines the types of parameters and return value.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-call-signature-1',
    code: `interface Logger {
  (message: string): void;
  level: string;
}`,
    questionFi: 'Mikä on call signature?',
    questionEn: 'What is a call signature?',
    correctAnswer: 'Kutsukelpoinen objekti ominaisuuksilla',
    wrongAnswers: ['Funktiotyyppi', 'Metodimääritys', 'Interface'],
    explanationFi: 'Call signature mahdollistaa objektin, joka on sekä kutsuttava että sisältää ominaisuuksia.',
    explanationEn: 'Call signature allows an object that is both callable and has properties.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-overloads-1',
    code: `function makeDate(timestamp: number): Date;
function makeDate(m: number, d: number, y: number): Date;
function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrTimestamp, d);
  }
  return new Date(mOrTimestamp);
}`,
    questionFi: 'Mitä function overloads tarkoittaa?',
    questionEn: 'What does function overloads mean?',
    correctAnswer: 'Sama funktio, eri parametrit',
    wrongAnswers: ['Monta funktiota', 'Rekursiivinen kutsu', 'Oletusparametrit'],
    explanationFi: 'Overloads mahdollistaa saman funktion kutsumisen eri parametreilla.',
    explanationEn: 'Overloads allow calling the same function with different parameters.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-rest-params-1',
    code: `function sum(...numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}

sum(1, 2, 3, 4); // 10`,
    questionFi: 'Mitä ...numbers: number[] tarkoittaa?',
    questionEn: 'What does ...numbers: number[] mean?',
    correctAnswer: 'Rest parametri (loput argumentit)',
    wrongAnswers: ['Spread operaattori', 'Taulukko', 'Valinnainen parametri'],
    explanationFi: 'Rest parametri kerää kaikki loput argumentit taulukkoon.',
    explanationEn: 'Rest parameter collects all remaining arguments into an array.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-this-param-1',
    code: `interface User {
  name: string;
  greet(this: User): string;
}

const user: User = {
  name: "Alice",
  greet() { return \`Hi, I'm \${this.name}\`; }
};`,
    questionFi: 'Mikä on this-parametrin tarkoitus?',
    questionEn: 'What is the purpose of the this parameter?',
    correctAnswer: 'Määrittää this:n tyypin',
    wrongAnswers: ['Luo uuden this:n', 'Estää this:n käytön', 'Korvaa this:n'],
    explanationFi: 'this-parametri määrittää minkä tyyppinen this on metodin sisällä.',
    explanationEn: 'this parameter specifies the type of this inside the method.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },

  // ========================================
  // TYPESCRIPT OBJECT TYPES - Objektityypit
  // ========================================
  {
    id: 'ts-readonly-1',
    code: `interface Point {
  readonly x: number;
  readonly y: number;
}

const p: Point = { x: 10, y: 20 };
// p.x = 5; // Error! Cannot assign`,
    questionFi: 'Mitä readonly tekee?',
    questionEn: 'What does readonly do?',
    correctAnswer: 'Estää arvon muuttamisen',
    wrongAnswers: ['Tekee vakion', 'Piilottaa arvon', 'Lukitsee objektin'],
    explanationFi: 'readonly estää ominaisuuden arvon muuttamisen luomisen jälkeen.',
    explanationEn: 'readonly prevents changing the property value after creation.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-index-signature-1',
    code: `interface StringMap {
  [key: string]: string;
}

const dict: StringMap = {
  hello: "moi",
  world: "maailma"
};`,
    questionFi: 'Mikä on index signature?',
    questionEn: 'What is an index signature?',
    correctAnswer: 'Dynaamiset avaimet objektissa',
    wrongAnswers: ['Taulukon indeksi', 'Hakufunktio', 'Objektin metodi'],
    explanationFi: 'Index signature sallii objektin dynaamiset avaimet tietyllä tyypillä.',
    explanationEn: 'Index signature allows dynamic keys in an object with a specific type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-extends-interface-1',
    code: `interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

const dog: Dog = { name: "Rex", breed: "Labrador" };`,
    questionFi: 'Mitä extends tekee interfacelle?',
    questionEn: 'What does extends do for an interface?',
    correctAnswer: 'Perii ominaisuudet toiselta',
    wrongAnswers: ['Luo kopion', 'Ylikirjoittaa', 'Yhdistää'],
    explanationFi: 'extends perii kaikki ominaisuudet toisesta interfacesta.',
    explanationEn: 'extends inherits all properties from another interface.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-intersection-1',
    code: `type Employee = { name: string; department: string };
type Manager = { name: string; reports: Employee[] };

type ManagerEmployee = Employee & Manager;`,
    questionFi: 'Mitä & (intersection) tekee?',
    questionEn: 'What does & (intersection) do?',
    correctAnswer: 'Yhdistää tyypit yhdeksi',
    wrongAnswers: ['Valitsee yhteisen osan', 'Vertaa tyyppejä', 'Luo union-tyypin'],
    explanationFi: 'Intersection type (&) yhdistää kaikki tyypit yhdeksi, jossa on kaikki ominaisuudet.',
    explanationEn: 'Intersection type (&) combines all types into one with all properties.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-interface-vs-type-1',
    code: `// Interface voi laajentua:
interface Window {
  title: string;
}
interface Window {
  ts: object; // Lisää Window-interfaceen
}

// Type ei voi:
type Window2 = { title: string };
// type Window2 = { ts: object }; // Error!`,
    questionFi: 'Mikä ero on interface ja type välillä?',
    questionEn: 'What is the difference between interface and type?',
    correctAnswer: 'Interface voi laajentua',
    wrongAnswers: ['Ei eroa', 'Type on nopeampi', 'Interface vain objekteille'],
    explanationFi: 'Interface tukee declaration mergingiä (saman nimen laajentamista).',
    explanationEn: 'Interface supports declaration merging (extending the same name).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // ========================================
  // TYPESCRIPT GENERICS - Geneeriset tyypit
  // ========================================
  {
    id: 'ts-generic-function-1',
    code: `function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = firstElement([1, 2, 3]); // number
const s = firstElement(["a", "b"]); // string`,
    questionFi: 'Miten TypeScript päättelee T:n?',
    questionEn: 'How does TypeScript infer T?',
    correctAnswer: 'Argumentin perusteella',
    wrongAnswers: ['Manuaalisesti', 'Palautusarvosta', 'Ei päättele'],
    explanationFi: 'TypeScript päättelee geneerisen tyypin automaattisesti argumentista.',
    explanationEn: 'TypeScript automatically infers the generic type from the argument.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-generic-constraint-1',
    code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest("hello", "world"); // OK
longest([1, 2], [1, 2, 3]); // OK
// longest(10, 20); // Error!`,
    questionFi: 'Mitä "extends { length: number }" tekee?',
    questionEn: 'What does "extends { length: number }" do?',
    correctAnswer: 'Rajoittaa T:n tyyppiä',
    wrongAnswers: ['Perii ominaisuuden', 'Lisää length:n', 'Tarkistaa arvon'],
    explanationFi: 'Geneerinen rajoite varmistaa, että T:llä on length-ominaisuus.',
    explanationEn: 'Generic constraint ensures T has a length property.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-generic-interface-1',
    code: `interface Box<T> {
  contents: T;
}

const stringBox: Box<string> = { contents: "hello" };
const numberBox: Box<number> = { contents: 42 };`,
    questionFi: 'Mikä on geneerinen interface?',
    questionEn: 'What is a generic interface?',
    correctAnswer: 'Parametrisoitu tyyppi',
    wrongAnswers: ['Dynaaminen objekti', 'Any-tyyppi', 'Template'],
    explanationFi: 'Geneerinen interface ottaa tyyppiparametrin, joka määrittää sisällön tyypin.',
    explanationEn: 'Generic interface takes a type parameter that determines the content type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-keyof-1',
    code: `type Person = { name: string; age: number };
type PersonKey = keyof Person; // "name" | "age"

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}`,
    questionFi: 'Mitä keyof tekee?',
    questionEn: 'What does keyof do?',
    correctAnswer: 'Palauttaa avainten union-tyypin',
    wrongAnswers: ['Palauttaa avaimet taulukkona', 'Laskee avaimet', 'Tarkistaa avaimen'],
    explanationFi: 'keyof palauttaa objektityypin kaikkien avainten union-tyypin.',
    explanationEn: 'keyof returns a union type of all keys in an object type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-typeof-type-1',
    code: `const person = { name: "Alice", age: 30 };
type Person = typeof person;
// { name: string; age: number; }`,
    questionFi: 'Mitä typeof tekee tyyppikontekstissa?',
    questionEn: 'What does typeof do in type context?',
    correctAnswer: 'Poimii arvon tyypin',
    wrongAnswers: ['Palauttaa "object"', 'Tarkistaa tyypin', 'Luo uuden arvon'],
    explanationFi: 'typeof tyyppikontekstissa poimii olemassaolevan arvon tyypin.',
    explanationEn: 'typeof in type context extracts the type of an existing value.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-indexed-access-1',
    code: `type Person = { name: string; age: number; address: { city: string } };

type Name = Person["name"]; // string
type City = Person["address"]["city"]; // string`,
    questionFi: 'Mikä on indexed access type?',
    questionEn: 'What is an indexed access type?',
    correctAnswer: 'Poimii ominaisuuden tyypin',
    wrongAnswers: ['Hakee arvon', 'Indeksoi taulukon', 'Luo uuden tyypin'],
    explanationFi: 'Indexed access poimii tietyn ominaisuuden tyypin toisesta tyypistä.',
    explanationEn: 'Indexed access extracts a specific property type from another type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-conditional-type-1',
    code: `type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;  // "yes"
type B = IsString<number>;  // "no"`,
    questionFi: 'Mikä on conditional type?',
    questionEn: 'What is a conditional type?',
    correctAnswer: 'Tyyppi ehdolla',
    wrongAnswers: ['If-lauseke', 'Ternary-arvo', 'Boolean tyyppi'],
    explanationFi: 'Conditional type valitsee tyypin ehdon perusteella.',
    explanationEn: 'Conditional type selects a type based on a condition.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-mapped-type-1',
    code: `type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Person = { name: string; age: number };
type ReadonlyPerson = Readonly<Person>;`,
    questionFi: 'Mikä on mapped type?',
    questionEn: 'What is a mapped type?',
    correctAnswer: 'Muuntaa tyypin ominaisuudet',
    wrongAnswers: ['Map-funktio', 'Objektin kopio', 'Taulukkotyyppi'],
    explanationFi: 'Mapped type iteroi tyypin avaimet ja muuntaa ne uudeksi tyypiksi.',
    explanationEn: 'Mapped type iterates over type keys and transforms them into a new type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-template-literal-type-1',
    code: `type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<"click">; // "onClick"
type FocusEvent = EventName<"focus">; // "onFocus"`,
    questionFi: 'Mikä on template literal type?',
    questionEn: 'What is a template literal type?',
    correctAnswer: 'Merkkijonopohjainen tyyppi',
    wrongAnswers: ['Template string', 'Vakiomerkkijono', 'Regex-tyyppi'],
    explanationFi: 'Template literal type luo uusia literal-tyyppejä yhdistämällä merkkijonoja.',
    explanationEn: 'Template literal type creates new literal types by combining strings.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },

  // ========================================
  // TYPESCRIPT UTILITY TYPES - Apuvälinetyypit
  // ========================================
  {
    id: 'ts-partial-1',
    code: `interface Todo {
  title: string;
  description: string;
}

function updateTodo(todo: Todo, update: Partial<Todo>) {
  return { ...todo, ...update };
}`,
    questionFi: 'Mitä Partial<T> tekee?',
    questionEn: 'What does Partial<T> do?',
    correctAnswer: 'Tekee kaikista valinnaiset',
    wrongAnswers: ['Poistaa ominaisuuksia', 'Kopioi osan', 'Jakaa tyyppin'],
    explanationFi: 'Partial tekee kaikista T:n ominaisuuksista valinnaisia (?).',
    explanationEn: 'Partial makes all properties of T optional (?).',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-required-1',
    code: `interface Props {
  a?: number;
  b?: string;
}

const obj: Required<Props> = { a: 5, b: "hello" };
// Molemmat vaaditaan!`,
    questionFi: 'Mitä Required<T> tekee?',
    questionEn: 'What does Required<T> do?',
    correctAnswer: 'Tekee kaikista pakollisia',
    wrongAnswers: ['Vaatii arvon', 'Validoi tyypin', 'Poistaa undefined'],
    explanationFi: 'Required tekee kaikista valinnaisistakin ominaisuuksista pakollisia.',
    explanationEn: 'Required makes all optional properties required.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-pick-1',
    code: `interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type TodoPreview = Pick<Todo, "title" | "completed">;`,
    questionFi: 'Mitä Pick<T, K> tekee?',
    questionEn: 'What does Pick<T, K> do?',
    correctAnswer: 'Valitsee tietyt ominaisuudet',
    wrongAnswers: ['Poimii arvon', 'Kopioi objektin', 'Suodattaa taulukon'],
    explanationFi: 'Pick luo uuden tyypin valituilla ominaisuuksilla.',
    explanationEn: 'Pick creates a new type with only the selected properties.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-omit-1',
    code: `interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type TodoPreview = Omit<Todo, "description">;
// { title: string; completed: boolean; }`,
    questionFi: 'Mitä Omit<T, K> tekee?',
    questionEn: 'What does Omit<T, K> do?',
    correctAnswer: 'Poistaa tietyt ominaisuudet',
    wrongAnswers: ['Ohittaa arvon', 'Piilottaa ominaisuuden', 'Asettaa undefined'],
    explanationFi: 'Omit luo uuden tyypin ilman määriteltyjä ominaisuuksia.',
    explanationEn: 'Omit creates a new type without the specified properties.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-record-1',
    code: `type PageInfo = { title: string };
type Page = "home" | "about" | "contact";

const pages: Record<Page, PageInfo> = {
  home: { title: "Home" },
  about: { title: "About" },
  contact: { title: "Contact" }
};`,
    questionFi: 'Mitä Record<K, V> tekee?',
    questionEn: 'What does Record<K, V> do?',
    correctAnswer: 'Luo avain-arvo -tyypin',
    wrongAnswers: ['Tallentaa dataa', 'Luo taulukon', 'Iteroi objektin'],
    explanationFi: 'Record luo objektityypin, jossa avaimet ovat K ja arvot V.',
    explanationEn: 'Record creates an object type with keys K and values V.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-exclude-1',
    code: `type T0 = Exclude<"a" | "b" | "c", "a">; // "b" | "c"
type T1 = Exclude<string | number | boolean, boolean>; // string | number`,
    questionFi: 'Mitä Exclude<T, U> tekee?',
    questionEn: 'What does Exclude<T, U> do?',
    correctAnswer: 'Poistaa tyyppejä unionista',
    wrongAnswers: ['Suodattaa arvoja', 'Estää arvon', 'Piilottaa tyypin'],
    explanationFi: 'Exclude poistaa U:n tyypit T:n union-tyypistä.',
    explanationEn: 'Exclude removes types in U from the union type T.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-extract-1',
    code: `type T0 = Extract<"a" | "b" | "c", "a" | "f">; // "a"
type T1 = Extract<string | number | (() => void), Function>; // () => void`,
    questionFi: 'Mitä Extract<T, U> tekee?',
    questionEn: 'What does Extract<T, U> do?',
    correctAnswer: 'Poimii yhtenevät tyypit',
    wrongAnswers: ['Purkaa objektin', 'Hakee arvon', 'Luo uuden tyypin'],
    explanationFi: 'Extract poimii T:stä vain tyypit, jotka ovat myös U:ssa.',
    explanationEn: 'Extract picks from T only types that are also in U.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-returntype-1',
    code: `function createUser() {
  return { name: "Alice", age: 30 };
}

type User = ReturnType<typeof createUser>;
// { name: string; age: number; }`,
    questionFi: 'Mitä ReturnType<T> tekee?',
    questionEn: 'What does ReturnType<T> do?',
    correctAnswer: 'Poimii funktion palautustyypin',
    wrongAnswers: ['Kutsuu funktiota', 'Luo palautusarvon', 'Määrittää palautustyyppin'],
    explanationFi: 'ReturnType poimii funktion palautusarvon tyypin.',
    explanationEn: 'ReturnType extracts the return type of a function.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-parameters-1',
    code: `function greet(name: string, age: number) {
  return \`Hello \${name}, you are \${age}\`;
}

type GreetParams = Parameters<typeof greet>;
// [name: string, age: number]`,
    questionFi: 'Mitä Parameters<T> tekee?',
    questionEn: 'What does Parameters<T> do?',
    correctAnswer: 'Poimii parametrityypit tuplena',
    wrongAnswers: ['Kutsuu parametreilla', 'Luo parametrit', 'Validoi parametrit'],
    explanationFi: 'Parameters poimii funktion parametrien tyypit tuple-tyyppinä.',
    explanationEn: 'Parameters extracts the parameter types as a tuple type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-awaited-1',
    code: `type A = Awaited<Promise<string>>; // string
type B = Awaited<Promise<Promise<number>>>; // number`,
    questionFi: 'Mitä Awaited<T> tekee?',
    questionEn: 'What does Awaited<T> do?',
    correctAnswer: 'Purkaa Promise-tyypin',
    wrongAnswers: ['Odottaa Promisea', 'Luo async-funktion', 'Tarkistaa Promisen'],
    explanationFi: 'Awaited purkaa Promise-tyypin ja palauttaa sisällön tyypin.',
    explanationEn: 'Awaited unwraps Promise type and returns the content type.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // ========================================
  // TYPESCRIPT CLASSES - Luokat
  // ========================================
  {
    id: 'ts-class-basic-1',
    code: `class Point {
  x: number;
  y: number;
  
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}`,
    questionFi: 'Mikä on TypeScript-luokka?',
    questionEn: 'What is a TypeScript class?',
    correctAnswer: 'Tyypitetty JavaScript-luokka',
    wrongAnswers: ['Interface', 'Type alias', 'Funktio'],
    explanationFi: 'TypeScript-luokka on JavaScript-luokka tyyppimäärityksillä.',
    explanationEn: 'TypeScript class is a JavaScript class with type annotations.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-class-readonly-1',
    code: `class Greeter {
  readonly name: string = "world";
  
  constructor(otherName?: string) {
    if (otherName !== undefined) {
      this.name = otherName; // OK konstruktorissa
    }
  }
  // this.name = "not allowed"; // Error muualla!
}`,
    questionFi: 'Missä readonly-ominaisuutta voi muuttaa?',
    questionEn: 'Where can a readonly property be modified?',
    correctAnswer: 'Vain konstruktorissa',
    wrongAnswers: ['Missä tahansa', 'Ei missään', 'Metodissa'],
    explanationFi: 'readonly-ominaisuutta voi asettaa vain konstruktorissa.',
    explanationEn: 'readonly property can only be set in the constructor.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-class-visibility-1',
    code: `class Animal {
  public name: string;
  protected species: string;
  private id: number;
}`,
    questionFi: 'Mitkä ovat TypeScriptin näkyvyysmodifikaattorit?',
    questionEn: 'What are TypeScript visibility modifiers?',
    correctAnswer: 'public, protected, private',
    wrongAnswers: ['open, closed, hidden', 'export, import, local', 'global, local, block'],
    explanationFi: 'public (julkinen), protected (perityt), private (vain luokassa).',
    explanationEn: 'public (accessible), protected (inherited), private (class only).',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-class-implements-1',
    code: `interface Printable {
  print(): void;
}

class Document implements Printable {
  print() {
    console.log("Printing...");
  }
}`,
    questionFi: 'Mitä implements tekee?',
    questionEn: 'What does implements do?',
    correctAnswer: 'Toteuttaa interfacen',
    wrongAnswers: ['Perii luokan', 'Luo instanssin', 'Kopioi metodit'],
    explanationFi: 'implements varmistaa, että luokka toteuttaa interfacen metodit.',
    explanationEn: 'implements ensures the class implements the interface methods.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-class-abstract-1',
    code: `abstract class Shape {
  abstract getArea(): number;
  
  printArea() {
    console.log(\`Area: \${this.getArea()}\`);
  }
}

class Circle extends Shape {
  constructor(private radius: number) { super(); }
  getArea() { return Math.PI * this.radius ** 2; }
}`,
    questionFi: 'Mikä on abstract class?',
    questionEn: 'What is an abstract class?',
    correctAnswer: 'Pohjaluokka josta ei voi luoda instanssia',
    wrongAnswers: ['Tyhjä luokka', 'Interface', 'Final class'],
    explanationFi: 'Abstract class on pohjaluokka, jota ei voi instansioida suoraan.',
    explanationEn: 'Abstract class is a base class that cannot be directly instantiated.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-class-static-1',
    code: `class Counter {
  static count = 0;
  
  static increment() {
    Counter.count++;
  }
}

Counter.increment();
console.log(Counter.count); // 1`,
    questionFi: 'Mitä static tarkoittaa luokassa?',
    questionEn: 'What does static mean in a class?',
    correctAnswer: 'Luokan yhteinen, ei instanssikohtainen',
    wrongAnswers: ['Muuttumaton arvo', 'Yksityinen metodi', 'Vakioarvo'],
    explanationFi: 'static-jäsenet kuuluvat luokalle, ei yksittäisille instansseille.',
    explanationEn: 'static members belong to the class, not individual instances.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-class-getter-1',
    code: `class Circle {
  private _radius: number;
  
  get radius() { return this._radius; }
  set radius(value: number) {
    if (value < 0) throw new Error("Invalid");
    this._radius = value;
  }
}`,
    questionFi: 'Mihin get/set käytetään?',
    questionEn: 'What are get/set used for?',
    correctAnswer: 'Kontrolloituun ominaisuuden käyttöön',
    wrongAnswers: ['Datan hakuun', 'Muuttujien luontiin', 'Metodien kutsuun'],
    explanationFi: 'Getterit ja setterit mahdollistavat kontrolloidun pääsyn ominaisuuksiin.',
    explanationEn: 'Getters and setters allow controlled access to properties.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // ========================================
  // TYPESCRIPT ENUMS - Enumeraatiot
  // ========================================
  {
    id: 'ts-enum-numeric-1',
    code: `enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let dir: Direction = Direction.Up;`,
    questionFi: 'Mikä on numeric enum?',
    questionEn: 'What is a numeric enum?',
    correctAnswer: 'Numeroarvoinen vakiolista',
    wrongAnswers: ['Numero-taulukko', 'Indeksityyppi', 'Laskuri'],
    explanationFi: 'Numeric enum määrittää vakiot numeroarvoilla alkaen 0:sta.',
    explanationEn: 'Numeric enum defines constants with numeric values starting from 0.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-enum-string-1',
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

const color: Color = Color.Red; // "RED"`,
    questionFi: 'Miksi käyttää string enumia?',
    questionEn: 'Why use a string enum?',
    correctAnswer: 'Parempi luettavuus debuggauksessa',
    wrongAnswers: ['Nopeampi suoritus', 'Pienempi koko', 'Parempi tyypitys'],
    explanationFi: 'String enumit ovat helpommin luettavia lokeissa ja debuggauksessa.',
    explanationEn: 'String enums are more readable in logs and debugging.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-enum-const-1',
    code: `const enum Direction {
  Up,
  Down
}

// Kääntyy suoraan arvoiksi:
let dir = Direction.Up; // kääntyy: let dir = 0;`,
    questionFi: 'Mitä const enum tekee?',
    questionEn: 'What does const enum do?',
    correctAnswer: 'Inline-arvot, ei runtime-objektia',
    wrongAnswers: ['Tekee muuttumattoman', 'Luo vakion', 'Estää muutokset'],
    explanationFi: 'const enum inlinee arvot käännösaikana ilman runtime-objektia.',
    explanationEn: 'const enum inlines values at compile time without runtime object.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },

  // ========================================
  // TYPESCRIPT MODULES - Moduulit
  // ========================================
  {
    id: 'ts-import-1',
    code: `import { useState, useEffect } from 'react';
import * as React from 'react';
import React from 'react';`,
    questionFi: 'Mitkä ovat eri import-tavat?',
    questionEn: 'What are the different import styles?',
    correctAnswer: 'Named, namespace, default',
    wrongAnswers: ['Single, multi, all', 'Partial, full, alias', 'Direct, indirect, global'],
    explanationFi: 'Named import, namespace import ja default import ovat kolme tapaa.',
    explanationEn: 'Named import, namespace import and default import are three ways.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-export-1',
    code: `// Named exports
export const PI = 3.14;
export function add(a: number, b: number) { return a + b; }

// Default export
export default class Calculator { }`,
    questionFi: 'Mitä eroa on export ja export default välillä?',
    questionEn: 'What is the difference between export and export default?',
    correctAnswer: 'Named vs. oletusvienti',
    wrongAnswers: ['Ei eroa', 'Default on nopeampi', 'Export on vanhempi'],
    explanationFi: 'Named export vaatii samannimisen importin, default ei.',
    explanationEn: 'Named export requires same-name import, default does not.',
    weight: 1,
    category: 'typescript',
    difficulty: 'easy',
  },
  {
    id: 'ts-type-only-import-1',
    code: `import type { User } from './types';
import { type User, createUser } from './users';`,
    questionFi: 'Mitä "import type" tekee?',
    questionEn: 'What does "import type" do?',
    correctAnswer: 'Tuo vain tyypin, ei runtime-koodia',
    wrongAnswers: ['Tuo tyypitetyn objektin', 'Luo uuden tyypin', 'Validoi importin'],
    explanationFi: 'import type tuo vain tyypin ilman runtime-vaikutusta.',
    explanationEn: 'import type imports only the type without runtime impact.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },

  // ========================================
  // TYPESCRIPT DECLARATION FILES - Määrittelytiedostot
  // ========================================
  {
    id: 'ts-dts-1',
    code: `// types.d.ts
declare module 'my-library' {
  export function doSomething(): void;
  export const version: string;
}`,
    questionFi: 'Mikä on .d.ts -tiedosto?',
    questionEn: 'What is a .d.ts file?',
    correctAnswer: 'Tyyppimäärittelytiedosto',
    wrongAnswers: ['Debug-tiedosto', 'Data-tiedosto', 'Dokumentaatiotiedosto'],
    explanationFi: '.d.ts sisältää vain tyyppimäärittelyjä, ei suoritettavaa koodia.',
    explanationEn: '.d.ts contains only type definitions, no executable code.',
    weight: 1,
    category: 'typescript',
    difficulty: 'medium',
  },
  {
    id: 'ts-ambient-1',
    code: `// global.d.ts
declare const API_URL: string;
declare function globalLog(message: string): void;`,
    questionFi: 'Mitä declare tekee?',
    questionEn: 'What does declare do?',
    correctAnswer: 'Ilmoittaa ulkoisen muuttujan/funktion',
    wrongAnswers: ['Luo uuden muuttujan', 'Määrittää vakion', 'Alustaa arvon'],
    explanationFi: 'declare ilmoittaa muualla määritellyn asian tyypin.',
    explanationEn: 'declare announces the type of something defined elsewhere.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },
  {
    id: 'ts-triple-slash-1',
    code: `/// <reference types="node" />
/// <reference path="./types.d.ts" />`,
    questionFi: 'Mikä on triple-slash directive?',
    questionEn: 'What is a triple-slash directive?',
    correctAnswer: 'Viittaus toiseen tyyppitiedostoon',
    wrongAnswers: ['Kommentti', 'Import-lauseke', 'Konfiguraatio'],
    explanationFi: 'Triple-slash viittaa toisiin tyyppimäärittelyihin käännösaikana.',
    explanationEn: 'Triple-slash references other type definitions at compile time.',
    weight: 1,
    category: 'typescript',
    difficulty: 'hard',
  },

  // ========================================
  // REACT ADVANCED - React edistyneet
  // ========================================
  {
    id: 'react-memo-1',
    code: `const MemoizedComponent = React.memo(MyComponent);`,
    questionFi: 'Mitä React.memo tekee?',
    questionEn: 'What does React.memo do?',
    correctAnswer: 'Estää turhat renderöinnit',
    wrongAnswers: ['Tallentaa tilaa', 'Luo muistiin kommentin', 'Nopeuttaa API-kutsuja'],
    explanationFi: 'memo muistaa komponentin ja välttää uudelleenrenderöinnin jos propsit eivät muutu.',
    explanationEn: 'memo memoizes the component and avoids re-render if props are unchanged.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'react-useCallback-1',
    code: `const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);`,
    questionFi: 'Mitä useCallback tekee?',
    questionEn: 'What does useCallback do?',
    correctAnswer: 'Muistaa funktion viitteen',
    wrongAnswers: ['Kutsuu funktiota', 'Luo uuden funktion', 'Palauttaa arvon'],
    explanationFi: 'useCallback palauttaa muistetun funktion viitteen, joka päivittyy vain riippuvuuksien muuttuessa.',
    explanationEn: 'useCallback returns a memoized function reference that updates only when dependencies change.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'react-useMemo-1',
    code: `const sortedList = useMemo(() => {
  return items.sort((a, b) => a - b);
}, [items]);`,
    questionFi: 'Mitä useMemo tekee?',
    questionEn: 'What does useMemo do?',
    correctAnswer: 'Muistaa lasketun arvon',
    wrongAnswers: ['Lajittelee taulukon', 'Luo uuden listan', 'Tallentaa tilaan'],
    explanationFi: 'useMemo muistaa lasketun arvon ja laskee uudelleen vain riippuvuuksien muuttuessa.',
    explanationEn: 'useMemo memoizes a computed value and recalculates only when dependencies change.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'react-useRef-1',
    code: `const inputRef = useRef(null);

<input ref={inputRef} />

// Later:
inputRef.current.focus();`,
    questionFi: 'Mitä useRef tekee tässä?',
    questionEn: 'What does useRef do here?',
    correctAnswer: 'Viittaa DOM-elementtiin',
    wrongAnswers: ['Luo tilan', 'Hakee datan', 'Renderöi uudelleen'],
    explanationFi: 'useRef luo viitteen DOM-elementtiin, jota voi käyttää suoraan.',
    explanationEn: 'useRef creates a reference to a DOM element that can be accessed directly.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'react-context-1',
    code: `const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Page />
    </ThemeContext.Provider>
  );
}`,
    questionFi: 'Mitä Context API tekee?',
    questionEn: 'What does Context API do?',
    correctAnswer: 'Jakaa tietoa ilman propseja',
    wrongAnswers: ['Luo globaalin tilan', 'Korvaa Reduxin', 'Tallentaa localStorageen'],
    explanationFi: 'Context mahdollistaa tiedon jakamisen komponenttipuussa ilman prop-drillingia.',
    explanationEn: 'Context allows sharing data through the component tree without prop drilling.',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
  },
  {
    id: 'react-reducer-1',
    code: `const [state, dispatch] = useReducer(reducer, initialState);

dispatch({ type: 'increment' });`,
    questionFi: 'Milloin useReducer on parempi kuin useState?',
    questionEn: 'When is useReducer better than useState?',
    correctAnswer: 'Monimutkaisella tilalogiikalla',
    wrongAnswers: ['Aina', 'Ei koskaan', 'Vain API-kutsuissa'],
    explanationFi: 'useReducer sopii kun tilalogiikka on monimutkaista tai tila riippuu edellisestä.',
    explanationEn: 'useReducer is better when state logic is complex or depends on previous state.',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
  },

  // ========================================
  // CSS FUNDAMENTALS - CSS perusteet
  // ========================================

  // ========================================
  // CSS BASICS - ABSOLUTE BEGINNER
  // ========================================
  {
    id: 'css-beginner-1',
    code: `h1 {
  color: red;
}`,
    questionFi: 'Mitä tämä CSS-sääntö tekee?',
    questionEn: 'What does this CSS rule do?',
    correctAnswer: 'Muuttaa otsikot punaisiksi',
    wrongAnswers: ['Piilottaa otsikot', 'Muuttaa taustan punaiseksi', 'Poistaa otsikot'],
    explanationFi: 'h1 valitsee kaikki pääotsikot ja color: red muuttaa tekstin värin punaiseksi.',
    explanationEn: 'h1 selects all main headings and color: red changes the text color to red.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-beginner-2',
    code: `p {
  font-size: 20px;
}`,
    questionFi: 'Mitä "font-size" muuttaa?',
    questionEn: 'What does "font-size" change?',
    correctAnswer: 'Tekstin koon',
    wrongAnswers: ['Tekstin värin', 'Tekstin fontin', 'Tekstin lihavoinnin'],
    explanationFi: 'font-size määrittää tekstin koon pikseleinä (px) tai muina yksikköinä.',
    explanationEn: 'font-size defines the text size in pixels (px) or other units.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-beginner-3',
    code: `/* Tämä on kommentti */
body {
  background-color: black;
}`,
    questionFi: 'Vaikuttaako kommentti sivun ulkonäköön?',
    questionEn: 'Does the comment affect the page appearance?',
    correctAnswer: 'Ei',
    wrongAnswers: ['Kyllä, se näkyy sivulla', 'Kyllä, se muuttaa väriä', 'Riippuu selaimesta'],
    explanationFi: 'Kommentit (/* ... */) ovat vain kehittäjää varten, selain jättää ne huomiotta.',
    explanationEn: 'Comments (/* ... */) are only for the developer, the browser ignores them.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-beginner-4',
    code: `div {
  margin: 10px;
}`,
    questionFi: 'Mitä "margin" tarkoittaa?',
    questionEn: 'What does "margin" mean?',
    correctAnswer: 'Ulkomarginaali (tyhjä tila ympärillä)',
    wrongAnswers: ['Sisämarginaali', 'Reunaviiva', 'Taustaväri'],
    explanationFi: 'Margin on elementin ulkopuolella oleva tyhjä tila, joka erottaa sen muista elementeistä.',
    explanationEn: 'Margin is the empty space outside the element that separates it from other elements.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-beginner-5',
    code: `.kortti {
  border: 1px solid black;
}`,
    questionFi: 'Mitä piste (.) tarkoittaa sanan "kortti" edessä?',
    questionEn: 'What does the dot (.) mean before "kortti"?',
    correctAnswer: 'Se on luokka (class)',
    wrongAnswers: ['Se on ID', 'Se on elementti', 'Se on virhe'],
    explanationFi: 'Piste tarkoittaa CSS-luokkaa. Tätä tyyliä käytetään kaikissa elementeissä, joissa on class="kortti".',
    explanationEn: 'The dot means a CSS class. This style is used in all elements with class="kortti".',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- Selectors ---
  {
    id: 'css-selector-class-1',
    code: `.button {
  background: blue;
}

#submit {
  background: green;
}`,
    questionFi: 'Mikä ero on .button ja #submit selektoreilla?',
    questionEn: 'What is the difference between .button and #submit selectors?',
    correctAnswer: '. = class, # = id',
    wrongAnswers: ['. = id, # = class', 'Ei eroa', '. = tag, # = class'],
    explanationFi: 'Piste (.) valitsee luokan, risuaita (#) valitsee id:n. Id on uniikki, luokka voi toistua.',
    explanationEn: 'Dot (.) selects class, hash (#) selects id. Id is unique, class can repeat.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-selector-pseudo-1',
    code: `button:hover {
  background: red;
}

button:active {
  background: darkred;
}`,
    questionFi: 'Mitä :hover ja :active ovat?',
    questionEn: 'What are :hover and :active?',
    correctAnswer: 'Pseudo-luokat (tilat)',
    wrongAnswers: ['Pseudo-elementit', 'JavaScript-hookit', 'Animaatiot'],
    explanationFi: 'Pseudo-luokat kuvaavat elementin tilaa: :hover kun hiiri päällä, :active kun painetaan.',
    explanationEn: 'Pseudo-classes describe element state: :hover when mouse over, :active when pressed.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-selector-pseudo-element-1',
    code: `p::before {
  content: "→ ";
}

p::after {
  content: " ←";
}`,
    questionFi: 'Mitä ::before ja ::after tekevät?',
    questionEn: 'What do ::before and ::after do?',
    correctAnswer: 'Lisäävät sisältöä elementin alkuun/loppuun',
    wrongAnswers: ['Valitsevat edellisen/seuraavan', 'Muuttavat järjestystä', 'Animoivat sisääntulon'],
    explanationFi: 'Pseudo-elementit luovat virtuaaliset elementit ennen/jälkeen sisällön.',
    explanationEn: 'Pseudo-elements create virtual elements before/after the content.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-specificity-1',
    code: `/* Mikä voittaa? */
#header { color: red; }      /* A */
.header { color: blue; }     /* B */
header { color: green; }     /* C */`,
    questionFi: 'Mikä sääntö voittaa (spesifisyys)?',
    questionEn: 'Which rule wins (specificity)?',
    correctAnswer: '#header (id on vahvin)',
    wrongAnswers: ['.header (class)', 'header (tag)', 'Viimeinen määritelty'],
    explanationFi: 'Spesifisyys: id (100) > class (10) > tag (1). #header voittaa aina.',
    explanationEn: 'Specificity: id (100) > class (10) > tag (1). #header always wins.',
    hintFi: 'Mikä selektori on "vahvin"?',
    hintEn: 'Which selector is "strongest"?',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Box Model ---
  {
    id: 'css-box-model-1',
    code: `.box {
  width: 100px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
    questionFi: 'Mikä on elementin todellinen leveys?',
    questionEn: 'What is the actual width of the element?',
    correctAnswer: '150px (100 + 2×20 + 2×5)',
    wrongAnswers: ['100px', '135px', '170px'],
    explanationFi: 'Box model: leveys = content + padding + border. Margin ei lisää kokoa.',
    explanationEn: 'Box model: width = content + padding + border. Margin does not add to size.',
    hintFi: 'Padding ja border lasketaan molemmilta puolilta.',
    hintEn: 'Padding and border are counted on both sides.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-box-sizing-1',
    code: `.box {
  box-sizing: border-box;
  width: 100px;
  padding: 20px;
  border: 5px solid black;
}`,
    questionFi: 'Mikä on nyt elementin leveys?',
    questionEn: 'What is the element width now?',
    correctAnswer: '100px (padding ja border sisältyvät)',
    wrongAnswers: ['150px', '50px', '120px'],
    explanationFi: 'border-box laskee padding ja border sisään width-arvoon. Content-alue pienenee.',
    explanationEn: 'border-box includes padding and border in the width value. Content area shrinks.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Display ---
  {
    id: 'css-display-1',
    code: `span { display: block; }
div { display: inline; }`,
    questionFi: 'Mitä tapahtuu kun span on block ja div inline?',
    questionEn: 'What happens when span is block and div is inline?',
    correctAnswer: 'span vie koko rivin, div ei',
    wrongAnswers: ['Ei muutosta', 'Molemmat piiloutuvat', 'Elementit vaihtavat paikkaa'],
    explanationFi: 'display: block vie koko rivin, inline asettuu tekstin sekaan.',
    explanationEn: 'display: block takes full width, inline flows with text.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-display-none-1',
    code: `.hidden { display: none; }
.invisible { visibility: hidden; }`,
    questionFi: 'Mikä ero on display: none ja visibility: hidden?',
    questionEn: 'What is the difference between display: none and visibility: hidden?',
    correctAnswer: 'none poistaa tilasta, hidden säilyttää',
    wrongAnswers: ['Ei eroa', 'none on hitaampi', 'hidden poistaa tilasta'],
    explanationFi: 'display: none poistaa elementin layoutista. visibility: hidden säilyttää tilan mutta piilottaa.',
    explanationEn: 'display: none removes element from layout. visibility: hidden keeps space but hides.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Position ---
  {
    id: 'css-position-1',
    code: `.fixed {
  position: fixed;
  top: 0;
  left: 0;
}`,
    questionFi: 'Mitä position: fixed tekee?',
    questionEn: 'What does position: fixed do?',
    correctAnswer: 'Kiinnittää näkymään (ei scrollaa)',
    wrongAnswers: ['Kiinnittää vanhempaan', 'Estää liikkumisen', 'Lukitsee koon'],
    explanationFi: 'fixed kiinnittää elementin viewportiin - se pysyy paikallaan scrollatessa.',
    explanationEn: 'fixed attaches element to viewport - it stays in place when scrolling.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-position-2',
    code: `.parent { position: relative; }
.child {
  position: absolute;
  top: 10px;
  right: 10px;
}`,
    questionFi: 'Mihin .child sijoittuu?',
    questionEn: 'Where does .child position itself?',
    correctAnswer: 'Suhteessa .parent-elementtiin',
    wrongAnswers: ['Suhteessa dokumenttiin', 'Suhteessa selaimeen', 'Ei mihinkään'],
    explanationFi: 'absolute sijoittuu lähimpään positioned-vanhempaan (relative/absolute/fixed).',
    explanationEn: 'absolute positions relative to nearest positioned ancestor (relative/absolute/fixed).',
    hintFi: 'Miksi .parent on relative?',
    hintEn: 'Why is .parent relative?',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-position-sticky-1',
    code: `.header {
  position: sticky;
  top: 0;
}`,
    questionFi: 'Miten position: sticky toimii?',
    questionEn: 'How does position: sticky work?',
    correctAnswer: 'Normaali kunnes scrollataan, sitten fixed',
    wrongAnswers: ['Aina kiinni ylhäällä', 'Aina absoluuttinen', 'Sama kuin relative'],
    explanationFi: 'sticky on hybridi: käyttäytyy relative kunnes saavuttaa top-arvon, sitten fixed.',
    explanationEn: 'sticky is hybrid: behaves as relative until reaching top value, then fixed.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Flexbox ---
  {
    id: 'css-flexbox-1',
    code: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
}`,
    questionFi: 'Mitä tämä CSS tekee?',
    questionEn: 'What does this CSS do?',
    correctAnswer: 'Keskittää sisällön',
    wrongAnswers: ['Luo gridin', 'Piilottaa elementin', 'Lisää marginaalin'],
    explanationFi: 'Flexbox + justify-content + align-items keskittää sisällön pysty- ja vaakasuunnassa.',
    explanationEn: 'Flexbox + justify-content + align-items centers content horizontally and vertically.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-flexbox-direction-1',
    code: `.container {
  display: flex;
  flex-direction: column;
}`,
    questionFi: 'Mitä flex-direction: column tekee?',
    questionEn: 'What does flex-direction: column do?',
    correctAnswer: 'Asettaa lapset pystysuoraan',
    wrongAnswers: ['Luo sarakkeet', 'Keskittää', 'Kääntää järjestyksen'],
    explanationFi: 'flex-direction: column muuttaa pääakselin pystysuoraksi (oletuksena row = vaaka).',
    explanationEn: 'flex-direction: column changes main axis to vertical (default row = horizontal).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-flexbox-justify-1',
    code: `.container {
  display: flex;
  justify-content: space-between;
}`,
    questionFi: 'Mitä space-between tekee?',
    questionEn: 'What does space-between do?',
    correctAnswer: 'Jakaa tilan lasten väliin tasaisesti',
    wrongAnswers: ['Keskittää', 'Lisää välin alkuun ja loppuun', 'Poistaa välit'],
    explanationFi: 'space-between jakaa ylimääräisen tilan tasaisesti elementtien väliin (ei reunoille).',
    explanationEn: 'space-between distributes extra space evenly between elements (not at edges).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-flex-grow-1',
    code: `.item1 { flex-grow: 1; }
.item2 { flex-grow: 2; }`,
    questionFi: 'Miten ylimääräinen tila jakautuu?',
    questionEn: 'How is extra space distributed?',
    correctAnswer: 'item2 saa 2x enemmän kuin item1',
    wrongAnswers: ['Tasan puoliksi', 'item1 saa kaiken', 'Ei vaikutusta'],
    explanationFi: 'flex-grow määrää kuinka ylimääräinen tila jaetaan. 2:1 suhde = item2 kasvaa 2x nopeammin.',
    explanationEn: 'flex-grow determines how extra space is distributed. 2:1 ratio = item2 grows 2x faster.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-gap-1',
    code: `.container {
  display: flex;
  gap: 16px;
}`,
    questionFi: 'Mitä gap tekee?',
    questionEn: 'What does gap do?',
    correctAnswer: 'Lisää välin lasten väliin',
    wrongAnswers: ['Lisää marginaalin ympärille', 'Luo aukon taustaan', 'Kasvattaa elementtejä'],
    explanationFi: 'gap lisää välin flex/grid-lasten väliin. Helpompi kuin margin jokaiselle lapselle.',
    explanationEn: 'gap adds space between flex/grid children. Easier than margin on each child.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- CSS Grid ---
  {
    id: 'css-grid-1',
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}`,
    questionFi: 'Mitä repeat(3, 1fr) tarkoittaa?',
    questionEn: 'What does repeat(3, 1fr) mean?',
    correctAnswer: '3 yhtä leveää saraketta',
    wrongAnswers: ['3 pikseliä', '3 riviä', '3 kertaa sama tyyli'],
    explanationFi: 'repeat(3, 1fr) luo 3 saraketta, joista jokainen on 1 osa (fraction) tilasta.',
    explanationEn: 'repeat(3, 1fr) creates 3 columns, each taking 1 fraction of available space.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-grid-template-1',
    code: `.grid {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
}`,
    questionFi: 'Miten sarakkeet jakautuvat?',
    questionEn: 'How are columns distributed?',
    correctAnswer: '200px - joustava - 200px',
    wrongAnswers: ['Kaikki yhtä leveät', '200px jokaiselle', 'Vain 1fr toimii'],
    explanationFi: 'Reunat ovat kiinteät 200px, keskimmäinen (1fr) täyttää jäljelle jäävän tilan.',
    explanationEn: 'Edges are fixed 200px, middle (1fr) fills remaining space.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-grid-area-1',
    code: `.header { grid-area: header; }
.sidebar { grid-area: sidebar; }

.container {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main";
}`,
    questionFi: 'Mitä grid-template-areas tekee?',
    questionEn: 'What does grid-template-areas do?',
    correctAnswer: 'Nimetty layout (header 2 saraketta)',
    wrongAnswers: ['Animoi gridin', 'Luo välit', 'Määrittää rivien korkeudet'],
    explanationFi: 'grid-template-areas mahdollistaa visuaalisen layoutin nimetyillä alueilla.',
    explanationEn: 'grid-template-areas enables visual layout with named areas.',
    weight: 1,
    category: 'css',
    difficulty: 'hard',
  },

  // --- Units ---
  {
    id: 'css-units-1',
    code: `html { font-size: 16px; }
.text { font-size: 1.5rem; }`,
    questionFi: 'Kuinka suuri on .text font-size?',
    questionEn: 'How large is .text font-size?',
    correctAnswer: '24px (1.5 × 16px)',
    wrongAnswers: ['1.5px', '16px', '15px'],
    explanationFi: 'rem = root em, perustuu html-elementin font-size:iin. 1.5 × 16px = 24px.',
    explanationEn: 'rem = root em, based on html element font-size. 1.5 × 16px = 24px.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'css-units-2',
    code: `.hero {
  height: 100vh;
  width: 100vw;
}`,
    questionFi: 'Mitä vh ja vw tarkoittavat?',
    questionEn: 'What do vh and vw mean?',
    correctAnswer: 'Viewport height/width prosentteina',
    wrongAnswers: ['Variable height/width', 'Virtual pixels', 'Vector units'],
    explanationFi: '100vh = 100% näkymän korkeudesta, 100vw = 100% näkymän leveydestä.',
    explanationEn: '100vh = 100% of viewport height, 100vw = 100% of viewport width.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- Media Queries ---
  {
    id: 'css-media-1',
    code: `@media (max-width: 768px) {
  .sidebar { display: none; }
}`,
    questionFi: 'Milloin sidebar piilotetaan?',
    questionEn: 'When is sidebar hidden?',
    correctAnswer: 'Kun näyttö ≤ 768px',
    wrongAnswers: ['Kun näyttö > 768px', 'Aina mobiilissa', 'Koskaan'],
    explanationFi: 'max-width: 768px tarkoittaa "kun leveys on korkeintaan 768px".',
    explanationEn: 'max-width: 768px means "when width is at most 768px".',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-media-mobile-first-1',
    code: `/* Mobile first */
.container { width: 100%; }

@media (min-width: 768px) {
  .container { width: 750px; }
}`,
    questionFi: 'Mikä on "mobile first" -lähestymistapa?',
    questionEn: 'What is the "mobile first" approach?',
    correctAnswer: 'Mobiilityylit ensin, isommille ylikirjoitus',
    wrongAnswers: ['Desktop ensin', 'Vain mobiilille', 'Sama kuin responsive'],
    explanationFi: 'Mobile first: perus tyylit mobiilille, media queries lisäävät desktop-tyylit.',
    explanationEn: 'Mobile first: base styles for mobile, media queries add desktop styles.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Transitions & Animations ---
  {
    id: 'css-transition-1',
    code: `.button {
  background: blue;
  transition: background 0.3s ease;
}
.button:hover {
  background: red;
}`,
    questionFi: 'Mitä transition tekee?',
    questionEn: 'What does transition do?',
    correctAnswer: 'Animoi muutoksen sulavasti',
    wrongAnswers: ['Vaihtaa taustan heti', 'Estää muutoksen', 'Lisää viiveen'],
    explanationFi: 'transition animoi CSS-ominaisuuden muutoksen annetulla kestolla ja easingilla.',
    explanationEn: 'transition animates CSS property change with given duration and easing.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'css-transform-1',
    code: `.card:hover {
  transform: scale(1.05) rotate(2deg);
}`,
    questionFi: 'Mitä transform tekee tässä?',
    questionEn: 'What does transform do here?',
    correctAnswer: 'Suurentaa 5% ja kääntää 2°',
    wrongAnswers: ['Siirtää sivulle', 'Muuttaa väriä', 'Piilottaa'],
    explanationFi: 'scale(1.05) suurentaa 5%, rotate(2deg) kääntää 2 astetta.',
    explanationEn: 'scale(1.05) enlarges by 5%, rotate(2deg) rotates 2 degrees.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- z-index ---
  {
    id: 'css-zindex-1',
    code: `.overlay {
  position: fixed;
  z-index: 100;
}
.modal {
  position: fixed;
  z-index: 200;
}`,
    questionFi: 'Kumpi näkyy päällimmäisenä?',
    questionEn: 'Which appears on top?',
    correctAnswer: '.modal (suurempi z-index)',
    wrongAnswers: ['.overlay', 'Viimeinen määritelty', 'Ensimmäinen HTML:ssä'],
    explanationFi: 'Suurempi z-index näkyy päällimmäisenä. Toimii vain positioned-elementeillä.',
    explanationEn: 'Higher z-index appears on top. Only works on positioned elements.',
    hintFi: 'Kummalla on suurempi numero?',
    hintEn: 'Which has the higher number?',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // ========================================
  // TAILWIND CSS - Tailwind CSS
  // ========================================

  // --- Utility Classes Basics ---
  {
    id: 'tailwind-intro-1',
    code: `<button class="bg-blue-500 text-white px-4 py-2 rounded">
  Click me
</button>`,
    questionFi: 'Mikä on Tailwind CSS:n perusidea?',
    questionEn: 'What is the core idea of Tailwind CSS?',
    correctAnswer: 'Utility-luokat HTML:ssä',
    wrongAnswers: ['Komponenttikirjasto', 'CSS preprocessor', 'JavaScript framework'],
    explanationFi: 'Tailwind käyttää pieniä utility-luokkia suoraan HTML:ssä perinteisen CSS:n sijaan.',
    explanationEn: 'Tailwind uses small utility classes directly in HTML instead of traditional CSS.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-spacing-1',
    code: `<div class="p-4 m-2">
  Content
</div>`,
    questionFi: 'Mitä p-4 ja m-2 tarkoittavat?',
    questionEn: 'What do p-4 and m-2 mean?',
    correctAnswer: 'padding: 1rem, margin: 0.5rem',
    wrongAnswers: ['padding: 4px, margin: 2px', 'padding: 4rem, margin: 2rem', 'Ei mitään'],
    explanationFi: 'Tailwindissa numerot ovat 0.25rem kertoimia: 4 = 1rem (16px), 2 = 0.5rem (8px).',
    explanationEn: 'In Tailwind numbers are 0.25rem multipliers: 4 = 1rem (16px), 2 = 0.5rem (8px).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-spacing-2',
    code: `<div class="px-4 py-2 mt-8">`,
    questionFi: 'Mitä px, py ja mt tarkoittavat?',
    questionEn: 'What do px, py and mt mean?',
    correctAnswer: 'padding-x, padding-y, margin-top',
    wrongAnswers: ['pixel-x, pixel-y, margin-total', 'position-x, position-y, max-top', 'Ei mitään'],
    explanationFi: 'x = vaaka (left+right), y = pysty (top+bottom), t = top, b = bottom, l = left, r = right.',
    explanationEn: 'x = horizontal (left+right), y = vertical (top+bottom), t = top, b = bottom, l = left, r = right.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-colors-1',
    code: `<div class="bg-slate-900 text-white border-violet-500">`,
    questionFi: 'Miten Tailwindin värit toimivat?',
    questionEn: 'How do Tailwind colors work?',
    correctAnswer: 'väri-numero (50-950 tummuus)',
    wrongAnswers: ['Vain nimetyt värit', 'Hex-koodit', 'RGB-arvot'],
    explanationFi: 'Tailwindin värit: värinimi-numero (50=vaalea, 500=normaali, 900=tumma).',
    explanationEn: 'Tailwind colors: colorname-number (50=light, 500=normal, 900=dark).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- Responsive Design ---
  {
    id: 'tailwind-responsive-1',
    code: `<div class="w-full md:w-1/2 lg:w-1/3">`,
    questionFi: 'Mitä md: ja lg: prefiksit tekevät?',
    questionEn: 'What do md: and lg: prefixes do?',
    correctAnswer: 'Responsiiviset breakpointit',
    wrongAnswers: ['Eri teemoja', 'Animaatioita', 'Vain mobile'],
    explanationFi: 'md: = ≥768px, lg: = ≥1024px. Mobile first: ilman prefiksiä = kaikille.',
    explanationEn: 'md: = ≥768px, lg: = ≥1024px. Mobile first: no prefix = all sizes.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-responsive-2',
    code: `<div class="flex flex-col md:flex-row">`,
    questionFi: 'Miten tämä layout muuttuu?',
    questionEn: 'How does this layout change?',
    correctAnswer: 'Pysty → vaaka kun ≥768px',
    wrongAnswers: ['Aina vaaka', 'Aina pysty', 'Vaaka → pysty'],
    explanationFi: 'Mobiilissa flex-col (pysty), md:flex-row muuttaa vaakasuoraksi ≥768px näytöillä.',
    explanationEn: 'Mobile flex-col (vertical), md:flex-row changes to horizontal on ≥768px screens.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-breakpoints-1',
    code: `// Tailwind breakpoints
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px`,
    questionFi: 'Mikä on Tailwindin md-breakpoint?',
    questionEn: 'What is Tailwinds md breakpoint?',
    correctAnswer: '768px',
    wrongAnswers: ['640px', '1024px', '960px'],
    explanationFi: 'md = medium = 768px (tabletit). sm=640px, lg=1024px, xl=1280px.',
    explanationEn: 'md = medium = 768px (tablets). sm=640px, lg=1024px, xl=1280px.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- State Variants ---
  {
    id: 'tailwind-hover-1',
    code: `<button class="bg-blue-500 hover:bg-blue-700 focus:ring-2">`,
    questionFi: 'Mitä hover: ja focus: tekevät?',
    questionEn: 'What do hover: and focus: do?',
    correctAnswer: 'Tyylit eri tiloille',
    wrongAnswers: ['Animaatiot', 'Responsiivinen', 'JavaScript toiminnot'],
    explanationFi: 'hover: aktivoituu hiiren ollessa päällä, focus: kun elementti on aktiivinen.',
    explanationEn: 'hover: activates on mouse over, focus: when element is active/focused.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-group-1',
    code: `<div class="group">
  <p class="group-hover:text-blue-500">
    Text
  </p>
</div>`,
    questionFi: 'Mitä group-hover tekee?',
    questionEn: 'What does group-hover do?',
    correctAnswer: 'Reagoi vanhemman hoveriin',
    wrongAnswers: ['Hoveri monelle elementille', 'Ryhmä-animaatio', 'Disabled-tila'],
    explanationFi: 'group-hover aktivoituu kun group-luokan vanhempi hoverataan.',
    explanationEn: 'group-hover activates when the parent with group class is hovered.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Flexbox & Grid in Tailwind ---
  {
    id: 'tailwind-flex-1',
    code: `<div class="flex items-center justify-between gap-4">`,
    questionFi: 'Mitä tämä flex-layout tekee?',
    questionEn: 'What does this flex layout do?',
    correctAnswer: 'Vaaka, keskitetty pysty, välit reunoilla',
    wrongAnswers: ['Pystysuora layout', 'Grid 4 saraketta', 'Keskitetty kaikki'],
    explanationFi: 'flex=flexbox, items-center=pysty-keskitys, justify-between=reunoille, gap-4=välit.',
    explanationEn: 'flex=flexbox, items-center=vertical center, justify-between=edges, gap-4=spacing.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-grid-1',
    code: `<div class="grid grid-cols-3 gap-4 md:grid-cols-6">`,
    questionFi: 'Miten tämä grid muuttuu?',
    questionEn: 'How does this grid change?',
    correctAnswer: '3 saraketta → 6 saraketta md:ssä',
    wrongAnswers: ['Aina 3 saraketta', 'Aina 6 saraketta', '6 → 3 saraketta'],
    explanationFi: 'grid-cols-3 oletuksena, md:grid-cols-6 muuttuu 6 sarakkeeseen ≥768px.',
    explanationEn: 'grid-cols-3 by default, md:grid-cols-6 changes to 6 columns at ≥768px.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Sizing ---
  {
    id: 'tailwind-sizing-1',
    code: `<div class="w-full max-w-md mx-auto">`,
    questionFi: 'Mitä tämä tekee?',
    questionEn: 'What does this do?',
    correctAnswer: 'Täysi leveys, max 28rem, keskitetty',
    wrongAnswers: ['Kiinteä leveys', 'Vain mobiilissa', 'Responsiivinen grid'],
    explanationFi: 'w-full=100%, max-w-md=max-width 28rem, mx-auto=margin vaaka auto (keskitys).',
    explanationEn: 'w-full=100%, max-w-md=max-width 28rem, mx-auto=margin horizontal auto (center).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-sizing-2',
    code: `<div class="h-screen min-h-full">`,
    questionFi: 'Mitä h-screen tarkoittaa?',
    questionEn: 'What does h-screen mean?',
    correctAnswer: 'height: 100vh',
    wrongAnswers: ['height: 100%', 'height: auto', 'height: 100px'],
    explanationFi: 'h-screen = height: 100vh (koko näkymän korkeus).',
    explanationEn: 'h-screen = height: 100vh (full viewport height).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- Typography ---
  {
    id: 'tailwind-text-1',
    code: `<h1 class="text-3xl font-bold text-gray-900">`,
    questionFi: 'Mitä nämä teksti-luokat tekevät?',
    questionEn: 'What do these text classes do?',
    correctAnswer: 'Koko 1.875rem, lihavoitu, tumma',
    wrongAnswers: ['3 riviä tekstiä', 'Lihavointi 3x', 'Vain väri'],
    explanationFi: 'text-3xl=font-size, font-bold=font-weight, text-gray-900=väri.',
    explanationEn: 'text-3xl=font-size, font-bold=font-weight, text-gray-900=color.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-text-2',
    code: `<p class="leading-relaxed tracking-wide truncate">`,
    questionFi: 'Mitä leading, tracking ja truncate tekevät?',
    questionEn: 'What do leading, tracking and truncate do?',
    correctAnswer: 'Riviväli, kirjainväli, leikkaa ylimääräisen',
    wrongAnswers: ['Fonttikoko, -paino, -tyyli', 'Animaatiot', 'Marginaalit'],
    explanationFi: 'leading=line-height, tracking=letter-spacing, truncate=text-overflow: ellipsis.',
    explanationEn: 'leading=line-height, tracking=letter-spacing, truncate=text-overflow: ellipsis.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Dark Mode ---
  {
    id: 'tailwind-dark-1',
    code: `<div class="bg-white dark:bg-slate-900 text-black dark:text-white">`,
    questionFi: 'Miten dark: toimii?',
    questionEn: 'How does dark: work?',
    correctAnswer: 'Tyylit dark modessa',
    wrongAnswers: ['Tummennettu versio', 'Aina tumma', 'Vain yöllä'],
    explanationFi: 'dark: prefiksi aktivoituu kun dark mode on päällä (class tai prefers-color-scheme).',
    explanationEn: 'dark: prefix activates when dark mode is on (class or prefers-color-scheme).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Custom Configuration ---
  {
    id: 'tailwind-config-1',
    code: `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#FF6B6B',
      },
    },
  },
}`,
    questionFi: 'Mitä extend tekee configissa?',
    questionEn: 'What does extend do in config?',
    correctAnswer: 'Lisää uusia arvoja oletuksien päälle',
    wrongAnswers: ['Korvaa kaikki värit', 'Poistaa oletukset', 'Ei mitään'],
    explanationFi: 'extend lisää uusia arvoja säilyttäen Tailwindin oletusvärit.',
    explanationEn: 'extend adds new values while keeping Tailwinds default colors.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-apply-1',
    code: `.btn {
  @apply px-4 py-2 bg-blue-500 text-white rounded;
}`,
    questionFi: 'Mitä @apply tekee?',
    questionEn: 'What does @apply do?',
    correctAnswer: 'Käyttää Tailwind-luokkia CSS:ssä',
    wrongAnswers: ['Luo komponentin', 'Importtaa tyylejä', 'Ylikirjoittaa luokat'],
    explanationFi: '@apply mahdollistaa Tailwind utility-luokkien käytön tavallisessa CSS:ssä.',
    explanationEn: '@apply allows using Tailwind utility classes in regular CSS.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- Common Patterns ---
  {
    id: 'tailwind-center-1',
    code: `<div class="flex items-center justify-center min-h-screen">`,
    questionFi: 'Mikä on helpoin tapa keskittää Tailwindilla?',
    questionEn: 'What is the easiest way to center in Tailwind?',
    correctAnswer: 'flex + items-center + justify-center',
    wrongAnswers: ['margin: auto', 'text-center', 'absolute + transform'],
    explanationFi: 'Flexbox-keskitys on helpoin: flex items-center justify-center.',
    explanationEn: 'Flexbox centering is easiest: flex items-center justify-center.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-card-1',
    code: `<div class="rounded-lg shadow-lg p-6 bg-white">`,
    questionFi: 'Mitä tämä kortti-pattern sisältää?',
    questionEn: 'What does this card pattern contain?',
    correctAnswer: 'Pyöristetyt kulmat, varjo, padding, tausta',
    wrongAnswers: ['Vain varjo', 'Vain reunat', 'Grid-layout'],
    explanationFi: 'Tyypillinen kortti: rounded (kulmat), shadow (varjo), p (padding), bg (tausta).',
    explanationEn: 'Typical card: rounded (corners), shadow (shadow), p (padding), bg (background).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-sr-only-1',
    code: `<span class="sr-only">Menu</span>
<svg>...</svg>`,
    questionFi: 'Mitä sr-only tekee?',
    questionEn: 'What does sr-only do?',
    correctAnswer: 'Piilottaa visuaalisesti, näkyy ruudunlukijalle',
    wrongAnswers: ['Piilottaa kokonaan', 'Vain mobiilissa', 'Superresonsiivinen'],
    explanationFi: 'sr-only (screen reader only) piilottaa visuaalisesti mutta säilyttää saavutettavuuden.',
    explanationEn: 'sr-only (screen reader only) hides visually but keeps accessibility.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // ========================================
  // TAILWIND CSS - Kattava dokumentaatio
  // https://tailwindcss.com/docs
  // ========================================

  // --- LAYOUT UTILITIES ---
  {
    id: 'tailwind-display-1',
    code: `<div class="hidden md:block lg:flex">`,
    questionFi: 'Miten tämä elementti näkyy eri näytöillä?',
    questionEn: 'How does this element appear on different screens?',
    correctAnswer: 'Piilotettu → block → flex',
    wrongAnswers: ['Aina piilotettu', 'Aina flex', 'block → flex → hidden'],
    explanationFi: 'hidden piilottaa oletuksena, md:block näyttää ≥768px, lg:flex tekee flexin ≥1024px.',
    explanationEn: 'hidden hides by default, md:block shows at ≥768px, lg:flex makes flex at ≥1024px.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-position-1',
    code: `<div class="relative">
  <div class="absolute top-0 right-0">Badge</div>
</div>`,
    questionFi: 'Mihin Badge sijoittuu?',
    questionEn: 'Where does Badge position?',
    correctAnswer: 'Oikea yläkulma (relative-vanhempaan)',
    wrongAnswers: ['Keskelle', 'Vasen alakulma', 'Sivun oikeaan yläkulmaan'],
    explanationFi: 'absolute sijoittuu lähimpään relative/absolute-vanhempaan. top-0 right-0 = oikea ylä.',
    explanationEn: 'absolute positions to nearest relative/absolute parent. top-0 right-0 = top right.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-overflow-1',
    code: `<div class="overflow-hidden">
  <div class="overflow-y-auto max-h-64">`,
    questionFi: 'Mitä overflow-hidden ja overflow-y-auto tekevät?',
    questionEn: 'What do overflow-hidden and overflow-y-auto do?',
    correctAnswer: 'hidden piilottaa, y-auto scrollaa pystysuunnassa',
    wrongAnswers: ['Molemmat piilottavat', 'Molemmat scrollaavat', 'hidden scrollaa, auto piilottaa'],
    explanationFi: 'overflow-hidden leikkaa ylimenevän sisällön. overflow-y-auto lisää pystyskrollauksen tarvittaessa.',
    explanationEn: 'overflow-hidden clips overflowing content. overflow-y-auto adds vertical scroll when needed.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-zindex-1',
    code: `<div class="z-10">First</div>
<div class="z-50">Second</div>
<div class="-z-10">Behind</div>`,
    questionFi: 'Mikä on päällimmäisenä?',
    questionEn: 'Which is on top?',
    correctAnswer: 'Second (z-50)',
    wrongAnswers: ['First', 'Behind', 'Viimeinen HTML:ssä'],
    explanationFi: 'z-50 on suurin. -z-10 on negatiivinen (taakse). z-indeksit: 0, 10, 20, 30, 40, 50.',
    explanationEn: 'z-50 is highest. -z-10 is negative (behind). z-indexes: 0, 10, 20, 30, 40, 50.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-container-1',
    code: `<div class="container mx-auto px-4">`,
    questionFi: 'Mitä container tekee Tailwindissa?',
    questionEn: 'What does container do in Tailwind?',
    correctAnswer: 'Max-width breakpointtien mukaan',
    wrongAnswers: ['100% leveys aina', 'Kiinteä 1200px', 'Flex-container'],
    explanationFi: 'container asettaa max-width responsiivisesti. mx-auto keskittää.',
    explanationEn: 'container sets max-width responsively. mx-auto centers it.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- MORE FLEXBOX ---
  {
    id: 'tailwind-flex-wrap-1',
    code: `<div class="flex flex-wrap gap-4">`,
    questionFi: 'Mitä flex-wrap tekee?',
    questionEn: 'What does flex-wrap do?',
    correctAnswer: 'Rivittää lapset uudelle riville',
    wrongAnswers: ['Käärii elementin', 'Estää rivityksen', 'Lisää kehyksen'],
    explanationFi: 'flex-wrap sallii flex-lasten siirtyä uudelle riville kun tila loppuu.',
    explanationEn: 'flex-wrap allows flex children to wrap to new line when space runs out.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-flex-1-1',
    code: `<div class="flex">
  <div class="flex-1">A</div>
  <div class="flex-1">B</div>
  <div class="flex-none w-20">C</div>
</div>`,
    questionFi: 'Miten tila jakautuu?',
    questionEn: 'How is space distributed?',
    correctAnswer: 'A ja B jakavat tilan, C on 80px',
    wrongAnswers: ['Kaikki yhtä suuret', 'C vie kaiken', 'A vie kaiken'],
    explanationFi: 'flex-1 kasvaa täyttämään tilan, flex-none ei kasva (kiinteä w-20 = 5rem).',
    explanationEn: 'flex-1 grows to fill space, flex-none does not grow (fixed w-20 = 5rem).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-flex-shrink-1',
    code: `<div class="flex">
  <div class="flex-shrink-0 w-64">Sidebar</div>
  <div class="flex-1">Content</div>
</div>`,
    questionFi: 'Mitä flex-shrink-0 tekee?',
    questionEn: 'What does flex-shrink-0 do?',
    correctAnswer: 'Estää kutistumisen',
    wrongAnswers: ['Kutistaa nollaan', 'Kasvattaa', 'Piilottaa'],
    explanationFi: 'flex-shrink-0 estää elementin kutistumisen. Sidebar pysyy 256px leveänä.',
    explanationEn: 'flex-shrink-0 prevents element from shrinking. Sidebar stays 256px wide.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-justify-1',
    code: `<div class="flex justify-end">`,
    questionFi: 'Mihin lapset sijoittuvat?',
    questionEn: 'Where do children position?',
    correctAnswer: 'Oikeaan reunaan',
    wrongAnswers: ['Vasempaan', 'Keskelle', 'Tasaisesti'],
    explanationFi: 'justify-end sijoittaa flex-lapset pääakselin loppuun (oletuksena oikea).',
    explanationEn: 'justify-end places flex children at end of main axis (right by default).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-items-1',
    code: `<div class="flex items-start">
  <div class="h-12">Short</div>
  <div class="h-24">Tall</div>
</div>`,
    questionFi: 'Miten elementit kohdistuvat?',
    questionEn: 'How do elements align?',
    correctAnswer: 'Yläreunasta (start)',
    wrongAnswers: ['Keskeltä', 'Alareunasta', 'Venytettyinä'],
    explanationFi: 'items-start kohdistaa poikittaisakselin alkuun. start/center/end/stretch.',
    explanationEn: 'items-start aligns to cross-axis start. start/center/end/stretch.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- MORE GRID ---
  {
    id: 'tailwind-grid-cols-1',
    code: `<div class="grid grid-cols-12">
  <div class="col-span-8">Main</div>
  <div class="col-span-4">Sidebar</div>
</div>`,
    questionFi: 'Miten sarakkeet jakautuvat?',
    questionEn: 'How are columns distributed?',
    correctAnswer: 'Main 8/12, Sidebar 4/12',
    wrongAnswers: ['Puoliksi', 'Main 4, Sidebar 8', '12 saraketta molemmille'],
    explanationFi: '12-sarakeverkko: col-span-8 vie 8 saraketta (2/3), col-span-4 vie 4 (1/3).',
    explanationEn: '12-column grid: col-span-8 takes 8 columns (2/3), col-span-4 takes 4 (1/3).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-grid-rows-1',
    code: `<div class="grid grid-rows-3 grid-flow-col">`,
    questionFi: 'Mitä grid-flow-col tekee?',
    questionEn: 'What does grid-flow-col do?',
    correctAnswer: 'Täyttää sarakkeet ensin (pystysuunnassa)',
    wrongAnswers: ['Rivit ensin', 'Vain yksi sarake', 'Vain yksi rivi'],
    explanationFi: 'grid-flow-col täyttää gridin sarakkeittain (pystysuunnassa) rivien sijaan.',
    explanationEn: 'grid-flow-col fills grid by columns (vertically) instead of rows.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-auto-cols-1',
    code: `<div class="grid grid-cols-3 auto-rows-min">`,
    questionFi: 'Mitä auto-rows-min tekee?',
    questionEn: 'What does auto-rows-min do?',
    correctAnswer: 'Rivit min-content korkuisia',
    wrongAnswers: ['Minimoi kaikki', 'Poistaa rivit', 'Yhden rivin korkeus'],
    explanationFi: 'auto-rows-min tekee automaattisista riveistä min-content korkuisia.',
    explanationEn: 'auto-rows-min makes automatic rows min-content height.',
    weight: 1,
    category: 'css',
    difficulty: 'hard',
  },

  // --- MORE SPACING ---
  {
    id: 'tailwind-space-1',
    code: `<div class="flex space-x-4">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>`,
    questionFi: 'Mitä space-x-4 tekee?',
    questionEn: 'What does space-x-4 do?',
    correctAnswer: 'Lisää välin lasten väliin (ei gap)',
    wrongAnswers: ['Sama kuin gap-4', 'Padding sivuille', 'Margin ulkopuolelle'],
    explanationFi: 'space-x-4 lisää margin-left jokaiselle lapselle paitsi ensimmäiselle. Vaihtoehto gap:lle.',
    explanationEn: 'space-x-4 adds margin-left to each child except first. Alternative to gap.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-negative-1',
    code: `<div class="relative">
  <img class="-mt-8 -ml-4">
</div>`,
    questionFi: 'Mitä -mt-8 tarkoittaa?',
    questionEn: 'What does -mt-8 mean?',
    correctAnswer: 'Negatiivinen margin-top',
    wrongAnswers: ['Poistaa marginin', 'Miinus margin (ei mitään)', 'Pienentää 8'],
    explanationFi: 'Miinusmerkki (-) tekee negatiivisen arvon. -mt-8 = margin-top: -2rem.',
    explanationEn: 'Minus sign (-) creates negative value. -mt-8 = margin-top: -2rem.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- MORE SIZING ---
  {
    id: 'tailwind-width-1',
    code: `<div class="w-1/2 md:w-1/3 lg:w-1/4">`,
    questionFi: 'Miten leveys muuttuu?',
    questionEn: 'How does width change?',
    correctAnswer: '50% → 33% → 25%',
    wrongAnswers: ['25% → 33% → 50%', 'Aina 50%', 'Aina 25%'],
    explanationFi: 'w-1/2 = 50%, md:w-1/3 = 33.33% ≥768px, lg:w-1/4 = 25% ≥1024px.',
    explanationEn: 'w-1/2 = 50%, md:w-1/3 = 33.33% at ≥768px, lg:w-1/4 = 25% at ≥1024px.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-minmax-1',
    code: `<div class="min-w-0 max-w-prose">`,
    questionFi: 'Mitä max-w-prose tarkoittaa?',
    questionEn: 'What does max-w-prose mean?',
    correctAnswer: 'Optimaalinen tekstin lukuleveys (~65 merkkiä)',
    wrongAnswers: ['Prose-fontti', 'Ei max-leveyttä', '100% leveys'],
    explanationFi: 'max-w-prose on optimoitu luettavuudelle, noin 65 merkkiä leveä.',
    explanationEn: 'max-w-prose is optimized for readability, about 65 characters wide.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-aspect-1',
    code: `<div class="aspect-video">
  <iframe src="..."></iframe>
</div>`,
    questionFi: 'Mitä aspect-video tekee?',
    questionEn: 'What does aspect-video do?',
    correctAnswer: '16:9 kuvasuhde',
    wrongAnswers: ['Videotagi', '4:3 kuvasuhde', 'Täysleveä video'],
    explanationFi: 'aspect-video = aspect-ratio: 16/9. aspect-square = 1:1.',
    explanationEn: 'aspect-video = aspect-ratio: 16/9. aspect-square = 1:1.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- TYPOGRAPHY ---
  {
    id: 'tailwind-font-1',
    code: `<p class="font-sans font-medium italic">`,
    questionFi: 'Mitä nämä fontti-luokat tekevät?',
    questionEn: 'What do these font classes do?',
    correctAnswer: 'Sans-serif, medium-paino, kursivoitu',
    wrongAnswers: ['Serif, bold, normaali', 'Monospace, light, kursivoitu', 'Sans, extra-bold'],
    explanationFi: 'font-sans = sans-serif, font-medium = 500, italic = kursiivi.',
    explanationEn: 'font-sans = sans-serif, font-medium = 500 weight, italic = italic style.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-text-size-1',
    code: `<h1 class="text-4xl sm:text-5xl md:text-6xl">`,
    questionFi: 'Miten fonttikoko muuttuu?',
    questionEn: 'How does font size change?',
    correctAnswer: '2.25rem → 3rem → 3.75rem',
    wrongAnswers: ['Pienenee', 'Pysyy samana', '4px → 5px → 6px'],
    explanationFi: 'text-4xl = 2.25rem, text-5xl = 3rem, text-6xl = 3.75rem. Mobile first.',
    explanationEn: 'text-4xl = 2.25rem, text-5xl = 3rem, text-6xl = 3.75rem. Mobile first.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-line-clamp-1',
    code: `<p class="line-clamp-3">
  Pitkä teksti joka katkaistaan...
</p>`,
    questionFi: 'Mitä line-clamp-3 tekee?',
    questionEn: 'What does line-clamp-3 do?',
    correctAnswer: 'Näyttää max 3 riviä, loput ...',
    wrongAnswers: ['3 merkkiä', 'Kolminkertaistaa rivivälin', 'Poistaa 3 riviä'],
    explanationFi: 'line-clamp rajoittaa rivimäärän ja lisää ellipsin (...) ylimenevään.',
    explanationEn: 'line-clamp limits line count and adds ellipsis (...) to overflow.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-text-balance-1',
    code: `<h1 class="text-balance">
  Otsikko joka jakautuu tasaisesti
</h1>`,
    questionFi: 'Mitä text-balance tekee?',
    questionEn: 'What does text-balance do?',
    correctAnswer: 'Tasapainottaa rivien pituudet',
    wrongAnswers: ['Keskittää tekstin', 'Tasaa molemmat reunat', 'Lihavoi'],
    explanationFi: 'text-balance = text-wrap: balance. Jakaa tekstin tasaisemmin riveille.',
    explanationEn: 'text-balance = text-wrap: balance. Distributes text more evenly across lines.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-decoration-1',
    code: `<a class="underline decoration-2 decoration-wavy underline-offset-4">`,
    questionFi: 'Millainen alleviivaus syntyy?',
    questionEn: 'What kind of underline is created?',
    correctAnswer: 'Aaltoviiva, 2px paksu, 4-offset',
    wrongAnswers: ['Suora viiva', 'Katkoviiva', 'Ei alleviivausta'],
    explanationFi: 'decoration-2 = paksuus, decoration-wavy = aalto, underline-offset-4 = etäisyys.',
    explanationEn: 'decoration-2 = thickness, decoration-wavy = wavy, underline-offset-4 = distance.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- BACKGROUNDS ---
  {
    id: 'tailwind-gradient-1',
    code: `<div class="bg-gradient-to-r from-blue-500 to-purple-600">`,
    questionFi: 'Millainen gradientti syntyy?',
    questionEn: 'What gradient is created?',
    correctAnswer: 'Vaaka: sininen → violetti (oikealle)',
    wrongAnswers: ['Pysty: sininen → violetti', 'Radial-gradientti', 'Ei gradienttia'],
    explanationFi: 'bg-gradient-to-r = oikealle, from- = alku, to- = loppu.',
    explanationEn: 'bg-gradient-to-r = to right, from- = start, to- = end.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-gradient-via-1',
    code: `<div class="bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">`,
    questionFi: 'Mitä via-red-500 tekee?',
    questionEn: 'What does via-red-500 do?',
    correctAnswer: 'Keskiväri gradientissa',
    wrongAnswers: ['Korvaava väri', 'Reunaväri', 'Toinen gradient'],
    explanationFi: 'via- lisää keskipisteen gradienttiin: pink → red → yellow.',
    explanationEn: 'via- adds a midpoint to gradient: pink → red → yellow.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-bg-opacity-1',
    code: `<div class="bg-black/50">`,
    questionFi: 'Mitä /50 tarkoittaa?',
    questionEn: 'What does /50 mean?',
    correctAnswer: '50% läpinäkyvyys',
    wrongAnswers: ['50px', '50% tummuus', 'Jakolasku'],
    explanationFi: 'Kauttaviiva (/) määrittää opacity-arvon. bg-black/50 = rgba(0,0,0,0.5).',
    explanationEn: 'Slash (/) sets opacity value. bg-black/50 = rgba(0,0,0,0.5).',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- BORDERS ---
  {
    id: 'tailwind-border-1',
    code: `<div class="border-2 border-dashed border-gray-300 rounded-lg">`,
    questionFi: 'Millainen reunus syntyy?',
    questionEn: 'What border is created?',
    correctAnswer: 'Katkoviiva, 2px, harmaa, pyöristetty',
    wrongAnswers: ['Yhtenäinen viiva', 'Ei reunaa', 'Vain alakulmat pyöristetty'],
    explanationFi: 'border-2 = paksuus, border-dashed = katko, rounded-lg = pyöristys 0.5rem.',
    explanationEn: 'border-2 = thickness, border-dashed = dashed, rounded-lg = 0.5rem radius.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-ring-1',
    code: `<button class="focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">`,
    questionFi: 'Mitä ring tekee?',
    questionEn: 'What does ring do?',
    correctAnswer: 'Box-shadow kehys fokuksessa',
    wrongAnswers: ['Border-ring', 'Outline', 'Background-ring'],
    explanationFi: 'ring luo box-shadow pohjaisen kehyksen. ring-offset lisää välin elementin ja ringin väliin.',
    explanationEn: 'ring creates box-shadow based ring. ring-offset adds space between element and ring.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-divide-1',
    code: `<div class="divide-y divide-gray-200">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>`,
    questionFi: 'Mitä divide-y tekee?',
    questionEn: 'What does divide-y do?',
    correctAnswer: 'Lisää viivan lasten väliin (ei ensimmäiseen)',
    wrongAnswers: ['Border jokaiselle', 'Jakaa tilaa', 'Luo gridin'],
    explanationFi: 'divide-y lisää border-top jokaiselle lapselle paitsi ensimmäiselle.',
    explanationEn: 'divide-y adds border-top to each child except the first.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- EFFECTS ---
  {
    id: 'tailwind-shadow-1',
    code: `<div class="shadow-lg hover:shadow-xl transition-shadow">`,
    questionFi: 'Mitä nämä luokat tekevät?',
    questionEn: 'What do these classes do?',
    correctAnswer: 'Varjo joka suurenee hoverilla animoituna',
    wrongAnswers: ['Vain iso varjo', 'Piilottaa varjon', 'Varjo poistuu hoverilla'],
    explanationFi: 'shadow-lg on suuri varjo, hover:shadow-xl kasvattaa hoverilla, transition animoi.',
    explanationEn: 'shadow-lg is large shadow, hover:shadow-xl enlarges on hover, transition animates.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-blur-1',
    code: `<div class="backdrop-blur-md bg-white/30">`,
    questionFi: 'Millainen efekti syntyy?',
    questionEn: 'What effect is created?',
    correctAnswer: 'Läpikuultava sumea tausta (frosted glass)',
    wrongAnswers: ['Kuva sumea', 'Teksti sumea', 'Varjo'],
    explanationFi: 'backdrop-blur sumentaa taustalla näkyvän. bg-white/30 = 30% valkoinen päällä.',
    explanationEn: 'backdrop-blur blurs what is behind. bg-white/30 = 30% white overlay.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- TRANSITIONS & ANIMATION ---
  {
    id: 'tailwind-transition-1',
    code: `<button class="transition-all duration-300 ease-in-out">`,
    questionFi: 'Mitä transition-all tekee?',
    questionEn: 'What does transition-all do?',
    correctAnswer: 'Animoi kaikki muutokset',
    wrongAnswers: ['Animoi yhden ominaisuuden', 'Poistaa animaatiot', 'Vain värimuutokset'],
    explanationFi: 'transition-all animoi kaikki CSS-muutokset. duration-300 = 300ms, ease-in-out = easing.',
    explanationEn: 'transition-all animates all CSS changes. duration-300 = 300ms, ease-in-out = easing.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-animate-1',
    code: `<div class="animate-spin">🔄</div>
<div class="animate-pulse">Loading...</div>
<div class="animate-bounce">⬇️</div>`,
    questionFi: 'Mitä nämä animaatiot tekevät?',
    questionEn: 'What do these animations do?',
    correctAnswer: 'spin: pyörii, pulse: sykkii, bounce: pomppii',
    wrongAnswers: ['Kaikki pyörivät', 'Kaikki sykkivät', 'Kaikki pomppivat'],
    explanationFi: 'Tailwindin valmiit animaatiot: spin, ping, pulse, bounce.',
    explanationEn: 'Tailwind built-in animations: spin, ping, pulse, bounce.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- TRANSFORMS ---
  {
    id: 'tailwind-transform-1',
    code: `<div class="hover:scale-105 hover:-rotate-3 transition-transform">`,
    questionFi: 'Mitä tapahtuu hoverilla?',
    questionEn: 'What happens on hover?',
    correctAnswer: 'Suurenee 5% ja kääntyy -3°',
    wrongAnswers: ['Pienenee', 'Vain suurenee', 'Vain kääntyy'],
    explanationFi: 'scale-105 = 105% koko, -rotate-3 = -3 astetta. transform ei enää tarvita erikseen.',
    explanationEn: 'scale-105 = 105% size, -rotate-3 = -3 degrees. transform no longer needed separately.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-translate-1',
    code: `<div class="translate-x-4 -translate-y-2">`,
    questionFi: 'Mihin elementti siirtyy?',
    questionEn: 'Where does element move?',
    correctAnswer: 'Oikealle 1rem, ylös 0.5rem',
    wrongAnswers: ['Vasemmalle ja alas', 'Ei mihinkään', 'Oikealle ja alas'],
    explanationFi: 'translate-x-4 = oikealle 1rem, -translate-y-2 = ylös 0.5rem (negatiivinen = ylös).',
    explanationEn: 'translate-x-4 = right 1rem, -translate-y-2 = up 0.5rem (negative = up).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- STATE MODIFIERS ---
  {
    id: 'tailwind-first-last-1',
    code: `<div>
  {items.map(item => (
    <div class="border-b last:border-b-0 first:pt-0">
      {item}
    </div>
  ))}
</div>`,
    questionFi: 'Mitä first: ja last: tekevät?',
    questionEn: 'What do first: and last: do?',
    correctAnswer: 'Tyyli vain ensimmäiselle/viimeiselle',
    wrongAnswers: ['Järjestää elementit', 'Piilottaa muut', 'Kopioi tyylin'],
    explanationFi: 'first: ja last: pätevät vain ensimmäiseen/viimeiseen lapseen. Myös odd:/even:.',
    explanationEn: 'first: and last: apply only to first/last child. Also odd:/even:.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-peer-1',
    code: `<input class="peer" type="checkbox" />
<label class="peer-checked:text-green-500">
  Valittu
</label>`,
    questionFi: 'Mitä peer-checked tekee?',
    questionEn: 'What does peer-checked do?',
    correctAnswer: 'Tyyli kun sisaruselementin tila muuttuu',
    wrongAnswers: ['Tyyli kun itse checkattu', 'Luo parin', 'Kopioi tilan'],
    explanationFi: 'peer-* pätee kun sisarus jolla on .peer täyttää ehdon. Tässä: checkboxin tila.',
    explanationEn: 'peer-* applies when sibling with .peer matches condition. Here: checkbox state.',
    weight: 1,
    category: 'css',
    difficulty: 'hard',
  },
  {
    id: 'tailwind-placeholder-1',
    code: `<input class="placeholder:text-gray-400 placeholder:italic" placeholder="Search...">`,
    questionFi: 'Mitä placeholder: tekee?',
    questionEn: 'What does placeholder: do?',
    correctAnswer: 'Tyylittää placeholder-tekstin',
    wrongAnswers: ['Korvaa placeholderin', 'Piilottaa placeholderin', 'Lisää placeholderin'],
    explanationFi: 'placeholder: modifier tyylittää input-elementin placeholder-tekstiä.',
    explanationEn: 'placeholder: modifier styles the input element placeholder text.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },

  // --- ARBITRARY VALUES ---
  {
    id: 'tailwind-arbitrary-1',
    code: `<div class="w-[137px] bg-[#bada55] top-[117px]">`,
    questionFi: 'Mitä hakasulkeet [] tarkoittavat?',
    questionEn: 'What do square brackets [] mean?',
    correctAnswer: 'Arbitrary values (omat arvot)',
    wrongAnswers: ['Taulukko', 'Optionaalinen', 'Ryhmä'],
    explanationFi: 'Hakasulkeilla voi käyttää mitä tahansa CSS-arvoa Tailwindissa.',
    explanationEn: 'Square brackets allow using any CSS value in Tailwind.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-arbitrary-property-1',
    code: `<div class="[mask-type:alpha] [clip-path:circle(50%)]">`,
    questionFi: 'Mitä nämä arbitrary-luokat tekevät?',
    questionEn: 'What do these arbitrary classes do?',
    correctAnswer: 'Asettavat minkä tahansa CSS-ominaisuuden',
    wrongAnswers: ['Virheellinen syntaksi', 'Vain Tailwind-arvoja', 'Custom properties'],
    explanationFi: '[property:value] syntaksi mahdollistaa minkä tahansa CSS:n kirjoittamisen luokassa.',
    explanationEn: '[property:value] syntax allows writing any CSS in a class.',
    weight: 1,
    category: 'css',
    difficulty: 'hard',
  },

  // --- IMPORTANT MODIFIER ---
  {
    id: 'tailwind-important-1',
    code: `<div class="!text-red-500">`,
    questionFi: 'Mitä ! tekee luokan edessä?',
    questionEn: 'What does ! do before a class?',
    correctAnswer: '!important CSS:ssä',
    wrongAnswers: ['Negaatio', 'Poistaa tyylin', 'Ei mitään'],
    explanationFi: 'Huutomerkki (!) lisää !important CSS-sääntöön. Käytä harkiten.',
    explanationEn: 'Exclamation mark (!) adds !important to CSS rule. Use sparingly.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // --- INTERACTIVITY ---
  {
    id: 'tailwind-cursor-1',
    code: `<button class="cursor-pointer disabled:cursor-not-allowed">`,
    questionFi: 'Miten kursori muuttuu?',
    questionEn: 'How does cursor change?',
    correctAnswer: 'Osoitin, disabled: ei-sallittu',
    wrongAnswers: ['Aina osoitin', 'Aina ei-sallittu', 'Tekstikursori'],
    explanationFi: 'cursor-pointer = käsi-ikoni, disabled:cursor-not-allowed = kielletty kun disabled.',
    explanationEn: 'cursor-pointer = hand icon, disabled:cursor-not-allowed = forbidden when disabled.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-select-1',
    code: `<p class="select-none">Ei voi valita</p>
<p class="select-all">Koko teksti valitaan</p>`,
    questionFi: 'Mitä select-none ja select-all tekevät?',
    questionEn: 'What do select-none and select-all do?',
    correctAnswer: 'Estää valinnan / Valitsee kaiken',
    wrongAnswers: ['Dropdown-valikko', 'Tyhjentää valinnan', 'Ei mitään'],
    explanationFi: 'select-none estää tekstin valinnan, select-all valitsee kaiken klikkauksella.',
    explanationEn: 'select-none prevents text selection, select-all selects all on click.',
    weight: 1,
    category: 'css',
    difficulty: 'easy',
  },
  {
    id: 'tailwind-scroll-1',
    code: `<div class="snap-x snap-mandatory overflow-x-auto">
  <div class="snap-start">Slide 1</div>
  <div class="snap-start">Slide 2</div>
</div>`,
    questionFi: 'Mitä snap-luokat tekevät?',
    questionEn: 'What do snap classes do?',
    correctAnswer: 'Scroll snap (pysähtyy elementtiin)',
    wrongAnswers: ['Pikavalinta', 'Screenshot', 'Animaatio'],
    explanationFi: 'CSS Scroll Snap: snap-x = vaaka, snap-mandatory = pakollinen, snap-start = kohdistus.',
    explanationEn: 'CSS Scroll Snap: snap-x = horizontal, snap-mandatory = required, snap-start = alignment.',
    weight: 1,
    category: 'css',
    difficulty: 'hard',
  },

  // --- TAILWIND CONFIG ---
  {
    id: 'tailwind-config-content-1',
    code: `// tailwind.config.js
export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
}`,
    questionFi: 'Mitä content-kenttä tekee?',
    questionEn: 'What does the content field do?',
    correctAnswer: 'Kertoo mistä tiedostoista luokat etsitään',
    wrongAnswers: ['Sisältää CSS:n', 'Määrittää tyylit', 'Lataa fontteja'],
    explanationFi: 'content kertoo Tailwindille mistä tiedostoista etsiä käytettyjä luokkia (tree-shaking).',
    explanationEn: 'content tells Tailwind which files to scan for used classes (tree-shaking).',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-theme-1',
    code: `// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: '#FF6B6B',
    },
    spacing: {
      '128': '32rem',
    },
  },
}`,
    questionFi: 'Mitä extend tekee theme:ssä?',
    questionEn: 'What does extend do in theme?',
    correctAnswer: 'Lisää uusia arvoja oletuksien rinnalle',
    wrongAnswers: ['Korvaa kaikki arvot', 'Poistaa oletukset', 'Ei mitään'],
    explanationFi: 'extend lisää uusia arvoja säilyttäen Tailwindin oletukset. Ilman extendiä korvaa.',
    explanationEn: 'extend adds new values while keeping Tailwind defaults. Without extend it replaces.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },
  {
    id: 'tailwind-plugins-1',
    code: `// tailwind.config.js
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

export default {
  plugins: [forms, typography],
}`,
    questionFi: 'Mitä Tailwind-pluginit ovat?',
    questionEn: 'What are Tailwind plugins?',
    correctAnswer: 'Laajennukset jotka lisäävät utiliteja',
    wrongAnswers: ['Teemoja', 'Fontteja', 'Kuvia'],
    explanationFi: '@tailwindcss/forms tyylittää lomakkeet, @tailwindcss/typography lisää prose-luokan.',
    explanationEn: '@tailwindcss/forms styles forms, @tailwindcss/typography adds prose class.',
    weight: 1,
    category: 'css',
    difficulty: 'medium',
  },

  // ========================================
  // NEXT.JS - Kattava dokumentaatio
  // https://nextjs.org/docs
  // ========================================

  // ========================================
  // NEXT.JS BASICS - ABSOLUTE BEGINNER
  // ========================================
  {
    id: 'nextjs-beginner-1',
    code: `// app/page.tsx
export default function Page() {
  return <h1>Etusivu</h1>;
}`,
    questionFi: 'Mikä tämä tiedosto on?',
    questionEn: 'What is this file?',
    correctAnswer: 'Verkkosivun sivu (Page)',
    wrongAnswers: ['Komponentti', 'Tyylitiedosto', 'Asetustiedosto'],
    explanationFi: 'Next.js:ssä "page.tsx" tarkoittaa, että kyseessä on julkinen verkkosivu.',
    explanationEn: 'In Next.js, "page.tsx" means it is a public web page.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-beginner-2',
    code: `// app/about/page.tsx`,
    questionFi: 'Mikä on tämän sivun osoite selaimessa?',
    questionEn: 'What is the address of this page in the browser?',
    correctAnswer: '/about',
    wrongAnswers: ['/page', '/app/about', '/home'],
    explanationFi: 'Next.js luo osoitteet kansioiden nimien perusteella. "about" kansio luo "/about" osoitteen.',
    explanationEn: 'Next.js creates addresses based on folder names. "about" folder creates "/about" address.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-beginner-3',
    code: `<Link href="/about">Tietoa meistä</Link>`,
    questionFi: 'Mitä Link-komponentti tekee?',
    questionEn: 'What does the Link component do?',
    correctAnswer: 'Siirtyy toiselle sivulle ilman latausta',
    wrongAnswers: ['Lataa sivun uudelleen', 'Avaa uuden ikkunan', 'Ei tee mitään'],
    explanationFi: 'Link mahdollistaa nopean siirtymisen sivujen välillä ilman koko sivun uudelleenlatausta.',
    explanationEn: 'Link allows fast navigation between pages without reloading the whole page.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-beginner-4',
    code: `// app/layout.tsx
export default function Layout({ children }) {
  return <div>{children}</div>;
}`,
    questionFi: 'Mitä "layout" tarkoittaa?',
    questionEn: 'What does "layout" mean?',
    correctAnswer: 'Sivujen yhteinen kehys',
    wrongAnswers: ['Yksittäinen sivu', 'Tietokanta', 'Virhesivu'],
    explanationFi: 'Layout on kehys, joka pysyy samana vaikka sivu vaihtuu (esim. navigaatiopalkki).',
    explanationEn: 'Layout is a frame that stays the same even when the page changes (e.g. navigation bar).',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-beginner-5',
    code: `import Image from 'next/image';`,
    questionFi: 'Miksi käytetään next/image eikä <img>?',
    questionEn: 'Why use next/image instead of <img>?',
    correctAnswer: 'Se optimoi kuvat automaattisesti',
    wrongAnswers: ['Se on pakollista', 'Se on helpompaa', '<img> ei toimi'],
    explanationFi: 'Next.js Image-komponentti tekee kuvista nopeampia ja oikean kokoisia automaattisesti.',
    explanationEn: 'Next.js Image component makes images faster and correctly sized automatically.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },

  // --- 1. INTRO & PROJECT STRUCTURE ---
  {
    id: 'nextjs-intro-1',
    code: `// Next.js on React-framework
// App Router (uusi) vs Pages Router (vanha)`,
    questionFi: 'Mikä on Next.js?',
    questionEn: 'What is Next.js?',
    correctAnswer: 'React framework full-stack sovelluksille',
    wrongAnswers: ['React-kirjasto', 'Node.js framework', 'CSS framework'],
    explanationFi: 'Next.js on React framework täyden pinon web-sovelluksille. Se lisää Reactiin reitityksen, SSR:n ja muut ominaisuudet.',
    explanationEn: 'Next.js is a React framework for full-stack web applications. It adds routing, SSR and other features to React.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-app-router-1',
    code: `app/
├── page.tsx        # Etusivu
├── about/
│   └── page.tsx    # /about
└── layout.tsx      # Root layout`,
    questionFi: 'Mikä on App Router?',
    questionEn: 'What is App Router?',
    correctAnswer: 'Kansiopohjainen reititys app/-kansiossa',
    wrongAnswers: ['JavaScript-router', 'API-reititin', 'Vanha reititys'],
    explanationFi: 'App Router on Next.js:n uusi reititys joka käyttää app/-kansiota. Se tukee Server Components -ominaisuuksia.',
    explanationEn: 'App Router is Next.js new routing using the app/ directory. It supports Server Components features.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },

  // --- 2. FILE CONVENTIONS ---
  {
    id: 'nextjs-page-1',
    code: `// app/about/page.tsx
export default function About() {
  return <h1>About Us</h1>;
}`,
    questionFi: 'Mikä URL tämä sivu saa?',
    questionEn: 'What URL does this page get?',
    correctAnswer: '/about',
    wrongAnswers: ['/page/about', '/app/about', '/about/page'],
    explanationFi: 'page.tsx tekee kansiosta reitin. app/about/page.tsx = /about.',
    explanationEn: 'page.tsx makes a folder a route. app/about/page.tsx = /about.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-layout-1',
    code: `// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,
    questionFi: 'Mitä layout.tsx tekee?',
    questionEn: 'What does layout.tsx do?',
    correctAnswer: 'Jaettu kehys sivuille (säilyy navigoitaessa)',
    wrongAnswers: ['Etusivu', 'CSS-tiedosto', 'API-reitti'],
    explanationFi: 'Layout on jaettu UI joka säilyy navigoinnissa. Se käärii children-sisällön.',
    explanationEn: 'Layout is shared UI that persists across navigations. It wraps children content.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-loading-1',
    code: `// app/dashboard/loading.tsx
export default function Loading() {
  return <div>Ladataan...</div>;
}`,
    questionFi: 'Mitä loading.tsx tekee?',
    questionEn: 'What does loading.tsx do?',
    correctAnswer: 'Näyttää lataustilanteen automaattisesti',
    wrongAnswers: ['Hidastaa sivua', 'Lataa dataa', 'Animoi siirtymät'],
    explanationFi: 'loading.tsx näytetään automaattisesti Suspense-rajana kun sivu latautuu.',
    explanationEn: 'loading.tsx is automatically shown as a Suspense boundary while the page loads.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-error-1',
    code: `// app/dashboard/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>Jotain meni pieleen!</h2>
      <button onClick={reset}>Yritä uudelleen</button>
    </div>
  );
}`,
    questionFi: 'Mitä error.tsx tekee?',
    questionEn: 'What does error.tsx do?',
    correctAnswer: 'Virhekäsittelijä (Error Boundary)',
    wrongAnswers: ['Luo virheitä', 'Lokittaa virheet', 'Estää virheet'],
    explanationFi: 'error.tsx on Error Boundary joka nappaa virheet ja näyttää fallback UI:n. Vaatii use client.',
    explanationEn: 'error.tsx is an Error Boundary that catches errors and shows fallback UI. Requires use client.',
    hintFi: 'Miksi error.tsx vaatii "use client"?',
    hintEn: 'Why does error.tsx require "use client"?',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-not-found-1',
    code: `// app/not-found.tsx
export default function NotFound() {
  return <h1>404 - Sivua ei löytynyt</h1>;
}`,
    questionFi: 'Milloin not-found.tsx näytetään?',
    questionEn: 'When is not-found.tsx shown?',
    correctAnswer: 'Kun reittiä ei löydy tai notFound() kutsutaan',
    wrongAnswers: ['Aina kun on virhe', 'Manuaalisesti', 'Vain tuotannossa'],
    explanationFi: 'not-found.tsx näytetään 404-virheillä tai kun kutsutaan notFound()-funktiota.',
    explanationEn: 'not-found.tsx is shown on 404 errors or when notFound() function is called.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },

  // --- 3. SERVER VS CLIENT COMPONENTS ---
  {
    id: 'nextjs-server-default-1',
    code: `// app/page.tsx
export default function Home() {
  // Tämä on Server Component!
  console.log('Tämä tulostuu palvelimella');
  return <h1>Hello</h1>;
}`,
    questionFi: 'Mikä on App Routerin oletuskomponenttityyppi?',
    questionEn: 'What is the default component type in App Router?',
    correctAnswer: 'Server Component',
    wrongAnswers: ['Client Component', 'Hybrid Component', 'Static Component'],
    explanationFi: 'App Routerissa komponentit ovat oletuksena Server Components. Ne suoritetaan palvelimella.',
    explanationEn: 'In App Router, components are Server Components by default. They run on the server.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-client-1',
    code: `'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
    questionFi: 'Miksi tämä komponentti tarvitsee "use client"?',
    questionEn: 'Why does this component need "use client"?',
    correctAnswer: 'Käyttää useState hookia (interaktiivisuus)',
    wrongAnswers: ['Käyttää buttonia', 'On export default', 'On TypeScript'],
    explanationFi: 'useState, useEffect ja muut hookit sekä event handlerit vaativat use client.',
    explanationEn: 'useState, useEffect and other hooks plus event handlers require use client.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-server-benefits-1',
    code: `// Server Component edut:
// ✅ Suora tietokantayhteys
// ✅ Ei lähetä JS:ää selaimeen
// ✅ Pääsy palvelimen resursseihin`,
    questionFi: '❓ Miksi käyttää Server Components?',
    questionEn: '❓ Why use Server Components?',
    correctAnswer: 'Pienempi bundle, suora data-access',
    wrongAnswers: ['Nopeampi kehitys', 'Helpompi syntaksi', 'Parempi SEO vain'],
    explanationFi: 'Server Components eivät lähetä JS:ää selaimeen ja voivat suoraan hakea dataa.',
    explanationEn: 'Server Components dont send JS to browser and can directly fetch data.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
    questionType: 'why',
  },
  {
    id: 'nextjs-client-when-1',
    code: `// Milloin 'use client'?
// - useState, useEffect, useContext
// - onClick, onChange, onSubmit
// - Browser API:t (window, localStorage)`,
    questionFi: '⏰ Milloin käyttää Client Component?',
    questionEn: '⏰ When to use Client Component?',
    correctAnswer: 'Interaktiivisuus tai browser API:t',
    wrongAnswers: ['Aina lomakkeissa', 'Aina datan hakuun', 'Aina tyylitykseen'],
    explanationFi: 'Käytä Client Component kun tarvitset hookeja, event handlereita tai browser API:ja.',
    explanationEn: 'Use Client Component when you need hooks, event handlers, or browser APIs.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'nextjs-composition-1',
    code: `// app/page.tsx (Server Component)
import ClientButton from './ClientButton';

export default async function Page() {
  const data = await fetchData(); // Palvelimella
  return (
    <div>
      <h1>{data.title}</h1>
      <ClientButton /> {/* Client Component */}
    </div>
  );
}`,
    questionFi: 'Voiko Server Component sisältää Client Componentin?',
    questionEn: 'Can a Server Component contain a Client Component?',
    correctAnswer: 'Kyllä, lapsena (children)',
    wrongAnswers: ['Ei koskaan', 'Vain layoutissa', 'Vain päinvastoin'],
    explanationFi: 'Server Component voi importata ja renderöidä Client Componentin. Näin säästyy JS.',
    explanationEn: 'Server Component can import and render Client Component. This saves JS.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 4. ROUTING ---
  {
    id: 'nextjs-dynamic-route-1',
    code: `// app/blog/[slug]/page.tsx
export default function BlogPost({
  params,
}: {
  params: { slug: string }
}) {
  return <h1>Post: {params.slug}</h1>;
}`,
    questionFi: 'Mitä [slug] tarkoittaa reitissä?',
    questionEn: 'What does [slug] mean in the route?',
    correctAnswer: 'Dynaaminen parametri',
    wrongAnswers: ['Valinnainen sivu', 'Taulukko', 'Regex'],
    explanationFi: '[slug] on dynaaminen segmentti. /blog/hello → params.slug = "hello".',
    explanationEn: '[slug] is a dynamic segment. /blog/hello → params.slug = "hello".',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-catch-all-1',
    code: `// app/docs/[...slug]/page.tsx
// Tämä matchaa:
// /docs/a       → slug: ['a']
// /docs/a/b     → slug: ['a', 'b']
// /docs/a/b/c   → slug: ['a', 'b', 'c']`,
    questionFi: 'Mitä [...slug] tekee?',
    questionEn: 'What does [...slug] do?',
    correctAnswer: 'Catch-all (nappaa kaikki segmentit)',
    wrongAnswers: ['Spread-operaattori', 'Kopioi reitin', 'Yksi segmentti'],
    explanationFi: '[...slug] nappaa kaikki loput reitin osat taulukkona.',
    explanationEn: '[...slug] catches all remaining route segments as an array.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-route-group-1',
    code: `app/
├── (marketing)/
│   ├── about/page.tsx    # /about
│   └── contact/page.tsx  # /contact
├── (shop)/
│   ├── products/page.tsx # /products
│   └── cart/page.tsx     # /cart
└── layout.tsx`,
    questionFi: 'Mitä sulut (marketing) tekevät?',
    questionEn: 'What do parentheses (marketing) do?',
    correctAnswer: 'Route Group (ei vaikuta URL:iin)',
    wrongAnswers: ['Piilottaa reitin', 'Luo API:n', 'Vaatii autentikoinnin'],
    explanationFi: 'Route Group organisoi kansiot ilman URL-vaikutusta. (marketing)/about → /about.',
    explanationEn: 'Route Group organizes folders without affecting URL. (marketing)/about → /about.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-nested-layout-1',
    code: `app/
├── layout.tsx           # Root layout
└── dashboard/
    ├── layout.tsx       # Dashboard layout
    └── settings/
        └── page.tsx     # /dashboard/settings`,
    questionFi: 'Miten layoutit periytyvät?',
    questionEn: 'How do layouts inherit?',
    correctAnswer: 'Sisäkkäin (nested)',
    wrongAnswers: ['Ylikirjoittavat', 'Ei peritä', 'Vain root toimii'],
    explanationFi: 'Layoutit periytyvät sisäkkäin. /dashboard/settings käyttää molempia layouteja.',
    explanationEn: 'Layouts inherit nested. /dashboard/settings uses both layouts.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 5. LINKING & NAVIGATION ---
  {
    id: 'nextjs-link-1',
    code: `import Link from 'next/link';

export default function Nav() {
  return (
    <nav>
      <Link href="/about">About</Link>
      <Link href="/blog/hello">Blog Post</Link>
    </nav>
  );
}`,
    questionFi: 'Miksi käyttää Link-komponenttia?',
    questionEn: 'Why use the Link component?',
    correctAnswer: 'Client-side navigointi (nopea, ei refreshiä)',
    wrongAnswers: ['SEO', 'Tyylitys', 'Turvallisuus'],
    explanationFi: 'Link mahdollistaa client-side navigoinnin ilman sivun uudelleenlatausta.',
    explanationEn: 'Link enables client-side navigation without page reload.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-userouter-1',
    code: `'use client';
import { useRouter } from 'next/navigation';

export default function Form() {
  const router = useRouter();
  
  const handleSubmit = () => {
    // ... lähetä data
    router.push('/success');
  };
  
  return <button onClick={handleSubmit}>Submit</button>;
}`,
    questionFi: 'Milloin käyttää useRouter vs Link?',
    questionEn: 'When to use useRouter vs Link?',
    correctAnswer: 'useRouter ohjelmalliseen navigointiin',
    wrongAnswers: ['Link on vanhentunut', 'useRouter on nopeampi', 'Sama asia'],
    explanationFi: 'useRouter sopii ohjelmalliseen navigointiin (esim. lomakkeen jälkeen). Link linkkeihin.',
    explanationEn: 'useRouter is for programmatic navigation (e.g., after form). Link is for links.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-prefetch-1',
    code: `<Link href="/about" prefetch={false}>
  About
</Link>`,
    questionFi: 'Mitä prefetch tekee Linkissä?',
    questionEn: 'What does prefetch do in Link?',
    correctAnswer: 'Esilataa sivun taustalla',
    wrongAnswers: ['Välimuistittaa datan', 'Estää navigoinnin', 'Pakottaa latauksen'],
    explanationFi: 'prefetch (oletus: true) esilataa linkin kohdesivun taustalla nopeampaa navigointia varten.',
    explanationEn: 'prefetch (default: true) preloads the linked page in background for faster navigation.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 6. DATA FETCHING ---
  {
    id: 'nextjs-fetch-server-1',
    code: `// app/users/page.tsx
async function getUsers() {
  const res = await fetch('https://api.example.com/users');
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();
  return <UserList users={users} />;
}`,
    questionFi: 'Missä tämä fetch suoritetaan?',
    questionEn: 'Where does this fetch run?',
    correctAnswer: 'Palvelimella (Server Component)',
    wrongAnswers: ['Selaimessa', 'Build-aikana vain', 'CDN:llä'],
    explanationFi: 'Server Componentissa fetch suoritetaan palvelimella. Data ei näy selaimeen asti.',
    explanationEn: 'In Server Component, fetch runs on server. Data is not exposed to browser.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-fetch-cache-1',
    code: `// Oletuksena välimuistissa
fetch('https://api.example.com/data');

// Ei välimuistia
fetch('https://api.example.com/data', { cache: 'no-store' });

// Revalidoi 60 sekunnin välein
fetch('https://api.example.com/data', { next: { revalidate: 60 } });`,
    questionFi: 'Miten Next.js käsittelee fetch-välimuistia?',
    questionEn: 'How does Next.js handle fetch caching?',
    correctAnswer: 'Oletus: välimuisti, voi konfiguroida',
    wrongAnswers: ['Ei koskaan välimuistita', 'Aina välimuisti', 'Vain GET-pyynnöt'],
    explanationFi: 'Next.js välimuistittaa fetchit oletuksena. cache ja revalidate ohjaavat käytöstä.',
    explanationEn: 'Next.js caches fetches by default. cache and revalidate control the behavior.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-revalidate-1',
    code: `export const revalidate = 3600; // 1 tunti

export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}`,
    questionFi: 'Mitä revalidate = 3600 tekee?',
    questionEn: 'What does revalidate = 3600 do?',
    correctAnswer: 'ISR: päivittää sivun tunnin välein',
    wrongAnswers: ['Virherajana', 'Timeout', 'Välimuistin koko'],
    explanationFi: 'Incremental Static Regeneration: sivu regeneroidaan taustalla 3600 sekunnin jälkeen.',
    explanationEn: 'Incremental Static Regeneration: page regenerates in background after 3600 seconds.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 7. ROUTE HANDLERS (API) ---
  {
    id: 'nextjs-route-handler-1',
    code: `// app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const users = await db.users.findMany();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  const user = await db.users.create(body);
  return NextResponse.json(user, { status: 201 });
}`,
    questionFi: 'Mikä on route.ts App Routerissa?',
    questionEn: 'What is route.ts in App Router?',
    correctAnswer: 'API-reitti (Route Handler)',
    wrongAnswers: ['Sivu-komponentti', 'Layout', 'Middleware'],
    explanationFi: 'route.ts luo API-reitin. GET, POST, PUT, DELETE funktiot käsittelevät pyyntöjä.',
    explanationEn: 'route.ts creates an API route. GET, POST, PUT, DELETE functions handle requests.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-api-methods-1',
    code: `// app/api/items/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const item = await db.items.find(params.id);
  return NextResponse.json(item);
}`,
    questionFi: 'Miten saat dynaamisen parametrin route handlerissa?',
    questionEn: 'How do you get a dynamic parameter in route handler?',
    correctAnswer: 'Toisena argumenttina { params }',
    wrongAnswers: ['request.params', 'URL:sta manuaalisesti', 'query-parametrinä'],
    explanationFi: 'Route handlerit saavat params-objektin toisena argumenttina.',
    explanationEn: 'Route handlers receive params object as second argument.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 8. SERVER ACTIONS ---
  {
    id: 'nextjs-server-action-1',
    code: `// app/actions.ts
'use server';

export async function createUser(formData: FormData) {
  const name = formData.get('name');
  await db.users.create({ name });
}`,
    questionFi: 'Mitä "use server" tekee?',
    questionEn: 'What does "use server" do?',
    correctAnswer: 'Merkitsee Server Actioniksi',
    wrongAnswers: ['Luo API-reitin', 'Käynnistää palvelimen', 'Suojaa funktion'],
    explanationFi: 'use server merkitsee funktion Server Actioniksi joka suoritetaan palvelimella lomakkeesta.',
    explanationEn: 'use server marks function as Server Action that runs on server from a form.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-server-action-form-1',
    code: `// app/page.tsx
import { createUser } from './actions';

export default function Page() {
  return (
    <form action={createUser}>
      <input name="name" />
      <button type="submit">Luo</button>
    </form>
  );
}`,
    questionFi: 'Miten Server Action liitetään lomakkeeseen?',
    questionEn: 'How is Server Action connected to a form?',
    correctAnswer: 'form action={serverAction}',
    wrongAnswers: ['onSubmit', 'onClick', 'useEffect'],
    explanationFi: 'Server Action annetaan form-elementin action-propille. Ei tarvitse use client.',
    explanationEn: 'Server Action is passed to form action prop. Does not need use client.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 9. METADATA & SEO ---
  {
    id: 'nextjs-metadata-1',
    code: `// app/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kotisivu',
  description: 'Tervetuloa sivuillemme',
};

export default function Page() {
  return <h1>Hello</h1>;
}`,
    questionFi: 'Miten sivun otsikko asetetaan App Routerissa?',
    questionEn: 'How is page title set in App Router?',
    correctAnswer: 'export const metadata',
    wrongAnswers: ['<Head> komponentti', 'document.title', 'useHead hook'],
    explanationFi: 'metadata export määrittää sivun metatiedot (title, description, jne.).',
    explanationEn: 'metadata export defines page metadata (title, description, etc.).',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-metadata-dynamic-1',
    code: `// app/blog/[slug]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
  };
}`,
    questionFi: 'Miten luodaan dynaaminen metadata?',
    questionEn: 'How to create dynamic metadata?',
    correctAnswer: 'generateMetadata async funktio',
    wrongAnswers: ['metadata objekti', 'useMetadata hook', 'getMetadata'],
    explanationFi: 'generateMetadata on async funktio joka palauttaa Metadata-objektin dynaamisesti.',
    explanationEn: 'generateMetadata is async function that returns Metadata object dynamically.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },

  // --- 10. IMAGE & FONT OPTIMIZATION ---
  {
    id: 'nextjs-image-1',
    code: `import Image from 'next/image';

export default function Page() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero"
      width={800}
      height={400}
      priority
    />
  );
}`,
    questionFi: 'Miksi käyttää next/image?',
    questionEn: 'Why use next/image?',
    correctAnswer: 'Automaattinen optimointi ja lazy loading',
    wrongAnswers: ['Ainoa tapa lisätä kuvia', 'Pakollinen Next.js:ssä', 'Vain SVG:lle'],
    explanationFi: 'next/image optimoi kuvat automaattisesti, käyttää lazy loadingia ja estää layout shiftin.',
    explanationEn: 'next/image optimizes images automatically, uses lazy loading and prevents layout shift.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },
  {
    id: 'nextjs-font-1',
    code: `import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function Layout({ children }) {
  return (
    <html className={inter.className}>
      <body>{children}</body>
    </html>
  );
}`,
    questionFi: 'Miten Google-fontit ladataan optimoidusti?',
    questionEn: 'How are Google fonts loaded optimally?',
    correctAnswer: 'next/font/google (self-hosted)',
    wrongAnswers: ['<link> tagilla', 'CSS @import', 'JavaScript-latauksella'],
    explanationFi: 'next/font lataa fontit build-aikana ja self-hostaa ne. Ei ulkoisia pyyntöjä.',
    explanationEn: 'next/font loads fonts at build time and self-hosts them. No external requests.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },

  // --- 11. MIDDLEWARE ---
  {
    id: 'nextjs-middleware-1',
    code: `// middleware.ts (projektin juuressa)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Tarkista autentikointi
  const token = request.cookies.get('token');
  
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*',
};`,
    questionFi: 'Mitä middleware.ts tekee?',
    questionEn: 'What does middleware.ts do?',
    correctAnswer: 'Suoritetaan ennen jokaista pyyntöä',
    wrongAnswers: ['Välittää dataa', 'Luo API-reitin', 'Käsittelee virheitä'],
    explanationFi: 'Middleware suoritetaan palvelimella ennen pyyntöä. Sopii esim. autentikointiin.',
    explanationEn: 'Middleware runs on server before request. Good for e.g., authentication.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'hard',
  },
  {
    id: 'nextjs-middleware-matcher-1',
    code: `export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*'],
};`,
    questionFi: 'Mitä matcher tekee middlewaressa?',
    questionEn: 'What does matcher do in middleware?',
    correctAnswer: 'Määrittää mihin reitteihin middleware pätee',
    wrongAnswers: ['Regex-validointi', 'Datan parsinta', 'Virheiden käsittely'],
    explanationFi: 'matcher rajoittaa middlewaren vain tiettyihin reitteihin. Tässä /dashboard/* ja /api/*.',
    explanationEn: 'matcher limits middleware to specific routes. Here /dashboard/* and /api/*.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'hard',
  },

  // --- 12. STATIC GENERATION ---
  {
    id: 'nextjs-generatestaticparams-1',
    code: `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getAllPosts();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}`,
    questionFi: 'Mitä generateStaticParams tekee?',
    questionEn: 'What does generateStaticParams do?',
    correctAnswer: 'Generoi staattiset sivut build-aikana',
    wrongAnswers: ['Hakee datan ajon aikana', 'Luo API-reitin', 'Validoi parametrit'],
    explanationFi: 'generateStaticParams kertoo mitkä dynaamiset reitit pre-renderöidään build-aikana.',
    explanationEn: 'generateStaticParams tells which dynamic routes to pre-render at build time.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'hard',
  },

  // --- 13. COMMON PATTERNS ---
  {
    id: 'nextjs-parallel-fetch-1',
    code: `// Rinnakkaiset fetchit
async function Page() {
  const [users, posts] = await Promise.all([
    getUsers(),
    getPosts(),
  ]);
  
  return (
    <div>
      <UserList users={users} />
      <PostList posts={posts} />
    </div>
  );
}`,
    questionFi: 'Miksi käyttää Promise.all fetcheissä?',
    questionEn: 'Why use Promise.all for fetches?',
    correctAnswer: 'Rinnakkainen suoritus (nopeampi)',
    wrongAnswers: ['Virheenkäsittely', 'Välimuisti', 'Pakollinen Server Componenteissa'],
    explanationFi: 'Promise.all suorittaa fetchit rinnakkain. Nopeampi kuin peräkkäin odottaminen.',
    explanationEn: 'Promise.all runs fetches in parallel. Faster than waiting sequentially.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-env-1',
    code: `// .env.local
DATABASE_URL=postgres://...
NEXT_PUBLIC_API_URL=https://api.example.com

// Käyttö
const db = process.env.DATABASE_URL;           // Vain palvelimella
const api = process.env.NEXT_PUBLIC_API_URL;   // Myös selaimessa`,
    questionFi: 'Mikä ero on env ja NEXT_PUBLIC_env?',
    questionEn: 'What is the difference between env and NEXT_PUBLIC_env?',
    correctAnswer: 'NEXT_PUBLIC näkyy selaimessa',
    wrongAnswers: ['Ei eroa', 'PUBLIC on julkinen API', 'PUBLIC on vain kehityksessä'],
    explanationFi: 'NEXT_PUBLIC_ prefiksi paljastaa ympäristömuuttujan selaimelle. Muut ovat vain palvelimella.',
    explanationEn: 'NEXT_PUBLIC_ prefix exposes env variable to browser. Others are server-only.',
    hintFi: 'Mitä tapahtuu jos laitat salaisuuden NEXT_PUBLIC_-muuttujaan?',
    hintEn: 'What happens if you put a secret in NEXT_PUBLIC_ variable?',
    weight: 1,
    category: 'nextjs',
    difficulty: 'medium',
  },
  {
    id: 'nextjs-redirect-1',
    code: `import { redirect } from 'next/navigation';

async function Page() {
  const user = await getUser();
  
  if (!user) {
    redirect('/login');
  }
  
  return <Dashboard user={user} />;
}`,
    questionFi: 'Miten tehdään redirect Server Componentissa?',
    questionEn: 'How to redirect in Server Component?',
    correctAnswer: 'redirect() funktiolla',
    wrongAnswers: ['useRouter', 'window.location', 'NextResponse.redirect'],
    explanationFi: 'redirect() funktio ohjaa käyttäjän toiselle sivulle Server Componentissa.',
    explanationEn: 'redirect() function navigates user to another page in Server Component.',
    weight: 1,
    category: 'nextjs',
    difficulty: 'easy',
  },

  // ========================================
  // 🐛 DEBUG QUESTIONS - Etsi virhe koodista
  // ========================================
  {
    id: 'debug-usestate-1',
    code: `function Counter() {
  const count = useState(0);
  return <button onClick={() => count++}>{count}</button>;
}`,
    questionFi: '🐛 Mikä on väärin tässä koodissa?',
    questionEn: '🐛 What is wrong with this code?',
    correctAnswer: 'useState palautus pitää destrukturoida',
    wrongAnswers: ['onClick on väärin', 'return puuttuu', 'button ei toimi'],
    explanationFi: 'useState palauttaa taulukon [arvo, setteri]. Oikea tapa: const [count, setCount] = useState(0)',
    explanationEn: 'useState returns an array [value, setter]. Correct: const [count, setCount] = useState(0)',
    hintFi: 'Miten useState:n palautusarvo normaalisti otetaan vastaan?',
    hintEn: 'How do you normally receive the return value from useState?',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
    questionType: 'debug',
  },
  {
    id: 'debug-usestate-2',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  setCount(count + 1); // Lisää 1
  return <div>{count}</div>;
}`,
    questionFi: '🐛 Mikä aiheuttaa ongelman?',
    questionEn: '🐛 What causes the problem?',
    correctAnswer: 'setState render-vaiheessa → ikuinen looppi',
    wrongAnswers: ['count + 1 ei toimi', 'useState puuttuu', 'return on väärin'],
    explanationFi: 'setState render-vaiheessa aiheuttaa ikuisen loopin. Käytä useEffect tai tapahtumankäsittelijää.',
    explanationEn: 'setState during render causes infinite loop. Use useEffect or event handler.',
    hintFi: 'Milloin setState-kutsun tulisi tapahtua?',
    hintEn: 'When should setState be called?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'debug-useeffect-1',
    code: `useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);
}, []);`,
    questionFi: '🐛 Mikä puuttuu useEffectistä?',
    questionEn: '🐛 What is missing from useEffect?',
    correctAnswer: 'Cleanup-funktio (clearInterval)',
    wrongAnswers: ['return-lauseke', 'async/await', 'toinen useEffect'],
    explanationFi: 'setInterval vaatii cleanup-funktion, joka kutsuu clearInterval. Muuten intervalli jää käyntiin.',
    explanationEn: 'setInterval needs a cleanup function that calls clearInterval. Otherwise the interval keeps running.',
    hintFi: 'Mitä tapahtuu kun komponentti poistetaan DOM:sta?',
    hintEn: 'What happens when the component unmounts?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'debug-key-1',
    code: `function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li>{todo.text}</li>
      ))}
    </ul>
  );
}`,
    questionFi: '🐛 Mikä puuttuu map-funktiosta?',
    questionEn: '🐛 What is missing from the map function?',
    correctAnswer: 'key-prop',
    wrongAnswers: ['index-parametri', 'return-lauseke', 'className'],
    explanationFi: 'React vaatii uniikin key-propin jokaiselle listaelementille tehokasta päivitystä varten.',
    explanationEn: 'React requires a unique key prop for each list item for efficient updates.',
    hintFi: 'Miten React tunnistaa listan elementit?',
    hintEn: 'How does React identify list items?',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
    questionType: 'debug',
  },
  {
    id: 'debug-deps-1',
    code: `function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    fetchResults(query).then(setResults);
  }, []);
  
  return <ResultsList data={results} />;
}`,
    questionFi: '🐛 Miksi haku ei päivity kun query muuttuu?',
    questionEn: '🐛 Why does the search not update when query changes?',
    correctAnswer: 'query puuttuu riippuvuuksista',
    wrongAnswers: ['useState on väärin', 'fetchResults ei toimi', 'return puuttuu'],
    explanationFi: 'useEffect suoritetaan vain mount-vaiheessa koska [] on tyhjä. Lisää query riippuvuuksiin.',
    explanationEn: 'useEffect only runs on mount because [] is empty. Add query to dependencies.',
    hintFi: 'Mitä dependency array kontrolloi?',
    hintEn: 'What does the dependency array control?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'debug-async-1',
    code: `useEffect(async () => {
  const data = await fetchData();
  setData(data);
}, []);`,
    questionFi: '🐛 Miksi tämä useEffect on ongelmallinen?',
    questionEn: '🐛 Why is this useEffect problematic?',
    correctAnswer: 'useEffect callback ei voi olla async',
    wrongAnswers: ['await ei toimi', 'setData on väärin', 'fetchData puuttuu'],
    explanationFi: 'useEffect callback ei voi olla async suoraan. Luo async-funktio useEffectin sisälle.',
    explanationEn: 'useEffect callback cannot be async directly. Create an async function inside useEffect.',
    hintFi: 'Mitä useEffect-funktio odottaa palauttavansa?',
    hintEn: 'What does useEffect expect to return?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'debug',
  },
  {
    id: 'debug-mutate-1',
    code: `function AddItem({ items, setItems }) {
  const addItem = () => {
    items.push({ id: Date.now(), text: 'New' });
    setItems(items);
  };
  return <button onClick={addItem}>Add</button>;
}`,
    questionFi: '🐛 Miksi lista ei päivity näkymässä?',
    questionEn: '🐛 Why does the list not update in the view?',
    correctAnswer: 'Taulukkoa mutatoidaan suoraan',
    wrongAnswers: ['push ei toimi', 'setItems puuttuu', 'onClick on väärin'],
    explanationFi: 'React ei havaitse muutosta kun samaa taulukkoa mutatoidaan. Luo uusi taulukko: setItems([...items, newItem])',
    explanationEn: 'React does not detect changes when mutating the same array. Create new array: setItems([...items, newItem])',
    hintFi: 'Miten React vertailee tilaa muutosten havaitsemiseksi?',
    hintEn: 'How does React compare state to detect changes?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'debug',
  },

  // ========================================
  // 📤 OUTPUT QUESTIONS - Mitä tulostuu?
  // ========================================
  {
    id: 'output-usestate-1',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    console.log(count);
  };
  // Käyttäjä klikkaa kerran
}`,
    questionFi: '📤 Mitä konsoliin tulostuu ja mikä on count?',
    questionEn: '📤 What is logged and what is count?',
    correctAnswer: 'Tulostuu 0, count on 1',
    wrongAnswers: ['Tulostuu 3, count on 3', 'Tulostuu 1, count on 1', 'Tulostuu 0, count on 3'],
    explanationFi: 'setState on asynkroninen ja batched. Kaikki kolme kutsua käyttävät samaa count-arvoa (0). count on vielä 0 kun console.log suoritetaan.',
    explanationEn: 'setState is asynchronous and batched. All three calls use the same count value (0). count is still 0 when console.log runs.',
    hintFi: 'Milloin useState:n arvo päivittyy oikeasti?',
    hintEn: 'When does useState value actually update?',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
    questionType: 'output',
  },
  {
    id: 'output-usestate-2',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  };
  // Käyttäjä klikkaa kerran
}`,
    questionFi: '📤 Mikä on count klikin jälkeen?',
    questionEn: '📤 What is count after the click?',
    correctAnswer: '3',
    wrongAnswers: ['1', '0', '2'],
    explanationFi: 'Funktiomuotoinen päivitys saa edellisen arvon parametrina. Jokainen kutsu lisää 1 edelliseen.',
    explanationEn: 'Functional updates receive the previous value as parameter. Each call adds 1 to the previous value.',
    hintFi: 'Miten funktiomuotoinen setState eroaa tavallisesta?',
    hintEn: 'How does functional setState differ from regular setState?',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
    questionType: 'output',
  },
  {
    id: 'output-useeffect-1',
    code: `function Example() {
  console.log('1: render');
  
  useEffect(() => {
    console.log('2: effect');
    return () => console.log('3: cleanup');
  });
  
  return <div />;
}
// Komponentti renderöidään kahdesti`,
    questionFi: '📤 Mikä on tulosteiden järjestys?',
    questionEn: '📤 What is the order of logs?',
    correctAnswer: '1, 2, 1, 3, 2',
    wrongAnswers: ['1, 2, 3, 1, 2', '1, 1, 2, 2, 3', '1, 2, 1, 2, 3'],
    explanationFi: 'useEffect suoritetaan renderin jälkeen. Cleanup suoritetaan ennen seuraavaa effectiä.',
    explanationEn: 'useEffect runs after render. Cleanup runs before the next effect.',
    hintFi: 'Milloin cleanup-funktio suoritetaan?',
    hintEn: 'When does the cleanup function run?',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
    questionType: 'output',
  },
  {
    id: 'output-ref-1',
    code: `function Example() {
  const ref = useRef(0);
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    ref.current++;
    setCount(count + 1);
    console.log(ref.current, count);
  };
  // Klikkaa kerran kun count on 0
}`,
    questionFi: '📤 Mitä tulostuu?',
    questionEn: '📤 What is logged?',
    correctAnswer: '1, 0',
    wrongAnswers: ['0, 0', '1, 1', '0, 1'],
    explanationFi: 'ref.current päivittyy heti, mutta useState päivittyy vasta seuraavassa renderissä.',
    explanationEn: 'ref.current updates immediately, but useState updates in the next render.',
    hintFi: 'Miten ref ja state eroavat päivitysajankohdassa?',
    hintEn: 'How do ref and state differ in update timing?',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
    questionType: 'output',
  },

  // ========================================
  // ❓ WHY QUESTIONS - Miksi näin tehdään?
  // ========================================
  {
    id: 'why-hooks-rules-1',
    code: `// ❌ Väärin
if (condition) {
  const [value, setValue] = useState(0);
}

// ✅ Oikein
const [value, setValue] = useState(0);`,
    questionFi: '❓ Miksi hookeja ei saa kutsua ehtolauseiden sisällä?',
    questionEn: '❓ Why can\'t hooks be called inside conditionals?',
    correctAnswer: 'React seuraa hookeja kutsujärjestyksellä',
    wrongAnswers: ['Hooks ei toimi if:n sisällä', 'JavaScript-rajoitus', 'Suorituskykyongelma'],
    explanationFi: 'React tallentaa hookit indeksin perusteella. Jos järjestys muuttuu rendereiden välillä, hookit menevät sekaisin.',
    explanationEn: 'React stores hooks by index. If the order changes between renders, hooks get mixed up.',
    hintFi: 'Miten React tietää mikä useState kuuluu millekin arvolle?',
    hintEn: 'How does React know which useState belongs to which value?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'why',
  },
  {
    id: 'why-key-1',
    code: `// ❌ Huono
{items.map((item, index) => (
  <Item key={index} data={item} />
))}

// ✅ Parempi
{items.map((item) => (
  <Item key={item.id} data={item} />
))}`,
    questionFi: '❓ Miksi id on parempi key kuin index?',
    questionEn: '❓ Why is id a better key than index?',
    correctAnswer: 'Index muuttuu kun lista järjestetään',
    wrongAnswers: ['Index on hitaampi', 'Index ei toimi', 'id on lyhyempi'],
    explanationFi: 'Jos lista järjestetään uudelleen, index-avaimet menevät väärin ja React ei osaa päivittää oikein.',
    explanationEn: 'If the list is reordered, index keys become wrong and React cannot update correctly.',
    hintFi: 'Mitä tapahtuu kun poistat ensimmäisen elementin listasta?',
    hintEn: 'What happens when you remove the first item from the list?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'why',
  },
  {
    id: 'why-usememo-1',
    code: `const expensiveResult = useMemo(() => {
  return items.filter(i => i.active).sort((a, b) => b.score - a.score);
}, [items]);`,
    questionFi: '❓ Miksi käyttää useMemo tähän?',
    questionEn: '❓ Why use useMemo for this?',
    correctAnswer: 'Välttää uudelleenlaskennan joka renderillä',
    wrongAnswers: ['Tekee koodista selkeämmän', 'Pakollinen filterille', 'Estää bugeja'],
    explanationFi: 'useMemo tallentaa tuloksen muistiin ja laskee uudelleen vain kun riippuvuudet muuttuvat.',
    explanationEn: 'useMemo caches the result and only recalculates when dependencies change.',
    hintFi: 'Mikä on ongelma jos filter/sort suoritetaan joka renderissä?',
    hintEn: 'What is the problem if filter/sort runs on every render?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'why',
  },
  {
    id: 'why-useref-1',
    code: `function Timer() {
  const intervalRef = useRef(null);
  
  useEffect(() => {
    intervalRef.current = setInterval(() => { /*...*/ }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);
}`,
    questionFi: '❓ Miksi käyttää useRef eikä useState intervalille?',
    questionEn: '❓ Why use useRef instead of useState for the interval?',
    correctAnswer: 'Ref ei aiheuta uudelleenrenderöintiä',
    wrongAnswers: ['useState ei tue objekteja', 'useRef on nopeampi', 'Intervallit vaativat refiä'],
    explanationFi: 'Interval ID:n muuttaminen ei vaadi uudelleenrenderöintiä. useRef on täydellinen arvoille joita ei tarvitse näyttää.',
    explanationEn: 'Changing the interval ID does not require a re-render. useRef is perfect for values that do not need to be displayed.',
    hintFi: 'Mitä tapahtuu jos käytät useState:a ja päivität sen?',
    hintEn: 'What happens if you use useState and update it?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'why',
  },
  {
    id: 'why-controlled-1',
    code: `// Controlled
const [value, setValue] = useState('');
<input value={value} onChange={e => setValue(e.target.value)} />

// Uncontrolled
const inputRef = useRef();
<input ref={inputRef} defaultValue="" />`,
    questionFi: '❓ Miksi käyttää controlled-inputtia?',
    questionEn: '❓ Why use a controlled input?',
    correctAnswer: 'React hallitsee ja tietää arvon',
    wrongAnswers: ['Se on nopeampi', 'DOM ei tue uncontrolled', 'Pakollinen lomakkeille'],
    explanationFi: 'Controlled input mahdollistaa arvon validoinnin, muokkaamisen ja synkronoinnin muun tilan kanssa.',
    explanationEn: 'Controlled input allows validation, transformation, and synchronization of the value with other state.',
    hintFi: 'Miten voit estää käyttäjää kirjoittamasta numeroita?',
    hintEn: 'How can you prevent the user from typing numbers?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'why',
  },

  // ========================================
  // ⏰ WHEN QUESTIONS - Milloin käyttää?
  // ========================================
  {
    id: 'when-useeffect-1',
    code: `useEffect(() => {
  // ???
}, []);`,
    questionFi: '⏰ Milloin tyhjä riippuvuuslista [] on oikea valinta?',
    questionEn: '⏰ When is an empty dependency array [] the right choice?',
    correctAnswer: 'Kerran mountissa suoritettavalle koodille',
    wrongAnswers: ['Aina kun ei ole riippuvuuksia', 'Asynkroniselle koodille', 'Kaikille API-kutsuille'],
    explanationFi: 'Tyhjä [] sopii esim. event listenerien lisäämiseen tai kertaluontoiseen API-kutsuun.',
    explanationEn: 'Empty [] is suitable for adding event listeners or one-time API calls.',
    hintFi: 'Mitä "vain mountissa" tarkoittaa käytännössä?',
    hintEn: 'What does "only on mount" mean in practice?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-usememo-1',
    code: `const result = useMemo(() => calculate(a, b), [a, b]);`,
    questionFi: '⏰ Milloin useMemo kannattaa käyttää?',
    questionEn: '⏰ When should you use useMemo?',
    correctAnswer: 'Raskaalle laskennalle joka toistuu',
    wrongAnswers: ['Kaikille laskuille', 'Vain taulukoille', 'Kun haluat välttää bugeja'],
    explanationFi: 'useMemo kannattaa vain kun laskenta on oikeasti raskas (esim. 1000+ elementin suodatus).',
    explanationEn: 'useMemo is only worth it when calculation is actually expensive (e.g. filtering 1000+ items).',
    hintFi: 'Onko 2+2 laskeminen tarpeeksi "raskasta"?',
    hintEn: 'Is calculating 2+2 "expensive" enough?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-usecallback-1',
    code: `const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);`,
    questionFi: '⏰ Milloin useCallback kannattaa käyttää?',
    questionEn: '⏰ When should you use useCallback?',
    correctAnswer: 'Kun funktio annetaan memo-komponentille',
    wrongAnswers: ['Kaikille funktioille', 'Tapahtumankäsittelijöille aina', 'API-kutsuille'],
    explanationFi: 'useCallback hyödyttää vain kun lapsikomponentti on memo() ja saa funktion proppina.',
    explanationEn: 'useCallback only helps when a child component is memo() and receives the function as prop.',
    hintFi: 'Mitä tapahtuu kun funktio luodaan uudelleen joka renderissä?',
    hintEn: 'What happens when a function is recreated every render?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-useref-vs-state-1',
    code: `// Vaihtoehto A
const [value, setValue] = useState(null);

// Vaihtoehto B
const valueRef = useRef(null);`,
    questionFi: '⏰ Milloin valita useRef useState:n sijaan?',
    questionEn: '⏰ When to choose useRef over useState?',
    correctAnswer: 'Kun arvoa ei tarvitse näyttää UI:ssa',
    wrongAnswers: ['Kun arvo muuttuu usein', 'Objekteille', 'Kun arvo on null'],
    explanationFi: 'useRef on paras arvoille jotka eivät vaikuta renderöintiin (esim. timer ID, edellinen arvo).',
    explanationEn: 'useRef is best for values that do not affect rendering (e.g. timer ID, previous value).',
    hintFi: 'Mitä useState tekee mitä useRef ei tee?',
    hintEn: 'What does useState do that useRef does not?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-reducer-1',
    code: `// Vaihtoehto A: useState
const [user, setUser] = useState(initialUser);

// Vaihtoehto B: useReducer
const [user, dispatch] = useReducer(userReducer, initialUser);`,
    questionFi: '⏰ Milloin valita useReducer useState:n sijaan?',
    questionEn: '⏰ When to choose useReducer over useState?',
    correctAnswer: 'Monimutkaiselle tilalle monilla päivityksillä',
    wrongAnswers: ['Aina objekteille', 'Suorituskyvyn vuoksi', 'Pienille sovelluksille'],
    explanationFi: 'useReducer selkeyttää monimutkaista tilalogikkaa ja helpottaa testausta.',
    explanationEn: 'useReducer clarifies complex state logic and makes testing easier.',
    hintFi: 'Kuinka monta eri tapaa on päivittää user-objektia?',
    hintEn: 'How many different ways are there to update the user object?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-context-1',
    code: `const ThemeContext = createContext('light');`,
    questionFi: '⏰ Milloin Context on parempi kuin props?',
    questionEn: '⏰ When is Context better than props?',
    correctAnswer: 'Kun sama data tarvitaan monessa komponentissa',
    wrongAnswers: ['Aina kun on yli 2 komponenttia', 'Kaikelle globaalille tilalle', 'Lomakkeille'],
    explanationFi: 'Context välttää "prop drillingin" kun data tarvitaan syvällä komponenttipuussa.',
    explanationEn: 'Context avoids "prop drilling" when data is needed deep in the component tree.',
    hintFi: 'Mitä tapahtuu kun välität teeman 10 komponentin läpi?',
    hintEn: 'What happens when you pass theme through 10 components?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'when',
  },
  {
    id: 'when-uselayouteffect-1',
    code: `// Vaihtoehto A
useEffect(() => { measureElement(); }, []);

// Vaihtoehto B
useLayoutEffect(() => { measureElement(); }, []);`,
    questionFi: '⏰ Milloin useLayoutEffect useEffectin sijaan?',
    questionEn: '⏰ When to use useLayoutEffect instead of useEffect?',
    correctAnswer: 'Kun mitataan tai muutetaan DOM:ia ennen maalausta',
    wrongAnswers: ['Kaikille DOM-operaatioille', 'Animaatioille', 'Asynkroniselle koodille'],
    explanationFi: 'useLayoutEffect suoritetaan synkronisesti ennen selaimen maalausta, estäen visuaalisen välkkymisen.',
    explanationEn: 'useLayoutEffect runs synchronously before browser paint, preventing visual flicker.',
    hintFi: 'Mitä käyttäjä näkee jos useEffect muuttaa elementin kokoa?',
    hintEn: 'What does the user see if useEffect changes element size?',
    weight: 1,
    category: 'react',
    difficulty: 'hard',
    questionType: 'when',
  },

  // ========================================
  // 🧩 COMPLETE QUESTIONS - Täydennä koodi
  // ========================================
  {
    id: 'complete-usestate-1',
    code: `function Counter() {
  const [count, ???] = useState(0);
  return <button onClick={() => ???(count + 1)}>{count}</button>;
}`,
    questionFi: '🧩 Täydennä puuttuvat kohdat',
    questionEn: '🧩 Complete the missing parts',
    correctAnswer: 'setCount',
    wrongAnswers: ['updateCount', 'changeCount', 'count'],
    explanationFi: 'useState palauttaa setterin joka nimetään konvention mukaan set + muuttujan nimi.',
    explanationEn: 'useState returns a setter that is named by convention set + variable name.',
    hintFi: 'Mikä on yleinen nimeämiskäytäntö useState:n setterille?',
    hintEn: 'What is the common naming convention for useState setter?',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
    questionType: 'complete',
  },
  {
    id: 'complete-useeffect-1',
    code: `useEffect(() => {
  document.title = \`Count: \${count}\`;
}, ???);`,
    questionFi: '🧩 Mitä riippuvuuslistaan tulee?',
    questionEn: '🧩 What goes in the dependency array?',
    correctAnswer: '[count]',
    wrongAnswers: ['[]', '[document]', 'count'],
    explanationFi: 'Kaikki effectin sisällä käytetyt reaktiiviset arvot tulee listata riippuvuuksissa.',
    explanationEn: 'All reactive values used inside the effect must be listed in dependencies.',
    hintFi: 'Mitä muuttujia effect käyttää?',
    hintEn: 'What variables does the effect use?',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
    questionType: 'complete',
  },
  {
    id: 'complete-context-1',
    code: `const ThemeContext = ???('light');

function App() {
  return (
    <ThemeContext.??? value="dark">
      <Page />
    </ThemeContext.???>
  );
}`,
    questionFi: '🧩 Täydennä Context-koodi',
    questionEn: '🧩 Complete the Context code',
    correctAnswer: 'createContext, Provider, Provider',
    wrongAnswers: ['useContext, Consumer, Consumer', 'createContext, Consumer, Consumer', 'useContext, Provider, Provider'],
    explanationFi: 'Context luodaan createContext:lla ja arvot tarjotaan Provider-komponentilla.',
    explanationEn: 'Context is created with createContext and values are provided with the Provider component.',
    hintFi: 'Mikä funktio luo uuden Contextin?',
    hintEn: 'What function creates a new Context?',
    weight: 1,
    category: 'react',
    difficulty: 'medium',
    questionType: 'complete',
  },
  {
    id: 'complete-reducer-1',
    code: `function reducer(state, action) {
  switch (action.???) {
    case 'increment':
      return { count: state.count + 1 };
    default:
      return state;
  }
}`,
    questionFi: '🧩 Mitä action-objektista tarkistetaan?',
    questionEn: '🧩 What is checked from the action object?',
    correctAnswer: 'type',
    wrongAnswers: ['name', 'action', 'kind'],
    explanationFi: 'Reducer-patternissa action.type kertoo mitä pitäisi tapahtua.',
    explanationEn: 'In the reducer pattern, action.type tells what should happen.',
    hintFi: 'Mikä on vakiintunut tapa nimetä action-objektin "toiminnon nimi"?',
    hintEn: 'What is the standard way to name the "action name" in action object?',
    weight: 1,
    category: 'react',
    difficulty: 'easy',
    questionType: 'complete',
  },
];

/**
 * Palauttaa listan kaikista uniikkeista kategorioista
 */
export interface CategoryInfo {
  id: string;
  nameFi: string;
  nameEn: string;
  emoji: string;
  count: number;
}

/**
 * Palauttaa kaikki kategoriat käännöksillä ja emoji-ikoneilla
 */
export function getCategories(): CategoryInfo[] {
  const uniqueCategories = Array.from(new Set(questions.map(q => q.category)));

  const categoryNames: Record<string, { fi: string; en: string; emoji: string }> = {
    'react': { fi: 'React', en: 'React', emoji: '⚛️' },
    'javascript': { fi: 'JavaScript', en: 'JavaScript', emoji: '🟨' },
    'typescript': { fi: 'TypeScript', en: 'TypeScript', emoji: '🔷' },
    'nextjs': { fi: 'Next.js', en: 'Next.js', emoji: '▲' },
    'css': { fi: 'CSS', en: 'CSS', emoji: '🎨' },
  };

  return uniqueCategories.map(cat => ({
    id: cat,
    nameFi: categoryNames[cat]?.fi || cat,
    nameEn: categoryNames[cat]?.en || cat,
    emoji: categoryNames[cat]?.emoji || '💻',
    count: questions.filter(q => q.category === cat).length,
  })).sort((a, b) => {
    // Järjestä aakkosjärjestykseen suomeksi
    return a.nameFi.localeCompare(b.nameFi, 'fi');
  });
}

/**
 * Suodattaa kysymykset kategorian mukaan
 */
export function getQuestionsByCategory(category: string): CodeQuestion[] {
  if (category === 'all') {
    return questions;
  }
  return questions.filter(q => q.category === category);
}

