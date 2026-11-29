import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import CatalogStatus from '../components/CatalogStatus'
import { useProducts } from '../hooks/useProducts'
import type { Product } from '../data/mockProducts'

/* Ians modal code to pop out details */
import ProductDetailsModal from '../components/ProductDetailsModal'

import './MenuPage.css'
import ProductSearchBar from '../components/ProductSearchBar'
import { defaultFilters, filterProducts } from '../utils/filterProducts'
import ProductFilterControls from '../components/ProductFilterControls'

function MenuPage() {
  /* BPK-140: products come from the shared useProducts hook (live API, or demo data on GitHub Pages) */
  const { products, status, retry, isDemo } = useProducts()

  /* Ians modal code to pop out details */
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [filters, setFilters] = useState(defaultFilters)

  const visibleProducts = filterProducts(products, filters)
  const hasProducts = status === 'ready' && products.length > 0

  return (
    <main className="page-container menu-page">
      <h1 className="menu-page__title">Our Flavors</h1>

      <CatalogStatus
        status={status}
        isEmpty={products.length === 0}
        isDemo={isDemo}
        onRetry={retry}
        loadingText="Loading menu..."
        emptyText="No products are available right now."
        className="menu-page__message"
      />

      {hasProducts && (
        <>
          <div className="menu-page__toolbar">
            <ProductSearchBar
              value={filters.query}
              onChange={(query) => setFilters((current) => ({ ...current, query }))}
            />
            <ProductFilterControls
              availability={filters.availability}
              sort={filters.sort}
              onAvailabilityChange={(availability) =>
                setFilters((current) => ({ ...current, availability }))
              }
              onSortChange={(sort) => setFilters((current) => ({ ...current, sort }))}
            />
          </div>

          {visibleProducts.length === 0 ? (
            <div className="menu-page__message menu-page__empty" role="status">
              <p>No flavors match your search.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setFilters(defaultFilters)}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <section className="menu-page__grid" aria-label="Menu products">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedProduct}
                />
              ))}
            </section>
          )}
        </>
      )}

      {/* Ians modal code to pop out details */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </main>
  )
}

export default MenuPage