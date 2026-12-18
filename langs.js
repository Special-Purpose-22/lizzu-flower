// "Lizzu" written in the script each language uses.
// Languages written in the Latin alphabet spell the name "Lizzu".
var NON_LATIN = [
  ["Лиззу", "Russian|Bulgarian|Macedonian|Kazakh|Kyrgyz|Tajik|Mongolian|Tatar|Bashkir|Chuvash|Chechen|Ingush|Avar|Lezgian|Dargwa|Lak|Tabasaran|Kabardian|Adyghe|Abkhaz|Ossetian|Komi|Udmurt|Mari|Erzya|Moksha|Yakut|Tuvan|Buryat|Kalmyk|Khakas|Altai|Nenets|Evenki|Chukchi|Karachay-Balkar|Kumyk|Nogai|Rusyn|Dungan"],
  ["Ліззу", "Ukrainian|Belarusian"],
  ["Лизу", "Serbian"],
  ["Λίζου", "Greek|Pontic Greek"],
  ["ليزو", "Arabic|Egyptian Arabic|Moroccan Arabic|Levantine Arabic|Gulf Arabic|Hassaniya|Pashto"],
  ["لیزو", "Persian|Dari|Hazaragi|Gilaki|Mazandarani|Luri"],
  ["لِزّو", "Urdu|Punjabi (Shahmukhi)|Saraiki|Hindko|Balochi|Brahui|Kashmiri|Balti|Shina|Burushaski|Khowar"],
  ["لِزُو", "Sindhi"],
  ["لىززۇ", "Uyghur"],
  ["لیزوو", "Kurdish (Sorani)"],
  ["ליזו", "Hebrew|Yiddish"],
  ["लिज़्ज़ू", "Hindi"],
  ["लिज्जू", "Marathi|Nepali|Sanskrit|Konkani|Maithili|Bhojpuri|Awadhi|Magahi|Rajasthani|Marwari|Haryanvi|Chhattisgarhi|Dogri|Garhwali|Kumaoni|Bodo|Newari|Tamang|Magar|Gurung|Bundeli|Bagheli"],
  ["লিজ্জু", "Bengali|Assamese|Sylheti|Chittagonian|Bishnupriya Manipuri|Meitei"],
  ["ਲਿੱਜ਼ੂ", "Punjabi (Gurmukhi)"],
  ["લિઝ્ઝુ", "Gujarati|Kutchi"],
  ["லிஸ்ஸு", "Tamil"],
  ["లిజ్జు", "Telugu"],
  ["ಲಿಜ್ಜು", "Kannada|Tulu|Kodava"],
  ["ലിസ്സു", "Malayalam"],
  ["ලිස්සු", "Sinhala"],
  ["ଲିଜ୍ଜୁ", "Odia"],
  ["ลิซซู", "Thai|Isan|Northern Thai|Southern Thai"],
  ["ລິຊຊູ", "Lao"],
  ["លីស៊ូ", "Khmer"],
  ["လစ်ဇူး", "Burmese|Rakhine"],
  ["ལི་ཛུ", "Tibetan|Dzongkha|Ladakhi|Sikkimese"],
  ["ლიზუ", "Georgian|Mingrelian|Svan"],
  ["Լիզու", "Armenian"],
  ["리쭈", "Korean|Jeju"],
  ["リッズ", "Japanese|Okinawan|Ainu"],
  ["莉祖", "Mandarin Chinese|Cantonese|Wu Chinese|Hokkien|Hakka|Gan Chinese|Xiang Chinese"],
  ["ሊዙ", "Amharic|Tigrinya|Tigre|Ge'ez"],
  ["ލިއްޒޫ", "Dhivehi"],
  ["ܠܝܙܘ", "Syriac|Assyrian Neo-Aramaic"],
  ["ᎵᏑ", "Cherokee"],
  ["ᓕᓱ", "Inuktitut|Cree"],
  ["ⵍⵉⵣⵣⵓ", "Tamazight"],
  ["ߟߌߖߎ", "N'Ko"]
];

