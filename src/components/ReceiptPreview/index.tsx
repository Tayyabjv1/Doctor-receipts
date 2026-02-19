import { forwardRef } from 'react';
import { PlusCircle } from 'lucide-react';
import type { ReceiptData } from '../../types';

interface ReceiptPreviewProps {
    data: ReceiptData;
    logo: string | null;
    systemName: string;
    isRTL: boolean;
}

const ReceiptPreview = forwardRef<HTMLDivElement, ReceiptPreviewProps>(
    ({ data, logo, systemName, isRTL }, ref) => {
        // Return only Jinnah Hospital layout
        return (
            <div
                ref={ref}
                className="w-full bg-white text-black p-8 shadow-md rounded-sm overflow-hidden text-[12px] font-sans h-full min-h-[1000px] relative print:p-[10mm] print:shadow-none print:w-[210mm] print:min-h-[277mm] print:flex print:flex-col"
                style={{ direction: isRTL ? 'rtl' : 'ltr' }}
            >
                <style>
                    {`
                        @media print {
                            @page {
                                size: A4;
                                margin: 0;
                            }
                            body {
                                -webkit-print-color-adjust: exact;
                                background: white !important;
                            }
                        }
                    `}
                </style>
                {/* Header */}
                <div className="flex justify-between items-center mb-6 border-b-2 border-slate-800 pb-4">
                    <div className="w-24">
                        {logo && <img src={logo} alt="Logo" className="w-full object-contain" />}
                    </div>
                    <div className="text-center">
                        <h1 className="text-2xl font-bold uppercase underline mb-1">{data.hospitalName}</h1>
                    </div>
                    <div className="w-24 text-center">
                        <div className="border p-1 inline-block mb-1">
                            <PlusCircle className="w-8 h-8 text-slate-400 mx-auto" />
                        </div>
                        <p className="text-[8px] uppercase font-bold leading-tight">
                            {systemName}
                        </p>
                    </div>
                </div>

                {/* Patient Name Line */}
                <div className="flex justify-between items-end mb-4 border-b border-slate-300 pb-2">
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold text-lg underline">{data.patientName}</span>
                        <span className="text-sm">
                            {data.patientAge}, {data.patientDetails?.visit} {data.patientGender}
                        </span>
                    </div>
                    <div className="border px-4 py-1 border-black font-bold text-sm">OPD</div>
                </div>

                {/* Patient Details Grid */}
                <div className="grid grid-cols-2 gap-x-12 gap-y-1 mb-6 text-xs">
                    <div className="flex justify-between">
                        <span className="font-semibold">CNIC:</span>
                        <span>{data.patientDetails?.cnic}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-semibold">MRN#:</span>
                        <span>{data.patientDetails?.mrn}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-semibold">Contact#:</span>
                        <span>{data.patientDetails?.contact}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-semibold">Token#:</span>
                        <span>{data.patientDetails?.token}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-semibold">Clinic:</span>
                        <span>{data.patientDetails?.clinic}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-semibold">Visit#:</span>
                        <span>{data.patientDetails?.visit} ({data.date})</span>
                    </div>
                </div>

                {/* Vitals */}
                <div className="flex justify-between mb-8 text-xs px-2">
                    <div className="flex flex-col items-center">
                        <span className="font-semibold mb-1">Temp(F/C):</span>
                        <span>{data.vitals?.temp}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-semibold mb-1">B.P(mm hg):</span>
                        <span>{data.vitals?.bp}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-semibold mb-1">Pulse(bpm):</span>
                        <span>{data.vitals?.pulse}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-semibold mb-1">Weight(Kg)</span>
                        <span>{data.vitals?.weight}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-semibold mb-1">Height(ft/inch)</span>
                        <span>{data.vitals?.height}</span>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-12 gap-4">
                    {/* Left Column: History/Complaints */}
                    <div className="col-span-4 space-y-4 text-xs pr-4 border-r border-slate-200">
                        {[
                            ['Presenting Complaint:', data.clinicalInfo?.presentingComplaint],
                            ['Investigations:', data.clinicalInfo?.investigations],
                            ['Examination:', data.clinicalInfo?.examination],
                            ['Notes & Observation:', data.clinicalInfo?.notesAndObservation],
                            ['Medical Advice:', data.clinicalInfo?.medicalAdvice],
                            ['Immunization:', data.clinicalInfo?.immunization],
                            ['Illness History:', data.clinicalInfo?.illnessHistory],
                            ['Surgical History:', data.clinicalInfo?.surgicalHistory],
                            ['Family Medical History:', data.clinicalInfo?.familyMedicalHistory],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <h4 className="font-semibold mb-1">{label}</h4>
                                <p className="whitespace-pre-wrap">{value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Diagnosis & Meds */}
                    <div className="col-span-8 space-y-6">
                        {/* Diagnosis */}
                        <div>
                            <h3 className="font-bold underline mb-2">Diagnosis:</h3>
                            <p className="text-sm">{data.diagnosis}</p>
                        </div>

                        {/* Meds OPD */}
                        <div>
                            <h3 className="font-bold underline mb-2">Medication-OPD Pharmacy. Medication</h3>
                            <div className="space-y-3">
                                {(data.medicationsOPD || []).map((med, idx) => (
                                    <div key={idx} className="flex flex-col text-sm border-b border-dashed border-slate-200 pb-2">
                                        <div className="flex justify-between font-semibold">
                                            <span>{idx + 1}. {med.name}</span>
                                            <span className="text-[10px] italic">{med.duration}</span>
                                        </div>
                                        <div className="flex justify-between text-[11px] mt-1 text-slate-700">
                                            <span>{med.dosage}</span>
                                            <span dir="auto" className="font-urdu">{med.instructions}</span>
                                        </div>
                                        <div className="pl-4 text-xs text-slate-600">
                                            <span className="font-bold text-slate-800">{med.type}</span>
                                        </div>
                                    </div>
                                ))}
                                {(!data.medicationsOPD || data.medicationsOPD.length === 0) && (
                                    <p className="text-xs italic text-slate-400">No Medication Data</p>
                                )}
                            </div>
                        </div>

                        {/* Meds GEF */}
                        <div>
                            <h3 className="font-bold underline mb-2">Medication-GEF Pharmacy, Medication</h3>
                            <div className="space-y-2">
                                {(data.medicationsGEF || []).map((med, idx) => (
                                    <div key={idx} className="border-b border-slate-100 pb-1">
                                        <div className="flex justify-between items-baseline">
                                            <span className="font-bold">{idx + 1}. {med.name}</span>
                                            <span dir="auto" className="text-[11px] font-urdu">{med.instructions}</span>
                                        </div>
                                    </div>
                                ))}
                                {(!data.medicationsGEF || data.medicationsGEF.length === 0) && (
                                    <p className="text-xs">No Medication Data</p>
                                )}
                            </div>
                        </div>

                        {/* Additional Instructions */}
                        {data.notes && (
                            <div className="pt-4 border-t border-slate-200">
                                <h3 className="font-bold underline mb-1 italic">Instructions/Notes:</h3>
                                <p dir="auto" className="text-sm font-urdu whitespace-pre-wrap">{data.notes}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 print:mt-auto border-t border-transparent pt-4 text-right space-y-1">
                    <p className="text-sm font-bold">{data.doctorName}</p>
                    <p className="text-xs font-semibold">Doctor Name and Designation</p>
                </div>
            </div>
        );
    }
);

ReceiptPreview.displayName = 'ReceiptPreview';

export default ReceiptPreview;
