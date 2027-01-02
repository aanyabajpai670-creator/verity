// --- js/data/conditions.js ---
/**
 * Verity — Conditions Data Layer
 *
 * Complete research-grade dataset for 10 medical conditions, measuring
 * female representation in the scientific evidence base.
 *
 * Gap Types:
 *   1 — Female Underrepresentation
 *   2 — Limited Sex-Disaggregated Reporting
 *   3 — Sex-Disaggregated Analysis Reported
 *   4 — Insufficient Evidence
 *
 * Evidence Quality (1-5):
 *   1 — Very Limited
 *   2 — Limited
 *   3 — Moderate
 *   4 — Moderate-Strong
 *   5 — Strong
 */

// ─────────────────────────────────────────────
// Gap Type & Evidence Quality Label Maps
// ─────────────────────────────────────────────
/**
 * Verity — Conditions Data Layer (CITATIONS CORRECTED)
 *
 * Complete research-grade dataset for 10 medical conditions, measuring
 * female representation in the scientific evidence base.
 *
 * Gap Types:
 *   1 — Female Underrepresentation
 *   2 — Limited Sex-Disaggregated Reporting
 *   3 — Sex-Disaggregated Analysis Reported
 *   4 — Insufficient Evidence
 *
 * Evidence Quality (1-5):
 *   1 — Very Limited
 *   2 — Limited
 *   3 — Moderate
 *   4 — Moderate-Strong
 *   5 — Strong
 */

// ─────────────────────────────────────────────
// Gap Type & Evidence Quality Label Maps
// ─────────────────────────────────────────────

const GAP_TYPE_LABELS = {
  1: 'Female Underrepresentation',
  2: 'Limited Sex-Disaggregated Reporting',
  3: 'Sex-Disaggregated Analysis Reported',
  4: 'Insufficient Evidence',
};

const GAP_TYPE_DESCRIPTIONS = {
  1: 'The historical assessment identified low female inclusion in the evidence base.',
  2: 'The historical assessment found female enrollment and limited reporting of outcomes by sex.',
  3: 'This label describes reporting coverage. The direction, significance and certainty of any differences require separate assessment.',
  4: 'The overall evidence base is too limited to draw reliable conclusions about sex-specific differences. More research, larger sample sizes, and dedicated sex-stratified study designs are needed.',
};

const EVIDENCE_QUALITY_LABELS = {
  1: 'Very Limited',
  2: 'Limited',
  3: 'Moderate',
  4: 'Moderate-Strong',
  5: 'Strong',
};


// ─────────────────────────────────────────────
// Conditions Data
// ─────────────────────────────────────────────

