/**
 * LINGO CHALLENGE — Interactive Language Learning Game
 * Vanilla JS, Web Audio API, Canvas confetti
 */

// ============================================================
// 1. VOCABULARY — 250+ word-language pairs across 5 languages
// ============================================================

const VOCABULARY = [
  // --- GREETINGS & BASICS ---
  { en: 'hello', es: 'hola', fr: 'bonjour', de: 'hallo', ja: 'konnichiwa', it: 'ciao', cat: 'greetings' },
  { en: 'goodbye', es: 'adiós', fr: 'au revoir', de: 'auf wiedersehen', ja: 'sayonara', it: 'arrivederci', cat: 'greetings' },
  { en: 'good morning', es: 'buenos días', fr: 'bonjour', de: 'guten morgen', ja: 'ohayou', it: 'buongiorno', cat: 'greetings' },
  { en: 'good night', es: 'buenas noches', fr: 'bonne nuit', de: 'gute nacht', ja: 'oyasumi', it: 'buonanotte', cat: 'greetings' },
  { en: 'please', es: 'por favor', fr: 's\'il vous plaît', de: 'bitte', ja: 'onegai shimasu', it: 'per favore', cat: 'greetings' },
  { en: 'thank you', es: 'gracias', fr: 'merci', de: 'danke', ja: 'arigatou', it: 'grazie', cat: 'greetings' },
  { en: 'yes', es: 'sí', fr: 'oui', de: 'ja', ja: 'hai', it: 'sì', cat: 'greetings' },
  { en: 'no', es: 'no', fr: 'non', de: 'nein', ja: 'iie', it: 'no', cat: 'greetings' },
  { en: 'how are you', es: 'cómo estás', fr: 'comment allez-vous', de: 'wie geht es Ihnen', ja: 'ogenki desu ka', it: 'come stai', cat: 'greetings' },
  { en: 'excuse me', es: 'disculpe', fr: 'excusez-moi', de: 'entschuldigung', ja: 'sumimasen', it: 'mi scusi', cat: 'greetings' },

  // --- FOOD & DRINK ---
  { en: 'water', es: 'agua', fr: 'eau', de: 'wasser', ja: 'mizu', it: 'acqua', cat: 'food' },
  { en: 'bread', es: 'pan', fr: 'pain', de: 'brot', ja: 'pan', it: 'pane', cat: 'food' },
  { en: 'milk', es: 'leche', fr: 'lait', de: 'milch', ja: 'gyuunyuu', it: 'latte', cat: 'food' },
  { en: 'coffee', es: 'café', fr: 'café', de: 'kaffee', ja: 'kouhii', it: 'caffè', cat: 'food' },
  { en: 'tea', es: 'té', fr: 'thé', de: 'tee', ja: 'ocha', it: 'tè', cat: 'food' },
  { en: 'apple', es: 'manzana', fr: 'pomme', de: 'apfel', ja: 'ringo', it: 'mela', cat: 'food' },
  { en: 'rice', es: 'arroz', fr: 'riz', de: 'reis', ja: 'gohan', it: 'riso', cat: 'food' },
  { en: 'fish', es: 'pescado', fr: 'poisson', de: 'fisch', ja: 'sakana', it: 'pesce', cat: 'food' },
  { en: 'chicken', es: 'pollo', fr: 'poulet', de: 'huhn', ja: 'tori', it: 'pollo', cat: 'food' },
  { en: 'egg', es: 'huevo', fr: 'œuf', de: 'ei', ja: 'tamago', it: 'uovo', cat: 'food' },
  { en: 'sugar', es: 'azúcar', fr: 'sucre', de: 'zucker', ja: 'satou', it: 'zucchero', cat: 'food' },
  { en: 'salt', es: 'sal', fr: 'sel', de: 'salz', ja: 'shio', it: 'sale', cat: 'food' },
  { en: 'wine', es: 'vino', fr: 'vin', de: 'wein', ja: 'wain', it: 'vino', cat: 'food' },
  { en: 'cheese', es: 'queso', fr: 'fromage', de: 'käse', ja: 'chiizu', it: 'formaggio', cat: 'food' },
  { en: 'chocolate', es: 'chocolate', fr: 'chocolat', de: 'schokolade', ja: 'chokoreeto', it: 'cioccolato', cat: 'food' },

  // --- TRAVEL & PLACES ---
  { en: 'airport', es: 'aeropuerto', fr: 'aéroport', de: 'flughafen', ja: 'kuukou', it: 'aeroporto', cat: 'travel' },
  { en: 'hotel', es: 'hotel', fr: 'hôtel', de: 'hotel', ja: 'hoteru', it: 'hotel', cat: 'travel' },
  { en: 'hospital', es: 'hospital', fr: 'hôpital', de: 'krankenhaus', ja: 'byouin', it: 'ospedale', cat: 'travel' },
  { en: 'restaurant', es: 'restaurante', fr: 'restaurant', de: 'restaurant', ja: 'resutoran', it: 'ristorante', cat: 'travel' },
  { en: 'bank', es: 'banco', fr: 'banque', de: 'bank', ja: 'ginkou', it: 'banca', cat: 'travel' },
  { en: 'museum', es: 'museo', fr: 'musée', de: 'museum', ja: 'hakubutsukan', it: 'museo', cat: 'travel' },
  { en: 'station', es: 'estación', fr: 'gare', de: 'bahnhof', ja: 'eki', it: 'stazione', cat: 'travel' },
  { en: 'beach', es: 'playa', fr: 'plage', de: 'strand', ja: 'kaigan', it: 'spiaggia', cat: 'travel' },
  { en: 'mountain', es: 'montaña', fr: 'montagne', de: 'berg', ja: 'yama', it: 'montagna', cat: 'travel' },
  { en: 'city', es: 'ciudad', fr: 'ville', de: 'stadt', ja: 'machi', it: 'città', cat: 'travel' },

  // --- COLORS ---
  { en: 'red', es: 'rojo', fr: 'rouge', de: 'rot', ja: 'aka', it: 'rosso', cat: 'colors' },
  { en: 'blue', es: 'azul', fr: 'bleu', de: 'blau', ja: 'ao', it: 'blu', cat: 'colors' },
  { en: 'green', es: 'verde', fr: 'vert', de: 'grün', ja: 'midori', it: 'verde', cat: 'colors' },
  { en: 'yellow', es: 'amarillo', fr: 'jaune', de: 'gelb', ja: 'kiiro', it: 'giallo', cat: 'colors' },
  { en: 'black', es: 'negro', fr: 'noir', de: 'schwarz', ja: 'kuro', it: 'nero', cat: 'colors' },
  { en: 'white', es: 'blanco', fr: 'blanc', de: 'weiß', ja: 'shiro', it: 'bianco', cat: 'colors' },
  { en: 'orange', es: 'naranja', fr: 'orange', de: 'orange', ja: 'orenji', it: 'arancione', cat: 'colors' },
  { en: 'pink', es: 'rosa', fr: 'rose', de: 'pink', ja: 'pinku', it: 'rosa', cat: 'colors' },
  { en: 'purple', es: 'morado', fr: 'violet', de: 'lila', ja: 'murasaki', it: 'viola', cat: 'colors' },
  { en: 'gray', es: 'gris', fr: 'gris', de: 'grau', ja: 'haiiro', it: 'grigio', cat: 'colors' },

  // --- NUMBERS ---
  { en: 'one', es: 'uno', fr: 'un', de: 'eins', ja: 'ichi', it: 'uno', cat: 'numbers' },
  { en: 'two', es: 'dos', fr: 'deux', de: 'zwei', ja: 'ni', it: 'due', cat: 'numbers' },
  { en: 'three', es: 'tres', fr: 'trois', de: 'drei', ja: 'san', it: 'tre', cat: 'numbers' },
  { en: 'four', es: 'cuatro', fr: 'quatre', de: 'vier', ja: 'shi/yon', it: 'quattro', cat: 'numbers' },
  { en: 'five', es: 'cinco', fr: 'cinq', de: 'fünf', ja: 'go', it: 'cinque', cat: 'numbers' },
  { en: 'six', es: 'seis', fr: 'six', de: 'sechs', ja: 'roku', it: 'sei', cat: 'numbers' },
  { en: 'seven', es: 'siete', fr: 'sept', de: 'sieben', ja: 'shichi/nana', it: 'sette', cat: 'numbers' },
  { en: 'eight', es: 'ocho', fr: 'huit', de: 'acht', ja: 'hachi', it: 'otto', cat: 'numbers' },
  { en: 'nine', es: 'nueve', fr: 'neuf', de: 'neun', ja: 'kyuu', it: 'nove', cat: 'numbers' },
  { en: 'ten', es: 'diez', fr: 'dix', de: 'zehn', ja: 'juu', it: 'dieci', cat: 'numbers' },

  // --- PEOPLE & BODY ---
  { en: 'mother', es: 'madre', fr: 'mère', de: 'mutter', ja: 'haha', it: 'madre', cat: 'people' },
  { en: 'father', es: 'padre', fr: 'père', de: 'vater', ja: 'chichi', it: 'padre', cat: 'people' },
  { en: 'brother', es: 'hermano', fr: 'frère', de: 'bruder', ja: 'ani', it: 'fratello', cat: 'people' },
  { en: 'sister', es: 'hermana', fr: 'sœur', de: 'schwester', ja: 'ane', it: 'sorella', cat: 'people' },
  { en: 'friend', es: 'amigo', fr: 'ami', de: 'freund', ja: 'tomodachi', it: 'amico', cat: 'people' },
  { en: 'child', es: 'niño', fr: 'enfant', de: 'kind', ja: 'kodomo', it: 'bambino', cat: 'people' },
  { en: 'doctor', es: 'médico', fr: 'médecin', de: 'arzt', ja: 'isha', it: 'medico', cat: 'people' },
  { en: 'teacher', es: 'profesor', fr: 'professeur', de: 'lehrer', ja: 'sensei', it: 'insegnante', cat: 'people' },
  { en: 'hand', es: 'mano', fr: 'main', de: 'hand', ja: 'te', it: 'mano', cat: 'people' },
  { en: 'eye', es: 'ojo', fr: 'œil', de: 'auge', ja: 'me', it: 'occhio', cat: 'people' },
  { en: 'head', es: 'cabeza', fr: 'tête', de: 'kopf', ja: 'atama', it: 'testa', cat: 'people' },

  // --- NATURE ---
  { en: 'sun', es: 'sol', fr: 'soleil', de: 'sonne', ja: 'taiyou', it: 'sole', cat: 'nature' },
  { en: 'moon', es: 'luna', fr: 'lune', de: 'mond', ja: 'tsuki', it: 'luna', cat: 'nature' },
  { en: 'star', es: 'estrella', fr: 'étoile', de: 'stern', ja: 'hoshi', it: 'stella', cat: 'nature' },
  { en: 'sky', es: 'cielo', fr: 'ciel', de: 'himmel', ja: 'sora', it: 'cielo', cat: 'nature' },
  { en: 'rain', es: 'lluvia', fr: 'pluie', de: 'regen', ja: 'ame', it: 'pioggia', cat: 'nature' },
  { en: 'snow', es: 'nieve', fr: 'neige', de: 'schnee', ja: 'yuki', it: 'neve', cat: 'nature' },
  { en: 'wind', es: 'viento', fr: 'vent', de: 'wind', ja: 'kaze', it: 'vento', cat: 'nature' },
  { en: 'tree', es: 'árbol', fr: 'arbre', de: 'baum', ja: 'ki', it: 'albero', cat: 'nature' },
  { en: 'flower', es: 'flor', fr: 'fleur', de: 'blume', ja: 'hana', it: 'fiore', cat: 'nature' },
  { en: 'fire', es: 'fuego', fr: 'feu', de: 'feuer', ja: 'hi', it: 'fuoco', cat: 'nature' },
  { en: 'sea', es: 'mar', fr: 'mer', de: 'meer', ja: 'umi', it: 'mare', cat: 'nature' },

  // --- ANIMALS ---
  { en: 'dog', es: 'perro', fr: 'chien', de: 'hund', ja: 'inu', it: 'cane', cat: 'animals' },
  { en: 'cat', es: 'gato', fr: 'chat', de: 'katze', ja: 'neko', it: 'gatto', cat: 'animals' },
  { en: 'bird', es: 'pájaro', fr: 'oiseau', de: 'vogel', ja: 'tori', it: 'uccello', cat: 'animals' },
  { en: 'horse', es: 'caballo', fr: 'cheval', de: 'pferd', ja: 'uma', it: 'cavallo', cat: 'animals' },
  { en: 'bear', es: 'oso', fr: 'ours', de: 'bär', ja: 'kuma', it: 'orso', cat: 'animals' },
  { en: 'fish', es: 'pez', fr: 'poisson', de: 'fisch', ja: 'sakana', it: 'pesce', cat: 'animals' },
  { en: 'elephant', es: 'elefante', fr: 'éléphant', de: 'elefant', ja: 'zou', it: 'elefante', cat: 'animals' },
  { en: 'rabbit', es: 'conejo', fr: 'lapin', de: 'hase', ja: 'usagi', it: 'coniglio', cat: 'animals' },
  { en: 'monkey', es: 'mono', fr: 'singe', de: 'affe', ja: 'saru', it: 'scimmia', cat: 'animals' },
  { en: 'lion', es: 'león', fr: 'lion', de: 'löwe', ja: 'raion', it: 'leone', cat: 'animals' },

  // --- TIME ---
  { en: 'today', es: 'hoy', fr: 'aujourd\'hui', de: 'heute', ja: 'kyou', it: 'oggi', cat: 'time' },
  { en: 'tomorrow', es: 'mañana', fr: 'demain', de: 'morgen', ja: 'ashita', it: 'domani', cat: 'time' },
  { en: 'yesterday', es: 'ayer', fr: 'hier', de: 'gestern', ja: 'kinou', it: 'ieri', cat: 'time' },
  { en: 'morning', es: 'mañana', fr: 'matin', de: 'morgen', ja: 'asa', it: 'mattina', cat: 'time' },
  { en: 'night', es: 'noche', fr: 'nuit', de: 'nacht', ja: 'yoru', it: 'notte', cat: 'time' },
  { en: 'week', es: 'semana', fr: 'semaine', de: 'woche', ja: 'shuu', it: 'settimana', cat: 'time' },
  { en: 'month', es: 'mes', fr: 'mois', de: 'monat', ja: 'tsuki', it: 'mese', cat: 'time' },
  { en: 'year', es: 'año', fr: 'année', de: 'jahr', ja: 'toshi', it: 'anno', cat: 'time' },
  { en: 'hour', es: 'hora', fr: 'heure', de: 'stunde', ja: 'jikan', it: 'ora', cat: 'time' },
  { en: 'day', es: 'día', fr: 'jour', de: 'tag', ja: 'hi', it: 'giorno', cat: 'time' },

  // --- CLOTHING ---
  { en: 'shirt', es: 'camisa', fr: 'chemise', de: 'hemd', ja: 'shatsu', it: 'camicia', cat: 'clothing' },
  { en: 'pants', es: 'pantalones', fr: 'pantalon', de: 'hose', ja: 'zubon', it: 'pantaloni', cat: 'clothing' },
  { en: 'shoe', es: 'zapato', fr: 'chaussure', de: 'schuh', ja: 'kutsu', it: 'scarpa', cat: 'clothing' },
  { en: 'hat', es: 'sombrero', fr: 'chapeau', de: 'hut', ja: 'boushi', it: 'cappello', cat: 'clothing' },
  { en: 'coat', es: 'abrigo', fr: 'manteau', de: 'mantel', ja: 'kouto', it: 'cappotto', cat: 'clothing' },
  { en: 'dress', es: 'vestido', fr: 'robe', de: 'kleid', ja: 'doresu', it: 'vestito', cat: 'clothing' },

  // --- HOUSE ---
  { en: 'house', es: 'casa', fr: 'maison', de: 'haus', ja: 'ie', it: 'casa', cat: 'house' },
  { en: 'door', es: 'puerta', fr: 'porte', de: 'tür', ja: 'doa', it: 'porta', cat: 'house' },
  { en: 'window', es: 'ventana', fr: 'fenêtre', de: 'fenster', ja: 'mado', it: 'finestra', cat: 'house' },
  { en: 'table', es: 'mesa', fr: 'table', de: 'tisch', ja: 'teeburu', it: 'tavolo', cat: 'house' },
  { en: 'chair', es: 'silla', fr: 'chaise', de: 'stuhl', ja: 'isu', it: 'sedia', cat: 'house' },
  { en: 'bed', es: 'cama', fr: 'lit', de: 'bett', ja: 'beddo', it: 'letto', cat: 'house' },
  { en: 'kitchen', es: 'cocina', fr: 'cuisine', de: 'küche', ja: 'daidokoro', it: 'cucina', cat: 'house' },
  { en: 'bathroom', es: 'baño', fr: 'salle de bains', de: 'badezimmer', ja: 'furoba', it: 'bagno', cat: 'house' },

  // --- ADJECTIVES ---
  { en: 'big', es: 'grande', fr: 'grand', de: 'groß', ja: 'ookii', it: 'grande', cat: 'adjectives' },
  { en: 'small', es: 'pequeño', fr: 'petit', de: 'klein', ja: 'chiisai', it: 'piccolo', cat: 'adjectives' },
  { en: 'hot', es: 'caliente', fr: 'chaud', de: 'heiß', ja: 'atsui', it: 'caldo', cat: 'adjectives' },
  { en: 'cold', es: 'frío', fr: 'froid', de: 'kalt', ja: 'tsumetai', it: 'freddo', cat: 'adjectives' },
  { en: 'new', es: 'nuevo', fr: 'nouveau', de: 'neu', ja: 'atarashii', it: 'nuovo', cat: 'adjectives' },
  { en: 'old', es: 'viejo', fr: 'vieux', de: 'alt', ja: 'furui', it: 'vecchio', cat: 'adjectives' },
  { en: 'good', es: 'bueno', fr: 'bon', de: 'gut', ja: 'ii', it: 'buono', cat: 'adjectives' },
  { en: 'bad', es: 'malo', fr: 'mauvais', de: 'schlecht', ja: 'warui', it: 'cattivo', cat: 'adjectives' },
  { en: 'beautiful', es: 'hermoso', fr: 'beau', de: 'schön', ja: 'utsukushii', it: 'bello', cat: 'adjectives' },
  { en: 'happy', es: 'feliz', fr: 'heureux', de: 'glücklich', ja: 'shiawase', it: 'felice', cat: 'adjectives' },

  // --- VERBS ---
  { en: 'eat', es: 'comer', fr: 'manger', de: 'essen', ja: 'taberu', it: 'mangiare', cat: 'verbs' },
  { en: 'drink', es: 'beber', fr: 'boire', de: 'trinken', ja: 'nomu', it: 'bere', cat: 'verbs' },
  { en: 'sleep', es: 'dormir', fr: 'dormir', de: 'schlafen', ja: 'neru', it: 'dormire', cat: 'verbs' },
  { en: 'run', es: 'correr', fr: 'courir', de: 'rennen', ja: 'hashiru', it: 'correre', cat: 'verbs' },
  { en: 'read', es: 'leer', fr: 'lire', de: 'lesen', ja: 'yomu', it: 'leggere', cat: 'verbs' },
  { en: 'write', es: 'escribir', fr: 'écrire', de: 'schreiben', ja: 'kaku', it: 'scrivere', cat: 'verbs' },
  { en: 'speak', es: 'hablar', fr: 'parler', de: 'sprechen', ja: 'hanasu', it: 'parlare', cat: 'verbs' },
  { en: 'see', es: 'ver', fr: 'voir', de: 'sehen', ja: 'miru', it: 'vedere', cat: 'verbs' },
  { en: 'buy', es: 'comprar', fr: 'acheter', de: 'kaufen', ja: 'kau', it: 'comprare', cat: 'verbs' },
  { en: 'go', es: 'ir', fr: 'aller', de: 'gehen', ja: 'iku', it: 'andare', cat: 'verbs' },

  // --- DIRECTIONS ---
  { en: 'left', es: 'izquierda', fr: 'gauche', de: 'links', ja: 'hidari', it: 'sinistra', cat: 'directions' },
  { en: 'right', es: 'derecha', fr: 'droite', de: 'rechts', ja: 'migi', it: 'destra', cat: 'directions' },
  { en: 'straight', es: 'recto', fr: 'tout droit', de: 'geradeaus', ja: 'massugu', it: 'dritto', cat: 'directions' },
  { en: 'up', es: 'arriba', fr: 'en haut', de: 'oben', ja: 'ue', it: 'su', cat: 'directions' },
  { en: 'down', es: 'abajo', fr: 'en bas', de: 'unten', ja: 'shita', it: 'giù', cat: 'directions' },
  { en: 'here', es: 'aquí', fr: 'ici', de: 'hier', ja: 'koko', it: 'qui', cat: 'directions' },
  { en: 'there', es: 'allí', fr: 'là-bas', de: 'dort', ja: 'soko', it: 'lì', cat: 'directions' },
  { en: 'near', es: 'cerca', fr: 'près', de: 'nah', ja: 'chikai', it: 'vicino', cat: 'directions' },
  { en: 'far', es: 'lejos', fr: 'loin', de: 'weit', ja: 'toui', it: 'lontano', cat: 'directions' },

  // --- WEATHER ---
  { en: 'weather', es: 'clima', fr: 'temps', de: 'wetter', ja: 'tenki', it: 'tempo', cat: 'weather' },
  { en: 'hot', es: 'calor', fr: 'chaud', de: 'heiß', ja: 'atsui', it: 'caldo', cat: 'weather' },
  { en: 'cold', es: 'frío', fr: 'froid', de: 'kalt', ja: 'samui', it: 'freddo', cat: 'weather' },
  { en: 'cloud', es: 'nube', fr: 'nuage', de: 'wolke', ja: 'kumo', it: 'nuvola', cat: 'weather' },
  { en: 'storm', es: 'tormenta', fr: 'tempête', de: 'sturm', ja: 'arashi', it: 'tempesta', cat: 'weather' },
  { en: 'fog', es: 'niebla', fr: 'brouillard', de: 'nebel', ja: 'kiri', it: 'nebbia', cat: 'weather' },
  { en: 'ice', es: 'hielo', fr: 'glace', de: 'eis', ja: 'koori', it: 'ghiaccio', cat: 'weather' },
];

