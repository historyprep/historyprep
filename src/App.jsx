import rreMcqsRaw from './data/renaissance_reformation_enlightenment.json';
import ww2UnoMcqs from "./data/ww2_uno.json";

const rreMcqs = rreMcqsRaw.map((q) => ({
  id: q.id,
  unitId: 'renaissance-reformation-enlightenment',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import arMcqsRaw from './data/american_revolution.json';

const arMcqs = arMcqsRaw.map((q) => ({
  id: q.id,
  unitId: 'american-revolution',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import frExtraRaw from './data/french_revolution_extra.json';

const frExtraMcqs = frExtraRaw.map((q) => ({
  id: q.id,
  unitId: 'french-revolution',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import geExtraRaw from './data/geographical_explorations_extra.json';

const geExtraMcqs = geExtraRaw.map((q) => ({
  id: q.id,
  unitId: 'geographical-explorations',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import irExtraRaw from './data/industrial_revolution_extra.json';

const irExtraMcqs = irExtraRaw.map((q) => ({
  id: q.id,
  unitId: 'industrial-revolution',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import ww1ExtraRaw from './data/world_war_1_extra.json';

const ww1ExtraMcqs = ww1ExtraRaw.map((q) => ({
  id: q.id,
  unitId: 'world-war-1', // Double-check this matches your existing WWI unit id in modernWorldUnits!
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import rrRaw from './data/russian_rev_depression.json';

const rrMcqs = rrRaw.map((q) => ({
  id: q.id,
  unitId: 'russian-rev-depression',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));
import fnRaw from './data/fascism_nazism.json';

const fnMcqs = fnRaw.map((q) => ({
  id: q.id,
  unitId: 'fascism-nazism',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));

import { useState, useEffect } from 'react';
import './App.css';
import unit1McqsRaw from './data/unit1_mcqs.json';
import unit2McqsRaw from './data/unit2_mcqs.json';
import unit3McqsRaw from './data/unit3_mcqs.json';
import geMcqsRaw from './data/geographical_explorations.json';

const geMcqs = geMcqsRaw.map((q) => ({
  id: q.id,
  unitId: 'geographical-explorations',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));

const unit2Mcqs = unit2McqsRaw.map((q) => ({
  id: q.id,
  unitId: 'world-war-1',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));

const unit1Mcqs = unit1McqsRaw.map((q) => ({
  id: q.id,
  unitId: 'french-revolution',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));

const unit3Mcqs = unit3McqsRaw.map((q) => ({
  id: q.id,
  unitId: 'industrial-revolution',
  difficulty: q.difficulty.toLowerCase(),
  exams: q.exams,
  question: q.question,
  options: q.options.map((opt) => ({
    ...opt,
    explanation: q.explanations[opt.id],
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection,
}));

const historianQuotes = [
  {
    text: 'History is an unending dialogue between the present and the past.',
    author: 'E. H. Carr',
    source: 'What Is History? (1961)',
  },
  {
    text: 'The past is never dead. It is not even past.',
    author: 'William Faulkner',
    source: 'Requiem for a Nun',
  },
  {
    text: 'He who does not know history is doomed to repeat it.',
    author: 'George Santayana',
    source: 'The Life of Reason',
  },
  {
    text: 'To be ignorant of what occurred before you were born is to remain always a child.',
    author: 'Cicero',
    source: 'Orator',
  },
  {
    text: 'History is the science of men in time.',
    author: 'Marc Bloch',
    source: 'The Historian’s Craft',
  },
  {
    text: 'The task of the historian is to show how it actually was (wie es eigentlich gewesen).',
    author: 'Leopold von Ranke',
    source: '19th-Century Historiography',
  },
];

const subjects = [
  {
    id: 'modern-world',
    title: 'Modern World History',
    status: 'Active',
    description:
      'Renaissance, French Revolution, Industrial Revolution, Nationalism, and the World Wars.',
    units: '3 Starter Units Ready',
  },
  {
    id: 'historiography',
    title: 'Historiography',
    status: 'Coming Soon',
    description:
      'Historical schools, methods, major historians, interpretations, and debates.',
    units: 'Planned Phase',
  },
  {
    id: 'indian-history',
    title: 'Indian History',
    status: 'Coming Soon',
    description:
      'Ancient, Medieval, and Modern India mapped to competitive exam syllabi.',
    units: 'Planned Phase',
  },
  {
    id: 'kashmir-history',
    title: 'History of Kashmir',
    status: 'Coming Soon',
    description:
      'Regional political, social, cultural, and economic history.',
    units: 'Planned Phase',
  },
];

const modernWorldUnits = [
  {  
    id: 'geographical-explorations',
    title: 'Unit 1: Geographical Explorations (Causes & Impact)',
    description: 'Causes, major voyages, treaties, and global impact.',
    exams: ['JKPSC', 'JKSSB', 'UPSC'],
    notes: [
      {
        heading: 'Causes of Overseas Explorations',
        content:
          'The Fall of Constantinople (1453) disrupted overland spice routes controlled by the Ottoman Turks and Venetian merchants, pushing Atlantic powers—Portugal and Spain—to find direct sea routes to Asia. Navigational tools like the magnetic compass, astrolabe, improved maps, and the caravel ship made open-ocean voyages possible.',
      },
      {
        heading: 'Major Voyages and Treaties',
        content:
          'Bartolomeu Dias rounded the Cape of Good Hope (1488), Christopher Columbus reached the Americas (1492), Vasco da Gama landed at Calicut, India (1498), and Ferdinand Magellan’s expedition completed the first circumnavigation of the globe (1519–1522). The Treaty of Tordesillas (1494) divided newly discovered lands between Spain and Portugal.',
      },
      {
        heading: 'Global and Indian Impact',
        content:
          'The Age of Discovery triggered the Columbian Exchange (transfer of crops, animals, people, and diseases between the Old and New Worlds), the Commercial Revolution, Mercantilism, and the Transatlantic Slave Trade. In India, the Portuguese introduced crops like potato, chilli, tomato, and tobacco, along with the printing press at Goa (1556).',
      },
    ],
    oneLiners: [
      '1453 — Fall of Constantinople to the Ottoman Turks pushed Europe to seek sea routes to Asia.',
      '1488 — Bartolomeu Dias rounded the Cape of Good Hope.',
      '1492 — Christopher Columbus reached the Americas for Spain.',
      '1494 — Treaty of Tordesillas divided newly discovered lands between Spain and Portugal.',
      '1498 — Vasco da Gama landed at Calicut, India.',
      '1519–1522 — Ferdinand Magellan’s expedition completed the first circumnavigation of the globe.',
    ],
    },
      {
    id: 'renaissance-reformation-enlightenment',
    title: 'Unit 2: Renaissance, Reformation & Enlightenment',
    description: 'Humanism, Protestant Reformation, Scientific Revolution, and reason.',
    exams: ['JKPSC', 'JKSSB', 'UPSC'],
    notes: [
      {
        heading: 'The Renaissance (14th–16th Century)',
        content:
          'Starting in wealthy Italian city-states like Florence, the Renaissance revived classical Greco-Roman learning and celebrated humanism, individualism, and secular art. Johannes Gutenberg’s movable-type printing press accelerated its spread across Northern Europe.',
      },
      {
        heading: 'Reformation & Counter-Reformation',
        content:
          'Martin Luther’s Ninety-Five Theses (1517) protested indulgences and sparked the Protestant Reformation, followed by John Calvin and England’s Henry VIII. The Catholic Church responded through the Council of Trent (1545–1563) and the Jesuits, culminating in the Peace of Westphalia (1648).',
      },
      {
        heading: 'Scientific Revolution & Enlightenment',
        content:
          'Copernicus, Galileo, Kepler, and Newton transformed science with heliocentrism and natural laws. Enlightenment thinkers—Locke, Montesquieu, Voltaire, Rousseau, Diderot, and Adam Smith—applied reason to politics, law, economics, and human rights, inspiring the American and French Revolutions.',
      },
    ],
    oneLiners: [
      '1450s — Johannes Gutenberg invented the movable-type printing press in Germany.',
      '1513 — Niccolò Machiavelli wrote "The Prince," founding modern political realism.',
      '1517 — Martin Luther posted the Ninety-Five Theses at Wittenberg.',
      '1543 — Nicolaus Copernicus published the heliocentric theory.',
      '1648 — Peace of Westphalia ended the Thirty Years’ War and formalized state sovereignty.',
      '1687 — Isaac Newton published "Principia Mathematica."',
      '1748 — Montesquieu published "The Spirit of the Laws" (separation of powers).',
      '1776 — Adam Smith published "The Wealth of Nations."',
    ],
  },
  {
    id: 'american-revolution',
    title: 'Unit 3: The American Revolution (1775–1783)',
    description: 'Causes, Declaration of Independence, war, Constitution, and historiography.',
    exams: ['JKPSC', 'UGC NET', 'UPSC'],
    notes: [
      {
        heading: 'Causes & Imperial Crisis (1763–1775)',
        content:
          'Following the Seven Years’ War (1763), Britain ended salutary neglect and imposed the Proclamation of 1763, Sugar Act (1764), Stamp Act (1765), Townshend Acts (1767), Tea Act (1773), and Coercive Acts (1774). Colonists united around "no taxation without representation," forming the Sons of Liberty and Continental Congresses.',
      },
      {
        heading: 'War, Independence & Constitution (1775–1789)',
        content:
          'Fighting began at Lexington and Concord (1775). Influenced by Locke and Thomas Paine’s "Common Sense," Congress adopted the Declaration of Independence on July 4, 1776. The victory at Saratoga (1777) brought France into the war, culminating at Yorktown (1781) and the Treaty of Paris (1783). The weak Articles of Confederation were replaced by the 1787 U.S. Constitution.',
      },
      {
        heading: 'Historiography & Global Impact',
        content:
          'Early nationalist historians like George Bancroft saw a triumph of liberty, Charles Beard (1913) emphasized economic self-interest, and Neo-Whigs like Bernard Bailyn and Gordon Wood centered ideology and radical social change. Globally, the Revolution weakened mercantilism, deepened France’s fiscal crisis before 1789, and inspired anti-colonial movements.',
      },
    ],
    oneLiners: [
      '1765 — Stamp Act sparked the first coordinated inter-colonial boycott and Stamp Act Congress.',
      '1773 — Boston Tea Party protested the Tea Act and triggered the Coercive (Intolerable) Acts.',
      'April 1775 — Battles of Lexington and Concord began the Revolutionary War.',
      'July 4, 1776 — Declaration of Independence adopted, drafted primarily by Thomas Jefferson.',
      '1777 — Battle of Saratoga convinced France to form a formal alliance in 1778.',
      '1781 — Cornwallis surrendered at Yorktown, ending major British combat operations.',
      '1783 — Treaty of Paris formally recognized U.S. independence.',
      '1787 — U.S. Constitution drafted at Philadelphia; Bill of Rights ratified in 1791.',
    ],
  },
  {
  id: 'french-revolution',
    title: 'Unit 4: The French Revolution (1789–1799)',


    description: 'Causes, Estates-General, Reign of Terror, Directory, and historiography.',
    exams: ['UGC NET', 'UPSC', 'JKPSC'],
    notes: [
      {
        heading: 'Structural Causes (Ancien Régime)',
        content:
          'French society was divided into Three Estates: the Clergy (First), Nobility (Second), and everyone else—from wealthy lawyers to landless peasants (Third). Tax exemptions for the first two estates, combined with mounting war debt from supporting the American Revolution and severe grain shortages in 1788–1789, pushed the monarchy into fiscal crisis.',
      },
      {
        heading: 'Key Constitutional Shifts (1789–1791)',
        content:
          'When Louis XVI summoned the Estates-General in May 1789, voting disputes led the Third Estate to declare itself the National Assembly. The Tennis Court Oath (20 June), Storming of the Bastille (14 July), August Decrees abolishing feudal dues (4–11 August), and the Declaration of the Rights of Man and of the Citizen (26 August) dismantled absolutism.',
      },
      {
        heading: 'Historiographical Debate',
        content:
          'Classic Marxist historians (Georges Lefebvre, Albert Soboul) viewed 1789 as a bourgeois revolution overturning feudalism. Later revisionists (Alfred Cobban, François Furet) challenged this, arguing the revolutionary leadership consisted largely of office-holders and lawyers driven by political culture rather than capitalist class interests.',
      },
    ],
    oneLiners: [
      '14 July 1789 — Storming of the Bastille, symbolic start of the French Revolution.',
      '20 June 1789 — Tennis Court Oath vowed to draft a French constitution.',
      '4 August 1789 — August Decrees formally abolished feudal privileges and tithes.',
      '26 August 1789 — Declaration of the Rights of Man and of the Citizen adopted.',
      'July 1790 — Civil Constitution of the Clergy placed the Church under state control.',
      '21 January 1793 — Execution of King Louis XVI by guillotine.',
      'September 1793 — Law of Suspects initiated the peak phase of the Reign of Terror.',
      '9 November 1799 — Coup of 18 Brumaire brought Napoleon Bonaparte to power.',
      'Alfred Cobban — Author of "The Social Interpretation of the French Revolution" (1964).',
    ],
  },
  {
    id: 'industrial-revolution',
    title: 'Unit 5: The Industrial Revolution',

    description: 'Early industrialization in Britain, technological shifts, and social impact.',
    exams: ['UGC NET', 'JKPSC'],
    notes: [
      {
        heading: 'Why Britain First?',
        content:
          'Britain combined accessible coal and iron deposits, navigable rivers, a stable constitutional banking system, an agricultural revolution that freed labor, and colonial markets supplying raw cotton while absorbing finished manufactured goods.',
      },
      {
        heading: 'Chain of Textile Innovations',
        content:
          'Industrialization moved forward by solving successive production bottlenecks. John Kay’s Flying Shuttle (1733) accelerated weaving, creating a yarn shortage that spurred James Hargreaves’ Spinning Jenny (~1764) and Richard Arkwright’s Water Frame (1769). Faster spinning eventually required Edmund Cartwright’s Power Loom (1785).',
      },
    ],
    oneLiners: [
      '1733 — John Kay invented the Flying Shuttle (sped up weaving).',
      '~1764 — James Hargreaves invented the Spinning Jenny (multiple spools of yarn).',
      '1769 — James Watt patented his improved steam engine with a separate condenser.',
      '1785 — Edmund Cartwright patented the mechanized Power Loom.',
      '1793 — Eli Whitney invented the Cotton Gin in the United States.',
    ],
  },
  {
    id: 'world-war-1',
    title: 'Unit 6: World War I & Peace Settlements',

    description: 'Origins, course of the war, Treaty of Versailles, and League of Nations.',
    exams: ['UGC NET', 'UPSC', 'JKPSC'],
    notes: [
      {
        heading: 'The Paris Peace Settlement (1919–1920)',
        content:
          'Rather than one single treaty, the post-war settlement consisted of five separate agreements drafted at the Paris Peace Conference—each dealing with a defeated Central Power. Together, they redrew the political map of Central Europe, Eastern Europe, and the Middle East.',
      },
      {
        heading: 'Distinguishing the Major Treaties',
        content:
          'Exams frequently test which treaty matched which country: Versailles (Germany), Saint-Germain (Austria), Trianon (Hungary), Neuilly (Bulgaria), and Sèvres (Ottoman Empire, later replaced by Lausanne in 1923).',
      },
    ],
    oneLiners: [
      'March 1918 — Treaty of Brest-Litovsk: separate peace between Soviet Russia and the Central Powers.',
      '28 June 1919 — Treaty of Versailles: peace settlement with Germany.',
      '10 September 1919 — Treaty of Saint-Germain: peace settlement with Austria.',
      '27 November 1919 — Treaty of Neuilly: peace settlement with Bulgaria.',
      '4 June 1920 — Treaty of Trianon: peace settlement with Hungary.',
      '10 August 1920 — Treaty of Sèvres: settlement with the Ottoman Empire (later revised by Lausanne).',
    ],
  },
      {
    id: 'russian-rev-depression',
    title: 'Unit 7: Russian Revolution (1917) & Economic Depression of 1929',
    description: '1917 revolutions, Lenin, Stalin, Five-Year Plans, Wall Street Crash, New Deal, and Keynesianism.',
    exams: ['UGC NET', 'UPSC', 'JKPSC'],
    notes: [
      {
        heading: 'From Tsarist Collapse to the Soviet State (1917–1928)',
        content:
          'The February Revolution ended 300 years of Romanov rule and created "Dual Power" between the Provisional Government and the Petrograd Soviet. Under Lenin\'s slogan "Peace, Land, and Bread," the Bolsheviks seized power in October 1917, exited WWI via the Treaty of Brest-Litovsk (1918), survived the Civil War under War Communism, and stabilized the economy with the New Economic Policy (NEP, 1921).',
      },
      {
        heading: 'The Great Depression of 1929 & Policy Responses',
        content:
          'Triggered by the October 1929 Wall Street Crash, the crisis spread globally through recalled U.S. loans, the Smoot-Hawley Tariff (1930), and the rigid Gold Standard. While liberal democracies turned toward Keynesian deficit spending and FDR\'s New Deal (1933), economic collapse destroyed Weimar democracy in Germany and fueled authoritarian expansion in Europe and Japan.',
      },
    ],
    oneLiners: [
      'February 1917 — Abdication of Tsar Nicholas II ended the Romanov dynasty.',
      'October 1917 — Bolshevik Revolution brought Lenin and the Soviets to power.',
      'March 1918 — Treaty of Brest-Litovsk took Soviet Russia out of World War I.',
      '1921 — Lenin replaced War Communism with the New Economic Policy (NEP).',
      'December 1922 — Union of Soviet Socialist Republics (USSR) formally established.',
      '29 October 1929 — Black Tuesday Wall Street Crash triggered the global Great Depression.',
      '1933 — FDR launched the New Deal; Keynes later formalized demand-side recovery in 1936.',
    ],
  },
  {
    id: 'fascism-nazism',
    title: 'Unit 8: Rise of Fascism and Nazism',
    description: 'Mussolini, Hitler, Weimar Republic collapse, totalitarianism, appeasement, and road to WWII.',
    exams: ['UGC NET', 'UPSC', 'JKPSC'],
    notes: [
      {
        heading: 'Comparing Italian Fascism and German Nazism',
        content:
          'Both movements emerged from post-WWI grievances, fear of communism, and economic crisis to build totalitarian dictatorships glorifying the leader and the nation. While Italian Fascism centered on the all-encompassing state and corporate syndicates, German Nazism placed biological racial antisemitism and territorial expansion (Lebensraum) at its core from the very beginning.',
      },
      {
        heading: 'Collapse of Collective Security (1935–1939)',
        content:
          'The League of Nations crumbled as Italy invaded Ethiopia (1935), Germany remilitarized the Rhineland (1936), and the Axis intervened in the Spanish Civil War (1936–1939). Allied appeasement peaked at the Munich Agreement (September 1938) before Germany occupied the rest of Czechoslovakia (March 1939) and signed the Nazi–Soviet Pact (August 1939).',
      },
    ],
    oneLiners: [
      'October 1922 — March on Rome brought Benito Mussolini to power in Italy.',
      'February 1929 — Lateran Treaty resolved the Roman Question between Fascist Italy and the Papacy.',
      'January 1933 — Adolf Hitler appointed Chancellor of Germany; Enabling Act followed in March.',
      'September 1935 — Nuremberg Laws stripped German Jews of citizenship.',
      'March 1938 — Anschluss annexed Austria into Nazi Germany.',
      'September 1938 — Munich Agreement ceded the Sudetenland to Germany.',
      'August 1939 — Molotov–Ribbentrop Pact cleared Hitler’s eastern flank before WWII.',
    ],
  },
{
  id: "unit-9",
  title: "Unit 9: World War II & Formation and Role of UNO",
  description: "Causes, major theaters, turning points, wartime diplomacy, and the origin, organs, and peacekeeping role of the United Nations.",
exams: ['UGC NET', 'UPSC', 'JKPSC'],

  notes: [
    {
      heading: "1. Outbreak & Early Phase (1939–1941)",
      content: "Triggered by Germany's invasion of Poland on September 1, 1939, following the failure of Anglo-French appeasement at Munich (1938) and the Molotov-Ribbentrop Pact (August 1939). Key developments include Blitzkrieg warfare, the Fall of France (June 1940), Operation Dynamo (Dunkirk evacuation), the Battle of Britain (1940), Operation Barbarossa against the USSR (June 22, 1941), and Japan's attack on Pearl Harbor (December 7, 1941), which brought the United States into the war. Professor's Note: In historiography, A.J.P. Taylor ('The Origins of the Second World War', 1961) challenged the 'intentionalist' consensus by arguing Hitler acted as an opportunist exploiting Allied diplomatic miscalculations rather than following a rigid pre-war timetable."
    },
    {
      heading: "2. Turning Points & Allied Victory (1942–1945)",
      content: "While the Allies prioritized a 'Germany First' strategy, decisive military shifts occurred at the Battle of Midway (June 1942) in the Pacific, Second El Alamein (October 1942) in North Africa, and Stalingrad (February 1943) and Kursk (July 1943) on the Eastern Front. The Allied invasion of Normandy (Operation Overlord, June 6, 1944) and the Soviet Operation Bagration crushed Nazi Germany (V-E Day: May 8, 1945), while U.S. island-hopping and the atomic bombings of Hiroshima (August 6) and Nagasaki (August 9) forced Japan's formal surrender on September 2, 1945."
    },
    {
      heading: "3. Wartime Diplomacy & Post-War Blueprint",
      content: "Allied summits shaped the post-war order: the Atlantic Charter (August 1941) affirmed self-determination; the Declaration by United Nations (January 1942) united 26 nations; Casablanca (January 1943) demanded unconditional surrender; Tehran (November 1943) coordinated the second front; Dumbarton Oaks and Bretton Woods (1944) drafted the UN structure and created the IMF and World Bank; Yalta (February 1945) settled Germany's four occupation zones and the UN Security Council veto formula; and Potsdam (July–August 1945) issued the surrender ultimatum to Japan."
    },
    {
      heading: "4. Formation & Principal Organs of the UNO",
      content: "Drafted at the San Francisco Conference (April–June 1945) and signed on June 26, 1945, the UN Charter entered into force on October 24, 1945 with 51 original founding members. Its six principal organs are the General Assembly (universal deliberation), Security Council (15 members: P5 with veto power plus 10 non-permanent members), ECOSOC (54 members coordinating socio-economic agencies), Trusteeship Council (suspended in 1994 after Palau's independence), International Court of Justice (15 judges at The Hague), and the Secretariat (headed by the Secretary-General, first held by Trygve Lie)."
    },
    {
      heading: "5. Role, Peacekeeping & Evolution of the UNO",
      content: "The UN expanded global norms through the Universal Declaration of Human Rights (December 10, 1948), the 'Uniting for Peace' Resolution 377 A (1950), its first armed peacekeeping force UNEF I during the 1956 Suez Crisis, and Decolonization Resolution 1514 (1960). Decolonization transformed the General Assembly into a Global South forum, while Resolution 2758 (1971) seated the PRC in place of Taiwan. Post-Cold War frameworks such as 'An Agenda for Peace' (1992), Responsibility to Protect (R2P, 2005), and the SDGs (2015) broadened UN mandates, though P5 veto deadlocks (prompting G4 reform bids) and the 1990s tragedies in Rwanda and Srebrenica exposed ongoing structural limits."
    }
  ],
  oneLiners: [
    "Sept 1, 1939: Germany invades Poland; Sept 3, 1939: Britain and France declare war.",
    "Operation Dynamo (1940): Evacuation of 338,000+ Allied troops from Dunkirk.",
    "Operation Barbarossa (June 22, 1941): Axis invasion of the Soviet Union.",
    "Pearl Harbor (Dec 7, 1941): Japan attacks U.S. Pacific Fleet, bringing U.S. into WWII.",
    "Battle of Midway (June 1942): Decisive U.S. naval victory turning the Pacific War.",
    "Battle of Stalingrad (1942–1943): Decisive Eastern Front turning point against Nazi Germany.",
    "Operation Overlord (June 6, 1944): D-Day Allied amphibious invasion of Normandy.",
    "Atlantic Charter (Aug 1941): Roosevelt-Churchill joint statement founding UN principles.",
    "October 24, 1945: UN Charter enters into force (United Nations Day).",
    "Trygve Lie (Norway): First elected UN Secretary-General (1946–1952).",
    "Vijaya Lakshmi Pandit: First female President of the UN General Assembly (1953).",
    "December 10, 1948: Adoption of the Universal Declaration of Human Rights (UDHR).",
    "Resolution 377 A (1950): 'Uniting for Peace' allowing General Assembly action during veto deadlock.",
    "Resolution 1514 (1960): Landmark UN Declaration on Decolonization.",
    "Resolution 2758 (1971): People's Republic of China replaces ROC on UN Security Council."
  ]
}

];

const sampleQuestions = [
  ...geMcqs,
  ...unit1Mcqs,
  ...unit2Mcqs,
  ...unit3Mcqs,
   ...rreMcqs,
   ...arMcqs,
   ...frExtraMcqs,
   ...geExtraMcqs,
   ...irExtraMcqs, 
   ...ww1ExtraMcqs,
   ...rrMcqs,
   ...fnMcqs,
...ww2UnoMcqs.exams.map((q) => ({
  id: q.id,
  unitId: 'unit-9',
  difficulty: (q.difficulty || 'low').toLowerCase(),
  exams: q.exams || ['UGC NET', 'UPSC', 'JKPSC'],
  question: q.question,
  options: ['A', 'B', 'C', 'D'].map((key) => ({
    id: key,
    text: q.options[key],
    explanation: q.explanations?.[key] || '',
  })),
  correctAnswer: q.correctOption,
  historicalConnection: q.connection || '',
})),



  {
    
    id: 'q4',

    unitId: 'world-war-1',

    difficulty: 'medium',
    exams: ['UGC NET', 'UPSC', 'JKPSC'],
    question:
      'Following World War I, which peace treaty was specifically concluded with Hungary?',
    options: [
      {
        id: 'A',
        text: 'Treaty of Versailles',
        explanation:
          'Signed on 28 June 1919, this was the primary settlement with Germany, imposing territorial losses, military restrictions, and reparations.',
      },
      {
        id: 'B',
        text: 'Treaty of Brest-Litovsk',
        explanation:
          'Signed in March 1918 before the war ended, this was a separate peace treaty between Bolshevik Soviet Russia and the Central Powers.',
      },
      {
        id: 'C',
        text: 'Treaty of Trianon',
        explanation:
          'Correct. Signed on 4 June 1920, the Treaty of Trianon formalized the peace settlement with Hungary, reducing its territory by roughly two-thirds.',
      },
      {
        id: 'D',
        text: 'Treaty of Saint-Germain',
        explanation:
          'Signed on 10 September 1919, this treaty dealt specifically with Austria and formally dissolved the Austro-Hungarian Empire.',
      },
    ],
    correctAnswer: 'C',
    historicalConnection:
      'Together with the Treaty of Neuilly (Bulgaria) and the Treaty of Sèvres (Ottoman Empire), these agreements formed the broader Paris Peace Settlement that redrew the map of Central and Eastern Europe.',
  },
  {
    id: 'q5',
    unitId: 'industrial-revolution',
    difficulty: 'low',
    exams: ['JKPSC', 'UGC NET'],
    question:
      'Which invention by James Hargreaves in the 1760s dramatically accelerated yarn spinning in Britain’s textile industry?',
    options: [
      {
        id: 'A',
        text: 'Spinning Jenny',
        explanation:
          'Correct. Invented around 1764, the Spinning Jenny allowed a single worker to spin multiple spools of thread simultaneously.',
      },
      {
        id: 'B',
        text: 'Flying Shuttle',
        explanation:
          'Invented earlier by John Kay in 1733, this device sped up weaving, which actually created the yarn shortage that the Spinning Jenny solved.',
      },
      {
        id: 'C',
        text: 'Power Loom',
        explanation:
          'Patented by Edmund Cartwright in 1785, this mechanized weaving using water or steam power.',
      },
      {
        id: 'D',
        text: 'Cotton Gin',
        explanation:
          'Invented by Eli Whitney in the United States in 1793, it separated cotton fibers from seeds much faster than hand labor.',
      },
    ],
    correctAnswer: 'A',
    historicalConnection:
      'Early industrialization progressed through a chain of bottlenecks: the Flying Shuttle made weaving faster, prompting inventions in spinning (Spinning Jenny, Water Frame), which in turn demanded the Power Loom.',
  },
];

const EXAM_PATTERNS = {
  net: { label: 'UGC NET (+2 / 0)', correct: 2, penalty: 0 },
  upsc: { label: 'UPSC / JKPSC (+2 / -0.66)', correct: 2, penalty: 0.66 },
};

export default function App() {
  const [view, setView] = useState('home');
  
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [difficulty, setDifficulty] = useState('all');
  const [examFilter, setExamFilter] = useState('All');
  const [answers, setAnswers] = useState({});
  const [mistakes, setMistakes] = useState([]);
  const [saved, setSaved] = useState([]);
  const [unitTab, setUnitTab] = useState('notes');
  const [quoteIdx, setQuoteIdx] = useState(0);
const [difficultyFilter, setDifficultyFilter] = useState('all');

  // Exam Simulator state
  const [simPattern, setSimPattern] = useState('upsc');
  const [simStarted, setSimStarted] = useState(false);
  const [simSubmitted, setSimSubmitted] = useState(false);
  const [simIndex, setSimIndex] = useState(0);
  const [simAnswers, setSimAnswers] = useState({});
  const [simMarked, setSimMarked] = useState([]);
  const [simTimeLeft, setSimTimeLeft] = useState(180);

  useEffect(() => {
    const qTimer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % historianQuotes.length);
    }, 7000);
    return () => clearInterval(qTimer);
  }, []);

  const unitQuestionsAll = sampleQuestions.filter((q) =>
    selectedUnit ? q.unitId === selectedUnit.id : true
  );

  // Auto-submit Exam Simulator when countdown reaches 0
  useEffect(() => {
    if (unitTab !== 'exam' || !simStarted || simSubmitted) return;
    if (simTimeLeft <= 0) {
      finishExam();
      return;
    }
    const id = setInterval(() => setSimTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [unitTab, simStarted, simSubmitted, simTimeLeft]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const activeQuote = historianQuotes[quoteIdx];
  const leftQuote = historianQuotes[(quoteIdx + 1) % historianQuotes.length];
  const rightQuote = historianQuotes[(quoteIdx + 2) % historianQuotes.length];

  const totalQuestions = sampleQuestions.length;
  const attemptedCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(
    ([qId, chosen]) => sampleQuestions.find((q) => q.id === qId)?.correctAnswer === chosen
  ).length;
  const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const progressPct = Math.round((attemptedCount / totalQuestions) * 100);

  const openModernWorld = () => {
    setView('units');
    setSelectedUnit(null);
    setSimStarted(false);
    setSimSubmitted(false);
  };

  const openUnit = (unit, initialTab = 'notes') => {
    setSelectedUnit(unit);
    setDifficulty('all');
    setUnitTab(initialTab);
    setSimStarted(false);
    setSimSubmitted(false);
    setSimIndex(0);
    setSimAnswers({});
    setSimMarked([]);
    setSimTimeLeft(180);
    setView('unitDetail');
  };

  const startExam = () => {
    setSimAnswers({});
    setSimMarked([]);
    setSimIndex(0);
    setSimTimeLeft(Math.max(unitQuestionsAll.length * 60, 120));
    setSimSubmitted(false);
    setSimStarted(true);
  };

  const finishExam = () => {
    setSimSubmitted(true);
    setSimStarted(false);
    // Log wrong answers from simulator straight into Revision Ledger
    const wrongIds = unitQuestionsAll
      .filter((q) => simAnswers[q.id] && simAnswers[q.id] !== q.correctAnswer)
      .map((q) => q.id);
    if (wrongIds.length > 0) {
      setMistakes((prev) => Array.from(new Set([...prev, ...wrongIds])));
    }
  };

  const toggleMarkForReview = (qId) => {
    setSimMarked((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const clearSimResponse = (qId) => {
    setSimAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  const handleSelectOption = (question, optionId) => {
    if (answers[question.id]) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
    if (optionId !== question.correctAnswer) {
      setMistakes((prev) => (prev.includes(question.id) ? prev : [...prev, question.id]));
    }
  };

  const toggleSave = (questionId) => {
    setSaved((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const resetQuestion = (questionId) => {
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
  };

  const removeFromMistakes = (questionId) => {
    setMistakes((prev) => prev.filter((id) => id !== questionId));
  };

  const filteredUnits = modernWorldUnits.filter((unit) =>
    examFilter === 'All' ? true : unit.exams.includes(examFilter)
  );

  const filteredQuestions = sampleQuestions.filter((q) => {
    const matchesUnit = selectedUnit ? q.unitId === selectedUnit.id : true;
    const matchesDifficulty = difficulty === 'all' ? true : q.difficulty === difficulty;
    return matchesUnit && matchesDifficulty;
  });

  const mistakeQuestions = sampleQuestions.filter((q) => mistakes.includes(q.id));
  const savedQuestions = sampleQuestions.filter((q) => saved.includes(q.id));

  // Exam Simulator scoring calculation
  const rule = EXAM_PATTERNS[simPattern];
  const simCorrect = unitQuestionsAll.filter(
    (q) => simAnswers[q.id] === q.correctAnswer
  ).length;
  const simWrong = unitQuestionsAll.filter(
    (q) => simAnswers[q.id] && simAnswers[q.id] !== q.correctAnswer
  ).length;
  const simUnattempted = unitQuestionsAll.length - simCorrect - simWrong;
  const simMaxMarks = unitQuestionsAll.length * rule.correct;
  const simScore = Number(
    (simCorrect * rule.correct - simWrong * rule.penalty).toFixed(2)
  );
  const simAccuracy =
    simCorrect + simWrong > 0
      ? Math.round((simCorrect / (simCorrect + simWrong)) * 100)
      : 0;

  const activeSimQ = unitQuestionsAll[simIndex];

  return (
    <div className="page">
      <div
        className="quote-ribbon"
        onClick={() => setQuoteIdx((prev) => (prev + 1) % historianQuotes.length)}
        title="Click to read next historian quote"
      >
        <span className="ribbon-quote">“{activeQuote.text}”</span>
        <span className="ribbon-author">— {activeQuote.author}</span>
      </div>

      <header className="navbar">
        <button className="brand-btn" onClick={() => setView('home')}>
          <span className="brand-crest">HP</span>
          <span>HistoryPrep</span>
        </button>
        <nav className="nav-links">
          <button
            className={`nav-link ${view === 'home' ? 'active-link' : ''}`}
            onClick={() => setView('home')}
          >
            Subjects
          </button>
          <button
            className={`nav-link ${view === 'units' || view === 'unitDetail' ? 'active-link' : ''}`}
            onClick={openModernWorld}
          >
            Modern World
          </button>
          <button
            className={`nav-link ${view === 'mistakes' ? 'active-link' : ''}`}
            onClick={() => setView('mistakes')}
          >
            Revision ({mistakes.length})
          </button>
          <button
            className={`nav-link ${view === 'saved' ? 'active-link' : ''}`}
            onClick={() => setView('saved')}
          >
            Saved ({saved.length})
          </button>
        </nav>
      </header>

      <main className="container">
        {view === 'home' && (
          <div className="fade-in">
            <section className="hero-archive">
              <aside className="floating-quote fq-left">
                <p>“{leftQuote.text}”</p>
                <span>— {leftQuote.author}</span>
              </aside>
              <aside className="floating-quote fq-right">
                <p>“{rightQuote.text}”</p>
                <span>— {rightQuote.author}</span>
              </aside>

              <p className="eyebrow">UGC NET / JRF • UPSC • JKPSC • SET</p>
              <h1>The Archive of Competitive History</h1>
              <div className="ornament-divider">✦ ─── ✦</div>
              <p className="subtitle">
                Primary-source rigor, chronological clarity, and exam-grade MCQs
                with explanations for all four options across Low, Medium, and Advanced tiers.
              </p>
            </section>

            <section className="stats-bar">
              <div className="stat-card">
                <span className="stat-value">
                  {attemptedCount} / {totalQuestions}
                </span>
                <span className="stat-label">Questions Attempted</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{accuracy}%</span>
                <span className="stat-label">Accuracy Rate</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{mistakes.length}</span>
                <span className="stat-label">Revision Ledger</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{saved.length}</span>
                <span className="stat-label">Bookmarked</span>
              </div>
            </section>

            <div className="progress-wrap">
              <div className="progress-top">
                <span>Archival Mastery Progress</span>
                <span>{progressPct}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <section className="grid">
              {subjects.map((subject) => {
                const isActive = subject.status === 'Active';
                return (
                  <div
                    key={subject.id}
                    onClick={isActive ? openModernWorld : undefined}
                    className={`card ${isActive ? 'card-active clickable' : 'card-muted'}`}
                  >
                    <div className="card-top">
                      <span className={isActive ? 'badge-active' : 'badge-soon'}>
                        {subject.status}
                      </span>
                    </div>
                    <h2>{subject.title}</h2>
                    <p>{subject.description}</p>
                    <div className="card-footer">
                      {isActive ? 'Enter Archive & Practice →' : subject.units}
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {view === 'units' && (
          <div className="fade-in">
            <button className="back-btn" onClick={() => setView('home')}>
              ← Return to Subjects
            </button>
            <div className="section-header">
              <h1>Modern World History</h1>
              <p>Filter by target examination or select a unit below.</p>
            </div>

            <div className="filter-bar">
              {['All', 'UGC NET', 'UPSC', 'JKPSC'].map((exam) => (
                <button
                  key={exam}
                  className={`filter-btn ${examFilter === exam ? 'filter-active' : ''}`}
                  onClick={() => setExamFilter(exam)}
                >
                  {exam}
                </button>
              ))}
            </div>

            <div className="unit-list">
              {filteredUnits.map((unit) => {
                const unitQs = sampleQuestions.filter((q) => q.unitId === unit.id);
                const done = unitQs.filter((q) => answers[q.id]).length;
                return (
                  <div
                    key={unit.id}
                    className="unit-card clickable"
                    onClick={() => openUnit(unit, 'notes')}
                  >
                    <div>
                      <h2>{unit.title}</h2>
                      <p>{unit.description}</p>
                    </div>
                    <div className="unit-meta">
                      <span className="pill">{unit.oneLiners.length} one-liners</span>
                      <span className="pill">
                        {done} / {unitQs.length} MCQs
                      </span>
                      <span className="open-text">Open Unit →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === 'unitDetail' && selectedUnit && (
          <div className="fade-in">
            <button className="back-btn" onClick={() => setView('units')}>
              ← Return to Units
            </button>
            <div className="section-header flex-header">
              <div>
                <h1>{selectedUnit.title}</h1>
                <p>{selectedUnit.description}</p>
              </div>
              <div className="mode-toggle">
                <button
                  className={`mode-btn ${unitTab === 'notes' ? 'mode-active' : ''}`}
                  onClick={() => setUnitTab('notes')}
                >
                  Notes & One-Liners
                </button>
                <button
                  className={`mode-btn ${unitTab === 'practice' ? 'mode-active' : ''}`}
                  onClick={() => setUnitTab('practice')}
                >
                  Practice MCQs
                </button>
                <button
                  className={`mode-btn ${unitTab === 'exam' ? 'mode-active' : ''}`}
                  onClick={() => setUnitTab('exam')}
                >
                  Exam Simulator
                </button>
              </div>
            </div>

            {unitTab === 'notes' && (
              <div className="notes-layout fade-in">
                <section className="notes-section">
                  <h2 className="subhead">Concise Study Notes</h2>
                  <div className="notes-list">
                    {selectedUnit.notes.map((note, idx) => (
                      <article key={idx} className="note-card">
                        <h3>{note.heading}</h3>
                        <p>{note.content}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="oneliners-section">
                  <h2 className="subhead">High-Yield One-Liners</h2>
                  <ul className="oneliner-list">
                    {selectedUnit.oneLiners.map((line, idx) => (
                      <li key={idx} className="oneliner-item">
                        {line}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="cta-practice-btn"
                    onClick={() => setUnitTab('exam')}
                  >
                    Launch Exam Simulator for This Unit →
                  </button>
                </section>
              </div>
            )}

            {unitTab === 'practice' && (
              <div className="fade-in">
                <div className="filter-bar">
                  {['all', 'low', 'medium', 'advanced'].map((level) => (
                    <button
                      key={level}
                      className={`filter-btn ${difficulty === level ? 'filter-active' : ''}`}
                      onClick={() => setDifficulty(level)}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                  ))}
                </div>

                {filteredQuestions.length === 0 ? (
                  <div className="empty-state">
                    No sample questions for this difficulty level in this unit yet.
                  </div>
                ) : (
                  <div className="question-list">
                    {filteredQuestions.map((q, index) => {
                      const chosen = answers[q.id];
                      const isAnswered = Boolean(chosen);
                      const isCorrect = chosen === q.correctAnswer;
                      const isSaved = saved.includes(q.id);

                      return (
                        <div key={q.id} className="question-card">
                          <div className="q-meta">
                            <div className="q-meta-left">
                              <span className={`diff-badge diff-${q.difficulty}`}>
                                {q.difficulty.toUpperCase()}
                              </span>
                              <span className="exam-tags">{q.exams.join(' • ')}</span>
                            </div>
                            <button
                              className={`star-btn ${isSaved ? 'star-active' : ''}`}
                              onClick={() => toggleSave(q.id)}
                            >
                              {isSaved ? 'Saved ★' : 'Save ☆'}
                            </button>
                          </div>

                          <h3 className="q-text">
                            {index + 1}. {q.question}
                          </h3>

                          <div className="options">
                            {q.options.map((opt) => {
                              let optClass = 'option-btn';
                              if (isAnswered) {
                                if (opt.id === q.correctAnswer) {
                                  optClass += ' option-correct';
                                } else if (opt.id === chosen) {
                                  optClass += ' option-wrong';
                                }
                              }
                              return (
                                <button
                                  key={opt.id}
                                  className={optClass}
                                  onClick={() => handleSelectOption(q, opt.id)}
                                >
                                  <span className="opt-id">{opt.id}</span>
                                  <span>{opt.text}</span>
                                </button>
                              );
                            })}
                          </div>

                          {isAnswered && (
                            <div className="explanation-panel slide-down">
                              <div
                                className={`result-banner ${
                                  isCorrect ? 'banner-correct' : 'banner-wrong'
                                }`}
                              >
                                {isCorrect
                                  ? 'Correct — examine all four options below.'
                                  : 'Incorrect — recorded in your Revision Ledger.'}
                                <button
                                  className="retry-btn"
                                  onClick={() => resetQuestion(q.id)}
                                >
                                  Retry
                                </button>
                              </div>

                              <div className="option-explanations">
                                {q.options.map((opt) => (
                                  <div
                                    key={opt.id}
                                    className={`exp-item ${
                                      opt.id === q.correctAnswer ? 'exp-correct' : ''
                                    }`}
                                  >
                                    <strong>
                                      {opt.id}. {opt.text}
                                      {opt.id === q.correctAnswer ? ' (Correct)' : ''}
                                    </strong>
                                    <p>{opt.explanation}</p>
                                  </div>
                                ))}
                              </div>

                              <div className="connection-box">
                                <strong>Historical Connection:</strong>
                                <p>{q.historicalConnection}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {unitTab === 'exam' && (
              <div className="fade-in">
                {!simStarted && !simSubmitted && (
                  <div className="sim-intro">
                    <h2>Exam Simulator Setup</h2>
                    <p>
                      Explanations remain hidden until you submit or the timer expires.
                      Incorrect answers are automatically sent to your Revision Ledger.
                    </p>
                    <div className="pattern-picker">
                      {Object.entries(EXAM_PATTERNS).map(([key, cfg]) => (
                        <button
                          key={key}
                          className={`pattern-btn ${simPattern === key ? 'pattern-active' : ''}`}
                          onClick={() => setSimPattern(key)}
                        >
                          {cfg.label}
                        </button>
                      ))}
                    </div>
                    <p className="sim-meta">
                      Questions: <strong>{unitQuestionsAll.length}</strong> • Time:{' '}
                      <strong>
                        {formatTime(Math.max(unitQuestionsAll.length * 60, 120))}
                      </strong>{' '}
                      • Max Marks: <strong>{simMaxMarks}</strong>
                    </p>
                    <button className="cta-practice-btn" onClick={startExam}>
                      Begin Exam Simulation
                    </button>
                  </div>
                )}

                {simStarted && activeSimQ && (
                  <div className="sim-layout">
                    <div className="sim-main">
                      <div className="timer-bar">
                        <span>
                          Question {simIndex + 1} of {unitQuestionsAll.length} •{' '}
                          <strong>{rule.label}</strong>
                        </span>
                        <span className={simTimeLeft < 30 ? 'time-low' : ''}>
                          Time Left: <strong>{formatTime(simTimeLeft)}</strong>
                        </span>
                      </div>

                      <div className="question-card">
                        <div className="q-meta">
                          <span className={`diff-badge diff-${activeSimQ.difficulty}`}>
                            {activeSimQ.difficulty.toUpperCase()}
                          </span>
                          <span className="exam-tags">
                            {simMarked.includes(activeSimQ.id) ? 'Marked for Review' : ''}
                          </span>
                        </div>
                        <h3 className="q-text">
                          {simIndex + 1}. {activeSimQ.question}
                        </h3>
                        <div className="options">
                          {activeSimQ.options.map((opt) => {
                            const selected = simAnswers[activeSimQ.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                className={`option-btn ${selected ? 'sim-selected' : ''}`}
                                onClick={() =>
                                  setSimAnswers((prev) => ({
                                    ...prev,
                                    [activeSimQ.id]: opt.id,
                                  }))
                                }
                              >
                                <span className="opt-id">{opt.id}</span>
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="sim-controls">
                          <button
                            className="retry-btn"
                            disabled={simIndex === 0}
                            onClick={() => setSimIndex((i) => Math.max(0, i - 1))}
                          >
                            ← Previous
                          </button>
                          <button
                            className="retry-btn"
                            onClick={() => clearSimResponse(activeSimQ.id)}
                          >
                            Clear Response
                          </button>
                          <button
                            className={`mark-btn ${
                              simMarked.includes(activeSimQ.id) ? 'mark-active' : ''
                            }`}
                            onClick={() => toggleMarkForReview(activeSimQ.id)}
                          >
                            {simMarked.includes(activeSimQ.id)
                              ? 'Unmark Review'
                              : 'Mark for Review'}
                          </button>
                          <button
                            className="next-btn"
                            disabled={simIndex === unitQuestionsAll.length - 1}
                            onClick={() =>
                              setSimIndex((i) =>
                                Math.min(unitQuestionsAll.length - 1, i + 1)
                              )
                            }
                          >
                            Save & Next →
                          </button>
                        </div>
                      </div>
                    </div>

                    <aside className="sim-palette">
                      <h3>Question Palette</h3>
                      <div className="palette-grid">
                        {unitQuestionsAll.map((q, idx) => {
                          const isAns = Boolean(simAnswers[q.id]);
                          const isMark = simMarked.includes(q.id);
                          let cls = 'palette-num';
                          if (isMark) cls += ' p-marked';
                          else if (isAns) cls += ' p-answered';
                          if (idx === simIndex) cls += ' p-current';
                          return (
                            <button
                              key={q.id}
                              className={cls}
                              onClick={() => setSimIndex(idx)}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                      <div className="palette-legend">
                        <span><i className="dot dot-ans" /> Answered</span>
                        <span><i className="dot dot-mark" /> Marked</span>
                        <span><i className="dot dot-unans" /> Unanswered</span>
                      </div>
                      <button className="submit-exam-btn" onClick={finishExam}>
                        Submit Exam
                      </button>
                    </aside>
                  </div>
                )}

                {simSubmitted && (
                  <div className="fade-in">
                    <div className="sim-result-card">
                      <h2>Exam Result — {rule.label}</h2>
                      <div className="result-score">
                        {simScore} / {simMaxMarks}
                      </div>
                      <div className="stats-bar">
                        <div className="stat-card">
                          <span className="stat-value">{simCorrect}</span>
                          <span className="stat-label">Correct</span>
                        </div>
                        <div className="stat-card">
                          <span className="stat-value">{simWrong}</span>
                          <span className="stat-label">Incorrect</span>
                        </div>
                        <div className="stat-card">
                          <span className="stat-value">{simUnattempted}</span>
                          <span className="stat-label">Unattempted</span>
                        </div>
                        <div className="stat-card">
                          <span className="stat-value">{simAccuracy}%</span>
                          <span className="stat-label">Accuracy</span>
                        </div>
                      </div>
                      <button className="cta-practice-btn" onClick={startExam}>
                        Retake Exam Simulation
                      </button>
                    </div>

                    <div className="question-list">
                      {unitQuestionsAll.map((q, idx) => {
                        const chosen = simAnswers[q.id];
                        const statusText = !chosen
                          ? 'Unattempted'
                          : chosen === q.correctAnswer
                          ? `Correct (+${rule.correct})`
                          : `Incorrect (-${rule.penalty})`;
                        return (
                          <div key={q.id} className="question-card">
                            <div className="q-meta">
                              <strong>Q{idx + 1}: {statusText}</strong>
                              <span className="exam-tags">
                                Your Answer: {chosen || 'None'} • Key: {q.correctAnswer}
                              </span>
                            </div>
                            <h3 className="q-text">{q.question}</h3>
                            <div className="option-explanations">
                              {q.options.map((opt) => (
                                <div
                                  key={opt.id}
                                  className={`exp-item ${
                                    opt.id === q.correctAnswer ? 'exp-correct' : ''
                                  }`}
                                >
                                  <strong>
                                    {opt.id}. {opt.text}
                                    {opt.id === q.correctAnswer ? ' (Correct)' : ''}
                                  </strong>
                                  <p>{opt.explanation}</p>
                                </div>
                              ))}
                            </div>
                            <div className="connection-box">
                              <strong>Historical Connection:</strong>
                              <p>{q.historicalConnection}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {view === 'mistakes' && (
          <div className="fade-in">
            <div className="section-header">
              <h1>Revision Ledger</h1>
              <p>Incorrectly answered questions are preserved here for focused revision.</p>
            </div>

            {mistakeQuestions.length === 0 ? (
              <div className="empty-state">
                Your Revision Ledger is empty. Answer a question incorrectly to log it here.
              </div>
            ) : (
              <div className="question-list">
                {mistakeQuestions.map((q) => (
                  <div key={q.id} className="question-card">
                    <div className="q-meta">
                      <span className={`diff-badge diff-${q.difficulty}`}>
                        {q.difficulty.toUpperCase()}
                      </span>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromMistakes(q.id)}
                      >
                        Mark as Revised ✓
                      </button>
                    </div>
                    <h3 className="q-text">{q.question}</h3>
                    <div className="option-explanations">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className={`exp-item ${
                            opt.id === q.correctAnswer ? 'exp-correct' : ''
                          }`}
                        >
                          <strong>
                            {opt.id}. {opt.text}
                            {opt.id === q.correctAnswer ? ' (Correct)' : ''}
                          </strong>
                          <p>{opt.explanation}</p>
                        </div>
                      ))}
                    </div>
                    <div className="connection-box">
                      <strong>Historical Connection:</strong>
                      <p>{q.historicalConnection}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'saved' && (
          <div className="fade-in">
            <div className="section-header">
              <h1>Bookmarked Questions</h1>
              <p>Selected questions saved for pre-exam review.</p>
            </div>

            {savedQuestions.length === 0 ? (
              <div className="empty-state">
                No bookmarked questions yet. Click “Save ☆” on any MCQ to add it here.
              </div>
            ) : (
              <div className="question-list">
                {savedQuestions.map((q) => (
                  <div key={q.id} className="question-card">
                    <div className="q-meta">
                      <span className={`diff-badge diff-${q.difficulty}`}>
                        {q.difficulty.toUpperCase()}
                      </span>
                      <button
                        className="star-btn star-active"
                        onClick={() => toggleSave(q.id)}
                      >
                        Remove ★
                      </button>
                    </div>
                    <h3 className="q-text">{q.question}</h3>
                    <div className="connection-box">
                      <strong>Correct Answer ({q.correctAnswer}):</strong>
                      <p>{q.historicalConnection}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        HistoryPrep — “A people without the knowledge of their past history is like a tree without roots.”
      </footer>
    </div>
  );
}
