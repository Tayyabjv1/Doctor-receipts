import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            "app.title": "Doctor Receipt Generator",
            "app.subtitle": "Create professional medical receipts in seconds",
            "form.hospital_name": "Hospital Name",
            "form.doctor_name": "Doctor Name",
            "form.patient_name": "Patient Name",
            "form.patient_age": "Age",
            "form.patient_gender": "Gender",
            "form.date": "Date",
            "form.diagnosis": "Diagnosis",
            "form.medicines": "Medicines",
            "form.add_medicine": "Add Medicine",
            "form.medicine_name": "Medicine Name",
            "form.dosage": "Dosage",
            "form.duration": "Duration",
            "form.notes": "Instructions/Notes",
            "form.generate": "Generate Receipt",
            "customizer.title": "Customize Template",
            "customizer.theme_color": "Theme Color",
            "customizer.font": "Font Style",
            "customizer.logo": "Upload Logo",
            "template.modern": "Modern",
            "template.classic": "Classic",
            "template.minimal": "Minimal"
        }
    },
    ar: {
        translation: {
            "app.title": "مولد إيصالات الطبيب",
            "app.subtitle": "قم بإنشاء إيصالات طبية احترافية في ثوانٍ",
            "form.hospital_name": "اسم المستشفى",
            "form.doctor_name": "اسم الطبيب",
            "form.patient_name": "اسم المريض",
            "form.patient_age": "العمر",
            "form.patient_gender": "الجنس",
            "form.date": "التاريخ",
            "form.diagnosis": "التشخيص",
            "form.medicines": "الأدوية",
            "form.add_medicine": "إضافة دواء",
            "form.medicine_name": "اسم الدواء",
            "form.dosage": "الجرعة",
            "form.duration": "المدة",
            "form.notes": "تعليمات/ملاحظات",
            "form.generate": "إنشاء إيصال",
            "customizer.title": "تخصيص القالب",
            "customizer.theme_color": "لون السمة",
            "customizer.font": "نمط الخط",
            "customizer.logo": "رفع الشعار",
            "template.modern": "حديث",
            "template.classic": "كلاسيكي",
            "template.minimal": "بسيط"
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