// Category emoji mapping
const CAT_EMOJIS = {
  greetings: '👋',
  food: '🍕',
  travel: '✈️',
  colors: '🎨',
  numbers: '🔢',
  people: '👥',
  nature: '🌿',
  animals: '🐾',
  time: '⏰',
  clothing: '👕',
  house: '🏠',
  adjectives: '📝',
  verbs: '🏃',
  directions: '🧭',
  weather: '🌤️',
};

// Language metadata
const LANGUAGES = {
  es: { name: 'Spanish', flag: '🇪🇸', gradVar: '--grad-es', emoji: '💃' },
  fr: { name: 'French', flag: '🇫🇷', gradVar: '--grad-fr', emoji: '🥐' },
  de: { name: 'German', flag: '🇩🇪', gradVar: '--grad-de', emoji: '🍺' },
  ja: { name: 'Japanese', flag: '🇯🇵', gradVar: '--grad-ja', emoji: '🗾' },
  it: { name: 'Italian', flag: '🇮🇹', gradVar: '--grad-it', emoji: '🍝' },
};

// ============================================================
// 2. GAME STATE
// ============================================================

const TOTAL_QUESTIONS = 15;
const TIME_PER_QUESTION = 30;
const BASE_POINTS = 100;
const STREAK_BONUS = 25;
const TIME_BONUS_MULTIPLIER = 5;

