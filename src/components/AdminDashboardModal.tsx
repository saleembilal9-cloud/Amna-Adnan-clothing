import React, { useState } from 'react';
import { Product, Category } from '../types';
import {
  Plus,
  Edit,
  Trash2,
  X,
  Search,
  Upload,
  Image as ImageIcon,
  CheckCircle,
  Tag,
  Package,
  Layers,
  Sparkles,
  RefreshCw,
  LogOut,
  Eye,
  DollarSign,
  BarChart3,
  Check,
  AlertCircle,
} from 'lucide-react';

// Preset sample images for quick selection in admin form
import heroBannerImg from '../assets/images/hero_lawn_banner_1784765810282.jpg';
import lookbookImg1 from '../assets/images/lawn_lookbook_1_1784765827152.jpg';
import lookbookImg2 from '../assets/images/lawn_lookbook_2_1784765840352.jpg';
import saffronLawnImg from '../assets/images/saffron_lawn_model_1784807393776.jpg';
import luxuryChiffonImg from '../assets/images/luxury_chiffon_model_1784807410891.jpg';
import zahraChikankariImg from '../assets/images/zahra_chikankari_model_1784818258775.jpg';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetCatalog: () => void;
}

const PRESET_IMAGES = [
  { label: 'Blush Pink Embroidered Lawn', url: heroBannerImg },
  { label: 'Mehendi Green Stitched Set', url: lookbookImg1 },
  { label: 'Luxury Organza & Tilla Lawn', url: lookbookImg2 },
  { label: 'Saffron Floral Printed Set', url: saffronLawnImg },
  { label: 'Maroon Festive Chiffon Edit', url: luxuryChiffonImg },
  { label: 'White Lucknowi Chikankari', url: zahraChikankariImg },
];

