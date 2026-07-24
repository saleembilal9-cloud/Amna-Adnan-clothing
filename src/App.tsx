import React, { useState, useEffect } from 'react';
import { Product, Category, Currency, CartItem, Size, StitchingType } from './types';
import { PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { EditorialHero } from './components/EditorialHero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductGrid } from './components/ProductGrid';
import { QuickViewModal } from './components/QuickViewModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { AtelierCraftHub } from './components/AtelierCraftHub';
import { BrandStory } from './components/BrandStory';
import { LookbookSection } from './components/LookbookSection';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { CheckoutModal } from './components/CheckoutModal';
import { MixMatchStudio } from './components/MixMatchStudio';
import { StyleQuizModal } from './components/StyleQuizModal';
import { FabricInspectorModal } from './components/FabricInspectorModal';
import { MeasurementVaultModal } from './components/MeasurementVaultModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { Footer } from './components/Footer';

export default function App() {
  // Live Product Catalog state with LocalStorage Persistence
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('amna_adnan_products_catalog_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse catalog from localStorage', e);
    }
    return PRODUCTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('amna_adnan_products_catalog_v1', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save catalog to localStorage', e);
    }
  }, [products]);

  // Admin Mode States
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [currency, setCurrency] = useState<Currency>('PKR');
  const [wishlistIds, setWishlistIds] = useState<string[]>(['aa-lawn-001', 'aa-lawn-002']);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'aa-lawn-001-M-unstitched',
      productId: 'aa-lawn-001',
      product: PRODUCTS[0],
      selectedSize: 'M',
      stitchingType: 'unstitched',
      quantity: 1,
      unitPricePKR: PRODUCTS[0].pricePKR,
    },
  ]);

  // Drawer & Interactive Feature Modals
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // New High-Fashion Interactive Studios & Vaults
  const [mixMatchOpen, setMixMatchOpen] = useState(false);
  const [styleQuizOpen, setStyleQuizOpen] = useState(false);
  const [fabricInspectorProduct, setFabricInspectorProduct] = useState<Product | null>(null);
  const [measurementVaultOpen, setMeasurementVaultOpen] = useState(false);
  const [savedMeasurements, setSavedMeasurements] = useState<any>(null);

  // Checkout State
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutSubtotal, setCheckoutSubtotal] = useState(0);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);

  // Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleAddToCart = (product: Product) => {
    const defaultSize: Size = 'M';
    const defaultStitching: StitchingType = 'unstitched';
    const instanceId = `${product.id}-${defaultSize}-${defaultStitching}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === instanceId);
      if (existing) {
        return prev.map((item) =>
          item.id === instanceId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: instanceId,
          productId: product.id,
          product,
          selectedSize: defaultSize,
          stitchingType: defaultStitching,
          customMeasurements: savedMeasurements || undefined,
          quantity: 1,
          unitPricePKR: product.pricePKR,
        },
      ];
    });
  };

  const handleAddToCartWithOptions = (
    product: Product,
    size: Size,
    stitching: StitchingType,
    customMeasurements?: any
  ) => {
    const unitPrice =
      stitching === 'stitched'
        ? product.pricePKR + product.stitchingOptions.stitchingPricePKR
        : product.pricePKR;

    const instanceId = `${product.id}-${size}-${stitching}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === instanceId);
      if (existing) {
        return prev.map((item) =>
          item.id === instanceId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: instanceId,
          productId: product.id,
          product,
          selectedSize: size,
          stitchingType: stitching,
          customMeasurements: customMeasurements || savedMeasurements || undefined,
          quantity: 1,
          unitPricePKR: unitPrice,
        },
      ];
    });
  };

  const handleAddCustomSetToCart = (
    title: string,
    topName: string,
    bottomName: string,
    dupattaName: string,
    pricePKR: number,
    size: string
  ) => {
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: title,
      code: 'AA-BESPOKE',
      category: 'Festive Edit',
      collection: 'Atelier Mix & Match',
      pricePKR: pricePKR,
      inStock: true,
      rating: 5,
      reviewCount: 1,
      primaryImage: PRODUCTS[1].primaryImage,
      secondaryImage: PRODUCTS[2].primaryImage,
      description: `Bespoke combination: ${topName} + ${bottomName} + ${dupattaName}`,
      fabricDetails: {
        shirt: topName,
        trouser: bottomName,
        dupatta: dupattaName,
        embroidery: 'Bespoke Mix & Match Tailoring',
      },
      color: 'Multicolor',
      colorHex: '#C5A059',
      availableSizes: ['S', 'M', 'L', 'XL'],
      stitchingOptions: {
        unstitchedAvailable: true,
        stitchedAvailable: true,
        stitchingPricePKR: 2800,
      },
      careInstructions: ['Dry Clean Only'],
    };

    setCartItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        productId: customProduct.id,
        product: customProduct,
        selectedSize: size as Size,
        stitchingType: 'stitched',
        customMeasurements: savedMeasurements || undefined,
        quantity: 1,
        unitPricePKR: pricePKR,
      },
    ]);
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProceedCheckout = (subtotal: number, discount: number) => {
    setCheckoutSubtotal(subtotal);
    setCheckoutDiscount(discount);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Admin Handlers
  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setAdminDashboardOpen(true);
    } else {
      setAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setAdminLoginOpen(false);
    setAdminDashboardOpen(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminDashboardOpen(false);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleResetCatalog = () => {
    setProducts(PRODUCTS);
    localStorage.removeItem('amna_adnan_products_catalog_v1');
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#231F20] selection:bg-[#C5A059] selection:text-[#FAF8F5]">
      {/* Sticky Header */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        currency={currency}
        onChangeCurrency={setCurrency}
        cartItemCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onNavigateSection={handleNavigateSection}
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Radical Magazine Editorial Hero */}
      <EditorialHero
        onOpenMixMatch={() => setMixMatchOpen(true)}
        onOpenStyleQuiz={() => setStyleQuizOpen(true)}
        onOpenMeasurementVault={() => setMeasurementVaultOpen(true)}
        onExploreCatalog={() => handleNavigateSection('shop-section')}
      />

      {/* Visual Category Showcase */}
      <CategoryGrid
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          handleNavigateSection('shop-section');
        }}
      />

      {/* Main Lawn Collection Product Catalog */}
      <ProductGrid
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        currency={currency}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onQuickView={(p) => setQuickViewProduct(p)}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Blueprint Craftsmanship Hub */}
      <AtelierCraftHub />

      {/* Brand Heritage & Craftsmanship */}
      <BrandStory
        onExploreClick={() => handleNavigateSection('shop-section')}
      />

      {/* Lookbook Gallery */}
      <LookbookSection
        onShopProduct={() => handleNavigateSection('shop-section')}
      />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* VIP Club Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer
        onSelectCategory={setActiveCategory}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onNavigateSection={handleNavigateSection}
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Interactive Drawers & Modals */}
      <QuickViewModal
        product={quickViewProduct}
        currency={currency}
        onClose={() => setQuickViewProduct(null)}
        onAddToCartWithOptions={handleAddToCartWithOptions}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      {sizeGuideOpen && <SizeGuideModal onClose={() => setSizeGuideOpen(false)} />}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        currency={currency}
        onProceedCheckout={handleProceedCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        currency={currency}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={products}
        currency={currency}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        subtotalPKR={checkoutSubtotal}
        discountPKR={checkoutDiscount}
        currency={currency}
        onOrderComplete={() => setCartItems([])}
      />

      {/* Admin Portal Authentication & Management Modals */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      <AdminDashboardModal
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
        onLogout={handleAdminLogout}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetCatalog={handleResetCatalog}
      />

      {/* Fabulous Interactive Features */}
      <MixMatchStudio
        isOpen={mixMatchOpen}
        onClose={() => setMixMatchOpen(false)}
        currency={currency}
        onAddCustomSetToCart={handleAddCustomSetToCart}
      />

      <StyleQuizModal
        isOpen={styleQuizOpen}
        onClose={() => setStyleQuizOpen(false)}
        currency={currency}
        onFilterCategory={(cat) => {
          setActiveCategory(cat);
          handleNavigateSection('shop-section');
        }}
      />

      {fabricInspectorProduct && (
        <FabricInspectorModal
          product={fabricInspectorProduct}
          currency={currency}
          onClose={() => setFabricInspectorProduct(null)}
        />
      )}

      <MeasurementVaultModal
        isOpen={measurementVaultOpen}
        onClose={() => setMeasurementVaultOpen(false)}
        onSaveMeasurements={(m) => setSavedMeasurements(m)}
      />
    </div>
  );
}
