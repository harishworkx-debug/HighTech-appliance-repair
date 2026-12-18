export interface DirectoryCity {
  slug: string;
  name: string;
  url: string;
}

export interface LocationGroup {
  slug: string;
  label: string;
  range: string;
  cities: DirectoryCity[];
}

const RAW_SUBDOMAINS: string[] = [
  'josephine-texas', 'van-alstyne-texas', 'gunter-texas', 'blue-ridge-texas', 'nevada-texas',
  'lavon-texas', 'pilot-point-texas', 'aubrey-texas', 'farmersville-texas', 'caddo-mills-texas',
  'sanger-texas', 'krum-texas', 'ponder-texas', 'justin-texas', 'argyle-texas',
  'haslet-texas', 'godley-texas', 'joshua-texas', 'venus-texas', 'alvarado-texas',
  'waller-texas', 'hempstead-texas', 'brookshire-texas', 'bastrop-texas', 'elgin-texas',
  'decatur-texas', 'whitesboro-texas', 'pottsboro-texas', 'liberty-hill-texas', 'jarrell-texas',
  'florence-texas', 'dripping-springs-texas', 'lockhart-texas', 'salado-texas', 'granbury-texas',
  'fredericksburg-texas', 'marble-falls-texas', 'burnet-texas', 'andrews-texas', 'fort-stockton-texas',
  'westlake-florida', 'minneola-florida', 'mascotte-florida', 'montverde-florida', 'howey-in-the-hills-florida',
  'mount-dora-florida', 'umatilla-florida', 'fruitland-park-florida', 'bushnell-florida', 'brooksville-florida',
  'dade-city-florida', 'lake-alfred-florida', 'polk-city-florida', 'dundee-florida', 'lake-hamilton-florida',
  'green-cove-springs-florida', 'fernandina-beach-florida', 'callahan-florida', 'hilliard-florida', 'macclenny-florida',
  'hoschton-georgia', 'braselton-georgia', 'jefferson-georgia', 'auburn-georgia', 'statham-georgia',
  'commerce-georgia', 'dawsonville-georgia', 'cumming-georgia', 'ball-ground-georgia', 'tyrone-georgia',
  'senoia-georgia', 'locust-grove-georgia', 'hampton-georgia', 'social-circle-georgia', 'madison-georgia',
  'triana-alabama', 'owens-cross-roads-alabama', 'new-hope-alabama', 'hartselle-alabama', 'priceville-alabama',
  'spanish-fort-alabama', 'loxley-alabama', 'robertsdale-alabama', 'summerdale-alabama', 'pike-road-alabama',
  'wetumpka-alabama', 'chelsea-alabama', 'tega-cay-south-carolina', 'clover-south-carolina', 'york-south-carolina',
  'lancaster-south-carolina', 'travelers-rest-south-carolina', 'fountain-inn-south-carolina', 'duncan-south-carolina', 'lyman-south-carolina',
  'moncks-corner-south-carolina', 'hardeeville-south-carolina', 'ridgeland-south-carolina', 'surfside-beach-south-carolina',
  'marvin-north-carolina', 'weddington-north-carolina', 'wesley-chapel-north-carolina', 'stallings-north-carolina', 'midland-north-carolina',
  'locust-north-carolina', 'davidson-north-carolina', 'angier-north-carolina', 'lillington-north-carolina', 'benson-north-carolina',
  'wendell-north-carolina', 'zebulon-north-carolina', 'rolesville-north-carolina', 'youngsville-north-carolina', 'pittsboro-north-carolina',
  'fairview-tennessee', "thompson's-station-tennessee", 'nolensville-tennessee', 'pleasant-view-tennessee', 'greenbrier-tennessee',
  'white-house-tennessee', 'portland-tennessee', 'watertown-tennessee', 'lakeland-tennessee', 'oakland-tennessee',
  'arlington-tennessee', 'kingston-springs-tennessee', 'pea-ridge-arkansas', 'cave-springs-arkansas', 'elm-springs-arkansas',
  'gentry-arkansas', 'prairie-grove-arkansas', 'farmington-arkansas', 'lowell-arkansas', 'gravette-arkansas',
  'piedmont-oklahoma', 'coweta-oklahoma', 'glenpool-oklahoma', 'collinsville-oklahoma', 'skiatook-oklahoma',
  'blanchard-oklahoma', 'tuttle-oklahoma', 'newcastle-oklahoma', 'guthrie-oklahoma', 'wright-city-missouri',
  'troy-missouri', 'moscow-mills-missouri', 'willard-missouri', 'rogersville-missouri', 'battlefield-missouri',
  'kearney-missouri', 'smithville-missouri', 'platte-city-missouri', 'pleasant-hill-missouri', 'peculiar-missouri',
  'excelsior-springs-missouri', 'hutchinson-minnesota', 'alexandria-minnesota', 'monticello-minnesota', 'big-lake-minnesota',
  'buffalo-minnesota', 'albertville-minnesota', 'delano-minnesota', 'waconia-minnesota', 'jordan-minnesota',
  'belle-plaine-minnesota', 'new-prague-minnesota', 'cannon-falls-minnesota', 'red-wing-minnesota', 'baxter-minnesota',
  'brainerd-minnesota', 'little-falls-minnesota', 'st.-joseph-minnesota', 'fergus-falls-minnesota', 'detroit-lakes-minnesota',
  'bemidji-minnesota', 'grand-rapids-minnesota', 'hibbing-minnesota', 'cloquet-minnesota', 'thief-river-falls-minnesota',
  'new-ulm-minnesota', 'baraboo-wisconsin', 'platteville-wisconsin', 'rice-lake-wisconsin', 'reedsburg-wisconsin',
  'portage-wisconsin', 'prairie-du-sac-wisconsin', 'waunakee-wisconsin', 'deforest-wisconsin', 'oregon-wisconsin',
  'stoughton-wisconsin', 'mount-horeb-wisconsin', 'mcfarland-wisconsin', 'lake-mills-wisconsin', 'fort-atkinson-wisconsin',
  'delavan-wisconsin', 'lake-geneva-wisconsin', 'burlington-wisconsin', 'hartford-wisconsin', 'plymouth-wisconsin',
  'kaukauna-wisconsin', 'shawano-wisconsin', 'rhinelander-wisconsin', 'chippewa-falls-wisconsin', 'hudson-wisconsin',
  'new-richmond-wisconsin', 'houghton-michigan', 'hancock-michigan', 'cadillac-michigan', 'petoskey-michigan',
  'charlevoix-michigan', 'gaylord-michigan', 'traverse-city-michigan', 'alpena-michigan', 'escanaba-michigan',
  'sault-ste.-marie-michigan', 'ludington-michigan', 'big-rapids-michigan', 'owosso-michigan', 'howell-michigan',
  'brighton-michigan', 'fenton-michigan', 'grand-ledge-michigan', 'zeeland-michigan', 'grand-haven-michigan',
  'south-haven-michigan', 'coldwater-michigan', 'hillsdale-michigan', 'tecumseh-michigan', 'chelsea-michigan',
  'saline-michigan', 'norwalk-iowa', 'indianola-iowa', 'grimes-iowa', 'adel-iowa',
  'pella-iowa', 'oskaloosa-iowa', 'decorah-iowa', 'spencer-iowa', 'storm-lake-iowa',
  'le-mars-iowa', 'carroll-iowa', 'boone-iowa', 'hampshire-illinois', 'pingree-grove-illinois',
  'sugar-grove-illinois', 'plano-illinois', 'minooka-illinois', 'channahon-illinois', 'manhattan-illinois',
  'morris-illinois', 'princeton-illinois', 'dixon-illinois', 'genoa-illinois', 'rochelle-illinois',
  'whitestown-indiana', 'pittsboro-indiana', 'lebanon-indiana', 'bargersville-indiana', 'danville-indiana',
  'mccordsville-indiana', 'fortville-indiana', 'pendleton-indiana', 'tipton-indiana', 'cicero-indiana',
  'edinburgh-indiana', 'nashville-indiana', 'johnstown-ohio', 'pataskala-ohio', 'sunbury-ohio',
  'galena-ohio', 'plain-city-ohio', 'canal-winchester-ohio', 'ashville-ohio', 'chardon-ohio',
  'bellefontaine-ohio', 'marietta-ohio', 'granville-ohio', 'circleville-ohio', 'urbana-ohio',
  'wilmington-ohio', 'waynesville-ohio', 'tipp-city-ohio', 'orrville-ohio', 'millersburg-ohio',
  'coshocton-ohio', 'cambridge-ohio', 'gretna-nebraska', 'blair-nebraska', 'waverly-nebraska',
  'seward-nebraska', 'york-nebraska', 'crete-nebraska', 'wayne-nebraska', 'holdrege-nebraska',
  'watford-city-north-dakota', 'jamestown-north-dakota', 'devils-lake-north-dakota', 'wahpeton-north-dakota', 'valley-city-north-dakota',
  'grafton-north-dakota', 'stanley-north-dakota', 'tioga-north-dakota', 'brandon-south-dakota', 'harrisburg-south-dakota',
  'tea-south-dakota', 'mitchell-south-dakota', 'yankton-south-dakota', 'pierre-south-dakota', 'spearfish-south-dakota',
  'huron-south-dakota', 'lititz-pennsylvania', 'bloomsburg-pennsylvania', 'lewisburg-pennsylvania', 'ephrata-pennsylvania',
  'manheim-pennsylvania', 'elizabethtown-pennsylvania', 'mount-joy-pennsylvania', 'columbia-pennsylvania', 'hanover-pennsylvania',
  'gettysburg-pennsylvania', 'shippensburg-pennsylvania', 'mechanicsburg-pennsylvania', 'hummelstown-pennsylvania', 'pottsville-pennsylvania',
  'jim-thorpe-pennsylvania', 'stroudsburg-pennsylvania', 'east-stroudsburg-pennsylvania', 'honesdale-pennsylvania', 'wellsboro-pennsylvania',
  'lock-haven-pennsylvania', 'bellefonte-pennsylvania', 'selinsgrove-pennsylvania', 'danville-pennsylvania', 'doylestown-pennsylvania',
  'kutztown-pennsylvania', 'canandaigua-new-york', 'geneva-new-york', 'ballston-spa-new-york', 'mechanicville-new-york',
  'glens-falls-new-york', 'hudson-falls-new-york', 'cooperstown-new-york', 'oneonta-new-york', 'cortland-new-york',
  'corning-new-york', 'hornell-new-york', 'penn-yan-new-york', 'oswego-new-york', 'fulton-new-york',
  'oneida-new-york', 'herkimer-new-york', 'gloversville-new-york', 'amsterdam-new-york', 'hudson-new-york',
  'new-paltz-new-york', 'beacon-new-york', 'saugerties-new-york', 'potsdam-new-york', 'massena-new-york',
  'saranac-lake-new-york', 'montpelier-vermont', 'barre-vermont', 'st.-albans-vermont', 'middlebury-vermont',
  'bennington-vermont', 'brattleboro-vermont', 'rutland-vermont', 'st.-johnsbury-vermont', 'laconia-new-hampshire',
  'claremont-new-hampshire', 'lebanon-new-hampshire', 'plymouth-new-hampshire', 'littleton-new-hampshire', 'waterville-maine',
  'bath-maine', 'belfast-maine', 'presque-isle-maine', 'caribou-maine', 'ellsworth-maine',
  'greenfield-massachusetts', 'cottonwood-arizona', 'camp-verde-arizona', 'payson-arizona', 'sedona-arizona',
  'clarkdale-arizona', 'chino-valley-arizona', 'show-low-arizona', 'snowflake-arizona', 'eloy-arizona',
  'coolidge-arizona', 'wickenburg-arizona', 'benson-arizona', 'douglas-arizona', 'safford-arizona',
  'globe-arizona', 'boulder-city-nevada', 'winnemucca-nevada', 'fallon-nevada', 'yerington-nevada',
  'ely-nevada', 'lovelock-nevada', 'ivins-utah', 'santa-clara-utah', 'la-verkin-utah',
  'enoch-utah', 'hyrum-utah', 'smithfield-utah', 'providence-utah', 'nibley-utah',
  'heber-city-utah', 'midway-utah', 'grantsville-utah', 'nephi-utah', 'richfield-utah',
  'vernal-utah', 'price-utah', 'bernalillo-new-mexico', 'los-lunas-new-mexico', 'belen-new-mexico',
  'corrales-new-mexico', 'socorro-new-mexico', 'silver-city-new-mexico', 'deming-new-mexico', 'artesia-new-mexico',
  'johnstown-colorado', 'milliken-colorado', 'firestone-colorado', 'frederick-colorado', 'dacono-colorado',
  'berthoud-colorado', 'wellington-colorado', 'severance-colorado', 'eaton-colorado', 'fort-lupton-colorado',
  'monument-colorado', 'woodland-park-colorado', 'salida-colorado', 'rifle-colorado', 'glenwood-springs-colorado',
  'star-idaho', 'middleton-idaho', 'emmett-idaho', 'mountain-home-idaho', 'rathdrum-idaho',
  'hayden-idaho', 'sandpoint-idaho', 'rigby-idaho', 'shelley-idaho', 'burley-idaho',
  'jerome-idaho', 'blackfoot-idaho', 'escalon-california', 'ripon-california', 'waterford-california',
  'kingsburg-california', 'exeter-california', 'lindsay-california', 'coalinga-california', 'california-city-california',
  'blythe-california', 'holtville-california', 'whitefish-montana', 'polson-montana', 'columbia-falls-montana',
  'belgrade-montana', 'livingston-montana', 'hamilton-montana', 'lewistown-montana', 'sidney-montana',
  'laurel-montana', 'havre-montana', 'riverton-wyoming', 'lander-wyoming', 'rawlins-wyoming',
  'evanston-wyoming', 'cody-wyoming', 'douglas-wyoming', 'powell-wyoming', 'torrington-wyoming',
  'shelbyville-kentucky', 'la-grange-kentucky', 'crestwood-kentucky', 'shepherdsville-kentucky', 'bardstown-kentucky',
  'lawrenceburg-kentucky', 'versailles-kentucky', 'berea-kentucky', 'purcellville-virginia', 'warrenton-virginia',
  'front-royal-virginia', 'strasburg-virginia', 'luray-virginia', 'ashland-virginia', 'abingdon-virginia',
  'ranson-west-virginia', 'charles-town-west-virginia', 'shepherdstown-west-virginia', 'elkins-west-virginia', 'lewisburg-west-virginia',
  'buckhannon-west-virginia',
];

