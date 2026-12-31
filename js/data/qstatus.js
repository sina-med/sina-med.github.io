/* Question status, changed only by a staff decision (sina-build tools/verify: decide). Keys are question keys (qKey). Do not edit by hand.
   suspended: hidden, kept in the bank. fixed: explanation text that replaces the original. published: new questions per lecture.
   resolved: time (ms) a report was dealt with, whatever the outcome, so devices that sent it show the question again. */
window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.qStatus = {"fixed": {}, "published": {}, "resolved": {}, "suspended": {}};
