type ListingItem = {
  listing_id: number
  url: string
  MainImage?: {
    url_570xN: string
  }
  title: string
  currency_code: string
  price: string
  quantity: number
}

type ListingProps = {
  items?: ListingItem[]
}

function cutTitle(title?: string): string {
  if (!title) return ''

  if (title.length > 50) {
    return title.slice(0, 50) + '…'
  }

  return title
}

function formatPrice(price?: string, currency?: string): string {
  if (!price || !currency) return ''

  switch (currency) {
    case 'USD':
      return `$${price}`
    case 'EUR':
      return `€${price}`
    case 'GBP':
      return `£${price}`
    default:
      return `${currency} ${price}`
  }
}
// Определение класса остатка
function getStockClass(quantity: number): string {
  if (quantity <= 10) return 'stock-low'
  if (quantity <= 20) return 'stock-medium'
  return 'stock-high'
}

function Listing({ items = [] }: ListingProps) {
  return (
    <div className="item-list">
      {items.map(item => {
        const {
          listing_id,
          url,
          MainImage,
          title,
          currency_code,
          price,
          quantity
        } = item

        return (
          <div key={listing_id} className="product-card">
            <a href={url} target="_blank" rel="noreferrer">
              <img
                src={MainImage?.url_570xN}
                alt={title}
                className="product-image"
              />
            </a>

            <div className="product-info">
              <h3 className="product-title">
                {cutTitle(title)}
              </h3>

              <div className="price-container">
                <div className="product-price">
                  {formatPrice(price, currency_code)}
                </div>

                <span className={`stock-badge ${getStockClass(quantity)}`}>
                  {quantity} left
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Listing