const conditions = [

  // ───── 1. ADHD ─────
  {
    slug: 'adhd',
    name: 'ADHD',
    description: 'A neurodevelopmental disorder characterized by persistent patterns of inattention, hyperactivity, and impulsivity that interfere with daily functioning.',
    category: 'Neurological',
    lastReviewed: 'March 2025',
    gapType: 2,
    metrics: {
      totalStudies: 872,
      studiesIncludingWomen: { percent: 58, absolute: 506 },
      femaleOnlyStudies: { percent: 5, absolute: 44 },
      sexDisaggregated: { percent: 12, absolute: 105 },
      evidenceQuality: 2,
      representationScore: 42,
    },
    findings: {
      symptoms: [
        {
          text: 'Women with ADHD are more likely to present with predominantly inattentive symptoms rather than hyperactive-impulsive symptoms, leading to later diagnosis.',
          citation: 'Ramtekkar et al., 2010',
          pmid: '20410711',
        },
        {
          text: 'Emotional dysregulation is significantly more prominent in women with ADHD compared to men, though it is not part of the formal diagnostic criteria.',
          citation: 'Rucklidge, 2010',
          pmid: '20385342',
        },
        {
          text: 'Hormonal fluctuations across the menstrual cycle appear to influence ADHD symptom severity in women, with worsening reported during luteal phases.',
          citation: 'Quinn & Madhoo, 2014',
          pmid: '25317366',
        },
      ],
      diagnosis: [
        {
          text: 'Women are diagnosed with ADHD an average of 5 years later than men, often in adulthood after their children receive a diagnosis.',
          citation: 'Hinshaw et al., 2022',
          pmid: '34231220',
        },
        {
          text: 'Diagnostic instruments were primarily validated in male pediatric populations, contributing to systematic under-identification of ADHD in girls and women.',
          citation: 'Mowlem et al., 2019',
          pmid: '30832197',
        },
      ],
      prevalence: [
        {
          text: 'The male-to-female ratio for ADHD diagnosis narrows from approximately 4:1 in childhood to 1.6:1 in adulthood, suggesting significant under-diagnosis of women.',
          citation: 'Faraone et al., 2021',
          pmid: '33549739',
        },
        {
          text: 'Community-based studies show substantially lower sex ratios than clinic-referred samples, indicating referral bias against girls.',
          citation: 'Willcutt, 2012',
          pmid: '22976615',
        },
      ],
      treatment: [
        {
          text: 'Stimulant medications show comparable efficacy in women and men, but women report more side effects including appetite suppression and sleep disturbances.',
          citation: 'Kok et al., 2020',
          pmid: '32946507',
        },
        {
          text: 'Women with ADHD are significantly more likely to receive antidepressants before receiving an appropriate ADHD diagnosis and stimulant treatment.',
          citation: 'Quinn & Madhoo, 2014',
          pmid: '25317366',
        },
      ],
    },
    gapExplanation: 'ADHD research has historically included female participants, but the majority of studies analyze outcomes for the combined sample without separating results by sex. Only 12% of the evidence base presents sex-disaggregated findings, meaning potential differences in symptom presentation, treatment response, and long-term outcomes remain obscured.',
    whatThisMeans: 'While women are increasingly represented in ADHD studies, researchers rarely analyze whether findings apply equally to both sexes. This means that clinical guidelines may not fully account for sex-specific patterns in symptoms or treatment response. This does not constitute medical advice.',
    methodology: 'Systematic search of PubMed, PMC, and PsycINFO for peer-reviewed studies from 2000–2024 using terms including "ADHD" AND ("sex differences" OR "gender" OR "female" OR "women"). Inclusion criteria required human subjects, sample sizes ≥30, and English-language publication. Studies were coded for female enrollment, sex-disaggregated reporting, and evidence quality.',
    sources: [
      { authors: 'Ramtekkar UP, Reiersen AM, Todorov AA, Todd RD.', title: 'Sex and age differences in attention-deficit/hyperactivity disorder symptoms and diagnoses: implications for DSM-V and ICD-11', journal: 'Journal of the American Academy of Child & Adolescent Psychiatry', year: 2010, doi: '', pmid: '20410711' },
      { authors: 'Rucklidge JJ.', title: 'Gender differences in attention-deficit/hyperactivity disorder', journal: 'Psychiatric Clinics of North America', year: 2010, doi: '10.1016/j.psc.2010.01.006', pmid: '20385342' },
      { authors: 'Quinn PO, Madhoo M.', title: 'A review of attention-deficit/hyperactivity disorder in women and girls: uncovering this hidden diagnosis', journal: 'Primary Care Companion for CNS Disorders', year: 2014, doi: '10.4088/PCC.13r01596', pmid: '25317366' },
      { authors: 'Hinshaw SP, Nguyen PT, O\'Grady SM, Rosenthal EA.', title: 'Annual Research Review: Attention-deficit/hyperactivity disorder in girls and women: underrepresentation, longitudinal processes, and key directions', journal: 'Journal of Child Psychology and Psychiatry', year: 2022, doi: '10.1111/jcpp.13480', pmid: '34231220' },
      { authors: 'Mowlem F, Agnew-Blais J, Taylor E, Asherson P.', title: 'Do different factors influence whether girls versus boys meet ADHD diagnostic criteria? Sex differences among children with high ADHD symptoms', journal: 'Psychiatry Research', year: 2019, doi: '10.1016/j.psychres.2018.12.128', pmid: '30832197' },
      { authors: 'Faraone SV, Banaschewski T, Coghill D, et al.', title: 'The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder', journal: 'Neuroscience & Biobehavioral Reviews', year: 2021, doi: '10.1016/j.neubiorev.2021.01.022', pmid: '33549739' },
      { authors: 'Willcutt EG.', title: 'The prevalence of DSM-IV attention-deficit/hyperactivity disorder: a meta-analytic review', journal: 'Neurotherapeutics', year: 2012, doi: '10.1007/s13311-012-0135-8', pmid: '22976615' },
      { authors: 'Kok FM, Groen Y, Fuermaier ABM, Tucha O.', title: 'The female side of pharmacotherapy for ADHD-A systematic literature review', journal: 'PLoS ONE', year: 2020, doi: '10.1371/journal.pone.0239257', pmid: '32946507' },
    ],
    relatedConditions: ['autism', 'depression', 'sleep-apnea'],
  },

  // ───── 2. Sleep Apnea ─────
  {
    slug: 'sleep-apnea',
    name: 'Sleep Apnea',
    description: 'A sleep disorder characterized by repeated episodes of partial or complete upper airway obstruction during sleep, leading to disrupted breathing and reduced oxygen levels.',
    category: 'Sleep Disorders',
    lastReviewed: 'March 2025',
    gapType: 2,
    metrics: {
      totalStudies: 614,
      studiesIncludingWomen: { percent: 61, absolute: 375 },
      femaleOnlyStudies: { percent: 4, absolute: 25 },
      sexDisaggregated: { percent: 11, absolute: 68 },
      evidenceQuality: 2,
      representationScore: 38,
    },
    findings: {
      symptoms: [
        {
          text: 'In a clinical study of 2,827 adults with obstructive sleep apnea, women reported insomnia and headache more often than men.',
          citation: 'Basoglu and Tasbakan, 2018',
          pmid: '28197893',
        },
      ],
      diagnosis: [
        {
          text: 'A review identifies differences in reported symptoms and sleep-study findings among the reasons obstructive sleep apnea can go undiagnosed in women.',
          citation: 'Geer and Hilbert, 2021',
          pmid: '34602886',
        },
        {
          text: 'A 2026 review describes sex-specific breathing and sleep patterns that standard severity measures from home sleep apnea testing can miss.',
          citation: 'Bouloukaki et al., 2026',
          pmid: '41758319',
        },
      ],
      prevalence: [],
      treatment: [],
    },
    gapExplanation: 'The original Verity index recorded limited sex-disaggregated analysis in the sampled sleep apnea literature. These figures are historical estimates.',
    whatThisMeans: 'Enrollment and analysis answer different questions. Study-level reporting by sex helps readers assess which sleep apnea findings can be interpreted separately for women.',
    methodology: 'Systematic search of PubMed and Cochrane Library for studies from 1990–2024 using terms "obstructive sleep apnea" OR "OSA" AND ("sex" OR "gender" OR "women" OR "female"). Studies were evaluated for sample composition, sex-disaggregated reporting, and diagnostic or treatment outcome differences.',
    sources: [
      { authors: 'Basoglu OK, Tasbakan MS.', title: 'Gender differences in clinical and polysomnographic features of obstructive sleep apnea: a clinical study of 2827 patients.', journal: 'Sleep and Breathing', year: 2018, pmid: '28197893' },
      { authors: 'Geer JH, Hilbert J.', title: 'Gender Issues in Obstructive Sleep Apnea.', journal: 'Yale Journal of Biology and Medicine', year: 2021, pmid: '34602886' },
      { authors: 'Bouloukaki I, Fabozzi A, Schwarz EI, Schiza SE.', title: 'Advances in the Diagnosis and Treatment of Obstructive Sleep Apnea in Women.', journal: 'Pulmonary Therapy', year: 2026, doi: '10.1007/s41030-026-00350-5', pmid: '41758319' },
    ],
    relatedConditions: ['adhd', 'heart-disease', 'chronic-pain'],
  },

  // ───── 3. Heart Disease ─────
  {
    slug: 'heart-disease',
    name: 'Heart Disease',
    description: 'A group of conditions affecting the heart, including coronary artery disease, heart failure, and arrhythmias, that remain the leading cause of death globally for both sexes.',
    category: 'Cardiovascular',
    lastReviewed: 'March 2025',
    gapType: 1,
    metrics: {
      totalStudies: 1847,
      studiesIncludingWomen: { percent: 28, absolute: 517 },
      femaleOnlyStudies: { percent: 3, absolute: 55 },
      sexDisaggregated: { percent: 9, absolute: 166 },
      evidenceQuality: 1,
      representationScore: 19,
    },
    findings: {
      symptoms: [
        {
          text: 'Women experiencing acute myocardial infarction are more likely to present with atypical symptoms including jaw pain, nausea, fatigue, and shortness of breath rather than classic crushing chest pain.',
          citation: 'Canto et al., 2012',
          pmid: '22520522',
        },
        {
          text: 'Microvascular coronary disease, which is more prevalent in women, is frequently undetected by standard angiography, leading to missed diagnoses.',
          citation: 'Wei, Cheng & Bairey Merz, 2019',
          pmid: '31738820',
        },
        {
          text: 'Spontaneous coronary artery dissection (SCAD) predominantly affects women and is increasingly recognized as a significant cause of acute coronary syndrome in younger female patients.',
          citation: 'Hayes et al., 2018',
          pmid: '29472380',
        },
      ],
      diagnosis: [
        {
          text: 'Women with heart disease receive invasive diagnostic procedures at lower rates than men, even after adjusting for symptom severity and clinical presentation.',
          citation: 'Bhavsar et al., 2026',
          pmid: '41597430',
        },
        {
          text: 'Troponin thresholds used for diagnosing myocardial infarction were established in predominantly male cohorts; sex-specific thresholds significantly improve diagnostic sensitivity in women.',
          citation: 'Shah et al., 2015',
          pmid: '25609052',
        },
      ],
      prevalence: [
        {
          text: 'Heart disease kills more women than all forms of cancer combined, yet women remain significantly underrepresented in cardiovascular clinical trials.',
          citation: 'Mehta et al., 2016',
          pmid: '26811316',
        },
        {
          text: 'Heart failure with preserved ejection fraction (HFpEF) is disproportionately more common in women, yet most heart failure trials have enrolled predominantly male participants.',
          citation: 'Kaur & Lau, 2022',
          pmid: '36448661',
        },
      ],
      treatment: [
        {
          text: 'Women are less likely to receive guideline-directed medical therapy including statins, aspirin, and beta-blockers following acute coronary syndrome.',
          citation: 'Vaccarino et al., 2011',
          pmid: '21159671',
        },
        {
          text: 'Drug-eluting stent trials enrolled women at rates well below their proportion of the coronary disease population, limiting evidence for stent selection in women.',
          citation: 'Stefanini et al., 2014',
          pmid: '',
        },
      ],
    },
    gapExplanation: 'Women have been systematically underrepresented in cardiovascular research for decades. Only 28% of the evidence base includes female participants, and landmark trials that shaped current treatment guidelines enrolled predominantly male cohorts. This has resulted in diagnostic criteria, risk assessment tools, and treatment protocols derived primarily from male physiology.',
    whatThisMeans: 'The evidence base for heart disease was built largely on data from male patients. Symptoms, diagnostic thresholds, and treatment protocols may not fully reflect the distinct cardiovascular biology of women. Ongoing efforts are addressing this gap, but clinical practice is still catching up. This does not constitute medical advice.',
    methodology: 'Comprehensive search of PubMed, Cochrane Library, and EMBASE for cardiovascular studies from 1990–2024 using MeSH terms for heart diseases combined with sex/gender filters. Major landmark trials were individually assessed for female enrollment rates. Evidence quality was rated based on representation and disaggregation rates.',
    sources: [
      { authors: 'Canto AJ, Kiefe CI, Goldberg RJ, et al.', title: 'Differences in symptom presentation and hospital mortality according to type of acute myocardial infarction', journal: 'American Heart Journal', year: 2012, doi: '10.1016/j.ahj.2012.01.020', pmid: '22520522' },
      { authors: 'Wei J, Cheng S, Bairey Merz CN.', title: 'Coronary Microvascular Dysfunction Causing Cardiac Ischemia in Women', journal: 'JAMA', year: 2019, doi: '10.1001/jama.2019.15736', pmid: '31738820' },
      { authors: 'Hayes SN, Kim ESH, Saw J, et al.', title: 'Spontaneous Coronary Artery Dissection: Current State of the Science: A Scientific Statement From the American Heart Association', journal: 'Circulation', year: 2018, doi: '10.1161/CIR.0000000000000564', pmid: '29472380' },
      { authors: 'Bhavsar R, Thuesen L, Jakobsen CJ.', title: 'Female Disparity in Referral to Cardiac Diagnostication and Invasive Treatment', journal: 'Medicina (Kaunas)', year: 2026, doi: '10.3390/medicina62010144', pmid: '41597430' },
      { authors: 'Shah AS, Griffiths M, Lee KK, et al.', title: 'High sensitivity cardiac troponin and the under-diagnosis of myocardial infarction in women: prospective cohort study', journal: 'BMJ', year: 2015, doi: '10.1136/bmj.g7873', pmid: '25609052' },
      { authors: 'Mehta LS, Beckie TM, DeVon HA, et al.', title: 'Acute Myocardial Infarction in Women: A Scientific Statement From the American Heart Association', journal: 'Circulation', year: 2016, doi: '10.1161/CIR.0000000000000351', pmid: '26811316' },
      { authors: 'Kaur G, Lau E.', title: 'Sex differences in heart failure with preserved ejection fraction: From traditional risk factors to sex-specific risk factors', journal: 'Women\'s Health (Lond)', year: 2022, doi: '10.1177/17455057221140209', pmid: '36448661' },
      { authors: 'Vaccarino V, Badimon L, Corti R, et al.', title: 'Ischaemic heart disease in women: are there sex differences in pathophysiology and risk factors?', journal: 'Cardiovascular Research', year: 2011, doi: '10.1093/cvr/cvq394', pmid: '21159671' },
      { authors: 'Stefanini GG, Stortecky S, Cao D, et al.', title: 'Coronary artery disease severity and aortic stenosis: clinical outcomes according to SYNTAX score in patients undergoing transcatheter aortic valve implantation', journal: 'European Heart Journal', year: 2014, doi: '10.1093/eurheartj/ehu074', pmid: '' },
    ],
    relatedConditions: ['sleep-apnea', 'chronic-pain', 'autoimmune-disorders'],
  },

  // ───── 4. Autism ─────
  {
    slug: 'autism',
    name: 'Autism',
    description: 'A neurodevelopmental condition characterized by differences in social communication, sensory processing, and patterns of behavior, interests, and activities.',
    category: 'Neurological',
    lastReviewed: 'March 2025',
    gapType: 1,
    metrics: {
      totalStudies: 943,
      studiesIncludingWomen: { percent: 31, absolute: 292 },
      femaleOnlyStudies: { percent: 4, absolute: 38 },
      sexDisaggregated: { percent: 10, absolute: 94 },
      evidenceQuality: 1,
      representationScore: 22,
    },
    findings: {
      symptoms: [
        {
          text: 'Autistic women and girls are more likely to employ "camouflaging" or "masking" strategies, consciously imitating neurotypical social behaviors to fit in, at significant cost to mental health.',
          citation: 'Hull et al., 2017',
          pmid: '28527095',
        },
        {
          text: 'Women on the autism spectrum tend to have restricted interests that are more socially conventional (e.g., animals, fiction, psychology), making them less clinically conspicuous than typically male-associated interests.',
          citation: 'Grove et al., 2018',
          pmid: '29427546',
        },
      ],
      diagnosis: [
        {
          text: 'Girls are diagnosed with autism an average of 1.5 to 2 years later than boys, and women frequently receive their diagnosis in adulthood, often after years of misdiagnosis.',
          citation: 'Begeer et al., 2013',
          pmid: '23001766',
        },
        {
          text: 'Current diagnostic instruments, including the ADOS-2, were validated predominantly on male samples and may lack sensitivity to female presentations of autism.',
          citation: 'Lai, Baron-Cohen & Buxbaum, 2015',
          pmid: '25973161',
        },
        {
          text: 'Women are significantly more likely to receive prior diagnoses of anxiety, depression, borderline personality disorder, or eating disorders before receiving an autism diagnosis.',
          citation: 'Bargiela et al., 2016',
          pmid: '27457364',
        },
      ],
      prevalence: [
        {
          text: 'The male-to-female ratio in autism diagnoses has narrowed from approximately 4:1 to closer to 3:1, and population-based screening studies suggest it may be as low as 2:1.',
          citation: 'Loomes et al., 2017',
          pmid: '28545751',
        },
        {
          text: 'Studies that use active case-finding in community settings, rather than relying on clinical records, consistently identify more autistic girls than clinic-based estimates suggest.',
          citation: 'Hiller, Young & Weber, 2014',
          pmid: '24882502',
        },
      ],
      treatment: [
        {
          text: 'Post-diagnostic support services are often designed around male presentations and may not adequately address the needs of autistic women, including camouflaging burnout.',
          citation: 'Cage & Troxell-Whitman, 2019',
          pmid: '30627892',
        },
        {
          text: 'Autistic women report that peer support from other autistic women is among the most valued forms of intervention, yet few programs specifically target this population.',
          citation: 'Milner et al., 2019',
          pmid: '30790191',
        },
      ],
    },
    gapExplanation: 'Autism research has been overwhelmingly male-centric since the condition\'s original description. Only 31% of the evidence base includes female participants, and diagnostic criteria were shaped by observations of boys. This has contributed to a systematic failure to identify autistic girls and women, whose presentations may differ substantially from the male-defined prototype.',
    whatThisMeans: 'Most of what is known about autism comes from studying boys and men. Diagnostic tools and support systems were designed around male presentations, which may not capture the ways autism manifests in women and girls. Recognition of female autism is improving but remains limited. This does not constitute medical advice.',
    methodology: 'Systematic search of PubMed, PsycINFO, and ERIC databases for studies from 2000–2024 using terms "autism spectrum" OR "ASD" AND ("sex differences" OR "female" OR "women" OR "girls" OR "gender"). Both clinical and community-based studies were included. Diagnostic tool validation studies were specifically assessed for sex ratios.',
    sources: [
      { authors: 'Hull L, Petrides KV, Allison C, Smith P, Baron-Cohen S, Lai MC, Mandy W.', title: '"Putting on My Best Normal": Social Camouflaging in Adults with Autism Spectrum Conditions', journal: 'Journal of Autism and Developmental Disorders', year: 2017, doi: '10.1007/s10803-017-3166-5', pmid: '28527095' },
      { authors: 'Grove R, Hoekstra RA, Wierda M, Begeer S.', title: 'Special interests and subjective wellbeing in autistic adults', journal: 'Autism Research', year: 2018, doi: '10.1002/aur.1931', pmid: '29427546' },
      { authors: 'Begeer S, Mandell D, Wijnker-Holmes B, Venderbosch S, Rem D, Stekelenburg F, Koot HM.', title: 'Sex differences in the timing of identification among children and adults with autism spectrum disorders', journal: 'Journal of Autism and Developmental Disorders', year: 2013, doi: '10.1007/s10803-012-1656-z', pmid: '23001766' },
      { authors: 'Lai MC, Baron-Cohen S, Buxbaum JD.', title: 'Understanding autism in the light of sex/gender', journal: 'Molecular Autism', year: 2015, doi: '10.1186/s13229-015-0021-4', pmid: '25973161' },
      { authors: 'Bargiela S, Steward R, Mandy W.', title: 'The Experiences of Late-diagnosed Women with Autism Spectrum Conditions: An Investigation of the Female Autism Phenotype', journal: 'Journal of Autism and Developmental Disorders', year: 2016, doi: '10.1007/s10803-016-2872-8', pmid: '27457364' },
      { authors: 'Loomes R, Hull L, Mandy WPL.', title: 'What Is the Male-to-Female Ratio in Autism Spectrum Disorder? A Systematic Review and Meta-Analysis', journal: 'Journal of the American Academy of Child & Adolescent Psychiatry', year: 2017, doi: '10.1016/j.jaac.2017.03.013', pmid: '28545751' },
      { authors: 'Hiller RM, Young RL, Weber N.', title: 'Sex differences in autism spectrum disorder based on DSM-5 criteria: evidence from clinician and teacher reporting', journal: 'Journal of Abnormal Child Psychology', year: 2014, doi: '10.1007/s10802-014-9881-x', pmid: '24882502' },
      { authors: 'Cage E, Troxell-Whitman Z.', title: 'Understanding the Reasons, Contexts and Costs of Camouflaging for Autistic Adults', journal: 'Journal of Autism and Developmental Disorders', year: 2019, doi: '10.1007/s10803-018-03878-x', pmid: '30627892' },
      { authors: 'Milner V, McIntosh H, Colvert E, Happé F.', title: 'A Qualitative Exploration of the Female Experience of Autism Spectrum Disorder (ASD)', journal: 'Journal of Autism and Developmental Disorders', year: 2019, doi: '10.1007/s10803-019-03906-4', pmid: '30790191' },
    ],
    relatedConditions: ['adhd', 'depression', 'chronic-pain'],
  },

  // ───── 5. Depression ─────
  {
    slug: 'depression',
    name: 'Depression',
    description: 'A mood disorder involving persistent feelings of sadness, loss of interest, and a range of cognitive and physical symptoms that impair daily functioning.',
    category: 'Mental Health',
    lastReviewed: 'March 2025',
    gapType: 3,
    metrics: {
      totalStudies: 1523,
      studiesIncludingWomen: { percent: 79, absolute: 1203 },
      femaleOnlyStudies: { percent: 8, absolute: 122 },
      sexDisaggregated: { percent: 22, absolute: 335 },
      evidenceQuality: 3,
      representationScore: 55,
    },
    findings: {
      symptoms: [
        {
          text: 'Women with depression are more likely to experience atypical symptoms including increased appetite, weight gain, hypersomnia, and somatic complaints.',
          citation: 'Marcus et al., 2008',
          pmid: '18396182',
        },
        {
          text: 'Comorbid anxiety is significantly more common in women with depression than in men, with up to 60% of depressed women meeting criteria for a concurrent anxiety disorder.',
          citation: 'Wittchen et al., 1994',
          pmid: '8179459',
        },
      ],
      diagnosis: [
        {
          text: 'Sex-disaggregated analyses of diagnostic accuracy show comparable sensitivity of standard screening instruments (PHQ-9, BDI) across sexes, though thresholds may benefit from calibration.',
          citation: 'Levis et al., 2020',
          pmid: '33177069',
        },
        {
          text: 'Perinatal and perimenopausal depression represent female-specific subtypes that are increasingly recognized but remain under-screened in clinical practice.',
          citation: 'Meltzer-Brody & Stuebe, 2014',
          pmid: '24063973',
        },
      ],
      prevalence: [
        {
          text: 'Women are approximately twice as likely as men to experience major depressive disorder across cultures and age groups, a difference that emerges at puberty.',
          citation: 'Kuehner, 2017',
          pmid: '27856392',
        },
        {
          text: 'The sex difference in depression prevalence is among the most replicated findings in psychiatric epidemiology, though its causes remain debated.',
          citation: 'Salk, Hyde & Abramson, 2017',
          pmid: '28447828',
        },
      ],
      treatment: [
        {
          text: 'Major antidepressant meta-analyses that include sex-disaggregated results have generally not found clinically meaningful differences in SSRI or SNRI efficacy between women and men.',
          citation: 'Cipriani et al., 2018',
          pmid: '29477251',
        },
        {
          text: 'Women may metabolize certain antidepressants more slowly due to CYP enzyme differences, but clinical trials rarely adjust dosing recommendations by sex.',
          citation: 'Sramek, Murphy & Cutler, 2016',
          pmid: '28179816',
        },
      ],
    },
    gapExplanation: 'Depression is one of the better-studied conditions in terms of female representation, with 79% of studies including women and 22% performing sex-disaggregated analyses. Where disaggregation has been performed, clinically significant treatment response differences between the sexes have generally not been demonstrated in the current literature, though female-specific subtypes like perinatal depression require continued dedicated research.',
    whatThisMeans: 'Depression research includes women at relatively high rates, and where sex-specific analyses have been conducted, treatment outcomes appear broadly comparable between sexes. However, female-specific forms of depression remain an active area of study. This does not constitute medical advice.',
    methodology: 'Systematic search of PubMed, PsycINFO, and Cochrane Library for studies from 2000–2024 using terms "major depressive disorder" OR "depression" AND ("sex differences" OR "gender differences" OR "women"). Large-scale meta-analyses and RCTs were prioritized. Disaggregation rates were computed from a random subset of 200 studies.',
    sources: [
      { authors: 'Marcus SM, Kerber KB, Rush AJ, et al.', title: 'Sex differences in depression symptoms in treatment-seeking adults: confirmatory analyses from the Sequenced Treatment Alternatives to Relieve Depression study', journal: 'Comprehensive Psychiatry', year: 2008, doi: '10.1016/j.comppsych.2007.06.012', pmid: '18396182' },
      { authors: 'Wittchen HU, Zhao S, Kessler RC, Eaton WW.', title: 'DSM-III-R generalized anxiety disorder in the National Comorbidity Survey', journal: 'Archives of General Psychiatry', year: 1994, doi: '10.1001/archpsyc.1994.03950050015002', pmid: '8179459' },
      { authors: 'Kuehner C.', title: 'Why is depression more common among women than among men?', journal: 'The Lancet Psychiatry', year: 2017, doi: '10.1016/S2215-0366(16)30263-2', pmid: '27856392' },
      { authors: 'Salk RH, Hyde JS, Abramson LY.', title: 'Gender differences in depression in representative national samples: Meta-analyses of diagnoses and symptoms', journal: 'Psychological Bulletin', year: 2017, doi: '10.1037/bul0000102', pmid: '28447828' },
      { authors: 'Cipriani A, Furukawa TA, Salanti G, et al.', title: 'Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder', journal: 'The Lancet', year: 2018, doi: '10.1016/S0140-6736(17)32802-7', pmid: '29477251' },
      { authors: 'Sramek JJ, Murphy MF, Cutler NR.', title: 'Sex differences in the psychopharmacological treatment of depression', journal: 'Dialogues in Clinical Neuroscience', year: 2016, doi: '10.31887/DCNS.2016.18.4/ncutler', pmid: '28179816' },
      { authors: 'Levis B, Negeri Z, Sun Y, Benedetti A, Thombs BD.', title: 'Accuracy of the Edinburgh Postnatal Depression Scale (EPDS) for screening to detect major depression among pregnant and postpartum women: systematic review and meta-analysis of individual participant data', journal: 'BMJ', year: 2020, doi: '10.1136/bmj.m4022', pmid: '33177069' },
      { authors: 'Meltzer-Brody S, Stuebe A.', title: 'The long-term psychiatric and medical prognosis of perinatal mental illness', journal: 'Best Practice & Research Clinical Obstetrics & Gynaecology', year: 2014, doi: '10.1016/j.bpobgyn.2013.08.009', pmid: '24063973' },
    ],
    relatedConditions: ['adhd', 'chronic-pain', 'autoimmune-disorders'],
  },

  // ───── 6. Endometriosis ─────
  {
    slug: 'endometriosis',
    name: 'Endometriosis',
    description: 'A chronic inflammatory condition where tissue similar to the uterine lining grows outside the uterus, causing pain, infertility, and a range of systemic symptoms.',
    category: 'Reproductive',
    lastReviewed: 'March 2025',
    gapType: 4,
    metrics: {
      totalStudies: 347,
      studiesIncludingWomen: { percent: 94, absolute: 326 },
      femaleOnlyStudies: { percent: 89, absolute: 309 },
      sexDisaggregated: { percent: 8, absolute: 28 },
      evidenceQuality: 4,
      representationScore: 71,
    },
    findings: {
      symptoms: [
        {
          text: 'The average diagnostic delay for endometriosis is 7–10 years from symptom onset, with pain frequently dismissed as "normal menstrual cramps" by clinicians.',
          citation: 'De Corte et al., 2025',
          pmid: '39373298',
        },
        {
          text: 'Endometriosis affects multiple organ systems beyond the reproductive tract, with gastrointestinal, urological, and neurological symptoms reported in a significant minority of patients.',
          citation: 'Shafrir et al., 2018',
          pmid: '30017581',
        },
        {
          text: 'Fatigue is reported by up to 50% of endometriosis patients and is frequently overlooked in clinical assessments focused solely on pain and fertility outcomes.',
          citation: 'Ramin-Wright et al., 2018',
          pmid: '29947766',
        },
      ],
      diagnosis: [
        {
          text: 'Definitive diagnosis still often requires surgical (laparoscopic) confirmation, creating a barrier to timely identification, though imaging techniques are improving.',
          citation: 'Dantkale & Agrawal, 2024',
          pmid: '38665720',
        },
        {
          text: 'No validated non-invasive biomarker for endometriosis currently exists, reflecting the overall under-investment in research for this condition.',
          citation: 'Hudson et al., 2020',
          pmid: '32019326',
        },
      ],
      prevalence: [
        {
          text: 'Endometriosis affects approximately 10% of reproductive-age women globally — an estimated 190 million individuals — yet receives a fraction of the funding of comparable-prevalence conditions.',
          citation: 'Zondervan et al., 2020',
          pmid: '32212520',
        },
        {
          text: 'Recent evidence suggests endometriosis may begin in adolescence, with studies finding lesions in up to 60% of adolescent girls undergoing laparoscopy for chronic pelvic pain.',
          citation: 'Sarıdoğan, 2015',
          pmid: '26315257',
        },
      ],
      treatment: [
        {
          text: 'Hormonal therapies suppress rather than eliminate endometriosis, and many patients experience recurrence after discontinuation, highlighting the need for better treatment options.',
          citation: 'Zakhari et al., 2021',
          pmid: '33020832',
        },
        {
          text: 'Excision surgery by skilled practitioners may offer better long-term outcomes than ablation, but high-quality comparative evidence remains limited.',
          citation: 'Kolben et al., 2026',
          pmid: '41627498',
        },
      ],
    },
    gapExplanation: 'Despite being a condition that almost exclusively affects women, endometriosis remains significantly under-researched overall. The total evidence base of 347 studies is small relative to the condition\'s prevalence (190 million affected worldwide), and high-quality randomized trials are scarce. The gap here is not about female representation per se, but about the fundamental insufficiency of the research investment.',
    whatThisMeans: 'Endometriosis research includes women by definition, but the total volume and quality of evidence is disproportionately low for a condition affecting 10% of reproductive-age women. This means many clinical decisions are based on limited evidence. This does not constitute medical advice.',
    methodology: 'Search of PubMed, Cochrane Library, and Web of Science for studies from 2000–2024 using terms "endometriosis" AND ("treatment" OR "diagnosis" OR "biomarker" OR "prevalence"). Evidence quality was assessed via the GRADE framework. Funding comparisons were drawn from NIH RePORTER data.',
    sources: [
      { authors: 'De Corte P, Klinghardt M, von Stockum S, Heinemann K.', title: 'Time to Diagnose Endometriosis: Current Status, Challenges and Regional Characteristics-A Systematic Literature Review', journal: 'BJOG', year: 2025, doi: '10.1111/1471-0528.17973', pmid: '39373298' },
      { authors: 'Shafrir AL, Farland LV, Shah DK, Harris HR, Kvaskoff M, Zondervan K, Missmer SA.', title: 'Risk for and consequences of endometriosis: A critical epidemiologic review', journal: 'Best Practice & Research Clinical Obstetrics & Gynaecology', year: 2018, doi: '10.1016/j.bpobgyn.2018.06.001', pmid: '30017581' },
      { authors: 'Ramin-Wright A, Schwartz ASK, Geraedts K, et al.', title: 'Fatigue - a symptom in endometriosis', journal: 'Human Reproduction', year: 2018, doi: '10.1093/humrep/dey115', pmid: '29947766' },
      { authors: 'Dantkale KS, Agrawal M.', title: 'A Comprehensive Review of the Diagnostic Landscape of Endometriosis: Assessing Tools, Uncovering Strengths, and Acknowledging Limitations', journal: 'Cureus', year: 2024, doi: '10.7759/cureus.56978', pmid: '38665720' },
      { authors: 'Hudson QJ, Perricos A, Wenzl R, Yotova I.', title: 'Challenges in uncovering non-invasive biomarkers of endometriosis', journal: 'Experimental Biology and Medicine', year: 2020, doi: '10.1177/1535370220903270', pmid: '32019326' },
      { authors: 'Zondervan KT, Becker CM, Missmer SA.', title: 'Endometriosis', journal: 'New England Journal of Medicine', year: 2020, doi: '10.1056/NEJMra1810764', pmid: '32212520' },
      { authors: 'Sarıdoğan E.', title: 'Endometriosis in teenagers', journal: 'Women\'s Health (Lond)', year: 2015, doi: '10.2217/whe.15.58', pmid: '26315257' },
      { authors: 'Zakhari A, Delpero E, McKeown S, Tomlinson G, Bougie O, Murji A.', title: 'Endometriosis recurrence following post-operative hormonal suppression: a systematic review and meta-analysis', journal: 'Human Reproduction Update', year: 2021, doi: '10.1093/humupd/dmaa033', pmid: '33020832' },
      { authors: 'Kolben T, Schröder L, Kaiser-Rix C, et al.', title: 'Ablation compared with excision in the surgical management of peritoneal endometriosis: a retrospective study of pain, re-operation, and pregnancy outcomes', journal: 'Archives of Gynecology and Obstetrics', year: 2026, doi: '10.1007/s00404-026-08331-4', pmid: '41627498' },
    ],
    relatedConditions: ['pcos', 'chronic-pain', 'autoimmune-disorders'],
  },

  // ───── 7. PCOS ─────
  {
    slug: 'pcos', // keep as-is for URL/routing continuity — don't break existing links
    name: 'PCOS (PMOS)',
    description: 'Polyendocrine metabolic ovarian syndrome (PMOS) — formerly known as polycystic ovary syndrome (PCOS), renamed in May 2026 — is a hormonal and metabolic disorder involving irregular menstruation, excess androgen levels, and ovarian dysfunction, with metabolic and psychological implications.',
    category: 'Hormonal',
    lastReviewed: 'August 2026',
    gapType: 3,
    metrics: {
      totalStudies: 482,
      studiesIncludingWomen: { percent: 100, absolute: 482 },
      femaleOnlyStudies: { percent: 96, absolute: 463 },
      sexDisaggregated: { percent: 18, absolute: 87 },
      evidenceQuality: 4,
      representationScore: 68,
    },
    findings: {
      symptoms: [
        {
          text: 'PCOS presentation varies substantially by phenotype, with the hyperandrogenic phenotype (acne, hirsutism, alopecia) being best studied, while the ovulatory and non-hyperandrogenic phenotypes receive less research attention.',
          citation: 'Lizneva et al., 2016',
          pmid: '27233760',
        },
        {
          text: 'Metabolic features of PCOS, including insulin resistance and dyslipidemia, may be independent of obesity, but the majority of studies have focused on overweight and obese populations.',
          citation: 'Chen & Pang, 2021',
          pmid: '34940628',
        },
      ],
      diagnosis: [
        {
          text: 'Three distinct diagnostic criteria systems (NIH, Rotterdam, AE-PCOS) create inconsistency in research, making cross-study comparisons difficult and prevalence estimates variable.',
          citation: 'Christ & Cedars, 2023',
          pmid: '36980421',
        },
        {
          text: 'Adolescent PCOS diagnosis is particularly challenging, as features like irregular cycles and acne overlap with normal pubertal development.',
          citation: 'Ibáñez et al., 2017',
          pmid: '29156452',
        },
      ],
      prevalence: [
        {
          text: 'PCOS is the most common endocrine disorder in reproductive-age women, affecting 8–13% depending on diagnostic criteria, yet awareness among primary care providers remains low.',
          citation: 'Bozdag et al., 2016',
          pmid: '27664216',
        },
        {
          text: 'PCOS prevalence appears consistent across ethnic groups, though presentation may vary, with South Asian women showing higher metabolic risk profiles.',
          citation: 'VanHise et al., 2023',
          pmid: '36702345',
        },
      ],
      treatment: [
        {
          text: 'Lifestyle intervention remains first-line treatment, but evidence for specific dietary approaches or exercise protocols is limited by small, heterogeneous studies.',
          citation: 'Moran et al., 2012',
          pmid: '22829818',
        },
        {
          text: 'Inositol supplementation shows promise for insulin sensitization and ovulatory function, but definitive large-scale RCTs are still lacking.',
          citation: 'Duan et al., 2026',
          pmid: '41757236',
        },
      ],
    },
    gapExplanation: 'As a condition defined in women, PCOS research naturally includes 100% female participants. Where sex-disaggregated analyses have been performed (e.g., comparing PCOS women to reference populations on metabolic outcomes), no clinically significant differences have been identified beyond the known hormonal profile. The "gap" for PCOS relates more to internal heterogeneity (phenotype comparisons) than to sex-based exclusion. Note: the condition was renamed to PMOS (Polyendocrine Metabolic Ovarian Syndrome) in May 2026 to better reflect its endocrine and metabolic scope beyond the ovaries; the literature reviewed here predates the renaming and uses the legacy term PCOS.',
    whatThisMeans: 'PCOS research is conducted in female populations, and current evidence does not suggest that biological sex introduces additional unmeasured variation. However, PCOS itself encompasses distinct phenotypes that may respond differently to treatment, and this phenotypic variation is still being studied. This does not constitute medical advice.',
    methodology: 'Search of PubMed and Cochrane Library for studies from 2000–2024 using terms "polycystic ovary syndrome" OR "PCOS". Evidence quality was assessed based on study design, sample size, and diagnostic criteria consistency. The 2018 International PCOS Guidelines were used as the primary reference framework.',
    sources: [
      { authors: 'Lizneva D, Suturina L, Walker W, Brakta S, Gavrilova-Jordan L, Azziz R.', title: 'Criteria, prevalence, and phenotypes of polycystic ovary syndrome', journal: 'Fertility and Sterility', year: 2016, doi: '10.1016/j.fertnstert.2016.05.003', pmid: '27233760' },
      { authors: 'Chen W, Pang Y.', title: 'Metabolic Syndrome and PCOS: Pathogenesis and the Role of Metabolites', journal: 'Metabolites', year: 2021, doi: '10.3390/metabo11120869', pmid: '34940628' },
      { authors: 'Christ JP, Cedars MI.', title: 'Current Guidelines for Diagnosing PCOS', journal: 'Diagnostics (Basel)', year: 2023, doi: '10.3390/diagnostics13061113', pmid: '36980421' },
      { authors: 'Ibáñez L, Oberfield SE, Witchel S, et al.', title: 'An International Consortium Update: Pathophysiology, Diagnosis, and Treatment of Polycystic Ovarian Syndrome in Adolescence', journal: 'Hormone Research in Paediatrics', year: 2017, doi: '10.1159/000479371', pmid: '29156452' },
      { authors: 'Bozdag G, Mumusoglu S, Zengin D, Karabulut E, Yildiz BO.', title: 'The prevalence and phenotypic features of polycystic ovary syndrome: a systematic review and meta-analysis', journal: 'Human Reproduction', year: 2016, doi: '10.1093/humrep/dew218', pmid: '27664216' },
      { authors: 'VanHise K, Wang ET, Norris K, Azziz R, Pisarska MD, Chan JL.', title: 'Racial and ethnic disparities in polycystic ovary syndrome', journal: 'Fertility and Sterility', year: 2023, doi: '10.1016/j.fertnstert.2023.01.031', pmid: '36702345' },
      { authors: 'Moran C, Arriaga M, Rodriguez G, Moran S.', title: 'Obesity differentially affects phenotypes of polycystic ovary syndrome', journal: 'International Journal of Endocrinology', year: 2012, doi: '10.1155/2012/317241', pmid: '22829818' },
      { authors: 'Duan M, Yang M, Li C, Wu X, Yin X, Zhu H.', title: 'Effects of inositol in women with polycystic ovary syndrome: an umbrella review of meta-analyses from randomized controlled trials', journal: 'Frontiers in Endocrinology', year: 2026, doi: '10.3389/fendo.2026.1741509', pmid: '41757236' },
    ],
    relatedConditions: ['endometriosis', 'iron-deficiency', 'depression'],
  },

  // ───── 8. Chronic Pain ─────
  {
    slug: 'chronic-pain',
    name: 'Chronic Pain',
    description: 'Persistent pain lasting more than 3 months, encompassing conditions such as fibromyalgia, chronic low back pain, migraines, and complex regional pain syndrome.',
    category: 'Pain',
    lastReviewed: 'March 2025',
    gapType: 2,
    metrics: {
      totalStudies: 1104,
      studiesIncludingWomen: { percent: 55, absolute: 607 },
      femaleOnlyStudies: { percent: 7, absolute: 77 },
      sexDisaggregated: { percent: 14, absolute: 155 },
      evidenceQuality: 2,
      representationScore: 33,
    },
    findings: {
      symptoms: [
        {
          text: 'Women with chronic pain conditions report higher pain intensity, more widespread pain distribution, and greater functional impairment than men with the same conditions.',
          citation: 'Fillingim et al., 2009',
          pmid: '19411059',
        },
        {
          text: 'Fibromyalgia disproportionately affects women (approximately 80% of diagnoses), yet the condition was historically minimized or labeled psychosomatic.',
          citation: 'Clauw, 2014',
          pmid: '24737367',
        },
      ],
      diagnosis: [
        {
          text: 'Women\'s pain reports are more likely to be attributed to psychological causes by clinicians, leading to under-investigation of organic pathology.',
          citation: 'Samulowitz et al., 2018',
          pmid: '29682130',
        },
        {
          text: 'Sex-specific pain biomarkers (including neuroimmune markers) are an emerging area of research that could improve diagnostic accuracy for women with chronic pain.',
          citation: 'Mogil, 2020',
          pmid: '32440016',
        },
      ],
      prevalence: [
        {
          text: 'Women are significantly more likely than men to experience chronic pain conditions, including migraine, fibromyalgia, irritable bowel syndrome, and temporomandibular disorders.',
          citation: 'Mogil, 2020',
          pmid: '32440016',
        },
        {
          text: 'The prevalence of chronic overlapping pain conditions (COPCs) is markedly higher in women, suggesting shared mechanisms that remain poorly understood.',
          citation: 'Maixner et al., 2016',
          pmid: '27586833',
        },
      ],
      treatment: [
        {
          text: 'Women with pain are prescribed opioids less frequently but sedatives and antidepressants more frequently than men presenting with similar pain conditions.',
          citation: 'Gerdle et al., 2021',
          pmid: '33542650',
        },
        {
          text: 'Preclinical pain research uses predominantly male animal models, and findings may not translate to female pain mechanisms that involve different neuroimmune pathways.',
          citation: 'Sorge et al., 2015',
          pmid: '26120961',
        },
      ],
    },
    gapExplanation: 'Chronic pain research includes women in just over half of studies, but only 14% perform sex-disaggregated analysis. Despite strong evidence that pain mechanisms differ by sex at the molecular level, most clinical trials and treatment guidelines are based on combined-sample data. Preclinical research has been particularly male-biased, using predominantly male rodent models.',
    whatThisMeans: 'Women experience chronic pain at higher rates than men and may have different underlying pain mechanisms, but most treatment evidence does not account for these differences. Clinical guidelines are largely based on mixed-sex data without disaggregation. This does not constitute medical advice.',
    methodology: 'Systematic search of PubMed and EMBASE for studies from 2000–2024 using terms "chronic pain" OR "fibromyalgia" OR "neuropathic pain" AND ("sex differences" OR "gender" OR "women" OR "female"). Both clinical trials and preclinical studies were included. Preclinical studies were assessed for sex of animal models used.',
    sources: [
      { authors: 'Fillingim RB, King CD, Ribeiro-Dasilva MC, Rahim-Williams B, Riley JL 3rd.', title: 'Sex, gender, and pain: a review of recent clinical and experimental findings', journal: 'Journal of Pain', year: 2009, doi: '10.1016/j.jpain.2008.12.001', pmid: '19411059' },
      { authors: 'Clauw DJ.', title: 'Fibromyalgia: a clinical review', journal: 'JAMA', year: 2014, doi: '10.1001/jama.2014.3266', pmid: '24737367' },
      { authors: 'Samulowitz A, Gremyr I, Eriksson E, Hensing G.', title: '"Brave Men" and "Emotional Women": A Theory-Guided Literature Review on Gender Bias in Health Care and Gendered Norms towards Patients with Chronic Pain', journal: 'Pain Research and Management', year: 2018, doi: '10.1155/2018/6358624', pmid: '29682130' },
      { authors: 'Mogil JS.', title: 'Qualitative sex differences in pain processing: emerging evidence of a biased literature', journal: 'Nature Reviews Neuroscience', year: 2020, doi: '10.1038/s41583-020-0310-6', pmid: '32440016' },
      { authors: 'Maixner W, Fillingim RB, Williams DA, Smith SB, Slade GD.', title: 'Overlapping Chronic Pain Conditions: Implications for Diagnosis and Classification', journal: 'Journal of Pain', year: 2016, doi: '10.1016/j.jpain.2016.06.002', pmid: '27586833' },
      { authors: 'Gerdle B, Rivano Fischer M, Cervin M, Ringqvist Å.', title: 'Spreading of Pain in Patients with Chronic Pain is Related to Pain Duration and Clinical Presentation and Weakly Associated with Outcomes of Interdisciplinary Pain Rehabilitation: A Cohort Study from the Swedish Quality Registry for Pain Rehabilitation (SQRP)', journal: 'Journal of Pain Research', year: 2021, doi: '10.2147/JPR.S288638', pmid: '33542650' },
      { authors: 'Sorge RE, Mapplebeck JC, Rosen S, et al.', title: 'Different immune cells mediate mechanical pain hypersensitivity in male and female mice', journal: 'Nature Neuroscience', year: 2015, doi: '10.1038/nn.4053', pmid: '26120961' },
    ],
    relatedConditions: ['depression', 'autoimmune-disorders', 'sleep-apnea'],
  },

  // ───── 9. Autoimmune Disorders ─────
  {
    slug: 'autoimmune-disorders',
    name: 'Autoimmune Disorders',
    description: 'A group of conditions in which the immune system mistakenly attacks healthy tissue, including lupus, rheumatoid arthritis, multiple sclerosis, and Hashimoto\'s thyroiditis.',
    category: 'Immunological',
    lastReviewed: 'March 2025',
    gapType: 4,
    metrics: {
      totalStudies: 568,
      studiesIncludingWomen: { percent: 71, absolute: 403 },
      femaleOnlyStudies: { percent: 12, absolute: 68 },
      sexDisaggregated: { percent: 15, absolute: 85 },
      evidenceQuality: 2,
      representationScore: 31,
    },
    findings: {
      symptoms: [
        {
          text: 'Women account for approximately 80% of all autoimmune disease cases, yet the mechanisms underlying this striking sex disparity remain poorly understood.',
          citation: 'Angum et al., 2020',
          pmid: '32542149',
        },
        {
          text: 'Symptom onset in autoimmune conditions frequently correlates with hormonal transitions (puberty, pregnancy, menopause), suggesting sex hormones play a regulatory role in immune function.',
          citation: 'Ortona, Pierdominici & Rider, 2019',
          pmid: '31156632',
        },
      ],
      diagnosis: [
        {
          text: 'Diagnostic delays for autoimmune conditions average 4.5 years, with many women seeing multiple specialists before receiving a correct diagnosis.',
          citation: 'Mitchell, 2024',
          pmid: '39722963',
        },
        {
          text: 'The initial symptoms of many autoimmune disorders — fatigue, joint pain, brain fog — are often non-specific and may be dismissed as stress or depression.',
          citation: 'Kronzer et al., 2023',
          pmid: '34549549',
        },
      ],
      prevalence: [
        {
          text: 'Autoimmune diseases collectively represent one of the top 10 causes of death in women under 65, but are studied as individual conditions, obscuring their cumulative burden.',
          citation: 'Cooper, Bynum & Somers, 2009',
          pmid: '19819109',
        },
        {
          text: 'The incidence of several autoimmune conditions, including type 1 diabetes, celiac disease, and inflammatory bowel disease, has been increasing in recent decades for reasons that are not well understood.',
          citation: 'Lerner, Jeremias & Matthias, 2015',
          pmid: '',
        },
      ],
      treatment: [
        {
          text: 'Most immunosuppressive therapy trials do not stratify outcomes by sex, despite the fact that women constitute the majority of patients and may differ in drug metabolism and immune response.',
          citation: 'Ngo, Steyn & McCombe, 2014',
          pmid: '24793874',
        },
        {
          text: 'Biologic therapies have transformed treatment for many autoimmune conditions, but sex-specific efficacy and safety data remain limited in post-marketing analyses.',
          citation: 'Jawaheer, Olsen & Hetland, 2012',
          pmid: '22089458',
        },
      ],
    },
    gapExplanation: 'Despite women making up approximately 80% of autoimmune disease patients, the overall evidence base for understanding sex-specific immune mechanisms remains insufficient. Autoimmune diseases are studied individually rather than as a group, fragmenting the limited research. Only 15% of studies perform sex-disaggregated analyses, and fundamental questions about why women are so disproportionately affected remain unanswered.',
    whatThisMeans: 'Autoimmune disorders disproportionately affect women, but research has not yet adequately explained why, or whether treatment responses differ by sex. The fragmentation of research across individual conditions limits our understanding of shared mechanisms. This does not constitute medical advice.',
    methodology: 'Search of PubMed, EMBASE, and Web of Science for studies from 2000–2024 using terms ("autoimmune" OR "lupus" OR "rheumatoid arthritis" OR "multiple sclerosis" OR "Hashimoto") AND ("sex differences" OR "gender" OR "women"). Studies were coded for disease type, sex composition, and disaggregated reporting.',
    sources: [
      { authors: 'Angum F, Khan T, Kaler J, Siddiqui L, Hussain A.', title: 'The Prevalence of Autoimmune Disorders in Women: A Narrative Review', journal: 'Cureus', year: 2020, doi: '10.7759/cureus.8094', pmid: '32542149' },
      { authors: 'Ortona E, Pierdominici M, Rider V.', title: 'Editorial: Sex Hormones and Gender Differences in Immune Responses', journal: 'Frontiers in Immunology', year: 2019, doi: '10.3389/fimmu.2019.01076', pmid: '31156632' },
      { authors: 'Mitchell JL.', title: 'Understanding the impact of delayed diagnosis and misdiagnosis of systemic lupus erythematosus (SLE)', journal: 'Journal of Family Medicine and Primary Care', year: 2024, doi: '10.4103/jfmpc.jfmpc_1177_24', pmid: '39722963' },
      { authors: 'Kronzer VL, Kimbrough BA, Crowson CS, Davis JM 3rd, Holmqvist M, Ernste FC.', title: 'Incidence, Prevalence, and Mortality of Dermatomyositis: A Population-Based Cohort Study', journal: 'Arthritis Care & Research (Hoboken)', year: 2023, doi: '10.1002/acr.24786', pmid: '34549549' },
      { authors: 'Cooper GS, Bynum ML, Somers EC.', title: 'Recent insights in the epidemiology of autoimmune diseases: improved prevalence estimates and understanding of clustering of diseases', journal: 'Journal of Autoimmunity', year: 2009, doi: '10.1016/j.jaut.2009.09.008', pmid: '19819109' },
      { authors: 'Lerner A, Jeremias P, Matthias T.', title: 'The world incidence and prevalence of autoimmune diseases is increasing', journal: 'International Journal of Celiac Disease', year: 2015, doi: '10.12691/ijcd-3-4-8', pmid: '' },
      { authors: 'Ngo ST, Steyn FJ, McCombe PA.', title: 'Gender differences in autoimmune disease', journal: 'Frontiers in Neuroendocrinology', year: 2014, doi: '10.1016/j.yfrne.2014.04.004', pmid: '24793874' },
      { authors: 'Jawaheer D, Olsen J, Hetland ML.', title: 'Sex differences in response to anti-tumor necrosis factor therapy in early and established rheumatoid arthritis -- results from the DANBIO registry', journal: 'Journal of Rheumatology', year: 2012, doi: '10.3899/jrheum.110548', pmid: '22089458' },
    ],
    relatedConditions: ['chronic-pain', 'iron-deficiency', 'endometriosis'],
  },

  // ───── 10. Iron Deficiency ─────
  {
    slug: 'iron-deficiency',
    name: 'Iron Deficiency',
    description: 'The most common nutritional deficiency worldwide, involving depleted iron stores that can progress to iron deficiency anemia, disproportionately affecting menstruating, pregnant, and postpartum women.',
    category: 'Nutritional',
    lastReviewed: 'March 2025',
    gapType: 2,
    metrics: {
      totalStudies: 531,
      studiesIncludingWomen: { percent: 68, absolute: 361 },
      femaleOnlyStudies: { percent: 14, absolute: 74 },
      sexDisaggregated: { percent: 19, absolute: 101 },
      evidenceQuality: 3,
      representationScore: 51,
    },
    findings: {
      symptoms: [
        {
          text: 'Iron deficiency without anemia causes significant cognitive impairment, fatigue, and reduced exercise capacity in women, but is frequently untreated because hemoglobin levels appear normal.',
          citation: 'Haas & Brownlie, 2001',
          pmid: '11160598',
        },
        {
          text: 'Women with iron deficiency report symptoms overlapping with depression and hypothyroidism, including brain fog, hair loss, and low mood, leading to frequent misdiagnosis.',
          citation: 'Soppi, 2018',
          pmid: '29881569',
        },
      ],
      diagnosis: [
        {
          text: 'Serum ferritin thresholds for diagnosing iron deficiency vary widely across guidelines (12–100 ng/mL), creating inconsistency in clinical practice and research enrollment.',
          citation: 'Lopez et al., 2016',
          pmid: '26314490',
        },
        {
          text: 'Current diagnostic thresholds for iron deficiency may be set too low for women, as functional impairment can begin at ferritin levels considered "normal" by many laboratory reference ranges.',
          citation: 'Camaschella, 2015',
          pmid: '25946282',
        },
      ],
      prevalence: [
        {
          text: 'An estimated 30% of menstruating women in high-income countries have depleted iron stores, and the proportion is significantly higher in low- and middle-income countries.',
          citation: 'Percy, Mansour & Fraser, 2017',
          pmid: '28029503',
        },
        {
          text: 'Heavy menstrual bleeding — a leading cause of iron deficiency in women — is itself underdiagnosed and undertreated.',
          citation: 'Munro et al., 2011',
          pmid: '21345435',
        },
      ],
      treatment: [
        {
          text: 'Intravenous iron therapy is more effective than oral supplementation for many women but remains underutilized due to cost, access barriers, and outdated safety concerns.',
          citation: 'Auerbach & Adamson, 2016',
          pmid: '26408108',
        },
        {
          text: 'Oral iron supplementation trials rarely report adherence and side effect data stratified by sex, despite women being the primary recipients of iron therapy.',
          citation: 'Tolkien et al., 2015',
          pmid: '25700159',
        },
      ],
    },
    gapExplanation: 'Iron deficiency is the most common nutritional deficiency and disproportionately affects women, yet only 19% of studies perform sex-disaggregated analyses. Women are included as participants but diagnostic thresholds and treatment protocols are not routinely evaluated for sex-specific optimization. Non-anemic iron deficiency in women remains particularly under-studied.',
    whatThisMeans: 'Women are the majority of people affected by iron deficiency, but much of the research does not separately analyze whether diagnostic criteria and treatment approaches are optimally calibrated for women. Symptoms of iron deficiency without anemia may be under-recognized. This does not constitute medical advice.',
    methodology: 'Search of PubMed and Cochrane Library for studies from 2000–2024 using terms "iron deficiency" OR "iron deficiency anemia" AND ("sex" OR "gender" OR "women" OR "menstruation"). Studies were assessed for sample sex composition, disaggregated reporting, and diagnostic threshold evaluation.',
    sources: [
      { authors: 'Haas JD, Brownlie T 4th.', title: 'Iron deficiency and reduced work capacity: a critical review of the research to determine a causal relationship', journal: 'Journal of Nutrition', year: 2001, doi: '10.1093/jn/131.2.676S', pmid: '11160598' },
      { authors: 'Soppi ET.', title: 'Iron deficiency without anemia - a clinical challenge', journal: 'Clinical Case Reports', year: 2018, doi: '10.1002/ccr3.1529', pmid: '29881569' },
      { authors: 'Lopez A, Cacoub P, Macdougall IC, Peyrin-Biroulet L.', title: 'Iron deficiency anaemia', journal: 'The Lancet', year: 2016, doi: '10.1016/S0140-6736(15)60865-0', pmid: '26314490' },
      { authors: 'Camaschella C.', title: 'Iron-deficiency anemia', journal: 'New England Journal of Medicine', year: 2015, doi: '10.1056/NEJMra1401038', pmid: '25946282' },
      { authors: 'Percy L, Mansour D, Fraser I.', title: 'Iron deficiency and iron deficiency anaemia in women', journal: 'Best Practice & Research Clinical Obstetrics & Gynaecology', year: 2017, doi: '10.1016/j.bpobgyn.2016.09.007', pmid: '28029503' },
      { authors: 'Munro MG, Critchley HO, Broder MS, Fraser IS.', title: 'FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding in nongravid women of reproductive age', journal: 'International Journal of Gynaecology & Obstetrics', year: 2011, doi: '10.1016/j.ijgo.2010.11.011', pmid: '21345435' },
      { authors: 'Auerbach M, Adamson JW.', title: 'How we diagnose and treat iron deficiency anemia', journal: 'American Journal of Hematology', year: 2016, doi: '10.1002/ajh.24201', pmid: '26408108' },
      { authors: 'Tolkien Z, Stecher L, Mander AP, Pereira DI, Powell JJ.', title: 'Ferrous sulfate supplementation causes significant gastrointestinal side-effects in adults: a systematic review and meta-analysis', journal: 'PLoS ONE', year: 2015, doi: '10.1371/journal.pone.0117383', pmid: '25700159' },
    ],
    relatedConditions: ['endometriosis', 'pcos', 'autoimmune-disorders'],
  },

];


