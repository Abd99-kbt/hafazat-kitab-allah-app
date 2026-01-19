import React, { useState, useRef } from 'react';
import { Upload, Wand2, Loader2, Image as ImageIcon, Download, AlertCircle } from 'lucide-react';

export const SmartEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null); // Reset generated image when new one selected
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;

    setIsLoading(true);
    setError(null);
    try {
      // Since we removed Gemini service, just return the original image
      setGeneratedImage(selectedImage);
    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء معالجة الصورة");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3 font-arabic">
            <Wand2 className="text-purple-600" size={32} />
            المحرر الذكي
          </h1>
          <p className="text-slate-500 mt-2 font-arabic">
            استخدم المحرر لعرض صور الطلاب، أو إعلانات الحلقات.
          </p>
      </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4 font-arabic">1. رفع الصورة</h3>
              <div 
                className="border-2 border-dashed border-slate-200 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors relative overflow-hidden"
                onClick={() => fileInputRef.current?.click()}
              >
                {selectedImage ? (
                  <img 
                    src={selectedImage} 
                    alt="Preview" 
                    className="w-full h-full object-contain" 
                  />
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                      <Upload className="text-slate-400" size={24} />
                    </div>
                    <p className="text-slate-500 font-medium font-arabic">اضغط هنا لرفع الصورة</p>
                    <p className="text-xs text-slate-400 mt-1">PNG, JPG بحد أقصى 5MB</p>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4 font-arabic">2. وصف التعديلات</h3>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: 'اجعل الخلفية بيضاء'، 'حسن الإضاءة'، 'أضف إطاراً ذهبياً'"
                className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none font-arabic text-right"
                dir="rtl"
              />
              <button
                onClick={handleGenerate}
                disabled={!selectedImage || !prompt || isLoading}
                className={`w-full mt-4 py-3 px-6 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all font-arabic ${
                  !selectedImage || !prompt || isLoading
                    ? 'bg-slate-300 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-900/20'
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    جاري المعالجة...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    توليد التعديلات
                  </>
                )}
              </button>
              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-start gap-2 text-sm font-arabic">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Result Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
             <h3 className="font-bold text-slate-800 mb-4 font-arabic">النتيجة</h3>
             <div className="flex-1 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-200 overflow-hidden relative min-h-[400px]">
               {generatedImage ? (
                 <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
               ) : (
                 <div className="text-center p-6">
                   <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
                     <ImageIcon className="text-slate-300" size={24} />
                   </div>
                   <p className="text-slate-400 font-arabic">ستظهر الصورة المعدلة هنا</p>
                 </div>
               )}
             </div>
             {generatedImage && (
               <div className="mt-4 flex gap-3">
                 <a
                   href={generatedImage}
                   download="edited-image.png"
                   className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-slate-800 transition font-arabic"
                 >
                   <Download size={18} />
                   تحميل الصورة
                 </a>
               </div>
             )}
          </div>
        </div>
    </div>
  );
};
