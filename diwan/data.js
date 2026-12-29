/* ديوان العطر — بيانات منسّقة يدويًا.
   كل سطر: الاسم | الدار | السنة | الجنس (m رجالي، w نسائي، u للجنسين) | العطّارون | المطلع | القلب | القرار | يُقارن بـ (اختياري)
   المكوّنات بأسمائها الإنجليزية المعيارية، وتُترجم في قاموس NOTES أدناه. */

const BRANDS = {
  "Yves Saint Laurent": ["فرنسا", "d"], "Creed": ["فرنسا", "n"], "Maison Francis Kurkdjian": ["فرنسا", "n"],
  "Le Labo": ["الولايات المتحدة", "n"], "Lattafa": ["الإمارات", "a"], "Dior": ["فرنسا", "d"], "Chanel": ["فرنسا", "d"],
  "Giorgio Armani": ["إيطاليا", "d"], "Mugler": ["فرنسا", "d"], "Lancôme": ["فرنسا", "d"], "Carolina Herrera": ["إسبانيا", "d"],
  "Viktor&Rolf": ["هولندا", "d"], "Rabanne": ["إسبانيا", "d"], "Versace": ["إيطاليا", "d"], "Jean Paul Gaultier": ["فرنسا", "d"],
  "Dolce&Gabbana": ["إيطاليا", "d"], "Hermès": ["فرنسا", "d"], "Tom Ford": ["الولايات المتحدة", "d"],
  "Parfums de Marly": ["فرنسا", "n"], "Amouage": ["عُمان", "n"], "Initio": ["فرنسا", "n"], "Armaf": ["الإمارات", "a"],
  "Rasasi": ["الإمارات", "a"], "Swiss Arabian": ["الإمارات", "a"], "Marc Jacobs": ["الولايات المتحدة", "d"],
  "Guerlain": ["فرنسا", "d"], "Frédéric Malle": ["فرنسا", "n"], "Byredo": ["السويد", "n"], "Escentric Molecules": ["ألمانيا", "n"],
  "Xerjoff": ["إيطاليا", "n"], "Marc-Antoine Barrois": ["فرنسا", "n"], "Jo Malone": ["المملكة المتحدة", "d"],
  "Valentino": ["إيطاليا", "d"], "Prada": ["إيطاليا", "d"], "Mancera": ["فرنسا", "n"], "Kilian": ["فرنسا", "n"],
  "Narciso Rodriguez": ["الولايات المتحدة", "d"], "Gucci": ["إيطاليا", "d"], "Givenchy": ["فرنسا", "d"], "Lalique": ["فرنسا", "d"],
  "Tiziana Terenzi": ["إيطاليا", "n"], "Nishane": ["تركيا", "n"], "Louis Vuitton": ["فرنسا", "d"], "Burberry": ["المملكة المتحدة", "d"],
  "Bvlgari": ["إيطاليا", "d"], "Al Haramain": ["الإمارات", "a"], "Afnan": ["الإمارات", "a"], "Nasomatto": ["هولندا", "n"],
  "BDK Parfums": ["فرنسا", "n"], "Diptyque": ["فرنسا", "n"], "Maison Margiela": ["فرنسا", "d"], "Kenzo": ["فرنسا", "d"],
  "Calvin Klein": ["الولايات المتحدة", "d"], "Davidoff": ["سويسرا", "d"], "Issey Miyake": ["اليابان", "d"],
  "Ajmal": ["الإمارات", "a"], "Arabian Oud": ["السعودية", "a"], "Abdul Samad Al Qurashi": ["السعودية", "a"],
};

