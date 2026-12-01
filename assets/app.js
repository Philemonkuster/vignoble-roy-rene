// =========================================================
// Vignoble du Roy René · interactions (sans dépendance)
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Nos vins ----------
// Données reprises de la boutique en ligne (48 références).
// n = nom, p = prix, c = couleur, a = appellation, v = volume, d = degré, g = cépages,
// b = bio, t = description, acc = accords, srv = service, cat = onglet, u = page boutique
// Photo : assets/img/vins/<id>.webp
const WINES = [{"id":173,"n":"Florie Rosé","p":7.6,"c":"Rosé","a":"IGP Méditerranée","v":"75 cl","d":"12,5% vol","g":["Caladoc","Cinsault","Grenache","Syrah"],"b":false,"t":"Vin rosé aux reflets très pâles, au nez délicat, se dévoilant sur des notes gourmandes de fruits frais.","acc":"C’est un rosé de plein air, idéal notamment avec les grillades ou à déguster sur des salades","srv":"8°C","cat":"roses","u":"florie-rose-igp-mediterranee"},{"id":240,"n":"Marseilla","p":8.6,"c":"Rosé","a":"IGP Méditerranée","v":"75 cl","d":"12,5% vol","g":["Cabernet Sauvignon","Caladoc","Muscat"],"b":true,"t":"Robe d’un rose tendre aux reflets francs qui séduit d’emblée le regard. Le nez, à la fois intense et expressif, s’ouvre sur de délicats arômes de fruits rouges.","acc":"Très agréable à l’apéritif, vous l’apprécierez également sur une cuisine légère ou exotique","srv":"","cat":"roses","u":"marseilla-igp-mediterranee"},{"id":241,"n":"Terre de Passion","p":9.0,"c":"Rosé","a":"IGP Méditerranée","v":"75 cl","d":"12,5% vol","g":["Alphonse Lavallée","Cabernet Sauvignon","Caladoc","Grenache Noir","Syrah"],"b":true,"t":"Vin à la robe rose très pâle. Son nez est très élégant et dévoile des notes gourmandes de fruits tels que la nectarine et l’ananas.","acc":"A déguster sur un poisson grillé, des légumes de Provence ou encore une salade A servir entre 10 et 12°C","srv":"","cat":"roses","u":"terre-de-passion-igp-mediterranee"},{"id":222,"n":"Ma Terre Rosé","p":9.4,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Cabernet Sauvignon","Cinsault","Grenache","Syrah"],"b":false,"t":"Ce vin présente une très belle robe au jolis reflets. Son nez est d’une belle expression, s’ouvrant sur d’agréables notes d’agrumes et une pointe minérale.","acc":"Idéal sur une cuisine provençale, des grillades ou simplement en apéritif","srv":"10°C","cat":"roses","u":"ma-terre-rose-aop-coteaux-daix-en-provence"},{"id":258,"n":"Le Rosé Autrement","p":11.3,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Les cépages Grenache Syrah et Cabernet Sauvignon font de ce rosé gastronomique, opulent et flatteur, le compagnon privilégié de vos mets les plus délicats : Volailles…","acc":"Nous vous conseillons, afin d’apprécier toutes les saveurs inédites et mystérieuses de ce rosé, de le déguster chambré…","srv":"","cat":"roses","u":"le-rose-autrement-aop-coteaux-daix-en-provence"},{"id":233,"n":"Domaine San Peyre Rosé","p":11.4,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Grenache","Syrah"],"b":false,"t":"Ce vin, à la robe rose pâle, dévoile un nez intense aux arômes de fruits rouges.","acc":"Idéal sur un poisson grillé, des légumes au parfum de garrigue ou un dessert fruité. Excellent également à l’apéritif","srv":"","cat":"roses","u":"domaine-san-peyre-rose-aop-coteaux-daix-en-provence"},{"id":225,"n":"Opale","p":11.4,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Cinsault","Grenache","Syrah"],"b":false,"t":"Le vin possède une robe rose très pâle aux nuances saumon clair. Le nez est très expressif et fruité. Il développe de subtils arômes de fruits jaunes et rouges.","acc":"Un vrai rosé gastronomique, idéal sur un apéritif dinatoire, des viandes finement cuisinées ou des poissons fins","srv":"11°C","cat":"roses","u":"opale-aop-coteaux-daix-en-provence"},{"id":236,"n":"Terre d'Aixpressions Rosé","p":11.5,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Cabernet Sauvignon","Cinsault","Grenache Noir","Syrah","Vermentino"],"b":true,"t":"D’une jolie couleur rose pâle aux nuances saumon clair, ce rosé, tout en finesse, s’ouvre à l’aération sur des notes gourmandes de fruits frais.","acc":"A déguster sur un poisson grillé, des crustacés ou un dessert glacé","srv":"10°C","cat":"roses","u":"terre-daixpressions-rose-aop-coteaux-daix-en-provence"},{"id":230,"n":"Château de Libran Rosé","p":11.8,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Cinsault","Grenache","Syrah"],"b":false,"t":"Ce vin possède une jolie robe saumonée aux nuances claires. Le nez exprime des notes de d’agrumes et de quelques fruits exotiques.","acc":"Idéal sur les plats aux senteurs de garrigue, ou des poissons fins","srv":"","cat":"roses","u":"chateau-de-libran-rose-aop-coteaux-daix-en-provence"},{"id":175,"n":"Florie Rouge","p":7.6,"c":"Rouge","a":"IGP Méditerranée","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Caladoc","Grenache","Syrah"],"b":false,"t":"Sa robe est franche aux nuances grenat. Le nez s’ouvre à l’aération sur des notes de fruits rouges et la bouche légère et fruitée laisse une agréable longueur.","acc":"Excellent compagnon des repas quotidiens, des pique-niques ou des grillades","srv":"","cat":"rouges","u":"florie-rouge-igp-mediterranee"},{"id":223,"n":"Ma Terre Rouge","p":9.4,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Le nez est frais, évocateur de fruits et gourmand. La bouche est ronde en attaque, sur laquelle viennent s’ajouter quelques notes de fruits noirs et rouges sur sa…","acc":"Excellent sur des viandes en sauce ou des fromages au lait de chèvre ou de brebis","srv":"","cat":"rouges","u":"223"},{"id":234,"n":"Domaine San Peyre Rouge","p":11.4,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Sa robe est profonde et intense au nuances d’encre. Le nez subtil s’ouvre à l’aération sur des arômes de baies rouges et noires qui se mêlent à des notes de framboise.","acc":"Idéal sur des plats aux senteurs de garrigue ou des fromages à pâte dure comme le parmesan","srv":"","cat":"rouges","u":"domaine-san-peyre-rouge-aop-coteaux-daix-en-provence"},{"id":238,"n":"Terre d'Aixpressions Rouge","p":11.5,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Mourvèdre","Syrah"],"b":true,"t":"Ce vin possède une robe de belle intensité aux reflets violacés et son nez s’ouvre sur des notes de fruits rouges comme la cerise noire.","acc":"Idéal sur du poisson à chair blanche mais également légèrement rafraîchi sur un dessert fruité","srv":"","cat":"rouges","u":"terre-daixpressions-rouge-aop-coteaux-daix-en-provence"},{"id":227,"n":"Rubis","p":11.8,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Sa robe est profonde, aux jolis reflets de rubis. Son nez est de belle expression, dévoilant de délicats arômes de petits fruits rouges, comme la fraise Sa bouche est…","acc":"Idéal sur des viandes rouges ou un plateau de fromages affinés","srv":"","cat":"rouges","u":"rubis-aop-coteaux-daix-en-provence"},{"id":231,"n":"Château de Libran Rouge","p":12.5,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Ce vin a une robe profonde et intense. Le nez, élégant et fin, s’intensifie à l’aération pour révéler quelques notes fruitées qui se mêlent à des arômes d’épices douces.","acc":"Idéal sur des viandes de caractère ou un plateau de fromages affinés.","srv":"","cat":"rouges","u":"chateau-de-libran-rouge-aop-coteaux-daix-en-provence"},{"id":170,"n":"Florie Blanc","p":7.6,"c":"Blanc","a":"IGP Méditerranée","v":"75 cl","d":"12,5% vol","g":[],"b":false,"t":"Jolie robe aux reflets d’argent. Son nez est élégant et très aromatique, s’ouvrant sur quelques notes de fruits exotiques et de fleur de rose.","acc":"Désaltérant, il peut se déguster sur des poissons grillés, des plats végétariens ou en apéritif … Sous la tonnelle…","srv":"8°C","cat":"blancs","u":"florie-blanc-igp-mediterranee"},{"id":195,"n":"Ma Terre Blanc","p":9.4,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Grenache blanc","Sauvignon","Vermentino"],"b":false,"t":"Ce vin montre une jolie robe franche, aux reflets verdoyants. Son nez est d’une belle intensité, s’ouvrant sur des notes d’agrumes et une pointe de minéralité.","acc":"Excellent compagnon de poissons grillés ou de plats à base de fromage","srv":"8°C","cat":"blancs","u":"ma-terre-blanc-aop-coteaux-daix-en-provence"},{"id":229,"n":"Eclat","p":11.2,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Grenache blanc","Sauvignon","Vermentino"],"b":false,"t":"Ce vin à la robe dorée présente un nez expressif alliant la subtilité d’un fond vanillé et le parfum de fruits à chair blanche.Rond et gourmand, il dévoile des arômes…","acc":"Excellent sur une viande blanche en sauce, mais il trouve également sa plénitude sur un plateau de fromages affinés","srv":"11°C","cat":"blancs","u":"eclat-aop-coteaux-daix-en-provence"},{"id":235,"n":"Terre d'Aixpressions Blanc","p":11.5,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"75 cl","d":"12,5% vol","g":["Grenache blanc","Sauvignon","Vermentino"],"b":true,"t":"Sa robe est franche aux jolis reflets. Le nez, élégant, apporte quelques notes d’agrumes et de fruits à chair jaune d’une belle intensité.","acc":"Excellent sur un plat aigre-douce , un fromage à pâte persillée ou tout simplement en apéritif","srv":"11°C","cat":"blancs","u":"terre-daixpressions-blanc-aop-coteaux-daix-en-provence"},{"id":646,"n":"Effervescence Brut Blanc de blanc","p":11.2,"c":"Blanc","a":"","v":"75 cl","d":"12% vol","g":["Colombard","Ugni blanc"],"b":false,"t":"Robe jaune pâle aux reflets or, son nez est floral d’une grande fraîcheur aux arômes de fruits blancs. En bouche, des bulles fines et élégantes. Bel équilibre.","acc":"","srv":"","cat":"effervescents","u":"effervescent-brut-blanc-de-blanc"},{"id":652,"n":"Effervescence Brut Prestige blanc","p":11.2,"c":"Blanc","a":"","v":"75 cl","d":"11,5% vol","g":["Chardonnay"],"b":false,"t":"Robe jaune pâle aux reflets or, son nez est floral d’une grande fraîcheur aux arômes de fruits blancs. En bouche, des bulles fines et élégantes. Bel équilibre.","acc":"","srv":"","cat":"effervescents","u":"effervescence-brut-prestige-blanc"},{"id":651,"n":"Effervescence Brut rosé","p":11.2,"c":"Rosé","a":"","v":"75 cl","d":"11,5% vol","g":["Cinsault","Grenache"],"b":false,"t":"Ce vin brut rosé de teinte claire dévoile un nez délicat aux senteurs de petits fruits rouges.","acc":"","srv":"","cat":"effervescents","u":"effervescence-brut-blanc-de-blanc-copie"},{"id":648,"n":"Effervescence Muscat rosé","p":11.2,"c":"Rosé","a":"","v":"75 cl","d":"11,5% vol","g":["Muscat de Hambourg"],"b":false,"t":"Robe rose pâle aux reflets groseille/pomelo. Le nez est aromatique, marqué par des notes de fleur d’oranger et pâte de fruits.","acc":"","srv":"","cat":"effervescents","u":"effervescence-muscat-rose"},{"id":657,"n":"Effervescence GOLD · Spécial Or","p":15.6,"c":"Blanc","a":"","v":"75 cl","d":"12% vol","g":["Chardonnay"],"b":false,"t":"Avec sa robe jaune doré, ce chardonnay nous offre une grande palette aromatique.","acc":"","srv":"","cat":"effervescents","u":"effervescence-gold-special-or"},{"id":242,"n":"Le Cuit du Roy René","p":10.3,"c":"Doux","a":"Vin de France","v":"75 cl","d":"13,5% vol","g":["Grenache"],"b":false,"t":"Ce vin de dessert, aux arômes de fruits secs, de pruneaux, de torréfaction et de fumée est le compagnon de prédilection des desserts chocolatés, des pâtisseries, des…","acc":"Délicieux en accompagnement de desserts gourmands, tels les 13 desserts de Provence ou une tarte fine aux poires et des…","srv":"","cat":"douceurs","u":"le-cuit-du-roy-rene"},{"id":104,"n":"Arum","p":13.8,"c":"Blanc","a":"IGP Méditerranée","v":"75 cl","d":"11,5% vol","g":["Muscat petit grain"],"b":false,"t":"Ce vin, naturellement doux, révèle une finesse aromatique intense et délicate sur des arômes floraux, laissant percevoir quelques notes de fleur d’oranger et de rose.","acc":"Délicieux en apéritif, il sublimera également un foie gras ou se fera une place de choix en compagnon de desserts…","srv":"","cat":"douceurs","u":"arum-igp-mediterranee"},{"id":585,"n":"Florie Magnum 150 cl Rosé","p":16.9,"c":"Rosé","a":"IGP Méditerranée","v":"150 cl","d":"12,5% vol","g":["Caladoc","Cinsault","Grenache","Syrah"],"b":false,"t":"Vin rosé aux reflets très pâles, au nez délicat, se dévoilant sur des notes gourmandes de fruits frais.","acc":"C’est un rosé de plein air, idéal notamment avec les grillades ou à déguster sur des salades","srv":"8°C","cat":"magnums","u":"florie-magnum-150-cl-rose-igp-mediterranee"},{"id":632,"n":"Ma Terre Magnum 150 cl Blanc","p":19.95,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"150 cl","d":"12,5% vol","g":["Grenache blanc","Sauvignon","Vermentino"],"b":false,"t":"Ce vin montre une jolie robe franche, aux reflets verdoyants. Son nez est d’une belle intensité, s’ouvrant sur des notes d’agrumes et une pointe de minéralité.","acc":"Excellent compagnon de poissons grillés ou de plats à base de fromage","srv":"8°C","cat":"magnums","u":"ma-terre-150-cl-blanc-aop-coteaux-daix-en-provence"},{"id":590,"n":"Eclat Magnum 150 cl","p":24.5,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"150 cl","d":"12,5% vol","g":["Grenache blanc","Sauvignon","Vermentino"],"b":false,"t":"Ce vin à la robe dorée présente un nez expressif alliant la subtilité d’un fond vanillé et le parfum de fruits à chair blanche.","acc":"Excellent sur une viande blanche en sauce, mais il trouve également sa plénitude sur un plateau de fromages affinés","srv":"11°C","cat":"magnums","u":"eclat-magnum-150-cl-aop-coteaux-daix-en-provence-copie"},{"id":256,"n":"Opale Magnum 150 cl Rosé","p":25.5,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"150 cl","d":"12,5% vol","g":["Cinsault","Grenache","Syrah"],"b":false,"t":"Le vin possède une robe rose très pâle aux nuances saumon clair. Le nez est très expressif et fruité. Il développe de subtils arômes de fruits jaunes et rouges.","acc":"Un vrai rosé gastronomique, idéal sur un apéritif dinatoire, des viandes finement cuisinées ou des poissons fins","srv":"11°C","cat":"magnums","u":"opale-magnum-rose-aop-coteaux-daix-en-provence"},{"id":252,"n":"Rubis Magnum 150 cl Rouge","p":26.9,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"150 cl","d":"13,5 % vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Sa robe est profonde, aux jolis reflets de rubis. Son nez est de belle expression, dévoilant de délicats arômes de petits fruits rouges, comme la cerise et la fraise.","acc":"Idéal sur des viandes rouges ou un plateau de fromages affinés","srv":"","cat":"magnums","u":"rubis-magnum-rouge-aop-coteaux-daix-en-provence"},{"id":289,"n":"Tendance Provence Blanc 3L","p":20.1,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"3 L","d":"12,5% vol","g":["Grenache","Sauvignon","Vermentino"],"b":false,"t":"Ce vin montre une jolie robe franche, aux reflets argentés. Son nez est d’une belle intensité, s’ouvrant sur des notes de fruits exotiques et d’agrumes.","acc":"Excellent compagnon de poissons grillés ou de plats à base de fromage","srv":"8°C","cat":"bib","u":"tendance-provence-blanc-aop-coteaux-daix-en-provence-3l"},{"id":265,"n":"Tendance Provence Rosé 3L","p":20.1,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"3 L","d":"12,5% vol","g":["Cabernet Sauvignon","Cinsault","Grenache","Syrah"],"b":false,"t":"Ce vin présente une très belle robe au jolis reflets. Son nez est d’une belle expression, s’ouvrant sur d’agréables notes de fruits à chair blanche, ainsi que quelques…","acc":"Idéal sur une cuisine provençale, des grillades ou simplement en apéritif","srv":"10°C","cat":"bib","u":"tendance-provence-rose-aop-coteaux-daix-en-provence"},{"id":288,"n":"Tendance Provence Rouge 3L","p":20.1,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"3 L","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Le nez est frais, évocateur de fruits, simple et gourmand. La bouche légèrement boisée est ronde en attaque et l’on perçoit une belle sucrosité sur laquelle viennent…","acc":"A déguster sur une côte de bœuf grillée, des viandes en sauce, des petits gibiers ou des fromages à caractère","srv":"","cat":"bib","u":"tendance-provence-rouge-aop-coteaux-daix-en-provence-3l"},{"id":297,"n":"Destination Sud Blanc 5L","p":22.6,"c":"Blanc","a":"IGP Méditerranée","v":"5 L","d":"12,5% vol","g":["Muscat petit grain","Sauvignon","Vermentino","Viognier"],"b":false,"t":"Jolie robe aux reflets d’argent. Son nez est élégant et très aromatique, s’ouvrant sur quelques notes de fruits à chair blanche et une légère pointe exotique.","acc":"Désaltérant, il peut se déguster sur des poissons grillés, des plats végétariens ou en apéritif … Sous la tonnelle…","srv":"8°C","cat":"bib","u":"destination-sud-blanc-igp-mediterranee"},{"id":293,"n":"Destination Sud Rosé 5L","p":22.6,"c":"Rosé","a":"IGP Méditerranée","v":"5 L","d":"12,5% vol","g":["Caladoc","Cinsault","Grenache","Merlot"],"b":false,"t":"Vin rosé aux reflets framboise, au nez expressif, se dévoilant sur des notes gourmandes de petits fruits rouges et de pêche.","acc":"C’est un rosé de plein air, idéal notamment avec les grillades ou à déguster sur des salades","srv":"8°C","cat":"bib","u":"destination-sud-rose-igp-mediterranee"},{"id":295,"n":"Destination Sud Rouge 5L","p":22.6,"c":"Rouge","a":"IGP Méditerranée","v":"5 L","d":"13% vol","g":["Cabernet Sauvignon","Caladoc","Grenache","Syrah"],"b":false,"t":"Sa robe est franche et limpide. Le nez s’ouvre à l’aération sur des notes de framboises et la bouche légère, fruitée sur la groseille, laisse percevoir un tanin subtil…","acc":"Excellent compagnon des repas quotidiens, des pique-niques ou des grillades","srv":"","cat":"bib","u":"destination-sud-rouge-igp-mediterranee-5l"},{"id":263,"n":"Rosé Fruité 5L","p":23.9,"c":"Rosé","a":"IGP Méditerranée","v":"5 L","d":"12,5% vol","g":["Caladoc","Grenache","Muscat"],"b":false,"t":"Le nez, très expressif, laisse apparaître une note de rose et se dévoile sur des arômes de petits fruits rouges comme la framboise et un zeste d’agrumes.","acc":"Il est le compagnon idéal de l’apéritif ou bien de sorbets aux fruits. A servir entre 10°C et 12°C","srv":"","cat":"bib","u":"rose-fruite-igp-mediterranee"},{"id":299,"n":"Terre d'Aixpression Rosé Bio 3L","p":24.9,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"3 L","d":"12% vol","g":["Cabernet","Carignan","Cinsault","Grenache","Syrah","Vermentino"],"b":true,"t":"D’une jolie couleur rose pâle aux nuances saumon clair, ce rosé, tout en finesse, s’ouvre à l’aération sur des notes gourmandes de fruits frais.","acc":"A déguster sur un poisson grillé, des crustacés ou un dessert glacé","srv":"10°C","cat":"bib","u":"terre-daixpression-rose-bio-aop-coteaux-daix-en-provence-3l"},{"id":290,"n":"Tendance Provence Blanc 5L","p":29.5,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"5 L","d":"12,5% vol","g":["Grenache","Sauvignon","Vermentino"],"b":false,"t":"Ce vin montre une jolie robe franche, aux reflets argentés. Son nez est d’une belle intensité, s’ouvrant sur des notes de fruits exotiques et d’agrumes.","acc":"Excellent compagnon de poissons grillés ou de plats à base de fromage","srv":"8°C","cat":"bib","u":"tendance-provence-blanc-aop-coteaux-daix-en-provence-5l"},{"id":272,"n":"Tendance Provence Rosé 5L","p":29.5,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"5 L","d":"12,5% vol","g":["Cabernet Sauvignon","Cinsault","Grenache","Syrah"],"b":false,"t":"Ce vin présente une très belle robe au jolis reflets. Son nez est d’une belle expression, s’ouvrant sur d’agréables notes de fruits à chair blanche, ainsi que quelques…","acc":"Idéal sur une cuisine provençale, des grillades ou simplement en apéritif","srv":"10°C","cat":"bib","u":"tendance-provence-rose-aop-coteaux-daix-en-provence-5l"},{"id":274,"n":"Tendance Provence Rouge 5L","p":29.5,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"5 L","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Le nez est frais, évocateur de fruits, simple et gourmand. La bouche légèrement boisée est ronde en attaque et l’on perçoit une belle sucrosité sur laquelle viennent…","acc":"A déguster sur une côte de bœuf grillée, des viandes en sauce, des petits gibiers ou des fromages à caractère","srv":"","cat":"bib","u":"tendance-provence-rouge-aop-coteaux-daix-en-provence-5l"},{"id":298,"n":"Destination Sud Blanc 10L","p":39.0,"c":"Blanc","a":"IGP Méditerranée","v":"10 L","d":"12,5% vol","g":["Muscat petit grain","Sauvignon","Vermentino","Viognier"],"b":false,"t":"Jolie robe aux reflets d’argent. Son nez est élégant et très aromatique, s’ouvrant sur quelques notes de fruits à chair blanche et une légère pointe exotique.","acc":"Désaltérant, il peut se déguster sur des poissons grillés, des plats végétariens ou en apéritif … Sous la tonnelle…","srv":"8°C","cat":"bib","u":"destination-sud-blanc-igp-mediterranee-10l"},{"id":294,"n":"Destination Sud Rosé 10L","p":39.0,"c":"Rosé","a":"IGP Méditerranée","v":"10 L","d":"12,5% vol","g":["Caladoc","Cinsault","Grenache","Merlot"],"b":false,"t":"Vin rosé aux reflets framboise, au nez expressif, se dévoilant sur des notes gourmandes de petits fruits rouges et de pêche.","acc":"C’est un rosé de plein air, idéal notamment avec les grillades ou à déguster sur des salades","srv":"8°C","cat":"bib","u":"destination-sud-rose-igp-mediterranee-10l"},{"id":296,"n":"Destination Sud Rouge 10L","p":39.0,"c":"Rouge","a":"IGP Méditerranée","v":"10 L","d":"13% vol","g":["Cabernet Sauvignon","Caladoc","Grenache","Syrah"],"b":false,"t":"Sa robe est franche et limpide. Le nez s’ouvre à l’aération sur des notes de framboises et la bouche légère, fruitée sur la groseille, laisse percevoir un tanin subtil…","acc":"Excellent compagnon des repas quotidiens, des pique-niques ou des grillades","srv":"","cat":"bib","u":"destination-sud-rouge-igp-mediterranee-10l"},{"id":292,"n":"Tendance Provence Blanc 10L","p":50.7,"c":"Blanc","a":"AOP Coteaux d'Aix-en-Provence","v":"10 L","d":"12,5% vol","g":["Grenache","Sauvignon","Vermentino"],"b":false,"t":"Ce vin montre une jolie robe franche, aux reflets argentés. Son nez est d’une belle intensité, s’ouvrant sur des notes de fruits exotiques et d’agrumes.","acc":"Excellent compagnon de poissons grillés ou de plats à base de fromage","srv":"8°C","cat":"bib","u":"tendance-provence-blanc-aop-coteaux-daix-en-provence-10l"},{"id":268,"n":"Tendance Provence Rosé 10L","p":50.7,"c":"Rosé","a":"AOP Coteaux d'Aix-en-Provence","v":"10 L","d":"12,5% vol","g":["Cabernet Sauvignon","Cinsault","Grenache","Syrah"],"b":false,"t":"Ce vin présente une très belle robe au jolis reflets. Son nez est d’une belle expression, s’ouvrant sur d’agréables notes de fruits à chair blanche, ainsi que quelques…","acc":"Idéal sur une cuisine provençale, des grillades ou simplement en apéritif","srv":"10°C","cat":"bib","u":"tendance-provence-rose-aop-coteaux-daix-en-provence-10l"},{"id":279,"n":"Tendance Provence Rouge 10L","p":50.7,"c":"Rouge","a":"AOP Coteaux d'Aix-en-Provence","v":"10 L","d":"13% vol","g":["Cabernet Sauvignon","Grenache","Syrah"],"b":false,"t":"Le nez est frais, évocateur de fruits, simple et gourmand. La bouche légèrement boisée est ronde en attaque et l’on perçoit une belle sucrosité sur laquelle viennent…","acc":"A déguster sur une côte de bœuf grillée, des viandes en sauce, des petits gibiers ou des fromages à caractère","srv":"","cat":"bib","u":"tendance-provence-rouge-aop-coteaux-daix-en-provence-10l"}];

const CAT_LABEL = { roses: "Rosé", rouges: "Rouge", blancs: "Blanc", effervescents: "Effervescent", douceurs: "Douceur", magnums: "Magnum", bib: "Bag-in-box" };
const list = document.getElementById("menu-list");
const empty = document.querySelector(".menu-empty");
const search = document.querySelector("[data-menu-search]");
const tabs = [...document.querySelectorAll("[data-tab]")];
let current = "roses";

const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const euro = p => p.toFixed(2).replace(".", ",").replace(",00", "") + " €";
function highlight(text, q) {
  if (!q) return esc(text);
  const i = norm(text).indexOf(q);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
}
const haystack = w => norm([w.n, w.c, w.a, w.g.join(" "), w.t, w.acc, w.b ? "bio biologique" : "", CAT_LABEL[w.cat]].join(" "));

function renderMenu() {
  const q = norm(search.value.trim());
  const items = q ? WINES.filter(w => haystack(w).includes(q)) : WINES.filter(w => w.cat === current);
  list.innerHTML = items.map((w, i) => {
    const meta = [
      `<span><span class="dot dot-${w.c}"></span>${esc(w.c === "Doux" ? "Vin doux" : w.c)}</span>`,
      w.a ? `<span>${esc(w.a)}</span>` : "",
      w.d ? `<span>${esc(w.d)}</span>` : "",
      w.b ? `<span class="bio">Bio</span>` : "",
    ].filter(Boolean).join("");
    const grapes = w.g.length ? `<p class="small">Cépages : ${highlight(w.g.join(", "), q)}</p>` : "";
    const acc = w.acc ? `<p class="acc"><b>À table :</b> ${highlight(w.acc, q)}</p>` : "";
    return `
    <li style="--i:${i}">
      <button type="button" class="pz-ph" data-full="assets/img/vins/${w.id}.webp" aria-label="Voir la bouteille : ${esc(w.n)}"><img src="assets/img/vins/${w.id}.webp" alt="" width="600" height="600" loading="lazy" decoding="async"></button>
      <div class="pz-body">
        <div class="row row-1">
          <h4>${highlight(w.n, q)}</h4>
          <span class="price">${euro(w.p)}<span class="vol">${esc(w.v)}</span></span>
        </div>
        <div class="meta">${meta}</div>
        <p>${highlight(w.t, q)}</p>
        ${acc}${grapes}
        <a class="buy" href="https://vignobleduroyrene.com/product/${encodeURI(w.u)}/" target="_blank" rel="noopener">Commander en ligne</a>
      </div>
    </li>`;
  }).join("");
  empty.hidden = items.length > 0;
}
tabs.forEach(btn => btn.addEventListener("click", () => {
  tabs.forEach(b => b.setAttribute("aria-selected", b === btn));
  current = btn.dataset.tab;
  search.value = "";
  tabs.forEach(b => b.classList.remove("is-dim"));
  renderMenu();
}));
document.querySelector(".tabs").addEventListener("keydown", e => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  next.focus(); next.click();
});
search.addEventListener("input", () => {
  tabs.forEach(b => b.classList.toggle("is-dim", !!search.value));
  renderMenu();
});
renderMenu();

