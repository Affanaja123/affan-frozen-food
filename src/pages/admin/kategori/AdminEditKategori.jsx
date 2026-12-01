import { useState, useEffect, useRef } from 'react';
import { Save, ImagePlus } from 'lucide-react';
import AdminSidebar from "../../../components/AdminSidebar";

export default function AdminEditKategori({ category, onNavigate, onLogout, onBack, onSave }) {
    const [namaKategori, setNamaKategori] = useState('');
    const [stokSaatIni, setStokSaatIni] = useState(0);
    const [fotoPreview, setFotoPreview] = useState(
        'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop&q=80'
    );
    const [fotoFile, setFotoFile] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const fileInputRef = useRef(null);

    // Isi otomatis form saat data kategori yang dipilih masuk lewat props `category`
    useEffect(() => {
        if (category) {
            setNamaKategori(category.name || '');

            if (typeof category.stock === 'number') {
                setStokSaatIni(category.stock);
            } else if (typeof category.totalProduct === 'string') {
                const parsedNum = parseInt(category.totalProduct.replace(/\D/g, ''), 10);
                setStokSaatIni(Number.isNaN(parsedNum) ? 0 : parsedNum);
            } else {
                setStokSaatIni(0);
            }

            if (category.image) {
                setFotoPreview(category.image);
            }
            setFotoFile(null);
            setErrorMsg('');
        }
    }, [category]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
            setErrorMsg('Format foto harus JPG atau PNG.');
            return;
        }

        const maxSizeBytes = 2 * 1024 * 1024; // 2MB
        if (file.size > maxSizeBytes) {
            setErrorMsg('Ukuran foto maksimal 2MB.');
            return;
        }

        setErrorMsg('');
        setFotoFile(file);

        const reader = new FileReader();
        reader.onloadend = () => {
            setFotoPreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleKembali = () => {
        if (onBack) {
            onBack();
        } else if (onNavigate) {
            onNavigate('kategori');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!namaKategori.trim()) {
            setErrorMsg('Nama kategori wajib diisi.');
            return;
        }

        const numericStock = Number(stokSaatIni) || 0;
        const updatedPayload = {
            ...category,
            name: namaKategori.trim(),
            stock: numericStock,
            totalProduct: `${numericStock} Item`,
            image: fotoPreview,
            file: fotoFile,
        };

        if (onSave) {
            onSave(updatedPayload);
        } else {
            alert(`Perubahan kategori "${updatedPayload.name}" berhasil disimpan!`);
            handleKembali();
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f8f9fa] text-gray-800 font-sans">
            <AdminSidebar activeMenu="kategori" onNavigate={onNavigate} onLogout={onLogout} />

            <main className="flex-1 flex flex-col min-w-0 lg:pl-64 pt-16 lg:pt-0">
                <form onSubmit={handleSubmit} className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
                    {/* Header Judul & Tombol Kembali */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                                Edit Kategori
                            </h1>
                            <p className="text-sm text-gray-500 mt-1">
                                Perbarui informasi produk dan inventaris gudang.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleKembali}
                            className="self-start sm:self-auto bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg shadow-xs transition cursor-pointer"
                        >
                            KEMBALI
                        </button>
                    </div>

                    {errorMsg && (
                        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                            {errorMsg}
                        </div>
                    )}

                    {/* Grid 2 Kolom: Kiri (Form Input & Tombol Simpan), Kanan (Foto Kategori) */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {/* Kolom Kiri (2/3 lebar) */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Card Informasi Umum */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs p-6 sm:p-7">
                                <h2 className="text-base font-bold text-gray-900 pb-4 mb-5 border-b border-gray-100">
                                    Informasi Umum
                                </h2>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="nama-kategori-edit"
                                        className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider"
                                    >
                                        NAMA KATEGORI
                                    </label>
                                    <input
                                        id="nama-kategori-edit"
                                        type="text"
                                        value={namaKategori}
                                        onChange={(e) => setNamaKategori(e.target.value)}
                                        placeholder="Nugget Ayam Premium"
                                        className="w-full px-4 py-3.5 bg-[#f8f9fb] border border-gray-200/80 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-red-700 transition"
                                    />
                                </div>
                            </div>

                            {/* Card Total Produk */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs p-6 sm:p-7">
                                <h2 className="text-base font-bold text-gray-900 pb-4 mb-5 border-b border-gray-100">
                                    Total Produk
                                </h2>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="stok-saat-ini-edit"
                                        className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider"
                                    >
                                        STOK SAAT INI
                                    </label>
                                    <input
                                        id="stok-saat-ini-edit"
                                        type="number"
                                        min="0"
                                        value={stokSaatIni}
                                        onChange={(e) => setStokSaatIni(e.target.value)}
                                        className="w-full sm:w-44 px-4 py-3 bg-[#f8f9fb] border border-gray-200/80 rounded-xl text-sm font-bold text-gray-900 focus:outline-none focus:bg-white focus:border-red-700 transition"
                                    />
                                </div>
                            </div>

                            {/* Tombol Simpan Kategori */}
                            <div className="pt-1">
                                <button
                                    type="submit"
                                    className="inline-flex items-center space-x-2.5 bg-red-800 hover:bg-red-900 active:scale-98 text-white font-semibold text-sm px-6 py-3.5 rounded-xl shadow-sm transition cursor-pointer"
                                >
                                    <Save size={16} />
                                    <span>Simpan Kategori</span>
                                </button>
                            </div>
                        </div>

                        {/* Kolom Kanan (1/3 lebar): Foto Kategori */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs p-6 sm:p-7">
                            <h2 className="text-base font-bold text-gray-900 pb-4 mb-5 border-b border-gray-100">
                                Foto Kategori
                            </h2>

                            <div className="space-y-4">
                                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-gray-100 shadow-2xs">
                                    <img
                                        src={fotoPreview}
                                        alt={namaKategori || 'Preview Foto Kategori'}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />

                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full py-3 px-4 rounded-xl border border-dashed border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-gray-600 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition cursor-pointer"
                                >
                                    <ImagePlus size={15} className="text-gray-500" />
                                    <span>GANTI FOTO</span>
                                </button>

                                <p className="text-[11px] text-center text-gray-400">
                                    Format: JPG, PNG. Maksimal 2MB.
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
}