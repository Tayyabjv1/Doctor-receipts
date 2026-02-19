import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Palette, Trash2, PlusCircle, Type } from 'lucide-react';


interface ThemeCustomizerProps {
    logo: string | null;
    setLogo: (logo: string | null) => void;
    systemName: string;
    setSystemName: (name: string) => void;
    t: (key: string) => string;
}

const ThemeCustomizer: FC<ThemeCustomizerProps> = ({
    logo,
    setLogo,
    systemName,
    setSystemName,
    t,
}) => {
    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogo(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 shadow-sm"
        >
            <div className="flex items-center gap-2 text-primary-600 border-b border-slate-100 pb-4">
                <Palette className="w-5 h-5" />
                <h2 className="text-lg font-semibold">{t('customizer.title')}</h2>
            </div>

            <div className="space-y-6">


                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <Type className="w-4 h-4" />
                        Hospital System Name
                    </div>
                    <input
                        type="text"
                        value={systemName}
                        onChange={(e) => setSystemName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-sm"
                        placeholder="Enter system name..."
                    />
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <PlusCircle className="w-4 h-4" />
                        Hospital Logo
                    </div>
                    <div className="flex items-center gap-4">
                        {logo ? (
                            <div className="relative group">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="w-16 h-16 object-contain rounded-lg bg-slate-50 border border-slate-200 p-2"
                                />
                                <button
                                    onClick={() => setLogo(null)}
                                    className="absolute -top-1 -right-1 p-1 bg-red-500 rounded-full text-white shadow-lg"
                                >
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        ) : (
                            <label className="w-16 h-16 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 hover:border-primary-500 transition-colors cursor-pointer group hover:bg-slate-50">
                                <PlusCircle className="w-5 h-5 text-slate-400 group-hover:text-primary-500" />
                                <input
                                    type="file"
                                    onChange={handleLogoUpload}
                                    className="hidden"
                                    accept="image/*"
                                />
                            </label>
                        )}
                        <p className="text-xs text-slate-500">Professional branding for your hospital.</p>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default ThemeCustomizer;