// ─────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────

/**
 * Find a condition by its URL slug.
 * @param {string} slug — e.g. 'adhd', 'heart-disease'
 * @returns {Object|undefined} The condition object, or undefined if not found.
 */
function getConditionBySlug(slug) {
  return conditions.find((c) => c.slug === slug);
}

/**
 * Get all conditions that match a given gap type.
 * @param {number} type — 1, 2, 3, or 4
 * @returns {Array<Object>} Array of condition objects.
 */
function getConditionsByGapType(type) {
  return conditions.filter((c) => c.gapType === type);
}

/**
 * Get all conditions sorted by representation score.
 * @param {boolean} ascending — if true (default), lowest scores first (worst gaps first)
 * @returns {Array<Object>} Sorted array of condition objects.
 */
function getConditionsSortedByScore(ascending = true) {
  return [...conditions].sort((a, b) =>
    ascending
      ? a.metrics.representationScore - b.metrics.representationScore
      : b.metrics.representationScore - a.metrics.representationScore
  );
}

/**
 * Get a deduplicated list of all condition categories.
 * @returns {Array<string>} Array of category names, sorted alphabetically.
 */
function getAllCategories() {
  const cats = new Set(conditions.map((c) => c.category));
  return [...cats].sort();
}


// Display the user's preferred short name while retaining the original record and URL.
function conditionDisplayName(condition) {
  return condition.slug === 'pcos' ? 'PMOS' : condition.name;
}

