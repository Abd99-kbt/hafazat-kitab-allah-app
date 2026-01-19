import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, Save, X, Image as ImageIcon } from 'lucide-react';

export const Settings: React.FC = () => {
  const { appLogo, updateAppLogo } = useApp();
  const [preview, setPreview] = useState<string | null>(appLogo || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('حجم الملف كبير جداً، يرجى اختيار صورة أصغر من 2 ميجابايت');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateAppLogo(preview);
    alert('تم حفظ الإعدادات بنجاح');
  };

  const handleRemove = () => {
      setPreview(null);
      updateAppLogo(null);
  };

  return (
    <div className="space-y-6">
       <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">إعدادات النظام</h1>
          <p className="text-slate-500 mt-1 font-arabic">تخصيص المظهر والإعدادات العامة للتطبيق.</p>
       </div>

       <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 max-w-2xl">
          <h3 className="font-bold text-slate-800 mb-4 font-arabic">شعار التطبيق</h3>
          <div className="flex flex-col sm:flex-row items-start gap-6">
             <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center overflow-hidden relative shrink-0">
                {preview ? (
                   <img src={preview} alt="Logo Preview" className="w-full h-full object-cover" />
                ) : (
                   <ImageIcon className="text-slate-300" size={32} />
                )}
             </div>
             <div className="space-y-3 flex-1">
                <p className="text-sm text-slate-500 font-arabic">
                   قم برفع شعار الجمعية أو المسجد ليظهر في القائمة الجانبية ورأس الصفحة.
                   <br/>
                   يفضل استخدام صور مربعة (PNG, JPG).
                </p>
                <div className="flex gap-2">
                   <button 
                     onClick={() => fileInputRef.current?.click()}
                     className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold font-arabic hover:bg-slate-800 flex items-center gap-2"
                   >
                     <Upload size={16} />
                     رفع صورة
                   </button>
                   {preview && (
                     <button 
                       onClick={handleRemove}
                       className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-bold font-arabic hover:bg-red-100"
                     >
                       حذف
                     </button>
                   )}
                </div>
                <input 
                   type="file" 
                   ref={fileInputRef} 
                   className="hidden" 
                   accept="image/*" 
                   onChange={handleFileChange}
                />
             </div>
          </div>
          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
             <button 
               onClick={handleSave}
               className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-bold font-arabic hover:bg-emerald-700 flex items-center gap-2"
             >
                <Save size={18} />
                حفظ التغييرات
             </button>
          </div>
       </div>
    </div>
  );
};