const CATEGORY_OPTIONS: Category[] = [
  'Lawn 3 Piece',
  'Lawn 2 Piece',
  'Festive Edit',
  'Luxury Chiffon',
  'Embroidered Kurta',
  'Printed Trouser Sets',
];

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  onLogout,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<'articles' | 'add' | 'analytics'>('articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Form State for Adding/Editing Article
  const [formData, setFormData] = useState<{
    name: string;
    code: string;
    category: Category;
    collection: string;
    pricePKR: number;
    originalPricePKR: string;
    isNew: boolean;
    isBestseller: boolean;
    inStock: boolean;
    isPreOrder: boolean;
    primaryImage: string;
    secondaryImage: string;
    description: string;
    shirtFabric: string;
    trouserFabric: string;
    dupattaFabric: string;
    embroideryDetails: string;
    color: string;
    colorHex: string;
    unstitchedAvailable: boolean;
    stitchedAvailable: boolean;
    stitchingPricePKR: number;
  }>({
    name: '',
    code: '',
    category: 'Lawn 3 Piece',
    collection: "Summer Lawn Collection '26",
    pricePKR: 12500,
    originalPricePKR: '',
    isNew: true,
    isBestseller: false,
    inStock: true,
    isPreOrder: false,
    primaryImage: heroBannerImg,
    secondaryImage: lookbookImg1,
    description: '',
    shirtFabric: '3.0M Premium Fine Swiss Lawn (Embroidered)',
    trouserFabric: '2.5M Cambric Cotton',
    dupattaFabric: '2.5M Printed Silk Dupatta',
    embroideryDetails: 'Resham Silk & Metallic Tilla Thread Work',
    color: 'Blush Pink',
    colorHex: '#E8C5C8',
    unstitchedAvailable: true,
    stitchedAvailable: true,
    stitchingPricePKR: 3500,
  });

  if (!isOpen) return null;

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      code: `AA-LW26-${Math.floor(10 + Math.random() * 90)}`,
      category: 'Lawn 3 Piece',
      collection: "Summer Lawn Collection '26",
      pricePKR: 11950,
      originalPricePKR: '13500',
      isNew: true,
      isBestseller: false,
      inStock: true,
      isPreOrder: false,
      primaryImage: heroBannerImg,
      secondaryImage: lookbookImg1,
      description: 'An exquisite hand-embroidered luxury lawn suit crafted from high-count Pakistani cotton.',
      shirtFabric: '3.0M Premium Swiss Cotton Lawn (Embroidered)',
      trouserFabric: '2.5M Cambric Cotton Trouser',
      dupattaFabric: '2.5M Digital Silk Organza Dupatta',
      embroideryDetails: 'Resham Silk & Metallic Tilla Thread Work',
      color: 'Blush Pink',
      colorHex: '#E8C5C8',
      unstitchedAvailable: true,
      stitchedAvailable: true,
      stitchingPricePKR: 3500,
    });
    setActiveTab('add');
  };

  const handleEditInit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      code: product.code,
      category: product.category,
      collection: product.collection,
      pricePKR: product.pricePKR,
      originalPricePKR: product.originalPricePKR ? String(product.originalPricePKR) : '',
      isNew: product.isNew || false,
      isBestseller: product.isBestseller || false,
      inStock: product.inStock,
      isPreOrder: product.isPreOrder || false,
      primaryImage: product.primaryImage,
      secondaryImage: product.secondaryImage || product.primaryImage,
      description: product.description,
      shirtFabric: product.fabricDetails?.shirt || '',
      trouserFabric: product.fabricDetails?.trouser || '',
      dupattaFabric: product.fabricDetails?.dupatta || '',
      embroideryDetails: product.fabricDetails?.embroidery || '',
      color: product.color || 'Custom',
      colorHex: product.colorHex || '#C5A059',
      unstitchedAvailable: product.stitchingOptions?.unstitchedAvailable ?? true,
      stitchedAvailable: product.stitchingOptions?.stitchedAvailable ?? true,
      stitchingPricePKR: product.stitchingOptions?.stitchingPricePKR || 3000,
    });
    setActiveTab('add');
  };

  // Image Upload handler (converts file to base64 URL)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'primaryImage' | 'secondaryImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          [field]: reader.result as string,
        }));
        showNotice('Picture uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter an article name.');
      return;
    }

    const newProduct: Product = {
      id: editingProduct ? editingProduct.id : `aa-art-${Date.now()}`,
      name: formData.name.trim(),
      code: formData.code.trim() || `AA-${Date.now().toString().slice(-4)}`,
      category: formData.category,
      collection: formData.collection.trim() || 'Amna Adnan Lawn 2026',
      pricePKR: Number(formData.pricePKR) || 9990,
      originalPricePKR: formData.originalPricePKR ? Number(formData.originalPricePKR) : undefined,
      isNew: formData.isNew,
      isBestseller: formData.isBestseller,
      inStock: formData.inStock,
      isPreOrder: formData.isPreOrder,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewCount: editingProduct ? editingProduct.reviewCount : 1,
      primaryImage: formData.primaryImage || heroBannerImg,
      secondaryImage: formData.secondaryImage || formData.primaryImage || lookbookImg1,
      description: formData.description,
      fabricDetails: {
        shirt: formData.shirtFabric,
        trouser: formData.trouserFabric,
        dupatta: formData.dupattaFabric,
        embroidery: formData.embroideryDetails,
      },
      color: formData.color,
      colorHex: formData.colorHex,
      availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Measurements'],
      stitchingOptions: {
        unstitchedAvailable: formData.unstitchedAvailable,
        stitchedAvailable: formData.stitchedAvailable,
        stitchingPricePKR: Number(formData.stitchingPricePKR) || 3000,
      },
      careInstructions: [
        'Dry clean recommended for embroidered organza & chiffon',
        'Wash light colors separately in cold water',
      ],
    };

    if (editingProduct) {
      onUpdateProduct(newProduct);
      showNotice(`Article "${newProduct.name}" updated successfully!`);
    } else {
      onAddProduct(newProduct);
      showNotice(`New article "${newProduct.name}" added to live catalog!`);
    }

    setActiveTab('articles');
  };

  // Filtered Products list
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-6xl h-[92vh] bg-[#FAF5EE] border-2 border-[#C89E3B] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#3A0C3E]">
        {/* Toast Notification Banner */}
        {notification && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#3A0C3E] text-[#E5C687] border border-[#C89E3B] px-6 py-2.5 rounded-full shadow-2xl text-xs font-serif font-bold uppercase tracking-wider flex items-center space-x-2 animate-bounce">
            <CheckCircle className="w-4 h-4 text-[#E5C687]" />
            <span>{notification}</span>
          </div>
        )}

        {/* Admin Header Bar */}
        <div className="bg-[#210626] text-[#FAF0FC] px-4 sm:px-8 py-4 border-b border-[#C89E3B]/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FAF0FC] to-[#E5C687] rounded-xl flex items-center justify-center shadow-md text-[#210626] font-bold font-serif">
              AA
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg sm:text-xl font-serif font-extrabold tracking-widest text-[#FAF0FC]">
                  AMNA ADNAN ATELIER
                </h1>
                <span className="bg-[#C89E3B] text-[#210626] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  ADMIN STUDIO
                </span>
              </div>
              <p className="text-[11px] text-[#E5C687]/80 font-sans">
                Catalog & Article Manager • Real-time Store Synchronizer
              </p>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2 bg-gradient-to-r from-[#C89E3B] to-[#E5C687] text-[#210626] hover:brightness-110 font-serif font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Article</span>
            </button>

            <button
              onClick={onLogout}
              className="px-3.5 py-2 bg-[#3A0C3E] hover:bg-[#521258] text-[#E5C687] border border-[#C89E3B]/40 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1"
              title="Log out of admin mode"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#E5C687] hover:text-white bg-[#3A0C3E] rounded-full transition-colors"
              aria-label="Close Admin Studio"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#2D0B31] border-b border-[#C89E3B]/20 px-4 sm:px-8 py-2.5 flex items-center justify-between text-xs font-serif font-bold uppercase tracking-widest">
          <div className="flex items-center space-x-1 sm:space-x-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('articles')}
              className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
                activeTab === 'articles'
                  ? 'bg-[#FAF0FC] text-[#3A0C3E] shadow-md font-extrabold'
                  : 'text-[#E5C687]/80 hover:text-[#FAF0FC] hover:bg-[#3A0C3E]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Live Articles ({products.length})</span>
            </button>

            <button
              onClick={handleOpenAdd}
              className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
                activeTab === 'add'
                  ? 'bg-[#FAF0FC] text-[#3A0C3E] shadow-md font-extrabold'
                  : 'text-[#E5C687]/80 hover:text-[#FAF0FC] hover:bg-[#3A0C3E]'
              }`}
            >
              {editingProduct ? <Edit className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingProduct ? 'Edit Article' : 'Upload New Article'}</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
                activeTab === 'analytics'
                  ? 'bg-[#FAF0FC] text-[#3A0C3E] shadow-md font-extrabold'
                  : 'text-[#E5C687]/80 hover:text-[#FAF0FC] hover:bg-[#3A0C3E]'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Catalog Analytics</span>
            </button>
          </div>

          <button
            onClick={() => {
              if (confirm('Reset catalog back to original demo articles?')) {
                onResetCatalog();
                showNotice('Catalog reset to default state');
              }
            }}
            className="hidden md:flex items-center space-x-1 text-[11px] text-[#C89E3B] hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
        </div>

        {/* TAB 1: ARTICLES MANAGEMENT TABLE */}
        {activeTab === 'articles' && (
          <div className="flex-1 flex flex-col overflow-hidden p-4 sm:p-6">
            {/* Search and Category Filter */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
              {/* Search Bar */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A641E]" />
                <input
                  type="text"
                  placeholder="Search by article name, SKU code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-medium text-[#210626] outline-none"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                {['All', ...CATEGORY_OPTIONS].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-serif font-bold uppercase whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#3A0C3E] text-[#E5C687] shadow-sm'
                        : 'bg-white border border-[#D8BF93] text-[#523A1E] hover:bg-[#EFE5D5]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Table */}
            <div className="flex-1 overflow-y-auto border border-[#D8BF93] rounded-2xl bg-white shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-[#3A0C3E] text-[#E5C687] font-serif text-[11px] uppercase tracking-wider z-10">
                  <tr>
                    <th className="py-3 px-4">Picture</th>
                    <th className="py-3 px-4">Article Name & SKU</th>
                    <th className="py-3 px-4">Catalog / Collection</th>
                    <th className="py-3 px-4">Price (PKR)</th>
                    <th className="py-3 px-4">Stock & Badges</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2D5C3] text-xs">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-[#8A641E] font-serif">
                        No articles match your search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF5EE] transition-colors">
                        {/* Picture Thumbnail */}
                        <td className="py-2.5 px-4">
                          <div className="w-12 h-14 rounded-lg overflow-hidden border border-[#D8BF93] bg-[#EFE5D5] flex-shrink-0">
                            <img
                              src={p.primaryImage}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </td>

                        {/* Article Name */}
                        <td className="py-2.5 px-4">
                          <span className="font-serif font-bold text-sm text-[#3A0C3E] block">
                            {p.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#C89E3B] font-semibold">
                            {p.code}
                          </span>
                        </td>

                        {/* Category & Collection */}
                        <td className="py-2.5 px-4">
                          <span className="inline-block bg-[#EFE5D5] border border-[#C89E3B]/40 text-[#3A0C3E] font-serif font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                            {p.category}
                          </span>
                          <span className="block text-[11px] text-[#6B526E] mt-0.5">
                            {p.collection}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="py-2.5 px-4 font-mono font-bold text-[#3A0C3E]">
                          Rs. {p.pricePKR.toLocaleString()}
                          {p.originalPricePKR && (
                            <span className="block text-[10px] line-through text-[#8A641E]">
                              Rs. {p.originalPricePKR.toLocaleString()}
                            </span>
                          )}
                        </td>

                        {/* Badges */}
                        <td className="py-2.5 px-4 space-y-1">
                          <div className="flex flex-wrap gap-1">
                            {p.inStock ? (
                              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                In Stock
                              </span>
                            ) : (
                              <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                Out of Stock
                              </span>
                            )}
                            {p.isNew && (
                              <span className="bg-[#3A0C3E] text-[#E5C687] text-[9px] font-bold px-1.5 py-0.5 rounded">
                                NEW
                              </span>
                            )}
                            {p.isBestseller && (
                              <span className="bg-[#C89E3B] text-[#210626] text-[9px] font-bold px-1.5 py-0.5 rounded">
                                BESTSELLER
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-2.5 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {/* Toggle Stock Status */}
                            <button
                              onClick={() => {
                                onUpdateProduct({ ...p, inStock: !p.inStock });
                                showNotice(`Stock updated for ${p.name}`);
                              }}
                              className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                                p.inStock
                                  ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                                  : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              }`}
                              title="Toggle Stock"
                            >
                              {p.inStock ? 'Mark Out' : 'In Stock'}
                            </button>

                            {/* Edit */}
                            <button
                              onClick={() => handleEditInit(p)}
                              className="p-1.5 bg-[#3A0C3E] text-[#E5C687] hover:bg-[#521258] rounded-lg transition-colors"
                              title="Edit Article"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${p.name}"?`)) {
                                  onDeleteProduct(p.id);
                                  showNotice(`Article deleted`);
                                }
                              }}
                              className="p-1.5 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded-lg transition-colors"
                              title="Delete Article"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: UPLOAD / EDIT ARTICLE FORM */}
        {activeTab === 'add' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            <div className="max-w-4xl mx-auto bg-white border border-[#D8BF93] rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#E2D5C3] pb-4 mb-6">
                <div>
                  <h2 className="text-xl font-serif font-extrabold text-[#3A0C3E]">
                    {editingProduct ? 'Edit Existing Article' : 'Upload New Catalog Article'}
                  </h2>
                  <p className="text-xs text-[#6B526E]">
                    Fill in the details below. Once saved, this item will immediately display on the website store.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('articles')}
                  className="text-xs font-serif font-bold text-[#8A641E] hover:text-[#3A0C3E] underline"
                >
                  Cancel & Return
                </button>
              </div>

              <form onSubmit={handleSubmitForm} className="space-y-6">
                {/* 1. Basic Article Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      Article Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mahnoor Velvet Embroidered 3-Piece"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-medium text-[#210626] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      SKU / Article Code
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. AA-LW26-19"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-mono font-bold text-[#3A0C3E] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      Catalog Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-medium text-[#210626] outline-none"
                    >
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      Collection Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Summer Lawn Collection '26"
                      value={formData.collection}
                      onChange={(e) => setFormData({ ...formData, collection: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-medium text-[#210626] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      Price in PKR *
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="12950"
                      value={formData.pricePKR}
                      onChange={(e) => setFormData({ ...formData, pricePKR: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-mono font-bold text-[#3A0C3E] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                      Original Price (For Discount)
                    </label>
                    <input
                      type="number"
                      placeholder="14500 (Optional)"
                      value={formData.originalPricePKR}
                      onChange={(e) => setFormData({ ...formData, originalPricePKR: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-mono text-[#6B526E] outline-none"
                    />
                  </div>
                </div>

                {/* 2. Pictures Upload & Selection */}
                <div className="border-t border-[#E2D5C3] pt-5">
                  <h3 className="text-sm font-serif font-extrabold text-[#3A0C3E] flex items-center space-x-2 mb-3">
                    <ImageIcon className="w-4 h-4 text-[#C89E3B]" />
                    <span>Article Pictures & Media</span>
                  </h3>

                  {/* Preset Selection or File Upload */}
                  <div className="mb-4">
                    <span className="block text-xs font-bold text-[#523A1E] mb-2">
                      Choose from High-Res Model Presets or Upload Your Own:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                      {PRESET_IMAGES.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, primaryImage: item.url })}
                          className={`relative rounded-xl overflow-hidden border-2 transition-all p-1 bg-[#FAF5EE] flex flex-col items-center ${
                            formData.primaryImage === item.url
                              ? 'border-[#3A0C3E] ring-2 ring-[#C89E3B] shadow-md'
                              : 'border-[#D8BF93] opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={item.label}
                            className="w-full h-16 object-cover rounded-lg"
                          />
                          <span className="text-[9px] font-sans font-bold text-[#3A0C3E] mt-1 line-clamp-1 text-center">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Primary Image */}
                    <div className="p-4 bg-[#FAF5EE] border border-[#D8BF93] rounded-2xl">
                      <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                        Main Front Picture
                      </label>
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-16 h-20 bg-white border border-[#C89E3B]/40 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={formData.primaryImage || heroBannerImg}
                            alt="Primary Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <label className="inline-flex items-center space-x-2 px-3 py-1.5 bg-[#3A0C3E] text-[#E5C687] rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#521258] transition-colors">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload File</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, 'primaryImage')}
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            placeholder="Or paste Image URL..."
                            value={formData.primaryImage}
                            onChange={(e) => setFormData({ ...formData, primaryImage: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white border border-[#D8BF93] rounded-lg text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Secondary Image */}
                    <div className="p-4 bg-[#FAF5EE] border border-[#D8BF93] rounded-2xl">
                      <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                        Secondary / Back Picture
                      </label>
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-16 h-20 bg-white border border-[#C89E3B]/40 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={formData.secondaryImage || lookbookImg1}
                            alt="Secondary Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <label className="inline-flex items-center space-x-2 px-3 py-1.5 bg-[#3A0C3E] text-[#E5C687] rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#521258] transition-colors">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload File</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, 'secondaryImage')}
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            placeholder="Or paste Image URL..."
                            value={formData.secondaryImage}
                            onChange={(e) => setFormData({ ...formData, secondaryImage: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white border border-[#D8BF93] rounded-lg text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Description & Fabric Specification */}
                <div className="border-t border-[#E2D5C3] pt-5">
                  <h3 className="text-sm font-serif font-extrabold text-[#3A0C3E] mb-3">
                    Description & Craft Details
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E] mb-1">
                        Article Description
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Detailed luxury craft description..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D8BF93] focus:border-[#3A0C3E] rounded-xl text-xs font-medium text-[#210626] outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-serif font-bold text-[#3A0C3E]">
                          Shirt Fabric Specs
                        </label>
                        <input
                          type="text"
                          placeholder="3.0M Premium Swiss Cotton Lawn (Embroidered)"
                          value={formData.shirtFabric}
                          onChange={(e) => setFormData({ ...formData, shirtFabric: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#D8BF93] rounded-lg text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-serif font-bold text-[#3A0C3E]">
                          Trouser Specs
                        </label>
                        <input
                          type="text"
                          placeholder="2.5M Dyed Cambric Cotton"
                          value={formData.trouserFabric}
                          onChange={(e) => setFormData({ ...formData, trouserFabric: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#D8BF93] rounded-lg text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-serif font-bold text-[#3A0C3E]">
                          Dupatta Specs
                        </label>
                        <input
                          type="text"
                          placeholder="2.5M Digital Silk Organza Dupatta"
                          value={formData.dupattaFabric}
                          onChange={(e) => setFormData({ ...formData, dupattaFabric: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#D8BF93] rounded-lg text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-serif font-bold text-[#3A0C3E]">
                          Embroidery / Finishes
                        </label>
                        <input
                          type="text"
                          placeholder="Resham Silk & Metallic Tilla Thread Work"
                          value={formData.embroideryDetails}
                          onChange={(e) => setFormData({ ...formData, embroideryDetails: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#D8BF93] rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Badges & Stitching Options */}
                <div className="border-t border-[#E2D5C3] pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Status Toggles */}
                  <div className="p-4 bg-[#FAF5EE] border border-[#D8BF93] rounded-2xl space-y-2">
                    <span className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E]">
                      Article Badges & Stock Status
                    </span>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <label className="flex items-center space-x-2 cursor-pointer font-medium text-[#3A0C3E]">
                        <input
                          type="checkbox"
                          checked={formData.inStock}
                          onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>In Stock</span>
                      </label>

                      <label className="flex items-center space-x-2 cursor-pointer font-medium text-[#3A0C3E]">
                        <input
                          type="checkbox"
                          checked={formData.isNew}
                          onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>NEW Arrival</span>
                      </label>

                      <label className="flex items-center space-x-2 cursor-pointer font-medium text-[#3A0C3E]">
                        <input
                          type="checkbox"
                          checked={formData.isBestseller}
                          onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>BESTSELLER</span>
                      </label>

                      <label className="flex items-center space-x-2 cursor-pointer font-medium text-[#3A0C3E]">
                        <input
                          type="checkbox"
                          checked={formData.isPreOrder}
                          onChange={(e) => setFormData({ ...formData, isPreOrder: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>PRE-ORDER</span>
                      </label>
                    </div>
                  </div>

                  {/* Stitching Cost */}
                  <div className="p-4 bg-[#FAF5EE] border border-[#D8BF93] rounded-2xl space-y-2">
                    <span className="block text-xs font-serif font-bold uppercase tracking-wider text-[#3A0C3E]">
                      Stitching Options
                    </span>
                    <div className="flex items-center space-x-4 text-xs font-medium text-[#3A0C3E] mb-2">
                      <label className="flex items-center space-x-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.unstitchedAvailable}
                          onChange={(e) => setFormData({ ...formData, unstitchedAvailable: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>Unstitched</span>
                      </label>

                      <label className="flex items-center space-x-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.stitchedAvailable}
                          onChange={(e) => setFormData({ ...formData, stitchedAvailable: e.target.checked })}
                          className="w-4 h-4 accent-[#3A0C3E]"
                        />
                        <span>Stitched</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#3A0C3E]">
                        Tailoring Add-On Fee (PKR)
                      </label>
                      <input
                        type="number"
                        value={formData.stitchingPricePKR}
                        onChange={(e) => setFormData({ ...formData, stitchingPricePKR: Number(e.target.value) })}
                        className="w-full px-3 py-1.5 bg-white border border-[#D8BF93] rounded-lg text-xs font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 flex items-center justify-end space-x-3 border-t border-[#E2D5C3]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('articles')}
                    className="px-5 py-3 bg-[#EFE5D5] hover:bg-[#E2D5C3] text-[#3A0C3E] font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-gradient-to-r from-[#3A0C3E] via-[#2A082E] to-[#3A0C3E] text-[#FAF0FC] hover:text-[#E5C687] font-serif font-bold text-xs uppercase tracking-[0.2em] rounded-xl border border-[#C89E3B] shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-2"
                  >
                    <Check className="w-4 h-4 text-[#E5C687]" />
                    <span>{editingProduct ? 'Save Article Updates' : 'Publish Article Live'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: ANALYTICS & CATALOG STATS */}
        {activeTab === 'analytics' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 bg-white border border-[#D8BF93] rounded-2xl shadow-sm">
                <span className="text-xs font-serif font-bold text-[#8A641E] uppercase tracking-wider block">
                  Total Catalog Articles
                </span>
                <span className="text-3xl font-serif font-extrabold text-[#3A0C3E] block mt-1">
                  {products.length}
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">
                  {products.filter((p) => p.inStock).length} Available In Stock
                </span>
              </div>

              <div className="p-5 bg-white border border-[#D8BF93] rounded-2xl shadow-sm">
                <span className="text-xs font-serif font-bold text-[#8A641E] uppercase tracking-wider block">
                  Average Price
                </span>
                <span className="text-3xl font-serif font-extrabold text-[#3A0C3E] block mt-1">
                  Rs.{' '}
                  {Math.round(
                    products.reduce((a, b) => a + b.pricePKR, 0) / (products.length || 1)
                  ).toLocaleString()}
                </span>
                <span className="text-[11px] text-[#6B526E] mt-1 block">
                  Highest: Rs. {Math.max(...products.map((p) => p.pricePKR)).toLocaleString()}
                </span>
              </div>

              <div className="p-5 bg-white border border-[#D8BF93] rounded-2xl shadow-sm">
                <span className="text-xs font-serif font-bold text-[#8A641E] uppercase tracking-wider block">
                  Categories
                </span>
                <span className="text-3xl font-serif font-extrabold text-[#3A0C3E] block mt-1">
                  {new Set(products.map((p) => p.category)).size}
                </span>
                <span className="text-[11px] text-[#C89E3B] font-bold mt-1 block">
                  Lawn, Chiffon, Kurta, Festive
                </span>
              </div>

              <div className="p-5 bg-white border border-[#D8BF93] rounded-2xl shadow-sm">
                <span className="text-xs font-serif font-bold text-[#8A641E] uppercase tracking-wider block">
                  Active Bestsellers
                </span>
                <span className="text-3xl font-serif font-extrabold text-[#3A0C3E] block mt-1">
                  {products.filter((p) => p.isBestseller).length}
                </span>
                <span className="text-[11px] text-purple-800 font-semibold mt-1 block">
                  Featured on main showcase
                </span>
              </div>
            </div>

            {/* Category Breakdown list */}
            <div className="bg-white border border-[#D8BF93] rounded-3xl p-6 shadow-md">
              <h3 className="text-base font-serif font-extrabold text-[#3A0C3E] mb-4">
                Category Stock Breakdown
              </h3>
              <div className="space-y-3">
                {CATEGORY_OPTIONS.map((cat) => {
                  const catProducts = products.filter((p) => p.category === cat);
                  const percentage = Math.round((catProducts.length / (products.length || 1)) * 100);
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs font-serif font-bold text-[#3A0C3E]">
                        <span>{cat}</span>
                        <span>
                          {catProducts.length} Articles ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#EFE5D5] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#3A0C3E] to-[#C89E3B] rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