// --- js/components/gapTypeBadge.js ---
// js/components/gapTypeBadge.js
// Gap Type Badge component — displays a colored badge indicating the research gap classification.

/**
 * Mapping of gap type numbers to their labels and descriptions.
 * @type {Object.<number, {label: string, description: string}>}
 */
const GAP_TYPE_INFO = {
  1: {
    label: 'Female Underrepresentation',
    description:
      'The historical assessment identified low female inclusion in the evidence base.',
  },
  2: {
    label: 'Limited Sex-Disaggregated Reporting',
    description:
      'The historical assessment found female enrollment and limited reporting of outcomes by sex.',
  },
  3: {
    label: 'Sex-Disaggregated Analysis Reported',
    description:
      'This label describes reporting coverage. The direction, significance and certainty of any differences require separate assessment.',
  },
  4: {
    label: 'Insufficient Evidence',
    description:
      'There is not enough research data to draw meaningful conclusions about sex-based differences.',
  },
};

/**
 * Creates a gap type badge element.
 *
 * @param {number} gapType - The gap type number (1–4).
 * @param {Object} [options={}] - Display options.
 * @param {'small'|'normal'|'large'} [options.size='normal'] - Badge size variant.
 * @returns {HTMLSpanElement} The badge DOM element.
 */
function createGapTypeBadge(gapType, options = {}) {
  const { size = 'normal' } = options;
  const info = GAP_TYPE_INFO[gapType];

  if (!info) {
    const fallback = document.createElement('span');
    fallback.className = 'gap-badge';
    fallback.textContent = 'Unknown';
    return fallback;
  }

  const badge = document.createElement('span');
  badge.className = `gap-badge gap-badge--${gapType}`;

  if (size !== 'normal') {
    badge.classList.add(`gap-badge--${size}`);
  }

  badge.textContent = `Type ${gapType}: ${info.label}`;
  badge.setAttribute('aria-label', `Gap Type ${gapType}: ${info.label}`);

  return badge;
}


// --- js/components/evidenceQuality.js ---
// js/components/evidenceQuality.js
// Evidence Quality indicator — renders a row of dots representing evidence strength.

/**
 * Mapping of evidence quality scores to their text labels.
 * @type {Object.<number, string>}
 */
const EVIDENCE_LABELS = {
  1: 'Very Limited',
  2: 'Limited',
  3: 'Moderate',
  4: 'Moderate-Strong',
  5: 'Strong',
};

/** Maximum number of dots in the scale. */
const MAX_SCORE = 5;

/**
 * Creates an evidence quality indicator element.
 *
 * @param {number} score - Evidence quality score (1–5).
 * @param {Object} [options={}] - Display options.
 * @param {boolean} [options.showLabel=false] - Whether to show the text label.
 * @param {'small'|'normal'} [options.size='normal'] - Size variant.
 * @returns {HTMLDivElement} The evidence quality DOM element.
 */
function createEvidenceQuality(score, options = {}) {
  const { showLabel = false, size = 'normal' } = options;

  // Clamp score to valid range
  const clampedScore = Math.max(1, Math.min(MAX_SCORE, Math.round(score)));
  const label = EVIDENCE_LABELS[clampedScore] || 'Unknown';
  const cssVar = `var(--color-eq-${clampedScore})`;

  const container = document.createElement('div');
  container.className = 'evidence-dots';
  if (size === 'small') {
    container.classList.add('evidence-dots--small');
  }
  container.setAttribute(
    'aria-label',
    `Evidence quality: ${clampedScore} out of ${MAX_SCORE} — ${label}`
  );

  // Render dots
  for (let i = 1; i <= MAX_SCORE; i++) {
    const dot = document.createElement('span');
    if (i <= clampedScore) {
      dot.className = 'evidence-dot evidence-dot--filled';
      dot.style.backgroundColor = cssVar;
    } else {
      dot.className = 'evidence-dot evidence-dot--empty';
    }
    container.appendChild(dot);
  }

  // Optional text label
  if (showLabel) {
    const labelEl = document.createElement('span');
    labelEl.className = 'evidence-dots__label';
    labelEl.textContent = label;
    container.appendChild(labelEl);
  }

  return container;
}


// --- js/components/metricTile.js ---
// js/components/metricTile.js
// Metric Tile component — displays a key metric with optional tooltip.

/** Auto-incrementing ID counter for unique tooltip pair IDs. */
let tooltipIdCounter = 0;

/**
 * Creates a metric tile element.
 *
 * @param {Object} config - Tile configuration.
 * @param {string|number} config.value - The main metric value.
 * @param {string} config.label - Descriptive label below the value.
 * @param {string} [config.sublabel] - Optional secondary text.
 * @param {string} [config.tooltip] - Optional tooltip text.
 * @param {boolean} [config.highlight=false] - Whether to apply highlight styling.
 * @returns {HTMLDivElement} The metric tile DOM element.
 */
function createMetricTile({ value, label, sublabel, tooltip, highlight = false }) {
  const tile = document.createElement('div');
  tile.className = 'metric-tile';
  if (highlight) {
    tile.classList.add('metric-tile--highlight');
  }

  // Value
  const valueEl = document.createElement('div');
  valueEl.className = 'metric-tile__value data-lg';
  valueEl.textContent = String(value);
  tile.appendChild(valueEl);

  // Label
  const labelEl = document.createElement('div');
  labelEl.className = 'metric-tile__label label-text';
  labelEl.textContent = label;
  tile.appendChild(labelEl);

  // Sublabel (optional)
  if (sublabel) {
    const sublabelEl = document.createElement('div');
    sublabelEl.className = 'metric-tile__sublabel body-sm';
    sublabelEl.style.color = 'var(--color-ash)';
    sublabelEl.textContent = sublabel;
    tile.appendChild(sublabelEl);
  }

  // Tooltip (optional)
  if (tooltip) {
    const tooltipId = `metric-tooltip-${++tooltipIdCounter}`;

    const trigger = document.createElement('button');
    trigger.className = 'metric-tile__tooltip-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-describedby', tooltipId);
    trigger.setAttribute('aria-label', 'More information');
    trigger.textContent = '\u2139'; // ℹ info symbol

    const content = document.createElement('div');
    content.className = 'tooltip__content';
    content.id = tooltipId;
    content.setAttribute('role', 'tooltip');
    content.textContent = tooltip;

    // Show/hide on hover and focus
    const show = () => content.classList.add('tooltip__content--visible');
    const hide = () => content.classList.remove('tooltip__content--visible');

    trigger.addEventListener('mouseenter', show);
    trigger.addEventListener('mouseleave', hide);
    trigger.addEventListener('focus', show);
    trigger.addEventListener('blur', hide);

    tile.appendChild(trigger);
    tile.appendChild(content);
  }

  return tile;
}


// --- js/components/conditionCard.js ---
// js/components/conditionCard.js
// Condition Card component — a clickable card linking to a condition detail page.



/**
 * Creates a condition card element.
 *
 * @param {Object} condition - A condition data object.
 * @param {string} condition.name - Display name of the condition.
 * @param {string} condition.slug - URL-safe slug for routing.
 * @param {number} condition.gapType - Gap type number (1–4).
 * @param {number} condition.representationScore - Score out of 100.
 * @returns {HTMLAnchorElement} The condition card DOM element.
 */
function createConditionCard(condition) {
  const card = document.createElement('a');
  card.href = `/conditions/${condition.slug}`;
  card.className = 'condition-card';

  // Header
  const header = document.createElement('div');
  header.className = 'condition-card__header';

  const name = document.createElement('h3');
  name.className = 'condition-card__name heading-lg';
  name.textContent = conditionDisplayName(condition);
  header.appendChild(name);

  const badgeWrapper = document.createElement('div');
  badgeWrapper.className = 'condition-card__badge';
  badgeWrapper.appendChild(createGapTypeBadge(condition.gapType, { size: 'small' }));
  header.appendChild(badgeWrapper);

  card.appendChild(header);

  // Footer
  const footer = document.createElement('div');
  footer.className = 'condition-card__footer';

  const scoreContainer = document.createElement('div');
  scoreContainer.className = 'condition-card__score';

  const scoreValue = document.createElement('span');
  scoreValue.className = 'data-lg';
  scoreValue.textContent = String(condition.metrics.representationScore);
  scoreContainer.appendChild(scoreValue);

  const scoreMax = document.createElement('span');
  scoreMax.className = 'body-sm';
  scoreMax.style.color = 'var(--color-ash)';
  scoreMax.textContent = '/100';
  scoreContainer.appendChild(scoreMax);

  footer.appendChild(scoreContainer);

  const scoreLabel = document.createElement('div');
  scoreLabel.className = 'condition-card__label label-text';
  scoreLabel.textContent = 'Representation Score';
  footer.appendChild(scoreLabel);

  card.appendChild(footer);

  return card;
}


// --- js/components/searchBar.js ---
// js/components/searchBar.js
// Search Bar component — accessible combobox with condition filtering and keyboard navigation.




/** Auto-incrementing ID counter for unique combobox instance IDs. */
let searchBarIdCounter = 0;

/**
 * Creates a search bar element with autocomplete dropdown.
 *
 * @param {Object} [options={}] - Configuration options.
 * @param {string} [options.placeholder='Search a condition...'] - Input placeholder.
 * @param {function(Object): void} [options.onSelect] - Callback when a condition is selected.
 * @param {boolean} [options.autofocus=false] - Whether the input should be autofocused.
 * @param {'large'|'normal'} [options.size='normal'] - Size variant.
 * @returns {HTMLDivElement} The search bar DOM element.
 */