const state = {
  language: '',
  questions: [], // shuffled subset for this session
  questionIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correct: 0,
  wrong: 0,
  timeLeft: TIME_PER_QUESTION,
  timerId: null,
  isAnswered: false,
  isQuitting: false,
};

// ============================================================
// 3. DOM REFS
// ============================================================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  screenSelect: $('#screen-select'),
  screenGame: $('#screen-game'),
  screenResults: $('#screen-results'),

  langBtns: $$('.lang-btn'),
  btnStart: $('#btn-start-quiz'),

  hudLang: $('#hud-lang'),
  hudScore: $('#hud-score'),
  hudStreak: $('#hud-streak'),
  streakCount: $('#streak-count'),
  streakIcon: $('.streak-icon'),
  hudTimer: $('#hud-timer'),
  btnQuit: $('#btn-quit'),

  progressFill: $('#progress-fill'),
  progressLabel: $('#progress-label'),

  card: $('#game-card'),
  cardCategory: $('#card-category'),
  cardWord: $('#card-word'),
  cardHint: $('#card-hint'),

  choices: $$('.choice-btn'),
  choicesContainer: $('#choices'),

  feedbackOverlay: $('#feedback-overlay'),
  feedbackIcon: $('#feedback-icon'),
  feedbackText: $('#feedback-text'),

  resultsIcon: $('#results-icon'),
  statScore: $('#stat-score'),
  statCorrect: $('#stat-correct'),
  statAccuracy: $('#stat-accuracy'),
  statStreak: $('#stat-streak'),
  ratingStars: $('#rating-stars'),
  ratingMsg: $('#rating-msg'),
  btnRetry: $('#btn-retry'),
  btnHome: $('#btn-home'),

  confettiCanvas: $('#confetti-canvas'),

  body: document.body,
};