const PERFUMES_RAW = `
Libre|Yves Saint Laurent|2019|w|Anne Flipo، Carlos Benaïm|Mandarin Orange,Lavender,Black Currant,Petitgrain|Lavender,Orange Blossom,Jasmine|Vanilla,Musk,Cedar,Ambergris
Black Opium|Yves Saint Laurent|2014|w|Nathalie Lorson، Marie Salamagne، Olivier Cresp|Pear,Pink Pepper,Orange Blossom|Coffee,Jasmine,Bitter Almond,Licorice|Vanilla,Patchouli,Cedar,Cashmeran
Y Eau de Parfum|Yves Saint Laurent|2018|m|Dominique Ropion|Apple,Ginger,Bergamot|Sage,Juniper Berries,Geranium|Amberwood,Tonka Bean,Cedar,Vetiver,Olibanum
Mon Paris|Yves Saint Laurent|2016|w|Olivier Cresp، Harry Fremont، Dora Baghriche|Strawberry,Raspberry,Pear,Bergamot|Datura,Jasmine Sambac,Peony,Orange Blossom|Patchouli,White Musk,Vanilla,Cedar
Aventus|Creed|2010|m|Jean-Christophe Hérault، Olivier Creed|Pineapple,Bergamot,Black Currant,Apple|Birch,Patchouli,Jasmine,Rose|Musk,Oakmoss,Ambergris,Vanilla
Silver Mountain Water|Creed|1995|u|Olivier Creed|Bergamot,Mandarin Orange|Green Tea,Black Currant|Musk,Sandalwood,Galbanum,Petitgrain
Green Irish Tweed|Creed|1985|m|Olivier Creed|Lemon Verbena,Iris|Violet Leaf|Ambergris,Sandalwood
Royal Oud|Creed|2011|u|Olivier Creed|Lemon,Pink Pepper,Bergamot|Cedar,Angelica,Galbanum|Sandalwood,Oud,Musk
Baccarat Rouge 540|Maison Francis Kurkdjian|2015|u|Francis Kurkdjian|Saffron,Jasmine|Amberwood,Ambergris|Fir Resin,Cedar
Grand Soir|Maison Francis Kurkdjian|2016|u|Francis Kurkdjian|Labdanum|Benzoin,Amber|Tonka Bean,Vanilla
Oud Satin Mood|Maison Francis Kurkdjian|2015|u|Francis Kurkdjian|Violet|Rose,Oud|Vanilla,Benzoin,Amber
Santal 33|Le Labo|2011|u|Frank Voelkl|Cardamom,Violet|Iris,Papyrus|Sandalwood,Cedar,Leather,Ambroxan
Another 13|Le Labo|2010|u|Nathalie Feisthauer|Pear,Ambrette|Jasmine,Moss|Ambroxan,Musk
Rose 31|Le Labo|2006|u|Daphné Bugey|Rose,Cumin|Cistus,Nutmeg,Clove|Guaiac Wood,Cedar,Oud,Musk,Vetiver
Khamrah|Lattafa|2022|u||Cinnamon,Nutmeg,Bergamot|Dates,Praline,Tuberose|Vanilla,Tonka Bean,Amberwood,Myrrh,Benzoin|Angels' Share
Asad|Lattafa|2021|m||Black Pepper,Pineapple,Tobacco|Coffee,Patchouli,Iris|Vanilla,Amber,Benzoin,Labdanum|Sauvage Elixir
Oud for Glory|Lattafa|2020|u||Saffron,Nutmeg,Lavender|Oud,Patchouli|Musk|Oud for Greatness
Yara|Lattafa|2020|w||Orchid,Heliotrope,Mandarin Orange|Tropical Fruits,Vanilla|Musk,Sandalwood
Fakhar Black|Lattafa|2021|m||Apple,Ginger,Bergamot|Sage,Juniper Berries,Geranium|Amberwood,Tonka Bean,Cedar,Vetiver|Y Eau de Parfum
Sauvage|Dior|2015|m|François Demachy|Bergamot,Pepper|Sichuan Pepper,Lavender,Pink Pepper,Vetiver,Patchouli,Geranium,Elemi|Ambroxan,Cedar,Labdanum
Sauvage Elixir|Dior|2021|m|François Demachy|Grapefruit,Cinnamon,Nutmeg,Cardamom|Lavender|Licorice,Sandalwood,Amber,Patchouli,Vetiver
J'adore|Dior|1999|w|Calice Becker|Pear,Melon,Magnolia,Peach,Mandarin Orange,Bergamot|Jasmine,Lily-of-the-Valley,Tuberose,Freesia,Rose,Orchid,Plum,Violet|Musk,Vanilla,Blackberry,Cedar
Hypnotic Poison|Dior|1998|w|Annick Menardo|Coconut,Plum,Apricot|Rosewood,Jasmine,Tuberose,Caraway,Rose,Lily-of-the-Valley|Vanilla,Almond,Sandalwood,Musk
Dior Homme Intense|Dior|2011|m|François Demachy|Lavender|Iris,Ambrette,Pear|Vetiver,Cedar
Fahrenheit|Dior|1988|m|Jean-Louis Sieuzac، Michel Almairac|Nutmeg,Lavender,Mandarin Orange,Chamomile,Bergamot,Lemon|Violet Leaf,Honeysuckle,Carnation,Jasmine,Lily-of-the-Valley,Sandalwood|Leather,Vetiver,Musk,Amber,Patchouli,Tonka Bean
Miss Dior Blooming Bouquet|Dior|2014|w|François Demachy|Mandarin Orange|Peony,Rose,Apricot,Peach|White Musk
Oud Ispahan|Dior|2012|u|François Demachy|Labdanum|Rose|Oud,Patchouli,Sandalwood
Ambre Nuit|Dior|2009|u|François Demachy|Bergamot,Pink Pepper|Rose,Cypriol|Amber,Patchouli,Woody Notes
Bleu de Chanel|Chanel|2014|m|Jacques Polge|Grapefruit,Lemon,Mint,Pink Pepper,Bergamot,Aldehydes,Coriander|Ginger,Nutmeg,Jasmine,Melon|Incense,Amber,Cedar,Sandalwood,Patchouli,Labdanum,White Musk
Chanel No 5|Chanel|1921|w|Ernest Beaux|Aldehydes,Ylang-Ylang,Neroli,Bergamot,Peach,Lemon|Iris,Jasmine,Rose,Lily-of-the-Valley|Sandalwood,Vanilla,Amber,Musk,Vetiver,Oakmoss
Coco Mademoiselle|Chanel|2001|w|Jacques Polge|Orange,Mandarin Orange,Bergamot,Orange Blossom|Rose,Jasmine,Mimosa,Ylang-Ylang|Patchouli,White Musk,Vanilla,Vetiver,Tonka Bean,Opoponax
Allure Homme Sport|Chanel|2004|m|Jacques Polge|Orange,Blood Orange,Sea Notes,Aldehydes|Pepper,Neroli,Cedar|Tonka Bean,Vanilla,White Musk,Amber,Vetiver
Chance Eau Tendre|Chanel|2010|w|Jacques Polge|Grapefruit,Quince|Hyacinth,Jasmine|Musk,Iris,Cedar,Amber
Acqua di Gio|Giorgio Armani|1996|m|Alberto Morillas|Lime,Lemon,Bergamot,Orange,Mandarin Orange,Neroli|Sea Notes,Jasmine,Calone,Peach,Freesia,Hyacinth,Cyclamen,Violet,Coriander,Nutmeg,Rose|White Musk,Cedar,Oakmoss,Patchouli,Amber
Si|Giorgio Armani|2013|w|Christine Nagel|Black Currant|Rose,Freesia|Vanilla,Patchouli,Ambroxan,Woody Notes
My Way|Giorgio Armani|2020|w|Carlos Benaïm، Bruno Jovanovic|Bergamot,Orange Blossom|Tuberose,Jasmine|Vanilla,White Musk,Cedar
Stronger With You|Giorgio Armani|2017|m|Cécile Matton، Serge Majoullier|Cardamom,Pink Pepper,Violet Leaf|Sage|Chestnut,Vanilla,Cedar
Angel|Mugler|1992|w|Olivier Cresp، Yves de Chiris|Cotton Candy,Melon,Coconut,Mandarin Orange,Bergamot,Black Currant|Honey,Red Berries,Plum,Apricot,Jasmine,Peach,Rose|Patchouli,Chocolate,Caramel,Vanilla,Tonka Bean,Amber,Musk
Alien|Mugler|2005|w|Dominique Ropion، Laurent Bruyère|Jasmine Sambac|Cashmeran|Amber
La Vie Est Belle|Lancôme|2012|w|Olivier Polge، Dominique Ropion، Anne Flipo|Black Currant,Pear|Iris,Jasmine,Orange Blossom|Praline,Vanilla,Patchouli,Tonka Bean
Good Girl|Carolina Herrera|2016|w|Louise Turner|Almond,Coffee,Bergamot,Lemon|Tuberose,Jasmine,Orange Blossom,Iris,Rose|Tonka Bean,Cacao,Vanilla,Praline,Sandalwood,Musk,Amber,Cinnamon,Patchouli,Cedar
Flowerbomb|Viktor&Rolf|2005|w|Olivier Polge، Carlos Benaïm، Dominique Ropion|Tea,Bergamot,Osmanthus|Orchid,Jasmine,Freesia,Rose|Patchouli,Musk
Spicebomb|Viktor&Rolf|2012|m|Olivier Polge|Pink Pepper,Elemi,Grapefruit,Bergamot|Cinnamon,Saffron,Chili Pepper|Tobacco,Leather,Vetiver
1 Million|Rabanne|2008|m|Christophe Raynaud، Olivier Pescheux، Michel Girard|Grapefruit,Mint,Blood Orange|Rose,Cinnamon,Spicy Notes|Leather,Amber,Woody Notes,Patchouli
Invictus|Rabanne|2013|m|Véronique Nyberg، Anne Flipo، Olivier Polge، Dominique Ropion|Sea Notes,Grapefruit,Mandarin Orange|Bay Leaf,Jasmine|Ambergris,Guaiac Wood,Oakmoss,Patchouli
Eros|Versace|2012|m|Aurélien Guichard|Mint,Green Apple,Lemon|Tonka Bean,Ambroxan,Geranium|Vanilla,Vetiver,Oakmoss,Cedar
Dylan Blue|Versace|2016|m|Alberto Morillas|Bergamot,Grapefruit,Fig Leaf,Water Notes|Violet Leaf,Ambroxan,Black Pepper,Patchouli,Papyrus|Incense,Musk,Tonka Bean,Saffron
Bright Crystal|Versace|2006|w|Alberto Morillas|Yuzu,Pomegranate,Water Notes|Peony,Lotus,Magnolia|Musk,Mahogany,Amber
Le Male|Jean Paul Gaultier|1995|m|Francis Kurkdjian|Lavender,Mint,Cardamom,Bergamot,Artemisia|Cinnamon,Orange Blossom,Cumin|Vanilla,Tonka Bean,Amber,Sandalwood,Cedar
Ultra Male|Jean Paul Gaultier|2015|m|Francis Kurkdjian، Quentin Bisch|Pear,Lavender,Mint,Bergamot,Lemon|Cinnamon,Clary Sage,Caraway|Vanilla,Amber,Patchouli,Cedar
Le Beau|Jean Paul Gaultier|2019|m|Quentin Bisch، Sonia Constant|Bergamot|Coconut|Tonka Bean,Sandalwood
Scandal|Jean Paul Gaultier|2017|w|Daphné Bugey، Christophe Raynaud|Blood Orange,Mandarin Orange|Honey,Gardenia,Orange Blossom,Jasmine,Peach|Beeswax,Caramel,Patchouli,Licorice
Light Blue|Dolce&Gabbana|2001|w|Olivier Cresp|Lemon,Apple,Cedar,Bellflower|Bamboo,Jasmine,Rose|Cedar,Musk,Amber
The One for Men|Dolce&Gabbana|2008|m|Olivier Polge|Grapefruit,Coriander,Basil|Ginger,Cardamom,Orange Blossom|Tobacco,Amber,Cedar
Terre d'Hermès|Hermès|2006|m|Jean-Claude Ellena|Orange,Grapefruit|Pepper,Geranium,Flint|Vetiver,Cedar,Patchouli,Benzoin
Tobacco Vanille|Tom Ford|2007|u|Olivier Gillotin|Tobacco Leaf,Spicy Notes|Vanilla,Cacao,Tonka Bean,Tobacco Blossom|Dried Fruits,Woody Notes
Oud Wood|Tom Ford|2007|u|Richard Herpin|Oud,Rosewood,Cardamom,Chinese Pepper|Sandalwood,Vetiver|Tonka Bean,Vanilla,Amber
Lost Cherry|Tom Ford|2018|u|Louise Turner|Black Cherry,Cherry Liqueur,Bitter Almond|Rose,Jasmine Sambac|Peru Balsam,Tonka Bean,Sandalwood,Vetiver,Cedar
Black Orchid|Tom Ford|2006|w|David Apel، Pierre Negrin|Truffle,Gardenia,Black Currant,Ylang-Ylang,Bergamot,Mandarin Orange|Orchid,Spicy Notes,Fruity Notes,Lotus|Chocolate,Patchouli,Vanilla,Incense,Sandalwood,Vetiver,White Musk
Ombré Leather|Tom Ford|2018|u|Sonia Constant|Cardamom|Leather,Jasmine Sambac|Amber,Moss,Patchouli
Noir Extreme|Tom Ford|2015|m|Shyamala Maisondieu|Cardamom,Nutmeg,Saffron,Mandarin Orange,Neroli|Kulfi,Rose,Jasmine,Orange Blossom|Vanilla,Amber,Sandalwood,Woody Notes
Grey Vetiver|Tom Ford|2009|m|Harry Fremont|Grapefruit,Orange Blossom,Sage|Nutmeg,Iris,Pimento|Vetiver,Oakmoss,Amberwood
Neroli Portofino|Tom Ford|2011|u|Rodrigo Flores-Roux|Bergamot,Mandarin Orange,Lemon,Lavender,Rosemary|Neroli,Orange Blossom,Jasmine,Pittosporum|Ambrette,Amber,Angelica
Soleil Blanc|Tom Ford|2016|u|Yann Vasnier|Cardamom,Bergamot,Pistachio,Pink Pepper|Ylang-Ylang,Tuberose,Jasmine,Orange Blossom|Coconut,Amber,Tonka Bean,Benzoin
Bitter Peach|Tom Ford|2020|u|Shyamala Maisondieu|Blood Orange,Cardamom,Peach|Rum,Cognac,Davana|Patchouli,Vanilla,Tonka Bean,Sandalwood,Benzoin
Layton|Parfums de Marly|2016|m|Hamid Merati-Kashani|Apple,Lavender,Bergamot,Mandarin Orange|Geranium,Violet,Jasmine|Vanilla,Cardamom,Sandalwood,Pepper,Patchouli,Guaiac Wood
Delina|Parfums de Marly|2017|w|Quentin Bisch|Lychee,Rhubarb,Bergamot,Nutmeg|Rose,Peony,Musk,Vanilla|Cashmeran,Cedar,Vetiver,Incense
Herod|Parfums de Marly|2012|m|Olivier Pescheux|Cinnamon,Pepper|Tobacco Leaf,Incense,Osmanthus,Labdanum|Vanilla,Musk,Cedar,Patchouli,Vetiver
Interlude Man|Amouage|2012|m|Pierre Negrin|Oregano,Pimento,Bergamot|Amber,Incense,Opoponax,Cistus|Leather,Oud,Sandalwood,Patchouli
Reflection Man|Amouage|2007|m|Lucas Sieuzac|Rosemary,Pink Pepper,Petitgrain|Neroli,Jasmine,Iris,Ylang-Ylang|Sandalwood,Vetiver,Patchouli,Cedar
Jubilation XXV|Amouage|2008|m|Bertrand Duchaufour|Orange,Coriander,Blackberry,Davana,Bay Leaf|Labdanum,Incense,Myrrh,Orchid,Rose,Cinnamon|Oud,Ambergris,Musk,Patchouli,Oakmoss,Guaiac Wood
Oud for Greatness|Initio|2018|u|Nicolas Bonneville|Saffron,Nutmeg,Lavender|Oud|Patchouli,Musk
Side Effect|Initio|2016|u|Nicolas Bonneville|Rum,Cinnamon|Tobacco|Vanilla,Benzoin
Club de Nuit Intense Man|Armaf|2015|m||Lemon,Pineapple,Bergamot,Black Currant,Apple|Birch,Jasmine,Rose|Musk,Ambergris,Patchouli,Vanilla|Aventus
Hawas for Him|Rasasi|2015|m||Apple,Bergamot,Lemon,Cinnamon|Water Notes,Orange Blossom,Plum,Cardamom|Ambergris,Musk,Patchouli,Driftwood
Shaghaf Oud|Swiss Arabian|2017|u||Saffron,Rose|Praline,Oud|Vanilla,Benzoin
Daisy|Marc Jacobs|2007|w|Alberto Morillas|Strawberry,Violet Leaf,Grapefruit|Gardenia,Violet,Jasmine|Musk,Vanilla,White Woods
Shalimar|Guerlain|1925|w|Jacques Guerlain|Bergamot,Lemon,Mandarin Orange,Cedar|Iris,Jasmine,Rose,Patchouli,Vetiver|Vanilla,Tonka Bean,Incense,Opoponax,Leather,Benzoin,Musk
Mon Guerlain|Guerlain|2017|w|Thierry Wasser، Delphine Jelk|Lavender,Bergamot|Iris,Jasmine Sambac,Rose|Vanilla,Sandalwood,Tonka Bean,Licorice
Portrait of a Lady|Frédéric Malle|2010|w|Dominique Ropion|Rose,Raspberry,Black Currant,Clove,Cinnamon|Patchouli,Incense,Sandalwood|Musk,Amber,Benzoin
Gypsy Water|Byredo|2008|u|Jérôme Epinette|Bergamot,Lemon,Pepper,Juniper Berries|Incense,Pine Needles,Iris|Amber,Vanilla,Sandalwood
Mojave Ghost|Byredo|2014|u|Jérôme Epinette|Ambrette,Sapodilla|Magnolia,Violet,Sandalwood|Ambergris,Cedar,Musk
Bal d'Afrique|Byredo|2009|u|Jérôme Epinette|Bergamot,Lemon,Neroli,Marigold|Violet,Jasmine,Cyclamen|Vetiver,Musk,Amber,Cedar
Molecule 01|Escentric Molecules|2006|u|Geza Schoen|Iso E Super|Iso E Super|Iso E Super
Erba Pura|Xerjoff|2019|u|Christian Carbonnel|Orange,Lemon,Bergamot|Fruity Notes|White Musk,Vanilla,Amber
Naxos|Xerjoff|2015|m|Chris Maurice|Lavender,Bergamot,Lemon|Honey,Cinnamon,Cashmeran,Jasmine|Tobacco Leaf,Tonka Bean,Vanilla
Ganymede|Marc-Antoine Barrois|2019|u|Quentin Bisch|Mandarin Orange,Saffron|Violet,Osmanthus,Immortelle|Suede,Akigalawood
Wood Sage & Sea Salt|Jo Malone|2014|u|Christine Nagel|Ambrette,Sea Notes|Sea Salt|Sage,Driftwood
English Pear & Freesia|Jo Malone|2010|w|Christine Nagel|Pear,Melon|Freesia,Rose|Patchouli,Musk,Rhubarb,Amber
Born in Roma Donna|Valentino|2019|w|Amandine Clerc-Marie، Honorine Blanc|Black Currant,Pink Pepper,Bergamot|Jasmine Sambac,Tea|Vanilla,Cashmeran,Guaiac Wood
L'Homme|Prada|2016|m|Daniela Andrier|Neroli,Black Pepper,Cardamom|Iris,Violet,Geranium,Mate|Amber,Patchouli,Sandalwood,Cedar
Luna Rossa Carbon|Prada|2017|m|Daniela Andrier|Bergamot,Pepper|Lavender,Water Notes|Ambroxan,Patchouli
Cedrat Boisé|Mancera|2011|u|Pierre Montale|Lemon,Black Currant,Bergamot,Spicy Notes|Fruity Notes,Patchouli,Jasmine|Leather,Sandalwood,Vanilla,Oakmoss,White Musk
Red Tobacco|Mancera|2017|u|Pierre Montale|Cinnamon,Saffron,Nutmeg,Oud,Incense,Green Apple|Patchouli,Jasmine|Tobacco,Vanilla,Amber,Sandalwood,Guaiac Wood,White Musk
Instant Crush|Mancera|2015|u|Pierre Montale|Saffron,Ginger,Bergamot,Mandarin Orange|Amberwood,Rose,Jasmine|Vanilla,Sandalwood,White Musk,Oakmoss
Angels' Share|Kilian|2020|u|Benoist Lapouza|Cognac|Cinnamon,Tonka Bean,Oak|Praline,Vanilla,Sandalwood
Good Girl Gone Bad|Kilian|2012|w|Alberto Morillas|Osmanthus|Rose,Jasmine Sambac,Tuberose,Narcissus|Amber,Cedar
Love, Don't Be Shy|Kilian|2007|w|Calice Becker|Bergamot,Pink Pepper,Neroli,Coriander|Orange Blossom,Honeysuckle,Iris,Jasmine,Rose|Marshmallow,Vanilla,Caramel,Musk,Labdanum
For Her Eau de Parfum|Narciso Rodriguez|2006|w|Christine Nagel، Francis Kurkdjian|Rose,Peach|Musk,Amber|Patchouli,Vanilla,Vetiver
Bloom|Gucci|2017|w|Alberto Morillas|Tuberose|Jasmine|Rangoon Creeper
L'Interdit|Givenchy|2018|w|Dominique Ropion، Fanny Bal، Anne Flipo|Pear,Bergamot|Orange Blossom,Tuberose,Jasmine|Patchouli,Vetiver,Ambroxan,Vanilla
Gentleman Eau de Parfum|Givenchy|2018|m|Olivier Cresp، Nathalie Lorson|Pepper,Lavender|Iris|Vanilla,Patchouli
Encre Noire|Lalique|2006|m|Nathalie Lorson|Cypress|Vetiver|Cashmeran,Musk
Kirké|Tiziana Terenzi|2015|u|Paolo Terenzi|Passion Fruit,Peach,Raspberry,Black Currant,Pear|Lily-of-the-Valley|Musk,Heliotrope,Vanilla,Patchouli
Ani|Nishane|2019|u|Cécile Zarokian|Bergamot,Ginger,Pink Pepper,Cardamom|Black Currant,Rose|Vanilla,Benzoin,Sandalwood,Cedar,Ambergris
Hacivat|Nishane|2017|u|Jorge Lee|Pineapple,Grapefruit,Bergamot|Cedar,Patchouli,Jasmine|Oakmoss,Woody Notes
Ombre Nomade|Louis Vuitton|2018|u|Jacques Cavallier Belletrud|Raspberry|Rose,Geranium,Incense,Saffron|Oud,Benzoin,Amberwood,Birch
Imagination|Louis Vuitton|2021|m|Jacques Cavallier Belletrud|Citron,Bergamot,Orange|Ginger,Cinnamon,Neroli|Black Tea,Ambroxan,Guaiac Wood,Olibanum
Her|Burberry|2018|w|Francis Kurkdjian|Strawberry,Raspberry,Blackberry,Sour Cherry,Black Currant,Mandarin Orange,Lemon|Violet,Jasmine|Musk,Vanilla,Cashmeran,Amber,Oakmoss,Patchouli
Man in Black|Bvlgari|2014|m|Alberto Morillas|Spicy Notes,Rum|Leather,Tuberose,Iris|Tonka Bean,Benzoin,Guaiac Wood
Amber Oud Gold Edition|Al Haramain|2018|u||Bergamot,Green Notes|Melon,Pineapple,Amber|Vanilla,Musk,Woody Notes|Erba Pura
L'Aventure|Al Haramain|2012|m||Lemon,Bergamot,Elemi|Patchouli,Jasmine|Musk,Amber,Ambergris|Aventus
9pm|Afnan|2020|m||Apple,Cinnamon,Lavender,Bergamot|Orange Blossom,Lily-of-the-Valley|Vanilla,Tonka Bean,Amber,Patchouli|Ultra Male
Supremacy Not Only Intense|Afnan|2018|m||Black Currant,Bergamot,Apple|Birch,Lavender,Rose|Musk,Oakmoss,Ambergris,Patchouli|Aventus
Black Afgano|Nasomatto|2009|u|Alessandro Gualtieri|Cannabis,Green Notes|Resins,Woody Notes,Tobacco,Coffee|Oud,Incense
Gris Charnel|BDK Parfums|2019|u|Alexandra Carlin|Fig,Cardamom,Black Tea|Iris,Vetiver|Sandalwood,Tonka Bean
Philosykos|Diptyque|1996|u|Olivia Giacobetti|Fig Leaf|Fig,Green Notes|Cedar,Woody Notes
Do Son|Diptyque|2005|w|Fabrice Pellegrin|Orange Blossom,Rose|Tuberose,Pink Pepper|Benzoin,Musk
Tam Dao|Diptyque|2003|u|Daniel Moliere|Rosewood,Cypress,Myrtle|Sandalwood,Cedar|Amber,White Musk
Jazz Club|Maison Margiela|2013|m|Alienor Massenet|Pink Pepper,Neroli,Lemon|Rum,Clary Sage,Vetiver|Tobacco Leaf,Vanilla,Styrax
By the Fireplace|Maison Margiela|2015|u|Marie Salamagne|Clove,Pink Pepper,Orange Blossom|Chestnut,Guaiac Wood,Juniper Berries|Vanilla,Peru Balsam,Cashmeran
Lazy Sunday Morning|Maison Margiela|2013|w|Louise Turner|Aldehydes,Pear,Lily-of-the-Valley|Iris,Orange Blossom,Rose|White Musk,Ambrette,Patchouli
Flower by Kenzo|Kenzo|2000|w|Alberto Morillas|Hawthorn,Black Currant,Mandarin Orange,Rose|Violet,Rose,Jasmine|Vanilla,White Musk,Incense,Opoponax
CK One|Calvin Klein|1994|u|Alberto Morillas، Harry Fremont|Lemon,Green Notes,Bergamot,Pineapple,Mandarin Orange,Cardamom,Papaya|Lily-of-the-Valley,Jasmine,Violet,Nutmeg,Rose,Iris,Freesia|Musk,Cedar,Sandalwood,Oakmoss,Amber
Cool Water|Davidoff|1988|m|Pierre Bourdon|Sea Notes,Lavender,Mint,Green Notes,Rosemary,Coriander|Sandalwood,Neroli,Jasmine,Geranium|Musk,Oakmoss,Cedar,Tobacco,Amber
L'Eau d'Issey pour Homme|Issey Miyake|1994|m|Jacques Cavallier|Yuzu,Lemon,Bergamot,Mandarin Orange,Coriander,Cypress|Nutmeg,Water Lily,Lotus,Saffron,Geranium|Vetiver,Sandalwood,Cedar,Musk,Amber,Tobacco
`;