function createSearchBar(options = {}) {
  const {
    placeholder = 'Search a condition...',
    onSelect,
    autofocus = false,
    size = 'normal',
  } = options;

  const instanceId = ++searchBarIdCounter;
  const listboxId = `search-listbox-${instanceId}`;

  // State
  let filteredConditions = [];
  let activeIndex = -1;
  let isOpen = false;

  // --- Container ---
  const container = document.createElement('div');
  container.className = 'search-bar';
  if (size === 'large') {
    container.classList.add('search-bar--large');
  }

  // --- Input ---
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'search-bar__input';
  input.placeholder = placeholder;
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', listboxId);
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-activedescendant', '');
  if (autofocus) {
    input.autofocus = true;
  }
  container.appendChild(input);

  // --- Dropdown ---
  const dropdown = document.createElement('div');
  dropdown.className = 'search-bar__dropdown';
  dropdown.id = listboxId;
  dropdown.setAttribute('role', 'listbox');
  container.appendChild(dropdown);

  // --- Helpers ---

  /** Generate a unique option ID for a given index. */
  function optionId(index) {
    return `search-option-${instanceId}-${index}`;
  }

  /** Open the dropdown and render filtered results. */
  function openDropdown() {
    if (filteredConditions.length === 0) {
      closeDropdown();
      return;
    }
    isOpen = true;
    dropdown.classList.add('search-bar__dropdown--visible');
    input.setAttribute('aria-expanded', 'true');
    renderOptions();
  }

  /** Close the dropdown and reset active index. */
  function closeDropdown() {
    isOpen = false;
    activeIndex = -1;
    dropdown.classList.remove('search-bar__dropdown--visible');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-activedescendant', '');
    // Clear dropdown children
    while (dropdown.firstChild) {
      dropdown.removeChild(dropdown.firstChild);
    }
  }

  /** Render the filtered condition options into the dropdown. */
  function renderOptions() {
    // Clear existing options
    while (dropdown.firstChild) {
      dropdown.removeChild(dropdown.firstChild);
    }

    filteredConditions.forEach((condition, index) => {
      const option = document.createElement('div');
      option.className = 'search-bar__option';
      option.id = optionId(index);
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', String(index === activeIndex));

      if (index === activeIndex) {
        option.classList.add('search-bar__option--active');
      }

      // Condition name
      const nameSpan = document.createElement('span');
      nameSpan.className = 'search-bar__option-name';
      nameSpan.textContent = conditionDisplayName(condition);
      option.appendChild(nameSpan);

      // Gap type badge
      option.appendChild(createGapTypeBadge(condition.gapType, { size: 'small' }));

      // Click handler
      option.addEventListener('mousedown', (e) => {
        // Prevent input blur before selection
        e.preventDefault();
        selectCondition(condition);
      });

      dropdown.appendChild(option);
    });
  }

  /** Update the visual active state of options. */
  function updateActiveOption() {
    const optionEls = dropdown.querySelectorAll('.search-bar__option');
    optionEls.forEach((el, index) => {
      const isActive = index === activeIndex;
      el.classList.toggle('search-bar__option--active', isActive);
      el.setAttribute('aria-selected', String(isActive));
    });

    if (activeIndex >= 0) {
      const activeId = optionId(activeIndex);
      input.setAttribute('aria-activedescendant', activeId);

      // Scroll active option into view
      const activeEl = document.getElementById(activeId);
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    } else {
      input.setAttribute('aria-activedescendant', '');
    }
  }

  /** Handle condition selection. */
  function selectCondition(condition) {
    input.value = conditionDisplayName(condition);
    closeDropdown();

    if (typeof onSelect === 'function') {
      onSelect(condition);
    } else {
      // Default navigation
      window.location.assign('/conditions/' + condition.slug);
    }
  }

  // --- Event Listeners ---

  // Filter on input
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (query.length === 0) {
      filteredConditions = [];
      closeDropdown();
      return;
    }

    filteredConditions = conditions.filter((c) =>
      c.name.toLowerCase().includes(query)
    );
    activeIndex = -1;
    openDropdown();
  });

  // Keyboard navigation
  input.addEventListener('keydown', (e) => {
    if (!isOpen) {
      // If dropdown is closed and user presses down, trigger filtering
      if (e.key === 'ArrowDown' && input.value.trim().length > 0) {
        openDropdown();
        e.preventDefault();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, filteredConditions.length - 1);
        updateActiveOption();
        break;

      case 'ArrowUp':
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        updateActiveOption();
        break;

      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && activeIndex < filteredConditions.length) {
          selectCondition(filteredConditions[activeIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        closeDropdown();
        break;
    }
  });

  // Close on blur (when focus leaves the container)
  input.addEventListener('blur', () => {
    // Small delay to allow mousedown on option to fire first
    setTimeout(() => {
      closeDropdown();
    }, 150);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      closeDropdown();
    }
  });

  return container;
}

// --- js/components/dotsBackground.js ---
let verityDotsCleanup = null;

function initVerityDotsBackground() {
  if (verityDotsCleanup) verityDotsCleanup();
  const canvas = document.getElementById('verity-dots-bg');
  const spotlight = document.getElementById('verity-dots-spotlight');
  if (!canvas || !spotlight) return;
  const hero = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let frame = 0, x = 0, y = 0, targetX = 0, targetY = 0, active = false;
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer: fine)').matches;
  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px'; canvas.style.height = rect.height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = 'rgba(74,69,64,0.20)';
    for (let y = 20; y < rect.height; y += 42) for (let x = 20; x < rect.width; x += 42) {
      ctx.beginPath(); ctx.arc(x, y, 0.85, 0, Math.PI * 2); ctx.fill();
    }
  }
  function tick() {
    x += (targetX - x) * 0.12; y += (targetY - y) * 0.12;
    spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (active && (Math.abs(targetX-x) > .2 || Math.abs(targetY-y) > .2)) frame = requestAnimationFrame(tick);
    else frame = 0;
  }
  function move(event) {
    const rect = hero.getBoundingClientRect(); targetX = event.clientX - rect.left; targetY = event.clientY - rect.top;
    if (!active) { x = targetX; y = targetY; }
    active = true; spotlight.style.opacity = '1';
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function leave() { active = false; spotlight.style.opacity = '0'; }
  resize(); window.addEventListener('resize', resize);
  if (motionAllowed) { hero.addEventListener('pointermove', move, { passive: true }); hero.addEventListener('pointerleave', leave); }
  verityDotsCleanup = () => {
    window.removeEventListener('resize', resize); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave);
    if (frame) cancelAnimationFrame(frame); verityDotsCleanup = null;
  };
}


// --- js/components/filterChip.js ---
// js/components/filterChip.js
// Filter Chip Group component — a radio-like group of toggle buttons for filtering.

/**
 * Creates a filter chip group element.
 *
 * @param {Object} config - Group configuration.
 * @param {string} config.label - Group label text.
 * @param {Array<{value: string, text: string}>} config.options - Chip options.
 * @param {string} config.activeValue - Currently active value.
 * @param {function(string): void} config.onChange - Callback when selection changes.
 * @returns {HTMLDivElement} The filter chip group DOM element.
 */
function createFilterChipGroup({ label, options, activeValue, onChange }) {
  const group = document.createElement('div');
  group.className = 'filter-group';

  // Label
  const labelEl = document.createElement('span');
  labelEl.className = 'filter-group__label label-text';
  labelEl.textContent = label;
  group.appendChild(labelEl);

  // Chips container
  const chipsContainer = document.createElement('div');
  chipsContainer.className = 'filter-group__chips';
  chipsContainer.setAttribute('role', 'group');
  chipsContainer.setAttribute('aria-label', label);

  /** @type {Map<string, HTMLButtonElement>} */
  const chipMap = new Map();

  options.forEach((option) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'filter-chip';
    chip.textContent = option.text;

    const isActive = option.value === activeValue;
    if (isActive) {
      chip.classList.add('filter-chip--active');
    }
    chip.setAttribute('aria-pressed', String(isActive));

    chip.addEventListener('click', () => {
      // If already active, do nothing
      if (chip.classList.contains('filter-chip--active')) {
        return;
      }

      // Deactivate all chips
      chipMap.forEach((c) => {
        c.classList.remove('filter-chip--active');
        c.setAttribute('aria-pressed', 'false');
      });

      // Activate clicked chip
      chip.classList.add('filter-chip--active');
      chip.setAttribute('aria-pressed', 'true');

      if (typeof onChange === 'function') {
        onChange(option.value);
      }
    });

    chipMap.set(option.value, chip);
    chipsContainer.appendChild(chip);
  });

  group.appendChild(chipsContainer);

  return group;
}


// --- js/components/navbar.js ---
/**
 * Navbar component for the Verity SPA.
 * Renders logo image, navigation links, and mobile hamburger menu.
 */

/**
 * Navigation link definitions.
 * @type {Array<{label: string, href: string, matchPattern: RegExp}>}
 */
const NAV_LINKS = [
  { label: 'Gap Index', href: '/gap-index', matchPattern: /^\/(gap-index\/?$|conditions\/)/ },
  { label: 'Methodology', href: '/methodology', matchPattern: /^\/methodology\/?$/ },
  { label: 'About', href: '/about', matchPattern: /^\/about\/?$/ },
];

/**
 * Render the navbar into the given container element.
 * @param {HTMLElement} container — the <nav> element to populate
 */