// ---------- Ouvert / fermé des deux boutiques (heure de Paris) ----------
const H = (h, m = 0) => h * 60 + m;
const LAMBESC = [[H(9), H(12)], [H(14), H(18, 30)]];   // lundi au samedi
const STCANNAT = [[H(9), H(12)], [H(14, 30), H(18)]];  // mardi au samedi
const SHOPS = {
  lambesc: { 0: [], 1: LAMBESC, 2: LAMBESC, 3: LAMBESC, 4: LAMBESC, 5: LAMBESC, 6: LAMBESC },
  stcannat: { 0: [], 1: [], 2: STCANNAT, 3: STCANNAT, 4: STCANNAT, 5: STCANNAT, 6: STCANNAT },
};
const fmt = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function parisNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = t => p.find(x => x.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: +get("hour") * 60 + +get("minute") };
}
function statusText(slots, day, min) {
  const open = slots[day].find(([a, b]) => min >= a && min < b);
  if (open) return [`Ouvert · jusqu'à ${fmt(open[1])}`, true];
  const later = slots[day].find(([a]) => a > min);
  if (later) return [`Fermé · ouvre à ${fmt(later[0])}`, false];
  let d = (day + 1) % 7, n = 1;
  while (!slots[d].length) { d = (d + 1) % 7; n++; }
  const names = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  return [`Fermé · ouvre ${n === 1 ? "demain" : names[d]} à ${fmt(slots[d][0][0])}`, false];
}
function updateStatus() {
  const { day, min } = parisNow();
  document.querySelectorAll("[data-status]").forEach(el => {
    const [text, open] = statusText(SHOPS[el.dataset.status] || SHOPS.lambesc, day, min);
    el.textContent = text;
    el.classList.toggle("is-open", open);
  });
}
updateStatus();
setInterval(updateStatus, 60000);

