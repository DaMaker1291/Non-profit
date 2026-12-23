/** Round-14 Hausa item feedback, batch 1: number, fractions, algebra and graphs. */
export type HausaFeedbackPair = [correct: string, incorrect: string];

export const HA_ASSESSMENT_FEEDBACK_1: Record<string, HausaFeedbackPair> = {
  "place-value:a1": [
    "A 3 040, lamba 3 tana a dubban, lamba 4 tana a gomomi, sifili kuma a ɗaruruwa, shi ya sa ake rubuta 3040.",
    "Lamba 4 tana a gomomi, ba a ɗaruruwa ba: akwai sifili tsakanin 3 da 4. Idan ka manta sifilin ka rubuta 340, 4 za ta koma ɗaruruwa darajar lambar kuma ta canza.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Idan kana ninkawa da lambar gomomi, 1 a cikin 17 tana da daraja 10: 36 × 10 = 360, ba 36 ba. Haɗa 360 + 252 = 612. Idan ka rubuta 36 a jeron ɗaya, za ka samu 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, don haka 27 × 40 = 1 080 da 27 × 3 = 81. Jimilla: 1 080 + 81 = 1 161.",
    "4 a cikin 43 tana da daraja 40, ba 4 ba. Yi 27 × 40 = 1 080 da 27 × 3 = 81; idan ka haɗa 27 × 4 = 108 kawai za ka samu 189, wanda ya yi ƙanƙanta.",
  ],
  "negatives:a1": [
    "Daga −6, matsa matakai 9 zuwa dama: −6 + 9 = 3.",
    "Kada ka haɗa girman lambobi ba tare da duba alama ba: 6 da 9 alamarsu dabam ce. Yi 9 − 6 = 3 ka riƙe alamar babbar lamba, wadda take tabbatacciya. 6 + 9 = 15 yana ɗaukar −6 kamar +6.",
  ],
  "negatives:a6": [
    "A layin lambobi, −9 tana hagu da −4, dukansu kuma hagu da 0: −9, −4, 0, 2.",
    "A lambobi marasa kyau tsari yana juyewa: −9 ƙasa da −4 ce duk da cewa 9 ta fi 4 girma. Rubuta −4, −9, 0, 2 yana kallon girman lamba ne, ba wurinta a layi ba. Lambobi marasa kyau suna zuwa farko, daga mafi nisa da sifili zuwa mafi kusa.",
  ],
  "fractions:a4": [
    "Ninka lamba ta sama da ta ƙasa da 4: (2 × 4)/(3 × 4) = 8/12.",
    "Don 3 ta zama 12 ka ninka lamba ta ƙasa da 4, don haka dole a ninka ta sama da 4: 2 × 4 = 8. Ƙara 4 a kowane ɓangare (6/7) yana canza daraja; ninka ƙasa kawai ma ba ya ba da juzu'i daidai.",
  ],
  "fraction-ops:a1": [
    "Lamba ta ƙasa ɗaya 10: 2/5 = 4/10 da 1/2 = 5/10. Don haka 4/10 + 5/10 = 9/10.",
    "Haɗa sama da ƙasa tare (2/5 + 1/2 = 3/7) kuskure ne da aka saba: ɓangarorin ba su da girma ɗaya. Ka mai da su 10, ka sauya zuwa 4/10 da 5/10 sannan ka haɗa sama kawai: 9/10.",
  ],
  "fraction-ops:a3": [
    "Mai da su juzu'i marasa kyau: 21/5 da 11/4. Da 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Mai da kowane haɗaɗɗen juzu'i juzu'in da bai dace ba (21/5 da 11/4) kafin cirewa; idan ka cire gaba ɗaya da juzu'i daban, 1/5 − 3/4 ta zama mara kyau aro kuma ya ɓace. Da 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Maɓallan guda huɗu duk na farko ne kuma jimirinsu 36.",
    "Jimillar tana iya ɗaukar maɓallan farko kawai: idan 4, 6 ko 9 ta rage, ita ba ta farko ba ce kuma dole a ci gaba da rabawa. 36 = 2 × 2 × 3 × 3; tsayawa a 2 × 2 × 9 bai cika ba.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Tara maimaitawa a saƙanin maɗaukaki: 2 biyu ana rubuta 2², 3 biyu kuma 3². Rubuta 2×2×3×3 ba ya amfani da siffar maɗaukaki da aka nema; 6² ma ba daidai ba ce domin tushe dole ya zama na farko.",
  ],
  "factors-primes:a4": [
    "Maɓallan 9 su ne 1, 3 da 9; na 12 su ne 1, 2, 3, 4, 6 da 12. Maɓallan da suka haɗu su ne 1 da 3.",
    "Maɓalli na haɗin gwiwa dole ya raba 9 da 12 tare. 9 tana raba 9 amma ba 12 ba, 2 kuma tana raba 12 amma ba 9 ba, don haka ba sa shiga. 1 da 3 su ka rage.",
  ],
  "decimals:a1": [
    "Ninka lambobin: 3 × 2 = 6. Kowane maɓalli yana da gida ɗaya na goma, don haka sakamakon yana da gida biyu: 0,06.",
    "Jimillar 0,3 da 0,2 ta fi ƙanƙanta da kowane maɓalli: 3 × 2 = 6 da gida biyu na goma ya zama 0,06. Rubuta 0,6 ko 6 kuskure ne na wurin waƙafi; a haɗa gidajen goma na maɓallan biyu.",
  ],
  "percentages:a1": [
    "18% na 50 = 0,18 × 50 = 9. (Ko: 10% ita ce 5, 8% ita ce 4; 5 + 4 = 9.)",
    "Kashi ɓangare ne na 50, ba lamba ce da a ƙara ba: 18% na 50 ita ce 9, ba 68 ba. Ninka 50 da 0,18 ko haɗa 10% (5) da 8% (4); sakamakon bai kai 50 ba.",
  ],
  "percentages:a4": [
    "£68 kashi 85% ne na asalin farashin, domin an cire 15%. Asalin farashi = 68 ÷ 0,85 = £80. Tabbatarwa: 80 × 0,85 = 68.",
    "Farashin bayan rangwame ba 100% ba ne, kashi 85% ne na asali. Ƙara 15% na £68 (£10,20) zai ba da £78,20, wanda bai isa ba domin an cire rangwamen daga £80. Ka raba 68 da 0,85 ka samu £80.",
  ],
  "order-ops:a1": [
    "Rarrabawa tana zuwa kafin haɗawa: 6 ÷ 2 = 3, sannan 4 + 3 = 7.",
    "Sakamakon 5 ya fito ne daga haɗa 4 + 6 da farko: rarrabawa tana da fifiko a kan haɗawa. Ka yi 6 ÷ 2 = 3 da farko, sannan 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Maɗaukaki da farko: 2² = 4. Sannan ninkawa: 3 × 4 = 12. A ƙarshe haɗawa: 5 + 12 = 17.",
    "Ka ɗauki murabba'in 2 kawai, ba 3 ba: 2² = 4. Idan ka haɗa kafin ninkawa ko ka yi 3², za ka samu wata lamba. Tsari shi ne maɗaukaki, ninkawa, haɗawa: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Ninka ƙididdiga (4 × 3 = 12) ka haɗa maɗauka na tushe ɗaya (2 + 5 = 7): 12x⁷.",
    "A ninkawa, maɗaukan tushe ɗaya ana haɗa su: x² × x⁵ = x⁷, ba x¹⁰ ba. Ƙididdiga kuma ana ninka su (4 × 3 = 12), ba haɗa su ba. Sakamakon 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) tana nufin tushen na uku sannan murabba'i: 27^(1/3) = 3 da 3² = 9.",
    "Lamba ta ƙasa 3 ita ce tushen na uku, ta sama 2 kuma murabba'i: da farko 27^(1/3) = 3, sannan 3² = 9. Ninka 27 da 2/3 ko lissafin 27² = 729 ba ya amfani da ma'anar maɗaukan juzu'i.",
  ],
  "algebra-expressions:a2": [
    "Tara kalmomi iri ɗaya: 8x − 3x = 5x da 5 + 2 = 7. Sakamako: 5x + 7.",
    "Kalmomin da suke da x a gefe, lambobi kuma a gefe: 8x − 3x = 5x da 5 + 2 = 7. Rubuta 11x + 7 yana haɗa 8 da 3 maimakon cirewa; 5x + 5 + 2 bai sauƙaƙa ba.",
  ],
  "algebra-expressions:a3": [
    "Ninka 4 da kowane kalma: 4 × 2x = 8x da 4 × (−3) = −12. Sakamako: 8x − 12.",
    "4 tana ninka kalmomin biyu: 4 × 2x = 8x da 4 × (−3) = −12. Rubuta 8x − 3 yana manta ninka −3; 8x + 12 yana ɓatar da alamar cirewa.",
  ],
  "algebra-expand:a1": [
    "Ninka dukan kalmomi: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Ninka kowane kalma ta bakin farko da kowane kalma ta biyu: x² − 3x + 7x − 21. Kalmomin tsakiya suna ba da +4x. x² − 21 ta manta kalmomin x; x² + 21 ta kose alamar 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 bambancin murabba'ai ne: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Kalmomin biyu duk murabba'ai ne: (5x)² da 7². Bambancin murabba'ai ana rubuta shi a matsayin jimilla sau bambanci: (5x + 7)(5x − 7). (5x − 7)² ba ya aiki domin idan aka buɗe shi −70x ke fitowa.",
  ],
  "linear-equations:a2": [
    "Haɗa 5 a ɓangarorin biyu: 6x = 30. Raba da 6: x = 5.",
    "Don kawar da −5 ka haɗa 5 a ɓangarorin biyu: 6x = 30. Idan ka cire 5 za ka samu 6x = 20 da x ≈ 3,33. Sannan ka raba da 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Cire 2x a ɓangarorin biyu: 2x + 7 = 19. Cire 7: 2x = 12. Raba da 2: x = 6.",
    "Tara x a ɓangare ɗaya: 4x − 2x = 2x, lambobi a ɗaya: 19 − 7 = 12. Don haka 2x = 12 da x = 6. Idan ka canza gefe ba tare da canza alama ba za ka samu 6x = 26 ko x = 1,5.",
  ],
  "coordinates:a2": [
    "Da farko motsi a kwance (3), sannan a tsaye (4 ƙasa = −4): (3, −4).",
    "Wuri yana fara rubuta na kwance sannan na tsaye: 3 dama ita ce x = 3, 4 ƙasa ita ce y = −4. Rubuta (−4, 3) yana musanya layukan; (3, 4) yana manta alamar ƙasa.",
  ],
  "coordinates:a3": [
    "Layin x = −2 a tsaye yake, layin x kuma yana da y = 0, don haka mahaɗarsu (−2, 0).",
    "Layin x = −2 yana ratsa layin x inda y = 0: wurin shi ne (−2, 0). Sanya sifili a gaba, (0, −2), yana neman haɗuwa da layin y.",
  ],
  "straight-lines:a1": [
    "Gangara = canjin y ÷ canjin x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Cire a tsari ɗaya: Δy = 12 − 4 = 8 da Δx = 3 − (−1) = 4, don haka gangara 8 ÷ 4 = 2. Raba a juye za ka samu 0,5; manta alamun biyu na 3 − (−1) yana kuskure ƙasa.",
  ],
  "straight-lines:a3": [
    "Layukan da suka yi daidai suna da gangara ɗaya, −2. Saka (1, 1): 1 = −2(1) + c, don haka c = 3 da y = −2x + 3.",
    "Daidai yana nufin gangara ɗaya −2. Da (1, 1): 1 = −2 + c, don haka c = 3, lissafin y = −2x + 3. Kwafin +5 daga wani layi ko juya gangara yana ba da layin da ba ya ratsa (1, 1).",
  ],
  "quadratics:a2": [
    "Fassara: (x − 2)(x − 5) = 0. Kowane ɓangare na iya zama sifili: x = 2 ko x = 5.",
    "Nemo lambobi biyu da jimirinsu 10 kuma jimillarsu −7: −2 da −5. Don haka (x − 2)(x − 5) = 0 kuma amsoshin x = 2 ko x = 5. Amsa −2 da −5 yana musanya ɓangarori da tushen; 7 da 10 suna amfani da ƙididdiga kai tsaye.",
  ],
  "quadratics:a3": [
    "Bambanci b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Da yake mara kyau ne, babu tushen gaske.",
    "Saka a = 1, b = −4 da c = 5: 16 − 20 = −4. Bambanci mara kyau yana nufin babu amsa ta gaske domin ba a iya ɗaukar tushen murabba'i na lamba mara kyau. Cewa akwai tushe biyu kuskure ne na karanta alamar bambancin.",
  ],
  "surds:a1": [
    "98 = 49 × 2 kuma √49 = 7, don haka √98 = 7√2.",
    "Nemo mafi girman maɓallin murabba'i: 98 = 49 × 2, don haka √98 = √49 × √2 = 7√2. Barin √49 ba a sauƙaƙa ba bai cika ba; 98 ba cikakkiyar murabba'i ba ce.",
  ],
  "surds:a3": [
    "Ninka sama da ƙasa da √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Don cire tushe daga ƙasa, ninka sama da ƙasa da √5: 10√5/5 = 2√5. Ɗaukar murabba'in 10 ko barin tushe a ƙasa ba ya kawar da tushen.",
  ],
  "completing-square:a1": [
    "Raba ƙididdiga 12 da 2 ka samu 6, sannan ka ɗauki murabba'in 6: 36.",
    "Lambar da ke cika murabba'i ita ce rabin ƙididdigar x a murabba'i: (12 ÷ 2)² = 6² = 36. Ɗaukar murabba'in 12 (144) ko amfani da 6 ba tare da murabba'i ba yana manta mataki na ƙarshe.",
  ],
  "completing-square:a2": [
    "Cika murabba'i: (x − 5)² − 25 + 27 = (x − 5)² + 2. Mafi ƙanƙanci shi ne 2.",
    "Ɗauki rabin −10 (−5), ka ɗauki murabba'i (25) ka daidaita: (x − 5)² − 25 + 27 = (x − 5)² + 2. Mafi ƙanƙanci shi ne lambar da ta rage bayan murabba'i, wato 2; amsa 27 ko −25 tana karanta lamba kafin cika murabba'i.",
  ],
};
