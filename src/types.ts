export interface Medicine {
    id: string;
    name: string;
    dosage: string;
    duration: string;
    qty?: string;
    type?: string;
    instructions: string;
}

export interface Vitals {
    temp: string;
    bp: string;
    pulse: string;
    weight: string;
    height: string;
}

export interface PatientDetails {
    cnic: string;
    contact: string;
    clinic: string;
    mrn: string;
    token: string;
    visit: string;
}

export interface ClinicalInfo {
    presentingComplaint?: string;
    investigations?: string;
    examination?: string;
    notesAndObservation?: string;
    medicalAdvice?: string;
    immunization?: string;
    illnessHistory?: string;
    surgicalHistory?: string;
    familyMedicalHistory?: string;
    provisionalDiagnosis?: string;
}

export interface ReceiptData {
    hospitalName: string;
    doctorName: string;
    patientName: string;
    patientAge: string;
    patientGender: string;
    diagnosis: string;
    medicines: Medicine[]; // Keep for compatibility or use as a primary list
    medicationsOPD: Medicine[];
    medicationsGEF: Medicine[];
    notes: string;
    date: string;

    // New fields
    patientDetails: PatientDetails;
    vitals: Vitals;
    clinicalInfo: ClinicalInfo;
}