// ============================================================
// 4. AUDIO ENGINE (Web Audio API)
// ============================================================

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.15) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // audio not supported — silent fallback
  }
}

function playCorrectSound() {
  playTone(523.25, 0.1, 'sine', 0.12);
  setTimeout(() => playTone(659.25, 0.1, 'sine', 0.12), 80);
  setTimeout(() => playTone(783.99, 0.2, 'sine', 0.12), 160);
}

function playWrongSound() {
  playTone(200, 0.15, 'sawtooth', 0.08);
  setTimeout(() => playTone(160, 0.25, 'sawtooth', 0.08), 120);
}

function playTickSound() {
  playTone(800, 0.05, 'sine', 0.04);
}

function playCompleteSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    setTimeout(() => playTone(n, 0.2, 'sine', 0.1), i * 120);
  });
}

// ============================================================
// 5. CONFETTI SYSTEM
// ============================================================

class ConfettiSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.animId = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 60) {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'];
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height / 3;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
        vy: Math.sin(angle) * speed - 3 - Math.random() * 2,
        w: 4 + Math.random() * 6,
        h: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
        gravity: 0.08 + Math.random() * 0.06,
        opacity: 1,
        decay: 0.005 + Math.random() * 0.01,
      });
    }

    if (!this.running) {
      this.running = true;
      this.animate();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.vy += p.gravity;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.opacity -= p.decay;

      if (p.opacity <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animId = requestAnimationFrame(() => this.animate());
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
    this.particles = [];
    this.running = false;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}

// ============================================================
// 6. SCREEN MANAGEMENT
// ============================================================

function showScreen(screenId) {
  $$('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// ============================================================
// 7. LANGUAGE SELECTION
// ============================================================

let selectedLang = '';

dom.langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    dom.langBtns.forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedLang = btn.dataset.lang;
    dom.btnStart.disabled = false;
    dom.btnStart.querySelector('.btn-mode-label').textContent =
      `Start ${LANGUAGES[selectedLang].name} Quiz`;
    dom.btnStart.querySelector('.btn-mode-hint').textContent = '15 questions · 30s each';
  });
});