function formatCityName(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const ALL_DIRECTORY_CITIES: DirectoryCity[] = RAW_SUBDOMAINS.map((slug) => ({
  slug,
  name: formatCityName(slug),
  url: `https://${slug}.refrigeratorrepair.pro/`,
})).sort((a, b) => a.name.localeCompare(b.name));

const GROUP_DEFS: { slug: string; label: string; range: string; letters: string[] }[] = [
  { slug: 'a-b', label: 'Cities A–B', range: 'A – B', letters: ['A', 'B'] },
  { slug: 'c-d', label: 'Cities C–D', range: 'C – D', letters: ['C', 'D'] },
  { slug: 'e-g', label: 'Cities E–G', range: 'E – G', letters: ['E', 'F', 'G'] },
  { slug: 'h-k', label: 'Cities H–K', range: 'H – K', letters: ['H', 'I', 'J', 'K'] },
  { slug: 'l-m', label: 'Cities L–M', range: 'L – M', letters: ['L', 'M'] },
  { slug: 'n-p', label: 'Cities N–P', range: 'N – P', letters: ['N', 'O', 'P'] },
  { slug: 'r-s', label: 'Cities R–S', range: 'R – S', letters: ['R', 'S'] },
  { slug: 't-z', label: 'Cities T–Z', range: 'T – Z', letters: ['T', 'U', 'V', 'W', 'X', 'Y', 'Z'] },
];

export const LOCATION_GROUPS: LocationGroup[] = GROUP_DEFS.map((g) => ({
  slug: g.slug,
  label: g.label,
  range: g.range,
  cities: ALL_DIRECTORY_CITIES.filter((c) =>
    g.letters.includes(c.name.charAt(0).toUpperCase())
  ),
}));
