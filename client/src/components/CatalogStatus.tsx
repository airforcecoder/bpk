import './CatalogStatus.css'

type CatalogStatusProps = {
  status: 'loading' | 'ready' | 'error'
  isEmpty: boolean
  isDemo: boolean
  onRetry: () => void
  loadingText: string
  emptyText: string
  className?: string
}

function CatalogStatus({
  status,
  isEmpty,
  isDemo,
  onRetry,
  loadingText,
  emptyText,
  className = '',
}: CatalogStatusProps) {
  if (status === 'loading') {
    return (
      <p className={className} role="status">
        {loadingText}
      </p>
    )
  }

  if (status === 'error') {
    return (
      <div className={`catalog-status__error ${className}`} role="alert">
        <p>We could not load the menu. Please check your connection and try again.</p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <>
      {isDemo && (
        <p className="catalog-status__demo" role="note">
          Demo data: this site is not connected to a live server.
        </p>
      )}
      {isEmpty && (
        <p className={className} role="status">
          {emptyText}
        </p>
      )}
    </>
  )
}

export default CatalogStatus