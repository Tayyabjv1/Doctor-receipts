import type { FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, PlusCircle, Trash2 } from 'lucide-react';
import type { Medicine, ReceiptData } from '../../types';

interface ReceiptFormProps {
    data: ReceiptData;
    setData: (data: ReceiptData) => void;
    t: (key: string) => string;
}

const ReceiptForm: FC<ReceiptFormProps> = ({ data, setData, t }) => {
    const addMedicine = () => {
        setData({
            ...data,
            medicationsOPD: [...(data.medicationsOPD || []), { id: Date.now().toString(), name: '', dosage: '', duration: '', instructions: '' }],
        });
    };

    const removeMedicine = (id: string) => {
        setData({
            ...data,
            medicationsOPD: (data.medicationsOPD || []).filter((m) => m.id !== id),
        });
    };

    const updateMedicine = (id: string, field: keyof Medicine, value: string) => {
        setData({
            ...data,
            medicationsOPD: (data.medicationsOPD || []).map((m) => (m.id === id ? { ...m, [field]: value } : m)),
        });
    };

    const addMedGEF = () => {
        setData({
            ...data,
            medicationsGEF: [...(data.medicationsGEF || []), { id: Date.now().toString(), name: '', dosage: '', duration: '', instructions: '' }],
        });
    };

    const removeMedGEF = (id: string) => {
        setData({
            ...data,
            medicationsGEF: (data.medicationsGEF || []).filter((m) => m.id !== id),
        });
    };

    const updateMedGEF = (id: string, field: keyof Medicine, value: string) => {
        setData({
            ...data,
            medicationsGEF: (data.medicationsGEF || []).map((m) => (m.id === id ? { ...m, [field]: value } : m)),
        });
    };

    return (
        <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 shadow-sm"
        >
            <div className="flex items-center gap-2 text-primary-600 border-b border-slate-100 pb-4">
                <FileText className="w-5 h-5" />
                <h2 className="text-lg font-semibold">{t('app.subtitle')}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">{t('form.hospital_name')}</label>
                    <input
                        type="text"
                        value={data.hospitalName}
                        onChange={(e) => setData({ ...data, hospitalName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">{t('form.doctor_name')}</label>
                    <input
                        type="text"
                        value={data.doctorName}
                        onChange={(e) => setData({ ...data, doctorName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">{t('form.patient_name')}</label>
                    <input
                        type="text"
                        value={data.patientName}
                        onChange={(e) => setData({ ...data, patientName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">{t('form.patient_age')}</label>
                        <input
                            type="text"
                            value={data.patientAge}
                            onChange={(e) => setData({ ...data, patientAge: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">{t('form.patient_gender')}</label>
                        <select
                            value={data.patientGender}
                            onChange={(e) => setData({ ...data, patientGender: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all appearance-none text-slate-900 placeholder:text-slate-400"
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">CNIC</label>
                    <input
                        type="text"
                        value={data.patientDetails?.cnic || ''}
                        onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, cnic: e.target.value } })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">MRN#</label>
                    <input
                        type="text"
                        value={data.patientDetails?.mrn || ''}
                        onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, mrn: e.target.value } })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Contact#</label>
                    <input
                        type="text"
                        value={data.patientDetails?.contact || ''}
                        onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, contact: e.target.value } })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                </div>
                <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Token#</label>
                        <input
                            type="text"
                            value={data.patientDetails?.token || ''}
                            onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, token: e.target.value } })}
                            className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Clinic</label>
                        <input
                            type="text"
                            value={data.patientDetails?.clinic || ''}
                            onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, clinic: e.target.value } })}
                            className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Visit#</label>
                        <input
                            type="text"
                            value={data.patientDetails?.visit || ''}
                            onChange={(e) => setData({ ...data, patientDetails: { ...data.patientDetails, visit: e.target.value } })}
                            className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2">Vitals</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    <div className="space-y-1">
                        <label className="text-[10px] font-medium text-slate-500 uppercase">Temp (F/C)</label>
                        <input
                            type="text"
                            value={data.vitals?.temp || ''}
                            onChange={(e) => setData({ ...data, vitals: { ...data.vitals, temp: e.target.value } })}
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-primary-500 outline-none text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-medium text-slate-500 uppercase">B.P (mm hg)</label>
                        <input
                            type="text"
                            value={data.vitals?.bp || ''}
                            onChange={(e) => setData({ ...data, vitals: { ...data.vitals, bp: e.target.value } })}
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-primary-500 outline-none text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-medium text-slate-500 uppercase">Pulse (bpm)</label>
                        <input
                            type="text"
                            value={data.vitals?.pulse || ''}
                            onChange={(e) => setData({ ...data, vitals: { ...data.vitals, pulse: e.target.value } })}
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-primary-500 outline-none text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-medium text-slate-500 uppercase">Weight (Kg)</label>
                        <input
                            type="text"
                            value={data.vitals?.weight || ''}
                            onChange={(e) => setData({ ...data, vitals: { ...data.vitals, weight: e.target.value } })}
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-primary-500 outline-none text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-medium text-slate-500 uppercase">Height (ft/in)</label>
                        <input
                            type="text"
                            value={data.vitals?.height || ''}
                            onChange={(e) => setData({ ...data, vitals: { ...data.vitals, height: e.target.value } })}
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 focus:border-primary-500 outline-none text-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">{t('form.diagnosis')}</label>
                <textarea
                    value={data.diagnosis}
                    onChange={(e) => setData({ ...data, diagnosis: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all resize-none text-slate-900 placeholder:text-slate-400"
                />
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Medication-OPD Pharmacy</label>
                    <button
                        onClick={addMedicine}
                        className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                        <PlusCircle className="w-4 h-4" />
                        {t('form.add_medicine')}
                    </button>
                </div>

                <div className="space-y-2">
                    <AnimatePresence>
                        {(data.medicationsOPD || []).map((medicine) => (
                            <motion.div
                                key={medicine.id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden"
                            >
                                <div className="md:col-span-4">
                                    <input
                                        type="text"
                                        placeholder={t('form.medicine_name')}
                                        value={medicine.name}
                                        onChange={(e) => updateMedicine(medicine.id, 'name', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <input
                                        type="text"
                                        placeholder={t('form.dosage')}
                                        value={medicine.dosage}
                                        onChange={(e) => updateMedicine(medicine.id, 'dosage', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <input
                                        type="text"
                                        placeholder={t('form.duration')}
                                        value={medicine.duration}
                                        onChange={(e) => updateMedicine(medicine.id, 'duration', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <input
                                        type="text"
                                        placeholder="Instructions (Urdu/English)"
                                        value={medicine.instructions}
                                        dir="auto"
                                        onChange={(e) => updateMedicine(medicine.id, 'instructions', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400 font-urdu"
                                    />
                                </div>
                                <div className="md:col-span-1 flex items-center justify-center">
                                    <button
                                        onClick={() => removeMedicine(medicine.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Medication-GEF Pharmacy</label>
                    <button
                        onClick={addMedGEF}
                        className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                        <PlusCircle className="w-4 h-4" />
                        {t('form.add_medicine')}
                    </button>
                </div>

                <div className="space-y-2">
                    <AnimatePresence>
                        {(data.medicationsGEF || []).map((medicine) => (
                            <motion.div
                                key={medicine.id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden"
                            >
                                <div className="md:col-span-4">
                                    <input
                                        type="text"
                                        placeholder={t('form.medicine_name')}
                                        value={medicine.name}
                                        onChange={(e) => updateMedGEF(medicine.id, 'name', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="md:col-span-7">
                                    <input
                                        type="text"
                                        placeholder="Instructions (Urdu/English)"
                                        value={medicine.instructions}
                                        dir="auto"
                                        onChange={(e) => updateMedGEF(medicine.id, 'instructions', e.target.value)}
                                        className="w-full bg-white px-3 py-1.5 rounded-md border border-slate-300 focus:border-primary-500 outline-none text-sm text-slate-900 placeholder:text-slate-400 font-urdu"
                                    />
                                </div>
                                <div className="md:col-span-1 flex items-center justify-center">
                                    <button
                                        onClick={() => removeMedGEF(medicine.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Instructions/Notes</label>
                <textarea
                    value={data.notes}
                    onChange={(e) => setData({ ...data, notes: e.target.value })}
                    rows={3}
                    dir="auto"
                    className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all resize-none text-slate-900 placeholder:text-slate-400 font-urdu"
                />
            </div>
        </motion.section>
    );
};

export default ReceiptForm;
