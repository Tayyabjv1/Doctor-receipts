import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Stethoscope,
    Globe,
    Printer,
    Loader2,
    Check,
    Cloud,
    Eye,
    X
} from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import { cn } from './lib/utils';
import { supabase } from './lib/supabase';
import type { ReceiptData } from './types';
import ReceiptForm from './components/ReceiptForm';
import ReceiptPreview from './components/ReceiptPreview';
import ThemeCustomizer from './components/ThemeCustomizer';

function App() {
    const { t, i18n } = useTranslation();
    const [data, setData] = useState<ReceiptData>(() => {
        const saved = localStorage.getItem('receipt-data');
        if (saved) return JSON.parse(saved);
        return {
            hospitalName: '',
            doctorName: '',
            patientName: '',
            patientAge: '',
            patientGender: '',
            diagnosis: '',
            medicines: [],
            medicationsOPD: [],
            medicationsGEF: [],
            notes: '',
            date: new Date().toISOString().split('T')[0],
            patientDetails: {
                cnic: '',
                contact: '',
                clinic: '',
                mrn: '',
                token: '',
                visit: ''
            },
            vitals: {
                temp: '',
                bp: '',
                pulse: '',
                weight: '',
                height: ''
            },
            clinicalInfo: {
                presentingComplaint: '',
                investigations: '',
                examination: '',
                notesAndObservation: '',
                medicalAdvice: '',
                immunization: '',
                illnessHistory: '',
                surgicalHistory: '',
                familyMedicalHistory: ''
            }
        };
    });

    const [logo, setLogo] = useState<string | null>(() => {
        return localStorage.getItem('hospital-logo') || null;
    });

    const [systemName, setSystemName] = useState(() => {
        return localStorage.getItem('system-name') || '';
    });

    const [language, setLanguage] = useState(i18n.language);

    useEffect(() => {
        try {
            localStorage.setItem('receipt-data', JSON.stringify(data));
        } catch (e) {
            console.error('Failed to save receipt data to localStorage:', e);
        }
    }, [data]);

    useEffect(() => {
        try {
            if (logo) localStorage.setItem('hospital-logo', logo);
            else localStorage.removeItem('hospital-logo');
        } catch (e) {
            console.error('Failed to save logo to localStorage:', e);
            // If quota exceeded, we might want to alert the user or just log it
            if (e instanceof Error && e.name === 'QuotaExceededError') {
                alert('Logo file is too large to save in the browser. Please use a smaller image.');
            }
        }
    }, [logo]);

    useEffect(() => {
        try {
            localStorage.setItem('system-name', systemName);
        } catch (e) {
            console.error('Failed to save system name to localStorage:', e);
        }
    }, [systemName]);

    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    const componentRef = useRef<HTMLDivElement>(null);
    const previewPrintRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
    });

    const handlePreviewPrint = useReactToPrint({
        contentRef: previewPrintRef,
    });

    const toggleLanguage = () => {
        const nextLang = language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(nextLang);
        setLanguage(nextLang);
    };

    const saveToCloud = async () => {
        setIsSaving(true);
        try {
            const { error } = await supabase.from('receipts').insert([
                {
                    hospital_name: data.hospitalName,
                    doctor_name: data.doctorName,
                    patient_name: data.patientName,
                    patient_age: data.patientAge,
                    patient_gender: data.patientGender,
                    diagnosis: data.diagnosis,
                    medicines: data.medicines,
                    notes: data.notes,
                    date: data.date,
                    template_style: 'jinnah',
                },
            ]);

            if (error) throw error;

            setIsSaved(true);
            setTimeout(() => setIsSaved(false), 3000);
        } catch (err) {
            console.error('Save failed:', err);
            alert('Could not save to cloud. Ensure Supabase URL and Key are configured in .env');
        } finally {
            setIsSaving(false);
        }
    };

    const isRTL = language === 'ar';

    return (
        <div className={cn(
            "min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-500/30 pb-12",
            isRTL ? "rtl" : "ltr"
        )}>
            {/* Header */}
            <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary-500 rounded-lg">
                            <Stethoscope className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                            {t('app.title')}
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors text-xs font-semibold text-slate-600"
                        >
                            <Globe className="w-4 h-4" />
                            {language === 'en' ? 'العربية' : 'English'}
                        </button>

                        <button
                            onClick={saveToCloud}
                            disabled={isSaving}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-semibold text-sm outline-none",
                                isSaved
                                    ? "bg-green-500 text-white"
                                    : "bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200"
                            )}
                        >
                            {isSaving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : isSaved ? (
                                <Check className="w-4 h-4" />
                            ) : (
                                <Cloud className="w-4 h-4" />
                            )}
                            {isSaved ? 'Saved' : 'Save'}
                        </button>

                        <button
                            onClick={() => handlePrint()}
                            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 transition-all font-semibold shadow-lg shadow-primary-500/20 active:scale-95 text-sm"
                        >
                            <Printer className="w-4 h-4" />
                            {t('form.generate')}
                        </button>

                        <button
                            onClick={() => setIsPreviewOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-all font-semibold shadow-lg shadow-slate-900/20 active:scale-95 text-sm"
                        >
                            <Eye className="w-4 h-4" />
                            A4 Print Preview
                        </button>
                    </div>
                </div>
            </header>

            <main className="pt-24 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Input Form */}
                <div className="lg:col-span-7 space-y-6">
                    <ReceiptForm data={data} setData={setData} t={t} />
                </div>

                {/* Right: Customization & Preview */}
                <div className="lg:col-span-5 space-y-8">
                    {/* Customization Panel */}
                    <ThemeCustomizer
                        logo={logo}
                        setLogo={setLogo}
                        systemName={systemName}
                        setSystemName={setSystemName}
                        t={t}
                    />

                    {/* Live Preview Card */}
                    <div className="sticky top-24 pb-8">
                        <div className="mb-2 flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest font-black">
                            <span>A4 Print Preview</span>
                            <span>72 DPI Simulation</span>
                        </div>

                        <ReceiptPreview
                            ref={componentRef}
                            data={data}
                            logo={logo}
                            systemName={systemName}
                            isRTL={isRTL}
                        />

                        <p className="mt-4 text-[10px] text-center text-slate-600">
                            Interactive Preview. Click '{t('form.generate')}' to download or 'Save' to cloud.
                        </p>
                    </div>
                </div>
            </main>

            {/* A4 Preview Modal */}
            {isPreviewOpen && (
                <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
                    <div className="bg-slate-100 rounded-xl shadow-2xl w-full max-w-5xl h-full flex flex-col overflow-hidden">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-lg">
                                    <Eye className="w-5 h-5 text-slate-700" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">Print Preview</h2>
                                    <p className="text-xs text-slate-500 font-medium">Standard A4 Layout • Ready to Print</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => handlePreviewPrint()}
                                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold text-sm transition-colors shadow-sm"
                                >
                                    <Printer className="w-4 h-4" />
                                    Print / Download PDF
                                </button>
                                <button
                                    onClick={() => setIsPreviewOpen(false)}
                                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-700 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Modal Content - Scrollable */}
                        <div className="flex-1 overflow-auto bg-slate-200/50 p-8 flex justify-center">
                            <div className="scale-90 origin-top">
                                <ReceiptPreview
                                    ref={previewPrintRef}
                                    data={data}
                                    logo={logo}
                                    systemName={systemName}
                                    isRTL={isRTL}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
