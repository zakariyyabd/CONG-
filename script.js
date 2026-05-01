
const { workers, holidays, leaves, settings } = window.APP_DATA;

function App() {
    return (
        <div className="max-w-4xl mx-auto p-5 py-10 border-t-4 border-blue-600 bg-white mt-10 rounded-2xl shadow-xl">
            <h1 className="text-3xl font-black text-[#1E3A8A] mb-8 text-center uppercase" dir="ltr">
                CONGÉ DEPOT SME AGADIR
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl text-center shadow-inner">
                    <div className="text-4xl font-black text-blue-700">{workers.length}</div>
                    <div className="text-sm font-bold text-blue-500 mt-2">عامل مسجل</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center shadow-inner">
                    <div className="text-4xl font-black text-emerald-700">{leaves.length}</div>
                    <div className="text-sm font-bold text-emerald-500 mt-2">ترخيص مسجل</div>
                </div>
                <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl text-center shadow-inner">
                    <div className="text-4xl font-black text-amber-600">{holidays.length}</div>
                    <div className="text-sm font-bold text-amber-500 mt-2">مناسبة مضافة</div>
                </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
                <div className="text-xl font-black text-slate-700 mb-2">نسخة عرض مستقلة</div>
                <div className="text-slate-500 font-bold mb-4">
                    هذه النسخة جاهزة للعمل بشكل مباشر والاستضافة على GitHub Pages.
                </div>
            </div>
            
            <footer className="text-center py-8 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-8">
                Tous droits réservés à SME AGADIR 2026
            </footer>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