// ---------- Contenus datés (ex. Marché de Noël) : masqués une fois la date passée ----------
document.querySelectorAll("[data-until]").forEach(el => {
  if (new Date() >= new Date(el.dataset.until + "T00:00:00")) el.classList.add("is-past");
});

// ---------- Le savoir-faire : la photo suit l'étape lue ----------
(() => {
  const imgs = document.querySelectorAll(".geste-media img");
  const n = document.querySelector("[data-geste-n]");
  const steps = document.querySelectorAll(".geste-steps li");
  if (!("IntersectionObserver" in window) || !imgs.length) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const k = +e.target.dataset.step;
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === k));
    steps.forEach((s, i) => s.classList.toggle("is-current", i === k));
    n.textContent = String(k + 1).padStart(2, "0");
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(s => io.observe(s));
  steps[0]?.classList.add("is-current");
})();

// ---------- Rails horizontaux ----------
document.querySelectorAll("[data-rail-nav]").forEach(nav => {
  const rail = document.getElementById(nav.dataset.railNav);
  nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    const card = rail.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    rail.scrollBy({ left: step * +b.dataset.dir, behavior: reduceMotion ? "auto" : "smooth" });
  }));
});

// ---------- Galerie ----------
const lb = document.getElementById("lightbox");
document.querySelectorAll(".gallery button, .poster").forEach(b => b.addEventListener("click", () => {
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.querySelector("img").alt;
  lb.showModal();
}));
lb.addEventListener("click", () => lb.close());
list.addEventListener("click", e => {
  const b = e.target.closest(".pz-ph[data-full]");
  if (!b) return;
  const img = lb.querySelector("img");
  img.src = b.dataset.full;
  img.alt = b.getAttribute("aria-label").replace("Voir la bouteille : ", "");
  lb.showModal();
});

