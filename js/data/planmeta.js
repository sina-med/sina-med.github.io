/* Exam planner inputs kept by hand.
   core: lecture ids that count double. prereq: lecture id -> lectures it depends on (S1 to S3). Empty means neutral.
   areas: pilot blueprint, lecture id -> { area: [question keys] }. Draft by Claude (30 Nov 2026), not yet checked by a person;
   pages say so until the lecture is listed in areasChecked. Lectures without a blueprint show a raw result only. */
window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.planMeta = {
  core: [], prereq: {}, areasChecked: [],
  areas: {
    "physio-renal-gfr": {
      "Filtration forces": "1khro15 1f4y36l mrqk6d ybhun0 2bhyux".split(" "),
      "Filtration barrier": "aein0i 1iep1pq 18txawn 93x9d1 n99kfd 11vfh1d 19tvi5c 1nu8y6q 1p9d06t l7plsw 15cqlwm 1r5sdc2 1l3dp3r 1uxtx5g 6hccnc q9b6mi".split(" "),
      "GFR values and calculations": "kt543l 12meekp cy1pps 1xzbmsf b4rw07 k8nhro 7s566z fj960o k13nbm t9so4x".split(" "),
      "Changes in GFR": "z52amw 1czm045 16qch1k z7jrar 19zrfvq 11khlec 10ju6qj 1w3sdht 11i2n1f 5q5tqd yf8gr0 u7fxjo".split(" ")
    },
    "physio-renal-nephron": {
      "Nephron structure": "4quu2f 17eqfhu 14cbv5t dihuy2 1ivu10n 1g79ow3 ss8u3a ozm4b7 1p2stdl".split(" "),
      "Tubular transport": "h6ga4p 9k2hr8 qjs36s z43kao ixi50c 1fgg81d adl3pk yyvhph h47rlr".split(" "),
      "Volumes and water loss": "1vjf5re vs2x7q 1wffil9 ohquf1 14p3m5z 1v68rhi 7gba16".split(" "),
      "ADH": "6ti3rh 1b8jzpu 116xng3 lwgwoz dyniqd 18vygx5 1dd24fc".split(" ")
    },
    "physio-renal-intro": {
      "Position and structure": "mrgdyu ldecly 1hbe7vh 1lup6di c9p10d".split(" "),
      "Waste removal": "1a3go2g 96oi4w 1jp1xzz pos1ix jzp046 1q8w7l5 19xdw61 1r2pwkl 1qu39nb".split(" "),
      "Erythropoietin and hypoxia": "l80aa8 1b3xlk5 1vbc1wy lztonm 1nijmor cedhka lghag1 o81nb9 1giodge".split(" "),
      "Calcium and vitamin D": "1pbmgy 1m2giap 1id1ci2 168wp9c ay9390 ipruuh".split(" "),
      "Regulation and metabolism": "4h2a9v 1f8xvf1 m5npe8".split(" ")
    }
  }
};