/* العائلات العطرية: الاسم، اللون */
const FAMILIES = {
  citrus:   ["حمضيات", "#f2c94c"],
  floral:   ["زهري", "#ec8fa8"],
  white:    ["زهور بيضاء", "#f3e3cf"],
  fruity:   ["فاكهي", "#f26b5b"],
  green:    ["أخضر", "#82b36f"],
  aromatic: ["عشبي عطري", "#86b8ab"],
  spicy:    ["توابل", "#e2582e"],
  woody:    ["خشبي", "#b48760"],
  amber:    ["عنبري", "#eb9a3a"],
  gourmand: ["حلو شهي", "#c97f57"],
  musky:    ["مسكي", "#e7dfee"],
  leather:  ["جلدي", "#7c3a2c"],
  oud:      ["عود", "#4a1f33"],
  aquatic:  ["مائي", "#4d9fd6"],
  powdery:  ["بودري", "#c7b3e6"],
  smoky:    ["بخور ودخان", "#6e6876"],
};

/* قاموس المكوّنات: الإنجليزية ← [العربية، العائلة] */
const NOTES = {
  "Bergamot": ["برغموت", "citrus"], "Lemon": ["ليمون", "citrus"], "Lime": ["ليم", "citrus"], "Orange": ["برتقال", "citrus"],
  "Blood Orange": ["برتقال دموي", "citrus"], "Mandarin Orange": ["يوسفي", "citrus"], "Grapefruit": ["جريب فروت", "citrus"],
  "Yuzu": ["يوزو", "citrus"], "Citron": ["أترج", "citrus"], "Petitgrain": ["بتيجرين", "citrus"], "Neroli": ["نيرولي", "citrus"],
  "Lemon Verbena": ["لويزة", "citrus"], "Aldehydes": ["ألدهيدات", "powdery"],
  "Rose": ["ورد", "floral"], "Jasmine": ["ياسمين", "white"], "Jasmine Sambac": ["فل", "white"], "Tuberose": ["مسك الروم", "white"],
  "Orange Blossom": ["زهر البرتقال", "white"], "Gardenia": ["غاردينيا", "white"], "Ylang-Ylang": ["يلانغ يلانغ", "white"],
  "Lily-of-the-Valley": ["زنبق الوادي", "floral"], "Iris": ["سوسن", "powdery"], "Violet": ["بنفسج", "powdery"],
  "Violet Leaf": ["ورق البنفسج", "green"], "Peony": ["فاوانيا", "floral"], "Freesia": ["فريزيا", "floral"], "Magnolia": ["ماغنوليا", "floral"],
  "Orchid": ["أوركيد", "floral"], "Mimosa": ["ميموزا", "powdery"], "Hyacinth": ["خزامى برية (ياقوتية)", "floral"],
  "Cyclamen": ["بخور مريم", "floral"], "Honeysuckle": ["زهر العسل", "floral"], "Carnation": ["قرنفل الزهر", "spicy"],
  "Osmanthus": ["أوسمانثوس", "floral"], "Lotus": ["لوتس", "aquatic"], "Water Lily": ["زنبق الماء", "aquatic"], "Bellflower": ["جريسية", "floral"],
  "Narcissus": ["نرجس", "floral"], "Heliotrope": ["هيليوتروب", "powdery"], "Datura": ["داتورا", "white"], "Hawthorn": ["زعرور", "floral"],
  "Marigold": ["قطيفة", "floral"], "Immortelle": ["الخالدة", "amber"], "Chamomile": ["بابونج", "aromatic"], "Rangoon Creeper": ["ياسمين رانغون", "white"],
  "Pittosporum": ["بيتوسبوروم", "white"], "Geranium": ["عطرة (جيرانيوم)", "floral"],
  "Pear": ["كمثرى", "fruity"], "Apple": ["تفاح", "fruity"], "Green Apple": ["تفاح أخضر", "fruity"], "Black Currant": ["كشمش أسود", "fruity"],
  "Pineapple": ["أناناس", "fruity"], "Peach": ["خوخ", "fruity"], "Apricot": ["مشمش", "fruity"], "Plum": ["برقوق", "fruity"],
  "Raspberry": ["توت العليق", "fruity"], "Strawberry": ["فراولة", "fruity"], "Blackberry": ["توت أسود", "fruity"], "Red Berries": ["توت أحمر", "fruity"],
  "Melon": ["شمام", "fruity"], "Lychee": ["ليتشي", "fruity"], "Rhubarb": ["راوند", "fruity"], "Quince": ["سفرجل", "fruity"],
  "Pomegranate": ["رمان", "fruity"], "Passion Fruit": ["فاكهة العاطفة", "fruity"], "Papaya": ["بابايا", "fruity"], "Coconut": ["جوز الهند", "gourmand"],
  "Black Cherry": ["كرز أسود", "fruity"], "Sour Cherry": ["كرز حامض", "fruity"], "Cherry Liqueur": ["شراب الكرز", "fruity"], "Fig": ["تين", "fruity"],
  "Fig Leaf": ["ورق التين", "green"], "Dates": ["تمر", "gourmand"], "Dried Fruits": ["فواكه مجففة", "fruity"], "Tropical Fruits": ["فواكه استوائية", "fruity"],
  "Fruity Notes": ["نفحات فاكهية", "fruity"], "Sapodilla": ["سابوديلا", "fruity"],
  "Lavender": ["خزامى", "aromatic"], "Mint": ["نعناع", "aromatic"], "Sage": ["مريمية", "aromatic"], "Clary Sage": ["مريمية مُشرقة", "aromatic"],
  "Rosemary": ["إكليل الجبل", "aromatic"], "Basil": ["ريحان", "aromatic"], "Artemisia": ["شيح", "aromatic"], "Oregano": ["زعتر بري", "aromatic"],
  "Juniper Berries": ["عرعر", "aromatic"], "Bay Leaf": ["ورق الغار", "aromatic"], "Myrtle": ["آس", "aromatic"], "Angelica": ["حشيشة الملاك", "aromatic"],
  "Davana": ["دافانا", "aromatic"], "Cannabis": ["قنّب", "green"], "Green Notes": ["نفحات خضراء", "green"], "Galbanum": ["قنّة", "green"],
  "Green Tea": ["شاي أخضر", "green"], "Tea": ["شاي", "green"], "Black Tea": ["شاي أسود", "smoky"], "Mate": ["متة", "green"], "Bamboo": ["خيزران", "green"],
  "Papyrus": ["بردي", "woody"], "Pine Needles": ["إبر الصنوبر", "green"], "Moss": ["طحلب", "green"], "Oakmoss": ["طحلب السنديان", "green"],
  "Cardamom": ["هيل", "spicy"], "Cinnamon": ["قرفة", "spicy"], "Nutmeg": ["جوزة الطيب", "spicy"], "Clove": ["قرنفل", "spicy"],
  "Pepper": ["فلفل", "spicy"], "Black Pepper": ["فلفل أسود", "spicy"], "Pink Pepper": ["فلفل وردي", "spicy"], "Sichuan Pepper": ["فلفل سيتشوان", "spicy"],
  "Chinese Pepper": ["فلفل صيني", "spicy"], "Chili Pepper": ["فلفل حار", "spicy"], "Pimento": ["بهار حلو", "spicy"], "Ginger": ["زنجبيل", "spicy"],
  "Saffron": ["زعفران", "spicy"], "Cumin": ["كمّون", "spicy"], "Caraway": ["كراوية", "spicy"], "Coriander": ["كزبرة", "spicy"],
  "Spicy Notes": ["نفحات حارة", "spicy"], "Elemi": ["إليمي", "smoky"],
  "Cedar": ["أرز", "woody"], "Sandalwood": ["صندل", "woody"], "Vetiver": ["نجيل الهند", "woody"], "Patchouli": ["باتشولي", "woody"],
  "Guaiac Wood": ["خشب الغاياك", "woody"], "Rosewood": ["خشب الورد", "woody"], "Cypress": ["سرو", "woody"], "Cypriol": ["سعد", "woody"],
  "Driftwood": ["خشب البحر", "woody"], "Oak": ["سنديان", "woody"], "Mahogany": ["ماهوجني", "woody"], "Woody Notes": ["نفحات خشبية", "woody"],
  "White Woods": ["أخشاب بيضاء", "woody"], "Birch": ["بتولا", "leather"], "Chestnut": ["كستناء", "gourmand"], "Truffle": ["كمأة", "woody"],
  "Iso E Super": ["إيزو إي سوبر", "woody"], "Cashmeran": ["كشميران", "woody"], "Amberwood": ["خشب العنبر", "amber"], "Akigalawood": ["أكيغالاوود", "woody"],
  "Oud": ["عود", "oud"], "Flint": ["صوّان", "smoky"],
  "Amber": ["عنبر", "amber"], "Ambergris": ["عنبر بحري", "amber"], "Ambroxan": ["أمبروكسان", "amber"], "Labdanum": ["لادن", "amber"],
  "Benzoin": ["جاوي", "amber"], "Opoponax": ["مرّ حلو", "amber"], "Myrrh": ["مرّ", "amber"], "Peru Balsam": ["بلسم البيرو", "amber"],
  "Styrax": ["ميعة", "amber"], "Fir Resin": ["راتنج التنّوب", "amber"], "Resins": ["راتنجات", "amber"], "Cistus": ["قِستوس", "amber"],
  "Incense": ["بخور", "smoky"], "Olibanum": ["لُبان", "smoky"], "Tobacco": ["تبغ", "smoky"], "Tobacco Leaf": ["ورق التبغ", "smoky"],
  "Tobacco Blossom": ["زهر التبغ", "smoky"],
  "Vanilla": ["فانيليا", "gourmand"], "Tonka Bean": ["فول التونكا", "gourmand"], "Praline": ["برالين", "gourmand"], "Caramel": ["كراميل", "gourmand"],
  "Chocolate": ["شوكولاتة", "gourmand"], "Cacao": ["كاكاو", "gourmand"], "Coffee": ["قهوة", "gourmand"], "Honey": ["عسل", "gourmand"],
  "Almond": ["لوز", "gourmand"], "Bitter Almond": ["لوز مُر", "gourmand"], "Licorice": ["عرق السوس", "gourmand"], "Cotton Candy": ["غزل البنات", "gourmand"],
  "Marshmallow": ["مارشميلو", "gourmand"], "Pistachio": ["فستق", "gourmand"], "Kulfi": ["كلفي", "gourmand"], "Beeswax": ["شمع العسل", "gourmand"],
  "Rum": ["رَم", "gourmand"], "Cognac": ["كونياك", "gourmand"],
  "Musk": ["مسك", "musky"], "White Musk": ["مسك أبيض", "musky"], "Ambrette": ["بذور المسك", "musky"],
  "Leather": ["جلد", "leather"], "Suede": ["شامواه", "leather"],
  "Sea Notes": ["نسيم البحر", "aquatic"], "Water Notes": ["نفحات مائية", "aquatic"], "Calone": ["كالون", "aquatic"], "Sea Salt": ["ملح البحر", "aquatic"],
};