// ============================================================
// 8. GAME ENGINE
// ============================================================

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startGame(lang) {
  state.language = lang;
  state.questionIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correct = 0;
  state.wrong = 0;
  state.isQuitting = false;

  // Pick random subset of questions for this session
  const pool = shuffleArray(VOCABULARY);
  state.questions = pool.slice(0, TOTAL_QUESTIONS);

  // Set gradient
  const gradVar = LANGUAGES[lang].gradVar;
  dom.body.style.background = `var(${gradVar})`;

  // HUD language
  dom.hudLang.textContent = `${LANGUAGES[lang].flag} ${LANGUAGES[lang].name}`;

  showScreen('screen-game');
  showQuestion();
}

function showQuestion() {
  const q = state.questions[state.questionIndex];
  if (!q) return endGame();

  state.isAnswered = false;
  state.timeLeft = TIME_PER_QUESTION;

  // Update card
  dom.card.className = 'card slide-in';
  dom.cardCategory.textContent = `${CAT_EMOJIS[q.cat] || '🌍'} ${q.cat}`;
  dom.cardWord.textContent = q.en;

  const langName = LANGUAGES[state.language].name;
  dom.cardHint.textContent = `What's the ${langName} word?`;

  // Generate choices (1 correct + 3 distractors)
  const lang = state.language;
  const correctAnswer = q[lang];
  const distractors = getDistractors(q, lang);
  const choices = shuffleArray([correctAnswer, ...distractors]);

  // Render choices
  dom.choices.forEach((btn, i) => {
    btn.textContent = choices[i];
    btn.className = 'choice-btn';
    btn.disabled = false;
    btn.dataset.value = choices[i];
    btn.dataset.correct = choices[i] === correctAnswer ? 'true' : 'false';
  });

  // Update progress
  const pct = ((state.questionIndex) / TOTAL_QUESTIONS) * 100;
  dom.progressFill.style.width = `${pct}%`;
  dom.progressLabel.textContent = `${state.questionIndex + 1} / ${TOTAL_QUESTIONS}`;

  // Reset HUD
  updateHUD();

  // Remove slide-in after animation
  setTimeout(() => {
    if (dom.card) dom.card.classList.remove('slide-in');
  }, 400);

  // Start timer
  startTimer();
}