var LATIN = [
  // Europe
  "English|Spanish|French|German|Italian|Portuguese|Dutch|Swedish|Norwegian|Danish|Finnish|Icelandic|Faroese|Irish|Scottish Gaelic|Welsh|Breton|Cornish|Manx|Basque|Catalan|Galician|Occitan|Corsican|Sardinian|Sicilian|Neapolitan|Venetian|Lombard|Piedmontese|Ligurian|Friulian|Ladin|Romansh|Luxembourgish|West Frisian|Low German|Alemannic|Bavarian|Swabian|Limburgish|Zeelandic|Afrikaans|Polish|Czech|Slovak|Slovenian|Croatian|Bosnian|Montenegrin|Albanian|Romanian|Hungarian|Estonian|Latvian|Lithuanian|Maltese|Turkish|Azerbaijani|Kashubian|Silesian|Upper Sorbian|Lower Sorbian|Aromanian|Asturian|Aragonese|Extremaduran|Mirandese|Leonese|Walloon|Picard|Norman|Franco-Provençal|Gascon|Scots|Latin|Esperanto|Interlingua|Ido|Volapük|Võro|Livonian|Karelian|Veps|Northern Sami|Lule Sami|Southern Sami|Inari Sami|Skolt Sami|Kven|Meänkieli|Greenlandic|Samogitian|Latgalian|Gagauz|Crimean Tatar|Romani|Ladino|Istriot|Emilian|Romagnol|Jèrriais|Guernésiais|Elfdalian|Gutnish|Scanian|Saterland Frisian|North Frisian|Pennsylvania Dutch|Plautdietsch|Cimbrian|Mòcheno|Turkmen|Uzbek|Karakalpak|Kurdish (Kurmanji)|Zazaki",
  // Africa
  "Swahili|Hausa|Yoruba|Igbo|Zulu|Xhosa|Sotho|Tswana|Tsonga|Venda|Swazi|Ndebele|Northern Sotho|Shona|Chichewa|Kinyarwanda|Kirundi|Luganda|Lingala|Kikongo|Tshiluba|Somali|Oromo|Afar|Wolof|Fula|Bambara|Mandinka|Soninke|Serer|Dyula|Mossi|Ewe|Twi|Fante|Ga|Dagbani|Dagaare|Gonja|Kanuri|Tiv|Ibibio|Efik|Edo|Urhobo|Ijaw|Nupe|Igala|Idoma|Ebira|Itsekiri|Isoko|Fon|Bariba|Dendi|Zarma|Songhai|Tamasheq|Kabyle|Riffian|Sango|Fang|Ewondo|Duala|Bassa|Bamum|Bulu|Medumba|Ghomala|Kom|Lamnso|Makaa|Umbundu|Kimbundu|Chokwe|Kwanyama|Ndonga|Herero|Nama|Lozi|Bemba|Tonga|Tumbuka|Yao|Lomwe|Makhuwa|Sena|Ndau|Tswa|Chopi|Ronga|Kalanga|Nambya|Kikuyu|Kamba|Luo|Luhya|Kalenjin|Meru|Embu|Gusii|Maasai|Turkana|Samburu|Pokot|Taita|Giryama|Sukuma|Nyamwezi|Chaga|Haya|Gogo|Hehe|Makonde|Nyakyusa|Bena|Luguru|Zaramo|Iraqw|Datooga|Hadza|Sandawe|Acholi|Lango|Alur|Lugbara|Teso|Karamojong|Runyankole|Rukiga|Runyoro|Rutooro|Lusoga|Lumasaba|Dinka|Nuer|Shilluk|Bari|Zande|Malagasy|Comorian|Seychellois Creole|Mauritian Creole|Réunion Creole|Cape Verdean Creole|Krio|Nigerian Pidgin|Cameroonian Pidgin|Kituba|Mongo|Tetela|Lega|Nande|Shi|Bembe|Luba-Katanga|Lunda|Luvale|Kaonde|Lala|Lamba|Nsenga|Sidamo|Wolaytta|Hadiyya|Gamo|Kafa|Saho|Beja|Nobiin|Fur|Zaghawa|Masalit|Maba|Sara|Ngambay|Kanembu|Tedaga|Dazaga|Mende|Temne|Limba|Kono|Kissi|Loma|Kpelle|Vai|Grebo|Kru|Gola|Dan|Guro|Baoulé|Bété|Senufo|Anyin|Attié|Abé|Dida|Kabiye|Tem|Gurma|Konkomba|Bissa|Lobi|Bobo|Bwamu|Dogon|Bozo|Susu|Pular|Balanta|Manjak|Papel|Jola|Bijago",
  "Berom|Tarok|Jukun|Angas|Mwaghavul|Goemai|Bura|Margi|Kamwe|Bachama|Mumuye|Chamba|Gbagyi|Kambari|Eggon|Alago|Mada|Rindre|Khana|Gokana|Eleme|Ikwerre|Ekpeye|Kalabari|Nembe|Okrika|Obolo|Oron|Anaang|Ejagham|Bekwarra|Yala|Ukwuani|Esan|Etsako|Okpe|Fe'fe'|Yemba|Ngiemboon|Mungaka|Bafut|Meta'|Oku|Babanki|Aghem|Limbum|Yamba|Mambila|Vute|Gbaya|Mundang|Tupuri|Masana|Musgu|Kotoko|Mafa|Giziga|Mofu|Kapsiki|Fali|Daba|Basaa|Bafia|Yambasa|Eton|Bakoko|Bakweri|Oroko|Kenyang|Akoose",
  // Asia
  "Indonesian|Malay|Javanese|Sundanese|Madurese|Minangkabau|Acehnese|Balinese|Buginese|Makassarese|Banjarese|Betawi|Sasak|Batak Toba|Batak Karo|Nias|Mentawai|Ngaju|Iban|Kadazan|Dusun|Bajau|Tausug|Tetum|Tagalog|Cebuano|Ilocano|Hiligaynon|Waray|Bikol|Kapampangan|Pangasinan|Maranao|Maguindanao|Chavacano|Kinaray-a|Ivatan|Ibanag|Ifugao|Kalinga|Vietnamese|Hmong|Zhuang|Khasi|Mizo|Garo|Kokborok|Nagamese|Ao|Angami|Sumi|Lotha|Konyak|Karbi|Nyishi|Adi|Apatani|Mising|Toraja|Mandar|Gorontalo|Minahasan|Sangir|Ternate|Tidore|Ambonese Malay|Kei|Tanimbar|Kambera|Manggarai|Ngada|Sikka|Lamaholot|Rotinese|Savu|Dawan|Kemak|Mambai|Makasae|Fataluku|Bunak|Galoli|Aklanon|Capiznon|Romblomanon|Masbateño|Surigaonon|Butuanon|Cuyonon|Tagbanwa|Palawano|Hanunoo|Buhid|Yakan|Sama|Subanen|T'boli|Blaan|Manobo|Bagobo|Mandaya|Mansaka|Kalagan|Higaonon|Bukidnon|Tiruray|Itawis|Gaddang|Isneg|Kankanaey|Bontoc|Ibaloi|Sambal|Bolinao|Ilongot|Casiguran Agta",
  // Pacific & Australia
  "Hawaiian|Māori|Samoan|Tongan|Fijian|Tahitian|Rarotongan|Niuean|Tokelauan|Tuvaluan|Marshallese|Chamorro|Palauan|Chuukese|Pohnpeian|Kosraean|Yapese|Kiribati|Nauruan|Rapa Nui|Marquesan|Tuamotuan|Mangarevan|Wallisian|Futunan|Rotuman|Bislama|Tok Pisin|Hiri Motu|Pijin|Motu|Enga|Melpa|Huli|Kuanua|Kâte|Yabem|Drehu|Nengone|Paicî|Ajië|Carolinian|Ulithian|Woleaian|Mokilese|Pingelapese|Kapingamarangi|Nukuoro|Moriori|Norfuk|Pitkern|Warlpiri|Arrernte|Pitjantjatjara|Yolŋu Matha|Kala Lagaw Ya|Tiwi|Noongar|Wiradjuri|Kriol|Torres Strait Creole|Gamilaraay|Guugu Yimithirr|Kuku Yalanji|Murrinh-patha|Anindilyakwa|Burarra|Kunwinjku|Luritja|Walmajarri|Yindjibarndi|Dhuwal|Meriam Mir",
  "Kuman|Wahgi|Kewa|Wiru|Foe|Fasu|Duna|Ipili|Angal|Imbongu|Umbu-Ungu|Golin|Sinasina|Dom|Gahuku|Benabena|Kamano|Yagaria|Fore|Gadsup|Tairora|Awa|Usarufa|Binumarien|Agarabi|Kanite|Keyagana|Siane|Gimi|Nakanai|Kove|Bola|Kaliai|Mengen|Baining|Sulka|Tigak|Tungag|Kara|Nalik|Madak|Patpatar|Ramoaaina|Halia|Tinputz|Teop|Nasioi|Buin|Siwai|Rotokas|Manam|Takia|Amele|Waskia|Adzera|Bukawa|Tami|Numbami|Mape|Kovai|Selepet|Nabak|Timbe|Kube|Ono|Suau|Dobu|Kiriwina|Misima|Tawala|Wedau|Mekeo|Roro|Kuni|Toaripi|Orokolo|Kiwai|Gogodala|Bine|Gizra|Suki|Yonggom|Telefol|Oksapmin|Mian|Abau|Kwoma|Iatmul|Abelam|Boiken|Sawos|Yimas|Alamblak|Arapesh|Olo|Au|Wom|Urat|Kwanga|Mehek|Namia",
  "Kwaio|Kwara'ae|Lau|To'abaita|'Are'are|Sa'a|Arosi|Bauro|Kahua|Ghari|Talise|Birao|Lengo|Gela|Bugotu|Cheke Holo|Zabana|Roviana|Marovo|Kusaghe|Ughele|Babatana|Varisi|Vaghua|Lavukaleve|Bilua|Touo|Savosavo|Natügu|Äiwoo|Tikopia|Rennellese|Sikaiana|Ontong Java|Mota|Mwotlap|Lo-Toga|Hiw|Vurës|Nume|Lakon|Sakao|Tolomako|Tangoa|Araki|Tamambo|Raga|Apma|Sa|Ske|Sowa|North Ambrym|Paamese|Lonwolwol|Lewo|Namakura|Nakanamanga|South Efate|Sie|Lenakel|Kwamera|Whitesands|Southwest Tanna|Anejom̃|Futuna-Aniwa|Mele-Fila|Emae|Uripiv|Big Nambas|Neve'ei|Ninde|Naman|Avava|Nese|Unua",
  // Americas
  "Quechua|Aymara|Guaraní|Nahuatl|Yucatec Maya|K'iche'|Kaqchikel|Mam|Q'eqchi'|Tzotzil|Tzeltal|Ch'ol|Q'anjob'al|Ixil|Tz'utujil|Poqomchi'|Achi|Mixtec|Zapotec|Otomi|Mazahua|Purépecha|Totonac|Huastec|Mazatec|Chinantec|Mixe|Zoque|Tlapanec|Amuzgo|Triqui|Huichol|Cora|Tarahumara|Yaqui|Mayo|Seri|Tepehuán|Navajo|Hopi|Zuni|Lakota|Dakota|Ojibwe|Blackfoot|Cheyenne|Arapaho|Crow|Shoshone|Comanche|Ute|Paiute|Apache|Tohono O'odham|Choctaw|Chickasaw|Muscogee|Mohawk|Oneida|Onondaga|Cayuga|Seneca|Tuscarora|Mi'kmaq|Maliseet|Passamaquoddy|Abenaki|Innu|Tlingit|Haida|Tsimshian|Nisga'a|Gitxsan|Kwak'wala|Nuu-chah-nulth|Halkomelem|Squamish|Lushootseed|Yup'ik|Iñupiaq|Aleut|Gwich'in|Dene Suline|Tłı̨chǫ|Slavey|Carrier|Tsilhqot'in|Secwepemctsín|Nlaka'pamuctsin|Okanagan|Ktunaxa|Michif|Haitian Creole|Jamaican Patois|Papiamento|Sranan Tongo|Saramaccan|Garifuna|Miskito|Bribri|Cabécar|Ngäbere|Guna|Emberá|Wayuu|Nasa Yuwe|Arhuaco|Kogi|Tikuna|Shuar|Achuar|Awajún|Shipibo|Asháninka|Matsigenka|Yanesha|Kichwa|Waorani|Cofán|Tsáchila|Mapudungun|Wichí|Toba Qom|Mocoví|Pilagá|Nivaclé|Ayoreo|Chiquitano|Guarayu|Mojeño|Tacana|Cavineña|Yanomami|Warao|Pemon|Kali'na|Lokono|Wapishana|Macushi|Nheengatu|Kaingang|Xavante|Terena|Guajajara|Munduruku|Kayapó|Karajá|Tukano|Baniwa|Sateré-Mawé|Xerente|Pataxó|Bororo|Kadiwéu|Kuikuro|Kamayurá|Wayana|Tiriyó|Aluku|Ndyuka|Kwinti|Palikur|Belizean Kriol|Bajan|Trinidadian Creole|Guyanese Creole|Antillean Creole|Louisiana Creole|Gullah|Bahamian Creole|San Andrés Creole|Mayangna|Rama|Pech|Tol|Lenca|Ch'orti'|Mopan|Itza'|Lacandon|Chontal|Popoluca|Chatino|Cuicatec|Tojolabal|Chuj|Jakaltek|Akatek|Awakatek|Sakapultek|Sipakapense|Uspantek|Poqomam"
].join("|");

var LANGS = (function () {
  var seen = {}, out = [];
  function add(name, text) {
    if (!name || seen[name]) return;
    seen[name] = 1;
    out.push({ n: name, t: text });
  }
  NON_LATIN.forEach(function (g) { g[1].split("|").forEach(function (n) { add(n, g[0]); }); });
  LATIN.split("|").forEach(function (n) { add(n, "Lizzu"); });
  return out;
})();
if (typeof module !== "undefined") module.exports = LANGS;
