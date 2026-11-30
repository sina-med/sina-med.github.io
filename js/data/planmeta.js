/* Exam planner inputs kept by hand. core: lecture ids that count double. prereq: lecture id -> lectures it depends on (S1 to S3).
   Empty means neutral: no lecture is core and no prerequisite bonus applies. */
window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.planMeta = { core: [], prereq: {} };