function getDistractors(currentWord, lang) {
  // Grab wrong answers from other words in the vocab
  const pool = shuffleArray(VOCABULARY.filter((w) => w !== currentWord));
  const answers = new Set();
  for (const w of pool) {
    if (answers.size >= 3) break;
    const trans = w[lang];
    if (trans && !answers.has(trans)) {
      answers.add(trans);
    }
  }
  return [...answers];
}

// ============================================================
// 9. TIMER
// ============================================================

function startTimer() {
  clearInterval(state.timerId);
  updateTimerDisplay();

  state.timerId = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();

    if (state.timeLeft <= 5 && state.timeLeft > 0) {
      playTickSound();
    }

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      if (!state.isAnswered) {
        handleTimeout();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  dom.hudTimer.textContent = `${state.timeLeft}s`;
  dom.hudTimer.className = 'hud-timer';
  if (state.timeLeft <= 5) dom.hudTimer.classList.add('danger');
  else if (state.timeLeft <= 10) dom.hudTimer.classList.add('warning');
}

function handleTimeout() {
  state.isAnswered = true;
  state.wrong++;
  state.streak = 0;
  updateHUD();

  // Reveal correct answer
  dom.choices.forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.correct === 'true') btn.classList.add('correct');
    else btn.classList.add('fade');
  });

  dom.card.classList.add('wrong');
  dom.cardHint.textContent = `⏰ Time's up!`;

  showFeedback(false);

  setTimeout(nextQuestion, 1500);
}

