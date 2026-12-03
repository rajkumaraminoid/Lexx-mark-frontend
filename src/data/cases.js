import { courts } from "./masters";

const base = { cnr: "", role: "", client: "", nextHearing: null, stage: "", source: "Lex & Marx", advocate: "A. Nachiappan", checkDate: "20 Oct 2026" };

const featured = [
  { ...base, id: 1, caseNo: "DVC.108/2024", parties: "Mrs. Devi John Peter RAJ v. Mr. Jhon Peter Raj", ref: "LM-024", court: courts[2], status: "Not verified", officeList: "27 Sep 2026", checkResult: "verification_needed" },
  { ...base, id: 2, caseNo: "O.S.42/2024", parties: "V. Mabubsha v. A. Fhadurnissa", ref: "LM-011", role: "Respondent", court: courts[1], status: "Not verified", officeList: "27 Sep 2026", checkResult: "verification_needed" },
  { ...base, id: 3, caseNo: "Crl.R.C. 2280", parties: "ABHINAV DEGA Vs PRAVEEN DANTE RAJAGOPAL", ref: "", client: "PRAVEEN DANTE RAJAGOPAL", court: courts[0], nextHearing: "2026-09-30", status: "Pending", officeList: "Manual entry", checkResult: "unavailable" },
  { ...base, id: 4, caseNo: "H.M.O.P.1080/2022", parties: "K. Rajeshwari v. E. Ramesh", ref: "LM-006", court: courts[3], status: "Not verified", officeList: "27 Sep 2026", checkResult: "verification_needed" },
];

const first = ["S. Murugan", "R. Lakshmi", "P. Karthik", "M. Revathi", "A. Joseph", "K. Meenakshi", "T. Sundar", "N. Vijaya", "G. Prakash", "L. Fathima", "B. Ravi", "C. Anitha", "D. Selvam", "E. Priya", "F. Xavier", "H. Kavitha", "I. Mohan", "J. Sangeetha"];
const second = ["Balaji Traders", "V. Chandran", "M/s Kaveri Estates", "R. Padma", "State of Tamil Nadu", "S. Imran", "Chennai Metro Water", "K. Devaraj", "U. Banu", "T. Gopal"];
const types = ["O.S.", "C.S.", "Crl.O.P.", "W.P.", "M.C.", "C.C.", "C.M.A.", "W.A."];
const skip = [6, 11, 24];
const refs = Array.from({ length: 38 }, (_, i) => i + 1).filter((n) => !skip.includes(n));
const pastDates = ["2026-09-30", "2026-10-14", "2026-11-05", "2026-11-18"];

const generated = Array.from({ length: 34 }, (_, i) => {
  const pending = i % 5 === 2;
  return {
    ...base,
    id: i + 5,
    caseNo: `${types[i % types.length]}${20 + ((i * 37) % 1900)}/${2021 + (i % 5)}`,
    parties: `${first[i % first.length]} v. ${second[(i * 3) % second.length]}`,
    ref: `LM-${String(refs[i]).padStart(3, "0")}`,
    role: i % 3 === 0 ? "Petitioner" : i % 3 === 1 ? "Respondent" : "",
    court: courts[(i + 1) % courts.length],
    nextHearing: i % 4 === 1 ? pastDates[i % pastDates.length] : null,
    stage: i % 4 === 1 ? "Evidence" : "",
    status: pending ? "Pending" : "Not verified",
    officeList: pending ? "Manual entry" : "27 Sep 2026",
    checkResult: pending ? "unavailable" : "verification_needed",
  };
});

export const initialCases = [...featured, ...generated];