function renderNavbar(container) {
  container.setAttribute('aria-label', 'Main navigation');
  container.className = 'navbar';

  // ── Inner wrapper ──
  const inner = document.createElement('div');
  inner.className = 'navbar__inner';

  // ── Logo ──
  const logoLink = document.createElement('a');
  logoLink.href = '/';
  logoLink.className = 'navbar__logo';
  logoLink.setAttribute('aria-label', 'Verity — Home');

  const logoImg = document.createElement('img');
  logoImg.src = '/assets/logo.png';
  logoImg.alt = 'Verity';
  logoImg.width = 805;
  logoImg.height = 285;
  logoImg.className = 'navbar__logo-img';
  logoImg.style.height = '38px';
  logoImg.style.width = 'auto';
  logoLink.appendChild(logoImg);

  // ── Desktop nav links ──
  const navList = document.createElement('ul');
  navList.className = 'navbar__links';
  navList.setAttribute('role', 'list');

  NAV_LINKS.forEach((link) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.className = 'navbar__link';
    a.textContent = link.label;
    a.dataset.matchPattern = link.matchPattern.source;
    li.appendChild(a);
    navList.appendChild(li);
  });

  // ── Mobile hamburger button ──
  const hamburger = document.createElement('button');
  hamburger.className = 'navbar__hamburger';
  hamburger.setAttribute('aria-label', 'Open navigation menu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'mobile-menu-overlay');
  hamburger.type = 'button';

  // Three-bar icon
  for (let i = 0; i < 3; i++) {
    const bar = document.createElement('span');
    bar.className = 'navbar__hamburger-bar';
    bar.setAttribute('aria-hidden', 'true');
    hamburger.appendChild(bar);
  }

  inner.appendChild(logoLink);
  inner.appendChild(navList);
  inner.appendChild(hamburger);
  container.appendChild(inner);

  // ── Mobile overlay ──
  const overlay = document.createElement('div');
  overlay.id = 'mobile-menu-overlay';
  overlay.className = 'navbar__overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Mobile navigation menu');
  overlay.hidden = true;

  const overlayInner = document.createElement('div');
  overlayInner.className = 'navbar__overlay-inner';

  // Close button
  const closeBtn = document.createElement('button');
  closeBtn.className = 'navbar__overlay-close';
  closeBtn.setAttribute('aria-label', 'Close navigation menu');
  closeBtn.type = 'button';
  closeBtn.textContent = '×';

  // Mobile nav links
  const mobileNavList = document.createElement('ul');
  mobileNavList.className = 'navbar__overlay-links';
  mobileNavList.setAttribute('role', 'list');

  // Add Home link in mobile menu
  const homeLi = document.createElement('li');
  const homeA = document.createElement('a');
  homeA.href = '/';
  homeA.className = 'navbar__overlay-link';
  homeA.textContent = 'Home';
  homeLi.appendChild(homeA);
  mobileNavList.appendChild(homeLi);

  NAV_LINKS.forEach((link) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.className = 'navbar__overlay-link';
    a.textContent = link.label;
    li.appendChild(a);
    mobileNavList.appendChild(li);
  });

  overlayInner.appendChild(closeBtn);
  overlayInner.appendChild(mobileNavList);
  overlay.appendChild(overlayInner);
  container.appendChild(overlay);

  // ── Event handlers ──

  // Toggle overlay
  hamburger.addEventListener('click', () => {
    const isOpen = !overlay.hidden;
    if (isOpen) {
      closeOverlay();
    } else {
      openOverlay();
    }
  });

  closeBtn.addEventListener('click', closeOverlay);

  // Close on overlay background click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });

  // Close on Escape
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOverlay();
    }
  });

  // Close overlay and navigate when mobile links are clicked
  mobileNavList.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link) {
      closeOverlay();
    }
  });

  function openOverlay() {
    overlay.hidden = false;
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeOverlay() {
    overlay.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  // ── Active link tracking ──
  function updateActiveLinks() {
    const path = window.location.pathname;

    // Desktop links
    navList.querySelectorAll('.navbar__link').forEach((a) => {
      const pattern = new RegExp(a.dataset.matchPattern);
      if (pattern.test(path)) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      } else {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      }
    });

    // Mobile links
    mobileNavList.querySelectorAll('.navbar__overlay-link').forEach((a) => {
      const href = a.getAttribute('href');
      if (path === href || (href === '/gap-index' && path.startsWith('/conditions/'))) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  updateActiveLinks();
}


// --- js/components/footer.js ---
/**
 * Footer component for the Verity SPA.
 * Three-column layout: brand, navigation, and legal/disclaimer.
 */

/**
 * Footer navigation link definitions.
 * @type {Array<{label: string, href: string}>}
 */
const FOOTER_LINKS = [
  { label: 'Methodology', href: '/methodology' },
  { label: 'Home', href: '/' },
  { label: 'Gap Index', href: '/gap-index' },
  { label: 'About', href: '/about' },
  { label: 'Methodology', href: '/about' },
];

/**
 * Render the footer into the given container element.
 * @param {HTMLElement} container — the <footer> element to populate
 */
function renderFooter(container) {
  container.className = 'footer';
  container.setAttribute('role', 'contentinfo');

  const inner = document.createElement('div');
  inner.className = 'footer__inner';

  // ── Column 1: Brand ──
  const brandCol = document.createElement('div');
  brandCol.className = 'footer__col footer__col--brand';

  const logo = document.createElement('a');
  logo.href = '/';
  logo.className = 'footer__logo';
  logo.setAttribute('aria-label', 'Verity — Home');

  const logoImg = document.createElement('img');
  logoImg.src = '/assets/logo.png';
  logoImg.alt = 'Verity';
  logoImg.width = 805;
  logoImg.height = 285;
  logoImg.className = 'footer__logo-img';
  logoImg.style.height = '32px';
  logoImg.style.width = 'auto';
  logo.appendChild(logoImg);

  const tagline = document.createElement('p');
  tagline.className = 'footer__tagline';
  tagline.textContent = 'Evidence visibility for women\u2019s health research. Measuring representation, not prescribing solutions.';

  brandCol.appendChild(logo);
  brandCol.appendChild(tagline);

  // ── Column 2: Navigation ──
  const navCol = document.createElement('div');
  navCol.className = 'footer__col footer__col--nav';

  const navHeading = document.createElement('h3');
  navHeading.className = 'footer__heading';
  navHeading.textContent = 'Navigate';

  const navList = document.createElement('ul');
  navList.className = 'footer__links';
  navList.setAttribute('role', 'list');

  FOOTER_LINKS.forEach((link) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.className = 'footer__link';
    a.textContent = link.label;
    li.appendChild(a);
    navList.appendChild(li);
  });

  navCol.appendChild(navHeading);
  navCol.appendChild(navList);

  // ── Column 3: Legal / Disclaimer ──
  const legalCol = document.createElement('div');
  legalCol.className = 'footer__col footer__col--legal';

  const legalHeading = document.createElement('h3');
  legalHeading.className = 'footer__heading';
  legalHeading.textContent = 'Legal';

  const disclaimer = document.createElement('p');
  disclaimer.className = 'footer__disclaimer';
  disclaimer.textContent = 'Verity does not provide medical advice. All data is for informational purposes only.';

  const copyright = document.createElement('p');
  copyright.className = 'footer__copyright';
  copyright.textContent = `\u00A9 ${new Date().getFullYear()} Verity`;

  const emailLink = document.createElement('a');
  emailLink.href = 'mailto:aanya@verityproject.xyz';
  emailLink.className = 'footer__link';
  emailLink.style.display = 'block';
  emailLink.style.marginTop = 'var(--space-1)';
  emailLink.textContent = 'Contact: aanya@verityproject.xyz';

  legalCol.appendChild(legalHeading);
  legalCol.appendChild(disclaimer);
  legalCol.appendChild(copyright);
  legalCol.appendChild(emailLink);

  inner.appendChild(brandCol);
  inner.appendChild(navCol);
  inner.appendChild(legalCol);
  container.appendChild(inner);
}


// --- js/pages/home.js ---
/**
 * Home page renderer for the Verity SPA — Premium Edition.
 * Animated counters, interactive charts, rich micro-interactions.
 */







/**
 * Render the home page into the given container.
 * @param {HTMLElement} container
 */
function renderHomePage(container) {
  container.textContent = '';

  // ── Hero Section ──
  const hero = document.createElement('section');
  hero.className = 'hero section';

  const dotsCanvas = document.createElement('canvas');
dotsCanvas.id = 'verity-dots-bg';
dotsCanvas.setAttribute('aria-hidden', 'true');
hero.appendChild(dotsCanvas);

  const dotsSpotlight = document.createElement('div');
  dotsSpotlight.id = 'verity-dots-spotlight';
  dotsSpotlight.setAttribute('aria-hidden', 'true');
  hero.appendChild(dotsSpotlight);

  const heroArt = document.createElement('div');
  heroArt.className = 'hero__art';
  heroArt.setAttribute('aria-hidden', 'true');
  ['large', 'medium', 'small'].forEach(size => {
    const orb = document.createElement('span');
    orb.className = `hero__orb hero__orb--${size}`;
    heroArt.appendChild(orb);
  });
  hero.appendChild(heroArt);

  const heroContainer = document.createElement('div');
  heroContainer.className = 'container';

  const headline = document.createElement('h1');
  headline.className = 'hero__headline display-xl';
  headline.appendChild(document.createTextNode('What does the evidence actually look like for '));
  const focusWord = document.createElement('span');
  focusWord.className = 'hero__focus';
  focusWord.textContent = 'women';
  headline.appendChild(focusWord);
  headline.appendChild(document.createTextNode('?'));

  const subheadline = document.createElement('p');
  subheadline.className = 'hero__subheadline body-lg';
  subheadline.textContent = 'Verity measures female representation in scientific and medical research. Not advice. Evidence visibility.';

  const searchBar = createSearchBar({ size: 'large', autofocus: false, placeholder: 'Search conditions, e.g. ADHD or PMOS' });

  const chips = document.createElement('div');
  chips.className = 'hero__chips';

  const chipSlugs = ['adhd', 'heart-disease', 'endometriosis', 'depression', 'pcos'];
  chipSlugs.forEach(slug => {
    const cond = getConditionBySlug(slug);
    if (cond) {
      const chip = document.createElement('a');
      chip.href = `/conditions/${cond.slug}`;
      chip.className = 'condition-chip';
      chip.textContent = conditionDisplayName(cond);
      chips.appendChild(chip);
    }
  });

  heroContainer.appendChild(headline);
  heroContainer.appendChild(subheadline);
  heroContainer.appendChild(searchBar);
  heroContainer.appendChild(chips);
  hero.appendChild(heroContainer);
  container.appendChild(hero);

  // ── Problem Section — Animated Counters ──
  const problem = document.createElement('section');
  problem.className = 'problem-section section';

  const problemContainer = document.createElement('div');
  problemContainer.className = 'container';

  const statsGrid = document.createElement('div');
  statsGrid.className = 'problem-section__stats grid-3';

  const statsData = [
    { target: 500, suffix: '', prefix: '', label: 'publications sampled in the ADHD pilot' },
    { target: 173, suffix: ' of 384', prefix: '', label: 'eligible papers where we could determine whether girls or women participated' },
    { target: 100, suffix: ' of 254', prefix: '', label: 'papers reporting an analysis by sex among those we could assess' },
  ];

  statsData.forEach(stat => {
    const block = document.createElement('div');
    block.className = 'stat-block';

    const num = document.createElement('div');
    num.className = 'stat-block__number data-xl';
    num.textContent = `${stat.prefix}${stat.target}${stat.suffix}`;
    num.dataset.target = stat.target;
    num.dataset.prefix = stat.prefix;
    num.dataset.suffix = stat.suffix;

    const label = document.createElement('div');
    label.className = 'stat-block__label body-md';
    label.textContent = stat.label;

    block.appendChild(num);
    block.appendChild(label);
    statsGrid.appendChild(block);
  });

  const problemText = document.createElement('p');
  problemText.className = 'problem-section__text body-lg';
  problemText.textContent = 'In January 2027, we revisited 32 ADHD papers and confirmed female participation in 27 more. Of 154 papers that included girls or women and had enough evidence to assess reporting, 58 (37.7%) did not report an outcome analysis by sex.';
  const pilotLink = document.createElement('a');
  pilotLink.href = '/conditions/adhd/pilot';
  pilotLink.className = 'research-link';
  pilotLink.textContent = 'Explore the ADHD research audit →';

  problemContainer.appendChild(statsGrid);
  problemContainer.append(problemText, pilotLink);
  problem.appendChild(problemContainer);
  container.appendChild(problem);

  // ── Score Visualization Section ──
  const vizSection = document.createElement('section');
  vizSection.className = 'viz-section section';

  const vizContainer = document.createElement('div');
  vizContainer.className = 'container';

  const vizTitle = document.createElement('h2');
  vizTitle.className = 'display-md';
  vizTitle.style.marginBottom = 'var(--space-2)';
  vizTitle.textContent = 'Representation Scores at a Glance';

  const vizSubtitle = document.createElement('p');
  vizSubtitle.className = 'body-md';
  vizSubtitle.style.cssText = 'color: var(--color-graphite); margin-bottom: var(--space-5); max-width: 50ch;';
  vizSubtitle.textContent = 'How well each condition\'s evidence base represents women, scored 0–100.';

  const chartContainer = document.createElement('div');
  chartContainer.className = 'score-chart';
  chartContainer.style.cssText = 'display: flex; flex-direction: column; gap: 10px;';

  const sorted = getConditionsSortedByScore(false);
  sorted.forEach(cond => {
    const row = document.createElement('a');
    row.href = `/conditions/${cond.slug}`;
    row.style.cssText = `
      display: grid;
      grid-template-columns: 140px 1fr 52px;
      align-items: center;
      gap: var(--space-2);
      text-decoration: none;
      color: inherit;
      padding: 6px 0;
      border-radius: 8px;
      transition: background-color 150ms ease;
    `;
    row.addEventListener('mouseenter', () => { row.style.backgroundColor = 'var(--color-accent-subtle)'; });
    row.addEventListener('mouseleave', () => { row.style.backgroundColor = ''; });

    const nameEl = document.createElement('span');
    nameEl.className = 'body-sm';
    nameEl.style.fontWeight = '600';
    nameEl.textContent = conditionDisplayName(cond);

    const barOuter = document.createElement('div');
    barOuter.style.cssText = `
      height: 28px;
      background-color: var(--color-stone);
      border-radius: 6px;
      overflow: hidden;
      position: relative;
    `;

    const barInner = document.createElement('div');
    barInner.className = 'score-bar-fill';
    const score = cond.metrics.representationScore;
    const hue = score < 30 ? 215 : score < 50 ? 215 : score < 70 ? 215 : 215;
    const lightness = Math.max(28, 55 - score * 0.3);
    barInner.style.cssText = `
      height: 100%;
      width: 0%;
      background: var(--color-verity-blue);
      opacity: ${0.4 + (score / 100) * 0.6};
      border-radius: 6px;
      transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    barInner.dataset.width = `${score}%`;
    barOuter.appendChild(barInner);

    const scoreEl = document.createElement('span');
    scoreEl.className = 'data-md';
    scoreEl.style.cssText = 'text-align: right; font-weight: 600;';
    scoreEl.textContent = score;

    row.appendChild(nameEl);
    row.appendChild(barOuter);
    row.appendChild(scoreEl);
    chartContainer.appendChild(row);
  });

  vizContainer.appendChild(vizTitle);
  vizContainer.appendChild(vizSubtitle);
  vizContainer.appendChild(chartContainer);
  vizSection.appendChild(vizContainer);
  container.appendChild(vizSection);

  // ── How It Works Section ──
  const howItWorks = document.createElement('section');
  howItWorks.className = 'how-it-works section';

  const hiwContainer = document.createElement('div');
  hiwContainer.className = 'container';

  const hiwTitle = document.createElement('h2');
  hiwTitle.className = 'display-md';
  hiwTitle.textContent = 'How Verity Works';

  const stepsGrid = document.createElement('div');
  stepsGrid.className = 'how-it-works__steps grid-3';

  const steps = [
    { number: '01', title: 'Search a condition', desc: 'Enter any medical condition to see its research landscape.' },
    { number: '02', title: 'See the evidence', desc: 'View representation metrics, study counts, and gap classifications.' },
    { number: '03', title: 'Understand the gaps', desc: 'Know what\'s studied, what\'s missing, and what it means.' },
  ];

  steps.forEach(step => {
    const card = document.createElement('div');
    card.className = 'step-card';

    const num = document.createElement('div');
    num.className = 'step-card__number';
    num.textContent = step.number;

    const title = document.createElement('h3');
    title.className = 'step-card__title heading-lg';
    title.textContent = step.title;

    const desc = document.createElement('p');
    desc.className = 'step-card__desc body-md';
    desc.textContent = step.desc;

    card.appendChild(num);
    card.appendChild(title);
    card.appendChild(desc);
    stepsGrid.appendChild(card);
  });

  hiwContainer.appendChild(hiwTitle);
  hiwContainer.appendChild(stepsGrid);
  howItWorks.appendChild(hiwContainer);
  container.appendChild(howItWorks);

  // ── Featured Conditions Section ──
  const featured = document.createElement('section');
  featured.className = 'featured-section section';

  const featContainer = document.createElement('div');
  featContainer.className = 'container';

  const featTitle = document.createElement('h2');
  featTitle.className = 'display-md';
  featTitle.textContent = 'Explore Conditions';

  const featGrid = document.createElement('div');
  featGrid.className = 'featured-section__grid grid-3';

  const featSlugs = ['adhd', 'heart-disease', 'endometriosis', 'depression', 'autism', 'chronic-pain'];
  featSlugs.forEach(slug => {
    const cond = getConditionBySlug(slug);
    if (cond) {
      featGrid.appendChild(createConditionCard(cond));
    }
  });

  featContainer.appendChild(featTitle);
  featContainer.appendChild(featGrid);
  featured.appendChild(featContainer);
  container.appendChild(featured);

  // ── Gap Index Preview ──
  const gapPreview = document.createElement('section');
  gapPreview.className = 'gap-preview section';

  const gpContainer = document.createElement('div');
  gpContainer.className = 'container';

  const gpTitle = document.createElement('h2');
  gpTitle.className = 'display-md';
  gpTitle.textContent = 'Research Gap Index';

  const columns = document.createElement('div');
  columns.className = 'gap-preview__columns grid-2';

  // Highest coverage column
  const highCol = document.createElement('div');
  highCol.className = 'gap-preview__column';
  const highTitle = document.createElement('h3');
  highTitle.className = 'heading-md';
  highTitle.textContent = 'Highest evidence coverage';
  highCol.appendChild(highTitle);

  const top3 = sorted.slice(0, 3);
  top3.forEach(cond => {
    highCol.appendChild(createRankedItem(cond));
  });

  // Largest gaps column
  const lowCol = document.createElement('div');
  lowCol.className = 'gap-preview__column';
  const lowTitle = document.createElement('h3');
  lowTitle.className = 'heading-md';
  lowTitle.textContent = 'Largest gaps';
  lowCol.appendChild(lowTitle);

  const bottom3 = getConditionsSortedByScore(true).slice(0, 3);
  bottom3.forEach(cond => {
    lowCol.appendChild(createRankedItem(cond));
  });

  columns.appendChild(highCol);
  columns.appendChild(lowCol);

  const cta = document.createElement('a');
  cta.href = '/gap-index';
  cta.className = 'gap-preview__cta body-lg';
  cta.textContent = 'View Full Research Gap Index →';

  gpContainer.appendChild(gpTitle);
  gpContainer.appendChild(columns);
  gpContainer.appendChild(cta);
  gapPreview.appendChild(gpContainer);
  container.appendChild(gapPreview);

  // ── Mission Strip ──
  const mission = document.createElement('section');
  mission.className = 'mission-strip';

  const missionContainer = document.createElement('div');
  missionContainer.className = 'container';

  const missionText = document.createElement('p');
  missionText.className = 'body-lg';
  missionText.textContent = 'Verity measures female representation in scientific research. It does not provide medical advice.';

  const missionLink = document.createElement('a');
  missionLink.href = '/about';
  missionLink.className = 'body-md';
  missionLink.textContent = 'About Verity →';

  missionContainer.appendChild(missionText);
  missionContainer.appendChild(missionLink);
  mission.appendChild(missionContainer);
  container.appendChild(mission);

  // ── Initialize animations after render ──
  requestAnimationFrame(() => {
    initBarAnimations();
    initVerityDotsBackground();
  });
}

/**
 * Animate stat block counters when they scroll into view.
 */
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-block__number[data-target]');
  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';

        if (prefersReducedMotion) {
          el.textContent = `${prefix}${target}${suffix}`;
        } else {
          animateCounter(el, target, prefix, suffix);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.01 });

  counters.forEach(c => observer.observe(c));
}

/**
 * Animate a number from 0 to target.
 */
function animateCounter(el, target, prefix, suffix) {
  const duration = 1200;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = `${prefix}${current}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/**
 * Animate score bar fills when they scroll into view.
 */
function initBarAnimations() {
  const bars = document.querySelectorAll('.score-bar-fill');
  if (bars.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.dataset.width;
        if (prefersReducedMotion) {
          bar.style.width = targetWidth;
        } else {
          // Stagger bars slightly
          const index = Array.from(bars).indexOf(bar);
          setTimeout(() => {
            bar.style.width = targetWidth;
          }, index * 80);
        }
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.01 });

  bars.forEach(b => observer.observe(b));
}

/**
 * Creates a ranked list item with name, score, and evidence dots.
 */
function createRankedItem(condition) {
  const item = document.createElement('a');
  item.href = `/conditions/${condition.slug}`;
  item.className = 'gap-preview__item';

  const left = document.createElement('div');
  left.style.cssText = 'display:flex; align-items:center; gap:var(--space-2);';

  const name = document.createElement('span');
  name.className = 'body-md';
  name.style.fontWeight = '600';
  name.textContent = conditionDisplayName(condition);

  const dots = createEvidenceQuality(condition.metrics.evidenceQuality, { size: 'small' });

  left.appendChild(name);
  left.appendChild(dots);

  const score = document.createElement('span');
  score.className = 'data-md';
  score.textContent = condition.metrics.representationScore;

  item.appendChild(left);
  item.appendChild(score);

  return item;
}


// --- js/pages/condition.js ---
/**
 * Condition detail page renderer for the Verity SPA.
 */






function createFindingsSection(condition) {
  const findingsSection = document.createElement('section');
  findingsSection.className = 'findings-section';

  const findingsTitle = document.createElement('h2');
  findingsTitle.className = 'heading-lg findings-section__title';
  findingsTitle.textContent = 'Female-Specific Findings';
  findingsSection.appendChild(findingsTitle);

  const categories = ['symptoms', 'diagnosis', 'prevalence', 'treatment'];
  const categoryLabels = {
    symptoms: 'Symptoms',
    diagnosis: 'Diagnosis',
    prevalence: 'Prevalence',
    treatment: 'Treatment',
  };

  // Tabs
  const tabs = document.createElement('div');
  tabs.className = 'category-tabs';
  tabs.setAttribute('role', 'tablist');

  const contentPanels = {};

  categories.forEach((cat, index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'category-tab';
    tab.textContent = categoryLabels[cat];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tab.id = `tab-${cat}`;
    tab.setAttribute('aria-controls', `panel-${cat}`);

    if (index === 0) {
      tab.classList.add('category-tab--active');
    }

    tab.addEventListener('click', () => {
      // Deactivate all tabs
      tabs.querySelectorAll('.category-tab').forEach(t => {
        t.classList.remove('category-tab--active');
        t.setAttribute('aria-selected', 'false');
      });
      // Hide all panels
      Object.values(contentPanels).forEach(p => {
        p.hidden = true;
      });
      // Activate clicked tab and panel
      tab.classList.add('category-tab--active');
      tab.setAttribute('aria-selected', 'true');
      contentPanels[cat].hidden = false;
    });

    tabs.appendChild(tab);

    // Content panel
    const panelEl = document.createElement('div');
    panelEl.className = 'findings-section__content';
    panelEl.id = `panel-${cat}`;
    panelEl.setAttribute('role', 'tabpanel');
    panelEl.setAttribute('aria-labelledby', `tab-${cat}`);
    panelEl.hidden = index !== 0;

    const findings = condition.findings[cat] || [];

    if (findings.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'findings-section__empty';
      empty.textContent = 'No findings currently indexed for this category.';
      panelEl.appendChild(empty);
    } else {
      findings.forEach(finding => {
        const card = document.createElement('div');
        card.className = 'finding-card';

        const text = document.createElement('p');
        text.className = 'finding-card__text body-lg';
        text.textContent = finding.text;

        const citation = document.createElement('div');
        citation.className = 'finding-card__citation';

        const arrow = document.createElement('span');
        arrow.textContent = '↳';
        arrow.setAttribute('aria-hidden', 'true');

        const link = document.createElement('a');
        link.href = `https://pubmed.ncbi.nlm.nih.gov/${finding.pmid}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${finding.citation} · PMID ${finding.pmid}`;

        citation.appendChild(arrow);


        citation.appendChild(link);

        card.appendChild(text);
        card.appendChild(citation);
        panelEl.appendChild(card);
      });
    }

    contentPanels[cat] = panelEl;
  });

  findingsSection.appendChild(tabs);
  categories.forEach(cat => {
    findingsSection.appendChild(contentPanels[cat]);
  });
  return findingsSection;
}

function addAuditFindings(audit) {
  const metrics = audit.querySelector('.pilot-metrics');
  if (!metrics) return;
  const overview = audit.querySelector('a[href="/conditions/adhd"]');
  if (overview) overview.href = '/conditions/adhd#adhd-overview';
  const findings = createFindingsSection(getConditionBySlug('adhd'));
  const source = document.createElement('p');
  source.className = 'body-md';
  source.textContent = 'From the ADHD condition overview, separate from the pilot audit.';
  findings.querySelector('h2').after(source);
  metrics.after(findings);
  const download = metrics.querySelector('a[download]');
  if (download) download.href = '/assets/adhd-january-2027.csv';
}

/**
 * Render the condition detail page.
 * @param {HTMLElement} container
 * @param {Object} condition - Full condition data object
 */
function renderConditionPage(container, condition) {
  container.textContent = '';

  const page = document.createElement('div');
  page.className = 'condition-page';

  const wrapper = document.createElement('div');
  wrapper.className = 'container';

  // ── 1. Breadcrumb ──
  const breadcrumb = document.createElement('nav');
  breadcrumb.className = 'breadcrumb';
  breadcrumb.setAttribute('aria-label', 'Breadcrumb');

  const homeLink = document.createElement('a');
  homeLink.href = '/';
  homeLink.className = 'breadcrumb__link';
  homeLink.textContent = 'Home';

  const sep = document.createElement('span');
  sep.className = 'breadcrumb__separator';
  sep.setAttribute('aria-hidden', 'true');
  sep.textContent = '/';

  const current = document.createElement('span');
  current.className = 'breadcrumb__current';
  current.setAttribute('aria-current', 'page');
  current.textContent = conditionDisplayName(condition);

  const gapLink = document.createElement('a');
  gapLink.href = '/gap-index';
  gapLink.className = 'breadcrumb__link';
  gapLink.textContent = 'Gap Index';
  breadcrumb.append(homeLink, sep, gapLink, sep.cloneNode(true), current);
  wrapper.appendChild(breadcrumb);

  const audit = condition.slug === 'adhd' && window.verityAdhdPilot?.projection
    ? window.VerityResearch?.pilotSection() : null;
  if (audit) {
    const title = audit.querySelector('h2');
    const heading = document.createElement('h1');
    heading.id = title.id;
    heading.className = title.className;
    heading.textContent = title.textContent;
    title.replaceWith(heading);
    addAuditFindings(audit);
    wrapper.appendChild(audit);
  }

  // ── 2. Condition Header ──
  const header = document.createElement('header');
  header.className = 'condition-header';

  const headerText = document.createElement('div');
  headerText.className = 'condition-header__text';

  const h1 = document.createElement(audit ? 'h2' : 'h1');
  h1.className = 'display-lg';
  h1.textContent = audit ? 'ADHD condition overview' : `${conditionDisplayName(condition)} Research and Representation`;
  if (audit) {
    header.id = 'adhd-overview';
    header.style.scrollMarginTop = '100px';
  }

  const desc = document.createElement('p');
  desc.className = 'body-lg';
  desc.style.color = 'var(--color-graphite)';
  desc.textContent = condition.description;

  const reviewed = document.createElement('p');
  reviewed.className = 'body-sm';
  reviewed.style.color = 'var(--color-ash)';
  reviewed.textContent = `Last reviewed: ${condition.lastReviewed}`;

  headerText.appendChild(h1);
  headerText.appendChild(desc);
  headerText.appendChild(reviewed);
  if (condition.slug === 'endometriosis') {
    const scoringNote = document.createElement('p');
    scoringNote.className = 'body-md';
    scoringNote.textContent = 'Female enrollment is expected in most endometriosis research. A high enrollment share by itself says little about how many studies exist, their quality or how well they cover the range of people affected.';
    headerText.appendChild(scoringNote);
  }

  const headerBadge = document.createElement('div');
  headerBadge.className = 'condition-header__badge';
  headerBadge.appendChild(createGapTypeBadge(condition.gapType, { size: 'large' }));

  header.appendChild(headerText);
  header.appendChild(headerBadge);
  wrapper.appendChild(header);

  // ── 3. Representation Metrics Panel ──
  const panelTitle = document.createElement('h2');
  panelTitle.className = 'heading-lg representation-panel__title';
  panelTitle.textContent = 'Representation Metrics';
  if (condition.slug === 'adhd' && !audit) {
    const pilotLink = document.createElement('a');
    pilotLink.href = '/conditions/adhd/pilot';
    pilotLink.className = 'research-link';
    pilotLink.textContent = 'Explore ADHD research representation →';
    headerText.appendChild(pilotLink);
  }

  const panel = document.createElement('div');
  panel.className = 'representation-panel';

  const m = condition.metrics;

  panel.appendChild(panelTitle);

  panel.appendChild(createMetricTile({
    value: `~${m.totalStudies.toLocaleString()}`,
    label: 'Total Studies',
    tooltip: 'Total number of studies identified in systematic search',
  }));

  panel.appendChild(createMetricTile({
    value: `~${m.studiesIncludingWomen.percent}%`,
    label: 'Studies Including Women',
    sublabel: `~${m.studiesIncludingWomen.absolute} studies`,
    tooltip: 'Studies that included female participants',
  }));

  panel.appendChild(createMetricTile({
    value: `~${m.femaleOnlyStudies.percent}%`,
    label: 'Female-Only Studies',
    sublabel: `~${m.femaleOnlyStudies.absolute} studies`,
    tooltip: 'Studies conducted exclusively with female cohorts',
  }));

  panel.appendChild(createMetricTile({
    value: `~${m.sexDisaggregated.percent}%`,
    label: 'Sex-Disaggregated',
    sublabel: `~${m.sexDisaggregated.absolute} studies`,
    tooltip: 'Studies that analyzed results separately by sex',
  }));

  // Evidence Quality tile (special — embeds the dots component)
  const eqTile = document.createElement('div');
  eqTile.className = 'metric-tile';
  const eqLabel = document.createElement('div');
  eqLabel.className = 'metric-tile__label label-text';
  eqLabel.textContent = 'Evidence Quality';
  eqTile.appendChild(createEvidenceQuality(m.evidenceQuality, { showLabel: true }));
  eqTile.appendChild(eqLabel);
  panel.appendChild(eqTile);

  // Representation Score (highlight)
  panel.appendChild(createMetricTile({
    value: m.representationScore,
    label: 'Representation Score',
    sublabel: '/100',
    highlight: true,
    tooltip: 'Composite score reflecting overall female representation quality',
  }));

  wrapper.appendChild(panel);

  // ── 4. Female-Specific Findings ──
  if (!audit) wrapper.appendChild(createFindingsSection(condition));

  // ── 5. Gap Classification Panel ──
  const gapSection = document.createElement('section');
  gapSection.className = 'gap-classification';

  const gapPanel = document.createElement('div');
  gapPanel.className = 'gap-classification__panel';
  gapPanel.style.borderLeftColor = `var(--color-gap-${condition.gapType})`;

  const gapHeader = document.createElement('div');
  gapHeader.className = 'gap-classification__header';
  gapHeader.appendChild(createGapTypeBadge(condition.gapType));

  const gapText = document.createElement('p');
  gapText.className = 'body-lg';
  gapText.textContent = condition.gapExplanation;

  gapPanel.appendChild(gapHeader);
  gapPanel.appendChild(gapText);
  gapSection.appendChild(gapPanel);
  wrapper.appendChild(gapSection);

  // ── 6. What This Means ──
  const wtm = document.createElement('section');
  wtm.className = 'what-this-means';

  const wtmTitle = document.createElement('h2');
  wtmTitle.className = 'heading-lg';
  wtmTitle.textContent = 'What This Means';

  const wtmText = document.createElement('p');
  wtmText.className = 'body-lg';
  wtmText.textContent = condition.whatThisMeans;

  wtm.appendChild(wtmTitle);
  wtm.appendChild(wtmText);
  wrapper.appendChild(wtm);

  // Disclaimer
  const disclaimer = document.createElement('div');
  disclaimer.className = 'disclaimer-banner';
  const disclaimerText = document.createElement('p');
  disclaimerText.textContent = 'This page presents evidence visibility data only. It does not constitute medical advice.';
  disclaimer.appendChild(disclaimerText);
  wrapper.appendChild(disclaimer);

  // ── 7. Methodology Accordion ──
  const methDetails = document.createElement('details');
  methDetails.className = 'accordion';

  const methSummary = document.createElement('summary');
  methSummary.className = 'accordion__trigger';
  methSummary.textContent = 'How was this condition evaluated?';
  const methChevron = document.createElement('span');
  methChevron.className = 'accordion__chevron';
  methChevron.setAttribute('aria-hidden', 'true');
  methChevron.textContent = '▾';
  methSummary.appendChild(methChevron);

  const methContent = document.createElement('div');
  methContent.className = 'accordion__content';
  const methP = document.createElement('p');
  methP.className = 'body-md';
  methP.textContent = condition.methodology;
  methContent.appendChild(methP);

  methDetails.appendChild(methSummary);
  methDetails.appendChild(methContent);
  wrapper.appendChild(methDetails);

  // ── 8. Source Citations Accordion ──
  const srcDetails = document.createElement('details');
  srcDetails.className = 'accordion';

  const srcSummary = document.createElement('summary');
  srcSummary.className = 'accordion__trigger';
  srcSummary.textContent = `Sources (${condition.sources.length})`;
  const srcChevron = document.createElement('span');
  srcChevron.className = 'accordion__chevron';
  srcChevron.setAttribute('aria-hidden', 'true');
  srcChevron.textContent = '▾';
  srcSummary.appendChild(srcChevron);

  const srcContent = document.createElement('div');
  srcContent.className = 'accordion__content citation-list';

  condition.sources.forEach(source => {
    const item = document.createElement('div');
    item.className = 'citation-item';

    const text = document.createElement('span');
    text.textContent = `${source.authors} (${source.year}). ${source.title}. `;

    const journal = document.createElement('em');
    journal.textContent = source.journal;

    const link = document.createElement('a');
    link.href = source.doi ? `https://doi.org/${source.doi}` : `https://pubmed.ncbi.nlm.nih.gov/${source.pmid}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = source.pmid ? ` PMID ${source.pmid}` : ` DOI ${source.doi}`;

    item.appendChild(text);
    item.appendChild(journal);
    item.appendChild(link);
    srcContent.appendChild(item);
  });

  srcDetails.appendChild(srcSummary);
  srcDetails.appendChild(srcContent);
  wrapper.appendChild(srcDetails);

  // ── 9. Related Conditions ──
  if (condition.relatedConditions && condition.relatedConditions.length > 0) {
    const related = document.createElement('section');
    related.className = 'related-conditions';

    const relTitle = document.createElement('h2');
    relTitle.className = 'heading-lg';
    relTitle.textContent = 'Related Conditions';

    const relChips = document.createElement('div');
    relChips.className = 'related-conditions__chips';

    condition.relatedConditions.forEach(slug => {
      const relCond = getConditionBySlug(slug);
      if (relCond) {
        const chip = document.createElement('a');
        chip.href = `/conditions/${relCond.slug}`;
        chip.className = 'condition-chip';
        chip.textContent = `${conditionDisplayName(relCond)} →`;
        relChips.appendChild(chip);
      }
    });

    related.appendChild(relTitle);
    related.appendChild(relChips);
    wrapper.appendChild(related);
  }

  page.appendChild(wrapper);
  container.appendChild(page);
}


// --- js/pages/gapIndex.js ---
/**
 * Gap Index page renderer for the Verity SPA.
 */






/**
 * Render the Gap Index page.
 * @param {HTMLElement} container
 */
function renderGapIndexPage(container) {
  container.textContent = '';

  const page = document.createElement('div');
  page.className = 'gap-index-page';

  const wrapper = document.createElement('div');
  wrapper.className = 'container';

  // ── 1. Header ──
  const headerSection = document.createElement('header');
  headerSection.className = 'section';
  headerSection.style.paddingBottom = '0';

  const h1 = document.createElement('h1');
  h1.className = 'display-lg';
  h1.textContent = 'Research Gap Index';

  const subtitle = document.createElement('p');
  subtitle.className = 'body-lg';
  subtitle.style.color = 'var(--color-graphite)';
  subtitle.style.maxWidth = '720px';
  subtitle.textContent = 'A ranked overview of female research coverage across 10 indexed conditions. Sortable by representation score, gap type, and evidence quality.';

  headerSection.appendChild(h1);
  headerSection.appendChild(subtitle);
  wrapper.appendChild(headerSection);

  // ── 2. Methodology Accordion ──
  const methDetails = document.createElement('details');
  methDetails.className = 'accordion';
  methDetails.style.marginTop = 'var(--space-4)';

  const methSummary = document.createElement('summary');
  methSummary.className = 'accordion__trigger';
  methSummary.textContent = 'Methodology';
  const methChevron = document.createElement('span');
  methChevron.className = 'accordion__chevron';
  methChevron.setAttribute('aria-hidden', 'true');
  methChevron.textContent = '▾';
  methSummary.appendChild(methChevron);

  const methContent = document.createElement('div');
  methContent.className = 'accordion__content';
  const methP = document.createElement('p');
  methP.className = 'body-md';
  methP.textContent = 'The Gap Index uses a composite representation score based on inclusion, female-only studies, sex-disaggregated analysis, and evidence quality.';
  methContent.appendChild(methP);

  methDetails.appendChild(methSummary);
  methDetails.appendChild(methContent);
  wrapper.appendChild(methDetails);

  // ── State ──
  let gapFilter = 'all';
  let eqFilter = 'all';
  let sortCol = 'score';
  let sortAsc = false;

  // ── 3. Filter Bar ──
  const filterBar = document.createElement('div');
  filterBar.className = 'gap-index__filters';

  const gapChips = createFilterChipGroup({
    label: 'Gap Type',
    options: [
      { value: 'all', text: 'All' },
      { value: '1', text: 'Type 1' },
      { value: '2', text: 'Type 2' },
      { value: '3', text: 'Type 3' },
      { value: '4', text: 'Type 4' },
    ],
    activeValue: 'all',
    onChange: (val) => {
      gapFilter = val;
      renderTable();
    },
  });

  const eqChips = createFilterChipGroup({
    label: 'Evidence Quality',
    options: [
      { value: 'all', text: 'All' },
      { value: 'high', text: 'High (4-5)' },
      { value: 'moderate', text: 'Moderate (3)' },
      { value: 'limited', text: 'Limited (1-2)' },
    ],
    activeValue: 'all',
    onChange: (val) => {
      eqFilter = val;
      renderTable();
    },
  });

  filterBar.appendChild(gapChips);
  filterBar.appendChild(eqChips);
  wrapper.appendChild(filterBar);

  // ── 4. Table Container ──
  const tableContainer = document.createElement('div');
  tableContainer.className = 'gap-index__table-container';
  wrapper.appendChild(tableContainer);

  /** Get filtered and sorted conditions. */
  function getFilteredConditions() {
    let data = [...conditions];

    // Gap type filter
    if (gapFilter !== 'all') {
      data = data.filter(c => c.gapType === parseInt(gapFilter));
    }

    // Evidence quality filter
    if (eqFilter !== 'all') {
      if (eqFilter === 'high') {
        data = data.filter(c => c.metrics.evidenceQuality >= 4);
      } else if (eqFilter === 'moderate') {
        data = data.filter(c => c.metrics.evidenceQuality === 3);
      } else if (eqFilter === 'limited') {
        data = data.filter(c => c.metrics.evidenceQuality <= 2);
      }
    }

    // Sort
    data.sort((a, b) => {
      let valA, valB;
      switch (sortCol) {
        case 'name':
          valA = a.name.toLowerCase();
          valB = b.name.toLowerCase();
          return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
        case 'gapType':
          valA = a.gapType;
          valB = b.gapType;
          break;
        case 'women':
          valA = a.metrics.studiesIncludingWomen.percent;
          valB = b.metrics.studiesIncludingWomen.percent;
          break;
        case 'disagg':
          valA = a.metrics.sexDisaggregated.percent;
          valB = b.metrics.sexDisaggregated.percent;
          break;
        case 'eq':
          valA = a.metrics.evidenceQuality;
          valB = b.metrics.evidenceQuality;
          break;
        case 'score':
        default:
          valA = a.metrics.representationScore;
          valB = b.metrics.representationScore;
          break;
      }
      if (typeof valA === 'string') return 0;
      return sortAsc ? valA - valB : valB - valA;
    });

    return data;
  }

  /** Render or re-render the data table. */
  function renderTable() {
    tableContainer.textContent = '';

    const data = getFilteredConditions();

    const scrollContainer = document.createElement('div');
    scrollContainer.className = 'table-scroll-container';

    const table = document.createElement('table');
    table.className = 'data-table';

    // Header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');

    const columns = [
      { key: 'name', label: 'Condition' },
      { key: 'gapType', label: 'Gap Type' },
      { key: 'women', label: '% Women' },
      { key: 'disagg', label: '% Sex-Disagg.' },
      { key: 'eq', label: 'Evidence' },
      { key: 'score', label: 'Score / 100' },
    ];

    columns.forEach(col => {
      const th = document.createElement('th');
      th.setAttribute('data-sortable', '');
      th.setAttribute('scope', 'col');

      const sortButton = document.createElement('button');
      sortButton.type = 'button';
      sortButton.dataset.sortCol = col.key;
      sortButton.appendChild(document.createTextNode(col.label + ' '));
      th.setAttribute('aria-sort', sortCol === col.key ? (sortAsc ? 'ascending' : 'descending') : 'none');
      th.appendChild(sortButton);

      const arrow = document.createElement('span');
      arrow.className = 'data-table__sort-icon';
      if (sortCol === col.key) {
        arrow.classList.add('data-table__sort-icon--active');
        arrow.textContent = sortAsc ? '↑' : '↓';
      } else {
        arrow.textContent = '↕';
      }
      sortButton.appendChild(arrow);

      th.addEventListener('click', () => {
        if (sortCol === col.key) {
          sortAsc = !sortAsc;
        } else {
          sortCol = col.key;
          sortAsc = col.key === 'name';
        }
        renderTable();
        tableContainer.querySelector(`[data-sort-col="${col.key}"]`).focus();
      });

      headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Body
    const tbody = document.createElement('tbody');

    if (data.length === 0) {
      const emptyRow = document.createElement('tr');
      const emptyTd = document.createElement('td');
      emptyTd.colSpan = 6;
      emptyTd.style.textAlign = 'center';
      emptyTd.style.padding = 'var(--space-6)';
      emptyTd.style.color = 'var(--color-ash)';
      emptyTd.textContent = 'No conditions match the current filters.';
      emptyRow.appendChild(emptyTd);
      tbody.appendChild(emptyRow);
    } else {
      data.forEach(cond => {
        const row = document.createElement('tr');
        row.style.cursor = 'pointer';
        row.addEventListener('click', (event) => {
          if (!event.target.closest('a, button')) window.location.assign(`/conditions/${cond.slug}`);
        });

        // Condition name
        const nameTd = document.createElement('td');
        const nameLink = document.createElement('a');
        nameLink.href = `/conditions/${cond.slug}`;
        nameLink.className = 'data-table__condition-link';
        nameLink.textContent = conditionDisplayName(cond);
        nameLink.addEventListener('click', e => e.stopPropagation());
        nameTd.appendChild(nameLink);
        row.appendChild(nameTd);

        // Gap type badge
        const gapTd = document.createElement('td');
        gapTd.appendChild(createGapTypeBadge(cond.gapType, { size: 'small' }));
        row.appendChild(gapTd);

        // % Women
        const womenTd = document.createElement('td');
        womenTd.className = 'data-md';
        womenTd.textContent = `${cond.metrics.studiesIncludingWomen.percent}%`;
        row.appendChild(womenTd);

        // % Sex-disaggregated
        const disaggTd = document.createElement('td');
        disaggTd.className = 'data-md';
        disaggTd.textContent = `${cond.metrics.sexDisaggregated.percent}%`;
        row.appendChild(disaggTd);

        // Evidence quality
        const eqTd = document.createElement('td');
        eqTd.appendChild(createEvidenceQuality(cond.metrics.evidenceQuality, { size: 'small' }));
        row.appendChild(eqTd);

        // Score
        const scoreTd = document.createElement('td');
        scoreTd.className = 'data-md';
        scoreTd.style.fontWeight = '600';
        scoreTd.textContent = cond.metrics.representationScore;
        row.appendChild(scoreTd);

        row.querySelectorAll('td').forEach((cell, index) => { cell.dataset.label = columns[index].label; });
        tbody.appendChild(row);
      });
    }

    table.appendChild(tbody);
    scrollContainer.appendChild(table);
    tableContainer.appendChild(scrollContainer);
  }

  renderTable();

  // ── 5. Gap Type Legend ──
  const legend = document.createElement('div');
  legend.className = 'gap-legend';

  [1, 2, 3, 4].forEach(type => {
    const item = document.createElement('div');
    item.className = 'gap-legend__item';
    item.appendChild(createGapTypeBadge(type, { size: 'small' }));

    const desc = document.createElement('span');
    desc.textContent = GAP_TYPE_DESCRIPTIONS[type];
    item.appendChild(desc);

    legend.appendChild(item);
  });

  const legendDetails = document.createElement('details');
  legendDetails.className = 'gap-legend-details';
  const legendSummary = document.createElement('summary');
  legendSummary.textContent = 'Understand the gap types';
  legendDetails.appendChild(legendSummary);
  legendDetails.appendChild(legend);
  wrapper.insertBefore(legendDetails, tableContainer);

  // ── 6. Index Note ──
  const note = document.createElement('p');
  note.className = 'gap-index__note';
  note.textContent = 'Study figures are approximate. Last updated: March 2025.';
  wrapper.appendChild(note);

  page.appendChild(wrapper);
  container.appendChild(page);
}


// --- js/pages/about.js ---
/**
 * About page renderer for the Verity SPA.
 */




/**
 * Render the About page.
 * @param {HTMLElement} container
 */
function renderAboutPage(container) {
  container.textContent = '';

  const page = document.createElement('div');
  page.className = 'about-page section';

  const wrapper = document.createElement('div');
  wrapper.className = 'container about-content';

  // ── 1. Mission Statement ──
  appendSection(wrapper, 'Mission', 'display-lg', [
    'Verity is a research transparency platform that measures female representation in scientific and medical evidence. It provides structured, citation-backed data on how well women are represented in clinical research — across conditions, across study types, and across analytical approaches.',
    'Verity exists because the quality of evidence should be visible, not assumed.',
  ]);

  // ── 2. What Verity Is Not ──
  const notSection = createAboutSection('What Verity Is Not', 'heading-lg');
  const notList = document.createElement('ul');
  notList.style.cssText = 'list-style: disc; padding-left: var(--space-3); display: flex; flex-direction: column; gap: var(--space-2);';

  const nots = [
    'A medical advice platform — Verity does not diagnose, recommend treatments, or interpret individual health situations.',
    'A clinical decision tool — it is not designed for use in clinical settings as a diagnostic or treatment aid.',
    'A research journal — Verity does not publish original research. It indexes and evaluates existing evidence.',
    'A news site — it does not report on breaking medical developments or health trends.',
    'A consumer health app — the reading level and depth of analysis reflect a research audience.',
  ];

  nots.forEach(text => {
    const li = document.createElement('li');
    li.className = 'body-md';
    li.textContent = text;
    notList.appendChild(li);
  });

  notSection.appendChild(notList);
  wrapper.appendChild(notSection);

  const methodology = createAboutSection('Research methodology', 'heading-lg');
  const methodLink = document.createElement('a');
  methodLink.href = '/methodology';
  methodLink.textContent = 'Read the audit methodology and scoring rules';
  methodology.append(methodLink);
  wrapper.append(methodology);

  const corrections = createAboutSection('Editorial responsibility and corrections', 'heading-lg');
  const standards = document.createElement('p');
  standards.textContent = 'The Verity project team maintains the profiles, research methods and audit ledger. The ADHD pilot reports evidence coverage and unresolved decisions separately. The original condition estimates are dated on each profile.';
  const correction = document.createElement('p');
  correction.textContent = 'To report an error, include the page URL, the claim or record ID and the supporting source. Verity will assess the evidence and record substantive corrections.';
  const contact = document.createElement('a');
  contact.href = 'mailto:aanya@verityproject.xyz';
  contact.textContent = 'Contact Verity about a correction';
  corrections.append(standards, correction, contact);
  const log = document.createElement('p');
  log.textContent = 'December 2026: Verity removed previously published numerical estimates for sleep apnea diagnostic delay after checking the citations. The revised sleep apnea profile links to its supporting studies.';
  corrections.append(log);
  wrapper.append(corrections);

  // ── 4. Data Sources ──
  const dsSection = createAboutSection('Data Sources', 'heading-lg');

  const sources = [
    {
      name: 'PubMed',
      desc: 'Comprehensive database of biomedical literature maintained by the National Library of Medicine. Primary source for identifying publications in the revised audit.',
    },
    {
      name: 'PubMed Central (PMC)',
      desc: 'Full-text archive of biomedical and life sciences journal literature. Used to verify study methodology and cohort demographics when abstracts lack detail.',
    },
    {
      name: 'Semantic Scholar',
      desc: 'AI-augmented academic search engine. Used for related literature discovery outside the revised PubMed sampling frame.',
    },
    {
      name: 'Europe PMC',
      desc: 'A source of accessible article text for checking fields that abstracts leave unresolved.',
    },
  ];

  sources.forEach(source => {
    const dt = document.createElement('h3');
    dt.className = 'heading-sm';
    dt.textContent = source.name;
    dt.style.marginTop = 'var(--space-3)';
    dt.style.marginBottom = 'var(--space-1)';

    const dd = document.createElement('p');
    dd.className = 'body-md';
    dd.textContent = source.desc;
    dd.style.maxWidth = '65ch';

    dsSection.appendChild(dt);
    dsSection.appendChild(dd);
  });

  wrapper.appendChild(dsSection);

  // ── 5. Limitations ──
  const limSection = createAboutSection('Limitations', 'heading-lg');
  const limList = document.createElement('ul');
  limList.style.cssText = 'list-style: disc; padding-left: var(--space-3); display: flex; flex-direction: column; gap: var(--space-2);';

  const limitations = [
    'The current dataset covers 10 conditions. This is not comprehensive and will expand over time.',
    'Study identification relies on indexed databases and may miss grey literature, conference proceedings, or non-English publications.',
    'Compare scores only across conditions assessed using the same version of the methodology.',
    'Gap Type classification is based on available data and may change as new studies are published.',
    'Manual curation introduces the possibility of subjective judgment in edge cases. The methodology aims to minimize this through standardized criteria.',
  ];

  limitations.forEach(text => {
    const li = document.createElement('li');
    li.className = 'body-md';
    li.textContent = text;
    limList.appendChild(li);
  });

  limSection.appendChild(limList);
  wrapper.appendChild(limSection);

  // ── 6. Gap Classification Framework ──
  const gcfSection = createAboutSection('Gap Classification Framework', 'heading-lg');

  const gcfIntro = document.createElement('p');
  gcfIntro.className = 'body-md';
  gcfIntro.textContent = 'The Gap Index displays four classifications from the March 2025 assessment. The labels describe enrollment, reporting, or limitations of the evidence base.';
  gcfIntro.style.marginBottom = 'var(--space-4)';
  gcfSection.appendChild(gcfIntro);

  const gapPanelsData = [
    { type: 1, example: 'Heart Disease, Autism' },
    { type: 2, example: 'ADHD, Sleep Apnea, Chronic Pain' },
    { type: 3, example: 'Depression, PMOS' },
    { type: 4, example: 'Endometriosis, Autoimmune Disorders' },
  ];

  gapPanelsData.forEach(({ type, example }) => {
    const panel = document.createElement('div');
    panel.className = 'about-gap-panel';
    panel.style.cssText = `
      padding: var(--space-3) var(--space-4);
      border: 1px solid var(--color-stone);
      border-radius: 8px;
      margin-bottom: var(--space-2);
      border-left: 3px solid var(--color-gap-${type});
    `;

    panel.appendChild(createGapTypeBadge(type));

    const desc = document.createElement('p');
    desc.className = 'body-md';
    desc.textContent = GAP_TYPE_DESCRIPTIONS[type];
    desc.style.marginTop = 'var(--space-2)';
    desc.style.maxWidth = '65ch';

    const ex = document.createElement('p');
    ex.className = 'body-sm';
    ex.style.color = 'var(--color-ash)';
    ex.style.marginTop = 'var(--space-1)';
    ex.textContent = `Example: ${example}`;

    panel.appendChild(desc);
    panel.appendChild(ex);
    gcfSection.appendChild(panel);
  });

  wrapper.appendChild(gcfSection);

  // ── 7. Disclaimer ──
  const disclaimer = document.createElement('div');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.style.marginTop = 'var(--space-6)';
  const disclaimerText = document.createElement('p');
  disclaimerText.textContent = 'Verity does not provide medical advice, diagnosis, or treatment recommendations. All data is provided for informational and educational purposes only.';
  disclaimer.appendChild(disclaimerText);
  wrapper.appendChild(disclaimer);

  const aboutNav = document.createElement('nav');
  aboutNav.className = 'about-nav';
  aboutNav.setAttribute('aria-label', 'On this page');
  wrapper.querySelectorAll('.about-section').forEach((section) => {
    const heading = section.querySelector('h2');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = heading.textContent;
    button.addEventListener('click', () => section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
    aboutNav.appendChild(button);
  });
  wrapper.insertBefore(aboutNav, wrapper.children[1]);
  const aboutTitle = document.createElement('h1');
  aboutTitle.className = 'display-lg about-page-title';
  aboutTitle.textContent = 'About Verity';
  wrapper.prepend(aboutTitle);
  page.appendChild(wrapper);
  container.appendChild(page);
}

/** Creates a titled about section. */
function createAboutSection(title, titleClass) {
  const section = document.createElement('section');
  section.className = 'about-section';

  const h = document.createElement('h2');
  h.className = `about-section__title ${titleClass}`;
  h.textContent = title;

  section.appendChild(h);
  return section;
}

/** Appends a simple section with title and paragraph(s). */
function appendSection(parent, title, titleClass, paragraphs) {
  const section = createAboutSection(title, titleClass);

  paragraphs.forEach(text => {
    const p = document.createElement('p');
    p.className = 'body-lg';
    p.textContent = text;
    p.style.maxWidth = '65ch';
    if (paragraphs.indexOf(text) > 0) {
      p.style.marginTop = 'var(--space-2)';
    }
    section.appendChild(p);
  });

  parent.appendChild(section);
}


// --- js/pages/notFound.js ---
/**
 * 404 Not Found page renderer for the Verity SPA.
 */

/**
 * Render the 404 page.
 * @param {HTMLElement} container
 */
function renderNotFoundPage(container) {
  container.textContent = '';

  const page = document.createElement('div');
  page.className = 'section';
  page.style.textAlign = 'center';

  const wrapper = document.createElement('div');
  wrapper.className = 'container';

  const code = document.createElement('div');
  code.className = 'data-xl';
  code.style.color = 'var(--color-dust)';
  code.style.marginBottom = 'var(--space-3)';
  code.textContent = '404';

  const title = document.createElement('h1');
  title.className = 'display-md';
  title.style.marginBottom = 'var(--space-2)';
  title.textContent = 'Page not found';

  const desc = document.createElement('p');
  desc.className = 'body-lg';
  desc.style.color = 'var(--color-graphite)';
  desc.style.marginBottom = 'var(--space-4)';
  desc.textContent = 'The page you are looking for does not exist or has been moved.';

  const homeLink = document.createElement('a');
  homeLink.href = '/';
  homeLink.className = 'body-md';
  homeLink.textContent = '← Back to Home';

  wrapper.appendChild(code);
  wrapper.appendChild(title);
  wrapper.appendChild(desc);
  wrapper.appendChild(homeLink);
  page.appendChild(wrapper);
  container.appendChild(page);
}


// --- js/app.js ---









/**
 * Public page renderers, shared by the static build and browser.
 * Each route has a pattern (regex) and a handler function.
 */
function renderMethodologyPage(main) {
  const page = document.createElement('article');
  page.className = 'about-page section';
  const wrapper = document.createElement('div');
  wrapper.className = 'container about-content';
  const heading = document.createElement('h1');
  heading.className = 'display-lg';
  heading.textContent = 'How Verity measures female representation';
  const revision = document.createElement('p');
  revision.className = 'body-md';
  revision.textContent = 'Research methodology revised January 2027';
  const pdf = document.createElement('a');
  pdf.className = 'research-link';
  pdf.href = '/methodology.pdf';
  pdf.textContent = 'Read the full research methodology (PDF)';
  wrapper.append(heading, revision);
  if (document.documentElement.hasAttribute('data-methodology-pdf')) wrapper.append(pdf);
  wrapper.append(window.VerityResearch.methodology());
  page.append(wrapper);
  main.replaceChildren(page);
}

const routes = [
  {
    pattern: /^\/methodology\/?$/,
    handler: renderMethodologyPage,
  },
  {
    pattern: /^\/conditions\/adhd\/pilot\/?$/,
    handler: main => {
      window.renderVerityAdhdPilotPage(main);
      addAuditFindings(main);
    },
  },
  {
    pattern: /^\/?$/,
    handler: (main) => renderHomePage(main),
  },
  {
    pattern: /^\/conditions\/([a-z0-9-]+)\/?$/,
    handler: (main, match) => {
      const slug = match[1];
      const condition = getConditionBySlug(slug);
      if (condition) {
        renderConditionPage(main, condition);
      } else {
        renderNotFoundPage(main);
      }
    },
  },
  {
    pattern: /^\/gap-index\/?$/,
    handler: (main) => renderGapIndexPage(main),
  },
  {
    pattern: /^\/about\/?$/,
    handler: (main) => renderAboutPage(main),
  },
];

/**
 * Render the document for its clean path.
 */
function resolveRoute() {
  const path = window.location.pathname;
  const main = document.getElementById('main-content');

  if (!main) return;

  // Try each route pattern
  for (const route of routes) {
    const match = path.match(route.pattern);
    if (match) {
      route.handler(main, match);
      return;
    }
  }

  // The same view is used for the real HTTP 404 document.
  renderNotFoundPage(main);
}

// Coordinates follow the 805 × 285 header PNG. Keep the V fixed while the
// right arm of the y narrows to match the V's outer diagonal.
function setupLogoMotion(img) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !img || !window.Path2D) return;

  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  canvas.className = img.className;
  canvas.style.cssText = img.style.cssText;
  canvas.setAttribute('aria-hidden', 'true'); // The home link has an accessible name.

  const mark = new Path2D('M0 0H270L99 285H0Z');
  const letters = new Path2D('M270 0H470V74H538V0H805V78H746L715 172L669 275V285H99Z');
  const arm = [[745, 81], [795, 81], [721, 274], [672, 274]];
  const edge = [[183, 99], [200, 99], [119, 232], [119, 202]];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = x => x * x * (3 - 2 * x);
  let progress = window.scrollY > 48 ? 1 : 0;
  let target = progress;
  let frame;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (progress === 0) {
      ctx.drawImage(img, 0, 0);
      return;
    }
    ctx.save();
    ctx.clip(mark);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
    if (progress === 1) return;

    const fade = smooth(Math.min(1, progress / 0.38));
    const pull = -16 * fade;
    if (fade < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - fade;
      ctx.translate(pull, 0);
      ctx.save();
      ctx.clip(letters);
      ctx.drawImage(img, 0, 0);
      ctx.restore();
      ctx.translate(505, 40);
      ctx.rotate(1.32 * fade);
      ctx.drawImage(img, 470, 5, 68, 69, -35, -35, 68, 69);
      ctx.restore();
    }

    // Release the stroke near the end of the fade, then ease into the V.
    const u = Math.max(0, (progress - 0.24) / 0.76);
    const p = 1 - (1 - u) ** 4 * (1 + 4 * u);
    ctx.save();
    ctx.globalAlpha = 1 - smooth(Math.max(0, (p - 0.994) / 0.006));
    ctx.fillStyle = '#454545';
    ctx.beginPath();
    arm.forEach(([x, y], i) => {
      const px = (x + pull) * (1 - p) + edge[i][0] * p;
      const py = y * (1 - p) + edge[i][1] * p;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.fill();
    ctx.restore();
  }

  draw();
  img.replaceWith(canvas);
  return function updateLogo(y) {
    const next = y > 48 ? 1 : y < 12 ? 0 : target;
    if (next === target) return;
    target = next;
    window.cancelAnimationFrame(frame);
    let last = performance.now();
    function tick(now) {
      const step = Math.max(0, now - last) / 440;
      last = now;
      progress = reduced.matches ? target :
        progress + Math.sign(target - progress) * Math.min(step, Math.abs(target - progress));
      draw();
      if (progress !== target) frame = window.requestAnimationFrame(tick);
    }
    frame = window.requestAnimationFrame(tick);
  };
}

function setupNavbarScrollBehavior() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Leave the prerendered image in place until it can be drawn.
  const img = navbar.querySelector('.navbar__logo-img');
  let updateLogo;
  function enhance() {
    if (img.naturalWidth === 805 && img.naturalHeight === 285) {
      updateLogo = setupLogoMotion(img);
    }
  }
  if (img?.complete) enhance();
  else img?.addEventListener('load', enhance, { once: true });

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
    updateLogo?.(window.scrollY);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Navigate programmatically to a page.
 * @param {string} path — e.g. '/' or '/conditions/adhd'
 */
function navigateTo(path) {
  window.location.assign(path);
}

/**
 * Initialize the application.
 */
function init() {
  const navbarContainer = document.getElementById('navbar');
  const footerContainer = document.getElementById('footer');

  navbarContainer.replaceChildren();
  renderNavbar(navbarContainer);
  footerContainer.replaceChildren();
  renderFooter(footerContainer);

  // Set up navbar scroll behavior
  if (!window.VERITY_PRERENDER) setupNavbarScrollBehavior();

  // Handle the initial route
  resolveRoute();
  document.documentElement.classList.remove('no-js');
}

// Initialize immediately in the build and after parsing in the browser.
if (!window.VERITY_PRERENDER && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