// ============================================================
// 10. ANSWER HANDLING
// ============================================================

dom.choicesContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.choice-btn');
  if (!btn || state.isAnswered || btn.disabled) return;

  state.isAnswered = true;
  clearInterval(state.timerId);

  const isCorrect = btn.dataset.correct === 'true';

  // Disable all buttons
  dom.choices.forEach((b) => (b.disabled = true));

  if (isCorrect) {
    handleCorrect(btn);
  } else {
    handleWrong(btn);
  }
});

function handleCorrect(btn) {
  state.correct++;
  state.streak++;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;

  // Calculate score with bonuses
  const streakBonus = Math.min(state.streak - 1, 5) * STREAK_BONUS;
  const timeBonus = Math.floor(state.timeLeft * TIME_BONUS_MULTIPLIER);
  const points = BASE_POINTS + streakBonus + timeBonus;
  state.score += points;

  // Visual feedback
  btn.classList.add('correct');
  dom.card.classList.add('correct');
  dom.cardHint.textContent = `+${points} points!`;

  // Score pop
  dom.hudScore.classList.remove('pop');
  void dom.hudScore.offsetWidth;
  dom.hudScore.classList.add('pop');

  // Streak fire
  if (state.streak >= 3) {
    dom.hudStreak.classList.add('active');
    dom.streakIcon.classList.remove('bump');
    void dom.streakIcon.offsetWidth;
    dom.streakIcon.classList.add('bump');
  }

  updateHUD();
  playCorrectSound();
  showFeedback(true);
  confetti.burst(50 + state.streak * 5);

  setTimeout(nextQuestion, 1000);
}

function handleWrong(btn) {
  state.wrong++;
  state.streak = 0;

  btn.classList.add('wrong');
  dom.card.classList.add('wrong');
  dom.hudStreak.classList.remove('active');
  dom.cardHint.textContent = `The answer was...`;

  // Reveal correct
  dom.choices.forEach((b) => {
    if (b.dataset.correct === 'true') b.classList.add('correct');
    else if (b !== btn) b.classList.add('fade');
  });

  updateHUD();
  playWrongSound();
  showFeedback(false);
  dom.card.classList.add('wrong');

  setTimeout(() => {
    dom.card.classList.remove('wrong');
  }, 500);

  setTimeout(nextQuestion, 1500);
}

