/**
 * Métiers liés à chaque activité du test (src/data/optimizedQuestions.js), par code ROME.
 * - direct : l'activité est au cœur du métier ;
 * - proche : le métier s'en rapproche (même matière, même public, même outil).
 * Un code court (« J15 ») vaut pour toute la famille.
 * `texte` complète « Tu aimerais … » sur les cartes de résultats.
 */
export const ACTIVITY_METIERS = {
  r11: {
    texte: 'réparer un vélo',
    direct: ['I1619', 'I1628', 'I1604', 'I1607', 'I1624', 'I1402', 'I1408', 'B1604'],
    proche: ['I1603', 'I1602', 'I1605', 'I1613', 'I1616', 'I1618', 'I1620', 'I1310', 'I1304', 'K2309', 'D1206', 'D1305'],
  },
  r12: {
    texte: 'construire un meuble en bois',
    direct: ['H2206', 'H2207', 'H2208', 'H2201', 'F1503', 'F1501'],
    proche: ['H2202', 'H2209', 'H2210', 'H2213', 'F1504', 'F1625', 'F1616', 'B1806', 'B1404', 'B1505', 'B1401', 'L1527'],
  },
  r13: {
    texte: 'cultiver un potager',
    direct: ['A1433', 'A1414', 'A1416', 'A1440', 'A1441', 'A1405', 'A1301', 'A1208'],
    proche: ['A1203', 'A1418', 'A1447', 'A1420', 'A1429', 'A1437', 'A1302', 'A1304', 'A1206', 'A1202', 'A1204', 'D1209', 'D1219'],
  },
  r14: {
    texte: "utiliser les machines d'un atelier",
    direct: ['H2903', 'H2901', 'H2906', 'H2902', 'H2912', 'H2913', 'H2202'],
    proche: ['H2911', 'H2918', 'H2504', 'H3203', 'H2603', 'H1404', 'I1310', 'M1305', 'E1301', 'H2904', 'H1203'],
  },
  r15: {
    texte: "installer l'électricité dans une maison",
    direct: ['F1602', 'F1134', 'I1309', 'F1628', 'F1610'],
    proche: ['F1605', 'F1629', 'F1622', 'F1620', 'F1603', 'I1315', 'I1305', 'I1306', 'I1335', 'H2602', 'H2605', 'H1209', 'H1236'],
  },
  i11: {
    texte: 'faire des expériences dans un laboratoire',
    direct: ['H1503', 'H1510', 'H1224', 'H1210', 'J1302', 'H1531', 'K2402', 'J1201'],
    proche: ['H1206', 'H1214', 'H1217', 'H1505', 'H1530', 'H1525', 'K1721', 'K2404', 'A1505', 'J1202', 'A1423', 'E1203'],
  },
  i12: {
    texte: 'étudier le fonctionnement du corps humain',
    direct: ['J1102', 'J1132', 'J1119', 'J1126', 'J1404', 'J1408', 'J1306', 'J1201'],
    proche: ['J11', 'J1402', 'J1403', 'J1405', 'J1407', 'J1409', 'J1411', 'J1412', 'J1413', 'J1202', 'J1503', 'J1504', 'G1218', 'K1214', 'A1504', 'H1215'],
  },
  i13: {
    texte: 'résoudre un problème de maths difficile',
    direct: ['K2408', 'K2403', 'M1405', 'M1414', 'C1105', 'M1419'],
    proche: ['M1811', 'M1889', 'M1805', 'M1861', 'F1112', 'F1111', 'M1409', 'K2410', 'K2409', 'M1201', 'C1301', 'M1865'],
  },
  i14: {
    texte: 'étudier les causes du changement climatique',
    direct: ['K2407', 'M1888', 'M1809', 'M1891', 'F1123', 'F1142', 'A1306'],
    proche: ['F1124', 'F1119', 'F1105', 'F1115', 'F1118', 'F1143', 'A1313', 'A1312', 'H1237', 'M1411', 'H1304', 'F1136', 'M1893', 'A1307', 'G1240'],
  },
  i15: {
    texte: 'lire un article sur une découverte scientifique',
    direct: ['K2402', 'K2401', 'G1242', 'H1226', 'M1407', 'K2108'],
    proche: ['K2409', 'K2410', 'K2406', 'K2125', 'K2140', 'K2133', 'K2143', 'E1106', 'H1212', 'H1211', 'H1207', 'K1601'],
  },
  a11: {
    texte: 'dessiner un personnage',
    direct: ['E1211', 'L1510', 'E1205', 'E1207', 'B1101'],
    proche: ['E1125', 'E1210', 'E1129', 'E1206', 'H1204', 'B1805', 'L1520', 'B1303', 'L1501', 'M1831', 'E1128'],
  },
  a12: {
    texte: 'écrire une histoire',
    direct: ['E1102', 'E1119', 'E1106', 'E1125', 'E1126'],
    proche: ['E1105', 'E1108', 'E1114', 'E1116', 'E1121', 'E1111', 'L1306', 'L1301', 'E1127', 'K1603', 'K2107'],
  },
  a13: {
    texte: 'jouer un rôle au théâtre',
    direct: ['L1203', 'L1301', 'L1205', 'L1204'],
    proche: ['L1201', 'L1208', 'L1209', 'L1207', 'L1307', 'L1305', 'L1211', 'L1103', 'L1104', 'G1202', 'L1503', 'L1502', 'E1118'],
  },
  a14: {
    texte: 'composer un morceau de musique',
    direct: ['L1202', 'L1210', 'L1101', 'K2105'],
    proche: ['L1508', 'K2411', 'B15', 'K2121', 'L1205', 'L1103', 'K1105', 'L1302'],
  },
  a15: {
    texte: "imaginer la décoration d'un lieu",
    direct: ['F1102', 'F1139', 'L1513', 'L1524', 'B1301', 'F1140'],
    proche: ['B1302', 'D1506', 'A1206', 'F1101', 'F1121', 'B1806', 'E1117', 'E1107', 'D1209', 'H1204', 'F1624', 'D1212', 'B1102'],
  },
  s11: {
    texte: "aider quelqu'un à comprendre une leçon",
    direct: ['K2106', 'K2107', 'K2129', 'K2122', 'K2137', 'K2113'],
    proche: ['K2111', 'K2109', 'K2127', 'K2130', 'K2136', 'K2115', 'K2104', 'K1107', 'K1203', 'J1406', 'K2110', 'G1242'],
  },
  s12: {
    texte: 'garder de jeunes enfants',
    direct: ['K1303', 'K1202', 'K1307', 'K1308', 'K1310', 'J1304'],
    proche: ['J1507', 'K1313', 'K1309', 'K2106', 'G1203', 'G1235', 'G1237', 'J1115', 'J1109', 'J1104', 'J1412'],
  },
  s13: {
    texte: 'écouter une personne qui traverse un moment difficile',
    direct: ['K1104', 'K1221', 'K1201', 'K1207', 'K1204', 'K1205', 'K1101'],
    proche: ['K1208', 'K1210', 'K1102', 'K1801', 'K1211', 'K1220', 'K1105', 'J1131', 'K1225', 'K1217', 'D1436', 'K2115'],
  },
  s14: {
    texte: "prendre soin d'une personne malade",
    direct: ['J1506', 'J1501', 'J1102', 'J1305'],
    proche: ['J15', 'J1127', 'J1124', 'J1104', 'J1308', 'J1310', 'J1301', 'J1404', 'J1403', 'K1302', 'K1314', 'K1220', 'J1115', 'J1116'],
  },
  s15: {
    texte: 'animer un atelier pour des personnes âgées',
    direct: ['K1206', 'K1217', 'K1306', 'G1202', 'G1212', 'J1414'],
    proche: ['K1302', 'K1314', 'K1311', 'K1312', 'J1403', 'J1415', 'J1116', 'K1105', 'K1213', 'G1239', 'G1238', 'D1237', 'K1218'],
  },
  e11: {
    texte: 'créer ton entreprise',
    direct: ['M1301', 'M1302', 'K1804', 'M1717'],
    proche: ['M1303', 'D1301', 'D1302', 'G1408', 'G1805', 'D1220', 'A1416', 'M1864', 'K1802', 'E1113', 'D1305', 'M1429', 'M1305'],
  },
  e12: {
    texte: 'vendre un produit à des clients',
    direct: ['D1401', 'D1403', 'D1410', 'D1404', 'D1214', 'C1504', 'D1407'],
    proche: ['D1211', 'D1212', 'D1221', 'D1210', 'D1402', 'D1416', 'D1433', 'C1102', 'C1206', 'G1303', 'D1405', 'D1501', 'D1227', 'D1302'],
  },
  e13: {
    texte: 'diriger une équipe',
    direct: ['M1506', 'M1301', 'D1504', 'G1402', 'F1202', 'H2504'],
    proche: ['D1406', 'D1502', 'D1417', 'M1303', 'M1503', 'H2502', 'H2510', 'F1201', 'N1302', 'G1601', 'K1219', 'D1302', 'M1707', 'K1702', 'J1502'],
  },
  e14: {
    texte: 'convaincre un public de soutenir ton projet',
    direct: ['E1103', 'E1112', 'E1401', 'E1109', 'M1705'],
    proche: ['E1101', 'E1118', 'E1124', 'M1718', 'E1406', 'E1413', 'K1904', 'K1418', 'L1303', 'M1418', 'K2310', 'E1127', 'G1102'],
  },
  e15: {
    texte: 'négocier un contrat',
    direct: ['M1101', 'M1102', 'D1402', 'H1102', 'D1433', 'C1504', 'L1303'],
    proche: ['C1103', 'C1208', 'M1219', 'D1418', 'D1419', 'C1503', 'E1409', 'N1201', 'K1901', 'K1903', 'D1420', 'C1203', 'C1506'],
  },
  c11: {
    texte: "tenir les comptes d'une association",
    direct: ['M1203', 'M1213', 'M1225', 'M1211', 'M1608'],
    proche: ['M1204', 'M1206', 'M1207', 'M1202', 'M1210', 'M1215', 'M1222', 'M1507', 'K1510', 'K1503', 'M1611', 'M1223'],
  },
  c12: {
    texte: 'classer des documents',
    direct: ['K1601', 'K1603', 'M1602', 'M1607', 'M1605'],
    proche: ['M1606', 'M1621', 'M1609', 'K1406', 'C1401', 'K1606', 'K1607', 'K1909', 'M1612', 'K1602', 'N1110'],
  },
  c13: {
    texte: "vérifier qu'un dossier ne contient pas d'erreur",
    direct: ['K1503', 'C1109', 'C1209', 'K1902', 'K1909', 'M1602'],
    proche: ['K1501', 'K1511', 'C1107', 'C1110', 'C1202', 'M1202', 'M1215', 'H1305', 'H1507', 'N1203', 'M1509', 'K1906', 'C1502', 'M1501'],
  },
  c14: {
    texte: "préparer le planning d'une équipe",
    direct: ['M1604', 'H1401', 'M1501', 'N4203', 'N4204', 'L1509'],
    proche: ['M1607', 'M1212', 'H1403', 'N1301', 'N1303', 'E1107', 'M1828', 'M1502', 'M1217', 'N3205', 'J1510', 'L1304', 'M1509', 'K1308'],
  },
  c15: {
    texte: 'mettre à jour un tableau de chiffres',
    direct: ['M1204', 'M1419', 'M1507', 'M1222', 'M1225', 'M1606'],
    proche: ['M1201', 'M1414', 'M1430', 'M1403', 'M1213', 'M1208', 'F1108', 'F1106', 'C1302', 'M1894', 'H1403', 'K2134', 'M1611'],
  },
};