// ---------- Barre du haut, barre d'action, progression ----------
(() => {
  const bar = document.querySelector(".topbar");
  const action = document.querySelector(".actionbar");
  const hero = document.querySelector(".hero");
  const prog = document.querySelector(".progress");
  let ticking = false;
  const update = () => {
    bar.classList.toggle("is-solid", scrollY > 8);
    action.classList.toggle("is-shown", scrollY > hero.offsetHeight * 0.55);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

// ---------- Titres découpés en mots ----------
document.querySelectorAll(".h2").forEach(h => {
  let i = 0;
  const split = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(" "); return; }
        const w = document.createElement("span");
        w.className = "w";
        w.innerHTML = `<span style="--wi:${i++}"></span>`;
        w.firstChild.textContent = part;
        frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) split(n);
  });
  split(h);
  if (!h.closest(".reveal")) h.classList.add("reveal");
});

// ---------- Apparition douce au défilement ----------
(() => {
  const items = document.querySelectorAll(".reveal");
  document.querySelectorAll(".rail, .figures, .infos, .boissons-cards").forEach(group => {
    [...group.querySelectorAll(":scope > .reveal")].forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 4) * 0.08}s`));
  });
  document.querySelectorAll(".hero .reveal").forEach((el, i) => el.style.setProperty("--d", `${0.1 + i * 0.1}s`));
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach(el => io.observe(el));
})();

// ---------- Thème jour / soir ----------
(() => {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.querySelector("[data-theme-toggle]");
  const apply = t => {
    root.dataset.theme = t;
    if (meta) meta.content = t === "dark" ? "#160C0F" : "#F7F2EA";
    btn?.setAttribute("aria-label", t === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
  };
  apply(root.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("vrr-theme", t); } catch (e) {}
  });
})();

// ---------- Chiffres qui comptent ----------
(() => {
  const els = document.querySelectorAll(".figures strong");
  if (!("IntersectionObserver" in window) || reduceMotion) return;
  els.forEach(el => { el.dataset.target = el.textContent; el.textContent = "0"; });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, target = +el.dataset.target, t0 = performance.now(), dur = 1300;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

// ---------- Menu du haut : section en cours ----------
(() => {
  const links = [...document.querySelectorAll(".topnav a")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("is-active", a === byId.get(e.target.id)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((a, id) => { const sec = document.getElementById(id); if (sec) io.observe(sec); });
})();

// photos plus bas : fondu à l'arrivée
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  if (img.closest(".geste-media")) return;
  if (img.complete && img.naturalWidth) return;
  img.classList.add("fade-in");
  const done = () => img.classList.add("is-loaded");
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
});
