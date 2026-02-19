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