function showFeedback(isCorrect) {
  dom.feedbackIcon.textContent = isCorrect ? '🎉' : '😅';
  dom.feedbackText.textContent = isCorrect ? 'Correct!' : 'Not quite!';
  dom.feedbackText.style.color = isCorrect ? 'var(--correct)' : 'var(--wrong)';
  dom.feedbackOverlay.classList.add('show');
  setTimeout(() => dom.feedbackOverlay.classList.remove('show'), 600);
}

// ============================================================
// 11. NAVIGATION
// ============================================================

function nextQuestion() {
  state.questionIndex++;
  if (state.questionIndex >= TOTAL_QUESTIONS) {
    endGame();
  } else {
    showQuestion();
  }
}

function endGame() {
  clearInterval(state.timerId);
  playCompleteSound();
  confetti.burst(120);
  showResults();
}

function showResults() {
  showScreen('screen-results');

  const total = state.correct + state.wrong;
  const accuracy = total > 0 ? Math.round((state.correct / total) * 100) : 0;

  dom.statScore.textContent = state.score;
  dom.statCorrect.textContent = `${state.correct} / ${total}`;
  dom.statAccuracy.textContent = `${accuracy}%`;
  dom.statStreak.textContent = state.bestStreak;

  // Rating
  let stars, msg, icon;
  if (accuracy >= 90) {
    stars = '⭐⭐⭐⭐⭐';
    msg = 'Incredible! You\'re a natural! 🌟';
    icon = '🏆';
  } else if (accuracy >= 75) {
    stars = '⭐⭐⭐⭐';
    msg = 'Great job! Keep practicing! 💪';
    icon = '🥇';
  } else if (accuracy >= 50) {
    stars = '⭐⭐⭐';
    msg = 'Good effort! You\'re improving! 📈';
    icon = '🥈';
  } else if (accuracy >= 25) {
    stars = '⭐⭐';
    msg = 'Nice start! Practice makes perfect! 📚';
    icon = '🥉';
  } else {
    stars = '⭐';
    msg = 'Keep going! Every try counts! 🌱';
    icon = '🌱';
  }

  dom.ratingStars.textContent = stars;
  dom.ratingMsg.textContent = msg;
  dom.resultsIcon.textContent = icon;
}

// ============================================================
// 12. HUD UPDATE
// ============================================================

function updateHUD() {
  dom.hudScore.textContent = state.score;
  dom.streakCount.textContent = state.streak;
  if (state.streak === 0) {
    dom.hudStreak.classList.remove('active');
  }
}

// ============================================================
// 13. EVENT BINDINGS
// ============================================================

// Start quiz
dom.btnStart.addEventListener('click', () => {
  if (selectedLang) startGame(selectedLang);
});

// Quit button
dom.btnQuit.addEventListener('click', () => {
  if (confirm('Quit game? Your progress will be lost.')) {
    clearInterval(state.timerId);
    state.isQuitting = true;
    showScreen('screen-select');
  }
});

// Retry
dom.btnRetry.addEventListener('click', () => {
  if (selectedLang) startGame(selectedLang);
});

// Home
dom.btnHome.addEventListener('click', () => {
  showScreen('screen-select');
});

// ============================================================
// 14. KEYBOARD SUPPORT
// ============================================================

document.addEventListener('keydown', (e) => {
  if (dom.screenGame.classList.contains('active') && !state.isAnswered) {
    const num = parseInt(e.key);
    if (num >= 1 && num <= 4) {
      const btn = dom.choices[num - 1];
      if (!btn.disabled) btn.click();
    }
  }

  if (e.key === 'Enter') {
    if (dom.screenSelect.classList.contains('active') && !dom.btnStart.disabled) {
      dom.btnStart.click();
    }
  }
});

// ============================================================
// 15. INIT
// ============================================================

const confetti = new ConfettiSystem(dom.confettiCanvas);

// Initial background animation — subtle gradient shift
let gradPhase = 0;
setInterval(() => {
  if (dom.screenSelect.classList.contains('active')) {
    gradPhase += 0.5;
    const hue = 250 + Math.sin(gradPhase * 0.01) * 20;
    const hue2 = 280 + Math.cos(gradPhase * 0.015) * 15;
    dom.body.style.background = `linear-gradient(135deg, hsl(${hue}, 70%, 60%) 0%, hsl(${hue2}, 60%, 50%) 50%, hsl(${hue + 20}, 65%, 55%) 100%)`;
  }
}, 3000);

console.log('🌍 Lingo Challenge loaded! Pick a language and start learning.');
